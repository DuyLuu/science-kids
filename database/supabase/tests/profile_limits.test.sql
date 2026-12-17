-- SK-182 S1-S9 · profile limit by account type (guest 1, parent 2, app_config 'profile_limits'),
-- list_child_profiles, two sessions of one account on two profiles, no reading across accounts.
-- Every user and row is made by this file inside the transaction that db-apply rolls back.

SELECT plan(44);

-- Like pg_temp.rpc, but the JWT carries a session_id: two devices of the same account.
CREATE FUNCTION pg_temp.rpc_session(p_user uuid, p_session uuid, p_sql text)
RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE
  v_result text;
BEGIN
  PERFORM set_config('request.jwt.claims', jsonb_build_object(
    'sub', p_user, 'role', 'authenticated', 'session_id', p_session,
    'is_anonymous', (SELECT u.is_anonymous FROM auth.users AS u WHERE u.id = p_user)
  )::text, true);
  EXECUTE 'SET LOCAL ROLE authenticated';
  EXECUTE p_sql INTO v_result;
  RESET ROLE;
  PERFORM set_config('request.jwt.claims', '', true);
  RETURN v_result::jsonb;
END;
$$;

-- create_child_profile called by p_user with a name and (optional) id; returns the whole result.
CREATE FUNCTION pg_temp.mk(p_user uuid, p_name text, p_id uuid DEFAULT NULL)
RETURNS jsonb LANGUAGE sql AS $$
  SELECT pg_temp.rpc(p_user, format('SELECT public.create_child_profile(%L, %L, 3, %L, %L, %L, %L)',
    p_name, 'ech', 'bilingual', 'both', 'Asia/Ho_Chi_Minh', p_id))
$$;

CREATE TEMP TABLE t AS
SELECT pg_temp.new_user(true) AS guest, pg_temp.new_user(false) AS parent, pg_temp.new_user(true) AS linking,
       pg_temp.new_user(true) AS other, pg_temp.new_user(false) AS parent_b, pg_temp.new_user(false) AS parent_c, pg_temp.new_user(false) AS parent_d,
       '11111111-1111-4111-8111-111111111111'::uuid AS lesson_1,
       'bbbbbbbb-0000-4000-8000-000000000001'::uuid AS att_1,
       'bbbbbbbb-0000-4000-8000-000000000002'::uuid AS att_2,
       'bbbbbbbb-0000-4000-8000-000000000003'::uuid AS att_3,
       'bbbbbbbb-0000-4000-8000-000000000004'::uuid AS att_4,
       'cccccccc-0000-4000-8000-000000000001'::uuid AS sess_1,
       'cccccccc-0000-4000-8000-000000000002'::uuid AS sess_2;

-- Internal helpers: not callable by clients.
SELECT is(
  (SELECT has_function_privilege('authenticated', 'public.profile_limit_for(uuid)', 'EXECUTE')), false,
  'profile_limit_for is not executable by authenticated');
SELECT is(
  (SELECT has_function_privilege('authenticated', 'public.is_guest_user(uuid)', 'EXECUTE')), false,
  'is_guest_user is not executable by authenticated');
SELECT is((SELECT value FROM public.app_config WHERE key = 'profile_limits'), '{"guest": 1, "parent": 2}'::jsonb,
  'seed: profile_limits = guest 1, parent 2');

-- S1. A guest has 1 profile; the second is refused.
CREATE TEMP TABLE g1 AS SELECT pg_temp.mk(guest, 'Minh') AS r FROM t;
CREATE TEMP TABLE g2 AS SELECT pg_temp.mk(guest, 'Su', gen_random_uuid()) AS r FROM t;
SELECT is((SELECT r -> 'success' FROM g1), 'true'::jsonb, 'S1 guest creates the first profile');
SELECT is((SELECT r ->> 'error_code' FROM g2), 'profile_limit', 'S1 guest second profile -> profile_limit');
SELECT is((SELECT count(*)::integer FROM public.child_profiles WHERE owner_id = (SELECT guest FROM t)), 1, 'S1 the guest still has 1 profile');

