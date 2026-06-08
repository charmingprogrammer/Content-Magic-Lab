CREATE OR REPLACE FUNCTION public.refund_generation_quota(_user_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.generation_usage
  SET
    free_generations_used = GREATEST(free_generations_used - 1, 0),
    updated_at = timezone('utc'::text, now())
  WHERE user_id = _user_id
    AND NOT public.has_active_subscription(_user_id);
END;
$$;

REVOKE EXECUTE ON FUNCTION public.consume_generation_quota(uuid, integer) FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.refund_generation_quota(uuid) FROM anon, authenticated, public;

GRANT SELECT ON public.generation_usage TO authenticated;
GRANT EXECUTE ON FUNCTION public.consume_generation_quota(uuid, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.refund_generation_quota(uuid) TO service_role;

CREATE OR REPLACE FUNCTION public.get_generation_usage(_user_id uuid, _free_limit integer DEFAULT 5)
RETURNS TABLE (
  is_subscribed boolean,
  free_generations_used integer,
  free_generations_remaining integer
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    public.has_active_subscription(_user_id) AS is_subscribed,
    COALESCE(gu.free_generations_used, 0) AS free_generations_used,
    GREATEST(_free_limit - COALESCE(gu.free_generations_used, 0), 0) AS free_generations_remaining
  FROM (SELECT _user_id AS user_id) u
  LEFT JOIN public.generation_usage gu ON gu.user_id = u.user_id
  WHERE auth.uid() = _user_id;
$$;

GRANT EXECUTE ON FUNCTION public.get_generation_usage(uuid, integer) TO authenticated;
