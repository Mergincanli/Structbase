// Whole buildings, put together from walls and roofs.
import { face, extrude, frustum, inset, box, lathe } from './solid.mjs';
import { paint, shade, light, lit, mix } from './pen.mjs';
import { wall, facade, windows, rect, opening, texture, gableFraming, GLASS } from './walls.mjs';
import { shell, ridged, hipped, dress, turnedRoof, TURNED, finial, dormer, chimney, smoke, up, cover } from './roofs.mjs';

const num = (v, d) => (v === undefined || v === true ? d : Number(v));
const list = (v) => String(v).split('+').map(Number);

/** Show gables, drawn as [share of the width, share of the height]. */
const GABLE = {
  stepped: [[1, 0], [1, 0.16], [0.88, 0.16], [0.88, 0.37], [0.76, 0.37], [0.76, 0.58], [0.64, 0.58], [0.64, 0.79], [0.58, 0.79], [0.58, 1.02], [0.42, 1.02], [0.42, 0.79], [0.36, 0.79], [0.36, 0.58], [0.24, 0.58], [0.24, 0.37], [0.12, 0.37], [0.12, 0.16], [0, 0.16], [0, 0]],
  neck: [[1, 0], [1, 0.08], [0.9, 0.1], [0.8, 0.2], [0.73, 0.38], [0.72, 0.78], [0.77, 0.8], [0.5, 1.04], [0.23, 0.8], [0.28, 0.78], [0.27, 0.38], [0.2, 0.2], [0.1, 0.1], [0, 0.08], [0, 0]],
  bell: [[1, 0], [1, 0.1], [0.9, 0.14], [0.8, 0.3], [0.73, 0.55], [0.67, 0.78], [0.59, 0.94], [0.5, 1], [0.41, 0.94], [0.33, 0.78], [0.27, 0.55], [0.2, 0.3], [0.1, 0.14], [0, 0.1], [0, 0]],
  spout: [[1, 0], [0.59, 0.8], [0.59, 1.02], [0.41, 1.02], [0.41, 0.8], [0, 0]],
  scroll: [[1, 0], [1, 0.16], [0.93, 0.25], [0.84, 0.25], [0.81, 0.45], [0.73, 0.52], [0.66, 0.52], [0.64, 0.74], [0.58, 0.78], [0.56, 0.95], [0.5, 1.08], [0.44, 0.95], [0.42, 0.78], [0.36, 0.74], [0.34, 0.52], [0.27, 0.52], [0.19, 0.45], [0.16, 0.25], [0.07, 0.25], [0, 0.16], [0, 0]],
  swoop: [[1, 0], [0.98, 0.26], [0.9, 0.46], [0.8, 0.52], [0.74, 0.76], [0.62, 0.96], [0.5, 1.02], [0.38, 0.96], [0.26, 0.76], [0.2, 0.52], [0.1, 0.46], [0.02, 0.26], [0, 0]],
  peak: [[1, 0], [1, 0.1], [0.5, 1.06], [0, 0.1], [0, 0]],
  pediment: [[1, 0], [1, 0.34], [0.8, 0.4], [0.8, 0.62], [0.5, 1.02], [0.2, 0.62], [0.2, 0.4], [0, 0.34], [0, 0]],
  round: [[1, 0], [1, 0.36], [0.82, 0.42], [0.79, 0.68], [0.66, 0.92], [0.5, 1.02], [0.34, 0.92], [0.21, 0.68], [0.18, 0.42], [0, 0.36], [0, 0]],
  bellcote: [[1, 0], [1, 0.1], [0.66, 0.42], [0.66, 0.84], [0.5, 1.02], [0.34, 0.84], [0.34, 0.42], [0, 0.1], [0, 0]],
  pinnacle: [[1, 0], [1, 0.42], [0.965, 0.52], [0.93, 0.42], [0.93, 0.16], [0.77, 0.4], [0.77, 0.7], [0.735, 0.8], [0.7, 0.7], [0.7, 0.55], [0.5, 1.02], [0.3, 0.55], [0.3, 0.7], [0.265, 0.8], [0.23, 0.7], [0.23, 0.4], [0.07, 0.16], [0.07, 0.42], [0.035, 0.52], [0, 0.42], [0, 0]],
  kokoshnik: [[1, 0], [1, 0.16], [0.94, 0.36], [0.82, 0.54], [0.66, 0.7], [0.5, 1.02], [0.34, 0.7], [0.18, 0.54], [0.06, 0.36], [0, 0.16], [0, 0]],
};

/** What runs along the top of a parapet, over one unit of about two metres. */
const CREST = {
  flat: [[0, 1], [1, 1]], battlement: [[0, 0.5], [0.24, 0.5], [0.24, 1], [0.76, 1], [0.76, 0.5], [1, 0.5]],
  merlon: [[0, 0.42], [0.2, 0.42], [0.2, 1], [0.5, 0.72], [0.8, 1], [0.8, 0.42], [1, 0.42]],
  attic: [[0, 0.5], [0.16, 0.5], [0.26, 0.74], [0.42, 0.8], [0.5, 1], [0.58, 0.8], [0.74, 0.74], [0.84, 0.5], [1, 0.5]],
  wave: [[0, 0.6], [0.12, 0.62], [0.3, 0.92], [0.5, 1], [0.7, 0.92], [0.88, 0.62], [1, 0.6]],
};

const TOPS = Object.keys(TURNED), PLAIN = new Set(['eaves', 'shed', 'gable', 'barrel', 'saw', 'hip', 'spire', 'pyramid', 'mansard', 'none']);

