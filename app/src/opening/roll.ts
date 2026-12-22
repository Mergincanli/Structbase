// The opening: a rolled paper map lies on a wooden floor, rolls open and becomes the front page.
// This file holds the movement and the bending of the paper: numbers only, no drawing.
//
// The sheet of paper is a little larger than the window. When it lies flat and the camera hangs straight above it, its
// middle covers the window exactly as the real page does. One unit in the scene is one pixel of the window.

export const ROLL = { outer: 0.062, inner: 0.021, tail: 0.2 }; // parts of the sheet's height: the roll's outside, its core, and what flops down last
export const LIP = 1.58; // at the start the sheet's loose edge lies this far up the front of the roll (radians from the table)
const REST_AT = (-LIP * ROLL.outer) / (1 - ROLL.tail); // so that is where the unrolling starts
export const SUN = [-0.5, 0.14, 1] as const; // towards the light: from the left, a touch behind the map
export const REST = 3; // the sheet lies this far above the table, so that the two never fight over a pixel

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// ------------------------------------------------------------------ the movement

/** Everything that moves: how far the sheet is unrolled, its curl and wobble, the light, and the camera. */
export interface Moment {
  s: number; curl: number; skew: number; lift: number; wave: number; mood: number; worn: number;
  camera: { y: number; far: number; tilt: number; turn: number };
}

const inOut = (n: number) => (t: number) => (t < 0.5 ? (2 * t) ** n / 2 : 1 - (2 - 2 * t) ** n / 2);
const [soft, even, firm] = [inOut(2), inOut(3), inOut(4)];
const sine = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;
const bounce = (t: number) => {
  const n = 7.5625, d = 2.75;
  return t < 1 / d ? n * t * t : t < 2 / d ? n * (t - 1.5 / d) ** 2 + 0.75 : t < 2.5 / d ? n * (t - 2.25 / d) ** 2 + 0.9375 : n * (t - 2.625 / d) ** 2 + 0.984375;
};
type Step = [at: number, lasts: number, to: number, ease: (t: number) => number];
const track = (t: number, from: number, ...steps: Step[]) => steps.reduce((v, [at, lasts, to, ease]) => (t <= at ? v : mix(v, to, ease(clamp((t - at) / lasts)))), from);

export const HANDOVER = 3.2; // seconds: from here on the real page shows

/** The sheet's height for a window of height 1, in the still picture that shows while the page loads. Other windows have a slightly wider
 *  or narrower margin; the camera makes up for it at the start, so that the moving picture begins exactly where the still is. */
export const still = (narrow: boolean) => (narrow ? 1.066 : 1.11);

/** The opening after `seconds`. It rolls open towards you and flops flat, while the camera rises until the map is the page. */
export function moment(seconds: number, H: number, SH: number, narrow: boolean): Moment {
  const t = seconds - 0.35; // a breath before it starts
  const camera = (from: number, wide: number, last: number) => track(t, from, [0.05, 1.55, wide, soft], [1.7, 1.15, last, firm]);
  const fade = (from: number) => track(t, from, [1.85, 0.95, 0, soft]);
  return {
    s: track(t, REST_AT, [0, 1.45, 1, (v) => v ** 3]),
    curl: track(t, 1, [1.4, 0.9, 0, bounce]),
    skew: track(t, 0, [0, 0.65, 0.026, sine], [0.65, 0.6, -0.011, sine], [1.25, 0.3, 0, even]),
    lift: track(t, 0, [0, 0.55, 0.032, even], [1.4, 0.7, 0, bounce]),
    wave: track(t, 0, [0, 0.55, 0.012, even], [1.3, 0.6, 0, even]),
    mood: fade(0.55), worn: fade(1),
    camera: { y: SH * camera(0.476 + LIP * ROLL.outer, 0.02, 0), far: camera(((narrow ? 0.8 : 0.88) * SH) / H / still(narrow), 1.32, 1), tilt: camera(58.8, 40, 0), turn: camera(narrow ? -9 : -11, -4, 0) },
  };
}

// ------------------------------------------------------------------ bending the paper

export const STEPS = 480; // points along the sheet
interface Profile { y: Float32Array; z: Float32Array; turn: Float32Array }
/** The sheet seen from its side, at one place across its width: flat up to where the roll touches the table, then a true spiral. */
function side(out: Profile, SH: number, st: Moment, s: number) {
  const step = SH / STEPS, r1 = SH * ROLL.inner, r0 = SH * ROLL.outer, wind = (r0 * r0 - r1 * r1) / SH;
  let y = SH / 2, z = 0, turn = 0, low = 0;
  if (s < 0) { // the loose edge has not reached the table yet
    turn = -s * st.curl / r0; y -= s + Math.sin(turn) * r0 / st.curl; z = (1 - Math.cos(turn)) * r0 / st.curl; low = z;
    out.y[0] = y; out.z[0] = z; out.turn[0] = turn;
  }
  for (let j = s < 0 ? 1 : 0; j <= STEPS; j++) {
    const l = j * step;
    if (l <= s) {
      const near = Math.min(4, (s - l) / (r0 * 1.7)), edge = clamp(1 - l / (SH * 0.16));
      y = SH / 2 - l; z = st.lift * edge * edge * SH + st.wave * SH * (1 - near / 4) * Math.sin(near * 0.785) ** 2;
    } else {
      const d = s < 0 ? step : Math.min(step, l - s), bend = d * st.curl / Math.sqrt(r1 * r1 + (SH - l) * wind);
      if (s >= 0 && l - s <= step) { y = SH / 2 - s; z = 0; }
      turn += bend / 2; y -= Math.cos(turn) * d; z = Math.max(0, z + Math.sin(turn) * d); turn += bend / 2;
    }
    out.y[j] = y; out.z[j] = z; out.turn[j] = turn;
    if (z < low) low = z;
  }
  if (low > 0) for (let j = 0; j <= STEPS; j++) out.z[j] -= low; // until then the next layer carries the roll
}
const profile = (): Profile => ({ y: new Float32Array(STEPS + 1), z: new Float32Array(STEPS + 1), turn: new Float32Array(STEPS + 1) });
const middleOf = profile(), slice = profile(), sunny = new Float32Array(STEPS + 1), raw = new Float32Array(STEPS + 1);

