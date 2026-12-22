// What is painted on a wall: storeys, windows, doors, shopfronts, timber framing, stone and brick.
import { paint, shade, light, lit, mix } from './pen.mjs';

/** A wall seen straight on, from its left foot `a` to its right foot `b`: u runs right, v runs up, out comes forward. */
export function wall(a, b, z, face, rand) {
  const W = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / W, uy = (b[1] - a[1]) / W, n = [-uy, ux, 0];
  const at = (u, v, out = 0) => [a[0] + ux * u + n[0] * out, a[1] + uy * u + n[1] * out, z + v];
  const tone = (c, by = 0) => lit(by ? (by > 0 ? light(paint(c), by) : shade(paint(c), -by)) : paint(c), n);
  return {
    W, at, n, tone, rand, face,
    /** how far a hollow of one metre seems to slip sideways, as seen by the viewer */
    slip: Math.abs(n[0] - n[1]) < 0.1 ? 0 : n[1] > n[0] ? 1 : -1,
    fill(polys, colour, ink = 0, more) { if (polys.length) face.on.push({ polys: polys.map((p) => p.map(([u, v]) => at(u, v))), fill: colour, ink, ...more }); },
    line(segs, colour, w = 0.35, more) { if (segs.length) face.on.push({ segs: segs.map(([p, q]) => [at(...p), at(...q), 0]), c: colour, w, ...more }); },
  };
}

export const rect = (u, v, w, h) => [[u, v], [u + w, v], [u + w, v + h], [u, v + h]];

/** The outline of an opening. */
export function opening(kind, u, v, w, h) {
  const r = w / 2, m = u + r, arc = (spring, rise, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (Math.PI * i) / n; return [m + r * Math.cos(a), spring + rise * Math.sin(a)]; });
  switch (kind) {
    case 'arch': case 'twin': return [[u, v], [u + w, v], ...arc(v + h - r, r, 8)];
    case 'seg': case 'grid': return [[u, v], [u + w, v], ...arc(v + h - w * 0.2, w * 0.2, 6)];
    case 'horseshoe': return [[u + w * 0.08, v], [u + w * 0.92, v], [u + w * 0.92, v + h - w * 0.75], ...Array.from({ length: 9 }, (_, i) => { const a = -0.35 + ((Math.PI + 0.7) * i) / 8; return [m + r * Math.cos(a), v + h - r + r * Math.sin(a)]; }), [u + w * 0.08, v + h - w * 0.75]];
    case 'point': return [[u, v], [u + w, v], [u + w, v + h - w * 0.95], [u + w * 0.9, v + h - w * 0.5], [u + w * 0.72, v + h - w * 0.2], [m, v + h], [u + w * 0.28, v + h - w * 0.2], [u + w * 0.1, v + h - w * 0.5], [u, v + h - w * 0.95]];
    case 'keel': return [[u, v], [u + w, v], [u + w, v + h - w * 0.8], [u + w * 0.94, v + h - w * 0.5], [u + w * 0.7, v + h - w * 0.26], [m, v + h], [u + w * 0.3, v + h - w * 0.26], [u + w * 0.06, v + h - w * 0.5], [u, v + h - w * 0.8]];
    case 'round': return Array.from({ length: 12 }, (_, i) => { const a = (Math.PI * 2 * i) / 12; return [m + r * Math.cos(a), v + h / 2 + (h / 2) * Math.sin(a)]; });
    case 'trap': return [[u, v], [u + w, v], [u + w, v + h - w * 0.5], [u + w * 0.74, v + h], [u + w * 0.26, v + h], [u, v + h - w * 0.5]];
    case 'lunette': return [[u, v], [u + w, v], ...arc(v, h, 8).slice(1, -1)];
    default: return rect(u, v, w, h);
  }
}

