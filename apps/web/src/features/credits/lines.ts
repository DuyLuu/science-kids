// The lines of one picture's credit (`ImageCreditLines`): what is shown and what is left out.
import type { ImageCredit } from '../../content/types.ts';

export interface CreditLines {
  title?: string;
  author?: string;
  license?: string;
  source?: string;
  /** String keys of what was done to the picture. */
  changes: string[];
  page?: string;
  licensePage?: string;
  parts: CreditLines[];
}

const KNOWN = ['composed', 'cropped', 'drawn', 'edited', 'resized'];
const text = (value: unknown) => (typeof value === 'string' && value.trim() ? value.trim() : undefined);

const list = (value: unknown) => (Array.isArray(value) ? value : []);
/** Made from several source pictures: `source` is `composed`, or the credit lists its parts. */
const isComposed = (credit: ImageCredit) =>
  text(credit.source)?.toLowerCase() === 'composed' || list(credit.parts).length > 0;

/** `changes` and `composed` are those of all the files of one card (`ImageCreditItem`). */
export function creditLines(
  credit: ImageCredit,
  changes: string[] = list(credit.changes) as string[],
  composed: boolean = isComposed(credit),
): CreditLines {
  const source = text(credit.source);
  const license = text(credit.license);
  // Our own drawings name no licence; "composed" is a change, not a place.
  const ours = license === 'Science Kids' && source === 'Science Kids';
  return {
    title: text(credit.title),
    author: text(credit.author),
    license: ours ? undefined : license,
    source: source === 'composed' ? undefined : source,
    // "Composed from several images" comes first.
    changes: [...new Set([...(composed ? ['composed'] : []), ...changes].map((c) => `credits.change.${KNOWN.includes(c) ? c : 'edited'}`))],
    page: text(credit.source_url),
    licensePage: text(credit.license_url),
    parts: (list(credit.parts) as ImageCredit[]).map((part) => creditLines(part, [], false)),
  };
}

export interface CreditCard {
  /** `sha` of the first file of the picture. */
  id: string;
  lines: CreditLines;
  /** `sha` of every file of the content that is this picture. */
  files: string[];
}

/**
 * One card per source picture (`ImageCreditItem.group`): files with the same `source_url`; without
 * one, those whose credit is the same but for `changes`. In the order of each picture's first file.
 */
export function creditCards(entries: readonly { sha: string; credit: ImageCredit }[]): CreditCard[] {
  const groups = new Map<string, { sha: string; credit: ImageCredit }[]>();
  for (const entry of entries) {
    const c = entry.credit;
    const key = text(c.source_url)
      ?? JSON.stringify([c.title, c.author, c.license, c.license_url, c.source, c.parts]);
    const group = groups.get(key);
    if (group) group.push(entry);
    else groups.set(key, [entry]);
  }
  return [...groups.values()].map((files) => ({
    id: files[0]!.sha,
    lines: creditLines(
      files[0]!.credit,
      files.flatMap((f) => list(f.credit.changes) as string[]),
      files.some((f) => isComposed(f.credit)),
    ),
    files: files.map((f) => f.sha),
  }));
}
