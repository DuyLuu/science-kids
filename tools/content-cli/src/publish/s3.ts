// SK-123: the two S3 calls publish needs (HEAD, PUT) against R2, signed with SigV4. Used only by `publish --confirm`
// and, to check what is already there, by `publish --dry-run` when .env exists. Nothing here logs a header or the secret.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import type { R2Config } from "./env.ts";
import { signRequest } from "./sigv4.ts";

export type S3Client = {
  /** true = the object exists. */
  exists(key: string): Promise<boolean>;
  put(key: string, file: string, headers: { contentType: string; cacheControl: string }): Promise<void>;
};

const amzDateOf = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** `endpoint` is only for tests (a local server); real runs use https://<account>.r2.cloudflarestorage.com. */
export function r2Client(config: R2Config, endpoint = `https://${config.accountId}.r2.cloudflarestorage.com`, now: () => Date = () => new Date()): S3Client {
  const base = new URL(endpoint);
  const send = async (method: "HEAD" | "PUT", key: string, body: Buffer | undefined, extra: Record<string, string>) => {
    const pathname = `/${config.bucket}/${key}`;
    const payloadSha256 = createHash("sha256").update(body ?? "").digest("hex");
    let lastError: unknown;
    for (let attempt = 0; attempt < 4; attempt++) {
      if (attempt > 0) await sleep(500 * 2 ** attempt);
      try {
        const headers = signRequest({ method, host: base.host, pathname, headers: extra, payloadSha256, accessKeyId: config.accessKeyId, secretAccessKey: config.secretAccessKey, region: "auto", amzDate: amzDateOf(now()) });
        delete headers.host; // fetch sets Host itself, from the URL
        const response = await fetch(new URL(pathname.split("/").map(encodeURIComponent).join("/"), base), { method, headers, body });
        if (response.status >= 500 || response.status === 429) {
          lastError = new Error(`${method} ${key}: HTTP ${response.status}`);
          continue;
        }
        return response.status;
      } catch (error) {
        lastError = new Error(`${method} ${key}: ${(error as Error).message}`);
      }
    }
    throw lastError;
  };
  return {
    async exists(key) {
      const status = await send("HEAD", key, undefined, {});
      if (status === 200) return true;
      if (status === 404) return false;
      throw new Error(`HEAD ${key}: HTTP ${status}`);
    },
    async put(key, file, headers) {
      const status = await send("PUT", key, readFileSync(file), { "content-type": headers.contentType, "cache-control": headers.cacheControl });
      if (status !== 200) throw new Error(`PUT ${key}: HTTP ${status}`);
    },
  };
}
