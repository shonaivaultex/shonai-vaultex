-- Preserve existing settings endpoint timestamp writes, without identity changes.
grant update(updated_at) on public.line_account_connections to authenticated;
