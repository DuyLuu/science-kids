// Mirror of schema/lesson.schema.json.
import { z } from "zod";
import { HomeExperiment, LearnBlock, OpenResponse, PlayBlock } from "./block.ts";
import { Collectible } from "./collectible.ts";
import { AssetHash, SchemaVersion, Slug, Spoken, ThinkingTool, uniqueItems, Uuid } from "./common.ts";
import { QuizItem } from "./quiz-item.ts";
import { VocabTerm } from "./vocab-term.ts";

export const WarmupItem = QuizItem.superRefine((item, ctx) => {
  if (item.recall_from === undefined) {
    ctx.addIssue({
      code: "custom",
      path: ["recall_from"],
      message: "câu warmup phải có recall_from (prior_knowledge hoặc lesson)",
    });
  }
});

export const LessonQuizItem = QuizItem.superRefine((item, ctx) => {
  if (item.recall_from !== undefined) {
    ctx.addIssue({
      code: "custom",
      path: ["recall_from"],
      message: "recall_from chỉ dùng cho câu warmup; câu quiz không được có",
    });
  }
});

export const Reward = z.strictObject({
  collectible: Collectible.optional(),
});

/**
 * Topic list thumbnail (frontmatter cover_image: <image key>): an Image already in the lesson, named
 * by its content-cli image key (learn.explore.explore_water, q3.q3_river). content-cli validate
 * checks the key (cover_image_unknown); build fills `asset` from that Image.
 */
export const CoverImage = z.strictObject({
  image_key: z.string().regex(/^[a-z][a-z0-9_]{0,39}(\.[a-z0-9_]{1,40})*$/, "phải là khoá hình: các phần a-z 0-9 _ nối bằng dấu chấm, vd learn.explore.explore_water"),
  asset: AssetHash.optional(),
});

export const Lesson = z.strictObject({
  kind: z.literal("lesson"),
  schema_version: SchemaVersion,
  id: Uuid,
  topic_id: Uuid,
  slug: Slug,
  order: z.int().min(1),
  stage: z.enum(["opener", "core", "apply", "review"]),
  title: Spoken,
  objective: Spoken,
  key_points: z.array(Spoken).length(3),
  est_minutes: z.int().min(1),
  sensitive: z.boolean().default(false),
  archived: z.boolean().default(false),
  ai_draft: z.boolean().default(false),
  // SK-080: optional thinking tool of the lesson (the app stores it, does not draw it yet).
  thinking_tool: ThinkingTool.optional(),
  cover_image: CoverImage.optional(),
  warmup: z.array(WarmupItem).max(3),
  learn: z.array(LearnBlock).min(1),
  // SK-078: optional; a lesson with no Chơi step has no `play` key (never null).
  play: PlayBlock.optional(),
  // SK-101: optional (Scientist); absent = no Thí nghiệm step.
  experiment: HomeExperiment.optional(),
  // SK-078: authoring only (content-cli import writes it, build removes it from the pack).
  legacy_tray_images: uniqueItems(z.array(z.string().regex(/^[a-z][a-z0-9_]{0,39}(\.[a-z][a-z0-9_]{0,39})+$/)).min(1)).optional(),
  quiz: z.array(LessonQuizItem).length(6),
  // SK-101: optional in the schema; content-cli validate requires exactly one in Scientist.
  open_response: OpenResponse.optional(),
  vocab: z.array(VocabTerm).min(4).max(8),
  reward: Reward,
});

export type Reward = z.infer<typeof Reward>;
export type CoverImage = z.infer<typeof CoverImage>;
export type Lesson = z.infer<typeof Lesson>;
export type LessonInput = z.input<typeof Lesson>;
