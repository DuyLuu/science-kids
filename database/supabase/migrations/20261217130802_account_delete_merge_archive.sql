-- SK-183 (17/12/2026) · Delete the account (delete_my_account), merge a guest into an account (create_merge_ticket,
-- merge_guest, table guest_merge_tickets), archive / restore / delete one profile, and error_code account_not_found
-- on every older RPC (create_child_profile, submit_attempts, get_home, list_child_profiles keep their signatures;
-- list_child_profiles only gains the key `archived`). Old app versions read the new error_code as a generic error.
-- Same state as database/supabase/schemas/15_guest_merge_tickets.sql, 40_internal_functions.sql (4b), 50_rpc.sql, 60_account_rpc.sql.

-- account then redeems it with merge_guest to take over (or drop) the guest's profiles.

-- token_hash = sha256 of the ticket text the app holds (the token itself is never stored).
-- guest_id has no foreign key on purpose: the guest user is deleted when the merge is done, and the ticket
-- must stay so that a retry after a lost response gets the stored result (idempotent).
-- used_by cascades: deleting the account that redeemed the ticket deletes the ticket too.
-- Only service_role and the SECURITY DEFINER RPCs touch it: RLS on, no policy, no grant to anon or authenticated.
CREATE TABLE public.guest_merge_tickets (
  token_hash bytea PRIMARY KEY CONSTRAINT guest_merge_tickets_token_hash_check CHECK (octet_length(token_hash) = 32),
  guest_id uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  used_by uuid REFERENCES auth.users (id) ON DELETE CASCADE,
  used_mode text CONSTRAINT guest_merge_tickets_used_mode_check CHECK (used_mode IN ('new', 'into', 'discard')),
  used_target uuid,
  result jsonb
);

CREATE INDEX guest_merge_tickets_guest_id_idx ON public.guest_merge_tickets (guest_id);
CREATE INDEX guest_merge_tickets_used_by_idx ON public.guest_merge_tickets (used_by);

COMMENT ON TABLE public.guest_merge_tickets IS
  'Merge tickets of guest users (SK-183). Written only by create_merge_ticket / merge_guest / delete_my_account.';

ALTER TABLE public.guest_merge_tickets ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.guest_merge_tickets FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.guest_merge_tickets TO service_role;

-- =============================================================================================
-- 4b. SK-183 helpers: does the account still exist, did the JWT prove the email recently.
-- =============================================================================================