export function normal(raw) {
  const o = { roof: 'eaves', wall: 'stucco', top: 'tile', ...raw };
  if (o.roof === 'bell' && raw.sides) o.roof = 'bellcap';
  if (o.roof === 'low') { o.roof = 'eaves'; o.rh ??= num(o.d, 8) * 0.16; }
  if (o.roof === 'thatch') { o.roof = 'eaves'; o.top = raw.top ?? 'thatch'; }
  if (o.roof === 'halfhip') { o.roof = 'gable'; o.clip ??= 0.55; }
  if (o.roof === 'chalet') { o.roof = 'gable'; o.rh ??= num(o.w, 9) * 0.24; o.eaves ??= 1; o.near ??= 1.3; }
  if (!GABLE[o.roof] && !CREST[o.roof] && !TOPS.includes(o.roof) && !PLAIN.has(o.roof)) throw new Error(`Unknown roof "${o.roof}"`);
  for (const k of ['x', 'y', 'z']) o[k] = num(o[k], 0);
  o.w = num(o.w, 9); o.d = num(o.d, 8); o.s = num(o.s, 2); o.sh = num(o.sh, 3.1); o.gh = num(o.gh, o.sh);
  const top = o.attic && o.s > 1 ? o.sh * 0.68 : o.sh;
  o.h = o.h === undefined ? (o.s === 1 ? o.gh : o.gh + o.sh * (o.s - 2) + top) : Number(o.h);
  if (raw.h !== undefined) { o.sh = o.h / o.s; o.gh = raw.gh === undefined ? o.sh : o.gh; if (raw.gh !== undefined && o.s > 1) o.sh = (o.h - o.gh) / (o.s - 1); }
  o.b = num(o.b, Math.max(1, Math.round(o.w / 2.9))); o.bs = num(o.bs, Math.max(1, Math.round(o.d / 3.3)));
  const thick = ['thatch', 'reed', 'turf'].includes(o.top);
  o.eaves = num(o.eaves, thick ? 0.45 : 0.42); o.thick = num(o.thick, thick ? 0.5 : 0.24);
  o.timberFrom = num(o.timberFrom, o.timber ? 1 : 0);
  for (const k of ['corner', 'clip', 'chim', 'door', 'stripeGap', 'stripeH', 'upperFrom', 'plinthH', 'winw', 'winh', 'archw', 'arches', 'gateAt', 'belts', 'pilasters', 'doorw', 'attic']) if (o[k] !== undefined && o[k] !== 'none' && o[k] !== true) o[k] = Number(o[k]);
  if (raw.dorm !== undefined) o.dorm = Number(raw.dorm);
  const half = ['eaves', 'shed'].includes(o.roof) ? o.d / 2 : o.w / 2, small = Math.min(o.w, o.d);
  o.rh = num(o.rh, { flat: 0.55, attic: 2.2, battlement: 1.5, merlon: 1.6, wave: 1.6, mansard: 3.4, saw: 2.6, shed: o.d * 0.3, hip: small * 0.36, pyramid: small * 0.62, spire: small * 2, barrel: o.w * 0.3 }[o.roof] ?? (GABLE[o.roof] ? o.w * 0.62 : TOPS.includes(o.roof) ? small * (o.roof === 'dome' ? 0.62 : 1.15) : half * (thick ? 1.05 : 0.95)));
  return o;
}

const box4 = (o, z, h) => [[o.x, o.y], [o.x + o.w, o.y], [o.x + o.w, o.y + o.d], [o.x, o.y + o.d]].map((q) => [...q, z, h]);

/** The plan of a building, going round from the front left: with a cut corner when `corner` is set. */
function plan(o) {
  const x1 = o.x + o.w, y1 = o.y + o.d, c = o.corner ?? 0;
  return [[o.x, y1], ...(c ? [[x1 - c, y1], [x1, y1 - c]] : [[x1, y1]]), [x1, o.y], [o.x, o.y]];
}

/** Upright walls over any plan. Returns the walls the viewer can see. */
function walled(t, o, poly, z, H, { round, tops, eave = 0, each } = {}) {
  const faces = [], shown = [], area = poly.reduce((s, [a, b], i) => { const [c, d] = poly[(i + 1) % poly.length]; return s + a * d - c * b; }, 0);
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length], n = area < 0 ? [-(b[1] - a[1]), b[0] - a[0]] : [b[1] - a[1], -(b[0] - a[0])];
    const crown = tops?.[i] ?? [[...b, H], [...a, H]];
    const f = face([[...a, z], [...b, z], ...crown]);
    const g = f.n[0] * n[0] + f.n[1] * n[1] < 0 ? face([...f.p].reverse()) : f;
    g.fill = lit(paint(o.wall), g.n);
    if (round) g.round = 'w';
    faces.push(g);
    if (n[0] + n[1] <= 1e-6) return;
    const l = Math.hypot(...n), part = n[1] / l > 0.98 ? 'front' : n[0] / l > 0.98 ? 'side' : 'corner', wl = wall(area < 0 ? a : b, area < 0 ? b : a, z, g, t.rand);
    shown.push({ part: round ? 'corner' : part, wl, index: i });
  });
  for (const s of shown) if (!each || each(s) !== false) Object.assign(s, facade(s.wl, o, s.part, H - z, { eave: s.part === 'side' ? 0 : eave, top: s.top }));
  return { faces, shown };
}

function capSlab(t, poly, z, h, colour, more) {
  const f = extrude(poly, 'z', z, z + h).all;
  for (const g of f) g.fill = lit(paint(colour), g.n);
  t.scene.solid(f, { outline: 0.62, crease: 0.4, meets: false, ...more });
  return f.find((g) => g.n[2] > 0.9);
}

/** Windows in the triangle of a gable: rows from the bottom up, such as 2+1. */
function gableWindows(wl, o, H, edge, rows, kind) {
  let v = H + 0.45;
  for (const n of rows) {
    const w = kind === 'round' ? 1.1 : Math.min(1.1, wl.W * 0.16) * (o.gww ? Number(o.gww) : 1), h = kind === 'round' ? 1.1 : kind === 'small' ? 0.9 : 1.45;
    let a = 0;
    while (edge(a) < v + h + 0.25 && a < wl.W / 2) a += 0.05;
    const room = wl.W - 2 * a, items = [];
    if (room < w * 0.9) break;
    for (let i = 0; i < n; i++) { const u = a + (room * (i + 0.5)) / n - w / 2; if (n === 1 || room / n > w * 1.15) items.push([n === 1 ? (wl.W - w) / 2 : u, v, w, h]); }
    windows(wl, kind, items, { ...o, shut: undefined });
    v += h + 1;
  }
}

/** Shadow under a slanting verge. */
function rakeShadow(wl, H, r, by) { wl.fill([[[0, H], [wl.W / 2, H + r], [wl.W, H], [wl.W, H - by], [wl.W / 2, H + r - by * 1.3], [0, H - by]]], '#432b3c', 0, { thin: 0.2 }); }

/** An upper part that juts out over the ground floor, on the street side. */
function jettied(t, raw) {
  const { jetty, ...rest } = raw, o = normal(rest), by = num(jetty, 0.5);
  house(t, { ...rest, s: 1, h: o.gh, gh: undefined, roof: 'none', timber: o.timberFrom ? undefined : o.timber, chim: undefined, dorm: undefined, oriel: undefined, balcony: undefined, attic: undefined });
  house(t, { ...rest, y: o.y, d: o.d + by, z: o.z + o.gh, s: o.s - 1, gh: undefined, sh: o.sh, h: undefined, wall: o.upper ?? o.wall, upper: undefined, timberFrom: Math.max(0, o.timberFrom - 1), base: undefined, plinth: undefined, rustic: undefined, ground: undefined, stoop: undefined, door: 'none', win0: undefined, orielFrom: 0, name: 'upper floors' });
}

