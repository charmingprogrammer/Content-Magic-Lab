CREATE TABLE IF NOT EXISTS public.generation_usage (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  free_generations_used integer NOT NULL DEFAULT 0 CHECK (free_generations_used >= 0),
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.generation_usage ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.generation_usage TO authenticated;

CREATE POLICY "Users can view their own generation usage"
  ON public.generation_usage FOR SELECT
  USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.consume_generation_quota(_user_id uuid, _free_limit integer DEFAULT 5)
RETURNS TABLE (
  allowed boolean,
  is_subscribed boolean,
  free_generations_used integer,
  free_generations_remaining integer
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  active_subscription boolean;
  used_count integer;
BEGIN
  SELECT public.has_active_subscription(_user_id) INTO active_subscription;

  IF active_subscription THEN
    INSERT INTO public.generation_usage (user_id)
    VALUES (_user_id)
    ON CONFLICT (user_id) DO NOTHING;

    SELECT generation_usage.free_generations_used
    INTO used_count
    FROM public.generation_usage
    WHERE generation_usage.user_id = _user_id;

    RETURN QUERY SELECT true, true, used_count, GREATEST(_free_limit - used_count, 0);
    RETURN;
  END IF;

  INSERT INTO public.generation_usage (user_id, free_generations_used)
  VALUES (_user_id, 0)
  ON CONFLICT (user_id) DO NOTHING;

  SELECT generation_usage.free_generations_used
  INTO used_count
  FROM public.generation_usage
  WHERE generation_usage.user_id = _user_id
  FOR UPDATE;

  IF used_count >= _free_limit THEN
    RETURN QUERY SELECT false, false, used_count, 0;
    RETURN;
  END IF;

  UPDATE public.generation_usage
  SET
    free_generations_used = free_generations_used + 1,
    updated_at = timezone('utc'::text, now())
  WHERE user_id = _user_id
  RETURNING generation_usage.free_generations_used INTO used_count;

  RETURN QUERY SELECT true, false, used_count, GREATEST(_free_limit - used_count, 0);
END;
$$;

REVOKE EXECUTE ON FUNCTION public.consume_generation_quota(uuid, integer) FROM anon, authenticated, public;
GRANT EXECUTE ON FUNCTION public.consume_generation_quota(uuid, integer) TO service_role;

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

REVOKE EXECUTE ON FUNCTION public.refund_generation_quota(uuid) FROM anon, authenticated, public;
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
