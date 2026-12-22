// Mascot, avatars, topic art, materials: copied from the app's asset catalog by sync-art.mjs.
import files from './art-files.json' with { type: 'json' };

export type ArtName = keyof typeof files;

export const artSrc = (name: ArtName) => `/art/${name}.${files[name]}`;

/** `alt` empty (default): decorative. */
export function Art({ name, size, alt = '', className }: { name: ArtName; size: number; alt?: string; className?: string }) {
  return <img src={artSrc(name)} width={size} height={size} alt={alt} draggable={false} className={className} style={{ objectFit: 'contain' }} />;
}