export function house(t, raw) {
  if (raw.jetty && num(raw.s, 2) > 1) return jettied(t, raw);
  const o = normal(raw), { scene, rand } = t, x0 = o.x, x1 = o.x + o.w, y0 = o.y, y1 = o.y + o.d, z = o.z, H = z + o.h, r = o.rh;
  const e = o.eaves, far = num(o.far, 0.3), near = num(o.near, 0.3), th = o.thick;
  let height = () => H, ridge = H + r, walls;
  const poly = plan(o), rect4 = poly.length === 4;
  scene.stand(o.name ?? 'house', x0, y0, x1, y1, z, H);
  t.feet(x0, y0, x1, y1, z, H + Math.min(r, 6) * 0.5, o.nofoot || o.wet);

  const kind = o.roof;
  if (kind === 'eaves' || kind === 'shed') {
    const R = ridged({ axis: 'x', a0: y0, a1: y1, b0: x0, b1: x1, H, r, climb: o.climb ?? (o.flare ? 'flare' : 'plain'), e, near, far: o.first === false ? 0 : near, t: th, clip: o.clip, ridge: kind === 'shed' ? 0.02 : num(o.ridge, 0.5) });
    height = (_, y) => R.height(y);
    const side = [...R.gable].reverse().map(([a, h]) => [x1, a, h]), left = R.gable.map(([a, h]) => [x0, a, h]);
    walls = walled(t, o, poly, z, H, { eave: e * 1.25, tops: { 1: side, 3: left }, each: (s) => { if (s.part === 'side') s.top = (u) => R.height(y1 - u) - z; } });
    const s = walls.shown.find((q) => q.part === 'side');
    gableEnd(t, s.wl, o, H - z, (u) => R.height(y1 - u) - z, r, R.gable, y1, false);
    scene.solid(walls.faces);
    const faces = shell(R.tops, th);
    dress(faces, o, rand); scene.solid(faces);
    if (o.ridgecap) ridgeCap(t, o, x0 - near, x1 + near, R.am, ridge + th);
  } else if (kind === 'gable' || kind === 'barrel') {
    const R = ridged({ axis: 'y', a0: x0, a1: x1, b0: y0, b1: y1, H, r, climb: o.climb ?? (kind === 'barrel' ? 'hoop' : o.flare ? 'flare' : 'plain'), e, near, far, t: th, clip: o.clip, ridge: num(o.ridge, 0.5) });
    height = (x) => R.height(x);
    const front = R.gable.map(([a, h]) => [a, y1, h]), back = [...R.gable].reverse().map(([a, h]) => [a, y0, h]);
    walls = walled(t, o, poly, z, H, { tops: { 0: front, 2: back }, each: (s) => { if (s.part === 'front') s.top = (u) => R.height(x0 + u) - z; } });
    const s = walls.shown.find((q) => q.part === 'front');
    gableEnd(t, s.wl, o, H - z, (u) => R.height(x0 + u) - z, r, R.gable, x0, true);
    if (kind === 'gable' && near > 0.15 && !o.clip) rakeShadow(s.wl, H - z, r, Math.min(1.3, near * 1.1));
    scene.solid(walls.faces);
    const faces = shell(R.tops, th);
    dress(faces, o, rand); scene.solid(faces);
    if (o.ridgecap) ridgeCap(t, o, y0 - far, y1 + near, R.am, ridge + th, 'y');
  } else if (GABLE[kind]) showGable(t, o, { x0, x1, y0, y1, z, H, r, poly }, (w) => { walls = w; });
  else if (kind === 'saw') { walls = saw(t, o, { x0, x1, y0, y1, z, H, r }); }
  else {
    const cornice = o.cornice ?? (kind === 'none' ? undefined : kind === 'mansard' ? o.trim ?? 'white' : TOPS.includes(kind) || CREST[kind] ? o.trim ?? o.wall : undefined);
    if (CREST[kind] && rect4) walls = parapet(t, o, { x0, x1, y0, y1, z, H, r, poly }, cornice);
    else {
      const p = CREST[kind] ? H + r : H;
      walls = walled(t, o, poly, z, p, { eave: kind === 'hip' || kind === 'pyramid' ? e * 1.25 : cornice && cornice !== 'none' ? 0.35 : 0.3 });
      const lid = up(poly.map((q) => [...q, p]), 'top');
      lid.fill = lit(paint(CREST[kind] ? o.trim ?? o.wall : o.top), lid.n);
      scene.solid([...walls.faces, lid]);
      const rim = cornice && cornice !== 'none' ? capSlab(t, inset(poly, -0.3), p - 0.34, 0.36, cornice) : lid;
      if (CREST[kind]) { // a parapet round a cut corner: the hollow behind it is painted on the rim
        const q = inset(poly, 0.4), v = rim.p[0][2], deep = Math.min(0.7, r), back = (a, b) => [[...a, v], [...b, v], [...b, v - deep], [...a, v - deep]];
        rim.fill = lit(paint(o.trim ?? o.wall), rim.n);
        rim.on.unshift({ polys: [q.map((c) => [...c, v])], fill: light(paint(o.top), 0.06), ink: 0.34 }, { polys: [back(q.at(-1), q.at(-2)), back(q.at(-1), q[0])], fill: shade(paint(o.wall), 0.1), ink: 0.3 });
      }
    }
    const all = { x0, x1, y0, y1, z, H, r, poly };
    if (kind === 'hip' || (kind === 'pyramid' && !o.flare)) { const R = hipped({ ...all, e, t: th, run: o.run === undefined ? undefined : Number(o.run) }); height = R.height; const f = shell(R.tops, th); dress(f, o, rand); scene.solid(f); if (kind === 'pyramid' && o.tip) finial(scene, (x0 + x1) / 2, (y0 + y1) / 2, H + r + th, o); }
    else if (kind === 'spire' || kind === 'pyramid') spire(t, o, all);
    else if (kind === 'mansard') height = mansard(t, o, all);
    else if (TOPS.includes(kind)) {
      const sides = num(o.sides, 8), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, small = Math.min(o.w, o.d), R = (small / 2) * (sides === 4 ? 1.36 : 1) * num(o.wide, 1), dh = num(o.drum, 0);
      if (dh) { const q = { ...o, x: undefined, wall: o.drumcol ?? o.wall, s: 1, sh: dh, gh: dh, h: dh, win: o.drumwin ?? 'arch', win0: undefined, wintop: undefined, sidewin: undefined, ground: undefined, arcade: undefined, plinth: undefined, quoin: undefined, stripes: undefined, pilaster: undefined, base: undefined, door: 'none', timber: undefined, upper: undefined, corner: undefined, trim: o.trim }; prism(t, q, cx, cy, R * 0.92, H, dh, sides); capSlab(t, ngon(cx, cy, R * 1.04, sides), H + dh - 0.1, 0.24, o.trim ?? o.wall); }
      turnedRoof(scene, o, cx, cy, H + dh + (dh ? 0.14 : 0.02), R, r, kind, { sides: sides === 8 && kind === 'dome' ? 14 : sides });
    }
  }

  extras(t, o, walls, { x0, x1, y0, y1, z, H, r, ridge, height, kind });
}

