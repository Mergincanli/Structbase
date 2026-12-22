// The geometry behind the drawings: closed solids, seen from one fixed direction, painted from back to
// front. Nothing here knows about buildings. Because every wall and roof is a real surface in space,
// a tower cannot end up in front of the nave it stands behind, and a roof always has its far side.

/** Where the viewer stands: up, and out along both x and y. A face is seen when it leans this way. */
const VIEW = [1, 1, 1];
const C = Math.cos(Math.PI / 6), S = 0.5;
const TINY = 1e-4;

export const project = ([x, y, z]) => [(x - y) * C, (x + y) * S - z];

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const along = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

function normal(p) {
  const n = [0, 0, 0];
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length];
    n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]);
  }
  const l = Math.hypot(...n) || 1;
  return n.map((v) => v / l);
}

/**
 * A flat surface. `on` holds what is painted on it, in order: { polys, fill, ink } and { segs, w, c }.
 * @param more tag, fill, and `round` (faces of one round surface share a value, and no line parts them)
 */
export function face(p, more = {}) {
  const n = normal(p);
  return { p, n, k: dot(n, p[0]), on: [], ...more };
}

const turned = (p, out, more) => { const f = face(p, more); return dot(f.n, out) < 0 ? face([...p].reverse(), more) : f; };

// ---------------------------------------------------------------- shapes

const AXES = {
  x: { at: ([a, b], t) => [t, a, b], out: [1, 0, 0], flat: ([a, b]) => [0, a, b] },
  y: { at: ([a, b], t) => [a, t, b], out: [0, 1, 0], flat: ([a, b]) => [a, 0, b] },
  z: { at: ([a, b], t) => [a, b, t], out: [0, 0, 1], flat: ([a, b]) => [a, b, 0] },
};

/** An outline pushed along an axis: (y, z) along x, (x, z) along y, or (x, y) along z. Returns { near, far, sides }. */
export function extrude(outline, axis, from, to, { round = () => undefined } = {}) {
  const { at, out, flat } = AXES[axis];
  const area = outline.reduce((sum, [a, b], i) => { const [c, d] = outline[(i + 1) % outline.length]; return sum + a * d - c * b; }, 0);
  const near = turned(outline.map((q) => at(q, to)), out, { tag: 'near' });
  const far = turned(outline.map((q) => at(q, from)), out.map((v) => -v), { tag: 'far' });
  const sides = outline.map((q, i) => {
    const r = outline[(i + 1) % outline.length], turn = area > 0 ? 1 : -1;
    return turned([at(q, from), at(r, from), at(r, to), at(q, to)], flat([(r[1] - q[1]) * turn, (q[0] - r[0]) * turn]), { tag: i, round: round(i) });
  });
  return { near, far, sides, all: [near, far, ...sides] };
}

/** A block between two outlines of as many corners, one above the other. A top of one point makes a spire. */
export function frustum(low, z0, high, z1) {
  const mid = low.reduce((m, q) => [m[0] + q[0] / low.length, m[1] + q[1] / low.length], [0, 0]);
  const point = high.length === 1;
  const sides = low.map((q, i) => {
    const r = low[(i + 1) % low.length], h = high[point ? 0 : i], g = high[point ? 0 : (i + 1) % high.length];
    const p = [[...q, z0], [...r, z0], ...(point || Math.hypot(h[0] - g[0], h[1] - g[1]) < TINY ? [] : [[...g, z1]]), [...h, z1]];
    return turned(p, [(q[0] + r[0]) / 2 - mid[0], (q[1] + r[1]) / 2 - mid[1], 0], { tag: i });
  });
  const top = point ? null : turned(high.map((q) => [...q, z1]), [0, 0, 1], { tag: 'top' });
  const base = turned(low.map((q) => [...q, z0]), [0, 0, -1], { tag: 'base' });
  return { sides, top, base, all: [...sides, ...(top ? [top] : []), base] };
}

export const box = (x, y, z, w, d, h) => extrude([[x, y], [x + w, y], [x + w, y + d], [x, y + d]], 'z', z, z + h);

