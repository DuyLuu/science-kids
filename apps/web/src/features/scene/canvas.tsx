'use client';

// SK-211: a motion scene drawn at `t` in SVG, as iOS `MotionSceneCanvas.swift`: layers bottom
// first, pictures of the pack and the three primitives. No stroke on any shape (style E).
import type { MotionScene } from '@science-kids/content-schema';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { Assets } from '../../content/assets.ts';
import type { Lang } from '../../i18n/index.ts';
import {
  DEFAULT_DOTS, DEFAULT_DOT_SIZE, DEFAULT_THICKNESS, HALO_OPACITY, HALO_RADIUS_FACTOR, PAPER_ALPHA,
  SHEET_RADIUS, glowDotPoints, layerState, litDisc, litDotCount, ringPoint, sheetLayer, waveRing,
  type LayerState, type Point, type SceneLayer,
} from './engine.ts';
import s from './scene.module.css';

const colors = new Set([
  'giay', 'diep', 'diep_tham', 'giay_lom', 'than_tre', 'chu_phu', 'do_son', 'vang_hoe', 'vang_hoe_light',
  'gi_dong', 'la_tre', 'cham', 'cham_deep', 'nau_dat', 'muc_bong',
]);
/** A colour key of the content as its token; an unknown one draws giấy lõm. */
const paint = (key: string) => `var(--sk-color-palette-${(colors.has(key) ? key : 'giay_lom').replace(/_/g, '-')})`;
/** The contract's colours for a layer that names none (`SceneLayer.colorKey`, `darkColorKey`). */
const light = (layer: SceneLayer) => paint(layer.color ?? (layer.shape === 'glow_dots' ? 'vang_hoe' : 'giay'));
const dark = (layer: SceneLayer) => paint(layer.dark_color ?? 'cham_deep');

/** Free space between a name and the frame, at its sides and over and under it: the paper starts 6 in. */
const LABEL_INSET = { x: 12, y: 8 };

const round = (v: number) => Math.round(v * 1000) / 1000;
const path = (points: Point[]) => `M${points.map((p) => `${round(p.x)} ${round(p.y)}`).join('L')}Z`;

/** The pictures that arrived. A missing one is left out: the layers are pieces of one picture. */
function useLoaded(urls: readonly string[]) {
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());
  const key = urls.join(' ');
  useEffect(() => {
    let live = true;
    for (const url of new Set(key.split(' ').filter(Boolean))) {
      const image = new Image();
      image.onload = () => live && setLoaded((now) => (now.has(url) ? now : new Set(now).add(url)));
      image.src = url;
    }
    return () => void (live = false);
  }, [key]);
  return loaded;
}

export interface SceneCanvasProps {
  scene: MotionScene;
  t: number;
  assets: Assets;
  /** Of the labels: the first, and in "Cả hai" the second under it. */
  languages: readonly Lang[];
  /** Name of the picture for a screen reader, with the cue's `alt`. */
  name: string;
}

export function SceneCanvas({ scene, t, assets, languages, name }: SceneCanvasProps) {
  const id = useId().replace(/[^A-Za-z0-9_-]/g, '');
  const { width, height } = scene.frame;
  const url = (layer: SceneLayer) => (layer.kind === 'image' ? assets.image(layer.image?.asset)?.url : undefined);
  const urls = scene.layers.flatMap((layer) => url(layer) ?? []);
  const loaded = useLoaded(urls);
  const sheet = sheetLayer(scene);
  const sheetUrl = sheet && url(sheet);
  const masked = !!sheet && !!sheetUrl && loaded.has(sheetUrl);
  const ready = urls.every((u) => loaded.has(u));

  return (
    <svg
      className={s.canvas} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={name}
      data-testid="scene-canvas" data-ready={ready || undefined}
    >
      <defs>
        <clipPath id={`${id}-frame`}><rect width={width} height={height} rx={SHEET_RADIUS} /></clipPath>
        {masked && (
          <>
            {/* Ten steps of alpha; only the last, from 0.9, is paper (its shadow is not). */}
            <filter id={`${id}-paper`} x="0" y="0" width="100%" height="100%">
              <feComponentTransfer>
                <feFuncA type="discrete" tableValues={`${'0 '.repeat(Math.round(PAPER_ALPHA * 10))}1`} />
              </feComponentTransfer>
            </filter>
            <mask id={`${id}-sheet`} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height} style={{ maskType: 'alpha' }}>
              <image
                href={sheetUrl} x={sheet.x - (sheet.w ?? 0) / 2} y={sheet.y - (sheet.h ?? 0) / 2} width={sheet.w} height={sheet.h}
                preserveAspectRatio="none" filter={`url(#${id}-paper)`}
              />
            </mask>
          </>
        )}
      </defs>
      <g clipPath={`url(#${id}-frame)`}>
        {scene.layers.map((layer) => {
          const state = layerState(scene, layer, t);
          if (!(state.opacity > 0)) return null;
          const drawn = <Layer key={layer.key} layer={layer} state={state} frame={scene.frame} url={url(layer)} loaded={loaded} languages={languages} />;
          return layer.shape === 'wave_ring' && masked
            ? <g key={layer.key} mask={`url(#${id}-sheet)`}>{drawn}</g>
            : drawn;
        })}
      </g>
    </svg>
  );
}