const ngon = (cx, cy, R, n, turn = 0.5) => Array.from({ length: n }, (_, i) => { const a = -((i + turn) / n) * Math.PI * 2; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });

/** Walls over a regular plan: turrets, drums, round towers. */
export function prism(t, raw, cx, cy, R, z, h, sides) {
  const o = normal({ ...raw, b: 1, bs: 1 });
  Object.assign(o, { s: o.s, h });
  o.sh = h / o.s; if (raw.gh === undefined) o.gh = o.sh;
  const poly = ngon(cx, cy, R, sides);
  const w = walled(t, o, poly, z, z + h, { round: sides > 8, eave: 0, each: (s) => { if (raw.everyOther && s.index % raw.everyOther) { s.wl.skip = true; return false; } return true; } });
  const lid = up(poly.map((q) => [...q, z + h]), 'top');
  lid.fill = lit(paint(raw.lid ?? raw.wall), lid.n);
  t.scene.solid([...w.faces, lid]);
  return w;
}

/** Paints a gable: framing, boards, windows, and whatever sits in it. */
function gableEnd(t, wl, o, H, edge, r, outline, from, front) {
  const steep = r / (wl.W / 2);
  if (o.gcol || (o.timber && o.infill)) {
    const pts = outline.map(([a, h]) => [front ? a - from : from - a, h - o.z]);
    wl.fill([pts], wl.tone(o.gcol ?? o.infill), 0);
    if (o.gcol && ['timber', 'falun', 'log', 'darklog', 'greyoak', 'tar', 'shingle'].includes(o.gcol)) { const segs = []; for (let u = 0.6; u < wl.W - 0.3; u += 0.6) if (edge(u) > H + 0.3) segs.push([[u, H], [u, Math.min(edge(u), Math.max(...pts.map((q) => q[1]))) - 0.1]]); wl.line(segs, shade(wl.tone(o.gcol), 0.32), 0.26); wl.line([[[0, H], [wl.W, H]]], '#2d1d14', 0.4); }
    else if (o.gcol) wl.line([[[0, H], [wl.W, H]]], '#2d1d14', 0.4);
  }
  if (o.timber && !o.gcol) gableFraming(wl, o, H, (u) => Math.min(edge(u), Math.max(...outline.map((q) => q[1])) - o.z));
  const rows = o.gw === 'none' ? [] : o.gw !== undefined ? list(o.gw) : r > 2 && steep > 0.42 ? [1] : [];
  if (front ? o.gw !== '0' : true) gableWindows(wl, o, H, edge, front ? rows : o.gws !== undefined ? list(o.gws) : r > 2.4 ? [1] : [], o.gwin ?? (['small', 'round'].includes(o.win) ? o.win : o.win === 'arch' || o.win === 'point' ? o.win : 'small'));
  if (o.rose && front) rose(wl, wl.W / 2, H + num(o.roseAt, 0.4), num(o.rose, 1.4));
  if (o.clock && front) clock(wl, wl.W / 2, H + r * 0.34, 0.95);
}

export function rose(wl, u, v, r) {
  const c = (k, n = 14) => Array.from({ length: n }, (_, i) => [u + k * Math.cos((i * 2 * Math.PI) / n), v + k * Math.sin((i * 2 * Math.PI) / n)]);
  wl.fill([c(r + 0.28)], wl.tone('limestone'), 0.34); wl.fill([c(r)], wl.tone(GLASS), 0.34);
  wl.line([0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 4; return [[u - r * Math.cos(a), v - r * Math.sin(a)], [u + r * Math.cos(a), v + r * Math.sin(a)]]; }), wl.tone('limestone'), 0.5);
}

export function clock(wl, u, v, r, colour = 'white') {
  const c = (k) => Array.from({ length: 14 }, (_, i) => [u + k * Math.cos((i * Math.PI) / 7), v + k * Math.sin((i * Math.PI) / 7)]);
  wl.fill([c(r * 1.16)], wl.tone('gold'), 0.36); wl.fill([c(r)], wl.tone(colour), 0.26);
  wl.line([[[u, v], [u, v + r * 0.72]], [[u, v], [u + r * 0.46, v - r * 0.22]]], '#2d1d14', 0.5);
}

/** A front that rises above the roof as an ornamental gable. */
function showGable(t, o, { x0, x1, y0, y1, z, H, r, poly }, done) {
  const { scene, rand } = t, w = o.w, thick = 0.42, line = GABLE[o.roof].map(([u, v]) => [x0 + u * w, H + v * r]);
  const slab = extrude(line, 'y', y1 - thick, y1), wallc = paint(o.wall), rim = paint(o.coping ?? o.trim ?? o.wall);
  const walls = walled(t, o, poly, z, H, { tops: { 0: line.map(([a, h]) => [a, y1, h]) }, each: (s) => { if (s.part === 'front') { const edge = outlineAt(line, x0, z); s.top = edge; } } });
  const f = walls.shown.find((s) => s.part === 'front').wl, edge = outlineAt(line, x0, z);
  if (o.gcol) f.fill([line.map(([a, h]) => [a - x0, h - z])], f.tone(o.gcol));
  if (o.coping || o.trim) { // the light rim that follows the gable
    const segs = line.slice(0, -1).map((q, i) => [[q[0] - x0, q[1] - z], [line[i + 1][0] - x0, line[i + 1][1] - z]]).filter(([a, b]) => !(a[1] <= H - z + 0.01 && b[1] <= H - z + 0.01));
    f.line(segs, f.tone(o.coping ?? o.trim), 0, { wide: 0.36 });
  }
  if (o.stripes) f.fill(Array.from({ length: Math.floor(r / 0.9) }, (_, i) => H - z + 0.5 + i * 0.9).map((v) => { let a = 0; while (edge(a) < v + 0.3 && a < w / 2) a += 0.05; return [[a, v], [w - a, v], [w - a, v + 0.24], [a, v + 0.24]]; }).filter((q) => q[1][0] - q[0][0] > 0.4), f.tone(o.stripes));
  if (o.belt || o.coping || o.trim) f.fill([rect(0, H - z - 0.14, w, 0.28)], f.tone(o.belt ?? o.coping ?? o.trim), 0.26);
  const rows = o.gw === 'none' ? [] : o.gw ? list(o.gw) : w > 8 ? [2, 1] : [1];
  gableWindows(f, o, H - z, edge, rows, o.gwin ?? (['arch', 'point', 'small', 'round'].includes(o.win) ? o.win : 'arch'));
  if (o.gstone) f.fill([rect(w / 2 - 0.45, H - z - 0.9, 0.9, 0.62)], f.tone(o.gstone), 0.3);
  if (o.clock) clock(f, w / 2, H - z + r * 0.42, 0.9);
  for (const g of slab.sides) { g.fill = lit(rim, g.n); g.thin = 0.5; }
  slab.far.thin = 0.5; slab.far.fill = shade(wallc, 0.2);
  const keep = slab.sides.filter((g) => !g.p.every((q) => q[2] < H + 0.01));
  scene.solid([...walls.faces, ...keep, slab.far]);
  const rr = r * num(o.back, 0.78), R = ridged({ axis: 'y', a0: x0, a1: x1, b0: y0, b1: y1 - thick, H: H - 0.02, r: rr, e: num(o.eaves, 0.2) > 0.4 ? 0.2 : o.eaves, near: 0, far: 0.2, t: o.thick, climb: 'plain' });
  const faces = shell(R.tops, o.thick);
  dress(faces, o, rand); scene.solid(faces);
  if (o.hoist) hoist(t, (x0 + x1) / 2, y1, H + r * 0.72);
  done(walls);
}

