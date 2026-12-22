-- Restrict direct RPC execution of public.is_admin() to authenticated users only.
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;