/** Width and height of a window as a share of its bay and storey, and the largest it gets, in metres. */
const SIZE = {
  sash: [0.46, 0.56, 1.5], cross: [0.56, 0.62, 2], tall: [0.42, 0.68, 1.4], arch: [0.5, 0.66, 1.9], seg: [0.5, 0.62, 1.9], point: [0.46, 0.72, 1.8], keel: [0.44, 0.68, 1.6], horseshoe: [0.46, 0.66, 1.6],
  twin: [0.66, 0.6, 2.2], small: [0.34, 0.34, 0.95], band: [0.86, 0.44, 9], grid: [0.68, 0.7, 3.2], round: [0.42, 0.36, 1.3], slit: [0.14, 0.44, 0.45], lunette: [0.6, 0.34, 2.4], trap: [0.6, 0.6, 1.6], pair: [0.6, 0.56, 2.1], wide: [0.72, 0.6, 3],
};

function panes(kind, u, v, w, h) {
  const m = u + w / 2, up = (k) => [[u, v + h * k], [u + w, v + h * k]], upright = (k) => [[u + w * k, v], [u + w * k, v + h]];
  switch (kind) {
    case 'band': { const n = Math.max(3, Math.round(w / 1.1)); return [up(0.62), ...Array.from({ length: n - 1 }, (_, i) => upright((i + 1) / n))]; }
    case 'grid': return [upright(0.25), upright(0.5), upright(0.75), up(0.28), up(0.55), up(0.8)];
    case 'tall': return [[[m, v], [m, v + h]], up(0.38), up(0.74)];
    case 'point': case 'keel': case 'horseshoe': return [[[m, v], [m, v + h * 0.96]], up(0.4)];
    case 'slit': case 'none': return [];
    case 'twin': case 'pair': return [up(0.55)];
    case 'wide': return [upright(0.28), upright(0.72), up(0.66)];
    case 'round': case 'lunette': return [[[m, v], [m, v + h]], ...(kind === 'round' ? [up(0.5)] : [])];
    default: return [[[m, v], [m, v + h]], up(0.6)];
  }
}

const GLASS = '#5a6b70';