/** A turned shape: rings of [radius, height] around an upright axis. Eight sides or fewer keep their edges. */
export function lathe(cx, cy, rings, { sides = 18, turn = 0.5 } = {}) {
  const ring = ([r, z]) => Array.from({ length: sides }, (_, i) => { const a = ((i + turn) / sides) * Math.PI * 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a), z]; });
  const all = [], walls = [];
  for (let j = 0; j + 1 < rings.length; j++) {
    const [low, high] = [ring(rings[j]), ring(rings[j + 1])], sharp = rings[j][2];
    for (let i = 0; i < sides; i++) {
      const n = (i + 1) % sides, a = ((i + turn + 0.5) / sides) * Math.PI * 2;
      const lift = rings[j][0] - rings[j + 1][0], rise = rings[j + 1][1] - rings[j][1];
      const p = [low[i], low[n], high[n], high[i]].filter((q, k, l) => k === 0 || Math.hypot(...sub(q, l[k - 1])) > TINY).filter((q, k, l) => k < l.length - 1 || Math.hypot(...sub(q, l[0])) > TINY);
      if (p.length < 3) continue;
      const f = turned(p, [Math.cos(a) * rise, Math.sin(a) * rise, lift], { tag: i, ring: j, angle: a, round: sides > 8 ? 'r' : `s${i}`, sharp });
      all.push(f); walls.push(f);
    }
  }
  const last = rings.at(-1);
  const top = last[0] > TINY ? turned(ring(last), [0, 0, 1], { tag: 'top' }) : null;
  if (top) all.push(top);
  return { walls, top, all };
}

/** Moves every edge of a convex outline inwards (or outwards, when negative). */
export function inset(poly, by) {
  const area = poly.reduce((sum, [a, b], i) => { const [c, d] = poly[(i + 1) % poly.length]; return sum + a * d - c * b; }, 0);
  const t = area > 0 ? 1 : -1;
  const lines = poly.map((q, i) => {
    const r = poly[(i + 1) % poly.length], l = Math.hypot(r[0] - q[0], r[1] - q[1]), n = [(-(r[1] - q[1]) / l) * t, ((r[0] - q[0]) / l) * t];
    return { n, k: n[0] * q[0] + n[1] * q[1] + by };
  });
  return poly.map((_, i) => {
    const a = lines[(i + poly.length - 1) % poly.length], b = lines[i], det = a.n[0] * b.n[1] - a.n[1] * b.n[0];
    return [(a.k * b.n[1] - b.k * a.n[1]) / det, (a.n[0] * b.k - b.n[0] * a.k) / det];
  });
}

// ---------------------------------------------------------------- cutting

function cutPoly(p, n, k, side) {
  const out = [];
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length], da = (dot(n, a) - k) * side, db = (dot(n, b) - k) * side;
    if (da >= -TINY) out.push(a);
    if ((da > TINY && db < -TINY) || (da < -TINY && db > TINY)) out.push(along(a, b, da / (da - db)));
  }
  return out.length > 2 ? out : null;
}

/** A segment is [a, b, cuts, press]; bit 1 of cuts says a is a cut end, bit 2 that b is; press is how hard the pen leans on it. */
function cutSeg([a, b, cuts = 0, press], n, k, side) {
  const da = (dot(n, a) - k) * side, db = (dot(n, b) - k) * side;
  if (da >= -TINY && db >= -TINY) return [a, b, cuts, press];
  if (da <= TINY && db <= TINY) return null;
  const m = along(a, b, da / (da - db));
  return da > 0 ? [a, m, (cuts & 1) | 2, press] : [m, b, (cuts & 2) | 1, press];
}

const reach = (pts, n, k) => { let lo = Infinity, hi = -Infinity; for (const q of pts) { const d = dot(n, q) - k; if (d < lo) lo = d; if (d > hi) hi = d; } return [lo, hi]; };
const edges = (p) => p.map((a, i) => [a, p[(i + 1) % p.length], 0]);

function cutPaint(on, n, k, side) {
  const out = [];
  for (const m of on) {
    if (m.segs) { const segs = m.segs.map((g) => cutSeg(g, n, k, side)).filter(Boolean); if (segs.length) out.push({ ...m, segs }); continue; }
    const whole = [], parts = [], rims = [];
    for (const p of m.polys) {
      const [lo, hi] = reach(p, n, k);
      if ((side > 0 ? lo : -hi) >= -TINY) { whole.push(p); continue; }
      if ((side > 0 ? hi : -lo) <= TINY) continue;
      const q = cutPoly(p, n, k, side);
      if (q) { parts.push(q); if (m.ink) rims.push(...edges(p).map((g) => cutSeg(g, n, k, side)).filter(Boolean)); }
    }
    if (whole.length) out.push({ ...m, polys: whole });
    if (parts.length) out.push({ ...m, polys: parts, ink: 0, soft: false, shy: !m.thin });
    if (rims.length) out.push({ segs: rims, w: m.ink, c: m.c });
  }
  return out;
}

