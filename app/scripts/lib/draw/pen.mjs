// The hand that draws: colours, a slight wobble in every line, outlines that swell and thin like ink
// from a nib, and the SVG that comes out.
import { project } from './solid.mjs';

export const INK = '#2d1d14';

export const PAINT = {
  brick: '#b85c42', darkbrick: '#8a4437', clinker: '#6d4239', orangebrick: '#c9764a', yellowbrick: '#d6b16c', pinkbrick: '#cb8c74', greybrick: '#a39a8c',
  stone: '#d9c9a5', limestone: '#e7dcc0', sandstone: '#d0ac76', redsand: '#c28670', greystone: '#aba698', schist: '#868b8c', granite: '#97948c', darkstone: '#77736c', lava: '#5d5852',
  greensand: '#adae92', honey: '#dcb673', white: '#f4eede', cream: '#efdfba', ochre: '#dcaa56', yellow: '#e6c46e', pink: '#e0ab98', salmon: '#dc9c80', blue: '#94b3bb', paleblue: '#bccfcb', deepblue: '#5f8396',
  green: '#88a37a', palegreen: '#bcc7a2', greengrey: '#a9b19a', stucco: '#dfd2b4', buff: '#dbc293', concrete: '#c0bbad', render: '#d8c9a9', redwash: '#bb6048', oxblood: '#8b4336', falun: '#a4483a', terracotta: '#c87a55',
  timber: '#a1744a', oak: '#6f4c33', greyoak: '#a89f90', log: '#a37750', darklog: '#6b4e3a', tar: '#4d443d', steel: '#717f7d', redsteel: '#a85445', greensteel: '#769484', blacksteel: '#4c5152',
  slate: '#66727a', darkslate: '#525c65', greenslate: '#76857b', tile: '#b9573a', browntile: '#94563e', orangetile: '#cf7649', blacktile: '#5b5450', palmtile: '#d39a63', copper: '#76aa94', newcopper: '#a9744f', zinc: '#a3adad', lead: '#929b9d', thatch: '#bfa468', reed: '#a99565',
  shingle: '#958b7b', slab: '#979389', stoneslate: '#b49c6d', turf: '#93a262', glaze: '#6b9566', glass: '#9fbbbd', dark: '#4e4741', water: '#93b9b4', leaf: '#8c9f60', pine: '#667d57', cypress: '#5d7353', earth: '#c9a878', sand: '#dcc190', grass: '#b7b77e', snow: '#efece2', setts: '#cfc0a0', paving: '#e4d6b6',
  gold: '#dba93f', black: '#443931', iron: '#53585a', mauve: '#ab8c98', azulejo: '#7fa3b8', rose: '#cf8f85', violet: '#9a8aa6', teal: '#6d9a98',
};
export const paint = (c) => { const v = PAINT[c] ?? (typeof c === 'string' && c.startsWith('#') ? c : null); if (!v) throw new Error(`Unknown colour "${c}"`); return v; };

export function mix(a, b, t) {
  const n = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [n(a), n(b)];
  return `#${x.map((v, i) => Math.max(0, Math.min(255, Math.round(v + (y[i] - v) * t))).toString(16).padStart(2, '0')).join('')}`;
}
export const shade = (c, t) => mix(c, '#432b3c', t);
export const light = (c, t) => mix(c, '#fff8e4', t);

/** The sun stands left of the viewer and high up: fronts are lit, right-hand sides lie in shade. */
export function lit(c, n) {
  const sun = (n[0] * -0.35 + n[1] * 0.72 + n[2] * 0.95) / 1.24;
  return sun > 0.55 ? light(c, Math.min(0.16, (sun - 0.55) * 0.4)) : shade(c, Math.min(0.3, (0.55 - sun) * 0.33));
}

