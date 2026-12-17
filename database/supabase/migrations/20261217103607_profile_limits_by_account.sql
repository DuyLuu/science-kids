-- SK-182 (17/12/2026) · Profile limit by account type: guest (anonymous user) 1, signed-in parent 2.
-- Adds is_guest_user, profile_limit_for (internal) and the RPC list_child_profiles; create_child_profile
-- keeps its signature and error codes but reads the limit instead of the constant 1 (an old app that gets
-- profile_limit still understands it). Seeds app_config 'profile_limits' (never overwritten).
-- Same state as database/supabase/schemas/40_internal_functions.sql and 50_rpc.sql.

INSERT INTO public.app_config (key, value) VALUES
  ('profile_limits', '{"guest": 1, "parent": 2}'::jsonb)
ON CONFLICT (key) DO NOTHING;

-- Guest or parent account, read from auth.users (not from the JWT claim, which stays stale until the
-- token is refreshed after the email is linked). An unknown user counts as a guest (strictest).
CREATE FUNCTION public.is_guest_user(p_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT COALESCE((SELECT u.is_anonymous FROM auth.users AS u WHERE u.id = p_user_id), true)
$$;

-- Active-profile limit of a user: app_config 'profile_limits' = {"guest": 1, "parent": 2} (SK-182).
-- A missing key, a missing field or a value that is not a whole number from 1 to 20 falls back to the
-- defaults guest 1, parent 2.
CREATE FUNCTION public.profile_limit_for(p_user_id uuid)
RETURNS integer
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  c_default_guest constant integer := 1;
  c_default_parent constant integer := 2;
  v_guest boolean := public.is_guest_user(p_user_id);
  v_field text := CASE WHEN v_guest THEN 'guest' ELSE 'parent' END;
  v_value jsonb;
BEGIN
  SELECT c.value -> v_field INTO v_value FROM public.app_config AS c WHERE c.key = 'profile_limits';
  IF v_value IS NOT NULL AND jsonb_typeof(v_value) = 'number' AND (v_value #>> '{}') ~ '^([1-9]|1[0-9]|20)$' THEN
    RETURN (v_value #>> '{}')::integer;
  END IF;
  RETURN CASE WHEN v_guest THEN c_default_guest ELSE c_default_parent END;
END;
$$;

-- Creates the child profile of the signed-in user (guest or parent).
-- The limit of active profiles comes from app_config 'profile_limits' (profile_limit_for, SK-182):
-- a guest (anonymous user) 1, a signed-in parent account 2; Premium changes it later.
-- p_id (optional): the id the app already gave the profile. With it the call is idempotent: the same
-- p_id again returns the stored profile with created = false, so a lost response can be retried.
CREATE OR REPLACE FUNCTION public.create_child_profile(
  p_display_name text,
  p_avatar text,
  p_grade integer,
  p_language_mode text,
  p_voice_mode text,
  p_timezone text,
  p_id uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_max_active_profiles integer;
  v_uid uuid := auth.uid();
  v_name text;
  v_age_group text;
  v_existing public.child_profiles;
  v_active integer;
  v_profile public.child_profiles;
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;

  v_name := regexp_replace(normalize(COALESCE(p_display_name, ''), NFC), '^\s+|\s+$', '', 'g');
  IF char_length(v_name) NOT BETWEEN 1 AND 40 OR v_name ~ '[[:cntrl:]]' THEN
    RETURN public.rpc_error('invalid_display_name', 'display_name must have 1 to 40 characters');
  END IF;
  IF p_avatar IS NULL OR p_avatar !~ '^[a-z0-9_]{1,32}$' THEN
    RETURN public.rpc_error('invalid_avatar', 'avatar must be an avatar id such as "ech"');
  END IF;
  v_age_group := public.age_group_for_grade(p_grade);
  IF v_age_group IS NULL THEN
    RETURN public.rpc_error('invalid_grade', 'grade must be 1 to 5');
  END IF;
  IF p_language_mode IS NULL OR p_language_mode NOT IN ('bilingual', 'en_first', 'vi_first') THEN
    RETURN public.rpc_error('invalid_language_mode', 'language_mode must be bilingual, en_first or vi_first');
  END IF;
  IF p_voice_mode IS NULL OR p_voice_mode NOT IN ('en', 'vi', 'both') THEN
    RETURN public.rpc_error('invalid_voice_mode', 'voice_mode must be en, vi or both');
  END IF;
  IF p_timezone IS NULL OR NOT EXISTS (SELECT 1 FROM pg_catalog.pg_timezone_names AS z WHERE z.name = p_timezone) THEN
    RETURN public.rpc_error('invalid_timezone', 'timezone must be an IANA name such as Asia/Ho_Chi_Minh');
  END IF;

  -- One call at a time per account, so two quick calls cannot both pass the limit.
  PERFORM pg_advisory_xact_lock(hashtextextended('child_profiles:' || v_uid::text, 0));

  IF p_id IS NOT NULL THEN
    SELECT * INTO v_existing FROM public.child_profiles AS c WHERE c.id = p_id;
    IF FOUND THEN
      IF v_existing.owner_id = v_uid THEN
        RETURN public.rpc_ok(public.child_profile_json(v_existing) || jsonb_build_object('created', false));
      END IF;
      RETURN public.rpc_error('id_conflict', 'this profile id is already used');
    END IF;
  END IF;

  v_max_active_profiles := public.profile_limit_for(v_uid);
  SELECT count(*)::integer INTO v_active
  FROM public.child_profiles AS c
  WHERE c.owner_id = v_uid AND c.archived_at IS NULL;
  IF v_active >= v_max_active_profiles THEN
    RETURN public.rpc_error('profile_limit', format('this account already has %s active profile(s), its limit', v_active));
  END IF;

  INSERT INTO public.child_profiles (id, owner_id, display_name, avatar, grade, age_group, language_mode, voice_mode, timezone)
  VALUES (COALESCE(p_id, gen_random_uuid()), v_uid, v_name, p_avatar, p_grade, v_age_group, p_language_mode, p_voice_mode, p_timezone)
  RETURNING * INTO v_profile;

  RETURN public.rpc_ok(public.child_profile_json(v_profile) || jsonb_build_object('created', true));
END;
$$;

-- Active profiles of the signed-in account, oldest first, and the account's limit (SK-182).
-- data: {is_guest, limit, profiles: [child_profile_json ...]}; archived profiles are left out.
-- The app reads `limit` instead of hard-coding it; a second device lists the profiles after sign-in.
CREATE FUNCTION public.list_child_profiles()
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;
  RETURN public.rpc_ok(jsonb_build_object(
    'is_guest', public.is_guest_user(v_uid),
    'limit', public.profile_limit_for(v_uid),
    'profiles', COALESCE((
      SELECT jsonb_agg(public.child_profile_json(c) ORDER BY c.created_at, c.id)
      FROM public.child_profiles AS c
      WHERE c.owner_id = v_uid AND c.archived_at IS NULL
    ), '[]'::jsonb)
  ));
END;
$$;

REVOKE ALL ON FUNCTION
  public.is_guest_user(uuid),
  public.profile_limit_for(uuid),
  public.list_child_profiles()
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION
  public.is_guest_user(uuid),
  public.profile_limit_for(uuid)
  TO service_role;
GRANT EXECUTE ON FUNCTION public.list_child_profiles() TO authenticated, service_role;