-- True while the auth user is in auth.users. A JWT stays valid up to an hour after the user is deleted,
-- so every RPC asks this before it reads or writes anything (error_code account_not_found).
CREATE FUNCTION public.account_exists(p_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (SELECT 1 FROM auth.users AS u WHERE u.id = p_user_id)
$$;

-- True when the JWT of this request carries, in `amr`, an email-code login (method otp, or magiclink on
-- older GoTrue) made within the last p_max_age_seconds. GoTrue writes amr = [{"method": "otp",
-- "timestamp": <unix seconds>}] after verifyOTP(type: email) and keeps that timestamp when the token
-- is refreshed (checked on staging 17/12/2026, SK-183 question Q1).
CREATE FUNCTION public.has_recent_email_otp(p_max_age_seconds integer DEFAULT 600)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT COALESCE((
    SELECT EXISTS (
      SELECT 1
      FROM jsonb_array_elements(CASE WHEN jsonb_typeof(c.claims -> 'amr') = 'array' THEN c.claims -> 'amr' ELSE '[]'::jsonb END) AS e
      WHERE jsonb_typeof(e) = 'object'
        AND e ->> 'method' IN ('otp', 'magiclink')
        AND (e ->> 'timestamp') ~ '^[0-9]{1,12}$'
        AND (e ->> 'timestamp')::bigint >= extract(epoch FROM now())::bigint - p_max_age_seconds
    )
    FROM (SELECT NULLIF(current_setting('request.jwt.claims', true), '')::jsonb AS claims) AS c
  ), false)
$$;

REVOKE ALL ON FUNCTION
  public.account_exists(uuid),
  public.has_recent_email_otp(integer)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION
  public.account_exists(uuid),
  public.has_recent_email_otp(integer)
  TO service_role;

-- ---- Existing RPCs, now checking that the user still exists ----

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
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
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

-- Receives 1..50 attempts from the app's offline queue, idempotent on each attempt id. In one
-- transaction: stores new attempts (and their answers), recomputes lesson_progress of every lesson
-- that got a new attempt (stars from rules.<age_group> in app_config), [optional] activity_days,
-- and returns the settled result of every attempt.
-- A bad attempt is rejected on its own (status rejected) and the others are still stored;
-- success = false only when the whole call is unusable (then the app keeps its queue).
CREATE OR REPLACE FUNCTION public.submit_attempts(p_attempts jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  c_max_batch constant integer := 50;
  v_uid uuid := auth.uid();
  v_child public.child_profiles;
  v_attempt jsonb;
  v_index integer;
  v_results jsonb := '[]'::jsonb;
  v_pair record;
  v_progress jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
  END IF;
  IF p_attempts IS NULL OR jsonb_typeof(p_attempts) <> 'array' OR jsonb_array_length(p_attempts) = 0 THEN
    RETURN public.rpc_error('invalid_input', 'p_attempts must be a non-empty JSON array');
  END IF;
  IF jsonb_array_length(p_attempts) > c_max_batch THEN
    RETURN public.rpc_error('too_many_attempts', format('send at most %s attempts per call', c_max_batch));
  END IF;

  -- Lock the caller's children named in the batch, in id order: two devices sending at the same
  -- time then recompute progress one after the other, without deadlock.
  FOR v_child IN
    SELECT c.*
    FROM public.child_profiles AS c
    WHERE c.owner_id = v_uid
      AND c.id::text IN (
        SELECT lower(e ->> 'child_id') FROM jsonb_array_elements(p_attempts) AS e WHERE jsonb_typeof(e) = 'object'
      )
    ORDER BY c.id
  LOOP
    PERFORM pg_advisory_xact_lock(hashtextextended('child:' || v_child.id::text, 0));
    IF public.rules_for(v_child.age_group) IS NULL THEN
      RETURN public.rpc_error('rules_missing', format('app_config has no rules.%s', v_child.age_group));
    END IF;
  END LOOP;

  FOR v_attempt, v_index IN
    SELECT t.e, (t.ord - 1)::integer FROM jsonb_array_elements(p_attempts) WITH ORDINALITY AS t(e, ord)
  LOOP
    v_results := v_results || jsonb_build_array(public.store_attempt(v_uid, v_attempt, v_index));
  END LOOP;

  FOR v_pair IN
    SELECT DISTINCT (r ->> 'child_id')::uuid AS child_id, (r ->> 'lesson_id')::uuid AS lesson_id, c.age_group
    FROM jsonb_array_elements(v_results) AS r
    JOIN public.child_profiles AS c ON c.id = (r ->> 'child_id')::uuid
    WHERE r ->> 'status' = 'inserted'
  LOOP
    PERFORM public.refresh_lesson_progress(v_pair.child_id, v_pair.lesson_id, public.rules_for(v_pair.age_group));
  END LOOP;

  FOR v_pair IN                                                                   -- [optional]
    SELECT DISTINCT (r ->> 'child_id')::uuid AS child_id, (r ->> 'local_date')::date AS local_date -- [optional]
    FROM jsonb_array_elements(v_results) AS r                                     -- [optional]
    WHERE r ->> 'status' = 'inserted'                                             -- [optional]
  LOOP                                                                            -- [optional]
    PERFORM public.refresh_activity_day(v_pair.child_id, v_pair.local_date);      -- [optional]
  END LOOP;                                                                       -- [optional]

  -- Settled reward of each attempt: the stars of its lesson after the whole batch.
  SELECT COALESCE(jsonb_agg(
           CASE WHEN r ->> 'status' IN ('inserted', 'duplicate')
             THEN r || jsonb_build_object('stars', COALESCE(lp.stars, 0))
             ELSE r
           END
           ORDER BY (r ->> 'index')::integer), '[]'::jsonb)
    INTO v_results
  FROM jsonb_array_elements(v_results) AS r
  LEFT JOIN public.lesson_progress AS lp
    ON r ->> 'status' IN ('inserted', 'duplicate')
   AND lp.child_id = (r ->> 'child_id')::uuid
   AND lp.lesson_id = (r ->> 'lesson_id')::uuid;

  SELECT COALESCE(jsonb_agg(public.lesson_progress_json(lp) ORDER BY lp.child_id, lp.lesson_id), '[]'::jsonb)
    INTO v_progress
  FROM public.lesson_progress AS lp
  WHERE (lp.child_id, lp.lesson_id) IN (
    SELECT (r ->> 'child_id')::uuid, (r ->> 'lesson_id')::uuid
    FROM jsonb_array_elements(v_results) AS r
    WHERE r ->> 'status' IN ('inserted', 'duplicate')
  );

  RETURN public.rpc_ok(jsonb_build_object('results', v_results, 'progress', v_progress));
END;
$$;

-- Home screen data of one child: the profile, progress of every lesson played, total stars and XP,
-- the last lesson played, [optional] the day streak and today's minutes.
-- The next lesson is chosen by the app from the order in its content pack and lessons[]: the server
-- has no lesson catalog in the MVP (no cms_* tables, B8.0).
CREATE OR REPLACE FUNCTION public.get_home(p_child_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_child public.child_profiles;
  v_rules jsonb;
  v_today date;
  v_lessons jsonb;
  v_total_stars integer;
  v_total_xp integer;
  v_last_lesson_id uuid;
  v_studied jsonb;
  v_streak jsonb;
  v_minutes_today integer;
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
  END IF;
  IF p_child_id IS NULL THEN
    RETURN public.rpc_error('invalid_input', 'p_child_id is required');
  END IF;

  SELECT * INTO v_child FROM public.child_profiles AS c WHERE c.id = p_child_id AND c.owner_id = v_uid;
  IF NOT FOUND THEN
    RETURN public.rpc_error('child_not_found', 'p_child_id is not a profile of this account');
  END IF;

  v_rules := public.rules_for(v_child.age_group);
  IF v_rules IS NULL THEN
    RETURN public.rpc_error('rules_missing', format('app_config has no rules.%s', v_child.age_group));
  END IF;
  v_today := public.local_date(now(), v_child.timezone);

  SELECT COALESCE(jsonb_agg(public.lesson_progress_json(lp) ORDER BY lp.last_completed_at DESC NULLS LAST, lp.lesson_id), '[]'::jsonb),
         COALESCE(sum(lp.stars), 0)::integer
    INTO v_lessons, v_total_stars
  FROM public.lesson_progress AS lp
  WHERE lp.child_id = v_child.id;

  SELECT COALESCE(sum(a.xp), 0)::integer INTO v_total_xp
  FROM public.lesson_attempts AS a
  WHERE a.child_id = v_child.id;

  SELECT a.lesson_id INTO v_last_lesson_id
  FROM public.lesson_attempts AS a
  WHERE a.child_id = v_child.id AND a.completed_at IS NOT NULL
  ORDER BY a.completed_at DESC, a.id
  LIMIT 1;

  -- [optional] Without activity_days, read the days from lesson_attempts instead:
  --   SELECT COALESCE(jsonb_agg(DISTINCT a.local_date), '[]') FROM public.lesson_attempts a
  --   WHERE a.child_id = v_child.id AND a.completed_at IS NOT NULL
  SELECT COALESCE(jsonb_agg(d.local_date ORDER BY d.local_date), '[]'::jsonb) INTO v_studied -- [optional]
  FROM public.activity_days AS d                                                             -- [optional]
  WHERE d.child_id = v_child.id AND d.lessons_completed >= 1;                                -- [optional]

  v_streak := public.compute_streak(v_studied, v_today, v_rules)
           || jsonb_build_object('studied_today', v_studied @> jsonb_build_array(v_today));

  -- [optional] Without activity_days: minutes from lesson_attempts of v_today, or drop the key.
  SELECT COALESCE(max(d.minutes), 0)::integer INTO v_minutes_today -- [optional]
  FROM public.activity_days AS d                                   -- [optional]
  WHERE d.child_id = v_child.id AND d.local_date = v_today;        -- [optional]

  RETURN public.rpc_ok(jsonb_build_object(
    'child', public.child_profile_json(v_child),
    'today', v_today,
    'lessons', v_lessons,
    'total_stars', v_total_stars,
    'total_xp', v_total_xp,
    'last_lesson_id', v_last_lesson_id,
    'streak', v_streak,
    'minutes_today', v_minutes_today
  ));
END;
$$;

-- Active profiles of the signed-in account, oldest first, and the account's limit (SK-182).
-- data: {is_guest, limit, profiles: [child_profile_json ...], archived: [child_profile_json ...]} (SK-183:
-- `archived` is new; `profiles` keeps its meaning, active profiles only).
-- The app reads `limit` instead of hard-coding it; a second device lists the profiles after sign-in.
CREATE OR REPLACE FUNCTION public.list_child_profiles()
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
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
  END IF;
  RETURN public.rpc_ok(jsonb_build_object(
    'is_guest', public.is_guest_user(v_uid),
    'limit', public.profile_limit_for(v_uid),
    'profiles', COALESCE((
      SELECT jsonb_agg(public.child_profile_json(c) ORDER BY c.created_at, c.id)
      FROM public.child_profiles AS c
      WHERE c.owner_id = v_uid AND c.archived_at IS NULL
    ), '[]'::jsonb),
    'archived', COALESCE((
      SELECT jsonb_agg(public.child_profile_json(c) ORDER BY c.archived_at, c.created_at, c.id)
      FROM public.child_profiles AS c
      WHERE c.owner_id = v_uid AND c.archived_at IS NOT NULL
    ), '[]'::jsonb)
  ));
END;
$$;


-- Every RPC: p_ parameters, jsonb {success, error_code, error, data}, SECURITY DEFINER, search_path ''.
-- Validation always comes before the first write: an RPC that returns an error leaves nothing behind
-- (returning a value does not roll anything back).

-- =============================================================================================
-- delete_my_account()
-- Deletes the auth user of auth.uid(); profiles, attempts, answers, progress and activity days follow
-- by ON DELETE CASCADE, and so do auth.sessions, auth.refresh_tokens and auth.identities (checked on staging).
-- A guest needs nothing more. An account with an email must show an email-code login in the last 10
-- minutes (amr, see has_recent_email_otp), else error_code reauth_required and nothing is deleted.
-- data: {deleted: true}
-- =============================================================================================
CREATE FUNCTION public.delete_my_account()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  c_reauth_window_s constant integer := 600;
  v_uid uuid := auth.uid();
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
  END IF;
  IF NOT public.is_guest_user(v_uid) AND NOT public.has_recent_email_otp(c_reauth_window_s) THEN
    RETURN public.rpc_error('reauth_required', 'enter a new email code first (within 10 minutes), then delete the account');
  END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended('child_profiles:' || v_uid::text, 0));

  DELETE FROM public.guest_merge_tickets AS t WHERE t.guest_id = v_uid OR t.used_by = v_uid;
  -- GoTrue's audit log may keep the user's id and email (payload actor_id / actor_username). Erase those
  -- rows when the table exists; dynamic SQL because the table belongs to Supabase Auth.
  IF to_regclass('auth.audit_log_entries') IS NOT NULL THEN
    EXECUTE 'DELETE FROM auth.audit_log_entries WHERE payload ->> ''actor_id'' = $1 OR payload -> ''traits'' ->> ''user_id'' = $1'
      USING v_uid::text;
  END IF;
  DELETE FROM auth.users AS u WHERE u.id = v_uid;

  RETURN public.rpc_ok(jsonb_build_object('deleted', true));
END;
$$;

-- =============================================================================================
-- create_merge_ticket()
-- Called with the guest session G, before the parent verifies the login code. Returns a one-time token
-- (base64url, 43 characters); only its sha256 is stored. Valid 15 minutes; a guest has one live ticket.
-- error_code: not_guest (the caller is an account).
-- data: {ticket, expires_at}
-- =============================================================================================
CREATE FUNCTION public.create_merge_ticket()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  c_ticket_minutes constant integer := 15;
  v_uid uuid := auth.uid();
  v_token text;
  v_expires_at timestamptz := now() + make_interval(mins => c_ticket_minutes);
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
  END IF;
  IF NOT public.is_guest_user(v_uid) THEN
    RETURN public.rpc_error('not_guest', 'only a guest session can ask for a merge ticket');
  END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended('child_profiles:' || v_uid::text, 0));

  DELETE FROM public.guest_merge_tickets AS t
  WHERE t.expires_at < now() - interval '1 day' OR (t.guest_id = v_uid AND t.used_at IS NULL);

  -- 32 random bytes (two random UUIDs, 244 random bits), base64url without padding.
  v_token := translate(rtrim(encode(
    decode(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 'hex'), 'base64'), '='), '+/', '-_');
  INSERT INTO public.guest_merge_tickets (token_hash, guest_id, expires_at)
  VALUES (sha256(convert_to(v_token, 'UTF8')), v_uid, v_expires_at);

  RETURN public.rpc_ok(jsonb_build_object('ticket', v_token, 'expires_at', public.iso_utc(v_expires_at)));
END;
$$;

-- =============================================================================================
-- merge_guest(p_ticket, p_mode, p_target_child_id)
-- Called with the account session A after login. Takes what the guest G made on this device.
--   p_mode 'new'     every profile of G becomes a profile of A (same id); needs room under A's limit
--   p_mode 'into'    G's progress goes into p_target_child_id, an active profile of A (attempts move, lesson
--                    progress takes the best of both, activity days are recomputed)
--   p_mode 'discard' nothing is kept
-- Every mode marks the ticket used and deletes the user G, in one transaction. The same call again (same
-- account, mode and target) returns the stored result with already = true.
-- error_code: needs_account (A is a guest), ticket_invalid, ticket_expired, ticket_used, same_user,
--   not_guest (G is no longer a guest), invalid_input, profile_limit (ticket stays usable),
--   child_not_found (into: target is not an active profile of A), rules_missing.
-- data: {mode, already, moved_profile_ids, target_child_id, attempts_moved, profiles}
--   moved_profile_ids: new = profiles now owned by A; into = G's profiles that were merged (they no longer
--   exist); discard = []. profiles = A's active profiles after the merge, like list_child_profiles.
-- =============================================================================================
CREATE FUNCTION public.merge_guest(p_ticket text, p_mode text, p_target_child_id uuid DEFAULT NULL)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_hash bytea;
  v_guest uuid;
  v_ticket public.guest_merge_tickets;
  v_guest_is_anonymous boolean;
  v_target_id uuid := CASE WHEN p_mode = 'into' THEN p_target_child_id END;
  v_target public.child_profiles;
  v_rules jsonb;
  v_lock_id uuid;
  v_guest_children uuid[];
  v_moved uuid[] := '{}';
  v_lessons uuid[];
  v_dates date[];
  v_lesson uuid;
  v_date date;
  v_attempts_moved integer := 0;
  v_limit integer;
  v_result jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
  END IF;
  IF public.is_guest_user(v_uid) THEN
    RETURN public.rpc_error('needs_account', 'sign in with an account to merge a guest into it');
  END IF;
  IF p_mode IS NULL OR p_mode NOT IN ('new', 'into', 'discard') THEN
    RETURN public.rpc_error('invalid_input', 'p_mode must be new, into or discard');
  END IF;
  IF p_mode = 'into' AND p_target_child_id IS NULL THEN
    RETURN public.rpc_error('invalid_input', 'p_target_child_id is required when p_mode is into');
  END IF;
  IF p_ticket IS NULL OR p_ticket = '' OR char_length(p_ticket) > 200 THEN
    RETURN public.rpc_error('ticket_invalid', 'this ticket is not valid');
  END IF;

  v_hash := sha256(convert_to(p_ticket, 'UTF8'));
  SELECT t.guest_id INTO v_guest FROM public.guest_merge_tickets AS t WHERE t.token_hash = v_hash;
  IF NOT FOUND THEN
    RETURN public.rpc_error('ticket_invalid', 'this ticket is not valid');
  END IF;

  -- One merge at a time per account and per guest, always in id order.
  FOR v_lock_id IN SELECT x.id FROM (SELECT unnest(ARRAY[v_uid, v_guest]) AS id) AS x ORDER BY x.id LOOP
    PERFORM pg_advisory_xact_lock(hashtextextended('child_profiles:' || v_lock_id::text, 0));
  END LOOP;

  SELECT * INTO v_ticket FROM public.guest_merge_tickets AS t WHERE t.token_hash = v_hash FOR UPDATE;
  IF NOT FOUND THEN
    RETURN public.rpc_error('ticket_invalid', 'this ticket is not valid');
  END IF;

  IF v_ticket.used_at IS NOT NULL THEN
    IF v_ticket.used_by = v_uid AND v_ticket.used_mode = p_mode AND v_ticket.used_target IS NOT DISTINCT FROM v_target_id THEN
      RETURN public.rpc_ok(v_ticket.result || jsonb_build_object('already', true));
    END IF;
    RETURN public.rpc_error('ticket_used', 'this ticket was already used');
  END IF;
  IF v_ticket.expires_at < now() THEN
    RETURN public.rpc_error('ticket_expired', 'this ticket has expired');
  END IF;
  IF v_guest = v_uid THEN
    RETURN public.rpc_error('same_user', 'the ticket belongs to the signed-in account itself');
  END IF;
  SELECT u.is_anonymous INTO v_guest_is_anonymous FROM auth.users AS u WHERE u.id = v_guest;
  IF NOT FOUND THEN
    RETURN public.rpc_error('ticket_invalid', 'this ticket is not valid');
  END IF;
  IF NOT v_guest_is_anonymous THEN
    RETURN public.rpc_error('not_guest', 'the ticket user is no longer a guest');
  END IF;

  SELECT COALESCE(array_agg(c.id ORDER BY c.created_at, c.id), '{}') INTO v_guest_children
  FROM public.child_profiles AS c WHERE c.owner_id = v_guest;

  IF p_mode = 'into' THEN
    SELECT * INTO v_target FROM public.child_profiles AS c
    WHERE c.id = p_target_child_id AND c.owner_id = v_uid AND c.archived_at IS NULL;
    IF NOT FOUND THEN
      RETURN public.rpc_error('child_not_found', 'p_target_child_id is not an active profile of this account');
    END IF;
    v_rules := public.rules_for(v_target.age_group);
    IF v_rules IS NULL THEN
      RETURN public.rpc_error('rules_missing', format('app_config has no rules.%s', v_target.age_group));
    END IF;
  ELSIF p_mode = 'new' THEN
    v_limit := public.profile_limit_for(v_uid);
    IF (SELECT count(*) FROM public.child_profiles AS c
        WHERE c.owner_id IN (v_uid, v_guest) AND c.archived_at IS NULL) > v_limit THEN
      RETURN public.rpc_error('profile_limit', format('this account would have more than %s active profile(s)', v_limit));
    END IF;
  END IF;

  -- Same child locks as submit_attempts, in id order, so a late upload cannot interleave with the move.
  FOR v_lock_id IN
    SELECT x.id FROM (SELECT unnest(v_guest_children || ARRAY[v_target_id]) AS id) AS x WHERE x.id IS NOT NULL ORDER BY x.id
  LOOP
    PERFORM pg_advisory_xact_lock(hashtextextended('child:' || v_lock_id::text, 0));
  END LOOP;

  IF p_mode = 'new' THEN
    UPDATE public.child_profiles AS c SET owner_id = v_uid WHERE c.owner_id = v_guest;
    v_moved := v_guest_children;
    SELECT count(*)::integer INTO v_attempts_moved FROM public.lesson_attempts AS a WHERE a.child_id = ANY (v_guest_children);

  ELSIF p_mode = 'into' THEN
    v_moved := v_guest_children;
    SELECT COALESCE(array_agg(DISTINCT a.lesson_id), '{}'), COALESCE(array_agg(DISTINCT a.local_date), '{}')
      INTO v_lessons, v_dates
    FROM public.lesson_attempts AS a WHERE a.child_id = ANY (v_guest_children);

    -- Progress of the guest first (stars and dates never go back), then each lesson is recomputed from the
    -- combined attempts: refresh_lesson_progress keeps the higher stars and the earlier dates.
    INSERT INTO public.lesson_progress AS lp (
      child_id, lesson_id, stars, best_score, first_pass_at, mastered_at, last_completed_at, attempts_count, updated_at
    )
    SELECT v_target.id, g.lesson_id, max(g.stars), max(g.best_score), min(g.first_pass_at), min(g.mastered_at),
           max(g.last_completed_at), 0, now()
    FROM public.lesson_progress AS g
    WHERE g.child_id = ANY (v_guest_children)
    GROUP BY g.lesson_id
    ON CONFLICT (child_id, lesson_id) DO UPDATE SET
      stars = GREATEST(lp.stars, excluded.stars),
      best_score = GREATEST(lp.best_score, excluded.best_score),
      first_pass_at = LEAST(lp.first_pass_at, excluded.first_pass_at),
      mastered_at = LEAST(lp.mastered_at, excluded.mastered_at),
      last_completed_at = GREATEST(lp.last_completed_at, excluded.last_completed_at),
      updated_at = now();

    -- quiz_answers follow by attempt_id; local_date of each attempt stays as the guest profile computed it.
    UPDATE public.lesson_attempts AS a SET child_id = v_target.id WHERE a.child_id = ANY (v_guest_children);
    GET DIAGNOSTICS v_attempts_moved = ROW_COUNT;

    FOR v_lesson IN
      SELECT l FROM unnest(v_lessons) AS l
      UNION
      SELECT lp.lesson_id FROM public.lesson_progress AS lp WHERE lp.child_id = v_target.id
    LOOP
      PERFORM public.refresh_lesson_progress(v_target.id, v_lesson, v_rules);
    END LOOP;
    FOREACH v_date IN ARRAY v_dates LOOP
      PERFORM public.refresh_activity_day(v_target.id, v_date);
    END LOOP;
  END IF;

  v_result := jsonb_build_object(
    'mode', p_mode,
    'already', false,
    'moved_profile_ids', to_jsonb(v_moved),
    'target_child_id', v_target_id,
    'attempts_moved', v_attempts_moved,
    'profiles', COALESCE((
      SELECT jsonb_agg(public.child_profile_json(c) ORDER BY c.created_at, c.id)
      FROM public.child_profiles AS c
      WHERE c.owner_id = v_uid AND c.archived_at IS NULL
    ), '[]'::jsonb)
  );

  UPDATE public.guest_merge_tickets AS t
  SET used_at = now(), used_by = v_uid, used_mode = p_mode, used_target = v_target_id, result = v_result
  WHERE t.token_hash = v_hash;

  -- What is left of the guest (profiles not moved, sessions, tokens) goes by cascade.
  DELETE FROM auth.users AS u WHERE u.id = v_guest;

  RETURN public.rpc_ok(v_result);
