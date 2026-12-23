'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { useLang, useT } from '../i18n/react.tsx';
import { cx } from './cx.ts';
import s from './ui.module.css';

/** Above this ratio between the photo's shape and its box the whole photo is shown (PictureFit). */
export const MAX_CROP_RATIO = 2.2;

export interface ContentPictureProps {
  /** URL of the picture; `undefined` (the content has none yet) draws a quiet piece of paper. */
  src: string | undefined;
  /** The content's `alt`; `null` when the picture is decorative. */
  alt: { en: string; vi: string } | null;
  /** Pixel size, to keep the shape before the file arrives. */
  width?: number;
  height?: number;
  /** `square`: side × side. `fill`: the column's width × `size`. `whole`: never cropped, at most `size` high. */
  box?: 'square' | 'fill' | 'whole';
  size?: number;
  radius?: number;
  className?: string;
  /** Eager for the picture the screen is about. */
  eager?: boolean;
}

/** A photo laid on the paper: rounded, thin shadow, no stroke. Never the browser's broken-image icon. */
export function ContentPicture({
  src, alt, width, height, box = 'square', size = 160, radius, className, eager,
}: ContentPictureProps) {
  const lang = useLang();
  const t = useT();
  const [state, setState] = useState<{ src?: string; failed?: boolean; contain?: boolean }>({});
  const current = state.src === src ? state : {};
  const label = alt?.[lang] ?? '';
  // Lost with the connection: asked for again when it is back.
  useEffect(() => {
    if (!current.failed) return;
    const again = () => setState({});
    window.addEventListener('online', again);
    return () => window.removeEventListener('online', again);
  }, [current.failed]);

  const style: CSSProperties = {
    borderRadius: radius,
    ...(box === 'square' && { width: size, maxWidth: '100%', aspectRatio: '1' }),
    ...(box === 'fill' && { width: '100%', height: size }),
    ...(box === 'whole' && {
      aspectRatio: width && height ? `${width} / ${height}` : '1',
      width: width && height ? Math.round((size * width) / height) : size,
      maxWidth: '100%',
    }),
  };

  const hills = (
    <svg {...(src ? { width: 40, height: 24 } : { style: { width: 'min(40%, 200px)' } })} viewBox="0 0 40 24" aria-hidden="true">
      <path d="M0 24C6 10 10 6 15 6s7 5 10 9c2-3 4-5 7-5s5 4 8 14z" fill="var(--sk-color-palette-giay-lom-deep)" />
    </svg>
  );
  // Not a loading error, so it does not say one (iOS draws `PlaceholderArt`).
  if (!src) {
    return <span className={cx(s.picture, s.pictureMissing, className)} style={style} data-picture="none" aria-hidden="true">{hills}</span>;
  }
  if (current.failed) {
    const missing = t('web.image.missing');
    return (
      <span
        className={cx(s.picture, s.pictureMissing, className)}
        style={style}
        data-picture="failed"
        role="img"
        aria-label={label ? `${missing}: ${label}` : missing}
      >
        {hills}
        <span className="sk-type-caption-s">{missing}</span>
        {label && <span className="sk-type-caption-s">{label}</span>}
      </span>
    );
  }
  return (
    <span className={cx(s.picture, className)} style={style}>
      {/* A plain img: the export is static and the files come from the content server. */}
      <img
        src={src}
        alt={label}
        width={width}
        height={height}
        draggable={false}
        loading={eager ? 'eager' : 'lazy'}
        className={current.contain ? s.pictureContain : undefined}
        ref={(img) => {
          // A file that failed before React attached sends no event; `decode` tells. (An SVG
          // without its own size also has naturalWidth 0, so that alone says nothing.)
          if (img?.complete && img.naturalWidth === 0) img.decode().catch(() => setState({ src, failed: true }));
        }}
        onError={() => setState({ src, failed: true })}
        onLoad={(event) => {
          if (box === 'whole') return;
          const img = event.currentTarget;
          if (!img.clientWidth || !img.clientHeight) return;
          const ratio = img.naturalWidth / img.naturalHeight / (img.clientWidth / img.clientHeight);
          if (Math.max(ratio, 1 / ratio) > MAX_CROP_RATIO) setState({ src, contain: true });
        }}
      />
    </span>
  );
}
