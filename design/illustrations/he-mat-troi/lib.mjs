// SK-065 · Discoverer #7 Hệ Mặt Trời: helpers for the paper-cut diagrams (style E).
// Base: SK-063 draw/lib.mjs (paper filters, shapes). Colours: packages/design-tokens/tokens.json
// and design/icons/topics/new-solar-system.svg; space colours are new (see PAL below).

/** Design tokens (color.palette) used here. */
export const T = {
  diep: "#F0E6CF",
  giay: "#FBF6EA",
  giay_lom: "#E2D4B4",
  giay_lom_deep: "#C9B993",
  than_tre: "#1E1B18",
  do_son: "#A93A27",
  vang_hoe: "#E2A52A",
  vang_hoe_deep: "#B97F16",
  vang_hoe_light: "#F0C873",
  gi_dong: "#3B6E6A",
  la_tre: "#3F7A33",
  cham: "#2E4A6E",
  cham_deep: "#24395A",
  muc_bong: "#5B3B17",
};

/** #7 palette: every colour is a token or a mix of tokens (comment says which). */
export const PAL = {
  // space: chàm sẫm, cham_deep pushed toward than_tre
  space: "#1A2437",
  starHi: "#F6EBC4", // as Explorer #10 night sky stars
  starLo: "#C9B993", // giay_lom_deep
  // Sun: as the topic icon (vang_hoe arc and rays), two lighter layers inside
  sunRay: T.vang_hoe,
  sunRayDeep: T.vang_hoe_deep,
  sun: T.vang_hoe,
  sunMid: T.vang_hoe_light,
  sunCore: "#F7DD94", // vang_hoe_light toward giay
  // Earth: sea, land, cloud
  seaDeep: "#2F5F80",
  sea: "#467FA3", // SK-063 lib C.sea, lighter so the lit half reads bright
  land: "#6E9A45", // SK-063 lib C.grass
  landDeep: "#4F7F3A", // between land and la_tre
  cloud: T.giay,
  // lit and dark halves
  night: "#16223A", // nửa tối: chàm sẫm (cham_deep toward than_tre), laid over the body as translucent paper
  nightOpacity: 0.74,
  // Moon: cool paper grey; lit half giấy sáng, dark half chàm
  moonLit: "#EFE8D6", // giay toward giay_lom
  moonCrater: "#D9CDB1", // giay_lom, a little darker
  moonDark: "#2E4A6E", // cham
  // orbit strip: pale paper on space
  orbit: T.giay_lom,
  orbitOpacity: 0.32,
  // "chỗ em đứng" marker
  marker: T.vang_hoe,
  markerRoof: T.vang_hoe_deep,
};

export const r2 = (v) => Math.round(v * 100) / 100;

export function hex2rgb(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function rgb2hex([r, g, b]) {
  return "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("").toUpperCase();
}
export function mix(a, b, t) {
  const A = hex2rgb(a), B = hex2rgb(b);
  return rgb2hex(A.map((v, i) => v + (B[i] - v) * t));
}

/** Paper filters. On the dark space background the shadow is ink-dark (token shadow.on_dark idea). */
export function defs(seed = 3, extra = "") {
  const disp = `<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="${seed}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>`;
  return `<defs>
<filter id="paperE" x="-10%" y="-10%" width="120%" height="135%">${disp}<feDropShadow in="d" dx="0" dy="5" stdDeviation="4" flood-color="#06080D" flood-opacity="0.55"/></filter>
<filter id="paperLift" x="-10%" y="-10%" width="120%" height="140%">${disp}<feDropShadow in="d" dx="0" dy="9" stdDeviation="8" flood-color="#06080D" flood-opacity="0.6"/></filter>
<filter id="paperFlat" x="-10%" y="-10%" width="120%" height="135%">${disp}<feDropShadow in="d" dx="0" dy="3" stdDeviation="2.5" flood-color="#06080D" flood-opacity="0.4"/></filter>
<filter id="paperCut" x="-10%" y="-10%" width="120%" height="120%">${disp}</filter>
${extra}</defs>`;
}

export const svgOpen = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`;
export const g = (inner, filter = "paperE", attrs = "") => `<g${filter ? ` filter="url(#${filter})"` : ""}${attrs}>${inner}</g>`;
export const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}"${extra}/>`;
export const circle = (cx, cy, r, fill, extra = "") => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${fill}"${extra}/>`;

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Point at screen angle deg (0 = 3 o'clock, 90 = 6 o'clock, y down). */
export function at(cx, cy, r, deg) {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

/** Half disc on the side facing screen angle `deg` (the side toward the light when deg points at the Sun). */
export function halfDisc(cx, cy, r, deg) {
  const [x0, y0] = at(cx, cy, r, deg - 90);
  const [x1, y1] = at(cx, cy, r, deg + 90);
  return `M${r2(x0)} ${r2(y0)} A${r2(r)} ${r2(r)} 0 0 1 ${r2(x1)} ${r2(y1)} Z`;
}

/** Ring (annulus) as one filled path, no stroke. */
export function ring(cx, cy, r0, r1) {
  const c = (r) => `M${r2(cx - r)} ${r2(cy)} A${r2(r)} ${r2(r)} 0 1 0 ${r2(cx + r)} ${r2(cy)} A${r2(r)} ${r2(r)} 0 1 0 ${r2(cx - r)} ${r2(cy)} Z`;
  return c(r1) + " " + c(r0);
}

/** Smooth closed blob through points (Catmull-Rom). */
export function blob(pts) {
  const n = pts.length;
  let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${r2(c1[0])} ${r2(c1[1])} ${r2(c2[0])} ${r2(c2[1])} ${r2(p2[0])} ${r2(p2[1])}`;
  }
  return d + " Z";
}

export const poly = (pts) => "M" + pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join(" L") + " Z";

export function doc(w, h, body, { seed = 3, bg = PAL.space, extraDefs = "" } = {}) {
  return `${svgOpen(w, h)}${defs(seed, extraDefs)}<rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
}
