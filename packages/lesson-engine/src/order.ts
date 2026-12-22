// `SeededOrder.swift`, ported as written: the order shown is a pure function of the attempt id
// and a key, the same on iOS, web and Android.
//
// 1. seed = hi ^ lo ^ FNV-1a64(key), hi/lo = big-endian halves of the attempt UUID;
// 2. SplitMix64; 3. Fisher–Yates from the end; 4. order_sequence in answer order: rotate left 1.

const n = (text: string) => BigInt(text);
// `BigInt("…")`, not `1n` literals: the web app may compile this file for a target below ES2020.
const MASK = (n("1") << n("64")) - n("1");

/** FNV-1a 64 of the UTF-8 bytes of `text`. */
export function fnv1a64(text: string): bigint {
  let hash = n("0xcbf29ce484222325");
  const feed = (byte: number) => {
    hash = ((hash ^ BigInt(byte)) * n("0x100000001b3")) & MASK;
  };
  for (const char of text) {
    const c = char.codePointAt(0)!;
    if (c < 0x80) feed(c);
    else if (c < 0x800) [0xc0 | (c >> 6), 0x80 | (c & 63)].forEach(feed);
    else if (c < 0x10000) [0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)].forEach(feed);
    else [0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)].forEach(feed);
  }
  return hash;
}

export function splitMix64(state: bigint): () => bigint {
  let s = state & MASK;
  return () => {
    s = (s + n("0x9e3779b97f4a7c15")) & MASK;
    let z = s;
    z = ((z ^ (z >> n("30"))) * n("0xbf58476d1ce4e5b9")) & MASK;
    z = ((z ^ (z >> n("27"))) * n("0x94d049bb133111eb")) & MASK;
    return z ^ (z >> n("31"));
  };
}

export function isUUID(text: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(text);
}

export function seedOf(attemptId: string, key: string): bigint {
  if (!isUUID(attemptId)) throw new TypeError(`attempt id is not a UUID: ${attemptId}`);
  const hex = attemptId.replaceAll("-", "");
  return BigInt(`0x${hex.slice(0, 16)}`) ^ BigInt(`0x${hex.slice(16)}`) ^ fnv1a64(key);
}

/** `permutation[shown] = content index`. */
export function permutation(count: number, attemptId: string, key: string): number[] {
  const order = Array.from({ length: Math.max(count, 0) }, (_, i) => i);
  if (order.length < 2) return order;
  const next = splitMix64(seedOf(attemptId, key));
  for (let i = order.length - 1; i >= 1; i--) {
    const j = Number(next() % BigInt(i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return order;
}

export function shuffled<T>(items: readonly T[], attemptId: string, key: string): T[] {
  return permutation(items.length, attemptId, key).map((i) => items[i]!);
}

/** Shuffled, and never in `answer` order (cards of an `order_sequence` or a board's bank). */
export function shuffledAvoiding<T extends { key: string }>(items: readonly T[], answer: readonly string[], attemptId: string, key: string): T[] {
  const cards = shuffled(items, attemptId, key);
  if (cards.length > 1 && cards.length === answer.length && cards.every((c, i) => c.key === answer[i])) cards.push(cards.shift()!);
  return cards;
}

/** Key of the Chơi shelf and board bank (`ShelfOrder.key`). */
export const SHELF_KEY = "play";
