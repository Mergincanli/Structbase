// Roofs: the surfaces of each kind, what covers them, and everything that stands on them.
import { face, extrude, frustum, lathe, inset, box } from './solid.mjs';
import { paint, shade, light, lit } from './pen.mjs';
import { wall, windows, rect, texture, gableFraming } from './walls.mjs';

const key = (q) => q.map((v) => Math.round(v * 500)).join();

/** Gives roof surfaces a thickness, so eaves and verges read as edges and not as paper. */
export function shell(tops, t) {
  const down = (q) => [q[0], q[1], q[2] - t], count = new Map(), faces = [...tops];
  for (const f of tops) f.p.forEach((a, i) => { const b = f.p[(i + 1) % f.p.length], e = [key(a), key(b)].sort().join('|'); count.set(e, (count.get(e) ?? 0) + 1); });
  const mid = tops.flatMap((f) => f.p).reduce((m, q, _, l) => [m[0] + q[0] / l.length, m[1] + q[1] / l.length], [0, 0]);
  for (const f of tops) {
    faces.push(face(f.p.map(down).reverse(), { tag: 'under' }));
    f.p.forEach((a, i) => {
      const b = f.p[(i + 1) % f.p.length];
      if (count.get([key(a), key(b)].sort().join('|')) > 1) return;
      const s = face([a, down(a), down(b), b], { tag: 'verge' }), out = [(a[0] + b[0]) / 2 - mid[0], (a[1] + b[1]) / 2 - mid[1]];
      faces.push(s.n[0] * out[0] + s.n[1] * out[1] < 0 ? face([a, b, down(b), down(a)], { tag: 'verge' }) : s);
    });
  }
  return faces;
}

const up = (p, tag) => { const f = face(p, { tag }); return f.n[2] < 0 ? face([...p].reverse(), { tag }) : f; };

/** How the slope climbs from eave (0) to ridge (1), as [way in, way up]. */
const CLIMB = {
  plain: [[0, 0], [1, 1]], gambrel: [[0, 0], [0.34, 0.64], [1, 1]], flare: [[0, 0], [0.26, 0.15], [1, 1]],
  hoop: [[0, 0], [0.08, 0.36], [0.24, 0.65], [0.5, 0.88], [0.76, 0.98], [1, 1]],
};

/**
 * A roof with a ridge. `cross` runs over the slopes from a0 to a1, `along` follows the ridge from b0 to b1.
 * @param clip 0 for a full gable, or how far up the near gable is cut back by a small hip
 */