const cutFace = (f, n, k, side) => { const p = cutPoly(f.p, n, k, side); return p && { ...f, p, on: cutPaint(f.on, n, k, side) }; };

// ---------------------------------------------------------------- the scene

const key = (q) => q.map((v) => Math.round(v * 500)).join();
/** Between 0.86 and 1.16, the same for every piece of one line. */
const press = (p, q) => { const v = Math.sin((p[0] + q[0]) * 12.9 + (p[1] + q[1]) * 78.2 + (p[2] + q[2]) * 37.7) * 43758.5; return 0.86 + 0.3 * (v - Math.floor(v)); };

export class Scene {
  constructor() { this.faces = []; this.count = 0; this.stands = []; }

  /**
   * Adds a closed solid. Its outline gets a heavy line, the edges between two visible sides a light one.
   * @param options outline and crease: line weights, 0 for none; meets: false keeps small parts from drawing a seam where they touch others
   */
  solid(faces, { outline = 1, crease = 0.5, meets = true, ink } = {}) {
    const id = ++this.count, seen = (f) => dot(f.n, VIEW) > 1e-3, shared = new Map();
    for (const f of faces) for (let i = 0; i < f.p.length; i++) {
      const a = key(f.p[i]), b = key(f.p[(i + 1) % f.p.length]), e = a < b ? `${a}|${b}` : `${b}|${a}`;
      if (shared.has(e)) shared.get(e).push(f); else shared.set(e, [f]);
    }
    for (const f of faces) {
      if (!seen(f)) continue;
      const heavy = [], light = [];
      for (let i = 0; i < f.p.length; i++) {
        const p = f.p[i], q = f.p[(i + 1) % f.p.length], a = key(p), b = key(q), other = shared.get(a < b ? `${a}|${b}` : `${b}|${a}`).find((g) => g !== f);
        if (a === b) continue;
        if (!other || !seen(other)) heavy.push([p, q, 0, press(p, q)]);
        else if (dot(other.n, f.n) > 0.9999) continue;
        else if (!(f.round !== undefined && f.round === other.round && !(f.ring !== other.ring && (f.ring > other.ring ? f : other).sharp))) light.push([p, q, 0]);
      }
      if (heavy.length && outline) f.on.push({ segs: heavy, w: outline * (f.thin ?? 1), c: ink, pen: outline * (f.thin ?? 1) > 0.8 && f.round === undefined, heavy: true });
      if (light.length && crease) f.on.push({ segs: light, w: crease, c: ink, crease: true });
      this.faces.push(Object.assign(f, { id, meets }));
    }
    return this;
  }

  /** Lines or shapes without a body, such as railings and trees. They are sorted by the upright from `at` to their top, and never cut. */
  loose(at, on, p = null) {
    const stem = [at, [at[0], at[1], Math.max(at[2], ...(p ?? []).map((q) => q[2]))]];
    this.faces.push({ p: p ?? [at, at, at], n: [0.7071, 0.7071, 0], k: 0, at, stem, on, id: ++this.count, loose: true });
    return this;
  }

  /** Notes that something rests on `z` over a patch of ground, so a test can ask what holds it up. */
  stand(name, x0, y0, x1, y1, z, top) { this.stands.push({ name, x0, y0, x1, y1, z, top }); return this; }

