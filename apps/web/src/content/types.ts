// The files of `.content/v1`, as written by scripts/build-content.mjs.
import type { Collectible, Lesson, Spoken, Topic, VocabTerm } from '@science-kids/content-schema';
import type { AgeGroup, Rules } from '@science-kids/lesson-engine';

export interface LocalText { en: string; vi: string }

export interface ImageAsset { kind: 'image'; w: number; h: number; path: string }
export interface AudioAsset { kind: 'audio'; ms: number; ogg: string; caf: string }
export type AssetTable = Record<string, ImageAsset | AudioAsset>;

export interface LessonEntry {
  id: string;
  /** Number in the syllabus. */
  number: number;
  title: LocalText;
  minutes: number;
  /** Asset path of the cover (not a sha); `null` when the lesson has no picture. */
  cover: string | null;
}

export interface TopicEntry {
  key: string;
  id: string;
  number: number;
  title: LocalText;
  strand: string;
  level: number;
  lessons: LessonEntry[];
}

export interface VoiceLine { path: string; ms: number; text: string; sha: string }

export interface ContentIndex {
  format: string;
  content_version: string;
  rules: Record<AgeGroup, Rules & { default_voice_mode?: Record<string, string> }>;
  /** The six strands, in canvas order. */
  strands: string[];
  ui_voice: Record<string, Partial<Record<'en' | 'vi', VoiceLine>>>;
  groups: { age_group: AgeGroup; topics: TopicEntry[] }[];
}

export interface TopicFile {
  key: string;
  number: number;
  topic: Topic;
  lessons: {
    id: string;
    number: number;
    order: number;
    title: Spoken;
    objective: Spoken;
    est_minutes: number;
    /** sha in `assets`. */
    cover: string | null;
    vocab: VocabTerm[];
    collectible: Collectible | null;
  }[];
  assets: AssetTable;
}

export interface TopicSummary {
  id: string;
  key: string;
  slug: string;
  age_group: AgeGroup;
  number: number;
  title: Spoken;
  strand: string;
}

export interface LessonFile {
  lesson: Lesson;
  topic: TopicSummary;
  assets: AssetTable;
}

export interface ImageCredit {
  title?: string;
  author?: string;
  license?: string;
  source_url?: string;
  [field: string]: unknown;
}

export interface CreditsFile {
  content_version: string;
  credits: { sha: string; path: string; w: number; h: number; credit: ImageCredit }[];
}