const outlineAt = (line, x0, z) => (u) => { let h = 0; for (let i = 0; i + 1 < line.length; i++) { const [a, b] = [line[i], line[i + 1]], lo = Math.min(a[0], b[0]) - x0, hi = Math.max(a[0], b[0]) - x0; if (u >= lo - 1e-6 && u <= hi + 1e-6) h = Math.max(h, hi - lo < 1e-6 ? Math.min(a[1], b[1]) : a[1] + ((u + x0 - a[0]) / (b[0] - a[0])) * (b[1] - a[1])); } return h - z; };

function hoist(t, x, y, z) {
  const f = box(x - 0.12, y - 0.4, z, 0.24, 1.5, 0.24).all;
  for (const g of f) g.fill = lit(paint('oak'), g.n);
  t.scene.solid(f, { outline: 0.6, crease: 0.35, meets: false });
  t.scene.loose([x, y + 1, z], [{ segs: [[[x, y + 1, z], [x, y + 1, z - 1.3], 0]], w: 0.4 }]);
}

/** Walls that rise past the roof on all four sides. */
function parapet(t, o, { x0, x1, y0, y1, z, H, r, poly }, cornice) {
  const { scene, rand } = t, crest = CREST[o.roof], th = 0.36, col = paint(o.crestcol ?? (o.roof === 'flat' ? o.trim ?? o.wall : o.crestcol ?? o.trim ?? o.wall));
  const run = (a, b) => { const l = b - a, n = Math.max(1, Math.round(l / num(o.crestw, o.roof === 'attic' ? 2.7 : 2.1))), out = []; for (let i = 0; i < n; i++) for (const [u, v] of crest) out.push([a + (l * (i + u)) / n, H + v * r]); return out.filter((q, i, s) => !i || Math.hypot(q[0] - s[i - 1][0], q[1] - s[i - 1][1]) > 1e-4); };
  const fx = run(x0, x1), fy = run(y0, y1);
  const front = [...fx].reverse().map(([a, h]) => [a, y1, h]), side = fy.map(([a, h]) => [x1, a, h]);
  const walls = walled(t, o, poly, z, H, { eave: cornice && cornice !== 'none' ? 0.35 : 0, tops: { 0: front, 1: side } });
  for (const s of walls.shown) { // the crest has its own colour
    const from = s.part === 'front' ? fx.map(([a, h]) => [a - x0, h - z]) : [...fy].reverse().map(([a, h]) => [y1 - a, h - z]);
    if (o.crestcol || o.trim) s.wl.fill([[[0, H - z], ...from, [s.wl.W, H - z]]], s.wl.tone(o.crestcol ?? o.trim), 0);
    if (o.roof === 'attic') s.wl.fill(Array.from({ length: Math.round(s.wl.W / 1.35) }, (_, i, a = s.wl.W / Math.round(s.wl.W / 1.35)) => opening('arch', a * i + a * 0.24, H - z + 0.12, a * 0.52, r * 0.34)), shade(s.wl.tone(o.crestcol ?? o.trim ?? o.wall), 0.26), 0.2);
    if (o.roof === 'flat' && o.balusters) s.wl.line(Array.from({ length: Math.round(s.wl.W / 0.45) }, (_, i) => [[0.3 + i * 0.45, H - z + 0.14], [0.3 + i * 0.45, H - z + r - 0.16]]), shade(s.wl.tone(o.trim ?? o.wall), 0.4), 0.34);
  }
  const tops = [], add = (line, axis, a, b) => { const s = extrude([[line[0][0], H], ...line, [line.at(-1)[0], H]], axis, a, b); return s; };
  const F = add(fx, 'y', y1 - th, y1), S = add(fy, 'x', x1 - th, x1), B = add(fx, 'y', y0, y0 + th), L = add(fy, 'x', x0, x0 + th);
  for (const s of [F, S, B, L]) for (const g of s.all) g.fill = lit(col, g.n);
  for (const s of [B, L]) s.near.fill = shade(lit(paint(o.wall), s.near.n), s === L ? 0.12 : 0.06);
  scene.solid([...walls.faces, ...F.sides.filter((g) => g.p.some((q) => q[2] > H + 0.01)), ...S.sides.filter((g) => g.p.some((q) => q[2] > H + 0.01)), F.far, S.far], { crease: 0.42 });
  scene.solid(B.all, { crease: 0.4, meets: false }); scene.solid(L.all, { crease: 0.4, meets: false });
  const deck = up([[x0, y0, H + 0.03], [x1, y0, H + 0.03], [x1, y1, H + 0.03], [x0, y1, H + 0.03]], 'deck');
  deck.fill = lit(paint(o.top), deck.n);
  tops.push(deck);
  scene.solid(tops, { outline: 0, crease: 0, meets: false });
  if (cornice && cornice !== 'none') for (const [a, b, axis, c] of [[x0 - 0.22, x1 + 0.22, 'x', y1], [y0 - 0.02, y1 + 0.22, 'y', x1]]) {
    const f = extrude(axis === 'x' ? [[c, H - 0.26], [c + 0.26, H - 0.12], [c + 0.26, H + 0.08], [c, H + 0.08]] : [[c, H - 0.26], [c + 0.26, H - 0.12], [c + 0.26, H + 0.08], [c, H + 0.08]], axis, a, b).all;
    for (const g of f) g.fill = lit(paint(cornice), g.n);
    scene.solid(f, { outline: 0.55, crease: 0.34, meets: false });
  }
  void rand;
  return walls;
}

