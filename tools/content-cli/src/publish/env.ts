// SK-123: R2 settings, read only from tools/content-cli/.env (gitignored). Values never reach a log line:
// R2Config has no toString; callers print only the names of missing keys.
import { existsSync, readFileSync } from "node:fs";

export const R2_KEYS = ["R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET", "R2_PUBLIC_BASE_URL"] as const;
export type R2Config = { accountId: string; accessKeyId: string; secretAccessKey: string; bucket: string; publicBaseUrl: string };

/** KEY=VALUE lines; `#` comments, optional `export `, optional single or double quotes. No variable expansion. */
export function parseEnv(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (line === "" || line.startsWith("#")) continue;
    const match = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(line);
    if (!match) continue;
    let value = match[2]!.trim();
    if ((value.startsWith('"') && value.endsWith('"') && value.length >= 2) || (value.startsWith("'") && value.endsWith("'") && value.length >= 2)) value = value.slice(1, -1);
    else value = value.replace(/\s+#.*$/, "");
    out[match[1]!] = value;
  }
  return out;
}

export type R2Load = { status: "absent" } | { status: "incomplete"; missing: string[] } | { status: "ok"; config: R2Config };

export function loadR2Config(file: string): R2Load {
  if (!existsSync(file)) return { status: "absent" };
  const env = parseEnv(readFileSync(file, "utf8"));
  const missing = R2_KEYS.filter((key) => !env[key]);
  if (missing.length > 0) return { status: "incomplete", missing };
  return {
    status: "ok",
    config: {
      accountId: env.R2_ACCOUNT_ID!,
      accessKeyId: env.R2_ACCESS_KEY_ID!,
      secretAccessKey: env.R2_SECRET_ACCESS_KEY!,
      bucket: env.R2_BUCKET!,
      publicBaseUrl: env.R2_PUBLIC_BASE_URL!.replace(/\/+$/, ""),
    },
  };
}