-- S2. A parent account: 2 yes, 3 no.
CREATE TEMP TABLE p1 AS SELECT pg_temp.mk(parent, 'Minh') AS r FROM t;
CREATE TEMP TABLE p2 AS SELECT pg_temp.mk(parent, 'Su') AS r FROM t;
CREATE TEMP TABLE p3 AS SELECT pg_temp.mk(parent, 'Bo') AS r FROM t;
SELECT is((SELECT r -> 'success' FROM p1), 'true'::jsonb, 'S2 parent creates profile 1');
SELECT is((SELECT r -> 'success' FROM p2), 'true'::jsonb, 'S2 parent creates profile 2');
SELECT is((SELECT r ->> 'error_code' FROM p3), 'profile_limit', 'S2 parent third profile -> profile_limit');
SELECT is((SELECT count(*)::integer FROM public.child_profiles WHERE owner_id = (SELECT parent FROM t)), 2, 'S2 the parent has 2 profiles');

-- S3. A guest with a profile and progress links an email (is_anonymous false): keeps owner and progress, can add profile 2.
CREATE TEMP TABLE l1 AS SELECT pg_temp.mk(linking, 'Minh') AS r FROM t;
SELECT is(
  (SELECT pg_temp.submit(linking, jsonb_build_array(pg_temp.attempt(att_4, (SELECT (r #>> '{data,id}')::uuid FROM l1), lesson_1, '2026-10-02T02:00:00Z', 6))) #>> '{data,results,0,status}' FROM t),
  'inserted', 'S3 the guest has a stored attempt');
SELECT is((SELECT r ->> 'error_code' FROM (SELECT pg_temp.mk(linking, 'Su', gen_random_uuid()) AS r FROM t) AS x), 'profile_limit',
  'S3 before linking: second profile refused');
UPDATE auth.users SET is_anonymous = false, email = 'parent@example.test' WHERE id = (SELECT linking FROM t);
CREATE TEMP TABLE l2 AS SELECT pg_temp.mk(linking, 'Su') AS r FROM t;
SELECT is((SELECT r -> 'success' FROM l2), 'true'::jsonb, 'S3 after linking (the JWT claim may still say anonymous): second profile created');
SELECT is((SELECT owner_id FROM public.child_profiles WHERE id = (SELECT (r #>> '{data,id}')::uuid FROM l1)), (SELECT linking FROM t),
  'S3 owner_id of profile 1 is unchanged');
SELECT is(
  (SELECT stars FROM public.lesson_progress WHERE child_id = (SELECT (r #>> '{data,id}')::uuid FROM l1) AND lesson_id = (SELECT lesson_1 FROM t)),
  2::smallint, 'S3 lesson_progress of profile 1 is intact');

-- S4. Another limit in app_config; a missing key or a broken value falls back to 1 / 2.
UPDATE public.app_config SET value = '{"guest": 1, "parent": 3}'::jsonb WHERE key = 'profile_limits';
SELECT is((SELECT r -> 'success' FROM (SELECT pg_temp.mk(parent, 'Bo') AS r FROM t) AS x), 'true'::jsonb, 'S4 limit parent 3: third profile created');
SELECT is((SELECT pg_temp.rpc(parent, 'SELECT public.list_child_profiles()') #>> '{data,limit}' FROM t), '3', 'S4 list_child_profiles reads the new limit');
DELETE FROM public.app_config WHERE key = 'profile_limits';
SELECT is((SELECT pg_temp.rpc(parent, 'SELECT public.list_child_profiles()') #>> '{data,limit}' FROM t), '2', 'S4 key removed: parent default 2');
SELECT is((SELECT pg_temp.rpc(guest, 'SELECT public.list_child_profiles()') #>> '{data,limit}' FROM t), '1', 'S4 key removed: guest default 1');
SELECT is((SELECT r ->> 'error_code' FROM (SELECT pg_temp.mk(parent, 'Extra') AS r FROM t) AS x), 'profile_limit', 'S4 key removed: parent with 3 profiles cannot add more');
INSERT INTO public.app_config (key, value) VALUES ('profile_limits', '{"guest": "x", "parent": 0}'::jsonb);
SELECT is((SELECT pg_temp.rpc(parent, 'SELECT public.list_child_profiles()') #>> '{data,limit}' FROM t), '2', 'S4 broken parent value (0): default 2');
SELECT is((SELECT pg_temp.rpc(guest, 'SELECT public.list_child_profiles()') #>> '{data,limit}' FROM t), '1', 'S4 broken guest value ("x"): default 1');
UPDATE public.app_config SET value = '{"guest": 1, "parent": 2}'::jsonb WHERE key = 'profile_limits';

-- S5. The same p_id again when the account is full: the stored profile, created = false.
CREATE TEMP TABLE s5 AS SELECT pg_temp.mk(parent, 'Again', (SELECT (r #>> '{data,id}')::uuid FROM p2)) AS r FROM t;
SELECT is((SELECT r #>> '{data,created}' FROM s5), 'false', 'S5 full account + same p_id -> created = false');
SELECT is((SELECT r ->> 'error_code' FROM s5), NULL, 'S5 not profile_limit');
SELECT is((SELECT r #>> '{data,display_name}' FROM s5), 'Su', 'S5 the stored profile is returned unchanged');

-- S6. list_child_profiles.
SELECT is((SELECT (pg_temp.rpc(guest, 'SELECT public.list_child_profiles()') -> 'data') - 'profiles' FROM t), '{"is_guest": true, "limit": 1, "archived": []}'::jsonb, 'S6 guest: is_guest true, limit 1');
SELECT is(
  (SELECT pg_temp.rpc(parent_b, 'SELECT public.list_child_profiles()') -> 'data' FROM t),
  '{"is_guest": false, "limit": 2, "profiles": [], "archived": []}'::jsonb, 'S6 parent without profile: empty list');
CREATE TEMP TABLE s6_mk AS SELECT pg_temp.mk(parent_d, 'Minh') AS a, pg_temp.mk(parent_d, 'Su') AS b FROM t;
-- Inside one transaction now() is the same: give the second profile a later created_at.
UPDATE public.child_profiles SET created_at = created_at + interval '1 second' WHERE id = (SELECT (b #>> '{data,id}')::uuid FROM s6_mk);
CREATE TEMP TABLE s6 AS
SELECT pg_temp.rpc(parent_d, 'SELECT public.list_child_profiles()') AS r FROM t;
SELECT is((SELECT (r -> 'data') - 'profiles' FROM s6), '{"is_guest": false, "limit": 2, "archived": []}'::jsonb, 'S6 parent: is_guest false, limit 2');
SELECT is(
  (SELECT array_agg(p ->> 'display_name') FROM s6, jsonb_array_elements(r -> 'data' -> 'profiles') AS p),
  ARRAY['Minh', 'Su'], 'S6 two profiles in creation order');
SELECT is((SELECT pg_temp.keys((r #> '{data,profiles,0}')) FROM s6),
  ARRAY['age_group', 'archived_at', 'avatar', 'created_at', 'display_name', 'grade', 'id', 'language_mode', 'locked_reason', 'timezone', 'voice_mode'],
  'S6 a listed profile has the child_profile_json fields');
UPDATE public.child_profiles SET archived_at = now() WHERE id = (SELECT (b #>> '{data,id}')::uuid FROM s6_mk);
SELECT is(jsonb_array_length((SELECT pg_temp.rpc(parent_d, 'SELECT public.list_child_profiles()') #> '{data,profiles}' FROM t)), 1,
  'S6 an archived profile is not listed');
SELECT is(
  (SELECT count(*)::integer FROM jsonb_array_elements((SELECT pg_temp.rpc(other, 'SELECT public.list_child_profiles()') #> '{data,profiles}' FROM t))),
  0, 'S6 another account sees none of these profiles');
SELECT throws_ok($$SELECT pg_temp.run_as('anon', NULL, 'SELECT public.list_child_profiles()')$$, '42501', NULL, 'S6 anon cannot call list_child_profiles');

-- S7. Two sessions (same sub, different session_id) send attempts for two profiles, interleaved.
CREATE TEMP TABLE s7 AS
SELECT pg_temp.mk(parent_c, 'Minh') -> 'data' ->> 'id' AS c1, pg_temp.mk(parent_c, 'Su') -> 'data' ->> 'id' AS c2 FROM t;
SELECT is((SELECT pg_temp.rpc_session(parent_c, sess_1, format('SELECT public.submit_attempts(%L::jsonb)',
  jsonb_build_array(pg_temp.attempt(att_1, c1::uuid, lesson_1, '2026-10-02T02:00:00Z', 6)))) #>> '{data,results,0,status}' FROM t, s7),
  'inserted', 'S7 session 1 stores an attempt of profile 1');
SELECT is((SELECT pg_temp.rpc_session(parent_c, sess_2, format('SELECT public.submit_attempts(%L::jsonb)',
  jsonb_build_array(pg_temp.attempt(att_2, c2::uuid, lesson_1, '2026-10-02T02:05:00Z', 3)))) #>> '{data,results,0,status}' FROM t, s7),
  'inserted', 'S7 session 2 stores an attempt of profile 2');
SELECT is((SELECT pg_temp.rpc_session(parent_c, sess_1, format('SELECT public.submit_attempts(%L::jsonb)',
  jsonb_build_array(pg_temp.attempt(att_3, c1::uuid, lesson_1, '2026-10-03T02:00:00Z', 6)))) #>> '{data,results,0,status}' FROM t, s7),
  'inserted', 'S7 session 1 again');
SELECT is(
  (SELECT array_agg(a.child_id::text ORDER BY a.id) FROM public.lesson_attempts AS a WHERE a.id IN (SELECT att_1 FROM t UNION SELECT att_2 FROM t UNION SELECT att_3 FROM t)),
  (SELECT ARRAY[c1, c2, c1] FROM s7), 'S7 each attempt is stored under its own profile');
SELECT is(
  (SELECT jsonb_array_length(pg_temp.rpc_session(parent_c, sess_2, format('SELECT public.get_home(%L)', c1)) #> '{data,lessons}')::text || '/' ||
          (pg_temp.rpc_session(parent_c, sess_2, format('SELECT public.get_home(%L)', c2)) #>> '{data,lessons,0,attempts_count}') ||
          '/' || (pg_temp.rpc_session(parent_c, sess_1, format('SELECT public.get_home(%L)', c1)) #>> '{data,lessons,0,attempts_count}')
   FROM t, s7),
  '1/1/2', 'S7 get_home: profile 1 has 2 attempts, profile 2 has 1, from any session');

-- S8. The same attempt id from another session: stored once.
SELECT is((SELECT pg_temp.rpc_session(parent_c, sess_2, format('SELECT public.submit_attempts(%L::jsonb)',
  jsonb_build_array(pg_temp.attempt(att_1, c1::uuid, lesson_1, '2026-10-02T02:00:00Z', 6)))) #>> '{data,results,0,status}' FROM t, s7),
  'duplicate', 'S8 the same attempt id from the other session -> duplicate');
SELECT is((SELECT count(*)::integer FROM public.lesson_attempts WHERE id = (SELECT att_1 FROM t)), 1, 'S8 stored once');

-- S9. Another account cannot read these profiles, progress or attempts, nor through get_home or list.
SELECT is((SELECT pg_temp.as_user(other, 'SELECT count(*) FROM public.child_profiles') FROM t), '0', 'S9 other reads no profile');
SELECT is((SELECT pg_temp.as_user(other, 'SELECT count(*) FROM public.lesson_progress') FROM t), '0', 'S9 other reads no progress');
SELECT is((SELECT pg_temp.as_user(other, 'SELECT count(*) FROM public.lesson_attempts') FROM t), '0', 'S9 other reads no attempt');
SELECT is((SELECT pg_temp.rpc(other, format('SELECT public.get_home(%L)', c1)) ->> 'error_code' FROM t, s7), 'child_not_found', 'S9 get_home of a foreign profile -> child_not_found');

SELECT * FROM finish();
