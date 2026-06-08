REVOKE EXECUTE ON FUNCTION public.has_active_subscription(uuid) FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated, public;