-- SK-183 follow-up: merge_guest with explicitly typed array defaults and a named column for unnest (plpgsql_check
-- warning 42804). Same behaviour; same state as database/supabase/schemas/60_account_rpc.sql.

CREATE OR REPLACE FUNCTION public.merge_guest(p_ticket text, p_mode text, p_target_child_id uuid DEFAULT NULL)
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
