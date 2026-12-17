-- SK-185 (17/12/2026) · Parent report: table usage_days, RPCs submit_usage and get_parent_report, the gate flag.
-- New RPCs only: no existing signature changes, so the app already in the field keeps working.
-- Same state as database/supabase/schemas/70_parent_report.sql (+ the seed below, never overwritten).
-- SK-088 later replaces the body of public.has_premium(uuid).

INSERT INTO public.app_config (key, value) VALUES
  ('parent_report_gate', '"open"'::jsonb)
ON CONFLICT (key) DO NOTHING;


-- =============================================================================================
-- 1. usage_days: seconds the app was in the foreground for one profile, per local day and per install.
--    The app sends running totals per (child, local_date, install_id); the server keeps the GREATEST of the old
--    and new value, so a repeated, late or out-of-order upload never double counts. No session, no start or end time.
--    Kept 90 days (submit_usage deletes older rows of the profiles it writes).
-- =============================================================================================
CREATE TABLE public.usage_days (
  child_id uuid NOT NULL REFERENCES public.child_profiles (id) ON DELETE CASCADE,
  local_date date NOT NULL,
  -- Random id made by the app at install time (same as lesson_attempts.install_id); not a device identifier.
  install_id uuid NOT NULL,
  seconds_total integer NOT NULL CONSTRAINT usage_days_seconds_total_check CHECK (seconds_total BETWEEN 0 AND 86400),
  seconds_lesson integer NOT NULL CONSTRAINT usage_days_seconds_lesson_check CHECK (seconds_lesson >= 0),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (child_id, local_date, install_id),
  CONSTRAINT usage_days_lesson_le_total_check CHECK (seconds_lesson <= seconds_total)
);

COMMENT ON TABLE public.usage_days IS
  'Foreground seconds per profile, local day and install (SK-185). Written only by submit_usage (GREATEST); kept 90 days.';

ALTER TABLE public.usage_days ENABLE ROW LEVEL SECURITY;

CREATE POLICY usage_days_select_own ON public.usage_days
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.child_profiles c
    WHERE c.id = usage_days.child_id AND c.owner_id = (SELECT auth.uid())
  ));

REVOKE ALL ON TABLE public.usage_days FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.usage_days TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.usage_days TO service_role;

-- =============================================================================================
-- 2. Internal helpers: the gate flag and the premium check.
-- =============================================================================================

-- app_config 'parent_report_gate' = "open" | "premium". A missing key or any other value counts as "premium" (closed).
CREATE FUNCTION public.parent_report_gate()
RETURNS text
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT COALESCE(
    (SELECT 'open' FROM public.app_config AS c WHERE c.key = 'parent_report_gate' AND c.value = '"open"'::jsonb),
    'premium')
$$;

