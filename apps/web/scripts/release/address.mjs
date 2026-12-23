// What may be the address of the content server: one rule for release:build and release:inspect (SK-209).
import { isIP } from 'node:net';

/** Why `url` may not be used, or undefined. `local`: a trial on this machine, never uploaded. */
export function addressProblem(url, { local = false } = {}) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return 'không phải URL';
  }
  // Never echoed: the address may hold a password.
  if (parsed.username || parsed.password) return 'không được có user:mật khẩu';
  if (parsed.search || parsed.hash) return 'không được có ? hay #';
  const host = parsed.hostname.replace(/^\[|\]$/g, '').replace(/\.$/, '');
  const here = host === 'localhost' || host.endsWith('.localhost');
  if (local && here && /^https?:$/.test(parsed.protocol)) return undefined;
  if (parsed.protocol !== 'https:') return 'phải là https';
  if (here) return 'không được là localhost';
  if (isIP(host)) return 'phải là tên miền, không phải địa chỉ IP';
  return undefined;
}