export function seeded(text) {
  let h = 2166136261;
  for (const ch of text) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- on paper

const FINE = 30; // a drawing is about a thousand units wide; coordinates are whole numbers

export class Paper {
  /** @param unit the size of the nib: 1 for a drawing about 34 m across */
  constructor(rand, unit) {
    this.rand = rand; this.unit = unit; this.fine = FINE / unit; this.out = [];
    const r = () => rand() * Math.PI * 2;
    this.waves = [r(), r(), r(), r()];
  }

  /** The same place always wobbles the same way, so nothing comes apart. */
  hand([x, y]) {
    const u = this.unit, [a, b, c, d] = this.waves;
    return [
      x + u * (0.13 * Math.sin(y / (3.1 * u) + a) + 0.035 * Math.sin(x / (0.75 * u) + y / (0.9 * u) + b)),
      y + u * (0.13 * Math.sin(x / (3.6 * u) + c) + 0.035 * Math.sin(y / (0.7 * u) - x / (0.95 * u) + d)),
    ];
  }

  /** Long lines get points in between, so that they bend a little. */
  line(pts, close) {
    const out = [], long = 3.4 * this.unit, n = close ? pts.length : pts.length - 1;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], k = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / long));
      for (let j = 0; j < k; j++) out.push(this.hand([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]));
    }
    if (!close) out.push(this.hand(pts.at(-1)));
    return out;
  }

  path(pts, close) {
    const FINE = this.fine;
    let [x, y] = pts[0].map((v) => Math.round(v * FINE)), d = `M${x} ${y}`, first = true;
    for (const q of pts.slice(1)) {
      const X = Math.round(q[0] * FINE), Y = Math.round(q[1] * FINE), dx = X - x, dy = Y - y;
      if (!dx && !dy) continue;
      d += `${first ? 'l' : dx < 0 ? '' : ' '}${dx}${dy < 0 ? '' : ' '}${dy}`;
      first = false; x = X; y = Y;
    }
    return close ? `${d}z` : d;
  }

  /** A closed shape without corners, running through the middles of its sides. */
  soft(pts) {
    const FINE = this.fine, R = (v) => Math.round(v * FINE), n = pts.length, mid = pts.map((q, i) => [(q[0] + pts[(i + 1) % n][0]) / 2, (q[1] + pts[(i + 1) % n][1]) / 2]);
    let x = R(mid[n - 1][0]), y = R(mid[n - 1][1]), d = `M${x} ${y}q`;
    pts.forEach((q, i) => {
      const v = [R(q[0]) - x, R(q[1]) - y, R(mid[i][0]) - x, R(mid[i][1]) - y];
      d += v.map((t, k) => (i + k === 0 || t < 0 ? '' : ' ') + t).join('');
      x = R(mid[i][0]); y = R(mid[i][1]);
    });
    return `${d}z`;
  }

  /** An inked line: thin where the nib lands and lifts, full in between, with a little run past the corner. */
  stroke([p, q, cuts, press = 1], w) {
    const u = this.unit, over = 0.09 * u, l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, e = [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
    const a = cuts & 1 ? p : [p[0] - e[0] * over, p[1] - e[1] * over], b = cuts & 2 ? q : [q[0] + e[0] * over, q[1] + e[1] * over];
    const mid = this.line([a, b], false), n = mid.length === 2 ? [mid[0], [(mid[0][0] + mid[1][0]) / 2, (mid[0][1] + mid[1][1]) / 2], mid[1]] : mid;
    const full = w * u * press, left = [], right = [];
    n.forEach((c, i) => {
      const t = i / (n.length - 1), h = (full / 2) * (t < 0.5 && cuts & 1 ? 1 : t > 0.5 && cuts & 2 ? 1 : 0.5 + 0.5 * Math.sin(Math.PI * Math.min(1, Math.max(0, t * 0.9 + 0.05))) ** 0.6);
      left.push([c[0] - e[1] * h, c[1] + e[0] * h]); right.unshift([c[0] + e[1] * h, c[1] - e[0] * h]);
    });
    return this.path([...left, ...right], true);
  }

  add(d, fill, ink = 0, c = INK, thin = 0) {
    const w = Math.max(ink ? 1 : 0, Math.round(ink * this.fine)), last = this.out.at(-1);
    if (last && last.fill === fill && last.w === w && last.c === c && !thin && !last.thin && (fill === 'none' || !w || last.self)) last.d += d;
    else this.out.push({ d, fill, w, c, thin, self: c === fill });
  }

  svg([x0, y0, x1, y1], under = '') {
    const vb = [x0, y0, x1 - x0, y1 - y0].map((n) => Math.round(n * this.fine)).join(' ');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none" stroke="${INK}" stroke-width="0" stroke-linejoin="round" stroke-linecap="round">${under}${this.marks()}</svg>`;
  }

  marks() {
    return this.out.map((o) => `<path d="${o.d}"${o.fill === 'none' ? '' : ` fill="${o.fill}"`}${o.thin ? ` fill-opacity="${o.thin}"` : ''}${o.w ? `${o.c === INK ? '' : ` stroke="${o.c}"`} stroke-width="${o.w}"` : ''}/>`).join('');
  }
}

// ---------------------------------------------------------------- what is hidden

