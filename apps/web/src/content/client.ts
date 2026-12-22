// Reads the content folder over HTTP (NEXT_PUBLIC_CONTENT_BASE_URL). Nothing is bundled.
import type { ContentIndex, CreditsFile, LessonFile, TopicFile } from './types.ts';

export type ContentErrorKind = 'not_found' | 'network' | 'invalid';

export class ContentError extends Error {
  readonly kind: ContentErrorKind;
  constructor(kind: ContentErrorKind, message: string) {
    super(message);
    this.name = 'ContentError';
    this.kind = kind;
  }
}

export const CONTENT_BASE_URL = (process.env.NEXT_PUBLIC_CONTENT_BASE_URL || 'http://localhost:4100').replace(/\/+$/, '');

export const contentUrl = (path: string) => `${CONTENT_BASE_URL}/${path}`;

const debug = process.env.NEXT_PUBLIC_SK_DEBUG === '1';
const cache = new Map<string, Promise<unknown>>();

function read<T>(path: string, check?: (value: T) => Promise<void>): Promise<T> {
  let pending = cache.get(path) as Promise<T> | undefined;
  if (!pending) {
    pending = (async () => {
      let response: Response;
      try {
        response = await fetch(contentUrl(path));
      } catch (error) {
        throw new ContentError('network', `${path}: ${String(error)}`);
      }
      if (response.status === 404) throw new ContentError('not_found', path);
      if (!response.ok) throw new ContentError('network', `${path}: HTTP ${response.status}`);
      let value: T;
      try {
        value = (await response.json()) as T;
      } catch (error) {
        throw new ContentError('invalid', `${path}: ${String(error)}`);
      }
      await check?.(value);
      return value;
    })();
    cache.set(path, pending);
    pending.catch(() => cache.delete(path));
  }
  return pending;
}

/** Ids and keys come from the URL: anything else than a slug is simply not there. */
function named(folder: string, name: string): string {
  if (!/^[a-z0-9-]+$/.test(name)) throw new ContentError('not_found', `${folder}: "${name}"`);
  return `v1/${folder}/${name}.json`;
}

export const loadIndex = () => read<ContentIndex>('v1/index.json');
export const loadCredits = () => read<CreditsFile>('v1/credits.json');
export const loadTopic = async (key: string) => read<TopicFile>(named('topics', key));

export const loadLesson = async (id: string) =>
  read<LessonFile>(named('lessons', id), async (file) => {
    if (!debug) return;
    const { Lesson } = await import('@science-kids/content-schema');
    const result = Lesson.safeParse(file.lesson);
    if (!result.success) throw new ContentError('invalid', `bài ${id}: ${result.error.message}`);
  });

export const clearContentCache = () => cache.clear();