/** Sawtooth roofs: long slopes that end in steep glass. */
function saw(t, o, { x0, x1, y0, y1, z, H, r }) {
  const n = num(o.teeth, Math.max(2, Math.round(o.w / 5))), tw = o.w / n, line = [[x1, H]];
  for (let i = n - 1; i >= 0; i--) line.push([x0 + tw * (i + 0.7), H + r], ...(i ? [[x0 + tw * i, H]] : []));
  line.push([x0, H]);
  const edge = outlineAt(line, x0, z);
  const walls = walled(t, o, plan(o), z, H, { tops: { 0: line.map(([a, h]) => [a, y1, h]) }, each: (s) => { if (s.part === 'front') s.top = edge; } });
  const f = walls.shown.find((s) => s.part === 'front').wl;
  if (o.trim) f.line(line.slice(0, -1).map((q, i) => [[q[0] - x0, q[1] - z - 0.14], [line[i + 1][0] - x0, line[i + 1][1] - z - 0.14]]), f.tone(o.trim), 0, { wide: 0.3 });
  windows(f, 'round', Array.from({ length: n }, (_, i) => [tw * (i + 0.62) - 0.55, o.h + 0.2, 1.1, 1.1]), { trim: o.trim, frame: o.frame });
  t.scene.solid(walls.faces);
  const tops = [], g = 0.22;
  for (let i = 0; i < n; i++) {
    const a = x0 + tw * i, m = a + tw * 0.7, b = a + tw, q = (x, h, w, k) => [[x, y0 - 0.15, h + g], [x, y1 + 0.15, h + g], [w, y1 + 0.15, k + g], [w, y0 - 0.15, k + g]];
    tops.push(up(q(i ? a : a - 0.15, H - (i ? 0 : 0.1), m, H + r), 'slope'), up(q(m, H + r, i === n - 1 ? b + 0.12 : b, H - (i === n - 1 ? 0.2 : 0)), 'glass'));
  }
  const faces = shell(tops, g);
  dress(faces, o, t.rand);
  for (const q of faces) if (q.tag === 'glass') { // panes in a frame
    q.on = []; q.fill = lit(paint(o.top), q.n);
    const at = (u, v) => [0, 1, 2].map((k) => { const lo = q.p[0][k] + (q.p[1][k] - q.p[0][k]) * u, hi = q.p[3][k] + (q.p[2][k] - q.p[3][k]) * u; return lo + (hi - lo) * v; }), m = Math.max(3, Math.round((y1 - y0) / 1.7));
    q.on.push({ polys: Array.from({ length: m }, (_, i) => [at((i + 0.1) / m, 0.12), at((i + 0.9) / m, 0.12), at((i + 0.9) / m, 0.88), at((i + 0.1) / m, 0.88)]), fill: lit(paint('glass'), [0, 0.3, 0.95]), ink: 0.3 }, { segs: Array.from({ length: m }, (_, i) => [at((i + 0.24) / m, 0.62), at((i + 0.6) / m, 0.3), 0]).filter((_, i) => i % 2 === 0), c: '#e4eeea', w: 0.55 });
  }
  t.scene.solid(faces, { crease: 0.42 });
  return walls;
}

function spire(t, o, { x0, x1, y0, y1, H, r }) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, e = o.eaves, w = o.w, d = o.d, sq = (k, m) => [[cx - k, cy - m], [cx + k, cy - m], [cx + k, cy + m], [cx - k, cy + m]];
  const low = sq(w / 2 + e, d / 2 + e), skirt = o.flare === '0' ? 0 : Math.min(r * 0.12, 1.4), mid = skirt ? sq(w * 0.37, d * 0.37) : low;
  if (skirt) { const s = frustum(low, H, mid, H + skirt); s.all.forEach((g) => { g.fill = lit(paint(o.top), g.n); if (g.tag === 'base') g.fill = shade(paint(o.top), 0.4); }); t.scene.solid(s.all, { crease: 0.4 }); }
  const s = frustum(mid, H + skirt, [[cx, cy]], H + r);
  for (const g of s.sides) { g.fill = lit(paint(o.top), g.n); if (g.n[0] + g.n[1] > 0) cover(g, o.top, t.rand, { quiet: 0.8 }); }
  t.scene.solid(s.all.filter((g) => g.tag !== 'base'), { crease: 0.5 });
  finial(t.scene, cx, cy, H + r, o);
}

function mansard(t, o, { x0, x1, y0, y1, H, r, poly }) {
  const { scene, rand } = t, i = Math.min(num(o.inset, 1.35), Math.min(o.w, o.d) * 0.2), m = r * 0.8, p = inset(poly, -0.12), q = inset(poly, i), top = inset(poly, i + Math.min(o.w, o.d) * 0.16), c = paint(o.top);
  const low = frustum(p, H, q, H + m), high = frustum(inset(q, -0.14), H + m, top, H + r);
  for (const g of low.all) { g.fill = lit(c, g.n); if (g.tag !== 'top' && g.tag !== 'base' && g.n[0] + g.n[1] + g.n[2] > 0.05) cover(g, o.top, rand); }
  const deck = o.deck ? paint(o.deck) : mix(c, '#b9b3a2', 0.62);
  for (const g of high.all) g.fill = lit(deck, g.n);
  scene.solid(low.all, { crease: 0.5 }); scene.solid(high.all, { crease: 0.4, meets: false });
  const cut = o.corner ?? 0, kind = o.dormk ?? 'arch', slope = (into) => H + (m * (Math.min(i, into) + 0.12)) / (i + 0.12), w = 1.15, h = Math.min(1.55, H + m - slope(0.28) - (kind === 'gable' ? 0.75 : 0.55));
  const place = (n, a, b, make) => { const step = (b - a) / n; for (let k = 0; k < n; k++) make(a + step * (k + 0.5), Math.min(w, step * 0.6)); };
  if (o.dorm !== 0) {
    place(o.dorm ?? Math.max(1, o.b), x0 + 0.7, x1 - cut - 0.7, (x, s) => dormer(scene, o, { x, y: y1 - 0.28, w: s, h, height: (_, y) => slope(y1 - y), rand, kind }));
    place(num(o.dorms, Math.max(1, o.bs)), y0 + 0.6, y1 - cut - 0.6, (y, s) => dormer(scene, o, { x: x1 - 0.28, y, w: s, h, dir: 'side', height: (x) => slope(x1 - x), rand, kind }));
  }
  return () => H + r;
}

function ridgeCap(t, o, a, b, m, z, axis = 'x') {
  const f = extrude([[m - 0.3, z - 0.3], [m + 0.3, z - 0.3], [m + 0.18, z + 0.12], [m - 0.18, z + 0.12]], axis, a, b).all;
  for (const g of f) g.fill = lit(paint(o.ridgecap === true ? o.top : o.ridgecap), g.n);
  t.scene.solid(f, { outline: 0.5, crease: 0.3, meets: false });
}

// ---------------------------------------------------------------- what is added to a house