export function ridged({ axis, a0, a1, b0, b1, H, r, climb = 'plain', e, near, far, t, clip = 0, ridge = 0.5 }) {
  const steps = CLIMB[climb], am = a0 + (a1 - a0) * ridge, at = axis === 'x' ? (a, b, z) => [b, a, z] : (a, b, z) => [a, b, z];
  const side = (edge) => steps.map(([i, h]) => [edge + (am - edge) * i, H + r * h]);
  const right = side(a1), left = side(a0);
  const eave = ([a, z], [c, y], by) => { const k = Math.min(1.4, Math.abs((y - z) / (c - a))); return [a + by, z - Math.abs(by) * k]; };
  const lift = (z) => z + t, outer = (line, by) => [eave(line[0], line[1], by), ...line.slice(1)];
  const R = outer(right, e), L = outer(left, -e), B0 = b0 - far, B1 = b1 + near, tops = [], T = lift(H + r);
  const round = climb === 'hoop';
  if (clip && steps.length === 2) {
    const zc = H + r * clip, ar = a1 + (am - a1) * clip, al = a0 + (am - a0) * clip, back = Math.min((b1 - b0) * 0.45, (a1 - a0) * 0.5 * (1 - clip) * 1.1);
    const tip = at(am, b1 - back, T), cr = at(ar, B1, lift(zc)), cl = at(al, B1, lift(zc));
    tops.push(up([at(R[0][0], B0, lift(R[0][1])), at(R[0][0], B1, lift(R[0][1])), cr, tip, at(am, B0, T)], 'right'), up([at(L[0][0], B0, lift(L[0][1])), at(L[0][0], B1, lift(L[0][1])), cl, tip, at(am, B0, T)], 'left'), up([cl, cr, tip], 'hip'));
  } else for (const [line, tag] of [[R, 'right'], [L, 'left']]) for (let i = 0; i + 1 < line.length; i++) {
    const [p, q] = [line[i], line[i + 1]], f = up([at(p[0], B0, lift(p[1])), at(p[0], B1, lift(p[1])), at(q[0], B1, lift(q[1])), at(q[0], B0, lift(q[1]))], tag);
    if (round) f.round = 'hoop';
    f.step = i;
    tops.push(f);
  }
  const outline = [...right, ...left.slice(0, -1).reverse()];
  const height = (a) => { const s = a > am ? right : left, d = Math.min(1, Math.max(0, a > am ? (a1 - a) / (a1 - am) : (a - a0) / (am - a0))); for (let i = 0; i + 1 < steps.length; i++) if (d <= steps[i + 1][0]) { const k = (d - steps[i][0]) / (steps[i + 1][0] - steps[i][0]); return s[i][1] + (s[i + 1][1] - s[i][1]) * k; } return H + r; };
  // where the gable wall ends, cut or not
  const gable = clip && steps.length === 2 ? [[a1, H], [a1 + (am - a1) * clip, H + r * clip], [a0 + (am - a0) * clip, H + r * clip], [a0, H]] : outline;
  return { tops, outline, gable, height, am };
}

/** Four slopes over a rectangle; the ridge follows the longer side. */
export function hipped({ x0, x1, y0, y1, H, r, e, t, run }) {
  const w = x1 - x0, d = y1 - y0, wide = w >= d, half = Math.min(w, d) / 2, go = Math.min(run ?? half, Math.max(w, d) / 2), k = (r / half) * e * 0.8, z = H - k + t, T = H + r + t;
  const A = [x0 - e, y1 + e, z], B = [x1 + e, y1 + e, z], D = [x1 + e, y0 - e, z], E = [x0 - e, y0 - e, z], xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
  const p = wide ? [x0 + go, ym, T] : [xm, y1 - go, T], q = wide ? [x1 - go, ym, T] : [xm, y0 + go, T], one = Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.05;
  const tops = one ? [up([A, B, p], 'front'), up([B, D, p], 'right'), up([D, E, p], 'back'), up([E, A, p], 'left')]
    : wide ? [up([A, B, q, p], 'front'), up([B, D, q], 'right'), up([D, E, p, q], 'back'), up([E, A, p], 'left')] : [up([A, B, p], 'front'), up([B, D, q, p], 'right'), up([D, E, q], 'back'), up([E, A, p, q], 'left')];
  const height = (x, y) => H + r * Math.min(1, Math.min(wide ? (x - x0) / go : (x - x0) / half, wide ? (x1 - x) / go : (x1 - x) / half, wide ? (y - y0) / half : (y - y0) / go, wide ? (y1 - y) / half : (y1 - y) / go));
  return { tops, height };
}

// ---------------------------------------------------------------- what covers a slope

const COVER = { tile: ['tile', 'browntile', 'orangetile', 'blacktile', 'palmtile', 'glaze'], slate: ['slate', 'darkslate', 'greenslate', 'slab', 'schist', 'stoneslate'], metal: ['copper', 'newcopper', 'zinc', 'lead', 'steel', 'redsteel', 'greensteel', 'gold', 'iron', 'blacksteel'], straw: ['thatch', 'reed'], wood: ['shingle', 'timber', 'tar', 'greyoak'], glass: ['glass'], turf: ['turf'] };
export const coverOf = (c) => Object.keys(COVER).find((k) => COVER[k].includes(c)) ?? 'metal';

