// The Content-Security-Policy of the exported pages (SK-209). Next writes inline scripts whose
// text differs per page and per build, so each page gets its own hashes, in a <meta> (one header
// for all pages would be longer than the 2,000 characters a Cloudflare Pages line may have).
// What a <meta> cannot carry (frame-ancestors) is in public/_headers.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { walk } from './files.mjs';

const CHARSET = '<meta charSet="utf-8"/>';
const META = /<meta http-equiv="Content-Security-Policy" content="([^"]*)"\/>/g;

/** `script-src` hashes of the inline scripts of a page. */
export function inlineHashes(html) {
  const hashes = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(([, attributes]) => !/\ssrc=/i.test(attributes))
    .map(([, , body]) => `'sha256-${createHash('sha256').update(body).digest('base64')}'`);
  return [...new Set(hashes)];
}

export function policy(hashes, contentOrigin) {
  return [
    "default-src 'none'",
    `script-src 'self' ${hashes.join(' ')}`.trim(),
    // React writes style="" into the exported HTML, and unsupported.tsx two <style> blocks.
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' ${contentOrigin}`,
    `media-src ${contentOrigin}`,
    "font-src 'self'",
    `connect-src 'self' ${contentOrigin}`,
    "base-uri 'self'",
    "object-src 'none'",
    "form-action 'self'",
  ].join('; ');
}

/** The policies a page carries (the check wants exactly one). */
export const policiesOf = (html) => [...html.matchAll(META)].map((m) => m[1]);

/**
 * A policy only works as a real element of <head>, before every script. Comments and the bodies
 * of scripts and styles are stepped over, so a policy written inside one does not count.
 */
export function placementProblem(html) {
  const tokens = /<!--[\s\S]*?(?:-->|$)|<script\b[^>]*>[\s\S]*?(?:<\/script>|$)|<style\b[^>]*>[\s\S]*?(?:<\/style>|$)|<meta http-equiv="Content-Security-Policy"|<head[\s>]|<\/head>|<body\b/gi;
  let head = false;
  for (const [token] of html.matchAll(tokens)) {
    const t = token.toLowerCase();
    if (t.startsWith('<!--') || t.startsWith('<style')) continue;
    if (t.startsWith('<head')) head = true;
    else if (t.startsWith('<meta')) return head ? undefined : 'thẻ CSP nằm ngoài <head>';
    else if (t.startsWith('<script')) return 'có <script> đứng trước thẻ CSP';
    else return 'không có thẻ CSP thật trong <head>';
  }
  return 'không có thẻ CSP thật trong <head>';
}

export function withPolicy(html, contentOrigin) {
  const bare = html.replace(META, '');
  if (!bare.includes(CHARSET)) throw new Error('trang không có <meta charSet="utf-8"/>: Next đã đổi cách xuất?');
  // Right after the charset (which must stay in the first 1024 bytes), before anything loads.
  return bare.replace(CHARSET, `${CHARSET}<meta http-equiv="Content-Security-Policy" content="${policy(inlineHashes(bare), contentOrigin)}"/>`);
}

/** Writes the policy into every page of an export; returns the number of pages. */
export function hardenExport(dir, contentOrigin) {
  const pages = walk(dir).filter((f) => f.endsWith('.html'));
  for (const page of pages) {
    const path = join(dir, page);
    writeFileSync(path, withPolicy(readFileSync(path, 'utf8'), contentOrigin));
  }
  return pages.length;
}
