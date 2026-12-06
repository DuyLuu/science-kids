// `content-cli publish` (SK-123): push <pack>/remote to Cloudflare R2 (S3 API), or only look at what it would push.
//   --dry-run   list what would be pushed and what is skipped; no network without .env, never writes to the bucket
//   --out-dir   copy remote/ into a folder laid out exactly as the bucket (serve it with `python3 -m http.server`)
//   --confirm   upload for real (needs .env). Order: assets -> pack.json + files.json -> manifest last.
// Without --confirm nothing is ever uploaded.
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { CATALOG_PATH, formatBytes } from "../build/command.ts";
import { loadR2Config, R2_KEYS, type R2Config } from "./env.ts";
import { planRemote, remoteDirOf, type Group, type PlanFile } from "./plan.ts";
import { r2Client, type S3Client } from "./s3.ts";

export type PublishOptions = {
  /** Split build root (holds remote/); default content/.build/pack-split. */
  pack: string;
  dryRun: boolean;
  confirm: boolean;
  outDir?: string;
  envFile: string;
  /** Print every file, not only the totals per group. */
  list: boolean;
  concurrency: number;
  display: (target: string) => string;
  /** Tests only: a client instead of the real R2 one. */
  client?: (config: R2Config) => S3Client;
};

const GROUP_LABEL: Record<Group, string> = { asset: "asset (assets/)", topic: "pack.json + files.json (topics/)", manifest: "manifest" };