/** Draws a set of windows of one kind in one go. `list` holds [u, v, w, h]. */
export function windows(wl, kind, list, o = {}) {
  if (!list.length) return;
  const { tone } = wl, frame = tone(o.frame ?? 'white'), trim = o.trim && tone(o.trim), ink = 0.36;
  const grow = (k) => ([u, v, w, h]) => opening(kind, u - k, v - (kind === 'round' ? k : 0), w + 2 * k, h + (kind === 'round' ? 2 * k : k));
  if (trim) {
    wl.fill(list.map(([u, v, w]) => rect(u - 0.34, v - 0.26, w + 0.68, 0.26)).filter(() => kind !== 'round'), trim, 0.26);
    wl.fill(list.map(grow(0.24)), trim, 0.26);
    if (o.key) wl.fill(list.map(([u, v, w, h]) => [[u + w / 2 - 0.16, v + h - 0.06], [u + w / 2 + 0.16, v + h - 0.06], [u + w / 2 + 0.25, v + h + 0.42], [u + w / 2 - 0.25, v + h + 0.42]]), wl.tone(o.key === true ? o.trim : o.key, 0.15), 0.26);
  } else if (o.head) wl.fill(list.map(([u, v, w, h]) => ['arch', 'seg', 'grid', 'point', 'twin', 'keel'].includes(kind) ? opening(kind, u - 0.26, v + h * 0.45, w + 0.52, h * 0.55 + 0.26) : rect(u - 0.18, v + h, w + 0.36, 0.34)), tone(o.head), 0.2);
  wl.fill(list.map(([u, v, w, h]) => opening(kind, u, v, w, h)), frame, ink);
  const f = 0.1, inner = [];
  for (const [u, v, w, h] of list) {
    if (kind === 'twin' || kind === 'pair') { const q = (w - f * 3.4) / 2; for (const a of [u + f, u + w - f - q]) inner.push(opening(kind === 'twin' ? 'arch' : 'sash', a, v + f, q, h - f * (kind === 'twin' ? 3 : 2))); }
    else inner.push(opening(kind, u + f, v + f, w - 2 * f, h - 2 * f));
  }
  wl.fill(inner, tone(o.glass ?? GLASS));
  // the reveal throws a shadow along the top of the glass
  if (['sash', 'cross', 'tall', 'small', 'band', 'wide', 'pair'].includes(kind)) wl.fill(list.map(([u, v, w, h]) => rect(u + f, v + h - f - Math.min(0.26, h * 0.16), w - 2 * f, Math.min(0.26, h * 0.16))), tone(o.glass ?? GLASS, -0.32));
  const bars = list.flatMap(([u, v, w, h]) => panes(kind, u + f, v + f, w - 2 * f, h - 2 * f).map((s) => s));
  wl.line(bars, frame, 0, { wide: kind === 'cross' ? 0.17 : 0.085 });
  if (!trim && kind !== 'round' && kind !== 'slit' && o.sill !== 'none') wl.fill(list.map(([u, v, w]) => rect(u - 0.14, v - 0.18, w + 0.28, 0.18)), tone(o.sill ?? o.frame ?? 'white', -0.08), 0.24);
  if (o.shut) {
    const col = tone(o.shut), leaf = [], slats = [], shutFast = [];
    list.forEach(([u, v, w, h]) => {
      if (wl.rand() < 0.08 && list.length > 5) { shutFast.push(rect(u, v, w, h)); slats.push([[u + w / 2, v], [u + w / 2, v + h]]); return; }
      const q = Math.min(w * 0.52, 0.75), g = trim ? 0.26 : 0.03;
      for (const a of [u - q - g, u + w + g]) { leaf.push(rect(a, v, q, h)); slats.push([[a + q * 0.2, v + h * 0.5], [a + q * 0.8, v + h * 0.5]]); }
    });
    wl.fill([...leaf, ...shutFast], col, 0.3);
    wl.line(slats, shade(col, 0.4), 0.2);
  }
  if (o.box) wl.fill(list.filter(() => wl.rand() < 0.45).map(([u, v, w]) => rect(u - 0.1, v - 0.12, w + 0.2, 0.34)), tone('leaf'), 0.24);
}

// ---------------------------------------------------------------- the surface

const clear = (taken, u, v, w, h) => !taken.some(([a, b, c, d]) => u < a + c + 0.25 && u + w > a - 0.25 && v < b + d + 0.3 && v + h > b - 0.3);

const TEXTURE = {
  brick: ['brick', 'darkbrick', 'clinker', 'orangebrick', 'yellowbrick', 'pinkbrick', 'greybrick', 'oxblood'],
  stone: ['stone', 'limestone', 'sandstone', 'redsand', 'greystone', 'schist', 'granite', 'darkstone', 'lava', 'greensand', 'honey'],
  boards: ['timber', 'falun', 'greyoak', 'tar'], logs: ['log', 'darklog'],
};
export const surface = (c) => Object.keys(TEXTURE).find((k) => TEXTURE[k].includes(c));

