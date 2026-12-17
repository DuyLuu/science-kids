-- Declared state (SK-183): delete the account, merge a guest into an account, archive / restore / delete a profile.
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
  v_moved uuid[] := '{}'::uuid[];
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

  SELECT COALESCE(array_agg(c.id ORDER BY c.created_at, c.id), '{}'::uuid[]) INTO v_guest_children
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
    SELECT COALESCE(array_agg(DISTINCT a.lesson_id), '{}'::uuid[]), COALESCE(array_agg(DISTINCT a.local_date), '{}'::date[])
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
      SELECT u.l FROM unnest(v_lessons) AS u (l)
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
