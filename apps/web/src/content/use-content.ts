'use client';

import { useCallback, useEffect, useState } from 'react';
import { ContentError } from './client.ts';

export type Content<T> =
  | { status: 'loading'; data?: undefined; error?: undefined; retry(): void }
  | { status: 'ready'; data: T; error?: undefined; retry(): void }
  | { status: 'error'; data?: undefined; error: ContentError; retry(): void };

/** `key` names what `load` reads; a new key or `retry()` reads again. */
export function useContent<T>(key: string, load: () => Promise<T>): Content<T> {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ id: string; data?: T; error?: ContentError }>({ id: '' });
  const id = `${key}#${attempt}`;
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  useEffect(() => {
    let current = true;
    load().then(
      (data) => current && setResult({ id, data }),
      (error: unknown) => {
        console.warn('content:', error);
        if (current) setResult({ id, error: error instanceof ContentError ? error : new ContentError('invalid', String(error)) });
      },
    );
    return () => {
      current = false;
    };
    // `load` is remade on every render; `id` says when to read again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  if (result.id !== id) return { status: 'loading', retry };
  if (result.error) return { status: 'error', error: result.error, retry };
  return { status: 'ready', data: result.data as T, retry };
}
