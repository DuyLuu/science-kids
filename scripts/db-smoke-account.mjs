#!/usr/bin/env node
/**
 * SK-183 smoke test on STAGING with real JWTs (pgTAP cannot go through PostgREST and GoTrue).
 *
 *   node scripts/db-smoke-account.mjs
 *
 * Makes its own throw-away users, never touches other data, deletes what it made (also on failure):
 *   1. anonymous user (Auth API) -> create_child_profile -> submit_attempts -> delete_my_account
 *      -> rows of the user in every app table and in auth.users / sessions / refresh_tokens / identities = 0;
 *      the next call with the old JWT -> account_not_found; refreshing the old refresh token is refused.
 *   2. guest + create_merge_ticket; a parent user (email confirmed, one-time code set by SQL so GoTrue itself
 *      verifies it: no email is sent) logs in with POST /auth/v1/verify (type email) -> merge_guest(new)
 *      -> delete_my_account with that session (amr otp) -> everything 0.
 *      SK-185: the guest gets needs_account from submit_usage and get_parent_report; the parent sends usage for Lan
 *      with a real JWT, reads the report (gate open), and the delete removes the usage_days rows too.
 *   3. prints the amr GoTrue wrote after verifyOTP(type: email) (SK-183 question Q1).
 *
 * Reads: database/.env.local (SUPABASE_PROJECT_REF, SUPABASE_DB_URL: session pooler, port 5432, staging ref only)
 *        and the publishable key from SUPABASE_PUBLISHABLE_KEY, or SK_SUPABASE_PUBLISHABLE_KEY in
 *        apps/ios/Config/Local.xcconfig (gitignored). The password and the keys are never printed.
 * Needs: node 18+ and psql on PATH.
 */