/** Marks courses, seams or straw on a slope, a few at a time. */
export function cover(f, name, rand, { kind = coverOf(name), quiet = 1 } = {}) {
  const c = f.fill, dark = shade(c, 0.34), n = f.n, p = f.p;
  // the lowest edge is the eave; u runs along it and v up the slope
  let best = 0;
  p.forEach((q, i) => { const r = p[(i + 1) % p.length], s = p[best], t = p[(best + 1) % p.length]; if (q[2] + r[2] < s[2] + t[2] - 1e-6) best = i; });
  const a = p[best], b = p[(best + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), U = b.map((v, i) => (v - a[i]) / l);
  let V = [n[1] * U[2] - n[2] * U[1], n[2] * U[0] - n[0] * U[2], n[0] * U[1] - n[1] * U[0]];
  if (V[2] < 0) V = V.map((v) => -v);
  const flat = p.map((q) => { const d = q.map((v, i) => v - a[i]); return [d[0] * U[0] + d[1] * U[1] + d[2] * U[2], d[0] * V[0] + d[1] * V[1] + d[2] * V[2]]; });
  const at = (u, v) => a.map((q, i) => q + U[i] * u + V[i] * v), top = Math.max(...flat.map((q) => q[1])), lo = Math.min(...flat.map((q) => q[0])), hi = Math.max(...flat.map((q) => q[0]));
  const span = (axis, k) => { const s = []; flat.forEach((q, i) => { const r = flat[(i + 1) % flat.length]; if ((q[axis] > k) !== (r[axis] > k)) s.push(q[1 - axis] + ((k - q[axis]) / (r[axis] - q[axis])) * (r[1 - axis] - q[1 - axis])); }); return s.length ? [Math.min(...s), Math.max(...s)] : null; };
  const segs = [], add = (u, v, x, y) => segs.push([at(u, v), at(x, y), 0]), area = (hi - lo) * top;
  // here and there a tile, a sheet or a tuft that has aged differently
  if (area > 12 && kind !== 'glass' && kind !== 'straw' && kind !== 'turf') {
    const pale = [], dim = [], row = kind === 'wood' ? 0.7 : 0.62;
    for (let i = 0; i < Math.min(26, area * 0.13); i++) {
      const v = row * Math.floor((rand() * (top - row)) / row), s = span(1, v + row * 0.5), w = kind === 'metal' ? 0.5 : 0.5 + Math.floor(rand() * 3) * 0.42, h = kind === 'metal' ? Math.min(top - v, 1 + rand() * top * 0.4) : row;
      if (!s || s[1] - s[0] < w + 0.4) continue;
      const u = s[0] + 0.2 + rand() * (s[1] - s[0] - w - 0.4), t = span(1, v + h - 0.05);
      if (!t || u < t[0] || u + w > t[1]) continue;
      (rand() < 0.5 ? pale : dim).push([at(u, v), at(u + w, v), at(u + w, v + h), at(u, v + h)]);
    }
    if (pale.length) f.on.push({ polys: pale, fill: light(c, 0.13), ink: 0 });
    if (dim.length) f.on.push({ polys: dim, fill: shade(c, 0.12), ink: 0 });
  }
  if (kind === 'metal') { const step = Math.max(0.9, (hi - lo) / 14); for (let u = lo + step; u < hi - 0.2; u += step) { const s = span(0, u); if (s && s[1] - s[0] > 0.4) add(u, s[0], u, s[1]); } }
  else if (kind === 'glass') { for (let u = lo + 0.9; u < hi - 0.2; u += 0.9) { const s = span(0, u); if (s) add(u, s[0], u, s[1]); } for (let v = 1.4; v < top - 0.3; v += 1.4) { const s = span(1, v); if (s) add(s[0], v, s[1], v); } }
  else if (kind === 'straw') {
    for (let i = 0; i < area * 0.5 * quiet; i++) { const v = rand() * (top - 0.8) + 0.1, s = span(1, v), h = 0.4 + rand() * 0.6; if (!s) continue; const u = s[0] + 0.3 + rand() * (s[1] - s[0] - 0.6), z = span(0, u); if (z && v + h < z[1]) add(u, v, u + (rand() - 0.5) * 0.16, v + h); }
    const s = span(1, top - 0.75); if (s && s[1] - s[0] > 3) for (let u = s[0]; u < s[1] - 0.4; u += 0.8) { add(u, top - 0.7, u + 0.4, top - 1); add(u + 0.4, top - 1, Math.min(s[1], u + 0.8), top - 0.7); }
  } else if (kind === 'turf') for (let i = 0; i < area * 0.35; i++) { const v = rand() * (top - 0.5), s = span(1, v); if (!s) continue; const u = s[0] + 0.3 + rand() * (s[1] - s[0] - 0.6); add(u, v, u - 0.14, v + 0.36); add(u + 0.1, v, u + 0.12, v + 0.42); }
  else {
    const row = kind === 'wood' ? 0.7 : 0.62;
    for (let v = row; v < top - 0.25; v += row) {
      const s = span(1, v);
      if (!s) continue;
      for (let u = s[0] + rand() * 1.8; u < s[1] - 0.3;) {
        const run = 0.6 + rand() * 2.4, end = Math.min(s[1] - 0.05, u + run);
        if (rand() < 0.5 * quiet) {
          add(u, v, end, v);
          if (kind !== 'wood' || rand() < 0.5) for (let j = u + 0.42; j < end - 0.1; j += kind === 'slate' ? 0.62 : 0.5) if (rand() < 0.62) add(j, v, j, v - row * (kind === 'tile' ? 0.55 : 0.8));
        }
        u = end + 0.3 + rand() * 1.4;
      }
    }
  }
  if (segs.length) f.on.push({ segs, c: dark, w: kind === 'metal' ? 0.34 : 0.27 });
}

/** Colours the parts of a roof and covers its slopes. */
export function dress(faces, o, rand) {
  const top = paint(o.top), rim = paint(o.rim ?? (['thatch', 'reed', 'turf'].includes(o.top) ? shade(top, 0.25) : shade(top, 0.3)));
  for (const f of faces) {
    if (f.tag === 'verge') f.fill = lit(rim, f.n);
    else if (f.tag === 'under') f.fill = shade(rim, 0.42);
    else { f.fill = lit(top, f.n); if (f.n[0] + f.n[1] + f.n[2] > 0.02) cover(f, o.top, rand, { kind: o.cover, quiet: o.quiet ?? 1 }); }
  }
  return faces;
}

// ---------------------------------------------------------------- domes and spires

/** Outlines from foot to tip: [share of the radius, share of the height, sharp edge]. */
export const TURNED = {
  dome: [[1, 0], [0.98, 0.2], [0.9, 0.42], [0.75, 0.64], [0.52, 0.83], [0.26, 0.95], [0, 1]],
  onion: [[0.72, 0], [1, 0.1], [1.12, 0.22], [1.08, 0.34], [0.86, 0.47], [0.52, 0.58], [0.28, 0.69], [0.13, 0.82], [0.04, 1]],
  bulb: [[0.8, 0], [1.02, 0.08], [1.08, 0.18], [0.95, 0.3], [0.6, 0.38], [0.4, 0.42, 1], [0.4, 0.56], [0.52, 0.58, 1], [0.56, 0.66], [0.36, 0.76], [0.12, 0.86], [0.03, 1]],
  bell: [[1.06, 0], [1, 0.1], [0.86, 0.26], [0.62, 0.4], [0.42, 0.5], [0.4, 0.52, 1], [0.4, 0.68], [0.5, 0.7, 1], [0.32, 0.82], [0.08, 0.94], [0.02, 1]],
  helmet: [[1, 0], [1.02, 0.16], [0.94, 0.36], [0.66, 0.54], [0.32, 0.66], [0.12, 0.8], [0.03, 1]],
  cone: [[1.12, 0], [0, 1]], needle: [[1.14, 0], [0.76, 0.12, 1], [0, 1]], ogee: [[1.08, 0], [0.92, 0.14], [0.66, 0.3], [0.4, 0.46], [0.2, 0.64], [0.08, 0.82], [0, 1]],
};
TURNED.bellcap = TURNED.bell; // the name "bell" also belongs to a show gable

/** A turned roof on a square, round or eight-sided base, in three flat tones like a cel. */
export function turnedRoof(scene, o, cx, cy, z, R, h, kind, { sides = 16, colour = o.top, rand } = {}) {
  const c = paint(colour), q = lathe(cx, cy, TURNED[kind].map(([r, v, s]) => [R * r, z + h * v, s]), { sides, turn: sides === 4 ? 0.5 : sides === 8 ? 0.5 : 0.5 });
  for (const f of q.all) {
    const s = f.n[0] * -0.35 + f.n[1] * 0.72 + f.n[2] * 0.6;
    f.fill = sides <= 8 ? lit(c, f.n) : s > 0.74 ? light(c, 0.16) : s > 0.08 ? c : shade(c, 0.24);
  }
  // ribs
  if (o.ribs !== 'none' && kind !== 'cone' && kind !== 'needle') for (const f of q.walls) if (sides > 8 && f.tag % (sides > 14 ? 2 : 3) === 0) { const p = f.p; if (p.length === 4) f.on.push({ segs: [[p[0], p[3], 0]], c: shade(f.fill, 0.36), w: 0.3 }); }
  if (['cone', 'needle', 'ogee'].includes(kind)) for (const f of q.walls) if (sides > 8 && f.tag % 3 === 0 && f.p.length > 2) f.on.push({ segs: [[f.p[0].map((v, i) => v + (f.p.at(-1)[i] - v) * 0.06), f.p[0].map((v, i) => v + (f.p.at(-1)[i] - v) * 0.55), 0]], c: shade(f.fill, 0.36), w: 0.27 });
  if (kind === 'cone' && rand && ['tile', 'slate', 'wood'].includes(coverOf(o.top))) for (const f of q.walls) for (const v of [0.12, 0.27, 0.42, 0.57, 0.72]) if (rand() < 0.42) { // courses
    const at = (k, u) => f.p[0].map((_, i) => { const lo = f.p[0][i] + (f.p[1][i] - f.p[0][i]) * k; return lo + (f.p.at(-1)[i] - lo) * (v + u); });
    f.on.push({ segs: [[at(0.1, 0), at(0.9, 0), 0]], c: shade(f.fill, 0.34), w: 0.28 });
  }
  scene.solid(q.all, { crease: 0.42 });
  finial(scene, cx, cy, z + h, o);
}

/** A rod with a ball, a cross, a star or a flag, or nothing. */
export function finial(scene, x, y, z, o, size = 1) {
  const kind = o.tip ?? 'rod';
  if (kind === 'none') return;
  const s = size * (o.tipk ?? 1), on = [], e = [0.707, -0.707];
  const at = (u, v) => [x + e[0] * u * s, y + e[1] * u * s, z + v * s];
  on.push({ segs: [[at(0, -0.15), at(0, kind === 'rod' ? 1 : 1.6), 0]], w: 0.62 });
  const ball = (v, r) => ({ polys: [Array.from({ length: 8 }, (_, i) => at(r * Math.cos((i * Math.PI) / 4) * 1.15, v + r * Math.sin((i * Math.PI) / 4)))], fill: paint(o.tipCol ?? 'gold'), ink: 0.3, soft: true });
  if (kind !== 'rod' || o.gild) on.push(ball(0.45, 0.3));
  if (kind === 'cross') on.push({ segs: [[at(-0.36, 1.2), at(0.36, 1.2), 0]], w: 0.62 });
  if (kind === 'cross3') on.push({ segs: [[at(-0.4, 1.15), at(0.4, 1.15), 0], [at(-0.22, 1.4), at(0.22, 1.4), 0], [at(-0.22, 0.94), at(0.22, 0.8), 0]], w: 0.55 });
  if (kind === 'star') on.push({ polys: [Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.3 : 0.75; return at(r * Math.cos(a), 1.7 + r * Math.sin(a)); })], fill: paint('gold'), ink: 0.34 });
  if (kind === 'flag') on.push({ polys: [[at(0, 1.6), at(1.3, 1.45), at(0.95, 1.15), at(1.3, 0.85), at(0, 0.95)]], fill: paint(o.flag ?? 'tile'), ink: 0.34 });
  if (kind === 'cock') on.push({ polys: [[at(-0.5, 1.75), at(-0.1, 1.55), at(0.3, 1.6), at(0.55, 1.95), at(0.6, 1.65), at(0.3, 1.3), at(-0.2, 1.3)]], fill: paint('gold'), ink: 0.34 });
  scene.loose([x, y, z], on, [at(-0.5, 0), at(0.5, 0), at(0, 1.6)]);
}