  /** Where two solids run into each other, both get a line. */
  seams(w = 0.5) {
    const list = this.faces.filter((f) => f.meets && !f.loose);
    const span = list.map((f) => [0, 1, 2].map((i) => { let lo = Infinity, hi = -Infinity; for (const q of f.p) { lo = Math.min(lo, q[i]); hi = Math.max(hi, q[i]); } return [lo, hi]; }));
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const P = list[i], Q = list[j];
      if (P.id === Q.id || span[i].some(([lo, hi], a) => lo > span[j][a][1] + TINY || span[j][a][0] > hi + TINY)) continue;
      const D = cross(P.n, Q.n), l = dot(D, D);
      if (l < 1e-6) continue;
      const o = cross([Q.n[0] * P.k - P.n[0] * Q.k, Q.n[1] * P.k - P.n[1] * Q.k, Q.n[2] * P.k - P.n[2] * Q.k].map((v) => v / l), D);
      const stretch = (A, B) => {
        const ts = [];
        for (let e = 0; e < A.p.length; e++) {
          const a = A.p[e], b = A.p[(e + 1) % A.p.length], da = dot(B.n, a) - B.k + 1e-5, db = dot(B.n, b) - B.k + 1e-5;
          if ((da >= 0) !== (db >= 0)) ts.push(dot(sub(along(a, b, da / (da - db)), o), D) / l);
        }
        ts.sort((a, b) => a - b);
        return ts;
      };
      const a = stretch(P, Q), b = stretch(Q, P), segs = [];
      for (let m = 0; m + 1 < a.length; m += 2) for (let n = 0; n + 1 < b.length; n += 2) {
        const lo = Math.max(a[m], b[n]), hi = Math.min(a[m + 1], b[n + 1]);
        if ((hi - lo) * Math.sqrt(l) > 0.06) segs.push([lo, hi].map((t) => o.map((v, x) => v + D[x] * t)));
      }
      if (segs.length) for (const f of [P, Q]) f.on.push({ segs: segs.map(([p, q]) => [p, q, 0]), w, crease: true });
    }
    return this;
  }

  /** Every face, or piece of one, ordered from the farthest to the nearest. */
  sorted() { return order(this.faces); }
}

/** Splits space by the plane of one face after another; what lies behind each plane is painted first. */
function order(faces) {
  if (faces.length < 2) return faces;
  let best = null, score = Infinity;
  const tried = new Set(), flat = faces.filter((f) => !f.loose), step = Math.max(1, Math.floor(flat.length / 26));
  const weigh = (n, k, own) => {
    const id = `${n.map((v) => Math.round(v * 1000)).join()}|${Math.round(k * 500)}`;
    if (tried.has(id)) return;
    tried.add(id);
    let front = 0, back = 0, cuts = 0, on = 0;
    for (const f of faces) {
      const [lo, hi] = reach(f.loose ? f.stem : f.p, n, k);
      if (lo >= -TINY && hi <= TINY) on++; else if (lo >= -TINY) front++; else if (hi <= TINY) back++; else { cuts += f.loose ? 60 : 1; front++; back++; } // a tree cannot be cut, so a plane through its crown is the last resort
    }
    if (!own && (cuts || !front || !back)) return; // a box never cuts, or its pieces would call for new boxes without end
    if (own && !on) return;
    const s = cuts * 7 + Math.abs(front - back) * 0.35 - on * 0.4;
    if (s < score) { score = s; best = { n, k }; }
  };
  for (let i = 0; i < flat.length; i += step) weigh(flat[i].n, flat[i].k, true);
  if (score > 0) { // the sides of whole solids often part them without a cut
    const spans = new Map();
    for (const f of faces) {
      const s = spans.get(f.id) ?? spans.set(f.id, [Infinity, -Infinity, Infinity, -Infinity, Infinity, -Infinity]).get(f.id);
      for (const q of f.loose ? f.stem : f.p) for (let a = 0; a < 3; a++) { s[a * 2] = Math.min(s[a * 2], q[a]); s[a * 2 + 1] = Math.max(s[a * 2 + 1], q[a]); }
    }
    if (spans.size > 1) for (const s of [...spans.values()].slice(0, 40)) for (let a = 0; a < 6; a++) weigh([0, 1, 2].map((i) => +(i === a >> 1)), s[a], false);
  }
  if (!best) { // only loose things are left: nearest last
    return [...faces].sort((a, b) => dot(a.at ?? a.p[0], VIEW) - dot(b.at ?? b.p[0], VIEW));
  }
  const { n, k } = best, near = dot(n, VIEW) > 0, front = [], back = [], on = [];
  for (const f of faces) {
    const [lo, hi] = reach(f.loose ? f.stem : f.p, n, k);
    if (lo >= -TINY && hi <= TINY) (f.loose ? front : on).push(f);
    else if (lo >= -TINY) front.push(f);
    else if (hi <= TINY) back.push(f);
    else if (f.loose) (near ? front : back).push(f);
    else { const a = cutFace(f, n, k, 1), b = cutFace(f, n, k, -1); if (a) front.push(a); if (b) back.push(b); }
  }
  if (!on.length && (!front.length || !back.length)) return faces;
  const [first, last] = near ? [back, front] : [front, back];
  return [...order(first), ...on, ...order(last)];
}
