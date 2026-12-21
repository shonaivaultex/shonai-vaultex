create table public.line_join_tickets (
 token_hash text primary key, line_id text not null unique,
 expires_at timestamptz not null
);
create table public.line_join_requests (
 id uuid primary key default gen_random_uuid(), line_id text unique not null,
 name text not null, birth_date date not null, gender text not null check(gender in ('male','female')),
 school text not null, event text not null, created_at timestamptz default now()
);
alter table public.line_join_tickets enable row level security;
alter table public.line_join_requests enable row level security;
revoke all on public.line_join_requests,public.line_join_tickets from public,anon,authenticated;
grant select,insert,update,delete on public.line_join_requests,public.line_join_tickets to service_role;

create function public.approve_line_join(request_id uuid, new_user uuid, selected_class text)
returns void language plpgsql security invoker set search_path = public as $$
declare r public.line_join_requests;
begin
 delete from public.line_join_requests where id=request_id returning * into strict r;
 if exists(select 1 from public.players where regexp_replace(name,'[[:space:]　]','','g')=regexp_replace(r.name,'[[:space:]　]','','g') and (birth_date is null or birth_date=r.birth_date)) then
   raise exception 'possible duplicate';
 end if;
 insert into public.players(user_id,name,birth_date,gender,school,event,program_class,ranking_name_public)
 values(new_user,r.name,r.birth_date,r.gender,r.school,r.event,selected_class,false);
 insert into public.line_account_connections(user_id,line_user_id,portal) values(new_user,r.line_id,'athlete');
 delete from public.line_join_tickets where line_id=r.line_id;
end $$;
revoke all on function public.approve_line_join(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.approve_line_join(uuid,uuid,text) to service_role;
