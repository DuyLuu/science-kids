// SK-166: scripts/run-vi.sh keeps one TTS run at a time with a PID lock. Fake command (RUN_VI_CMD): the real TTS never runs.
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { CLI_ROOT } from "./helpers.ts";

const SCRIPT = path.join(CLI_ROOT, "scripts", "run-vi.sh");

describe("run-vi.sh: khoá PID (SK-166)", () => {
  let dir: string;
  let lock: string;
  let fake: string;
  const env = () => ({ ...process.env, RUN_VI_LOCK: lock, RUN_VI_CMD: fake });
  before(() => {
    dir = mkdtempSync(path.join(tmpdir(), "sk166-runvi-"));
    lock = path.join(dir, "lock", ".run-vi.lock");
    fake = path.join(dir, "fake-cli.sh");
    // Fake `content-cli`: waits for the file named by FAKE_HOLD to be gone (or 20 s), then succeeds.
    writeFileSync(fake, '#!/bin/bash\nfor i in $(seq 1 200); do [ -e "$FAKE_HOLD" ] || break; sleep 0.1; done\nexit "${FAKE_RC:-0}"\n', { mode: 0o755 });
  });
  after(() => rmSync(dir, { recursive: true, force: true }));
  const run = (progress: string, extra: Record<string, string> = {}) =>
    spawnSync("bash", [SCRIPT, progress, "explorer/fake-topic"], { env: { ...env(), ...extra }, encoding: "utf8" });

  test("lần hai khi lần một đang chạy: thoát 3, in PID lần một; xong thì gỡ khoá", async () => {
    const hold = path.join(dir, "hold");
    writeFileSync(hold, "");
    const first = spawn("bash", [SCRIPT, path.join(dir, "p1"), "explorer/fake-topic"], { env: { ...env(), FAKE_HOLD: hold }, stdio: "ignore" });
    const exited = new Promise((resolve) => first.on("exit", resolve));
    for (let i = 0; i < 100 && !existsSync(lock); i++) await new Promise((resolve) => setTimeout(resolve, 50));
    assert.ok(existsSync(lock), "lần một phải ghi khoá");
    const pid = readFileSync(lock, "utf8").trim();
    assert.match(pid, /^\d+$/);
    const second = run(path.join(dir, "p2"));
    assert.equal(second.status, 3);
    assert.ok(second.stderr.includes(`PID ${pid}`), second.stderr);
    assert.ok(!existsSync(path.join(dir, "p2", "progress.txt")), "lần hai không chạy gì");
    rmSync(hold);
    assert.equal(await exited, 0);
    assert.ok(!existsSync(lock), "lần một xong thì gỡ khoá");
    assert.match(readFileSync(path.join(dir, "p1", "progress.txt"), "utf8"), /^vi explorer\/fake-topic exit 0 .*\nVIDONE\n$/);
  });

  test("khoá của PID đã chết: tự gỡ, lần mới chạy", () => {
    mkdirSync(path.dirname(lock), { recursive: true });
    const dead = spawnSync("bash", ["-c", "echo $$"], { encoding: "utf8" }).stdout.trim(); // that shell has exited
    writeFileSync(lock, `${dead}\n`);
    const result = run(path.join(dir, "p3"));
    assert.equal(result.status, 0, result.stderr);
    assert.ok(result.stderr.includes(`PID ${dead} đã chết`), result.stderr);
    assert.ok(!existsSync(lock));
    assert.match(readFileSync(path.join(dir, "p3", "progress.txt"), "utf8"), /VIDONE/);
  });

  test("lệnh thất bại: ghi FAIL, thoát 1, vẫn gỡ khoá", () => {
    const result = run(path.join(dir, "p4"), { FAKE_RC: "7" });
    assert.equal(result.status, 1);
    assert.match(readFileSync(path.join(dir, "p4", "progress.txt"), "utf8"), /exit 7 .*\nFAIL\n$/);
    assert.ok(!existsSync(lock));
  });
});