function extras(t, o, walls, { x0, x1, y0, y1, z, H, r, ridge, height, kind }) {
  const { scene, rand } = t, levels = walls.shown.find((s) => s.part === 'front')?.levels ?? [], front = walls.shown.find((s) => s.part === 'front')?.wl, along = kind === 'eaves' || kind === 'hip';
  // dormers on the slope that faces the street, or the side when the gable does
  if (o.dorm && kind !== 'mansard') {
    const n = o.dorm, dk = o.dormk ?? 'gable', w = Math.min(num(o.dormw, 1.35), ((along ? o.w : o.d) / n) * 0.62), h = num(o.dormh, Math.min(1.35, Math.max(r * 0.34, 1))), into = num(o.dormAt, 0.24);
    for (let i = 0; i < n; i++) {
      const s = (i + 0.5) / n;
      if (along) dormer(scene, o, { x: x0 + o.w * (kind === 'hip' ? 0.16 + s * 0.68 : 0.04 + s * 0.92), y: y1 - o.d * into * 0.5 * 2 * 0.5, w, h, height: (x, y) => height(x, y) + o.thick * 0.6, rand, kind: dk });
      else dormer(scene, o, { x: x1 - o.w * into * 0.5, y: y0 + o.d * (0.06 + s * 0.88), w, h, dir: 'side', height: (x, y) => height(x, y) + o.thick * 0.6, rand, kind: dk });
    }
  }
  if (o.chim) {
    const at = o.chimAt ? list(o.chimAt) : o.chim === 1 ? [0.26] : Array.from({ length: o.chim }, (_, i) => (kind === 'hip' ? 0.3 + (0.4 * i) / (o.chim - 1) : 0.13 + (0.74 * i) / (o.chim - 1))), off = num(o.chimOff, 0);
    for (const s of at) {
      const x = kind === 'eaves' || (kind !== 'gable' && !GABLE[kind] && kind !== 'barrel') ? x0 + o.w * s : (x0 + x1) / 2 + o.w * (off || 0.1), y = kind === 'gable' || GABLE[kind] ? y1 - o.d * (s < 0.2 ? 0.25 : s) : (y0 + y1) / 2 - o.d * (off || 0.06);
      const g = GABLE[kind] ? H + r * 0.4 : kind === 'flat' ? H : height(x, y), top = Math.max(ridge * (GABLE[kind] ? 0.98 : 1), g) + num(o.chimh, 1.2);
      chimney(scene, o, { x, y, z: g - 0.6, h: top - g + 0.6, pots: num(o.pots, 2), rand });
      if (o.smoke && s === at[at.length - 1]) smoke(scene, x, y, top + 0.6, rand);
    }
  }
  if (o.oriel) for (const at of list(o.orielAt ?? 0.5)) oriel(t, o, levels, x0 + o.w * at, y1, z);
  if (o.balcony) for (const k of list(o.balcony)) balcony(t, o, x0, x1 - (o.corner ?? 0), y1, z + (levels[k]?.v ?? o.gh * k), front);
  if (o.ground === 'shop') awning(t, o, x0, x1 - (o.corner ?? 0), y1, z + o.gh * 0.78);
  if (o.stoop && o.door !== 'none') { const n = o.b, bw = (o.w - 0.6) / n, k = o.door ?? Math.floor((n - 1) / 2), x = x0 + 0.3 + bw * (k + 0.5); for (let i = 0; i < 3; i++) { const f = box(x - 0.95, y1, z, 1.9, 0.42 * (3 - i), 0.3 * (i + 1)).all; f.forEach((g) => { g.fill = lit(paint(o.stoop === true ? 'greystone' : o.stoop), g.n); }); scene.solid(f, { outline: 0.55, crease: 0.35, meets: false }); } t.feet(x - 0.95, y1, x + 0.95, y1 + 1.3, 0, 0.5); }
  if (o.clock && !GABLE[kind] && kind !== 'gable') for (const s of walls.shown) if (s.part !== 'corner') clock(s.wl, s.wl.W / 2, o.h - num(o.clockAt, ['spire', 'pyramid', 'hip'].includes(kind) ? 2.4 : 1.7), Math.min(1.15, s.wl.W * 0.26));
  if (o.sign) { const x = x0 + o.w * 0.12, v = z + o.gh * 1.05; scene.loose([x, y1 + 0.6, v], [{ segs: [[[x, y1, v + 0.9], [x, y1 + 1.1, v + 0.9], 0]], w: 0.5 }, { polys: [[[x, y1 + 0.25, v + 0.75], [x, y1 + 1.05, v + 0.75], [x, y1 + 1.05, v], [x, y1 + 0.25, v]]], fill: paint(o.sign === true ? 'mauve' : o.sign), ink: 0.4 }]); }
  if (o.lean) { const [w, d, h] = list(o.lean); house(t, { x: x1, y: y1 - d - 0.4, z, w, d, s: 1, h, roof: 'hip', rh: 0.9, wall: o.wall, top: o.top, win: o.win ?? 'small', b: 1, bs: 1, door: 'none', gw: 'none' }); }
}