// ---------------------------------------------------------------- things on a roof

/**
 * A dormer: a small house that runs back into the slope.
 * @param dir 'front' looks along y, 'side' along x
 * @param height the roof's height above a point
 */
export function dormer(scene, o, { x, y, w, h, dir = 'front', height, rand, kind = 'gable', col }) {
  const f = dir === 'front', at = f ? (u, v, b) => [x - w / 2 + u, y - b, v] : (u, v, b) => [x - b, y + w / 2 - u, v];
  const z = height(x, y) - 0.05, c = paint(col ?? o.dormCol ?? 'cream'), rr = kind === 'shed' || kind === 'flat' ? 0.25 : kind === 'arch' ? w * 0.32 : w * 0.5;
  let deep = 0, last = -Infinity; // it runs back until the slope swallows it, or as far as the ridge
  for (const goal = z + h + rr + 0.2; deep < 8; deep += 0.1) { const s = f ? height(x, y - deep) : height(x - deep, y); if (s < last - 1e-6 || s >= goal) break; last = s; }
  const edge = kind === 'arch' ? [[w, h], [w * 0.85, h + rr * 0.7], [w * 0.5, h + rr], [w * 0.15, h + rr * 0.7], [0, h]] : kind === 'gable' ? [[w, h], [w / 2, h + rr], [0, h]] : [[w, h], [0, h]];
  const front = face([[0, 0], [w, 0], ...edge].map(([u, v]) => at(u, z + v, 0)));
  const cheek = face(f ? [at(w, z, 0), at(w, z, deep), at(w, z + h, deep), at(w, z + h, 0)] : [at(0, z, 0), at(0, z, deep), at(0, z + h, deep), at(0, z + h, 0)]);
  const walls = [front, cheek].map((g) => (g.n[0] + g.n[1] < 0 ? face([...g.p].reverse()) : g));
  walls.forEach((g) => { g.fill = lit(c, g.n); });
  const wl = wall(f ? [x - w / 2, y] : [x, y + w / 2], f ? [x + w / 2, y] : [x, y - w / 2], z, walls[0], rand);
  const ww = w * 0.52, wh = h * 0.74;
  windows(wl, kind === 'arch' ? 'arch' : 'sash', [[(w - ww) / 2, h * 0.16, ww, wh + (kind === 'arch' ? rr * 0.5 : 0)]], { frame: o.frame, sill: 'none' });
  scene.solid(walls, { outline: 0.6, crease: 0.4 });
  const e = 0.16, t = 0.14, top = [];
  if (kind === 'gable') { const k = rr / (w / 2); top.push(up([at(w + e, z + h - e * k + t, -e), at(w + e, z + h - e * k + t, deep), at(w / 2, z + h + rr + t, deep), at(w / 2, z + h + rr + t, -e)], 'a'), up([at(-e, z + h - e * k + t, -e), at(-e, z + h - e * k + t, deep), at(w / 2, z + h + rr + t, deep), at(w / 2, z + h + rr + t, -e)], 'b')); }
  else if (kind === 'arch') { const r = [[w + e, h - 0.05], ...edge.slice(1, -1), [-e, h - 0.05]]; for (let i = 0; i + 1 < r.length; i++) { const q = up([at(r[i][0], z + r[i][1] + t, -e), at(r[i][0], z + r[i][1] + t, deep), at(r[i + 1][0], z + r[i + 1][1] + t, deep), at(r[i + 1][0], z + r[i + 1][1] + t, -e)], i); q.round = 'a'; top.push(q); } }
  else if (kind === 'hip') top.push(up([at(-e, z + h + t, -e), at(w + e, z + h + t, -e), at(w / 2, z + h + rr + t, w * 0.5)], 'f'), up([at(w + e, z + h + t, -e), at(w + e, z + h + t, deep), at(w / 2, z + h + rr + t, deep), at(w / 2, z + h + rr + t, w * 0.5)], 'a'), up([at(-e, z + h + t, -e), at(-e, z + h + t, deep), at(w / 2, z + h + rr + t, deep), at(w / 2, z + h + rr + t, w * 0.5)], 'b'));
  else top.push(up([at(-e, z + h + t, -e), at(w + e, z + h + t, -e), at(w + e, z + h + t + deep * 0.13, deep), at(-e, z + h + t + deep * 0.13, deep)], 'a'));
  const roof = shell(top, t), tc = paint(o.dormTop ?? o.top);
  roof.forEach((g) => { g.fill = g.tag === 'verge' ? shade(lit(tc, g.n), 0.2) : g.tag === 'under' ? shade(tc, 0.4) : lit(tc, g.n); });
  scene.solid(roof, { outline: 0.55, crease: 0.36 });
}

