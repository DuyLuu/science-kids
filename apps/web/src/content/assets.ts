// From a sha in a lesson or topic to the files of the content server.
import { contentUrl } from './client.ts';
import type { AssetTable, ContentIndex } from './types.ts';

export interface PictureAsset { url: string; w: number; h: number }
/** The same clip in the forms the server has: `ogg`/`caf` for lessons, `m4a` for the app's lines. */
export interface ClipSource { ms: number; ogg?: string; caf?: string; m4a?: string }

export interface Assets {
  image(sha: string | null | undefined): PictureAsset | undefined;
  clip(sha: string | null | undefined): ClipSource | undefined;
  /** Every clip of the table, for `speech.addSources`. */
  clips(): Record<string, ClipSource>;
}

export function assetsOf(table: AssetTable, voice: ContentIndex['ui_voice'] = {}): Assets {
  const clips: Record<string, ClipSource> = {};
  for (const [sha, asset] of Object.entries(table)) {
    if (asset.kind === 'audio') clips[sha] = { ms: asset.ms, ogg: contentUrl(asset.ogg), caf: contentUrl(asset.caf) };
  }
  for (const line of Object.values(voice).flatMap((langs) => Object.values(langs))) {
    clips[line.sha] = { ms: line.ms, m4a: contentUrl(line.path) };
  }
  return {
    image: (sha) => {
      const asset = sha ? table[sha] : undefined;
      return asset?.kind === 'image' ? { url: contentUrl(asset.path), w: asset.w, h: asset.h } : undefined;
    },
    clip: (sha) => (sha ? clips[sha] : undefined),
    clips: () => clips,
  };
}