/** A closed bay on brackets, or from the ground up. */
function oriel(t, o, levels, cx, y, z) {
  const n = Math.min(o.oriel === true ? 1 : Number(o.oriel), Math.max(1, levels.length - 1)), from = num(o.orielFrom, 1), w = num(o.orielw, Math.min(2.8, o.w * 0.34)), d = num(o.orield, 0.95), lo = z + (levels[from]?.v ?? 0) + (from ? 0.25 : 0), hi = z + (levels[from + n - 1] ? levels[from + n - 1].v + levels[from + n - 1].h : o.h) - 0.18, cut = o.bow === '0' ? 0 : 0.5;
  const poly = cut ? [[cx - w / 2, y], [cx - w / 2 + cut, y + d], [cx + w / 2 - cut, y + d], [cx + w / 2, y]] : [[cx - w / 2, y], [cx - w / 2, y + d], [cx + w / 2, y + d], [cx + w / 2, y]];
  const c = o.orielCol ?? o.trim ?? o.wall, v = normal({ wall: c, s: n, h: hi - lo, b: cut ? 1 : 2, bs: 1, win: ['band', 'small'].includes(o.win) ? 'sash' : o.win, winw: 1.25, frame: o.frame ?? 'white', trim: o.orieltrim, door: 'none', tex: 'none', timber: o.orieltimber, infill: o.orieltimber && o.infill, timberFrom: 0, belt: n > 1 ? o.orielbelt : undefined });
  const walls = walled(t, v, poly, lo, hi, { each: (s) => { if (s.part === 'corner') s.wl.slim = true; } });
  t.scene.solid(walls.faces, { outline: 0.72, crease: 0.45 });
  t.scene.stand('oriel', cx - w / 2, y - 0.6, cx + w / 2, y + 0.1, lo, hi);
  if (from) { const k = frustum(poly.map(([a, b]) => [cx + (a - cx) * 0.45, y + (b - y) * 0.2]), lo - 0.75, poly, lo); k.all.forEach((g) => { g.fill = lit(shade(paint(c), 0.1), g.n); }); t.scene.solid(k.all, { outline: 0.55, crease: 0.36, meets: false }); }
  else t.feet(cx - w / 2, y, cx + w / 2, y + d, z, hi);
  const roof = o.orielRoof ?? 'hip', out = poly.map(([a, b]) => [cx + (a - cx) * 1.08, b + (b > y ? 0.14 : 0)]), top = paint(o.orieltop ?? o.top);
  if (roof === 'flat') capSlab(t, out, hi, 0.3, o.trim ?? c);
  else if (['onion', 'dome', 'needle', 'helmet', 'cone', 'ogee', 'bell'].includes(roof)) { capSlab(t, out, hi, 0.16, o.trim ?? c); turnedRoof(t.scene, { ...o, tip: o.tip ?? 'rod' }, cx, y + d * 0.35, hi + 0.16, w * 0.5, w * (roof === 'needle' || roof === 'cone' ? 1.35 : 1), roof, { sides: 8, colour: o.orieltop ?? o.top }); }
  else if (roof === 'gable') { house(t, { x: cx - w / 2, y: y - 2.2, z: hi - 0.02, w, d: 2.2 + d, h: 0.02, s: 1, b: 0, bs: 0, door: 'none', wall: c, top: o.orieltop ?? o.top, roof: 'gable', rh: num(o.orielrh, w * 0.62), gw: 'none', timber: o.orieltimber, infill: o.orieltimber && o.infill, nofoot: true, name: 'oriel roof' }); }
  else { const q = frustum(out, hi, poly.map(([a, b]) => [cx + (a - cx) * 0.3, y + (b - y) * 0.04]), hi + num(o.orielrh, 0.95)); q.all.forEach((g) => { g.fill = lit(top, g.n); }); t.scene.solid(q.all, { outline: 0.62, crease: 0.4, meets: false }); }
}

const IRONWORK = new Set(['iron', 'blacksteel', 'greensteel', 'steel', 'redsteel']);

/** A slab with a railing. `balw` is full, door or mid; `balcol` a metal, or wood and stone for a closed front. */
export function balcony(t, o, x0, x1, y1, z, front) {
  const { scene } = t, w = x1 - x0, wide = o.balw ?? 'mid', at = num(o.balAt, 0.5), span = wide === 'full' ? w + 0.02 : wide === 'door' ? Math.min(2.3, w * 0.5) : w * 0.62, a = wide === 'full' ? x0 - 0.01 : Math.max(x0 + 0.15, Math.min(x1 - span - 0.15, x0 + w * at - span / 2)), d = num(o.bald, 0.85), col = o.balcol ?? 'iron', h = 0.95;
  const slab = box(a, y1, z - 0.16, span, d, 0.18).all;
  slab.forEach((g) => { g.fill = lit(paint(IRONWORK.has(col) ? o.trim ?? 'greystone' : col), g.n); });
  scene.solid(slab, { outline: 0.6, crease: 0.35, meets: false });
  if (front) front.fill([[[a - x0, z - o.z - 0.16], [a - x0 + span, z - o.z - 0.16], [a - x0 + span, z - o.z - 0.16 - d * 0.9], [a - x0 + d * 0.3, z - o.z - 0.16 - d * 0.9]]], '#432b3c', 0, { thin: 0.2 });
  if (IRONWORK.has(col)) { // bars you can see through
    const c = col === 'iron' ? undefined : shade(paint(col), 0.45);
    const sheet = (p, q, n) => { const f = face([[...p, z], [...q, z], [...q, z + h], [...p, z + h]]), at2 = (k, v) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, z + v]; f.on.push({ segs: [...Array.from({ length: n + 1 }, (_, i) => [at2(i / n, 0), at2(i / n, h), 0]), [at2(0, 0.14), at2(1, 0.14), 0]], c, w: 0.3 }, { segs: [[at2(0, h), at2(1, h), 0]], c, w: 0.72 }); f.id = ++scene.count; f.sheet = true; scene.faces.push(f); };
    sheet([a, y1 + d], [a + span, y1 + d], Math.round(span / 0.42)); sheet([a + span, y1 + d], [a + span, y1], 2);
  } else {
    const f = extrude([[y1 + d - 0.12, z + 0.02], [y1 + d, z + 0.02], [y1 + d, z + h], [y1 + d - 0.12, z + h]], 'x', a, a + span), s = extrude([[a + span - 0.12, z + 0.02], [a + span, z + 0.02], [a + span, z + h], [a + span - 0.12, z + h]], 'y', y1, y1 + d);
    for (const g of [...f.all, ...s.all]) g.fill = lit(paint(col), g.n);
    const face0 = f.sides.find((g) => g.n[1] > 0.9);
    if (face0) face0.on.push({ segs: Array.from({ length: Math.round(span / 0.5) }, (_, i) => [[a + 0.3 + i * 0.5, y1 + d, z + 0.12], [a + 0.3 + i * 0.5, y1 + d, z + h - 0.16], 0]).filter((q) => q[0][0] < a + span - 0.1), c: shade(face0.fill, 0.42), w: 0.36 });
    scene.solid(f.all, { outline: 0.6, crease: 0.35, meets: false }); scene.solid(s.all, { outline: 0.6, crease: 0.35, meets: false });
  }
}

function awning(t, o, x0, x1, y, z) {
  if (o.awning === 'none') { return; }
  const a = x0 + 0.35, b = x1 - 0.35, f = extrude([[y, z], [y + 1.25, z - 0.72], [y + 1.25, z - 0.96], [y, z - 0.3]], 'x', a, b), c = paint(o.awning ?? 'tile');
  for (const g of f.all) g.fill = lit(c, g.n);
  const top = f.sides.find((g) => g.n[1] > 0.3 && g.n[2] > 0.3), lip = f.sides.find((g) => g.n[1] > 0.95), n = Math.max(3, Math.round((b - a) / 1.3)), step = (b - a) / n;
  const strip = Array.from({ length: n }, (_, i) => [a + step * i, a + step * (i + 0.5)]);
  top?.on.push({ polys: strip.map(([p, q]) => [[p, y, z], [q, y, z], [q, y + 1.25, z - 0.72], [p, y + 1.25, z - 0.72]]), fill: lit(paint('cream'), top.n) });
  lip?.on.push({ polys: strip.map(([p, q]) => [[p, y + 1.25, z - 0.72], [q, y + 1.25, z - 0.72], [q, y + 1.25, z - 0.96], [p, y + 1.25, z - 0.96]]), fill: lit(paint('cream'), lip.n) });
  t.scene.solid(f.all, { outline: 0.65, crease: 0.4, meets: false });
}

export { ngon, walled, capSlab, box4, lathe, texture };