/** A few courses here and there; the eye fills in the rest. */
function texture(wl, o, H, taken, colour, top = () => H) {
  const { W, rand, tone } = wl, kind = o.tex ?? surface(colour), c = shade(tone(colour), 0.3);
  if (kind === 'none' || !kind) return;
  if (kind === 'boards' || kind === 'logs') {
    const step = kind === 'logs' ? 0.62 : 0.55, segs = [];
    if (o.boards === 'up') for (let u = step; u < W - 0.1; u += step) segs.push([[u, 0.05], [u, Math.min(H, top(u)) - 0.05]]);
    else for (let v = step; v < H - 0.1; v += step) { const gap = rand() < 0.45 ? W * (0.15 + rand() * 0.7) : -1; if (gap < 0) segs.push([[0, v], [W, v]]); else segs.push([[0, v], [gap, v]], [[Math.min(W, gap + 0.9), v], [W, v]]); }
    wl.line(segs, c, kind === 'logs' ? 0.34 : 0.24);
    return;
  }
  const segs = [], many = Math.round((W * H) / (kind === 'stone' ? 11 : 9));
  for (let i = 0; i < many; i++) {
    const u = rand() * (W - 1.6) + 0.2, v = rand() * (H - 1.2) + 0.2;
    if (kind === 'stone') {
      const w = 0.7 + rand() * 0.6, h = 0.4 + rand() * 0.2;
      if (u + w > W - 0.1 || v + h > top(u) || !clear(taken, u, v, w, h)) continue;
      segs.push([[u, v], [u + w, v]], [[u + w, v], [u + w, v + h]]);
      if (rand() < 0.5) segs.push([[u - 0.3 * w, v + h], [u + w * 0.6, v + h]]);
    } else {
      const rows = 1 + Math.floor(rand() * 3);
      if (u + 1.4 > W - 0.1 || v + rows * 0.3 > top(u) || !clear(taken, u, v, 1.4, rows * 0.3)) continue;
      for (let r = 0; r < rows; r++) { const a = u + (r % 2) * 0.35; segs.push([[a, v + r * 0.3], [a + 0.5, v + r * 0.3]]); if (rand() < 0.7) segs.push([[a + 0.68, v + r * 0.3], [a + 1.05, v + r * 0.3]]); }
    }
  }
  wl.line(segs, c, 0.24);
}

/** Damp and dust along the foot of a wall, with an uneven edge. */
function foot(wl, colour, high = 0.8) {
  const n = Math.max(3, Math.round(wl.W / 1.8)), pts = [[0, 0], [wl.W, 0]];
  for (let i = n; i >= 0; i--) pts.push([(wl.W * i) / n, high * (0.5 + wl.rand() * 0.8)]);
  wl.fill([pts], shade(wl.tone(colour), 0.09));
}

/** Posts, rails and braces between the windows, never across them. Few enough that the plaster still shows. */
function framing(wl, o, bays, levels, from) {
  const col = wl.tone(o.timber), beams = [], { W } = wl, bw = W / bays, edge = 0.17, post = (u) => Math.min(W - edge, Math.max(edge, u));
  levels.forEach(({ v, h, wins }, k) => {
    if (k < from) return;
    const low = v + 0.16, high = v + h - (k === levels.length - 1 ? 0.16 : -0.16);
    beams.push([[edge, low], [W - edge, low]]);
    if (k === levels.length - 1) beams.push([[edge, high], [W - edge, high]]);
    for (let i = 0; i <= bays; i++) beams.push([[post(bw * i), low], [post(bw * i), high]]);
    for (let i = 0; i < bays; i++) {
      const a = post(bw * i), b = post(bw * i + bw), win = wins.find(([u, , w]) => u + w / 2 > a && u + w / 2 < b), mid = v + h * 0.46;
      if (win) {
        const [u, q, w] = win, wide = bw - w > 1.9;
        if (wide) beams.push([[u - 0.16, low], [u - 0.16, high]], [[u + w + 0.16, low], [u + w + 0.16, high]]);
        beams.push([[a, q - 0.2], [b, q - 0.2]]);
        if (o.brace === 'x') beams.push([[a, low], [b, q - 0.2]], [[b, low], [a, q - 0.2]]);
        else if (o.brace !== 'none' && wide) { if (i === 0) beams.push([[a, high], [u - 0.16, low]]); if (i === bays - 1) beams.push([[b, high], [u + w + 0.16, low]]); }
      } else if (o.brace === 'x') beams.push([[a, low], [b, high]], [[b, low], [a, high]]);
      else if (o.brace === 'none') beams.push([[a, mid], [b, mid]]);
      else beams.push(i < bays / 2 ? [[a, high], [a + (b - a) * 0.6, low]] : [[b, high], [b - (b - a) * 0.6, low]], [[a, mid], [b, mid]]);
    }
  });
  timbers(wl, beams, col);
}

