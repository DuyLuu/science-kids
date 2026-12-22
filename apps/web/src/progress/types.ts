// What the browser remembers. CONTRACT (locked after SK-200): SK-203 writes the real store
// (IndexedDB) behind `createProgressStore` in progress/index.ts. Field names of attempts are the
// iOS ones, so they can be sent to `submit_attempts` later.
import type { PlayBlock } from '@science-kids/content-schema';
import type { AgeGroup, AttemptProgress, AttemptRecord, LanguageMode, VoiceMode } from '@science-kids/lesson-engine';

export interface ChildProfile {
  /** UUID; `child_id` of every attempt. */
  id: string;
  /** Stays in this browser: never sent anywhere, never in a URL. */
  name: string;
  /** Id of a ready-made avatar as iOS stores it (`ca`, `ech`, `ga`, `meo`, `chim`, `trau`); the art is `Avatar` + Id (`AvatarCa`). */
  avatar: string;
  grade: 1 | 2 | 3 | 4 | 5;
  age_group: AgeGroup;
  language_mode: LanguageMode;
  voice_mode: VoiceMode;
  created_at: string;
}

export interface Settings {
  /** "Tự đọc", on by default. */
  auto_read: boolean;
  /** The journey the child is looking at, when not their own. */
  browse_age_group?: AgeGroup;
}

export interface ProgressStore {
  /** `false` when nothing survives a reload (IndexedDB blocked, the memory store). */
  readonly persistent: boolean;
  profile(): Promise<ChildProfile | null>;
  saveProfile(profile: ChildProfile): Promise<void>;

  /** The attempt under way of this child and lesson. */
  inProgress(childId: string, lessonId: string): Promise<AttemptProgress | null>;
  allInProgress(childId: string): Promise<AttemptProgress[]>;
  saveInProgress(progress: AttemptProgress): Promise<void>;
  removeInProgress(childId: string, lessonId: string): Promise<void>;

  /** Finished attempts of this child. */
  history(childId: string): Promise<AttemptRecord[]>;
  /** Adding the same `id` twice keeps one. */
  addRecord(record: AttemptRecord): Promise<void>;

  /** Vocabulary ids marked "remembered". */
  knownWords(childId: string): Promise<string[]>;
  setWordKnown(childId: string, wordId: string, known: boolean): Promise<void>;

  /**
   * Whether this child has had the Chơi hint of a game type (the engine's `sortHint…` lines):
   * the first time the mascot says it on opening, later only as a reminder.
   */
  playHintSeen(childId: string, game: PlayBlock['type']): Promise<boolean>;
  markPlayHintSeen(childId: string, game: PlayBlock['type']): Promise<void>;

  /** Lessons whose experiment was put off ("Thí nghiệm để dành", the engine's `experimentMark`). */
  savedExperiments(childId: string): Promise<string[]>;
  setExperimentSaved(childId: string, lessonId: string, saved: boolean): Promise<void>;

  settings(): Promise<Settings>;
  saveSettings(change: Partial<Settings>): Promise<void>;

  /** Everything of this browser; all or nothing. */
  clearAll(): Promise<void>;
  /** After any change, this tab's or another's. Returns the unsubscribe. */
  subscribe(listener: () => void): () => void;
}
