import { existsSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { NextConfig } from 'next';

// /dev/* pages are `page.debug.tsx` files: they are routes only when NEXT_PUBLIC_SK_DEBUG=1.
const debug = process.env.NEXT_PUBLIC_SK_DEBUG === '1';
// Each agent builds into its own directory (web-plan.md 9). With a custom distDir, `next build`
// writes the static export there instead of `out/`.
const distDir = process.env.SK_DIST_DIR;

// `next dev` adds its types folder to the tsconfig it reads. With a custom distDir it gets a
// generated one (gitignored), so the locked tsconfig.json is never rewritten.
const tsconfigPath = distDir ? `tsconfig.dist${distDir}.json` : undefined;
if (tsconfigPath && !existsSync(path.join(import.meta.dirname, tsconfigPath))) {
  writeFileSync(path.join(import.meta.dirname, tsconfigPath), '{ "extends": "./tsconfig.json" }\n');
}

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  ...(distDir ? { distDir } : {}),
  pageExtensions: debug ? ['tsx', 'ts', 'debug.tsx'] : ['tsx', 'ts'],
  transpilePackages: ['@science-kids/content-schema', '@science-kids/lesson-engine'],
  // The repo has no root package.json; packages/ is reached through `file:` links.
  turbopack: { root: path.join(import.meta.dirname, '../..') },
  devIndicators: false,
  ...(tsconfigPath ? { typescript: { tsconfigPath } } : {}),
  // No generated AGENTS.md / upgrade notes in the repo; no update checks while running.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