/** A coarse grid that remembers what nearer surfaces cover, so that hidden parts never reach the file. */
class Mask {
  constructor([x0, y0, x1, y1]) { this.k = 340 / Math.max(x1 - x0, y1 - y0); this.x = x0; this.y = y0; this.w = Math.ceil((x1 - x0) * this.k) + 1; this.h = Math.ceil((y1 - y0) * this.k) + 1; this.full = new Uint8Array(this.w * this.h); }

  /** Walks the cells inside a shape. @returns whether any of them was still open */
  scan(p, fill) {
    const { k, x, y, w, h, full } = this, q = p.map(([a, b]) => [(a - x) * k, (b - y) * k]);
    let open = false, any = false, top = Infinity, low = -Infinity;
    for (const [, b] of q) { top = Math.min(top, b); low = Math.max(low, b); }
    for (let r = Math.max(0, Math.ceil(top - 0.5)); r <= Math.min(h - 1, Math.floor(low - 0.5)); r++) {
      const at = r + 0.5, xs = [];
      for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; if ((a[1] > at) !== (b[1] > at)) xs.push(a[0] + ((at - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) for (let c = Math.max(0, Math.ceil(xs[i] - 0.5)); c <= Math.min(w - 1, Math.floor(xs[i + 1] - 0.5)); c++) {
        any = true;
        if (!full[r * w + c]) { open = true; if (!fill) return true; full[r * w + c] = 1; }
      }
    }
    return any ? open : q.some((c) => this.open(c));
  }

  open([c, r]) { const a = Math.floor(c), b = Math.floor(r); return a < 0 || b < 0 || a >= this.w || b >= this.h || !this.full[b * this.w + a]; }

  sees([a, b]) {
    const k = this.k, n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * k * 0.5));
    for (let i = 0; i <= n; i++) if (this.open([(a[0] + ((b[0] - a[0]) * i) / n - this.x) * k, (a[1] + ((b[1] - a[1]) * i) / n - this.y) * k])) return true;
    return false;
  }
}

/** Puts sorted faces on paper, leaving out everything that nearer faces hide. */
export function paintFaces(paper, faces, box) {
  const mask = new Mask(box), kept = [];
  for (let i = faces.length - 1; i >= 0; i--) {
    const f = faces[i], p = f.p.map(project);
    if (f.fill && !mask.scan(p, false)) continue;
    const on = [];
    for (const m of f.on) {
      if (m.segs) { const segs = m.segs.map(([a, b, ...c]) => [project(a), project(b), ...c]).filter((g) => mask.sees(g)); if (segs.length) on.push({ ...m, segs }); }
      else { const polys = m.polys.map((q) => q.map(project)).filter((q) => mask.scan(q, false)); if (polys.length) on.push({ ...m, polys }); }
    }
    if (f.fill) mask.scan(p, true);
    kept.push({ fill: f.fill, p, on });
  }
  const drawn = new Set(); // an edge between two visible sides belongs to both; the nearer one keeps it
  for (const f of kept) for (const m of f.on) if (m.crease) m.segs = m.segs.filter(([a, b]) => {
    const id = [a, b].map((q) => q.map((v) => Math.round(v * 25)).join()).sort().join('|');
    return drawn.has(id) ? false : drawn.add(id);
  });
  for (const f of kept.reverse()) {
    if (f.fill) paper.add(paper.path(paper.line(f.p, true), true), f.fill, 0.045 * paper.unit, f.fill);
    for (const m of f.on) {
      if (m.segs?.length) {
        const long = m.pen ? m.segs.filter(([a, b, cuts]) => cuts || Math.hypot(a[0] - b[0], a[1] - b[1]) > 1.3 * paper.unit) : [], rest = m.pen ? m.segs.filter((g) => !long.includes(g)) : m.segs;
        if (long.length) paper.add(long.map((g) => paper.stroke(g, m.w * 0.35)).join(''), m.c ?? INK);
        if (rest.length) paper.add(rest.map(([a, b]) => paper.path(paper.line([a, b], false), false)).join(''), 'none', m.wide ?? m.w * 0.3 * paper.unit, m.c ?? INK);
      } else if (m.polys) paper.add(m.polys.map((q) => (m.soft ? paper.soft(q.map((v) => paper.hand(v))) : paper.path(paper.line(q, true), true))).join(''), m.fill ?? 'none', m.ink ? m.ink * 0.3 * paper.unit : m.shy ? 0.045 * paper.unit : 0, m.ink ? m.c ?? INK : m.fill, m.thin);
    }
  }
}