END;
$$;

-- =============================================================================================
-- archive_child_profile / restore_child_profile / delete_child_profile (p_child_id)
-- Accounts only (a guest gets needs_account); only the owner (child_not_found otherwise).
--   archive  sets archived_at = now(); again on an archived profile: success, archived_at unchanged.
--   restore  clears archived_at when the account has room (active < limit), else profile_limit;
--            on an active profile: success, unchanged.
--   delete   removes an ARCHIVED profile and everything under it (not_archived for an active one).
-- data: child_profile_json (delete: {id, deleted: true})
-- =============================================================================================
CREATE FUNCTION public.archive_child_profile(p_child_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_profile public.child_profiles;
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
  END IF;
  IF p_child_id IS NULL THEN
    RETURN public.rpc_error('invalid_input', 'p_child_id is required');
  END IF;
  IF public.is_guest_user(v_uid) THEN
    RETURN public.rpc_error('needs_account', 'sign in with an account to manage profiles');
  END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended('child_profiles:' || v_uid::text, 0));
  SELECT * INTO v_profile FROM public.child_profiles AS c WHERE c.id = p_child_id AND c.owner_id = v_uid;
  IF NOT FOUND THEN
    RETURN public.rpc_error('child_not_found', 'p_child_id is not a profile of this account');
  END IF;
  IF v_profile.archived_at IS NULL THEN
    UPDATE public.child_profiles AS c SET archived_at = now() WHERE c.id = v_profile.id RETURNING * INTO v_profile;
  END IF;
  RETURN public.rpc_ok(public.child_profile_json(v_profile));