function timbers(wl, beams, col) {
  wl.line(beams, shade(col, 0.5), 0, { wide: 0.3 });
  wl.line(beams, col, 0, { wide: 0.2 });
}

// ---------------------------------------------------------------- a whole front

/** The height of each storey from the ground up. */
export function storeys(o) {
  const list = [], gh = o.gh ?? o.sh;
  let v = 0;
  for (let k = 0; k < o.s; k++) { const h = (k === 0 ? gh : k === o.s - 1 && o.attic ? o.sh * 0.68 : o.sh); list.push({ v, h, wins: [] }); v += h; }
  return list;
}

/**
 * Paints storeys, openings and ornament on a wall.
 * @param part 'front', 'side' or 'corner'
 * @param H height of the upright part; the roof throws a shadow of `eave` metres on it
 */
export function facade(wl, o, part, H, { eave = 0, top } = {}) {
  const { W, tone, rand } = wl, front = part === 'front', levels = storeys(o), base = o.wall;
  const bays = part === 'corner' ? 1 : front ? o.b : o.bs, taken = [], m = o.quoin || o.pilaster ? 0.55 : Math.min(0.3, W * 0.03);
  const bw = bays ? (W - 2 * m) / bays : W, gh = levels[0].h;
  const kindOf = (k) => (k === 0 && o.win0) || (k === levels.length - 1 && k > 0 && o.wintop) || (!front && part !== 'corner' && o.sidewin) || o.win || 'sash';
  const opened = part === 'side' && o.sideground ? o.sideground : !front && o.ground && !['shop', 'arcade', 'garage'].includes(o.ground) ? undefined : o.ground;

  // colour by storey
  const band = (from, to, c) => wl.fill([rect(0, from, W, to - from)], tone(c));
  if (o.upper && levels[1]) band(levels[Math.min(levels.length - 1, o.upperFrom ?? 1)].v, H, o.upper);
  if (o.base) band(0, gh, o.base);
  if (o.timber && o.infill) band(levels[Math.min(levels.length - 1, o.timberFrom)].v, H, o.infill);
  foot(wl, o.plinth ?? o.base ?? base);
  if (o.plinth) { wl.fill([rect(0, 0, W, o.plinthH ?? 0.8)], tone(o.plinth), 0.3); }
  if (o.stripes) { const list = []; for (let v = o.stripeGap ?? 0.9; v < H - 0.25; v += o.stripeGap ?? 0.9) list.push(rect(0, v, W, o.stripeH ?? 0.24)); wl.fill(list, tone(o.stripes)); }
  if (o.rustic) wl.line(Array.from({ length: Math.floor(gh / 0.62) }, (_, i) => [[0, 0.62 * (i + 1)], [W, 0.62 * (i + 1)]]), shade(tone(o.base ?? base), 0.28), 0.28);

  // where the openings go
  const doorAt = !front || o.door === 'none' ? -1 : Math.max(0, Math.min(bays - 1, o.door ?? Math.floor((bays - 1) / 2)));
  const plan = new Map();
  if (bays) levels.forEach((l, k) => {
    if (k === 0 && opened) return;
    let kind = kindOf(k);
    if (kind === 'none') return;
    const [sw, shh, most] = SIZE[kind] ?? (() => { throw new Error(`Unknown window "${kind}"`); })();
    const w = Math.min(Math.min(bw * sw, most) * (o.winw ?? 1), bw * 0.88), h = Math.min(l.h * shh * (o.winh ?? 1), l.h - 0.7), v = l.v + (kind === 'band' ? l.h * 0.34 : kind === 'small' ? l.h * 0.4 : Math.max(0.55, l.h * 0.25));
    for (let i = 0; i < bays; i++) {
      if (k === 0 && i === doorAt && part === 'front') continue;
      if (o.skip && front && o.skip.split(',').includes(`${k}.${i}`)) continue;
      const q = [m + bw * (i + 0.5) - w / 2, v, w, h];
      l.wins.push(q); taken.push(q);
      if (!plan.has(kind)) plan.set(kind, []);
      plan.get(kind).push(q);
    }
  });
  if (doorAt >= 0 && !opened) taken.push([m + bw * (doorAt + 0.5) - 0.8, 0, 1.6, 2.6]);
  if (opened) taken.push([0, 0, W, gh]);

  // trim that runs along the wall
  if (o.quoin) {
    const list = [], c = tone(o.quoin);
    for (let v = o.plinth ? 0.8 : 0, i = 0; v < H - 0.45; v += 0.62, i++) { const w = i % 2 ? 0.5 : 0.85; list.push(rect(0, v, w, 0.55), rect(W - w, v, w, 0.55)); }
    wl.fill(list, c, 0.22);
  }
  if (o.pilaster) {
    const list = [], from = o.ground || o.arcade ? gh : 0, n = o.pilasters ?? bays;
    for (let i = 0; i <= n; i++) list.push(rect(i === 0 ? 0 : i === n ? W - 0.5 : m + ((W - 2 * m) / n) * i - 0.25, from, 0.5, H - from));
    wl.fill(list, tone(o.pilaster), 0.24);
  }
  if (o.timber) framing(wl, o, bays || Math.max(2, Math.round(W / 2.6)), levels, Math.min(levels.length - 1, o.timberFrom));
  texture(wl, o, o.timber && !o.timberFrom ? 0 : o.timber ? levels[Math.min(levels.length - 1, o.timberFrom)].v : H, taken, o.upper && !o.timber && surface(o.upper) !== surface(base) ? base : base, top);
  if (o.upper && !o.timber && surface(o.upper) && ['boards', 'logs'].includes(surface(o.upper))) {
    const from = levels[Math.min(levels.length - 1, o.upperFrom ?? 1)].v, segs = [];
    for (let v = from + 0.5; v < H - 0.1; v += 0.55) segs.push([[0, v], [W, v]]);
    wl.line(segs, shade(tone(o.upper), 0.3), 0.26);
  }
  if (o.belt) wl.fill(levels.slice(1).filter((_, i) => o.belts === undefined || i < o.belts).map((l) => rect(0, l.v - 0.12, W, 0.26)), tone(o.belt), 0.26);
  if (o.tiles) { // glazed tiles: a quiet net of diamonds
    const segs = [], from = opened || o.base ? gh : 0.8;
    for (let v = from + 0.3; v < H - 0.6; v += 1.1) for (let u = 0.5 + ((Math.round(v / 1.1) % 2) * 0.55); u < W - 0.6; u += 1.1) if (clear(taken, u - 0.2, v - 0.2, 0.4, 0.4)) segs.push([[u - 0.22, v], [u, v + 0.22]], [[u, v + 0.22], [u + 0.22, v]], [[u + 0.22, v], [u, v - 0.22]], [[u, v - 0.22], [u - 0.22, v]]);
    wl.line(segs, tone(o.tiles), 0.4);
  }
  if (o.pattern) { // carved or painted bands under the eaves and between the storeys
    const segs = [], c = tone(o.pattern);
    for (const v of [H - 0.75, ...levels.slice(1).map((l) => l.v - 0.1)]) for (let u = 0.25; u < W - 0.4; u += 0.7) segs.push([[u, v], [u + 0.35, v + 0.42]], [[u + 0.35, v + 0.42], [u + 0.7, v]]);
    wl.line(segs, c, 0.5);
  }

  for (const [kind, list] of plan) windows(wl, kind, list, { ...o, shut: kind === 'band' || kind === 'round' ? undefined : o.shut });

  if (opened === 'arcade' || o.arcade) arches(wl, o, gh);
  else if (opened === 'shop') shopfront(wl, o, gh, front);
  else if (opened === 'gate' || opened === 'garage') gates(wl, o, gh, bays, opened);
  else if (front && doorAt >= 0) door(wl, o, m + bw * (doorAt + 0.5), gh);

  // the eaves throw a soft-edged shadow
  if (eave > 0 && wl.n[1] > 0.5) wl.fill([[[0, H + 0.02], [W, H + 0.02], [W, H - eave * 1.05], [W * 0.62, H - eave * (1.1 + rand() * 0.3)], [W * 0.3, H - eave * (0.95 + rand() * 0.3)], [0, H - eave * 1.2]]], '#432b3c', 0, { thin: 0.2 });
  return { levels, taken, bw, m };
}