-- Does the parent account have a paid plan? Always false for now: SK-088 replaces the body with a read of
-- billing_entitlements (status IN ('active', 'grace')). The plan belongs to the account, not to the device.
CREATE FUNCTION public.has_premium(p_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT false
$$;

-- =============================================================================================
-- 3. submit_usage(p_usage jsonb)
--    p_usage: array of 1..62 {child_id, local_date "YYYY-MM-DD", install_id, seconds_total, seconds_lesson}.
--    error_code: not_authenticated, account_not_found, invalid_input, needs_account.
--    data.results[i] = {index (0-based), status: stored | unchanged | rejected, error_code?}
--    item error_code: child_not_found, invalid_item, date_out_of_range.
--    Does not look at the gate flag (the history must exist when the gate closes and the parent later subscribes).
-- =============================================================================================
CREATE FUNCTION public.submit_usage(p_usage jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  c_max_batch constant integer := 62;
  v_uid uuid := auth.uid();
  v_child_id uuid;
  v_child public.child_profiles;
  v_elem jsonb;
  v_index integer;
  v_results jsonb := '[]'::jsonb;
  v_date date;
  v_today date;
  v_install uuid;
  v_total integer;
  v_lesson integer;
  v_status text;
  v_code text;
  v_touched uuid[] := ARRAY[]::uuid[];
  v_rows integer;
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
  END IF;
  IF p_usage IS NULL OR jsonb_typeof(p_usage) <> 'array' OR jsonb_array_length(p_usage) = 0
     OR jsonb_array_length(p_usage) > c_max_batch THEN
    RETURN public.rpc_error('invalid_input', format('p_usage must be a JSON array of 1 to %s items', c_max_batch));
  END IF;
  IF public.is_guest_user(v_uid) THEN
    RETURN public.rpc_error('needs_account', 'sign in with an account to send usage');
  END IF;

  -- Lock the caller's profiles named in the batch, in id order (same lock as submit_attempts).
  FOR v_child_id IN
    SELECT c.id
    FROM public.child_profiles AS c
    WHERE c.owner_id = v_uid
      AND c.id::text IN (
        SELECT lower(e ->> 'child_id') FROM jsonb_array_elements(p_usage) AS e WHERE jsonb_typeof(e) = 'object'
      )
    ORDER BY c.id
  LOOP
    PERFORM pg_advisory_xact_lock(hashtextextended('child:' || v_child_id::text, 0));
  END LOOP;

  FOR v_elem, v_index IN
    SELECT t.e, (t.ord - 1)::integer FROM jsonb_array_elements(p_usage) WITH ORDINALITY AS t(e, ord)
  LOOP
    v_status := NULL;
    v_code := NULL;

    -- Shape first.
    IF jsonb_typeof(v_elem) <> 'object'
       OR jsonb_typeof(v_elem -> 'child_id') IS DISTINCT FROM 'string'
       OR (v_elem ->> 'child_id') !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
       OR jsonb_typeof(v_elem -> 'install_id') IS DISTINCT FROM 'string'
       OR (v_elem ->> 'install_id') !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
       OR jsonb_typeof(v_elem -> 'local_date') IS DISTINCT FROM 'string'
       OR (v_elem ->> 'local_date') !~ '^\d{4}-\d{2}-\d{2}$'
       OR jsonb_typeof(v_elem -> 'seconds_total') IS DISTINCT FROM 'number'
       OR (v_elem ->> 'seconds_total') !~ '^\d{1,9}$'
       OR jsonb_typeof(v_elem -> 'seconds_lesson') IS DISTINCT FROM 'number'
       OR (v_elem ->> 'seconds_lesson') !~ '^\d{1,9}$' THEN
      v_status := 'rejected'; v_code := 'invalid_item';
    ELSE
      BEGIN
        v_date := (v_elem ->> 'local_date')::date;
      EXCEPTION WHEN data_exception THEN
        v_date := NULL;
      END;
      v_total := (v_elem ->> 'seconds_total')::integer;
      v_lesson := (v_elem ->> 'seconds_lesson')::integer;
      IF v_date IS NULL OR v_total > 86400 OR v_lesson > v_total THEN
        v_status := 'rejected'; v_code := 'invalid_item';
      END IF;
    END IF;

    IF v_status IS NULL THEN
      SELECT * INTO v_child FROM public.child_profiles AS c
      WHERE c.id = (v_elem ->> 'child_id')::uuid AND c.owner_id = v_uid;
      IF NOT FOUND THEN
        v_status := 'rejected'; v_code := 'child_not_found';
      ELSE
        v_today := public.local_date(now(), v_child.timezone);
        IF v_date < v_today - 35 OR v_date > v_today + 1 THEN
          v_status := 'rejected'; v_code := 'date_out_of_range';
        END IF;
      END IF;
    END IF;

    IF v_status IS NULL THEN
      v_install := (v_elem ->> 'install_id')::uuid;
      INSERT INTO public.usage_days AS u (child_id, local_date, install_id, seconds_total, seconds_lesson)
      VALUES (v_child.id, v_date, v_install, v_total, v_lesson)
      ON CONFLICT (child_id, local_date, install_id) DO UPDATE
        SET seconds_total = GREATEST(u.seconds_total, EXCLUDED.seconds_total),
            seconds_lesson = GREATEST(u.seconds_lesson, EXCLUDED.seconds_lesson),
            updated_at = now()
        WHERE EXCLUDED.seconds_total > u.seconds_total OR EXCLUDED.seconds_lesson > u.seconds_lesson;
      GET DIAGNOSTICS v_rows = ROW_COUNT;
      v_status := CASE WHEN v_rows > 0 THEN 'stored' ELSE 'unchanged' END;
      IF NOT (v_child.id = ANY (v_touched)) THEN
        v_touched := v_touched || v_child.id;
      END IF;
    END IF;

    v_results := v_results || jsonb_build_array(
      jsonb_strip_nulls(jsonb_build_object('index', v_index, 'status', v_status, 'error_code', v_code)));
  END LOOP;

  -- Retention: 90 days, only for the profiles written now.
  IF cardinality(v_touched) > 0 THEN
    DELETE FROM public.usage_days AS u
    USING public.child_profiles AS c
    WHERE c.id = u.child_id AND u.child_id = ANY (v_touched)
      AND u.local_date < public.local_date(now(), c.timezone) - 90;
  END IF;

  RETURN public.rpc_ok(jsonb_build_object('results', v_results));
END;
$$;

-- =============================================================================================
-- 4. get_parent_report(p_child_id, p_range)  p_range: '7d' | '30d'. Read only.
--    error_code: not_authenticated, account_not_found, invalid_input, needs_account, premium_required,
--    child_not_found, rules_missing (in this order). A hidden profile of the account is readable.
-- =============================================================================================
CREATE FUNCTION public.get_parent_report(p_child_id uuid, p_range text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_gate text;
  v_child public.child_profiles;
  v_rules jsonb;
  v_len integer;
  v_today date;
  v_from date;
  v_pfrom date;
  v_pto date;
  v_days jsonb;
  v_totals jsonb;
  v_previous jsonb;
  v_lessons jsonb;
  v_items jsonb;
  v_studied jsonb;
  v_streak jsonb;
  v_usage_since date;
BEGIN
  IF v_uid IS NULL THEN
    RETURN public.rpc_error('not_authenticated', 'sign in first (an anonymous session is enough)');
  END IF;
  IF NOT public.account_exists(v_uid) THEN
    RETURN public.rpc_error('account_not_found', 'this account no longer exists (it was deleted)');
  END IF;
  IF p_child_id IS NULL OR p_range IS NULL OR p_range NOT IN ('7d', '30d') THEN
    RETURN public.rpc_error('invalid_input', 'p_child_id is required and p_range is 7d or 30d');
  END IF;
  IF public.is_guest_user(v_uid) THEN
    RETURN public.rpc_error('needs_account', 'sign in with an account to see the report');
  END IF;
  v_gate := public.parent_report_gate();
  IF v_gate = 'premium' AND NOT public.has_premium(v_uid) THEN
    RETURN public.rpc_error('premium_required', 'the parent report needs a paid plan');
  END IF;

  SELECT * INTO v_child FROM public.child_profiles AS c WHERE c.id = p_child_id AND c.owner_id = v_uid;
  IF NOT FOUND THEN
    RETURN public.rpc_error('child_not_found', 'p_child_id is not a profile of this account');
  END IF;
  v_rules := public.rules_for(v_child.age_group);
  IF v_rules IS NULL THEN
    RETURN public.rpc_error('rules_missing', format('app_config has no rules.%s', v_child.age_group));
  END IF;

  v_len := CASE p_range WHEN '7d' THEN 7 ELSE 30 END;
  v_today := public.local_date(now(), v_child.timezone);
  v_from := v_today - (v_len - 1);
  v_pto := v_from - 1;
  v_pfrom := v_pto - (v_len - 1);

  -- One row per day of both periods; the minutes of a day are capped at 1440 after summing the installs.
  WITH g AS (
    SELECT s.d::date AS d FROM generate_series(v_pfrom::timestamp, v_today::timestamp, interval '1 day') AS s(d)
  ), u AS (
    SELECT x.local_date,
           LEAST(1440, ceil(sum(x.seconds_total) / 60.0))::integer AS sm,
           ceil(sum(x.seconds_lesson) / 60.0)::integer AS lm
    FROM public.usage_days AS x
    WHERE x.child_id = v_child.id AND x.local_date BETWEEN v_pfrom AND v_today
    GROUP BY x.local_date
  ), per_day AS (
    SELECT g.d,
           COALESCE(u.sm, 0) AS screen_minutes,
           LEAST(COALESCE(u.lm, 0), COALESCE(u.sm, 0)) AS lesson_minutes,
           COALESCE(a.lessons_completed, 0) AS lesson_attempts
    FROM g
    LEFT JOIN u ON u.local_date = g.d
    LEFT JOIN public.activity_days AS a ON a.child_id = v_child.id AND a.local_date = g.d
  )
  SELECT
    (SELECT jsonb_agg(jsonb_build_object('date', p.d, 'screen_minutes', p.screen_minutes,
                                         'lesson_minutes', p.lesson_minutes, 'lesson_attempts', p.lesson_attempts)
                      ORDER BY p.d) FROM per_day AS p WHERE p.d >= v_from),
    (SELECT jsonb_build_object(
        'screen_minutes', COALESCE(sum(p.screen_minutes), 0)::integer,
        'lesson_minutes', COALESCE(sum(p.lesson_minutes), 0)::integer,
        'lesson_attempts', COALESCE(sum(p.lesson_attempts), 0)::integer,
        'active_days', count(*) FILTER (WHERE p.lesson_attempts >= 1))
     FROM per_day AS p WHERE p.d >= v_from),
    (SELECT jsonb_build_object(
        'screen_minutes', COALESCE(sum(p.screen_minutes), 0)::integer,
        'lesson_attempts', COALESCE(sum(p.lesson_attempts), 0)::integer,
        'active_days', count(*) FILTER (WHERE p.lesson_attempts >= 1))
     FROM per_day AS p WHERE p.d <= v_pto)
  INTO v_days, v_totals, v_previous;

  -- Distinct lessons and quiz counts of both periods (completed attempts only; quiz slot only).
  v_totals := v_totals || (
    SELECT jsonb_build_object(
      'distinct_lessons', (SELECT count(DISTINCT a.lesson_id) FROM public.lesson_attempts AS a
                           WHERE a.child_id = v_child.id AND a.completed_at IS NOT NULL AND a.local_date BETWEEN v_from AND v_today),
      'quiz_answers', count(*),
      'quiz_first_try_correct', count(*) FILTER (WHERE q.points = 1))
    FROM public.quiz_answers AS q
    JOIN public.lesson_attempts AS a ON a.id = q.attempt_id
    WHERE a.child_id = v_child.id AND a.completed_at IS NOT NULL AND a.local_date BETWEEN v_from AND v_today AND q.slot = 'quiz'
  );
  v_previous := jsonb_build_object('from', v_pfrom, 'to', v_pto) || v_previous || (
    SELECT jsonb_build_object(
      'distinct_lessons', (SELECT count(DISTINCT a.lesson_id) FROM public.lesson_attempts AS a
                           WHERE a.child_id = v_child.id AND a.completed_at IS NOT NULL AND a.local_date BETWEEN v_pfrom AND v_pto),
      'quiz_answers', count(*),
      'quiz_first_try_correct', count(*) FILTER (WHERE q.points = 1))
    FROM public.quiz_answers AS q
    JOIN public.lesson_attempts AS a ON a.id = q.attempt_id
    WHERE a.child_id = v_child.id AND a.completed_at IS NOT NULL AND a.local_date BETWEEN v_pfrom AND v_pto AND q.slot = 'quiz'
  );

  SELECT COALESCE(jsonb_agg(l.j ORDER BY l.last_at DESC, l.lesson_id), '[]'::jsonb) INTO v_lessons
  FROM (
    SELECT r.lesson_id, r.last_at, jsonb_build_object(
        'lesson_id', r.lesson_id,
        'stars', COALESCE(lp.stars, 0),
        'best_score', COALESCE(lp.best_score, 0),
        'attempts_in_range', r.n,
        'last_completed_at', public.iso_utc(r.last_at),
        'first_completed_in_range', r.first_date BETWEEN v_from AND v_today) AS j
    FROM (
      SELECT a.lesson_id,
             count(*) FILTER (WHERE a.local_date BETWEEN v_from AND v_today)::integer AS n,
             max(a.completed_at) FILTER (WHERE a.local_date BETWEEN v_from AND v_today) AS last_at,
             min(a.local_date) AS first_date
      FROM public.lesson_attempts AS a
      WHERE a.child_id = v_child.id AND a.completed_at IS NOT NULL
      GROUP BY a.lesson_id
    ) AS r
    LEFT JOIN public.lesson_progress AS lp ON lp.child_id = v_child.id AND lp.lesson_id = r.lesson_id
    WHERE r.n >= 1
    ORDER BY r.last_at DESC, r.lesson_id
    LIMIT 100
  ) AS l;

  SELECT COALESCE(jsonb_agg(i.j ORDER BY i.last_at DESC, i.item_id), '[]'::jsonb) INTO v_items
  FROM (
    SELECT q.item_id, max(a.completed_at) AS last_at, jsonb_build_object(
        'item_id', q.item_id,
        'lesson_id', (array_agg(a.lesson_id ORDER BY a.completed_at DESC, a.id DESC))[1],
        'answered', count(*)::integer,
        'first_try_correct', (count(*) FILTER (WHERE q.points = 1))::integer,
        'last_points', (array_agg(q.points ORDER BY a.completed_at DESC, a.id DESC))[1],
        'last_answered_at', public.iso_utc(max(a.completed_at))) AS j
    FROM public.quiz_answers AS q
    JOIN public.lesson_attempts AS a ON a.id = q.attempt_id
    WHERE a.child_id = v_child.id AND a.completed_at IS NOT NULL AND a.local_date BETWEEN v_from AND v_today AND q.slot = 'quiz'
    GROUP BY q.item_id
    ORDER BY max(a.completed_at) DESC, q.item_id
    LIMIT 400
  ) AS i;

  SELECT COALESCE(jsonb_agg(d.local_date ORDER BY d.local_date), '[]'::jsonb) INTO v_studied
  FROM public.activity_days AS d
  WHERE d.child_id = v_child.id AND d.lessons_completed >= 1;
  v_streak := public.compute_streak(v_studied, v_today, v_rules)
           || jsonb_build_object('studied_today', v_studied @> jsonb_build_array(v_today));

  SELECT min(x.local_date) INTO v_usage_since FROM public.usage_days AS x WHERE x.child_id = v_child.id;

  RETURN public.rpc_ok(jsonb_build_object(
    'gate', v_gate,
    'child', public.child_profile_json(v_child),
    'range', p_range, 'today', v_today, 'from', v_from, 'to', v_today,
    'days', v_days,
    'totals', v_totals,
    'previous', v_previous,
    'streak', v_streak,
    'lessons', v_lessons,
    'items', v_items,
    'usage_since', v_usage_since
  ));
END;
$$;

REVOKE ALL ON FUNCTION
  public.parent_report_gate(),
  public.has_premium(uuid),
  public.submit_usage(jsonb),
  public.get_parent_report(uuid, text)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_usage(jsonb), public.get_parent_report(uuid, text)
  TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.parent_report_gate(), public.has_premium(uuid) TO service_role;