/** A chimney with a cap and pots, standing on the slope at (x, y). */
export function chimney(scene, o, { x, y, z, h, w = 0.95, d = 0.75, pots = 2, col, rand }) {
  const c = paint(col ?? o.chimCol ?? 'brick'), stack = box(x - w / 2, y - d / 2, z, w, d, h).all;
  for (const f of stack) f.fill = lit(c, f.n);
  scene.solid(stack, { outline: 0.75, crease: 0.45 });
  const cap = box(x - w / 2 - 0.12, y - d / 2 - 0.12, z + h, w + 0.24, d + 0.24, 0.22).all;
  for (const f of cap) f.fill = lit(light(c, 0.18), f.n);
  scene.solid(cap, { outline: 0.6, crease: 0.35, meets: false });
  for (let i = 0; i < pots; i++) {
    const q = lathe(x + (pots > 1 ? (i / (pots - 1) - 0.5) * (w - 0.3) : 0), y, [[0.15, z + h + 0.22], [0.12, z + h + 0.62 + rand() * 0.16]], { sides: 6 }).all;
    for (const f of q) f.fill = f.tag === 'top' ? '#4a3a33' : lit(paint(o.potCol ?? 'terracotta'), f.n);
    scene.solid(q, { outline: 0.45, crease: 0, meets: false });
  }
}