END;
$$;

CREATE FUNCTION public.restore_child_profile(p_child_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_profile public.child_profiles;
  v_limit integer;
  v_active integer;
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
  END IF;
  IF p_child_id IS NULL THEN
    RETURN public.rpc_error('invalid_input', 'p_child_id is required');
  END IF;
  IF public.is_guest_user(v_uid) THEN
    RETURN public.rpc_error('needs_account', 'sign in with an account to manage profiles');
  END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended('child_profiles:' || v_uid::text, 0));
  SELECT * INTO v_profile FROM public.child_profiles AS c WHERE c.id = p_child_id AND c.owner_id = v_uid;
  IF NOT FOUND THEN
    RETURN public.rpc_error('child_not_found', 'p_child_id is not a profile of this account');
  END IF;
  IF v_profile.archived_at IS NOT NULL THEN
    v_limit := public.profile_limit_for(v_uid);
    SELECT count(*)::integer INTO v_active
    FROM public.child_profiles AS c WHERE c.owner_id = v_uid AND c.archived_at IS NULL;
    IF v_active >= v_limit THEN
      RETURN public.rpc_error('profile_limit', format('this account already has %s active profile(s), its limit', v_active));
    END IF;
    UPDATE public.child_profiles AS c SET archived_at = NULL WHERE c.id = v_profile.id RETURNING * INTO v_profile;
  END IF;
  RETURN public.rpc_ok(public.child_profile_json(v_profile));
