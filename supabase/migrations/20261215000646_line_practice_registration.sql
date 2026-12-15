-- Only a verified LINE webhook may invoke these service-role functions.
create table private.line_practice_events (
  event_id text primary key,
  result jsonb not null,
  created_at timestamptz not null default now()
);
alter table private.line_practice_events enable row level security;
revoke all on private.line_practice_events from public, anon, authenticated;

create function private.line_practice_athletes(p_line_id text)
returns table(id uuid, name text, program_class text)
language sql stable security definer set search_path = '' as $$
  select distinct p.user_id, p.name, p.program_class
  from public.line_account_connections c
  join public.players p on (p.user_id=c.user_id and c.portal='athlete') or
    (c.portal='family' and exists(select 1 from public.guardian_athlete_links g
      where g.guardian_id=c.user_id and g.athlete_id=p.user_id and g.status='active' and g.guardian_role='primary_guardian'))
  where c.line_user_id=p_line_id and p.member_status='active'
    and not exists(select 1 from public.user_roles r where r.user_id=p.user_id and r.role='coach');
$$;
revoke all on function private.line_practice_athletes(text) from public, anon, authenticated;

create function public.line_practice_context(p_line_id text, p_athlete uuid default null, p_cancel boolean default false, p_page integer default 0, p_schedule bigint default null)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare athletes jsonb; sessions jsonb;
begin
  if coalesce(auth.role(),'') <> 'service_role' then raise exception 'Forbidden'; end if;
  select coalesce(jsonb_agg(jsonb_build_object('id',a.id,'name',a.name) order by a.name),'[]'::jsonb)
    into athletes from private.line_practice_athletes(p_line_id) a;
  select coalesce(jsonb_agg(to_jsonb(q) order by q.starts_at,q.id),'[]'::jsonb) into sessions from (
    select s.id::text, s.title,s.starts_at,s.location,
      coalesce(sa.status='attending',false) attending,
      (now()<least(coalesce(s.practice_deadline,s.starts_at),s.starts_at)
       and (s.practice_capacity is null or (select count(*) from public.schedule_attendance t where t.schedule_id=s.id and t.status='attending')<s.practice_capacity)) available
    from public.schedules s
    join private.line_practice_athletes(p_line_id) a on a.id=p_athlete and (s.audience='all' or s.program_class=a.program_class)
    left join public.schedule_attendance sa on sa.schedule_id=s.id and sa.user_id=a.id
    where s.schedule_type in ('practice','measurement') and not coalesce(s.is_personal_slot,false) and s.starts_at>now()
      and (p_schedule is null or s.id=p_schedule)
      and (case when p_cancel then sa.status='attending' else
        coalesce(sa.status,'')<>'attending' and now()<least(coalesce(s.practice_deadline,s.starts_at),s.starts_at)
        and (s.practice_capacity is null or (select count(*) from public.schedule_attendance t where t.schedule_id=s.id and t.status='attending')<s.practice_capacity) end)
    order by s.starts_at,s.id limit 11 offset (case when p_schedule is null then least(greatest(p_page,0),100)*10 else 0 end)
  ) q;
  return jsonb_build_object('connected',exists(select 1 from public.line_account_connections where line_user_id=p_line_id),'athletes',athletes,'schedules',sessions);
end $$;
revoke all on function public.line_practice_context(text,uuid,boolean,integer,bigint) from public,anon,authenticated;
grant execute on function public.line_practice_context(text,uuid,boolean,integer,bigint) to service_role;

create function public.line_practice_register(p_line_id text,p_athlete uuid,p_schedule bigint,p_cancel boolean,p_event_id text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare s public.schedules%rowtype; a record; previous jsonb; message text; old_status text;
begin
  if coalesce(auth.role(),'') <> 'service_role' then raise exception 'Forbidden'; end if;
  if p_event_id is null or length(p_event_id)>200 then raise exception 'Invalid event'; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('line-practice:'||p_event_id,0));
  select result into previous from private.line_practice_events where event_id=p_event_id;
  if found then return previous; end if;
  select * into a from private.line_practice_athletes(p_line_id) where id=p_athlete;
  if not found then return jsonb_build_object('message','この会員の出欠を変更する権限がありません。'); end if;
  select * into s from public.schedules where id=p_schedule for no key update;
  if not found or s.schedule_type not in ('practice','measurement') or coalesce(s.is_personal_slot,false)
    or not(s.audience='all' or coalesce(s.program_class=a.program_class,false)) then
    return jsonb_build_object('message','対象外の練習です。');
  end if;
  select status into old_status from public.schedule_attendance where schedule_id=p_schedule and user_id=p_athlete;
  if s.starts_at<=clock_timestamp() then message:='開始時刻を過ぎています。変更はコーチへご連絡ください。';
  elsif p_cancel then
    update public.schedule_attendance set status='absent',updated_at=now() where schedule_id=p_schedule and user_id=p_athlete and status='attending';
    message:=case when found then '申込みをキャンセルしました。マイページにも反映しました。' else 'この練習の申込みはありません。' end;
  elsif old_status='attending' then message:='すでに申込み済みです。';
  elsif clock_timestamp()>=least(coalesce(s.practice_deadline,s.starts_at),s.starts_at) then message:='申込締切を過ぎています。';
  elsif s.practice_capacity is not null and (select count(*) from public.schedule_attendance where schedule_id=p_schedule and status='attending')>=s.practice_capacity then message:='定員に達しました。申込みは登録されていません。';
  else
    -- Existing registration triggers require the verified participant identity.
    -- Transaction-local claims cannot leak to later requests on pooled connections.
    perform pg_catalog.set_config('request.jwt.claim.sub',p_athlete::text,true);
    perform pg_catalog.set_config('request.jwt.claims',jsonb_build_object('sub',p_athlete,'role','service_role')::text,true);
    insert into public.schedule_attendance(schedule_id,user_id,status,updated_at)
      values(p_schedule,p_athlete,'attending',now())
      on conflict(schedule_id,user_id) do update set status='attending',updated_at=now();
    message:='参加申込みが完了しました。マイページにも反映しました。';
  end if;
  previous:=jsonb_build_object('message',message);
  insert into private.line_practice_events(event_id,result) values(p_event_id,previous);
  return previous;
end $$;
revoke all on function public.line_practice_register(text,uuid,bigint,boolean,text) from public,anon,authenticated;
grant execute on function public.line_practice_register(text,uuid,bigint,boolean,text) to service_role;

-- Members may change notification preferences, never the verified LINE identity.
revoke update on public.line_account_connections from authenticated;
grant update(notify_important,notify_schedule,notify_feedback,notify_training_log_reminder,notify_attendance_reminder)
  on public.line_account_connections to authenticated;
