// Mirror of schema/block.schema.json.
import { z } from "zod";
import { AppVersion, arrangeBoardFields, ColorToken, Image, Key, Spoken, Uuid, uniqueItems } from "./common.ts";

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
  items: z.array(SortItem).min(4).max(8), // SK-079: 4–8 (Explorer 4–6: content-cli sort_count)
  messages: SortMessages,
});

/** SK-080: Chơi, place each card on its slot of the board (layout row, cycle, axis, stack). Cross checks: refs.mjs. */
export const ArrangeBoard = BlockBase.extend({
  type: z.literal("arrange_board"),
  prompt: Spoken,
  ...arrangeBoardFields,
  messages: SortMessages,
});

export const LearnBlock = z.discriminatedUnion("type", [ExploreGroups, SentenceCard, WordList]);
// SK-078: build_tray removed (packs carry no tray); a lesson with no Chơi has no `play` key.
export const PlayBlock = z.discriminatedUnion("type", [SortIntoGroups, ArrangeBoard]);
export const Block = z.discriminatedUnion("type", [ExploreGroups, SentenceCard, WordList, SortIntoGroups, ArrangeBoard]);

export type ExploreGroups = z.infer<typeof ExploreGroups>;
export type SentenceCard = z.infer<typeof SentenceCard>;
export type WordList = z.infer<typeof WordList>;
export type SortIntoGroups = z.infer<typeof SortIntoGroups>;
export type ArrangeBoard = z.infer<typeof ArrangeBoard>;
export type LearnBlock = z.infer<typeof LearnBlock>;
export type PlayBlock = z.infer<typeof PlayBlock>;
export type Block = z.infer<typeof Block>;
export type BlockType = Block["type"];
