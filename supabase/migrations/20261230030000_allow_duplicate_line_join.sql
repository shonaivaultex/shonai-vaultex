-- 同名の既存会員がいても、管理者が明示的に許可した場合は
-- LINE入会申請を新規会員として承認できるようにする。
drop function if exists public.approve_line_join(uuid,uuid,text);

create function public.approve_line_join(request_id uuid, new_user uuid, selected_class text, allow_duplicate boolean default false)
returns void language plpgsql security invoker set search_path = public as $$
declare r public.line_join_requests;
begin
 delete from public.line_join_requests where id=request_id returning * into strict r;
 if not allow_duplicate and exists(select 1 from public.players where regexp_replace(name,'[[:space:]　]','','g')=regexp_replace(r.name,'[[:space:]　]','','g') and (birth_date is null or birth_date=r.birth_date)) then
   raise exception 'possible duplicate';
 end if;
 insert into public.players(user_id,name,birth_date,gender,school,event,program_class,ranking_name_public)
 values(new_user,r.name,r.birth_date,r.gender,r.school,r.event,selected_class,false);
 insert into public.line_account_connections(user_id,line_user_id,portal) values(new_user,r.line_id,'athlete');
 delete from public.line_join_tickets where line_id=r.line_id;
end $$;
revoke all on function public.approve_line_join(uuid,uuid,text,boolean) from public,anon,authenticated;
grant execute on function public.approve_line_join(uuid,uuid,text,boolean) to service_role;
