import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { validateDocuments } from "../scripts/lib/core.mjs";

export const ROOT = fileURLToPath(new URL("../", import.meta.url));
export const TOPIC_FILE = "fixtures/valid/discoverer/an-uong-lanh-manh/topic.json";
export const LESSON_FILE = "fixtures/valid/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json";

export const readJson = (file) => JSON.parse(readFileSync(new URL(file, `file://${ROOT}`), "utf8"));
export const validTopic = () => readJson(TOPIC_FILE);
export const validLesson = () => readJson(LESSON_FILE);

/** Run the CLI from the package root, like `npm run validate` does. */
export function runCli(args) {
  const result = spawnSync(process.execPath, ["scripts/validate.mjs", ...args], { cwd: ROOT, encoding: "utf8" });
  return { status: result.status, stdout: result.stdout, stderr: result.stderr, lines: result.stdout.split("\n").filter(Boolean) };
}

/** Validate in-memory docs; a lesson gets the valid topic as context unless `alone`. */
export function check(docs, options = {}) {
  const list = Array.isArray(docs) ? docs : [docs];
  const context = options.alone ? [] : [{ file: TOPIC_FILE, data: validTopic() }];
  const inputs = [...context, ...list.map((doc, index) => ("data" in doc && "file" in doc ? doc : { file: `mem/${index}.json`, data: doc }))];
  return validateDocuments(inputs, options);
}

export const pointers = (errors) => errors.map((error) => error.pointer).sort();
export const hash = (char) => char.repeat(64);

const s = (en, vi = en) => ({ en, vi });
const uuid = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const img = (alt) => ({ alt: s(alt), brief: `Ảnh ${alt}` });
/** SK-078: the lesson with `play` put right after `learn` (key order of the schema; the valid sample has no play). */
export const withPlay = (lesson, play) =>
  Object.fromEntries(Object.entries(lesson).filter(([key]) => key !== "play").flatMap(([key, value]) => (key === "learn" ? [[key, value], ["play", play]] : [[key, value]])));

/** SK-071: a valid sort_into_groups block (3 baskets, 4 cards), for lesson.play. */
export const sortBlock = () => ({
  id: uuid(300), key: "sort", type: "sort_into_groups", version: 1,
  prompt: s("Put each animal in its home."),
  groups: [
    { key: "sort_walk", label: s("Walks"), color: "gi_dong", image: img("a horse") },
    { key: "sort_fly", label: s("Flies"), color: "vang_hoe", image: img("a pigeon") },
    { key: "sort_swim", label: s("Swims"), color: "cham", image: img("a carp") },
  ],
  items: [
    { key: "sort_dog", label: s("Dog"), group: "sort_walk", image: img("a dog"), feedback: s("Look! Does it have wings?") },
    { key: "sort_cat", label: s("Cat"), group: "sort_walk", image: img("a cat"), feedback: s("Look at its legs.") },
    { key: "sort_parakeet", label: s("Parakeet"), group: "sort_fly", image: img("a parakeet"), feedback: s("Look! Does it have feathers?") },
    { key: "sort_goldfish", label: s("Goldfish"), group: "sort_swim", image: img("a goldfish"), feedback: s("Where does it live?") },
  ],
  messages: { start: s("Tap a picture, then its basket."), done: s("Well done!") },
});
