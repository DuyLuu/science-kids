-- SK-185 · usage_days, submit_usage (S4, S5, S7), get_parent_report (S1, S2, S3, S6), RLS and cascade (S8).
-- Every user and row is made by this file inside the transaction that db-apply rolls back. The fixture rows are
-- written as postgres (direct INSERT) so the quiz item ids are the same across attempts; the RPCs run as the user.

SELECT plan(102);

CREATE FUNCTION pg_temp.amr(p_method text, p_ago integer) RETURNS jsonb LANGUAGE sql AS $$
  SELECT jsonb_build_array(jsonb_build_object('method', p_method, 'timestamp', extract(epoch FROM now())::bigint - p_ago))
$$;

CREATE FUNCTION pg_temp.rpc_c(p_user uuid, p_amr jsonb, p_sql text) RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE
  v_result text;
BEGIN
  PERFORM set_config('request.jwt.claims', jsonb_strip_nulls(jsonb_build_object(
    'sub', p_user, 'role', 'authenticated', 'amr', p_amr,
    'is_anonymous', COALESCE((SELECT u.is_anonymous FROM auth.users AS u WHERE u.id = p_user), false)
  ))::text, true);
  EXECUTE 'SET LOCAL ROLE authenticated';
  EXECUTE p_sql INTO v_result;
  RESET ROLE;
  PERFORM set_config('request.jwt.claims', '', true);
  RETURN v_result::jsonb;
END;
$$;

CREATE FUNCTION pg_temp.report(p_user uuid, p_child uuid, p_range text) RETURNS jsonb LANGUAGE sql AS $$
  SELECT pg_temp.rpc(p_user, format('SELECT public.get_parent_report(%L, %L)', p_child, p_range))
$$;

CREATE FUNCTION pg_temp.usage(p_user uuid, p_items jsonb) RETURNS jsonb LANGUAGE sql AS $$
  SELECT pg_temp.rpc(p_user, format('SELECT public.submit_usage(%L::jsonb)', p_items))
$$;

-- One usage element as the app sends it.
CREATE FUNCTION pg_temp.u(p_child uuid, p_date date, p_install uuid, p_total integer, p_lesson integer) RETURNS jsonb LANGUAGE sql AS $$
  SELECT jsonb_build_object('child_id', p_child, 'local_date', p_date, 'install_id', p_install,
                            'seconds_total', p_total, 'seconds_lesson', p_lesson)
$$;

-- Noon, Ho Chi Minh time, of the given local date.
CREATE FUNCTION pg_temp.noon(p_date date) RETURNS timestamptz LANGUAGE sql AS $$
  SELECT (p_date::timestamp + time '12:00') AT TIME ZONE 'Asia/Ho_Chi_Minh'
$$;

-- A completed attempt of p_child on p_date with quiz answers [(item, points)]; returns the attempt id.
CREATE FUNCTION pg_temp.fx_attempt(p_child uuid, p_lesson uuid, p_date date, p_points jsonb, p_slot text DEFAULT 'quiz') RETURNS uuid LANGUAGE plpgsql AS $$
DECLARE
  v_id uuid := gen_random_uuid();
  v_e jsonb;
  v_n integer := 0;
BEGIN
  INSERT INTO public.lesson_attempts (id, child_id, lesson_id, started_at, completed_at, local_date, score, max_score, duration_s, xp)
  VALUES (v_id, p_child, p_lesson, pg_temp.noon(p_date) - interval '5 minutes', pg_temp.noon(p_date), p_date, 3, 6, 300, 60);
  FOR v_e IN SELECT jsonb_array_elements(p_points) LOOP
    v_n := v_n + 1;
    INSERT INTO public.quiz_answers (attempt_id, item_id, slot, item_order, correct, points, tries)
    VALUES (v_id, (v_e ->> 0)::uuid, p_slot, v_n, (v_e ->> 1)::integer = 1, (v_e ->> 1)::smallint, 1);
  END LOOP;
  RETURN v_id;
END;
$$;

