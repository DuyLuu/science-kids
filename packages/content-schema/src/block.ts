// Mirror of schema/block.schema.json.
import { z } from "zod";
import { AppVersion, ColorToken, Image, Key, Spoken, Uuid, uniqueItems } from "./common.ts";

/** Common fields. Never used alone: always through Block, LearnBlock or PlayBlock. */
export const BlockBase = z.strictObject({
  id: Uuid,
  key: Key,
  type: z.string(),
  version: z.int().min(1),
  min_app_version: AppVersion.optional(),
});

export const ExploreGroup = z.strictObject({
  key: Key,
  label: Spoken,
  color: ColorToken,
  sentence: Spoken,
  image: Image.optional(),
  examples: z.array(Spoken).min(1).max(4),
  /** SK-070: "Bé có biết?" (Explorer). Optional: packs without it stay valid. */
  fact: Spoken.optional(),
});

export const ExploreGroups = BlockBase.extend({
  type: z.literal("explore_groups"),
  prompt: Spoken,
  groups: z.array(ExploreGroup).min(2).max(6),
  complete_when: z.literal("all_seen"),
});

export const SentenceCard = BlockBase.extend({
  type: z.literal("sentence_card"),
  text: Spoken,
  image: Image.optional(),
});

export const WordList = BlockBase.extend({
  type: z.literal("word_list"),
  title: Spoken.optional(),
  term_keys: uniqueItems(z.array(Key).min(1)),
});

export const TrayGroup = z.strictObject({
  key: Key,
  label: Spoken,
  color: ColorToken,
  role: z.enum(["required", "limit", "neutral"]),
});

export const TrayItem = z.strictObject({
  key: Key,
  label: Spoken,
  group: Key,
  image: Image.optional(),
});

/** SK-072: full and missing are required only when success_when is all_required_and_no_limit (BuildTray check). */
export const TrayMessages = z.strictObject({
  start: Spoken,
  full: Spoken.optional(),
  balanced: Spoken,
  has_limited: Spoken,
  missing: z
    .record(Key, Spoken)
    .refine((value) => Object.keys(value).length >= 1, {
      message: "cần ít nhất 1 lời nhắc",
    })
    .optional(),
});

/** SK-072: all_required_and_no_limit (Discoverer, Scientist) | fill_no_limit (Explorer). */
export const TRAY_SUCCESS_WHEN = ["all_required_and_no_limit", "fill_no_limit"] as const;
const TRAY_MESSAGES_RULE = "success_when all_required_and_no_limit cần messages.full và messages.missing (fill_no_limit thì không, SK-072)";

export const BuildTray = BlockBase.extend({
  type: z.literal("build_tray"),
  prompt: Spoken,
  capacity: z.int().min(1),
  groups: z.array(TrayGroup).min(1),
  items: z.array(TrayItem).min(1),
  messages: TrayMessages,
  success_when: z.enum(TRAY_SUCCESS_WHEN),
}).superRefine((block, ctx) => {
  // JSON Schema: if/then on BuildTray. One issue per missing field, at the field (like Ajv `required`).
  if (block.success_when !== "all_required_and_no_limit") return;
  for (const name of ["full", "missing"] as const) {
    if (block.messages[name] === undefined) ctx.addIssue({ code: "custom", path: ["messages", name], message: TRAY_MESSAGES_RULE });
  }
});

/** SK-071: a basket of sort_into_groups. image: required by content-cli validate, not by the schema. */
export const SortGroup = z.strictObject({
  key: Key,
  label: Spoken,
  color: ColorToken,
  image: Image.optional(),
});

/** SK-071: a card; group = key of its basket (refs). feedback: required by content-cli validate. */
export const SortItem = z.strictObject({
  key: Key,
  label: Spoken,
  group: Key,
  image: Image.optional(),
  feedback: Spoken.optional(),
});

export const SortMessages = z.strictObject({
  start: Spoken,
  done: Spoken,
});

/** SK-071: Explorer Play, sort each card into its basket. No capacity, no role, no limit group. */
export const SortIntoGroups = BlockBase.extend({
  type: z.literal("sort_into_groups"),
  prompt: Spoken,
  groups: z.array(SortGroup).min(2).max(3),
  items: z.array(SortItem).min(4).max(6),
  messages: SortMessages,
});

export const LearnBlock = z.discriminatedUnion("type", [ExploreGroups, SentenceCard, WordList]);
export const PlayBlock = z.discriminatedUnion("type", [BuildTray, SortIntoGroups]);
export const Block = z.discriminatedUnion("type", [ExploreGroups, SentenceCard, WordList, BuildTray, SortIntoGroups]);

export type ExploreGroups = z.infer<typeof ExploreGroups>;
export type SentenceCard = z.infer<typeof SentenceCard>;
export type WordList = z.infer<typeof WordList>;
export type BuildTray = z.infer<typeof BuildTray>;
export type SortIntoGroups = z.infer<typeof SortIntoGroups>;
export type LearnBlock = z.infer<typeof LearnBlock>;
export type PlayBlock = z.infer<typeof PlayBlock>;
export type Block = z.infer<typeof Block>;
export type BlockType = Block["type"];
