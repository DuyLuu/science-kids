'use client';

import { useId } from 'react';
import { ICONS, type IconName, type IconShape } from './icons.ts';

/** Decorative: the button or text around it carries the label. */
export function PaperIcon({ name, size = 22, color = 'currentColor' }: { name: IconName; size?: number; color?: string }) {
  const shape: IconShape = ICONS[name];
  const box = shape.box ?? 24;
  const mask = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${box} ${box}`}
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, transform: shape.mirror ? 'scaleX(-1)' : undefined }}
    >
      {shape.cut && (
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width={box} height={box}>
          <rect width={box} height={box} fill="white" />
          {shape.cut.map((c) => (
            <path key={c.d} d={c.d} fill={c.width ? 'none' : 'black'} stroke={c.width ? 'black' : 'none'} strokeWidth={c.width} strokeLinecap="round" />
          ))}
        </mask>
      )}
      <g mask={shape.cut ? `url(#${mask})` : undefined} fill={color}>
        {shape.fill?.map((d) => <path key={d} d={d} />)}
      </g>
      {shape.over && <path d={shape.over.d} fill={color} fillRule={shape.over.evenOdd ? 'evenodd' : 'nonzero'} />}
      {shape.stroke && (
        <path d={shape.stroke.d} fill="none" stroke={color} strokeWidth={shape.stroke.width} strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}