CREATE TEMP TABLE t AS
SELECT pg_temp.new_user(false) AS a, pg_temp.new_user(false) AS b, pg_temp.new_user(false) AS c, pg_temp.new_user(true) AS g,
       public.local_date(now(), 'Asia/Ho_Chi_Minh') AS today,
       public.local_date(now(), 'America/Los_Angeles') AS la_today,
       '11111111-1111-4111-8111-111111111111'::uuid AS l1,
       '22222222-2222-4222-8222-222222222222'::uuid AS l2,
       'aaaaaaa1-0000-4000-8000-000000000001'::uuid AS i1, 'aaaaaaa2-0000-4000-8000-000000000002'::uuid AS i2,
       'aaaaaaa3-0000-4000-8000-000000000003'::uuid AS i3, 'aaaaaaa4-0000-4000-8000-000000000004'::uuid AS i4,
       'bbbbbbb1-0000-4000-8000-000000000001'::uuid AS inst1, 'bbbbbbb2-0000-4000-8000-000000000002'::uuid AS inst2,
       'bbbbbbb3-0000-4000-8000-000000000003'::uuid AS inst3;
ALTER TABLE t ADD COLUMN lan uuid, ADD COLUMN bin uuid, ADD COLUMN other uuid, ADD COLUMN la uuid, ADD COLUMN gk uuid;
UPDATE t SET lan = pg_temp.new_child(a), other = pg_temp.new_child(b), la = pg_temp.new_child(c, 'America/Los_Angeles'), gk = pg_temp.new_child(g);
UPDATE t SET bin = (pg_temp.rpc(a, format('SELECT public.create_child_profile(%L, %L, %s, %L, %L, %L)', 'Bin', 'ech', 3, 'bilingual', 'both', 'Asia/Ho_Chi_Minh')) #>> '{data,id}')::uuid;
SELECT is((SELECT count(*)::integer FROM t WHERE lan IS NOT NULL AND bin IS NOT NULL AND other IS NOT NULL AND la IS NOT NULL AND gk IS NOT NULL),
          1, 'fixture: Lan, Bin (account A), a profile of B, one of C (Los Angeles), one of the guest');

-- Fixture of Lan. Attempts: L1 10 days ago (before a 7-day range) and 2 days ago; L2 yesterday and today.
SELECT pg_temp.fx_attempt(lan, l1, today - 10, jsonb_build_array(jsonb_build_array(i1, 0))) FROM t;
SELECT pg_temp.fx_attempt(lan, l1, today - 2, jsonb_build_array(jsonb_build_array(i1, 1), jsonb_build_array(i2, 0))) FROM t;
SELECT pg_temp.fx_attempt(lan, l2, today - 1, jsonb_build_array(jsonb_build_array(i3, 0), jsonb_build_array(i4, 1))) FROM t;
SELECT pg_temp.fx_attempt(lan, l2, today, jsonb_build_array(jsonb_build_array(i3, 1), jsonb_build_array(i4, 0))) FROM t;
-- A warm-up answer never counts as a quiz answer; an attempt that is not completed is ignored.
SELECT pg_temp.fx_attempt(lan, l1, today - 2, jsonb_build_array(jsonb_build_array(gen_random_uuid(), 1)), 'warmup') FROM t;
INSERT INTO public.lesson_attempts (id, child_id, lesson_id, started_at, completed_at, local_date, score, max_score, duration_s, xp)
SELECT gen_random_uuid(), lan, l2, pg_temp.noon(today - 3), NULL, today - 3, 1, 6, 60, 0 FROM t;
INSERT INTO public.lesson_progress (child_id, lesson_id, stars, best_score, last_completed_at, attempts_count)
SELECT lan, l1, 2, 5, pg_temp.noon(today - 2), 2 FROM t UNION ALL SELECT lan, l2, 1, 3, pg_temp.noon(today), 2 FROM t;
INSERT INTO public.activity_days (child_id, local_date, minutes, lessons_completed)
SELECT lan, today - 10, 5, 1 FROM t UNION ALL SELECT lan, today - 2, 5, 2 FROM t
UNION ALL SELECT lan, today - 1, 5, 1 FROM t UNION ALL SELECT lan, today, 5, 1 FROM t;
-- Usage: two installs on day -3 (600 + 660 s = 21 min), one install 8 days ago (20 min, previous period).
INSERT INTO public.usage_days (child_id, local_date, install_id, seconds_total, seconds_lesson)
SELECT lan, today - 3, inst1, 600, 300 FROM t UNION ALL SELECT lan, today - 3, inst2, 660, 0 FROM t
UNION ALL SELECT lan, today - 8, inst1, 1200, 600 FROM t;
SELECT pass('fixture written (4 completed attempts + 1 open + 1 warm-up answer, progress, 4 activity days, 3 usage rows)');

-- =============================================================================================
-- Grants, RLS (S3, S8)
-- =============================================================================================
SELECT is((SELECT relrowsecurity FROM pg_class WHERE oid = 'public.usage_days'::regclass), true, 'S8 usage_days has RLS');
SELECT is(
  (SELECT array_agg(p.cmd::text) FROM pg_policies AS p WHERE p.schemaname = 'public' AND p.tablename = 'usage_days'),
  ARRAY['SELECT'], 'S8 usage_days has one policy, SELECT');
SELECT is(has_table_privilege('authenticated', 'public.usage_days', 'INSERT, UPDATE, DELETE'), false, 'S8 authenticated cannot write usage_days');
SELECT is(has_table_privilege('authenticated', 'public.usage_days', 'SELECT'), true, 'S8 authenticated can SELECT usage_days');
SELECT is(has_table_privilege('anon', 'public.usage_days', 'SELECT'), false, 'S8 anon has no privilege on usage_days');
SELECT is(has_table_privilege('service_role', 'public.usage_days', 'SELECT, INSERT, UPDATE, DELETE'), true, 'S8 service_role has full access');
SELECT is((SELECT pg_temp.as_user(a, 'SELECT count(*) FROM public.usage_days') FROM t), '3', 'S8 A sees the 3 usage rows of Lan');
SELECT is((SELECT pg_temp.as_user(b, 'SELECT count(*) FROM public.usage_days') FROM t), '0', 'S8 B sees none of A''s usage_days');
SELECT throws_ok($$SELECT pg_temp.as_user((SELECT a FROM t), format('INSERT INTO public.usage_days VALUES (%L, now()::date, gen_random_uuid(), 1, 1)', (SELECT lan FROM t)))$$,
  '42501', NULL, 'S8 authenticated cannot INSERT usage_days');
SELECT throws_ok($$SELECT pg_temp.as_user((SELECT a FROM t), 'UPDATE public.usage_days SET seconds_total = 0')$$, '42501', NULL, 'S8 authenticated cannot UPDATE usage_days');
SELECT throws_ok($$SELECT pg_temp.as_user((SELECT a FROM t), 'DELETE FROM public.usage_days')$$, '42501', NULL, 'S8 authenticated cannot DELETE usage_days');
SELECT throws_ok($$SELECT pg_temp.run_as('anon', NULL, 'SELECT public.get_parent_report(gen_random_uuid(), ''7d'')')$$, '42501', NULL, 'S3 anon cannot call get_parent_report');
SELECT throws_ok($$SELECT pg_temp.run_as('anon', NULL, 'SELECT public.submit_usage(''[]''::jsonb)')$$, '42501', NULL, 'S3 anon cannot call submit_usage');
SELECT throws_ok($$SELECT pg_temp.as_user((SELECT a FROM t), 'SELECT public.has_premium(auth.uid())')$$, '42501', NULL, 'has_premium is internal');
SELECT throws_ok($$SELECT pg_temp.as_user((SELECT a FROM t), 'SELECT public.parent_report_gate()')$$, '42501', NULL, 'parent_report_gate is internal');
SELECT is((SELECT value FROM public.app_config WHERE key = 'parent_report_gate'), '"open"'::jsonb, 'S9 the delta seeded parent_report_gate = "open"');

-- =============================================================================================
-- S1. Open gate, 7 days
-- =============================================================================================
CREATE TEMP TABLE r7 AS SELECT pg_temp.report(a, lan, '7d') AS r FROM t;
SELECT is((SELECT r ->> 'success' FROM r7), 'true', 'S1 open gate: success');
SELECT is((SELECT pg_temp.keys(r) FROM r7), ARRAY['data', 'error', 'error_code', 'success'], 'S1 result is {success, error_code, error, data}');
SELECT is((SELECT pg_temp.keys(r -> 'data') FROM r7),
  ARRAY['child', 'days', 'from', 'gate', 'items', 'lessons', 'previous', 'range', 'streak', 'to', 'today', 'totals', 'usage_since'],
  'S1 data keys');
SELECT is((SELECT r #>> '{data,gate}' FROM r7), 'open', 'S1 gate = open');
SELECT is((SELECT jsonb_array_length(r #> '{data,days}') FROM r7), 7, 'S1 days has 7 elements');
SELECT is((SELECT r #>> '{data,days,0,date}' FROM r7), (SELECT (today - 6)::text FROM t), 'S1 first day is today - 6');
SELECT is((SELECT r #>> '{data,days,6,date}' FROM r7), (SELECT today::text FROM t), 'S1 last day is today');
SELECT is((SELECT r #>> '{data,today}' FROM r7), (SELECT today::text FROM t), 'S1 today is the local date of the profile');
SELECT is((SELECT r #>> '{data,from}' FROM r7), (SELECT (today - 6)::text FROM t), 'S1 from = today - 6');
SELECT is((SELECT r #>> '{data,child,id}' FROM r7), (SELECT lan::text FROM t), 'S1 child is Lan');
SELECT is((SELECT d ->> 'screen_minutes' FROM r7, jsonb_array_elements(r #> '{data,days}') AS d WHERE d ->> 'date' = (SELECT (today - 3)::text FROM t)),
  '21', 'S1 two installs on one day: ceil((600 + 660) / 60) = 21 minutes');
SELECT is((SELECT d ->> 'lesson_minutes' FROM r7, jsonb_array_elements(r #> '{data,days}') AS d WHERE d ->> 'date' = (SELECT (today - 3)::text FROM t)),
  '5', 'S1 lesson_minutes = ceil(300 / 60) = 5');
SELECT is((SELECT d ->> 'lesson_attempts' FROM r7, jsonb_array_elements(r #> '{data,days}') AS d WHERE d ->> 'date' = (SELECT (today - 2)::text FROM t)),
  '2', 'S1 lesson_attempts comes from activity_days');
SELECT is((SELECT count(*)::integer FROM r7, jsonb_array_elements(r #> '{data,days}') AS d WHERE d ->> 'date' = (SELECT (today - 8)::text FROM t)),
  0, 'S1 the day 8 days ago is not in days');
SELECT is((SELECT r #> '{data,totals}' FROM r7),
  '{"screen_minutes": 21, "lesson_minutes": 5, "lesson_attempts": 4, "distinct_lessons": 2, "active_days": 3, "quiz_answers": 6, "quiz_first_try_correct": 3}'::jsonb,
  'S1 totals (by hand: 21 min, 4 attempts, lessons L1 + L2, 3 active days, 6 quiz answers, 3 right at the first try)');
SELECT is((SELECT (r #> '{data,previous}') - 'from' - 'to' FROM r7),
  '{"screen_minutes": 20, "lesson_attempts": 1, "distinct_lessons": 1, "active_days": 1, "quiz_answers": 1, "quiz_first_try_correct": 0}'::jsonb,
  'S1 previous period: the 20 minutes of 8 days ago and the attempt of 10 days ago');
SELECT is((SELECT jsonb_build_array(r #>> '{data,previous,from}', r #>> '{data,previous,to}') FROM r7),
  (SELECT jsonb_build_array((today - 13)::text, (today - 7)::text) FROM t), 'S1 previous = the 7 days before the range');
SELECT is((SELECT jsonb_agg(l ->> 'lesson_id' ORDER BY ord) FROM r7, jsonb_array_elements(r #> '{data,lessons}') WITH ORDINALITY AS x(l, ord)),
  (SELECT jsonb_build_array(l2::text, l1::text) FROM t), 'S1 lessons: last completed first (L2, then L1)');
SELECT is((SELECT (l - 'last_completed_at') FROM r7, jsonb_array_elements(r #> '{data,lessons}') AS l WHERE l ->> 'lesson_id' = (SELECT l2::text FROM t)),
  (SELECT jsonb_build_object('lesson_id', l2, 'stars', 1, 'best_score', 3, 'attempts_in_range', 2, 'first_completed_in_range', true) FROM t),
  'S1 L2 was first learned in the range');
SELECT is((SELECT (l - 'last_completed_at') FROM r7, jsonb_array_elements(r #> '{data,lessons}') AS l WHERE l ->> 'lesson_id' = (SELECT l1::text FROM t)),
  (SELECT jsonb_build_object('lesson_id', l1, 'stars', 2, 'best_score', 5, 'attempts_in_range', 2, 'first_completed_in_range', false) FROM t),
  'S1 L1 was learned before the range (first_completed_in_range false; 2 attempts in range: the quiz one and the warm-up one)');
SELECT is((SELECT jsonb_agg(i - 'last_answered_at' ORDER BY i ->> 'item_id') FROM r7, jsonb_array_elements(r #> '{data,items}') AS i),
  (SELECT jsonb_build_array(
     jsonb_build_object('item_id', i1, 'lesson_id', l1, 'answered', 1, 'first_try_correct', 1, 'last_points', 1),
     jsonb_build_object('item_id', i2, 'lesson_id', l1, 'answered', 1, 'first_try_correct', 0, 'last_points', 0),
     jsonb_build_object('item_id', i3, 'lesson_id', l2, 'answered', 2, 'first_try_correct', 1, 'last_points', 1),
     jsonb_build_object('item_id', i4, 'lesson_id', l2, 'answered', 2, 'first_try_correct', 1, 'last_points', 0)) FROM t),
  'S1 items (quiz slot of completed attempts in the range; last_points from the latest attempt)');
SELECT is((SELECT r #>> '{data,streak,studied_days}' FROM r7), '3', 'S1 streak: today, yesterday and 2 days ago');
SELECT is((SELECT r #>> '{data,streak,studied_today}' FROM r7), 'true', 'S1 streak: studied today');
SELECT is((SELECT r #>> '{data,usage_since}' FROM r7), (SELECT (today - 8)::text FROM t), 'S1 usage_since = the first day with a usage row');

CREATE TEMP TABLE r30 AS SELECT pg_temp.report(a, lan, '30d') AS r FROM t;
SELECT is((SELECT jsonb_array_length(r #> '{data,days}') FROM r30), 30, 'S1 30d has 30 elements');
SELECT is((SELECT r #>> '{data,totals,distinct_lessons}' FROM r30), '2', 'S1 30d: distinct lessons');
SELECT is((SELECT r #>> '{data,totals,screen_minutes}' FROM r30), '41', 'S1 30d: 21 + 20 minutes');
SELECT is((SELECT (l ->> 'first_completed_in_range') FROM r30, jsonb_array_elements(r #> '{data,lessons}') AS l WHERE l ->> 'lesson_id' = (SELECT l1::text FROM t)),
  'true', 'S1 30d: L1 (10 days ago) was first learned in the 30-day range');

-- Read only: the report wrote nothing.
SELECT is((SELECT count(*)::integer FROM public.usage_days WHERE child_id = (SELECT lan FROM t)), 3, 'S1 get_parent_report writes nothing');

-- =============================================================================================
-- S2. Closed gate
-- =============================================================================================
UPDATE public.app_config SET value = '"premium"' WHERE key = 'parent_report_gate';
SELECT is((SELECT pg_temp.report(a, lan, '7d') ->> 'error_code' FROM t), 'premium_required', 'S2 gate premium, has_premium false -> premium_required');
SELECT is((SELECT pg_temp.report(a, lan, '7d') -> 'data' FROM t), 'null'::jsonb, 'S2 premium_required carries no report data');
DELETE FROM public.app_config WHERE key = 'parent_report_gate';
SELECT is((SELECT pg_temp.report(a, lan, '7d') ->> 'error_code' FROM t), 'premium_required', 'S2 missing key -> closed');
INSERT INTO public.app_config (key, value) VALUES ('parent_report_gate', '"abc"');
SELECT is((SELECT pg_temp.report(a, lan, '7d') ->> 'error_code' FROM t), 'premium_required', 'S2 unknown value "abc" -> closed');
UPDATE public.app_config SET value = '1' WHERE key = 'parent_report_gate';
SELECT is((SELECT pg_temp.report(a, lan, '7d') ->> 'error_code' FROM t), 'premium_required', 'S2 number value -> closed');
UPDATE public.app_config SET value = '"open"' WHERE key = 'parent_report_gate';
SELECT is((SELECT pg_temp.report(a, lan, '7d') ->> 'success' FROM t), 'true', 'S2 back to "open" -> success');
-- submit_usage ignores the gate (decision 6).
UPDATE public.app_config SET value = '"premium"' WHERE key = 'parent_report_gate';
SELECT is((SELECT pg_temp.usage(a, jsonb_build_array(pg_temp.u(lan, today, inst1, 10, 5))) ->> 'success' FROM t), 'true', 'S2 submit_usage works when the gate is closed');
UPDATE public.app_config SET value = '"open"' WHERE key = 'parent_report_gate';
DELETE FROM public.usage_days WHERE child_id = (SELECT lan FROM t) AND local_date = (SELECT today FROM t);

-- =============================================================================================
-- S3. Permissions and input
-- =============================================================================================
SELECT is((SELECT pg_temp.report(g, gk, '7d') ->> 'error_code' FROM t), 'needs_account', 'S3 guest: get_parent_report -> needs_account');
SELECT is((SELECT pg_temp.usage(g, jsonb_build_array(pg_temp.u(gk, today, inst1, 10, 5))) ->> 'error_code' FROM t), 'needs_account', 'S3 guest: submit_usage -> needs_account');
SELECT is((SELECT pg_temp.report(b, lan, '7d') ->> 'error_code' FROM t), 'child_not_found', 'S3 B asks for the profile of A -> child_not_found');
SELECT is((SELECT pg_temp.rpc(a, 'SELECT public.archive_child_profile(' || quote_literal(bin) || ')') ->> 'success' FROM t), 'true', 'S3 setup: A hides Bin');
SELECT is((SELECT pg_temp.report(a, bin, '7d') ->> 'success' FROM t), 'true', 'S3 a hidden profile of the account can still be read');
SELECT is((SELECT pg_temp.report(a, NULL, '7d') ->> 'error_code' FROM t), 'invalid_input', 'S3 null child -> invalid_input');
SELECT is((SELECT pg_temp.report(a, lan, '14d') ->> 'error_code' FROM t), 'invalid_input', 'S3 range 14d -> invalid_input');
SELECT is((SELECT pg_temp.report(a, lan, NULL) ->> 'error_code' FROM t), 'invalid_input', 'S3 null range -> invalid_input');
SELECT is((SELECT pg_temp.report(NULL, lan, '7d') ->> 'error_code' FROM t), 'not_authenticated', 'S3 no JWT sub -> not_authenticated');
SELECT is((SELECT pg_temp.usage(NULL, '[]'::jsonb) ->> 'error_code' FROM t), 'not_authenticated', 'S3 submit_usage without a user -> not_authenticated');
SELECT is((SELECT pg_temp.usage(gen_random_uuid(), '[]'::jsonb) ->> 'error_code' FROM t), 'account_not_found', 'S3 unknown user: submit_usage -> account_not_found');
SELECT is((SELECT pg_temp.report(gen_random_uuid(), lan, '7d') ->> 'error_code' FROM t), 'account_not_found', 'S3 unknown user: get_parent_report -> account_not_found');
-- Order: invalid_input comes before needs_account.
SELECT is((SELECT pg_temp.report(g, gk, '14d') ->> 'error_code' FROM t), 'invalid_input', 'S3 guest with a bad range: invalid_input first');

-- =============================================================================================
-- S4. submit_usage is idempotent, GREATEST, several installs
-- =============================================================================================
SELECT is((SELECT pg_temp.usage(a, jsonb_build_array(pg_temp.u(lan, today, inst1, 600, 300))) #>> '{data,results,0,status}' FROM t), 'stored', 'S4 first upload: stored');
SELECT is((SELECT pg_temp.usage(a, jsonb_build_array(pg_temp.u(lan, today, inst1, 600, 300))) #>> '{data,results,0,status}' FROM t), 'unchanged', 'S4 same upload again: unchanged');
SELECT is((SELECT seconds_total || '/' || seconds_lesson FROM public.usage_days WHERE child_id = (SELECT lan FROM t) AND local_date = (SELECT today FROM t) AND install_id = (SELECT inst1 FROM t)),
  '600/300', 'S4 the row stays 600/300');
SELECT is((SELECT pg_temp.usage(a, jsonb_build_array(pg_temp.u(lan, today, inst1, 500, 200))) #>> '{data,results,0,status}' FROM t), 'unchanged', 'S4 an older (smaller) value: unchanged');
SELECT is((SELECT seconds_total || '/' || seconds_lesson FROM public.usage_days WHERE child_id = (SELECT lan FROM t) AND local_date = (SELECT today FROM t) AND install_id = (SELECT inst1 FROM t)),
  '600/300', 'S4 still 600/300 after the older value');
SELECT is((SELECT pg_temp.usage(a, jsonb_build_array(pg_temp.u(lan, today, inst1, 900, 300))) #>> '{data,results,0,status}' FROM t), 'stored', 'S4 a larger total: stored');
SELECT is((SELECT seconds_total || '/' || seconds_lesson FROM public.usage_days WHERE child_id = (SELECT lan FROM t) AND local_date = (SELECT today FROM t) AND install_id = (SELECT inst1 FROM t)),
  '900/300', 'S4 now 900/300');
SELECT is((SELECT pg_temp.usage(a, jsonb_build_array(pg_temp.u(lan, today, inst2, 300, 0))) #>> '{data,results,0,status}' FROM t), 'stored', 'S4 second install: stored');
SELECT is((SELECT d ->> 'screen_minutes' FROM t, jsonb_array_elements(pg_temp.report(a, lan, '7d') #> '{data,days}') AS d WHERE d ->> 'date' = today::text),
  '20', 'S4 today = ceil((900 + 300) / 60) = 20 minutes');
SELECT is((SELECT pg_temp.usage(a, jsonb_build_array(pg_temp.u(lan, today, inst1, 900, 400))) #>> '{data,results,0,status}' FROM t), 'stored', 'S4 only seconds_lesson grew: stored');

-- =============================================================================================
-- S5. Per-item checks, batch limits
-- =============================================================================================
CREATE TEMP TABLE s5 AS
SELECT pg_temp.usage(a, jsonb_build_array(
  pg_temp.u(lan, today - 1, inst1, 120, 60),            -- 0 valid
  pg_temp.u(other, today, inst1, 100, 50),               -- 1 profile of B
  pg_temp.u(lan, today, inst3, 100, 200),                -- 2 lesson > total
  pg_temp.u(lan, today + 2, inst3, 100, 50),             -- 3 tomorrow + 1
  pg_temp.u(lan, today - 36, inst3, 100, 50),            -- 4 too old
  pg_temp.u(lan, today, inst3, 90000, 50),               -- 5 90000 seconds
  pg_temp.u(lan, today - 35, inst3, 100, 50),            -- 6 oldest allowed
  pg_temp.u(lan, today + 1, inst3, 100, 50),             -- 7 tomorrow (a time zone ahead)
  '{"child_id": "nope"}'::jsonb,                         -- 8 wrong shape
  '5'::jsonb,                                            -- 9 not an object
  pg_temp.u(lan, today, inst3, 100, 50) || '{"seconds_total": 10.5}'::jsonb,  -- 10 fraction
  pg_temp.u(lan, today, inst3, 100, 50) || '{"local_date": "2026-02-30"}'::jsonb  -- 11 impossible date
)) AS r FROM t;
SELECT is((SELECT r ->> 'success' FROM s5), 'true', 'S5 the call succeeds; items carry their own status');
SELECT is((SELECT jsonb_agg(x -> 'status' ORDER BY (x ->> 'index')::integer) FROM s5, jsonb_array_elements(r #> '{data,results}') AS x),
  '["stored", "rejected", "rejected", "rejected", "rejected", "rejected", "stored", "stored", "rejected", "rejected", "rejected", "rejected"]'::jsonb,
  'S5 statuses by index');
SELECT is((SELECT jsonb_agg(x -> 'error_code' ORDER BY (x ->> 'index')::integer) FROM s5, jsonb_array_elements(r #> '{data,results}') AS x),
  '[null, "child_not_found", "invalid_item", "date_out_of_range", "date_out_of_range", "invalid_item", null, null, "invalid_item", "invalid_item", "invalid_item", "invalid_item"]'::jsonb,
  'S5 error codes by index');
SELECT is((SELECT count(*)::integer FROM public.usage_days WHERE child_id = (SELECT other FROM t)), 0, 'S5 nothing written for the profile of B');
SELECT is((SELECT pg_temp.usage(a, (SELECT jsonb_agg(pg_temp.u(lan, today, gen_random_uuid(), 10, 5)) FROM t, generate_series(1, 63))) ->> 'error_code' FROM t),
  'invalid_input', 'S5 63 items -> invalid_input');
SELECT is((SELECT count(*)::integer FROM public.usage_days WHERE child_id = (SELECT lan FROM t) AND local_date = (SELECT today FROM t)), 2, 'S5 the refused batch wrote nothing');
SELECT is((SELECT pg_temp.usage(a, '[]'::jsonb) ->> 'error_code' FROM t), 'invalid_input', 'S5 empty array -> invalid_input');
SELECT is((SELECT pg_temp.usage(a, '{"a": 1}'::jsonb) ->> 'error_code' FROM t), 'invalid_input', 'S5 not an array -> invalid_input');
SELECT is((SELECT pg_temp.usage(a, (SELECT jsonb_agg(pg_temp.u(lan, today - 20, gen_random_uuid(), 10, 5)) FROM t, generate_series(1, 62))) ->> 'success' FROM t),
  'true', 'S5 62 items is accepted');

-- =============================================================================================
-- S6. Time zone, cap
-- =============================================================================================
SELECT is((SELECT pg_temp.report(c, la, '7d') #>> '{data,today}' FROM t), (SELECT la_today::text FROM t), 'S6 today follows the time zone of the profile (Los Angeles)');
SELECT is((SELECT pg_temp.report(c, la, '7d') #>> '{data,from}' FROM t), (SELECT (la_today - 6)::text FROM t), 'S6 from = today - 6 in Los Angeles');
INSERT INTO public.usage_days (child_id, local_date, install_id, seconds_total, seconds_lesson)
SELECT la, la_today - 1, i, 86400, 80000 FROM t, unnest(ARRAY[inst1, inst2, inst3]) AS i;
SELECT is((SELECT d ->> 'screen_minutes' FROM t, jsonb_array_elements(pg_temp.report(c, la, '7d') #> '{data,days}') AS d WHERE d ->> 'date' = (la_today - 1)::text),
  '1440', 'S6 three installs of 24 h: screen_minutes capped at 1440');
SELECT is((SELECT d ->> 'lesson_minutes' FROM t, jsonb_array_elements(pg_temp.report(c, la, '7d') #> '{data,days}') AS d WHERE d ->> 'date' = (la_today - 1)::text),
  '1440', 'S6 lesson_minutes capped (240000 s = 4000 min) to screen_minutes');
SELECT is((SELECT count(*)::integer FROM t, jsonb_array_elements(pg_temp.report(a, lan, '30d') #> '{data,days}') AS d
           WHERE (d ->> 'lesson_minutes')::integer > (d ->> 'screen_minutes')::integer OR (d ->> 'screen_minutes')::integer > 1440),
  0, 'S6 every day: lesson_minutes <= screen_minutes <= 1440');
SELECT is((SELECT pg_temp.usage(c, jsonb_build_array(pg_temp.u(la, la_today + 1, inst1, 60, 0))) #>> '{data,results,0,status}' FROM t),
  'stored', 'S6 submit_usage checks the date range in the time zone of the profile (tomorrow in Los Angeles)');

-- =============================================================================================
-- S7. Retention (90 days), only for the profiles written
-- =============================================================================================
INSERT INTO public.usage_days (child_id, local_date, install_id, seconds_total, seconds_lesson)
SELECT lan, today - 91, inst1, 60, 0 FROM t UNION ALL SELECT bin, today - 91, inst1, 60, 0 FROM t UNION ALL SELECT lan, today - 90, inst1, 60, 0 FROM t;
SELECT is((SELECT pg_temp.usage(a, jsonb_build_array(pg_temp.u(lan, today, inst1, 900, 400))) ->> 'success' FROM t), 'true', 'S7 Lan sends usage');
SELECT is((SELECT count(*)::integer FROM public.usage_days WHERE child_id = (SELECT lan FROM t) AND local_date = (SELECT today - 91 FROM t)), 0, 'S7 the 91-day-old row of Lan is gone');
SELECT is((SELECT count(*)::integer FROM public.usage_days WHERE child_id = (SELECT lan FROM t) AND local_date = (SELECT today - 90 FROM t)), 1, 'S7 the 90-day-old row stays');
SELECT is((SELECT count(*)::integer FROM public.usage_days WHERE child_id = (SELECT bin FROM t) AND local_date = (SELECT today - 91 FROM t)), 1, 'S7 Bin sent nothing: its old row stays');

-- =============================================================================================
-- S8. Cascade
-- =============================================================================================
SELECT is((SELECT pg_temp.rpc(a, 'SELECT public.delete_child_profile(' || quote_literal(bin) || ')') ->> 'success' FROM t), 'true', 'S8 delete_child_profile(Bin)');
SELECT is((SELECT count(*)::integer FROM public.usage_days WHERE child_id = (SELECT bin FROM t)), 0, 'S8 Bin has no usage_days left');
SELECT is((SELECT pg_temp.rpc_c(a, pg_temp.amr('otp', 5), 'SELECT public.delete_my_account()') ->> 'success' FROM t), 'true', 'S8 delete_my_account(A)');
SELECT is((SELECT count(*)::integer FROM public.usage_days WHERE child_id = (SELECT lan FROM t)), 0, 'S8 Lan has no usage_days left after the account is deleted');
SELECT is((SELECT pg_temp.report(a, lan, '7d') ->> 'error_code' FROM t), 'account_not_found', 'S3 old JWT after deletion: get_parent_report -> account_not_found');
SELECT is((SELECT pg_temp.usage(a, jsonb_build_array(pg_temp.u(lan, today, inst1, 10, 5))) ->> 'error_code' FROM t), 'account_not_found', 'S3 old JWT after deletion: submit_usage -> account_not_found');

SELECT * FROM finish();