/** Run `task` over `items` with at most `limit` in flight; the first error stops new work and is thrown. */
async function pool<T>(items: T[], limit: number, task: (item: T) => Promise<void>): Promise<void> {
  let next = 0;
  let failure: unknown;
  const worker = async () => {
    while (failure === undefined && next < items.length) {
      const item = items[next++]!;
      try {
        await task(item);
      } catch (error) {
        failure = error;
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  if (failure !== undefined) throw failure;
}

function outDirProblem(out: string): string | undefined {
  if (!existsSync(out)) return undefined;
  if (!statSync(out).isDirectory()) return "không phải thư mục";
  const entries = readdirSync(out).filter((name) => name !== ".DS_Store");
  if (entries.length === 0 || existsSync(path.join(out, CATALOG_PATH))) return undefined;
  return `không trống và không có ${CATALOG_PATH}; chọn thư mục khác hoặc tự xoá`;
}

export async function runPublish(options: PublishOptions): Promise<number> {
  const log = (line: string) => console.log(line);
  if (options.confirm && options.dryRun) {
    console.error("--confirm và --dry-run không dùng cùng lúc.");
    return 2;
  }
  const remote = remoteDirOf(path.resolve(options.pack));
  if (!remote.dir) {
    console.error(remote.error);
    return 1;
  }
  let outDir: string | undefined;
  if (options.outDir !== undefined) {
    outDir = path.resolve(options.outDir);
    if (outDir === remote.dir || outDir.startsWith(`${remote.dir}${path.sep}`) || remote.dir.startsWith(`${outDir}${path.sep}`)) {
      console.error("--out-dir không được trùng hay lồng với remote/.");
      return 2;
    }
    const problem = outDirProblem(outDir);
    if (problem) {
      console.error(`--out-dir ${options.display(outDir)}: ${problem}.`);
      return 2;
    }
  }
  const loaded = loadR2Config(options.envFile);
  if (loaded.status === "incomplete") {
    console.error(`${options.display(options.envFile)} thiếu: ${loaded.missing.join(", ")} (cần đủ ${R2_KEYS.join(", ")}; xem .env.example).`);
    return 2;
  }
  if (options.confirm && loaded.status === "absent") {
    console.error(`--confirm cần ${options.display(options.envFile)} (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_PUBLIC_BASE_URL); xem .env.example.`);
    return 2;
  }
  const config = loaded.status === "ok" ? loaded.config : undefined;

  let plan: PlanFile[];
  try {
    plan = planRemote(remote.dir);
  } catch (error) {
    console.error(`${options.display(remote.dir)}: ${(error as Error).message}`);
    return 1;
  }

  // What is already on the bucket (names are hashes, so same name = same bytes). Only with .env; never the manifest.
  const client = config ? (options.client ?? r2Client)(config) : undefined;
  const present = new Set<string>();
  if (client) {
    try {
      await pool(plan.filter((file) => file.group !== "manifest"), options.concurrency, async (file) => {
        if (await client.exists(file.key)) present.add(file.key);
      });
    } catch (error) {
      console.error(`Không kiểm được bucket: ${(error as Error).message}`);
      return 1;
    }
  }
  const toPush = plan.filter((file) => !present.has(file.key));
  const skipped = plan.filter((file) => present.has(file.key));

  const sum = (files: PlanFile[]) => files.reduce((total, file) => total + file.bytes, 0);
  const lines = [
    "",
    `Publish R2 (SK-123) · nguồn ${options.display(remote.dir)} · ${plan.length} file, ${formatBytes(sum(plan))}`,
    config ? `Bucket: ${config.bucket} (đã kiểm ${plan.length - 1} file bằng HEAD)` : `Không có ${options.display(options.envFile)}: không gọi mạng, coi như bucket trống`,
  ];
  for (const group of ["asset", "topic", "manifest"] as const) {
    const all = plan.filter((file) => file.group === group);
    const push = toPush.filter((file) => file.group === group);
    lines.push(`  ${GROUP_LABEL[group]}: ${all.length} file · đẩy ${push.length} (${formatBytes(sum(push))}) · bỏ qua ${all.length - push.length} (đã có)`);
  }
  lines.push(`Sẽ đẩy: ${toPush.length} file, ${formatBytes(sum(toPush))} (${new Intl.NumberFormat("vi-VN").format(sum(toPush))} byte) · bỏ qua: ${skipped.length} file`);
  if (options.list) for (const file of toPush) lines.push(`  PUT  ${file.key}  ${file.bytes} B  ${file.contentType}  ${file.cacheControl}`);
  if (options.list) for (const file of skipped) lines.push(`  bỏ qua  ${file.key}`);
  if (config) lines.push(`Manifest công khai (SK_CONTENT_BASE_URL = ${config.publicBaseUrl}): ${config.publicBaseUrl}/${CATALOG_PATH}`);
  log(lines.join("\n"));

  if (outDir) {
    rmSync(outDir, { recursive: true, force: true });
    for (const file of plan) {
      const target = path.join(outDir, file.key);
      mkdirSync(path.dirname(target), { recursive: true });
      copyFileSync(path.join(remote.dir, file.key), target);
    }
    log(`--out-dir: ${plan.length} file (${formatBytes(sum(plan))}) ghi vào ${options.display(outDir)}, bố cục như bucket`);
  }

  if (!options.confirm) {
    log(outDir || options.dryRun ? "Không upload (chỉ khi có --confirm)." : "Không có --confirm nên không upload (chạy như --dry-run).");
    return 0;
  }

  // Real upload: assets, then pack.json + files.json, then the manifest (the version switch) only if everything before it went up.
  const put = (file: PlanFile) => client!.put(file.key, path.join(remote.dir!, file.key), { contentType: file.contentType, cacheControl: file.cacheControl });
  let done = 0;
  try {
    for (const group of ["asset", "topic", "manifest"] as const) {
      const files = toPush.filter((file) => file.group === group);
      await pool(files, group === "manifest" ? 1 : options.concurrency, async (file) => {
        await put(file);
        done++;
        if (done % 500 === 0) log(`  đã đẩy ${done}/${toPush.length}`);
      });
    }
  } catch (error) {
    console.error(`Upload dừng sau ${done}/${toPush.length} file: ${(error as Error).message}. Manifest chỉ được đẩy khi mọi file trước nó xong; chạy lại lệnh này để tiếp tục, file đã có sẽ được bỏ qua.`);
    return 1;
  }
  log(`Xong: đẩy ${done} file, bỏ qua ${skipped.length}. Manifest ở ${config!.publicBaseUrl}/${CATALOG_PATH}`);
  return 0;
}