/** An open arcade: the pier's inner side and the paving behind it show how deep it is. */
function arches(wl, o, gh) {
  const { W, tone, slip } = wl, n = o.arches && wl.n[1] > 0.5 ? o.arches : Math.max(1, Math.round(W / (o.archw ?? 3.1))), aw = W / n, kind = o.arcade === 'point' ? 'point' : o.arcade === 'flat' ? 'rect' : 'arch';
  const holes = [], jamb = [], floor = [], q = 0.55;
  for (let i = 0; i < n; i++) {
    const u = aw * i + aw * 0.14, w = aw * 0.72, h = gh * 0.86, spring = h - (kind === 'arch' ? w / 2 : kind === 'point' ? w * 0.95 : 0);
    holes.push(opening(kind, u, 0, w, h));
    if (slip) { const a = slip > 0 ? u : u + w; jamb.push([[a, 0], [a + q * slip, q], [a + q * slip, spring + q * 0.4], [a, spring]]); floor.push(slip > 0 ? [[u, 0], [u + w, 0], [u + w, q], [u + q, q]] : [[u, 0], [u + w, 0], [u + w - q, q], [u, q]]); }
  }
  const ring = o.archcol ?? o.trim;
  if (ring) wl.fill(holes.map((_, i) => opening(kind, aw * i + aw * 0.14 - 0.22, 0, aw * 0.72 + 0.44, gh * 0.86 + 0.22)), tone(ring), 0.26);
  wl.fill(holes, tone('#5d4a40'), 0.4);
  wl.fill(floor, tone('paving', -0.25));
  wl.fill(jamb, tone(o.base ?? o.wall, -0.2), 0.2);
}