/** Round lumps that read as one shape: a line round the whole, none between the parts. */
export function lumps(at, list, fill, rand, { ink = 0.7, c } = {}) {
  const polys = list.map(([u, v, r, q = 1]) => { const turn = rand() * 3; return Array.from({ length: 8 }, (_, i) => { const a = turn + (i * Math.PI) / 4, k = r * (1.02 + (rand() - 0.5) * 0.16); return at(u + Math.cos(a) * k, v + Math.sin(a) * k * q); }); });
  return [{ polys, fill, ink: ink * 2, c, soft: true }, { polys, fill, soft: true }];
}

/** Smoke from a chimney, as a comic draws it. */
export function smoke(scene, x, y, z, rand, k = 1) {
  const at = (u, v) => [x + 0.577 * u * k, y - 0.577 * u * k, z + v * k];
  scene.loose([x, y, z], [...lumps(at, [[0.1, 0.35, 0.22], [0.45, 0.85, 0.36], [1, 1.4, 0.5], [1.75, 1.85, 0.62], [2.55, 2.35, 0.46]], '#f4ecda', rand, { ink: 0.2, c: '#8b7b6b' })], [at(-0.5, 0), at(3.2, 0), at(3, 2.9)]);
}

export { up, extrude, frustum, inset, box, rect, texture, gableFraming };