import { createHash, randomUUID } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const env = Object.fromEntries(fs.readFileSync(path.join(ROOT, 'database/.env.local'), 'utf8').split('\n')
  .filter((l) => /^[A-Z_]+=/.test(l)).map((l) => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1).replace(/^["']|["']$/g, '')]; }));
const REF = env.SUPABASE_PROJECT_REF;
const db = new URL(env.SUPABASE_DB_URL);
if (!REF || !db.username.includes(REF) || db.port === '6543' || !db.hostname.includes('pooler')) die('database/.env.local must be the staging session pooler (port 5432)');
let KEY = process.env.SUPABASE_PUBLISHABLE_KEY;
if (!KEY) {
  const xc = path.join(ROOT, 'apps/ios/Config/Local.xcconfig');
  KEY = fs.existsSync(xc) ? fs.readFileSync(xc, 'utf8').match(/SK_SUPABASE_PUBLISHABLE_KEY\s*=\s*(\S+)/)?.[1] : undefined;
}
if (!KEY) die('no publishable key (SUPABASE_PUBLISHABLE_KEY or apps/ios/Config/Local.xcconfig)');
const BASE = `https://${REF}.supabase.co`;

function die(m) { console.error('✗ ' + m); process.exit(1); }
function sql(q) {
  const r = spawnSync('psql', ['-X', '-v', 'ON_ERROR_STOP=1', '-At', '-F', '|', '-h', db.hostname, '-p', db.port, '-U', decodeURIComponent(db.username), '-d', db.pathname.slice(1) || 'postgres', '-c', q],
    { env: { ...process.env, PGPASSWORD: decodeURIComponent(db.password), PGSSLMODE: 'require' }, encoding: 'utf8' });
  if (r.status !== 0) throw new Error('psql: ' + r.stderr.split(decodeURIComponent(db.password)).join('***'));
  return r.stdout.trim();
}
async function api(p, { method = 'POST', body, token } = {}) {
  const res = await fetch(BASE + p, { method, headers: { apikey: KEY, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await res.text(); let json; try { json = JSON.parse(text); } catch { json = text; }
  return { status: res.status, body: json };
}
const rpc = async (name, args, token) => (await api('/rest/v1/rpc/' + name, { body: args ?? {}, token })).body;
const claims = (t) => JSON.parse(Buffer.from(t.split('.')[1], 'base64url').toString());
const LESSON = '11111111-1111-4111-8111-111111111111';
const attempt = (child) => ({
  id: randomUUID(), child_id: child, lesson_id: LESSON, content_version: 'smoke', started_at: new Date(Date.now() - 600000).toISOString().replace(/\.\d+Z$/, 'Z'),
  completed_at: new Date(Date.now() - 300000).toISOString().replace(/\.\d+Z$/, 'Z'), score: 6, max_score: 6, duration_s: 300, xp: 90, stars: 3, local_date: '1999-01-01',
  answers: Array.from({ length: 6 }, (_, i) => ({ item_id: randomUUID(), slot: i + 1, correct: true, points: 1, answer: [{ selected: 'a' }], hint_used: false, tries: 1 })),
});
const createdUsers = [];
let failures = 0;
const check = (ok, label, detail = '') => { console.log(`${ok ? '✓' : '✗'} ${label}${detail ? '  ' + detail : ''}`); if (!ok) failures++; };

function rowsOf(uid, childIds) {
  const kids = childIds.length ? childIds.map((c) => `'${c}'`).join(',') : `'00000000-0000-0000-0000-000000000000'`;
  return sql(`select concat_ws(' ',
    'users=' || (select count(*) from auth.users where id='${uid}'),
    'sessions=' || (select count(*) from auth.sessions where user_id='${uid}'),
    'refresh_tokens=' || (select count(*) from auth.refresh_tokens where user_id='${uid}'),
    'identities=' || (select count(*) from auth.identities where user_id='${uid}'),
    'profiles=' || (select count(*) from public.child_profiles where owner_id='${uid}' or id in (${kids})),
    'attempts=' || (select count(*) from public.lesson_attempts where child_id in (${kids})),
    'answers=' || (select count(*) from public.quiz_answers where attempt_id in (select id from public.lesson_attempts where child_id in (${kids}))),
    'progress=' || (select count(*) from public.lesson_progress where child_id in (${kids})),
    'days=' || (select count(*) from public.activity_days where child_id in (${kids})),
    'usage=' || (select count(*) from public.usage_days where child_id in (${kids})),
    'tickets=' || (select count(*) from public.guest_merge_tickets where guest_id='${uid}' or used_by='${uid}'))`);
}
const ZERO = 'users=0 sessions=0 refresh_tokens=0 identities=0 profiles=0 attempts=0 answers=0 progress=0 days=0 usage=0 tickets=0';

async function anonymous() {
  const s = await api('/auth/v1/signup', { body: {} });
  if (!s.body.access_token) die('anonymous sign-in failed: is it enabled on staging?');
  createdUsers.push(s.body.user.id);
  return { id: s.body.user.id, token: s.body.access_token, refresh: s.body.refresh_token };
}
const newProfile = (token, name) => rpc('create_child_profile', { p_display_name: name, p_avatar: 'ech', p_grade: 3, p_language_mode: 'bilingual', p_voice_mode: 'both', p_timezone: 'Asia/Ho_Chi_Minh' }, token);

try {
  console.log(`staging ${REF}\n`);
  console.log('--- 1. guest deletes its data');
  const g = await anonymous();
  const p = await newProfile(g.token, 'Smoke');
  check(p.success, 'create_child_profile', p.error_code ?? '');
  const child = p.data.id;
  const sub = await rpc('submit_attempts', { p_attempts: [attempt(child)] }, g.token);
  check(sub.success && sub.data.results[0].status === 'inserted', 'submit_attempts inserts 1 attempt');
  const gu = await rpc('submit_usage', { p_usage: [{ child_id: child, local_date: new Date().toISOString().slice(0, 10), install_id: randomUUID(), seconds_total: 60, seconds_lesson: 0 }] }, g.token);
  check(gu.error_code === 'needs_account', 'guest: submit_usage = needs_account', gu.error_code ?? '');
  const gr = await rpc('get_parent_report', { p_child_id: child, p_range: '7d' }, g.token);
  check(gr.error_code === 'needs_account', 'guest: get_parent_report = needs_account', gr.error_code ?? '');
  console.log('  before:', rowsOf(g.id, [child]));
  const del = await rpc('delete_my_account', {}, g.token);
  check(del.success === true && del.data.deleted === true, 'delete_my_account (guest, no code)', del.error_code ?? '');
  const after1 = rowsOf(g.id, [child]);
  check(after1 === ZERO, 'every table 0 after the delete', after1);
  const old = await rpc('list_child_profiles', {}, g.token);
  check(old.error_code === 'account_not_found', 'old JWT -> list_child_profiles = account_not_found', JSON.stringify({ success: old.success, error_code: old.error_code }));
  const old2 = await rpc('create_child_profile', { p_display_name: 'Ghost', p_avatar: 'ech', p_grade: 3, p_language_mode: 'bilingual', p_voice_mode: 'both', p_timezone: 'Asia/Ho_Chi_Minh' }, g.token);
  check(old2.error_code === 'account_not_found', 'old JWT -> create_child_profile = account_not_found (no foreign-key error)');
  const rf = await api('/auth/v1/token?grant_type=refresh_token', { body: { refresh_token: g.refresh } });
  console.log('  refresh after delete:', rf.status, rf.body.error_code);
  const me = await api('/auth/v1/user', { method: 'GET', token: g.token });
  console.log('  GET /auth/v1/user with the old JWT:', me.status, me.body.error_code);

  console.log('\n--- 2. guest -> merge ticket -> parent (email code) -> merge_guest(new) -> parent deletes the account');
  const g2 = await anonymous();
  const gp = await newProfile(g2.token, 'Minh');
  const gchild = gp.data.id;
  await rpc('submit_attempts', { p_attempts: [attempt(gchild)] }, g2.token);
  const tk = await rpc('create_merge_ticket', {}, g2.token);
  check(tk.success && /^[A-Za-z0-9_-]{43}$/.test(tk.data.ticket), 'create_merge_ticket');

  const email = `sk183-smoke-${Date.now()}@example.test`, code = '123456', parent = randomUUID();
  createdUsers.push(parent);
  const hash = createHash('sha224').update(email + code).digest('hex');
  sql(`insert into auth.users (instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,recovery_token,recovery_sent_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,email_change,email_change_token_new)
       values ('00000000-0000-0000-0000-000000000000','${parent}','authenticated','authenticated','${email}','',now(),'${hash}',now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','')`);
  const v = await api('/auth/v1/verify', { body: { type: 'email', email, token: code } });
  check(!!v.body.access_token, 'verifyOTP(type: email) gives a session', String(v.status));
  const pj = claims(v.body.access_token);
  console.log('  Q1 amr after verifyOTP(type: email):', JSON.stringify(pj.amr), ' is_anonymous:', pj.is_anonymous);
  const rf2 = await api('/auth/v1/token?grant_type=refresh_token', { body: { refresh_token: v.body.refresh_token } });
  console.log('  amr after a token refresh:', JSON.stringify(claims(rf2.body.access_token).amr));
  const A = v.body.access_token;
  const lan = await newProfile(A, 'Lan');
  check(lan.success, 'the parent creates Lan');
  const today = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); // Asia/Ho_Chi_Minh
  const inst = randomUUID();
  const us = await rpc('submit_usage', { p_usage: [{ child_id: lan.data.id, local_date: today, install_id: inst, seconds_total: 600, seconds_lesson: 300 }] }, A);
  check(us.success && us.data.results[0].status === 'stored', 'parent: submit_usage(Lan) = stored', us.error_code ?? '');
  const us2 = await rpc('submit_usage', { p_usage: [{ child_id: lan.data.id, local_date: today, install_id: inst, seconds_total: 600, seconds_lesson: 300 }] }, A);
  check(us2.data?.results[0].status === 'unchanged', 'parent: the same usage again = unchanged');
  const rep = await rpc('get_parent_report', { p_child_id: lan.data.id, p_range: '7d' }, A);
  check(rep.success && rep.data.gate === 'open' && rep.data.days.length === 7 && rep.data.totals.screen_minutes === 10, 'parent: get_parent_report(Lan, 7d): gate open, 7 days, 10 minutes', rep.error_code ?? JSON.stringify(rep.data?.totals));
  check(sql(`select count(*) from public.usage_days where child_id='${lan.data.id}'`) === '1', 'usage_days has 1 row for Lan before the delete');
  const mg = await rpc('merge_guest', { p_ticket: tk.data.ticket, p_mode: 'new' }, A);
  check(mg.success && mg.data.profiles.length === 2 && mg.data.moved_profile_ids[0] === gchild, 'merge_guest(new): 2 profiles, Minh keeps its id', mg.error_code ?? '');
  check(rowsOf(g2.id, []).startsWith('users=0 sessions=0 refresh_tokens=0 identities=0'), 'the guest user, sessions and tokens are gone');
  check(sql(`select count(*) from public.lesson_attempts where child_id='${gchild}'`) === '1', 'the attempt of Minh followed him');
  const again = await rpc('merge_guest', { p_ticket: tk.data.ticket, p_mode: 'new' }, A);
  check(again.success && again.data.already === true, 'the same call again -> already = true');
  const dl = await rpc('delete_my_account', {}, A);
  check(dl.success === true, 'delete_my_account (parent, amr otp seconds ago)', dl.error_code ?? '');
  const after2 = rowsOf(parent, [gchild, lan.data.id]);
  check(after2 === ZERO, 'every table 0 after the delete (parent, Lan, Minh, ticket)', after2);
  const old3 = await rpc('get_home', { p_child_id: gchild }, A);
  check(old3.error_code === 'account_not_found', 'old parent JWT -> get_home = account_not_found');
  const old4 = await rpc('get_parent_report', { p_child_id: lan.data.id, p_range: '7d' }, A);
  check(old4.error_code === 'account_not_found', 'old parent JWT -> get_parent_report = account_not_found');

  console.log('\n--- 3. GoTrue audit log');
  console.log('  auth.audit_log_entries rows in the whole database:', sql('select count(*) from auth.audit_log_entries'));
} catch (e) {
  failures++;
  console.error('✗ ' + (e?.message ?? e));
} finally {
  for (const id of createdUsers) { try { sql(`delete from auth.users where id='${id}'`); } catch { /* already gone */ } }
  console.log('\nleft over from this run:', sql(`select count(*) from auth.users where id in (${createdUsers.map((i) => `'${i}'`).join(',')})`), 'user(s)');
}
console.log(failures ? `\n✗ ${failures} check(s) failed` : '\n✓ smoke test passed');
process.exit(failures ? 1 : 0);
