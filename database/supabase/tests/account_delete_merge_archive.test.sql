-- SK-183 · delete_my_account (D), create_merge_ticket + merge_guest (M), archive / restore / delete a profile (H),
-- account_not_found on every RPC, the server-only table guest_merge_tickets.
-- Every user and row is made by this file inside the transaction that db-apply rolls back.

SELECT plan(117);

-- amr claim as GoTrue writes it after a login: [{"method": ..., "timestamp": <unix seconds>}], p_ago seconds ago.
CREATE FUNCTION pg_temp.amr(p_method text, p_ago integer) RETURNS jsonb LANGUAGE sql AS $$
  SELECT jsonb_build_array(jsonb_build_object('method', p_method, 'timestamp', extract(epoch FROM now())::bigint - p_ago))
$$;

-- Like pg_temp.rpc, with an amr claim (NULL: none). Works for a user that no longer exists too (the old JWT).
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

-- create_child_profile through the RPC; returns the profile id (NULL when refused).
CREATE FUNCTION pg_temp.mkc(p_user uuid, p_name text, p_grade integer DEFAULT 3) RETURNS uuid LANGUAGE sql AS $$
  SELECT (pg_temp.rpc(p_user, format('SELECT public.create_child_profile(%L, %L, %s, %L, %L, %L)',
    p_name, 'ech', p_grade, 'bilingual', 'both', 'Asia/Ho_Chi_Minh')) #>> '{data,id}')::uuid
$$;

-- One attempt (6 answers, p_correct right) sent for p_child by p_user; returns the status.
CREATE FUNCTION pg_temp.att(p_user uuid, p_child uuid, p_lesson uuid, p_at text, p_correct integer) RETURNS text LANGUAGE sql AS $$
  SELECT pg_temp.submit(p_user, jsonb_build_array(pg_temp.attempt(gen_random_uuid(), p_child, p_lesson, p_at::timestamptz, p_correct)))
         #>> '{data,results,0,status}'
$$;

-- Row counts of everything that hangs under the given profiles and account: profiles/attempts/progress/days/answers/tickets/users.
CREATE FUNCTION pg_temp.counts(p_children uuid[], p_user uuid) RETURNS text LANGUAGE sql AS $$
  SELECT concat_ws('/',
    (SELECT count(*) FROM public.child_profiles WHERE id = ANY (p_children)),
    (SELECT count(*) FROM public.lesson_attempts WHERE child_id = ANY (p_children)),
    (SELECT count(*) FROM public.lesson_progress WHERE child_id = ANY (p_children)),
    (SELECT count(*) FROM public.activity_days WHERE child_id = ANY (p_children)),
    (SELECT count(*) FROM public.quiz_answers WHERE attempt_id IN (SELECT id FROM public.lesson_attempts WHERE child_id = ANY (p_children))),
    (SELECT count(*) FROM public.guest_merge_tickets WHERE guest_id = p_user OR used_by = p_user),
    (SELECT count(*) FROM auth.users WHERE id = p_user))
$$;

CREATE TEMP TABLE t AS
SELECT pg_temp.new_user(false) AS acct, pg_temp.new_user(false) AS other, pg_temp.new_user(true) AS g0,
       '11111111-1111-4111-8111-111111111111'::uuid AS l1,
       '22222222-2222-4222-8222-222222222222'::uuid AS l2,
       '33333333-3333-4333-8333-333333333333'::uuid AS l3;

-- ---------------------------------------------------------------------------------------------
-- Server-only table and grants.
-- ---------------------------------------------------------------------------------------------
SELECT is(
  (SELECT jsonb_build_object('rls', c.relrowsecurity, 'authenticated', has_table_privilege('authenticated', c.oid, 'SELECT,INSERT,UPDATE,DELETE'),
     'anon', has_table_privilege('anon', c.oid, 'SELECT,INSERT,UPDATE,DELETE'), 'service_role', has_table_privilege('service_role', c.oid, 'SELECT,INSERT,UPDATE,DELETE'),
     'policies', (SELECT count(*) FROM pg_policies WHERE schemaname = 'public' AND tablename = 'guest_merge_tickets'))
   FROM pg_class AS c WHERE c.oid = 'public.guest_merge_tickets'::regclass),
  '{"rls": true, "authenticated": false, "anon": false, "service_role": true, "policies": 0}'::jsonb,
  'M6 guest_merge_tickets: RLS on, no policy, no grant to anon or authenticated, service_role only');
SELECT throws_ok($$SELECT pg_temp.as_user((SELECT acct FROM t), 'SELECT count(*) FROM public.guest_merge_tickets')$$, '42501', NULL,
  'M6 authenticated cannot SELECT guest_merge_tickets');
SELECT is(
  (SELECT jsonb_agg(p.proname ORDER BY p.proname) FROM pg_proc AS p
   WHERE p.pronamespace = 'public'::regnamespace
     AND p.proname IN ('account_exists', 'has_recent_email_otp') AND (has_function_privilege('authenticated', p.oid, 'EXECUTE') OR has_function_privilege('anon', p.oid, 'EXECUTE'))),
  NULL::jsonb, 'the SK-183 helpers are not callable by clients');
SELECT throws_ok($$SELECT pg_temp.run_as('anon', NULL, 'SELECT public.create_merge_ticket()')$$, '42501', NULL, 'M6 anon cannot call create_merge_ticket');
SELECT throws_ok($$SELECT pg_temp.run_as('anon', NULL, 'SELECT public.merge_guest(''x'', ''discard'')')$$, '42501', NULL, 'M6 anon cannot call merge_guest');
SELECT throws_ok($$SELECT pg_temp.run_as('anon', NULL, 'SELECT public.delete_my_account()')$$, '42501', NULL, 'D3 anon cannot call delete_my_account');
SELECT throws_ok($$SELECT pg_temp.run_as('anon', NULL, 'SELECT public.archive_child_profile(gen_random_uuid())')$$, '42501', NULL, 'H4 anon cannot call archive_child_profile');
SELECT throws_ok($$SELECT pg_temp.run_as('anon', NULL, 'SELECT public.restore_child_profile(gen_random_uuid())')$$, '42501', NULL, 'H4 anon cannot call restore_child_profile');
SELECT throws_ok($$SELECT pg_temp.run_as('anon', NULL, 'SELECT public.delete_child_profile(gen_random_uuid())')$$, '42501', NULL, 'H4 anon cannot call delete_child_profile');

-- ---------------------------------------------------------------------------------------------
-- H. Archive, restore, delete a profile. Account `acct`: Lan and Bin.
-- ---------------------------------------------------------------------------------------------
CREATE TEMP TABLE h AS SELECT pg_temp.mkc(acct, 'Lan') AS lan, pg_temp.mkc(acct, 'Bin') AS bin FROM t;
UPDATE public.child_profiles SET created_at = created_at + interval '1 second' WHERE id = (SELECT bin FROM h);
SELECT is((SELECT pg_temp.att(acct, lan, l1, '2026-10-02T02:00:00Z', 6) || '/' || pg_temp.att(acct, bin, l1, '2026-10-02T03:00:00Z', 6) || '/' || pg_temp.att(acct, bin, l2, '2026-10-03T03:00:00Z', 4) FROM t, h),
  'inserted/inserted/inserted', 'setup: Lan has 1 attempt, Bin has 2');

-- H1
CREATE TEMP TABLE h1 AS SELECT pg_temp.rpc(acct, format('SELECT public.archive_child_profile(%L)', bin)) AS r FROM t, h;
SELECT is((SELECT r ->> 'success' FROM h1), 'true', 'H1 archive Bin -> success');
SELECT isnt((SELECT r #>> '{data,archived_at}' FROM h1), NULL, 'H1 the answer is the profile with archived_at set');
CREATE TEMP TABLE h1l AS SELECT pg_temp.rpc(acct, 'SELECT public.list_child_profiles()') -> 'data' AS d FROM t;
SELECT is((SELECT jsonb_agg(p ->> 'display_name') FROM h1l, jsonb_array_elements(d -> 'profiles') AS p), '["Lan"]'::jsonb, 'H1 list: profiles = [Lan]');
SELECT is((SELECT jsonb_agg(p ->> 'display_name') FROM h1l, jsonb_array_elements(d -> 'archived') AS p), '["Bin"]'::jsonb, 'H1 list: archived = [Bin]');
SELECT is((SELECT pg_temp.mkc(acct, 'Su') IS NOT NULL FROM t), true, 'H1 a new profile can be created: Bin does not count against the limit');
UPDATE public.child_profiles SET archived_at = '2026-11-01T00:00:00Z' WHERE id = (SELECT bin FROM h);
SELECT is((SELECT pg_temp.rpc(acct, format('SELECT public.archive_child_profile(%L)', bin)) #>> '{data,archived_at}' FROM t, h), '2026-11-01T00:00:00Z',
  'H1 archive again: success and archived_at unchanged');

-- H2: Lan and Su active, Bin archived.
SELECT is((SELECT pg_temp.rpc(acct, format('SELECT public.restore_child_profile(%L)', bin)) ->> 'error_code' FROM t, h), 'profile_limit', 'H2 restore with 2 active profiles -> profile_limit');
SELECT isnt((SELECT archived_at FROM public.child_profiles WHERE id = (SELECT bin FROM h)), NULL, 'H2 Bin is still archived');
SELECT is((SELECT pg_temp.rpc(acct, format('SELECT public.archive_child_profile(%L)', lan)) ->> 'success' FROM t, h), 'true', 'H2 archive Lan');
CREATE TEMP TABLE h2 AS SELECT pg_temp.rpc(acct, format('SELECT public.restore_child_profile(%L)', bin)) AS r FROM t, h;
SELECT is((SELECT r ->> 'success' FROM h2), 'true', 'H2 restore Bin when there is room -> success');
SELECT is((SELECT r #>> '{data,archived_at}' FROM h2), NULL, 'H2 restored profile has archived_at null');
SELECT is((SELECT pg_temp.rpc(acct, format('SELECT public.restore_child_profile(%L)', bin)) ->> 'success' FROM t, h), 'true', 'H2 restore an active profile -> success, unchanged');

-- H3: Bin is active again.
SELECT is((SELECT pg_temp.rpc(acct, format('SELECT public.delete_child_profile(%L)', bin)) ->> 'error_code' FROM t, h), 'not_archived', 'H3 delete an active profile -> not_archived');
SELECT is((SELECT pg_temp.counts(ARRAY[bin], acct) FROM t, h), '1/2/2/2/12/0/1', 'H3 Bin and its data are still there');
SELECT is((SELECT pg_temp.rpc(acct, format('SELECT public.archive_child_profile(%L)', bin)) ->> 'success' FROM t, h), 'true', 'H3 archive Bin');
CREATE TEMP TABLE h3 AS SELECT pg_temp.rpc(acct, format('SELECT public.delete_child_profile(%L)', bin)) AS r FROM t, h;
SELECT is((SELECT r -> 'data' FROM h3), (SELECT jsonb_build_object('id', bin, 'deleted', true) FROM h), 'H3 delete an archived profile -> {id, deleted}');
SELECT is((SELECT left(pg_temp.counts(ARRAY[bin], acct), 9) FROM t, h), '0/0/0/0/0', 'H3 Bin: no profile, attempt, progress, activity day or answer left');
SELECT is((SELECT pg_temp.counts(ARRAY[lan], acct) FROM t, h), '1/1/1/1/6/0/1', 'H3 Lan is unchanged');

-- H4: guest, foreign profile, archived profile still takes attempts.
CREATE TEMP TABLE h4 AS SELECT pg_temp.new_user(true) AS guest FROM t;
SELECT is((SELECT pg_temp.rpc(guest, format('SELECT public.%s(%L)', f, (SELECT lan FROM h))) ->> 'error_code' FROM h4, (VALUES ('archive_child_profile')) AS x(f)), 'needs_account', 'H4 guest archive -> needs_account');
SELECT is((SELECT pg_temp.rpc(guest, format('SELECT public.%s(%L)', f, (SELECT lan FROM h))) ->> 'error_code' FROM h4, (VALUES ('restore_child_profile')) AS x(f)), 'needs_account', 'H4 guest restore -> needs_account');
SELECT is((SELECT pg_temp.rpc(guest, format('SELECT public.%s(%L)', f, (SELECT lan FROM h))) ->> 'error_code' FROM h4, (VALUES ('delete_child_profile')) AS x(f)), 'needs_account', 'H4 guest delete -> needs_account');
SELECT is((SELECT string_agg(pg_temp.rpc(other, format('SELECT public.%s(%L)', f, (SELECT lan FROM h))) ->> 'error_code', ',' ORDER BY f)
           FROM t, (VALUES ('archive_child_profile'), ('restore_child_profile'), ('delete_child_profile')) AS x(f)),
  'child_not_found,child_not_found,child_not_found', 'H4 another account: archive / delete / restore of a foreign profile -> child_not_found');
SELECT is((SELECT pg_temp.rpc(acct, 'SELECT public.archive_child_profile(NULL)') ->> 'error_code' FROM t), 'invalid_input', 'H4 p_child_id null -> invalid_input');
SELECT is((SELECT pg_temp.rpc(acct, format('SELECT public.archive_child_profile(%L)', lan)) ->> 'success' FROM t, h), 'true', 'H4 archive Lan again');
SELECT is((SELECT pg_temp.att(acct, lan, l3, '2026-10-04T02:00:00Z', 5) FROM t, h), 'inserted', 'H4 an archived profile still takes attempts (offline queue of another device)');
SELECT is((SELECT jsonb_array_length(pg_temp.rpc(acct, format('SELECT public.get_home(%L)', lan)) #> '{data,lessons}') FROM t, h), 2, 'H4 get_home reads an archived profile');

-- ---------------------------------------------------------------------------------------------
-- M. Merge a guest into an account.
-- pa: account with Lan and Bin (limit 2); pb: account with Kim; g1..g6: guests.
-- ---------------------------------------------------------------------------------------------
CREATE TEMP TABLE m AS
SELECT pg_temp.new_user(false) AS pa, pg_temp.new_user(false) AS pb, pg_temp.new_user(true) AS g1, pg_temp.new_user(true) AS g2,
       pg_temp.new_user(true) AS g3, pg_temp.new_user(true) AS g4, pg_temp.new_user(true) AS g5, pg_temp.new_user(true) AS g6 FROM t;
ALTER TABLE m ADD COLUMN lan uuid, ADD COLUMN bin uuid, ADD COLUMN kim uuid, ADD COLUMN minh uuid, ADD COLUMN minh2 uuid,
  ADD COLUMN minh3 uuid, ADD COLUMN minh5 uuid;
UPDATE m SET lan = pg_temp.mkc(pa, 'Lan'), bin = pg_temp.mkc(pa, 'Bin'), kim = pg_temp.mkc(pb, 'Kim'), minh = pg_temp.mkc(g1, 'Minh'),
  minh2 = pg_temp.mkc(g2, 'Minh2'), minh3 = pg_temp.mkc(g3, 'Minh3'), minh5 = pg_temp.mkc(g5, 'Minh5');
UPDATE public.child_profiles SET created_at = created_at + interval '1 second' WHERE id = (SELECT bin FROM m);
SELECT is((SELECT pg_temp.att(g1, minh, l1, '2026-10-02T02:00:00Z', 6) || pg_temp.att(g1, minh, l2, '2026-10-03T02:00:00Z', 2) || pg_temp.att(g1, minh, l3, '2026-10-03T08:00:00Z', 5) FROM m, t),
  'insertedinsertedinserted', 'setup: guest g1 has Minh with 3 attempts');
SELECT is((SELECT pg_temp.att(pa, lan, l1, '2026-10-05T02:00:00Z', 2) || pg_temp.att(pa, lan, l3, '2026-10-05T03:00:00Z', 4) FROM m, t),
  'insertedinserted', 'setup: Lan has 2 attempts');

CREATE TEMP TABLE tk AS SELECT pg_temp.rpc(g1, 'SELECT public.create_merge_ticket()') AS r FROM m;
SELECT is((SELECT r ->> 'success' FROM tk), 'true', 'M create_merge_ticket as a guest -> success');
SELECT is((SELECT pg_temp.keys(r -> 'data') FROM tk), ARRAY['expires_at', 'ticket'], 'M ticket data: {ticket, expires_at}');
SELECT matches((SELECT r #>> '{data,ticket}' FROM tk), '^[A-Za-z0-9_-]{43}$', 'M the ticket is 32 random bytes in base64url (43 characters)');
SELECT is((SELECT count(*)::integer FROM public.guest_merge_tickets WHERE token_hash = sha256(convert_to((SELECT r #>> '{data,ticket}' FROM tk), 'UTF8')) AND guest_id = (SELECT g1 FROM m)),
  1, 'M only the sha256 of the ticket is stored');
SELECT cmp_ok((SELECT expires_at FROM public.guest_merge_tickets WHERE guest_id = (SELECT g1 FROM m)), '>', now() + interval '14 minutes 50 seconds', 'M the ticket is valid for 15 minutes');
SELECT is((SELECT pg_temp.rpc(pa, 'SELECT public.create_merge_ticket()') ->> 'error_code' FROM m), 'not_guest', 'M6 an account asking for a ticket -> not_guest');
SELECT is((SELECT pg_temp.rpc(g1, format('SELECT public.merge_guest(%L, %L)', 'x', 'discard')) ->> 'error_code' FROM m), 'needs_account', 'M6 a guest calling merge_guest -> needs_account');

-- M2: pa has 2 active profiles, so `new` is refused and the ticket stays usable.
CREATE TEMP TABLE m2 AS SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L)', (SELECT r #>> '{data,ticket}' FROM tk), 'new')) AS r FROM m;
SELECT is((SELECT r ->> 'error_code' FROM m2), 'profile_limit', 'M2 `new` with a full account -> profile_limit');
SELECT is((SELECT concat_ws('/', (SELECT count(*) FROM auth.users WHERE id = (SELECT g1 FROM m)), (SELECT count(*) FROM public.child_profiles WHERE owner_id = (SELECT g1 FROM m)),
   (SELECT count(*) FROM public.child_profiles WHERE owner_id = (SELECT pa FROM m)), (SELECT count(*) FROM public.guest_merge_tickets WHERE used_at IS NOT NULL AND guest_id = (SELECT g1 FROM m)))),
  '1/1/2/0', 'M2 nothing changed: guest still there with Minh, account still 2, ticket unused');

-- M6 refusals that change nothing.
SELECT is((SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L, %L)', (SELECT r #>> '{data,ticket}' FROM tk), 'into', (SELECT kim FROM m))) ->> 'error_code' FROM m),
  'child_not_found', 'M6 into with a profile of another account -> child_not_found');
UPDATE public.child_profiles SET archived_at = now() WHERE id = (SELECT bin FROM m);
SELECT is((SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L, %L)', (SELECT r #>> '{data,ticket}' FROM tk), 'into', (SELECT bin FROM m))) ->> 'error_code' FROM m),
  'child_not_found', 'M6 into with an archived profile -> child_not_found');
UPDATE public.child_profiles SET archived_at = NULL WHERE id = (SELECT bin FROM m);
SELECT is((SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L)', (SELECT r #>> '{data,ticket}' FROM tk), 'into')) ->> 'error_code' FROM m),
  'invalid_input', 'M6 into without a target -> invalid_input');
SELECT is((SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L)', (SELECT r #>> '{data,ticket}' FROM tk), 'copy')) ->> 'error_code' FROM m),
  'invalid_input', 'M6 unknown mode -> invalid_input');
SELECT is((SELECT count(*)::integer FROM public.child_profiles WHERE owner_id = (SELECT g1 FROM m)), 1, 'M6 after the refusals Minh is still the guest''s');

-- M3: Minh (g1) into Lan.
CREATE TEMP TABLE pre AS
SELECT (SELECT COALESCE(jsonb_object_agg(lesson_id, stars), '{}') FROM public.lesson_progress WHERE child_id = m.minh) AS gs,
       (SELECT COALESCE(jsonb_object_agg(lesson_id, stars), '{}') FROM public.lesson_progress WHERE child_id = m.lan) AS ls,
       (SELECT COALESCE(sum(xp), 0)::integer FROM public.lesson_attempts WHERE child_id IN (m.minh, m.lan)) AS xp,
       (SELECT count(*)::integer FROM public.lesson_attempts WHERE child_id IN (m.minh, m.lan)) AS n,
       (SELECT count(*)::integer FROM public.quiz_answers WHERE attempt_id IN (SELECT id FROM public.lesson_attempts WHERE child_id = m.minh)) AS ga,
       (SELECT array_agg(id) FROM public.lesson_attempts WHERE child_id = m.minh) AS g_att
FROM m;
CREATE TEMP TABLE m3 AS SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L, %L)', (SELECT r #>> '{data,ticket}' FROM tk), 'into', lan)) AS r FROM m;
SELECT is((SELECT r ->> 'success' FROM m3), 'true', 'M3 into Lan -> success');
SELECT is((SELECT pg_temp.keys(r -> 'data') FROM m3), ARRAY['already', 'attempts_moved', 'mode', 'moved_profile_ids', 'profiles', 'target_child_id'], 'M3 data keys');
SELECT is((SELECT jsonb_build_object('mode', r #> '{data,mode}', 'already', r #> '{data,already}', 'moved', r #> '{data,moved_profile_ids}', 'target', r #> '{data,target_child_id}', 'n', r #> '{data,attempts_moved}') FROM m3),
  (SELECT jsonb_build_object('mode', 'into', 'already', false, 'moved', jsonb_build_array(minh), 'target', lan, 'n', 3) FROM m), 'M3 data: mode, already false, merged profile ids, target, 3 attempts moved');
SELECT is((SELECT jsonb_agg(p ->> 'display_name' ORDER BY p ->> 'display_name') FROM m3, jsonb_array_elements(r #> '{data,profiles}') AS p), '["Bin", "Lan"]'::jsonb, 'M3 data.profiles = the active profiles of the account');
SELECT is((SELECT count(*)::integer FROM auth.users WHERE id = (SELECT g1 FROM m)) + (SELECT count(*)::integer FROM public.child_profiles WHERE id = (SELECT minh FROM m)), 0, 'M3 the guest user and Minh are gone');
SELECT is((SELECT count(*)::integer FROM public.lesson_attempts WHERE child_id = (SELECT lan FROM m)), (SELECT n FROM pre), 'M3 Lan has the attempts of both');
SELECT is((SELECT count(*)::integer FROM public.quiz_answers WHERE attempt_id = ANY ((SELECT g_att FROM pre)::uuid[])
             AND attempt_id IN (SELECT id FROM public.lesson_attempts WHERE child_id = (SELECT lan FROM m))), (SELECT ga FROM pre), 'M3 the quiz answers of the guest attempts are kept and point at attempts of Lan');
SELECT is((SELECT count(*)::integer FROM public.lesson_progress AS lp, pre
           WHERE lp.child_id = (SELECT lan FROM m) AND lp.stars < GREATEST(COALESCE((pre.gs ->> lp.lesson_id::text)::integer, 0), COALESCE((pre.ls ->> lp.lesson_id::text)::integer, 0))), 0,
  'M3 no lesson of Lan has fewer stars than either side had');
SELECT is((SELECT count(*)::integer FROM public.lesson_progress WHERE child_id = (SELECT lan FROM m)), 3, 'M3 Lan has progress for X, Y and Z');
SELECT cmp_ok((SELECT stars::integer FROM public.lesson_progress WHERE child_id = (SELECT lan FROM m) AND lesson_id = (SELECT l1 FROM t)), '>=', (SELECT (gs ->> (SELECT l1::text FROM t))::integer FROM pre), 'M3 X: Lan took the 6/6 stars of Minh');
SELECT cmp_ok((SELECT stars::integer FROM public.lesson_progress WHERE child_id = (SELECT lan FROM m) AND lesson_id = (SELECT l2 FROM t)), '>=', (SELECT (gs ->> (SELECT l2::text FROM t))::integer FROM pre), 'M3 Y (only Minh played it): kept');
SELECT is((SELECT string_agg(attempts_count::text, ',' ORDER BY lesson_id) FROM public.lesson_progress WHERE child_id = (SELECT lan FROM m)), '2,1,2', 'M3 attempts_count: X 2, Y 1, Z 2');
SELECT is((SELECT (pg_temp.rpc(pa, format('SELECT public.get_home(%L)', lan)) #>> '{data,total_xp}')::integer FROM m), (SELECT xp FROM pre), 'M3 get_home total_xp = XP of the attempts of both');
SELECT is((SELECT string_agg(local_date::text || ':' || lessons_completed, ',' ORDER BY local_date) FROM public.activity_days WHERE child_id = (SELECT lan FROM m)),
  '2026-10-02:1,2026-10-03:2,2026-10-05:2', 'M3 the guest''s study days are in Lan''s activity_days');

-- M5: the same ticket again.
CREATE TEMP TABLE m5 AS SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L, %L)', (SELECT r #>> '{data,ticket}' FROM tk), 'into', lan)) AS r FROM m;
SELECT is((SELECT r #>> '{data,already}' FROM m5), 'true', 'M5 same ticket, same mode and target -> success with already = true');
SELECT is((SELECT (r #> '{data}') - 'already' FROM m5), (SELECT (r #> '{data}') - 'already' FROM m3), 'M5 the answer is the stored result of the first call');
SELECT is((SELECT count(*)::integer FROM public.lesson_attempts WHERE child_id = (SELECT lan FROM m)), (SELECT n FROM pre), 'M5 nothing was moved a second time');
SELECT is((SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L)', (SELECT r #>> '{data,ticket}' FROM tk), 'discard')) ->> 'error_code' FROM m), 'ticket_used', 'M5 same ticket, another mode -> ticket_used');
SELECT is((SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L, %L)', (SELECT r #>> '{data,ticket}' FROM tk), 'into', bin)) ->> 'error_code' FROM m), 'ticket_used', 'M5 same ticket, another target -> ticket_used');
SELECT is((SELECT pg_temp.rpc(pb, format('SELECT public.merge_guest(%L, %L, %L)', (SELECT r #>> '{data,ticket}' FROM tk), 'into', kim)) ->> 'error_code' FROM m), 'ticket_used', 'M5 another account uses the used ticket -> ticket_used');
SELECT is((SELECT concat_ws('/', used_by = (SELECT pa FROM m), used_mode, used_target = (SELECT lan FROM m), result IS NOT NULL) FROM public.guest_merge_tickets WHERE guest_id = (SELECT g1 FROM m)),
  't/into/t/t', 'M5 the ticket records who used it, how, on what, and the result');

-- M1: `new` with room (pb has Kim, limit 2); Minh2 of g2 keeps its id.
SELECT is((SELECT pg_temp.att(g2, minh2, l1, '2026-10-02T02:00:00Z', 6) || pg_temp.att(g2, minh2, l2, '2026-10-03T02:00:00Z', 3) || pg_temp.att(g2, minh2, l3, '2026-10-04T02:00:00Z', 5) FROM m, t),
  'insertedinsertedinserted', 'setup: guest g2 has Minh2 with 3 attempts');
CREATE TEMP TABLE tk2 AS SELECT pg_temp.rpc(g2, 'SELECT public.create_merge_ticket()') #>> '{data,ticket}' AS tok FROM m;
CREATE TEMP TABLE m1 AS SELECT pg_temp.rpc(pb, format('SELECT public.merge_guest(%L, %L)', (SELECT tok FROM tk2), 'new')) AS r FROM m;
SELECT is((SELECT r ->> 'success' FROM m1), 'true', 'M1 `new` with room -> success');
SELECT is((SELECT jsonb_build_object('mode', r #> '{data,mode}', 'moved', r #> '{data,moved_profile_ids}', 'n', r #> '{data,attempts_moved}', 'profiles', jsonb_array_length(r #> '{data,profiles}')) FROM m1),
  (SELECT jsonb_build_object('mode', 'new', 'moved', jsonb_build_array(minh2), 'n', 3, 'profiles', 2) FROM m), 'M1 data: mode new, Minh2 moved, 3 attempts, the account now lists 2 profiles');
SELECT is((SELECT owner_id FROM public.child_profiles WHERE id = (SELECT minh2 FROM m)), (SELECT pb FROM m), 'M1 Minh2 keeps its id and now belongs to the account');
SELECT is((SELECT pg_temp.counts(ARRAY[minh2], pb) FROM m), '1/3/3/3/18/1/1', 'M1 Minh2: 3 attempts, 3 lessons of progress, 3 days, 18 answers are intact');
SELECT is((SELECT count(*)::integer FROM auth.users WHERE id = (SELECT g2 FROM m)), 0, 'M1 the guest user is gone');
SELECT is((SELECT pg_temp.rpc(pb, format('SELECT public.merge_guest(%L, %L)', (SELECT tok FROM tk2), 'new')) #>> '{data,already}' FROM m), 'true', 'M5 `new` again -> already = true');

-- M4: discard.
SELECT is((SELECT pg_temp.att(g3, minh3, l1, '2026-10-02T02:00:00Z', 6) FROM m, t), 'inserted', 'setup: guest g3 has Minh3 with an attempt');
CREATE TEMP TABLE tk3 AS SELECT pg_temp.rpc(g3, 'SELECT public.create_merge_ticket()') #>> '{data,ticket}' AS tok FROM m;
CREATE TEMP TABLE m4_pre AS SELECT pg_temp.counts(ARRAY[lan, bin], pa) AS c FROM m;
CREATE TEMP TABLE m4 AS SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L)', (SELECT tok FROM tk3), 'discard')) AS r FROM m;
SELECT is((SELECT r #>> '{data,mode}' || '/' || (r #>> '{data,attempts_moved}') || '/' || (r #>> '{data,moved_profile_ids}') FROM m4), 'discard/0/[]', 'M4 discard -> success, nothing moved');
SELECT is((SELECT pg_temp.counts(ARRAY[minh3], g3) FROM m), '0/0/0/0/0/1/0', 'M4 the guest, Minh3 and all of their data are gone (the used ticket stays for a retry)');
SELECT is((SELECT regexp_replace(pg_temp.counts(ARRAY[lan, bin], pa), '/[0-9]+/[0-9]+$', '') FROM m), (SELECT regexp_replace(c, '/[0-9]+/[0-9]+$', '') FROM m4_pre), 'M4 the profiles and data of the account are unchanged');

-- M5: expired, invalid, replaced tickets. g4 has no profile.
CREATE TEMP TABLE tk4 AS SELECT pg_temp.rpc(g4, 'SELECT public.create_merge_ticket()') #>> '{data,ticket}' AS tok FROM m;
UPDATE public.guest_merge_tickets SET expires_at = now() - interval '1 minute' WHERE token_hash = sha256(convert_to((SELECT tok FROM tk4), 'UTF8'));
SELECT is((SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L)', (SELECT tok FROM tk4), 'discard')) ->> 'error_code' FROM m), 'ticket_expired', 'M5 a ticket older than 15 minutes -> ticket_expired');
SELECT is((SELECT count(*)::integer FROM auth.users WHERE id = (SELECT g4 FROM m)), 1, 'M5 an expired ticket deletes nothing');
SELECT is((SELECT string_agg(COALESCE(pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L)', s, 'discard')) ->> 'error_code', '?'), ',' ORDER BY n)
           FROM m, (VALUES (1, 'not-a-ticket'), (2, ''), (3, repeat('A', 43)), (4, repeat('A', 500))) AS x(n, s)),
  'ticket_invalid,ticket_invalid,ticket_invalid,ticket_invalid', 'M5 any other string -> ticket_invalid');
SELECT is((SELECT pg_temp.rpc(pa, 'SELECT public.merge_guest(NULL, ''discard'')') ->> 'error_code' FROM m), 'ticket_invalid', 'M5 a null ticket -> ticket_invalid');
CREATE TEMP TABLE tk4b AS SELECT pg_temp.rpc(g4, 'SELECT public.create_merge_ticket()') #>> '{data,ticket}' AS tok FROM m;
SELECT is((SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L)', (SELECT tok FROM tk4), 'discard')) ->> 'error_code' FROM m), 'ticket_invalid', 'M5 a second ticket of the same guest replaces the first (the first is ticket_invalid)');
SELECT is((SELECT count(*)::integer FROM public.guest_merge_tickets WHERE guest_id = (SELECT g4 FROM m)), 1, 'M5 a guest has one live ticket');
-- Clean-up of old tickets: a row expired for more than a day goes away at the next create_merge_ticket.
INSERT INTO public.guest_merge_tickets (token_hash, guest_id, expires_at) VALUES (sha256('old'::bytea), gen_random_uuid(), now() - interval '2 days');
SELECT pg_temp.rpc(g4, 'SELECT public.create_merge_ticket()') FROM m;
SELECT is((SELECT count(*)::integer FROM public.guest_merge_tickets WHERE token_hash = sha256('old'::bytea)), 0, 'M5 a ticket expired for more than a day is cleaned up');

-- M6: the guest became an account after asking for the ticket; the ticket user is gone.
SELECT is((SELECT pg_temp.att(g5, minh5, l1, '2026-10-02T02:00:00Z', 6) FROM m, t), 'inserted', 'setup: guest g5 has Minh5 with an attempt');
CREATE TEMP TABLE tk5 AS SELECT pg_temp.rpc(g5, 'SELECT public.create_merge_ticket()') #>> '{data,ticket}' AS tok FROM m;
UPDATE auth.users SET is_anonymous = false, email = 'g5@example.test' WHERE id = (SELECT g5 FROM m);
SELECT is((SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L, %L)', (SELECT tok FROM tk5), 'into', lan)) ->> 'error_code' FROM m), 'not_guest', 'M6 the ticket user is no longer a guest -> not_guest');
SELECT is((SELECT pg_temp.counts(ARRAY[minh5], g5) FROM m), '1/1/1/1/6/1/1', 'M6 the data of the former guest did not move');
SELECT is((SELECT pg_temp.rpc(g5, format('SELECT public.merge_guest(%L, %L)', (SELECT tok FROM tk5), 'discard')) ->> 'error_code' FROM m), 'same_user', 'M6 the account redeems its own ticket -> same_user');
CREATE TEMP TABLE tk6 AS SELECT pg_temp.rpc(g6, 'SELECT public.create_merge_ticket()') #>> '{data,ticket}' AS tok FROM m;
DELETE FROM auth.users WHERE id = (SELECT g6 FROM m);
SELECT is((SELECT pg_temp.rpc(pa, format('SELECT public.merge_guest(%L, %L)', (SELECT tok FROM tk6), 'discard')) ->> 'error_code' FROM m), 'ticket_invalid', 'M6 the guest of the ticket no longer exists -> ticket_invalid');

-- ---------------------------------------------------------------------------------------------
-- D. delete_my_account. `acct` (Lan and Bin, from H) is NOT used: da is a fresh account.
-- ---------------------------------------------------------------------------------------------
CREATE TEMP TABLE d AS
SELECT pg_temp.new_user(false) AS da, pg_temp.new_user(false) AS dother, pg_temp.new_user(false) AS dx, pg_temp.new_user(false) AS dy,
       pg_temp.new_user(false) AS dz, pg_temp.new_user(true) AS dg FROM t;
ALTER TABLE d ADD COLUMN a1 uuid, ADD COLUMN a2 uuid, ADD COLUMN o1 uuid, ADD COLUMN x1 uuid, ADD COLUMN y1 uuid, ADD COLUMN z1 uuid, ADD COLUMN g1 uuid;
UPDATE d SET a1 = pg_temp.mkc(da, 'Lan'), a2 = pg_temp.mkc(da, 'Bin'), o1 = pg_temp.mkc(dother, 'Other'), x1 = pg_temp.mkc(dx, 'X'),
  y1 = pg_temp.mkc(dy, 'Y'), z1 = pg_temp.mkc(dz, 'Z'), g1 = pg_temp.mkc(dg, 'Guest');
SELECT is((SELECT pg_temp.att(da, a1, l1, '2026-10-02T02:00:00Z', 6) || pg_temp.att(da, a2, l2, '2026-10-03T02:00:00Z', 5) || pg_temp.att(dother, o1, l1, '2026-10-02T02:00:00Z', 6)
              || pg_temp.att(dx, x1, l1, '2026-10-02T02:00:00Z', 6) || pg_temp.att(dg, g1, l1, '2026-10-02T02:00:00Z', 6) FROM d, t),
  'insertedinsertedinsertedinsertedinserted', 'setup: attempts for da (2 profiles), another account, dx and a guest');
-- A used merge ticket (used_by = da), and audit rows of GoTrue for da and for another user.
CREATE TEMP TABLE dtk AS SELECT pg_temp.rpc(g0, 'SELECT public.create_merge_ticket()') #>> '{data,ticket}' AS tok FROM t;
SELECT is((SELECT pg_temp.rpc(da, format('SELECT public.merge_guest(%L, %L)', (SELECT tok FROM dtk), 'discard')) ->> 'success' FROM d), 'true', 'setup: da used a merge ticket');
INSERT INTO auth.audit_log_entries (instance_id, id, payload) SELECT '00000000-0000-0000-0000-000000000000', gen_random_uuid(),
  json_build_object('actor_id', da, 'actor_username', 'da@example.test', 'action', 'login') FROM d;
INSERT INTO auth.audit_log_entries (instance_id, id, payload) SELECT '00000000-0000-0000-0000-000000000000', gen_random_uuid(),
  json_build_object('actor_id', dother, 'actor_username', 'other@example.test', 'action', 'login') FROM d;
CREATE TEMP TABLE d1_pre AS SELECT pg_temp.counts(ARRAY[a1, a2], da) AS mine, pg_temp.counts(ARRAY[o1], dother) AS theirs FROM d;
SELECT is((SELECT mine FROM d1_pre), '2/2/2/2/12/1/1', 'D1 before: 2 profiles, 2 attempts, 2 progress, 2 days, 12 answers, 1 ticket, 1 user');

-- D2: an account without a fresh email-code login keeps everything.
SELECT is((SELECT pg_temp.rpc(dx, 'SELECT public.delete_my_account()') ->> 'error_code' FROM d), 'reauth_required', 'D2 no amr -> reauth_required');
SELECT is((SELECT pg_temp.rpc_c(dx, pg_temp.amr('otp', 660), 'SELECT public.delete_my_account()') ->> 'error_code' FROM d), 'reauth_required', 'D2 amr otp 11 minutes ago -> reauth_required');
SELECT is((SELECT pg_temp.rpc_c(dx, pg_temp.amr('password', 5), 'SELECT public.delete_my_account()') ->> 'error_code' FROM d), 'reauth_required', 'D2 amr password (not an email code) -> reauth_required');
SELECT is((SELECT pg_temp.rpc_c(dx, '"otp"'::jsonb, 'SELECT public.delete_my_account()') ->> 'error_code' FROM d), 'reauth_required', 'D2 a malformed amr claim -> reauth_required');
SELECT is((SELECT pg_temp.counts(ARRAY[x1], dx) FROM d), '1/1/1/1/6/0/1', 'D2 nothing was deleted');
SELECT is((SELECT pg_temp.rpc_c(dx, pg_temp.amr('magiclink', 300), 'SELECT public.delete_my_account()') ->> 'success' FROM d), 'true', 'D2 amr magiclink 5 minutes ago is accepted');
SELECT is((SELECT pg_temp.rpc_c(dy, pg_temp.amr('otp', 599), 'SELECT public.delete_my_account()') ->> 'success' FROM d), 'true', 'D2 amr otp 599 seconds ago is accepted (window 10 minutes)');
SELECT is((SELECT pg_temp.rpc_c(dz, pg_temp.amr('otp', 601), 'SELECT public.delete_my_account()') ->> 'error_code' FROM d), 'reauth_required', 'D2 amr otp 601 seconds ago is refused');

-- D1: everything of the account goes.
CREATE TEMP TABLE d1 AS SELECT pg_temp.rpc_c(da, pg_temp.amr('otp', 60), 'SELECT public.delete_my_account()') AS r FROM d;
SELECT is((SELECT r ->> 'success' || '/' || (r #>> '{data,deleted}') FROM d1), 'true/true', 'D1 delete_my_account with an email code 1 minute ago -> success');
SELECT is((SELECT pg_temp.counts(ARRAY[a1, a2], da) FROM d), '0/0/0/0/0/0/0', 'D1 profiles, attempts, progress, days, answers, tickets and the user are all gone');
SELECT is((SELECT pg_temp.counts(ARRAY[o1], dother) FROM d), (SELECT theirs FROM d1_pre), 'D1 the data of another account is unchanged');
SELECT is((SELECT count(*)::integer FROM auth.audit_log_entries WHERE payload ->> 'actor_id' = (SELECT da::text FROM d)), 0, 'D1 GoTrue audit rows of the account are erased');
SELECT is((SELECT count(*)::integer FROM auth.audit_log_entries WHERE payload ->> 'actor_id' = (SELECT dother::text FROM d)), 1, 'D1 audit rows of another user are kept');

-- D3: a guest needs no code.
SELECT is((SELECT pg_temp.rpc(dg, 'SELECT public.delete_my_account()') ->> 'success' FROM d), 'true', 'D3 a guest deletes the account without a code');
SELECT is((SELECT pg_temp.counts(ARRAY[g1], dg) FROM d), '0/0/0/0/0/0/0', 'D3 the guest user and the profile are gone');

-- D4: the old JWT of a deleted user (da, dg) still carries a valid sub. Every RPC answers account_not_found.
SELECT is((SELECT array_agg(COALESCE(pg_temp.rpc_c(da, pg_temp.amr('otp', 60), q) ->> 'error_code', '?') ORDER BY n)
           FROM d, (VALUES
             (1, 'SELECT public.list_child_profiles()'),
             (2, format('SELECT public.get_home(%L)', gen_random_uuid())),
             (3, format('SELECT public.submit_attempts(%L::jsonb)', '[{}]')),
             (4, 'SELECT public.create_child_profile(''Zed'', ''ech'', 3, ''bilingual'', ''both'', ''Asia/Ho_Chi_Minh'')'),
             (5, 'SELECT public.delete_my_account()')) AS x(n, q)),
  ARRAY['account_not_found', 'account_not_found', 'account_not_found', 'account_not_found', 'account_not_found'],
  'D4 list_child_profiles, get_home, submit_attempts, create_child_profile, delete_my_account with the JWT of a deleted user -> account_not_found');
SELECT is((SELECT array_agg(COALESCE(pg_temp.rpc(dg, q) ->> 'error_code', '?') ORDER BY n)
           FROM d, (VALUES
             (1, 'SELECT public.create_merge_ticket()'),
             (2, format('SELECT public.merge_guest(%L, %L)', 'x', 'discard')),
             (3, format('SELECT public.archive_child_profile(%L)', gen_random_uuid())),
             (4, format('SELECT public.restore_child_profile(%L)', gen_random_uuid())),
             (5, format('SELECT public.delete_child_profile(%L)', gen_random_uuid()))) AS x(n, q)),
  ARRAY['account_not_found', 'account_not_found', 'account_not_found', 'account_not_found', 'account_not_found'],
  'D4 the SK-183 RPCs also answer account_not_found for a deleted user');
SELECT is((SELECT count(*)::integer FROM public.child_profiles WHERE owner_id IN (SELECT da FROM d UNION SELECT dg FROM d)), 0, 'D4 create_child_profile created nothing under the deleted user');

SELECT * FROM finish();