END;
$$;

CREATE FUNCTION public.delete_child_profile(p_child_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_profile public.child_profiles;
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
  END IF;
  IF p_child_id IS NULL THEN
    RETURN public.rpc_error('invalid_input', 'p_child_id is required');
  END IF;
  IF public.is_guest_user(v_uid) THEN
    RETURN public.rpc_error('needs_account', 'sign in with an account to manage profiles');
  END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended('child_profiles:' || v_uid::text, 0));
  SELECT * INTO v_profile FROM public.child_profiles AS c WHERE c.id = p_child_id AND c.owner_id = v_uid;
  IF NOT FOUND THEN
    RETURN public.rpc_error('child_not_found', 'p_child_id is not a profile of this account');
  END IF;
  IF v_profile.archived_at IS NULL THEN
    RETURN public.rpc_error('not_archived', 'archive the profile first, then delete it');
  END IF;
  -- Same lock as submit_attempts, so a late upload for this profile finishes (or is rejected) cleanly.
  PERFORM pg_advisory_xact_lock(hashtextextended('child:' || v_profile.id::text, 0));
  DELETE FROM public.child_profiles AS c WHERE c.id = v_profile.id;
  RETURN public.rpc_ok(jsonb_build_object('id', v_profile.id, 'deleted', true));
END;
$$;

REVOKE ALL ON FUNCTION
  public.delete_my_account(),
  public.create_merge_ticket(),
  public.merge_guest(text, text, uuid),
  public.archive_child_profile(uuid),
  public.restore_child_profile(uuid),
  public.delete_child_profile(uuid)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION
  public.delete_my_account(),
  public.create_merge_ticket(),
  public.merge_guest(text, text, uuid),
  public.archive_child_profile(uuid),
  public.restore_child_profile(uuid),
  public.delete_child_profile(uuid)
  TO authenticated, service_role;