/** Whether the sun reaches each point along the sheet, or another part of the roll is in its way. */
function sunlight(p: Profile, SH: number, s: number) {
  const [, sy, sz] = SUN, first = Math.max(0, Math.floor((s / SH) * STEPS) - 2), n = Math.hypot(sy, sz), gap = 2.5;
  for (let i = 0; i <= STEPS; i += 3) {
    let open = 1;
    if (i >= first - 60) {
      let was = 0;
      for (let j = first; j <= STEPS; j += 3) {
        const dy = p.y[j] - p.y[i], dz = p.z[j] - p.z[i], across = (dy * sz - dz * sy) / n, along = (dy * sy + dz * sz) / n;
        if (j > first && along > gap && across * was < 0 && Math.abs(across - was) < 40) { open = 0; break; }
        was = along > gap ? across : 0;
      }
    }
    raw[i] = open;
  }
  for (let i = 0; i <= STEPS; i++) { const a = i - i % 3, b = Math.min(STEPS - STEPS % 3, a + 3); raw[i] = mix(raw[a], raw[b], (i % 3) / 3); }
  const wide = 9; let sum = 0, count = 0; // a soft edge instead of a hard one
  for (let i = -wide; i <= STEPS; i++) {
    if (i + wide <= STEPS) { sum += raw[i + wide]; count++; }
    if (i - wide - 1 >= 0) { sum -= raw[i - wide - 1]; count--; }
    if (i >= 0) sunny[i] = sum / count;
  }
}

export const SLICES = 10; // places across its width
export const shape = new Float32Array((SLICES + 1) * 2 * (STEPS + 1) * 4);
/** Fills `shape` for this moment: position and sunlight, then slope and how enclosed each point is. */
export function bend({ SW, SH }: { SW: number; SH: number }, st: Moment) {
  const flat = SH * (1 - ROLL.tail) * st.s, row = (SLICES + 1) * 2;
  side(middleOf, SH, st, flat); sunlight(middleOf, SH, flat);
  const end = middleOf.turn[STEPS], lip = 6.283 + Math.max(0, middleOf.turn[0]); // one turn further in, the outer layer covers the next
  for (let q = 0; q <= SLICES; q++) {
    const u = q / SLICES - 0.5, x = u * SW, s = Math.min(SH, flat + st.skew * u * SH);
    side(slice, SH, st, s);
    for (let j = 0; j <= STEPS; j++) {
      const i = (j * row + q) * 4, k = i + (SLICES + 1) * 4, a = Math.max(0, j - 1), b = Math.min(STEPS, j + 1);
      const dy = slice.y[b] - slice.y[a], dz = slice.z[b] - slice.z[a], n = Math.hypot(dy, dz) || 1, turn = slice.turn[j];
      const ny = dz / n, nz = -dy / n; // the printed side's slope
      const inside = clamp(turn / 1.4) * clamp(end / 4), under = clamp((turn - lip + 0.34) / 0.34), layer = under * under;
      shape[i] = x; shape[i + 1] = slice.y[j]; shape[i + 2] = REST + slice.z[j]; shape[i + 3] = sunny[j];
      shape[k] = ny; shape[k + 1] = nz; shape[k + 2] = 1 - 0.82 * inside; shape[k + 3] = 1 - 0.88 * layer;
    }
  }
}

/**
 * Fills `shade`: the shadow the roll throws on everything that lies flat, for each distance down the table. The sheet has the same shape
 * all along its width, so one row of numbers is exact: how much of the sun and how much of the open sky each spot loses.
 */
export const SPOTS = 512;
export const shade = new Float32Array(SPOTS * 4);
export function shadows(SH: number, st: Moment): [number, number] {
  const reach: [number, number] = [-1.25 * SH, 1.05 * SH], sun = Math.atan2(SUN[2], SUN[1]), soft = 0.42, s = SH * (1 - ROLL.tail) * st.s;
  const { y, z } = middleOf, from = Math.max(0, Math.floor(s / SH * STEPS)), smooth = (v: number) => { const t = clamp(v / 2 + 0.5); return t * t * (3 - 2 * t); };
  for (let i = 0; i < SPOTS; i++) {
    const at = mix(reach[0], reach[1], (i + 0.5) / SPOTS);
    let ahead = -Infinity, behind = Infinity, top = 0; // the widest leans to either side: cheaper than an angle for each point
    for (let j = from; j <= STEPS; j += 2) {
      if (z[j] < 1) continue;
      const lean = (y[j] - at) / z[j];
      if (lean > ahead) ahead = lean;
      if (lean < behind) behind = lean;
      if (z[j] > top) top = z[j];
    }
    const hidden = ahead > behind, low = hidden ? Math.atan2(1, ahead) : 0, high = hidden ? Math.atan2(1, behind) : 0;
    shade[i * 4] = hidden ? smooth((sun - low) / soft) * smooth((high - sun) / soft) : 0;
    shade[i * 4 + 1] = hidden ? (Math.cos(low) - Math.cos(high)) / 2 : 0;
    shade[i * 4 + 2] = top; shade[i * 4 + 3] = 0;
  }
  return reach;
}