function shopfront(wl, o, gh, front) {
  const { W, tone } = wl, h = gh * 0.66, u0 = 0.35, w = W - 0.7, c = tone(o.shopcol ?? 'oak'), n = Math.max(2, Math.round(w / 1.9)), pane = w / n;
  wl.fill([rect(u0, 0, w, h + 0.28)], c, 0.34);
  const doorAt = front ? Math.floor(n / 2) : -1;
  wl.fill(Array.from({ length: n }, (_, i) => (i === doorAt ? rect(u0 + pane * i + 0.2, 0.9, pane - 0.4, h - 1) : rect(u0 + pane * i + 0.12, 0.6, pane - 0.24, h - 0.7))), tone(GLASS), 0.24);
  if (doorAt >= 0) wl.fill([rect(u0 + pane * doorAt + 0.2, 0.05, pane - 0.4, 0.75)], shade(c, 0.2), 0.2);
  // a light streak across the panes
  wl.line(Array.from({ length: n }, (_, i) => i).filter((i) => i !== doorAt).map((i) => [[u0 + pane * (i + 0.3), h * 0.42], [u0 + pane * (i + 0.62), h * 0.78]]), tone('glass'), 0.6);
}

function gates(wl, o, gh, bays, kind) {
  const { W, tone } = wl, c = tone(o.doorCol ?? 'oak'), n = kind === 'garage' ? Math.max(1, Math.round(W / 4.4)) : 1;
  const gw = Math.min(kind === 'garage' ? (W / n) * 0.7 : W * 0.42, 3.4), h = Math.min(gh * 0.86, 3.6), shape = o.gate === 'flat' ? 'rect' : gw > h * 0.95 ? 'seg' : 'arch';
  const at = Array.from({ length: n }, (_, i) => (n === 1 ? W * (o.gateAt ?? 0.5) : (W / n) * (i + 0.5)) - gw / 2);
  if (o.trim ?? o.gatetrim) wl.fill(at.map((u) => opening(shape, u - 0.28, 0, gw + 0.56, h + 0.28)), tone(o.gatetrim ?? o.trim), 0.28);
  wl.fill(at.map((u) => opening(shape, u, 0, gw, h)), c, 0.42);
  wl.line(at.flatMap((u) => [[[u + gw / 2, 0], [u + gw / 2, h]], [[u + gw * 0.25, 0.1], [u + gw * 0.25, h * 0.72]], [[u + gw * 0.75, 0.1], [u + gw * 0.75, h * 0.72]]]), shade(c, 0.45), 0.3);
  if (n > 1 || W < 6) return;
  const w = Math.min(1.2, W * 0.1), ks = o.win0 ?? (o.win === 'small' ? 'small' : 'sash'), wh = ks === 'small' ? 0.9 : gh * 0.5, beside = [];
  for (const u of [at[0] / 2, W - (W - at[0] - gw) / 2]) if (u - w / 2 > 0.6 && u + w / 2 < W - 0.4) beside.push([u - w / 2, gh * 0.3, w, wh]);
  windows(wl, ks, beside, o);
}