/**
 * A name printed in the scene. Its letters are larger in a small picture (`--label`), so a name near
 * the edge would run off the paper there: it is moved in, as far as needed.
 */
function Label({
  layer, state, frame, languages,
}: { layer: SceneLayer; state: LayerState; frame: MotionScene['frame']; languages: readonly Lang[] }) {
  const ref = useRef<SVGGElement>(null);
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const printed = languages.join();
  useLayoutEffect(() => {
    const fit = () => {
      const box = ref.current?.getBBox();
      if (!box?.width) return;
      const into = (from: number, length: number, inset: number, whole: number) =>
        Math.round(Math.max(inset - from, 0) || Math.min(whole - inset - from - length, 0));
      const x = into(state.x + box.x * state.scale, box.width * state.scale, LABEL_INSET.x, frame.width);
      const y = into(state.y + box.y * state.scale, box.height * state.scale, LABEL_INSET.y, frame.height);
      setShift((now) => (now.x === x && now.y === y ? now : { x, y }));
    };
    fit();
    void document.fonts.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [layer, state.x, state.y, state.scale, frame, printed]);
  return (
    <g transform={shift.x || shift.y ? `translate(${shift.x} ${shift.y})` : undefined}>
      <g
        ref={ref} transform={state.scale === 1 ? undefined : `scale(${state.scale})`}
        className={layer.tone === 'dark' ? s.labelDark : s.labelLight} textAnchor={layer.anchor === 'center' ? 'middle' : 'start'}
      >
        {languages.map((lang, i) => (
          <text key={lang} lang={lang} y={i ? '1.1em' : 0} className={i ? s.labelSecond : s.labelFirst}>{layer.label![lang]}</text>
        ))}
      </g>
    </g>
  );
}

function Layer({
  layer, state, frame, url, loaded, languages,
}: {
  layer: SceneLayer;
  state: LayerState;
  frame: MotionScene['frame'];
  url: string | undefined;
  loaded: ReadonlySet<string>;
  languages: readonly Lang[];
}) {
  const w = state.w * state.scale;
  const h = state.h * state.scale;
  const group = {
    transform: `translate(${round(state.x)} ${round(state.y)})${state.rotation ? ` rotate(${round(state.rotation)})` : ''}`,
    opacity: round(state.opacity),
    'data-layer': layer.key,
  };

  if (layer.kind === 'label') return layer.label ? <g {...group}><Label layer={layer} state={state} frame={frame} languages={languages} /></g> : null;
  if (layer.kind === 'image') {
    if (!url || !loaded.has(url)) return null;
    return (
      <g {...group}>
        <image href={url} x={-w / 2} y={-h / 2} width={w} height={h} preserveAspectRatio="none" />
      </g>
    );
  }
  if (layer.shape === 'lit_disc') {
    const r = Math.min(w, h) / 2;
    if (!(r > 0)) return null;
    const outline = litDisc(state.angle).outline(r);
    return (
      <g {...group}>
        <circle className={s.disc} r={r} fill={dark(layer)} />
        {outline.length > 2 && <path data-part="lit" d={path(outline)} fill={light(layer)} />}
      </g>
    );
  }
  if (layer.shape === 'wave_ring') {
    const ring = waveRing(state.radius, layer.thickness ?? DEFAULT_THICKNESS, state.angle, state.opacity);
    if (!ring) return null;
    const arc = (r: number) =>
      Array.from({ length: 13 }, (_, i) => ringPoint(0, 0, r, state.angle - 16 + (32 * i) / 12));
    return (
      <g {...group}>
        {ring.bands.map((band) => (
          <path key={band.outer} d={path([...arc(band.outer), ...arc(band.inner).reverse()])} fill={light(layer)} />
        ))}
      </g>
    );
  }
  if (layer.shape === 'glow_dots') {
    const dots = layer.dots ?? DEFAULT_DOTS;
    const lit = litDotCount(dots, state.fill);
    if (!lit) return null;
    const size = layer.dot_size ?? DEFAULT_DOT_SIZE;
    return (
      <g {...group}>
        {glowDotPoints(0, 0, state.w, state.h, dots).slice(0, lit).map((p, i) => (
          <g key={i} data-part="dot">
            <circle cx={round(p.x)} cy={round(p.y)} r={size * HALO_RADIUS_FACTOR} fill={light(layer)} opacity={HALO_OPACITY} />
            <circle cx={round(p.x)} cy={round(p.y)} r={size / 2} fill="var(--sk-color-palette-vang-hoe-light)" />
          </g>
        ))}
      </g>
    );
  }
  // A shape this build does not know: the layer is left out.
  return null;
}