export function door(wl, o, u, gh) {
  const { tone } = wl, w = o.doorw ?? 1.25, h = Math.min(2.45, gh * 0.72), lift = o.stoop ? 0.9 : 0.12, kind = o.doorkind ?? 'rect', c = tone(o.doorCol ?? 'oak');
  const around = o.trim ?? o.doortrim;
  if (around) wl.fill([opening(kind, u - w / 2 - 0.24, lift, w + 0.48, h + 0.28)], tone(o.doortrim ?? o.trim), 0.28);
  wl.fill([opening(kind, u - w / 2, lift, w, h)], c, 0.4);
  if (kind === 'rect') wl.fill([rect(u - w / 2 + 0.14, lift + h - 0.52, w - 0.28, 0.38)], tone(GLASS), 0.2);
  wl.line([[[u, lift], [u, lift + h - 0.6]]], shade(c, 0.4), 0.26);
  if (o.pediment) wl.fill([[[u - w * 0.95, lift + h + 0.3], [u + w * 0.95, lift + h + 0.3], [u, lift + h + 1.05]]], tone(o.pediment === true ? o.trim ?? 'white' : o.pediment), 0.34);
  if (!o.stoop) wl.fill([rect(u - w / 2 - 0.2, 0, w + 0.4, 0.14)], tone('greystone', 0.2), 0.24);
}

/** Timbers in the triangle of a gable. `edge(u)` is the height of the wall there. */
export function gableFraming(wl, o, H, edge) {
  const { W, tone } = wl, beams = [[[0.17, H + 0.1], [W - 0.17, H + 0.1]]], top = edge(W / 2), tall = top - H, n = Math.max(2, Math.round(W / 2.4));
  const inside = (v) => { let a = 0; while (edge(a) < v && a < W / 2) a += 0.05; return a + 0.2; };
  for (const t of tall > 4 ? [0.38, 0.7] : [0.46]) { const v = H + tall * t, a = inside(v); if (v > H + 0.9) beams.push([[a, v], [W - a, v]]); }
  for (let i = 1; i < n; i++) { const u = (W * i) / n; if (edge(u) - H > 0.8) beams.push([[u, H + 0.1], [u, edge(u) - 0.3]]); }
  if (o.brace !== 'none' && n > 2) for (const [u, w] of [[W / n, W * 0.1], [W - W / n, W * 0.9]]) if (edge(u) - H > 1.6) beams.push([[u, H + Math.min(tall * 0.38, edge(u) - H - 0.5)], [w, H + 0.1]]);
  timbers(wl, beams, tone(o.timber));
}

export { texture, mix, GLASS };
