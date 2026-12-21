// Draws a small isometric ink-and-wash building from a one-line description, in the spirit of the
// project's kit sheets: dark-brown outlines, flat cel shading, a painted patch of ground.
//
//   "row n=3 s=4 roof=neck wall=brick top=tile"      three narrow houses with neck gables
//   "house w=12 d=7 s=1 roof=thatch wall=white; tree x=15"
//
// Every ";" starts another object. Sizes are metres. Objects are painted from back to front.
// The drawings are schematic: they show the type of building, not a survey of one.

const INK = '#2d1d14';
const C = Math.cos(Math.PI / 6);
const S = 0.5;

export const PAINT = {
  brick: '#b5533a', darkbrick: '#7d3a30', clinker: '#63352f', orangebrick: '#c96f3f', yellowbrick: '#d9b066', pinkbrick: '#c98169',
  stone: '#d8c6a0', limestone: '#e6d9b8', sandstone: '#cda56c', redsand: '#c17f68', greystone: '#a7a295', schist: '#7f868a', granite: '#8f8d86',
  greensand: '#a9ab8c', white: '#f2ebdb', cream: '#ecdcb4', ochre: '#dba74c', yellow: '#e8c263', pink: '#dfa590', salmon: '#dc9478', blue: '#8fb0bb',
  green: '#7f9c73', greengrey: '#a4ae96', stucco: '#dccfb0', buff: '#dabf8c', concrete: '#bdb8aa', render: '#d5c5a4', redwash: '#b9563f', oxblood: '#863a2e',
  timber: '#94663f', oak: '#6e4a30', greyoak: '#a39c90', log: '#8d6442', darklog: '#5c4433', steel: '#6b7a78', redsteel: '#a4493a', greensteel: '#6f9080',
  slate: '#57646e', tile: '#b0492f', browntile: '#8f4b34', orangetile: '#cd6b3e', copper: '#6fa58f', zinc: '#9aa5a6', thatch: '#b89a5e', reed: '#a28c5d',
  shingle: '#8c8375', slab: '#8b8982', lead: '#8a9499', glaze: '#5f8f62', dark: '#4a4440', glass: '#a9c2c0', water: '#8db3b0', leaf: '#86975a', earth: '#cfa873',
  gold: '#d8a93a', black: '#40352f', iron: '#4d5355', mauve: '#a78694',
};
const paint = (c) => PAINT[c] ?? (c?.startsWith('#') ? c : PAINT.stucco);

function mix(a, b, t) {
  const n = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [n(a), n(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
}
const shade = (c, t) => mix(c, '#3a2436', t);
const light = (c, t) => mix(c, '#fff6df', t);

function seeded(text) {
  let h = 2166136261;
  for (const ch of text) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

class Sheet {
  constructor(seed) {
    this.out = [];
    this.rand = seeded(seed);
    this.box = [Infinity, Infinity, -Infinity, -Infinity];
  }

  /** Project a point and note it in the bounding box. */
  p([x, y, z = 0], wobble = 0.035) {
    const j = () => (this.rand() - 0.5) * 2 * wobble;
    const q = [(x - y) * C + j(), (x + y) * S - z + j()];
    this.box = [Math.min(this.box[0], q[0]), Math.min(this.box[1], q[1]), Math.max(this.box[2], q[0]), Math.max(this.box[3], q[1])];
    return q;
  }

  d(points, close = true, wobble) {
    return points.map((pt, i) => `${i ? 'L' : 'M'}${this.p(pt, wobble).map((n) => n.toFixed(2)).join(' ')}`).join('') + (close ? 'Z' : '');
  }

  add(d, fill, stroke = INK, w = 0.13) {
    const last = this.out.at(-1);
    if (last && last.fill === fill && last.stroke === stroke && last.w === w && fill === 'none') last.d += d;
    else this.out.push({ d, fill, stroke, w });
  }

  poly(points, fill, w = 0.15) { this.add(this.d(points), fill, INK, w); }
  many(list, fill, w = 0.08, stroke = INK) { if (list.length) this.add(list.map((pts) => this.d(pts, true, 0.02)).join(''), fill, stroke, w); }
  lines(list, stroke = INK, w = 0.09) { if (list.length) this.add(list.map((pts) => this.d(pts, false, 0.02)).join(''), 'none', stroke, w); }

  svg(pad = 0.8) {
    const [a, b, c, d] = this.box;
    const vb = [a - pad, b - pad, c - a + 2 * pad, d - b + 2 * pad].map((n) => +n.toFixed(1)).join(' ');
    const body = this.out.map((o) => `<path d="${o.d}" fill="${o.fill}"${o.stroke === 'none' ? '' : ` stroke="${o.stroke}" stroke-width="${o.w}"`}/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
  }
}

// ---------------------------------------------------------------- faces and openings

/** The two walls the viewer sees: "front" runs along x at the near y; "side" runs back along y at the far x. */
const frontFace = (o) => (u, v) => [o.x + u, o.y + o.d, o.z + v];
const sideFace = (o) => (u, v) => [o.x + o.w, o.y + o.d - u, o.z + v];
const rect = (f, u, v, w, h) => [f(u, v), f(u + w, v), f(u + w, v + h), f(u, v + h)];

function arched(f, u, v, w, h, kind = 'round') {
  const pts = [f(u, v), f(u + w, v)];
  const r = w / 2;
  const spring = v + h - (kind === 'point' ? w * 0.95 : kind === 'flat' ? r * 0.35 : r);
  if (kind === 'point') pts.push(f(u + w, spring), f(u + w * 0.88, spring + w * 0.5), f(u + r, v + h), f(u + w * 0.12, spring + w * 0.5), f(u, spring));
  else for (let i = 0; i <= 6; i++) {
    const a = (Math.PI * i) / 6;
    pts.push(f(u + r + r * Math.cos(a), spring + (v + h - spring) * Math.sin(a)));
  }
  return pts;
}

function openings(s, o, face, width, bays, wall, isFront) {
  const sh = o.h / o.s;
  const bw = width / bays;
  const glass = isFront ? '#5d6f74' : '#46575f';
  const frame = paint(o.frame ?? 'white');
  const panes = [], frames = [], shutters = [], sills = [], lines = [];
  const kind = o.win ?? 'sash';
  for (let k = 0; k < o.s; k++) {
    const ground = k === 0;
    if (ground && (o.arcade || (isFront && o.ground))) continue;
    if (kind === 'none') continue;
    const shrink = o.shrink ? 1 - 0.1 * Math.max(0, k - 1) : 1;
    const ww = Math.min(kind === 'band' ? bw * 0.86 : kind === 'small' ? bw * 0.26 : bw * 0.42, kind === 'band' ? 9 : 1.9);
    const wh = sh * (kind === 'small' ? 0.32 : kind === 'band' ? 0.42 : 0.56) * shrink;
    for (let i = 0; i < bays; i++) {
      if (ground && isFront && o.door !== 'none' && i === Math.floor((bays - 1) * (o.doorAt ?? 0.5))) continue;
      const u = bw * (i + 0.5) - ww / 2;
      const v = k * sh + sh * 0.24;
      const shape = kind === 'arch' ? arched(face, u, v, ww, wh * 1.1) : kind === 'point' ? arched(face, u, v, ww, wh * 1.2, 'point') : rect(face, u, v, ww, wh);
      panes.push(shape);
      if (kind !== 'band') lines.push([face(u + ww / 2, v), face(u + ww / 2, v + wh)]);
      else for (let j = 1; j < 4; j++) lines.push([face(u + (ww * j) / 4, v), face(u + (ww * j) / 4, v + wh)]);
      lines.push([face(u, v + wh * 0.55), face(u + ww, v + wh * 0.55)]);
      if (o.shut) for (const su of [u - ww * 0.55, u + ww * 1.05]) shutters.push(rect(face, su, v, ww * 0.5, wh));
      if (o.trim) sills.push(rect(face, u - ww * 0.15, v - 0.22, ww * 1.3, 0.22), rect(face, u - ww * 0.15, v + (kind === 'arch' ? wh * 1.1 : wh), ww * 1.3, 0.25));
    }
  }
  s.many(sills, isFront ? paint(o.trim) : shade(paint(o.trim), 0.16), 0.06);
  s.many(panes, glass, 0.11);
  s.lines(lines, light(frame, 0.2), 0.07);
  if (o.shut) s.many(shutters, isFront ? paint(o.shut) : shade(paint(o.shut), 0.2), 0.07);
}

function wallFace(s, o, isFront) {
  const width = isFront ? o.w : o.d;
  const face = isFront ? frontFace(o) : sideFace(o);
  const base = paint(o.wall);
  const col = isFront ? base : shade(base, 0.2);
  const sh = o.h / o.s;
  const bays = isFront ? o.b : o.bs;
  s.poly(rect(face, 0, 0, width, o.h), col);
  if (o.upper && o.s > 1) {
    const up = paint(o.upper);
    s.many([rect(face, 0, sh, width, o.h - sh)], isFront ? up : shade(up, 0.2), 0.1);
  }
  if (o.stripes) {
    const list = [];
    for (let v = sh * 0.18; v < o.h - 0.2; v += sh * 0.32) list.push(rect(face, 0, v, width, 0.2));
    s.many(list, isFront ? paint(o.stripes) : shade(paint(o.stripes), 0.18), 0);
  }
  if (o.wall === 'log' || o.wall === 'darklog' || o.wall === 'greyoak' || o.boards) {
    const list = [];
    for (let v = 0.45; v < o.h; v += 0.45) list.push([face(0, v), face(width, v)]);
    s.lines(list, shade(base, 0.45), 0.06);
  }
  if (o.plinth) s.many([rect(face, 0, 0, width, Math.min(1.1, sh * 0.35))], isFront ? paint(o.plinth) : shade(paint(o.plinth), 0.2), 0.08);
  if (o.quoin) {
    const list = [];
    for (let v = 0; v < o.h - 0.3; v += 1.1) for (const u of [0, width - 0.7]) list.push(rect(face, u, v, v % 2.2 < 1 ? 0.7 : 0.7, 0.62));
    s.many(list, isFront ? paint(o.quoin) : shade(paint(o.quoin), 0.18), 0.05);
  }
  if (o.pilaster) {
    const list = [];
    for (let i = 0; i <= bays; i++) list.push(rect(face, Math.min(width - 0.35, (width / bays) * i - (i ? 0.18 : 0)), o.arcade || o.ground ? sh : 0, 0.35, o.h - (o.arcade || o.ground ? sh : 0)));
    s.many(list, isFront ? paint(o.pilaster) : shade(paint(o.pilaster), 0.18), 0.06);
  }
  if (o.timber) {
    const from = o.timberFrom ?? 1;
    const beams = [], z0 = from * sh;
    if (o.h - z0 > 0.4) {
      if (o.infill) s.many([rect(face, 0, z0, width, o.h - z0)], isFront ? paint(o.infill) : shade(paint(o.infill), 0.2), 0.1);
      const n = bays * 2;
      for (let i = 0; i <= n; i++) beams.push([face((width / n) * i, z0), face((width / n) * i, o.h)]);
      for (let v = z0; v <= o.h + 0.01; v += sh / 2) beams.push([face(0, Math.min(v, o.h)), face(width, Math.min(v, o.h))]);
      for (let k = from; k < o.s; k++) for (const [a, b] of [[0, 1], [n, n - 1]]) beams.push([face((width / n) * a, k * sh + sh), face((width / n) * b, k * sh)]);
      s.lines(beams, isFront ? paint(o.timber) : shade(paint(o.timber), 0.25), 0.26);
    }
  }
  openings(s, o, face, width, bays, base, isFront);
  if (o.arcade) {
    const n = Math.max(2, Math.round(width / 3.2));
    const bw = width / n;
    s.many(Array.from({ length: n }, (_, i) => arched(face, bw * i + bw * 0.14, 0, bw * 0.72, sh * 0.84, o.arcade === 'point' ? 'point' : 'round')), isFront ? '#5b4236' : '#46332d', 0.12);
  }
  if (isFront) {
    const bw = width / bays;
    const at = bw * Math.floor((bays - 1) * (o.doorAt ?? 0.5));
    const doorCol = paint(o.doorCol ?? 'oak');
    if (o.ground === 'shop') {
      s.many([rect(face, 0.35, 0.3, width - 0.7, sh * 0.62)], '#51626a', 0.11);
      s.lines(Array.from({ length: bays * 2 - 1 }, (_, i) => [face(0.35 + ((width - 0.7) * (i + 1)) / (bays * 2), 0.3), face(0.35 + ((width - 0.7) * (i + 1)) / (bays * 2), 0.3 + sh * 0.62)]), '#e8dcc0', 0.09);
      const y = o.y + o.d;
      s.poly([[o.x + 0.2, y, o.z + sh * 0.86], [o.x + o.w - 0.2, y, o.z + sh * 0.86], [o.x + o.w - 0.2, y + 1.1, o.z + sh * 0.62], [o.x + 0.2, y + 1.1, o.z + sh * 0.62]], light(paint(o.awning ?? 'tile'), 0.2), 0.1);
    } else if (o.ground === 'gate') {
      const gw = Math.min(width * 0.4, 3.6);
      s.many([arched(face, width / 2 - gw / 2, 0, gw, sh * 0.86)], doorCol, 0.13);
      s.lines([[face(width / 2, 0), face(width / 2, sh * 0.8)]], INK, 0.09);
      s.many([rect(face, width * 0.1, sh * 0.32, width * 0.12, sh * 0.4), rect(face, width * 0.78, sh * 0.32, width * 0.12, sh * 0.4)], '#5d6f74', 0.1);
    } else if (!o.arcade && o.door !== 'none') {
      const dw = Math.min(bw * 0.46, 1.5);
      const lift = o.stoop ? 1.1 : 0;
      s.many([o.door === 'arch' ? arched(face, at + bw / 2 - dw / 2, lift, dw, sh * 0.68) : rect(face, at + bw / 2 - dw / 2, lift, dw, sh * 0.62)], doorCol, 0.11);
      if (o.stoop) for (let i = 0; i < 3; i++) box(s, { x: o.x + at + bw / 2 - dw * 0.8, y: o.y + o.d + 0.45 * (2 - i) - 0.0, z: o.z, w: dw * 1.6, d: 0.45, h: 0.37 * (i + 1) }, 'greystone');
    }
    if (o.balcony) {
      const z = o.z + sh * (o.balcony === true ? 1 : Number(o.balcony));
      const y = o.y + o.d;
      const x0 = o.x + width * 0.12, x1 = o.x + width * 0.88;
      s.poly([[x0, y, z], [x1, y, z], [x1, y + 0.8, z], [x0, y + 0.8, z]], '#cdbd99', 0.08);
      s.many([[[x0, y + 0.8, z], [x1, y + 0.8, z], [x1, y + 0.8, z + 0.95], [x0, y + 0.8, z + 0.95]]], '#4a4a4844', 0.1);
      s.lines(Array.from({ length: 9 }, (_, i) => [[x0 + ((x1 - x0) * i) / 8, y + 0.8, z], [x0 + ((x1 - x0) * i) / 8, y + 0.8, z + 0.95]]), INK, 0.07);
    }
  }
  if (o.cornice !== 'none' && !['neck', 'bell', 'stepped', 'spout', 'scroll'].includes(o.roof) && (isFront || o.roof === 'flat' || o.roof === 'mansard' || o.roof === 'hip')) {
    s.many([rect(face, -0.15, o.h - 0.35, width + 0.3, 0.42)], isFront ? light(paint(o.trim ?? o.wall), 0.35) : shade(light(paint(o.trim ?? o.wall), 0.25), 0.16), 0.09);
  }
}

function box(s, b, colour) {
  const o = { z: 0, ...b };
  const c = paint(colour);
  const t = o.z + o.h;
  s.poly([[o.x, o.y, t], [o.x + o.w, o.y, t], [o.x + o.w, o.y + o.d, t], [o.x, o.y + o.d, t]], light(c, 0.2), 0.09);
  s.poly(rect(frontFace(o), 0, 0, o.w, o.h), c, 0.09);
  s.poly(rect(sideFace(o), 0, 0, o.d, o.h), shade(c, 0.24), 0.09);
}

// ---------------------------------------------------------------- roofs

const PROFILE = {
  // outlines of show gables: [u as a share of the width, height as a share of the roof height]
  stepped: [[0, 0], [0, 0.18], [0.12, 0.18], [0.12, 0.38], [0.24, 0.38], [0.24, 0.58], [0.36, 0.58], [0.36, 0.8], [0.43, 0.8], [0.43, 1.04], [0.57, 1.04], [0.57, 0.8], [0.64, 0.8], [0.64, 0.58], [0.76, 0.58], [0.76, 0.38], [0.88, 0.38], [0.88, 0.18], [1, 0.18], [1, 0]],
  neck: [[0, 0], [0, 0.1], [0.1, 0.13], [0.2, 0.24], [0.27, 0.42], [0.28, 0.82], [0.24, 0.86], [0.5, 1.08], [0.76, 0.86], [0.72, 0.82], [0.73, 0.42], [0.8, 0.24], [0.9, 0.13], [1, 0.1], [1, 0]],
  bell: [[0, 0], [0, 0.12], [0.1, 0.16], [0.2, 0.34], [0.27, 0.6], [0.34, 0.84], [0.42, 0.96], [0.5, 1.02], [0.58, 0.96], [0.66, 0.84], [0.73, 0.6], [0.8, 0.34], [0.9, 0.16], [1, 0.12], [1, 0]],
  spout: [[0, 0], [0.42, 0.84], [0.42, 1.04], [0.58, 1.04], [0.58, 0.84], [1, 0]],
  scroll: [[0, 0], [0, 0.2], [0.07, 0.28], [0.17, 0.27], [0.19, 0.46], [0.27, 0.55], [0.35, 0.54], [0.36, 0.76], [0.42, 0.8], [0.44, 1], [0.5, 1.12], [0.56, 1], [0.58, 0.8], [0.64, 0.76], [0.65, 0.54], [0.73, 0.55], [0.81, 0.46], [0.83, 0.27], [0.93, 0.28], [1, 0.2], [1, 0]],
  attic: [[0, 0], [0, 0.5], [0.05, 0.78], [0.1, 0.5], [0.16, 0.5], [0.22, 0.92], [0.28, 0.5], [0.34, 0.5], [0.42, 0.72], [0.5, 1.05], [0.58, 0.72], [0.66, 0.5], [0.72, 0.5], [0.78, 0.92], [0.84, 0.5], [0.9, 0.5], [0.95, 0.78], [1, 0.5], [1, 0]],
  battlement: [[0, 0], [0, 0.6], [0.1, 0.6], [0.1, 0.36], [0.2, 0.36], [0.2, 0.6], [0.35, 0.6], [0.35, 0.36], [0.45, 0.36], [0.45, 0.6], [0.55, 0.6], [0.55, 0.36], [0.65, 0.36], [0.65, 0.6], [0.8, 0.6], [0.8, 0.36], [0.9, 0.36], [0.9, 0.6], [1, 0.6], [1, 0]],
  swoop: [[0, 0], [0.02, 0.3], [0.1, 0.5], [0.2, 0.55], [0.26, 0.8], [0.38, 1], [0.5, 1.05], [0.62, 1], [0.74, 0.8], [0.8, 0.55], [0.9, 0.5], [0.98, 0.3], [1, 0]],
};

function tiles(s, a, b, c, d, colour, rows) {
  // course lines between edge a-b (eaves) and d-c (ridge)
  const at = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t);
  const list = [];
  for (let i = 1; i < rows; i++) list.push([at(a, d, i / rows), at(b, c, i / rows)]);
  s.lines(list, shade(colour, 0.35), 0.06);
}

function roof(s, o) {
  const top = paint(o.top);
  const lit = top, dim = shade(top, 0.22);
  const x0 = o.x, x1 = o.x + o.w, y0 = o.y, y1 = o.y + o.d, h = o.z + o.h, r = o.rh;
  const e = o.eaves ?? 0.45;
  const xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
  const wall = paint(o.upper ?? (o.timber && o.infill ? o.infill : o.wall));
  const front = frontFace(o), side = sideFace(o);
  const rows = Math.max(3, Math.round(r / 0.9));
  const gableTimber = (face, width, faceFront) => {
    if (!o.timber) return;
    const list = [[face(width / 2, o.h), face(width / 2, o.h + r * 0.95)], [face(width * 0.25, o.h), face(width * 0.25, o.h + r * 0.5)], [face(width * 0.75, o.h), face(width * 0.75, o.h + r * 0.5)], [face(width * 0.22, o.h + r * 0.42), face(width * 0.78, o.h + r * 0.42)], [face(0, o.h), face(width, o.h)]];
    s.lines(list, faceFront ? paint(o.timber) : shade(paint(o.timber), 0.25), 0.24);
  };
  switch (o.roof) {
    case 'eaves': case 'thatch': case 'low': { // ridge along the street
      s.poly([side(0, o.h), side(o.d, o.h), side(o.d / 2, o.h + r)], shade(wall, 0.2));
      gableTimber(side, o.d, false);
      if (o.roof !== 'thatch' && o.d > 5) s.many([rect(side, o.d / 2 - 0.45, o.h + r * 0.25, 0.9, Math.min(1.2, r * 0.32))], '#46575f', 0.1);
      const k = e * (r / (o.d / 2));
      const a = [x0 - e, y1 + e, h - k], b = [x1 + e, y1 + e, h - k], c = [x1 + e, ym, h + r], d = [x0 - e, ym, h + r];
      s.poly([a, b, c, d], lit);
      tiles(s, a, b, c, d, top, rows);
      if (o.roof === 'thatch') s.poly([b, [x1 + e, y1 + e, h - k - 0.5], [x1 + e, ym, h + r - 0.6], [x1 + e, y0 - e, h - k - 0.5], [x1 + e, y0 - e, h - k], c], dim, 0.13);
      else s.lines([[b, c, [x1 + e, y0 - e, h - k]]], INK, 0.26);
      if (o.rim) s.lines([[a, d], [b, c, [x1 + e, y0 - e, h - k]]], paint(o.rim), 0.32);
      break;
    }
    case 'gable': case 'chalet': { // gable to the street
      const k = e * (r / (o.w / 2));
      const out = o.roof === 'chalet' ? 1.6 : e;
      s.poly([front(0, o.h), front(o.w, o.h), front(o.w / 2, o.h + r)], wall);
      gableTimber(front, o.w, true);
      if (o.boards) s.lines([1, 2, 3, 4].map((i) => [front((o.w * i) / 5, o.h), front((o.w * i) / 5, o.h + r * (1 - Math.abs(i / 5 - 0.5) * 2))]), shade(wall, 0.4), 0.06);
      const gw = Math.min(1.2, o.w * 0.16);
      s.many([rect(front, o.w / 2 - gw / 2, o.h + r * 0.22, gw, Math.min(1.5, r * 0.34))], '#5d6f74', 0.1);
      if (o.roof === 'chalet') {
        const z = o.z + o.h - 0.1;
        s.many([[[x0 - 0.3, y1 + 1, z], [x1 + 0.3, y1 + 1, z], [x1 + 0.3, y1 + 1, z + 1], [x0 - 0.3, y1 + 1, z + 1]]], paint('timber'), 0.1);
        s.lines(Array.from({ length: 12 }, (_, i) => [[x0 + (o.w * i) / 11, y1 + 1, z], [x0 + (o.w * i) / 11, y1 + 1, z + 1]]), INK, 0.06);
      }
      const a = [x1 + e, y1 + out, h - k], b = [x1 + e, y0 - e, h - k], c = [xm, y0 - e, h + r], d = [xm, y1 + out, h + r], l = [x0 - e, y1 + out, h - k];
      s.poly([a, b, c, d], dim);
      tiles(s, a, b, c, d, dim, rows);
      s.lines([[l, d, a]], o.rim ? paint(o.rim) : light(top, 0.1), 0.5);
      s.lines([[l, d, a]], INK, 0.12);
      break;
    }
    case 'halfhip': { // gable to the street with a clipped peak
      const k = e * (r / (o.w / 2)), cut = 0.62;
      const L = xm - (o.w / 2) * (1 - cut), R = xm + (o.w / 2) * (1 - cut), z = h + r * cut, back = Math.min(o.d * 0.3, 2.4);
      s.poly([front(0, o.h), front(o.w, o.h), front(R - x0, o.h + r * cut), front(L - x0, o.h + r * cut)], wall);
      gableTimber(front, o.w, true);
      s.many([rect(front, o.w / 2 - 0.5, o.h + r * 0.18, 1, Math.min(1.4, r * 0.3))], '#5d6f74', 0.1);
      s.poly([[x1 + e, y1 + e, h - k], [x1 + e, y0 - e, h - k], [xm, y0 - e, h + r], [xm, y1 - back, h + r], [R + 0.25, y1 + e, z - 0.1]], dim);
      tiles(s, [x1 + e, y1 + e, h - k], [x1 + e, y0 - e, h - k], [xm, y0 - e, h + r], [xm, y1 - back, h + r], dim, rows);
      s.poly([[L - 0.25, y1 + e, z - 0.1], [R + 0.25, y1 + e, z - 0.1], [xm, y1 - back, h + r]], lit);
      s.lines([[[x0 - e, y1 + e, h - k], [L - 0.25, y1 + e, z - 0.1]]], light(top, 0.1), 0.4);
      break;
    }
    case 'hip': {
      const k = e * (r / (Math.min(o.w, o.d) / 2)) * 0.8;
      const run = Math.min(o.w, o.d) / 2;
      const A = [x0 - e, y1 + e, h - k], B = [x1 + e, y1 + e, h - k], D = [x1 + e, y0 - e, h - k];
      const along = o.w >= o.d;
      const p1 = along ? [x0 + run, ym, h + r] : [xm, y1 - run, h + r];
      const p2 = along ? [x1 - run, ym, h + r] : [xm, y0 + run, h + r];
      if (along) { s.poly([B, D, p2], dim); s.poly([A, B, p2, p1], lit); tiles(s, A, B, p2, p1, top, rows); }
      else { s.poly([A, B, p1], lit); s.poly([B, D, p2, p1], dim); tiles(s, B, D, p2, p1, dim, rows); }
      break;
    }
    case 'mansard': {
      const i = Math.min(1.5, o.w * 0.14, o.d * 0.16), m = r * 0.68;
      const lo = [[x0, y1, h], [x1, y1, h], [x1, y0, h]], hi = [[x0 + i, y1 - i, h + m], [x1 - i, y1 - i, h + m], [x1 - i, y0 + i, h + m]];
      s.poly([lo[0], lo[1], hi[1], hi[0]], lit);
      s.poly([lo[1], lo[2], hi[2], hi[1]], dim);
      tiles(s, lo[0], lo[1], hi[1], hi[0], top, 4);
      s.poly([hi[0], hi[1], hi[2], [x0 + i, y0 + i, h + m]], light(top, 0.14));
      s.lines([[hi[0], hi[1], hi[2]]], INK, 0.22);
      const n = Math.max(1, o.dorm ?? o.b);
      for (let q = 0; q < n; q++) dormer(s, o, x0 + i + ((o.w - 2 * i) * (q + 0.5)) / n, y1 - i * 0.35, h + m * 0.18, Math.min(1.3, (o.w / n) * 0.5), m * 0.6, true);
      const ns = Math.max(1, Math.min(n, o.bs));
      for (let q = 0; q < ns; q++) dormer(s, o, x1 - i * 0.35, y1 - i - ((o.d - 2 * i) * (q + 0.5)) / ns, h + m * 0.18, Math.min(1.3, (o.d / ns) * 0.5), m * 0.6, false);
      break;
    }
    case 'flat': {
      s.poly([[x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]], light(top, 0.12));
      s.lines([[[x0 + 0.6, y0 + 0.6, h], [x1 - 0.6, y0 + 0.6, h], [x1 - 0.6, y1 - 0.6, h], [x0 + 0.6, y1 - 0.6, h], [x0 + 0.6, y0 + 0.6, h]]], shade(top, 0.3), 0.08);
      break;
    }
    case 'pyramid': case 'spire': {
      const P = [xm, ym, h + r];
      s.poly([[x0 - e, y1 + e, h], [x1 + e, y1 + e, h], P], lit);
      s.poly([[x1 + e, y1 + e, h], [x1 + e, y0 - e, h], P], dim);
      s.lines([[P, [xm, ym, h + r + Math.max(0.8, r * 0.08)]]], INK, 0.14);
      break;
    }
    case 'onion': case 'dome': case 'helm': {
      s.poly([[x0 - 0.2, y0 - 0.2, h], [x1 + 0.2, y0 - 0.2, h], [x1 + 0.2, y1 + 0.2, h], [x0 - 0.2, y1 + 0.2, h]], light(wall, 0.2), 0.12);
      const [cx, cy] = s.p([xm, ym, h], 0);
      const R = ((o.w + o.d) / 2) * C * 0.82;
      const curve = o.roof === 'dome'
        ? [[-1, 0], [-1, -0.62, -0.62, -1, 0, -1], [0.62, -1, 1, -0.62, 1, 0]]
        : [[-0.78, 0], [-1.35, -0.3, -1.05, -0.62, -0.42, -0.72], [-0.2, -0.78, -0.12, -0.88, 0, -1.02], [0.12, -0.88, 0.2, -0.78, 0.42, -0.72], [1.05, -0.62, 1.35, -0.3, 0.78, 0]];
      const f = (a, b) => `${(cx + a * R).toFixed(2)} ${(cy + b * r).toFixed(2)}`;
      const path = (part) => part.map((c, i) => (i ? `C${f(c[0], c[1])} ${f(c[2], c[3])} ${f(c[4], c[5])}` : `M${f(c[0], c[1])}`)).join('');
      s.box[1] = Math.min(s.box[1], cy - r * 1.35);
      s.add(`${path(curve)}Z`, lit, INK, 0.16);
      s.add(`M${f(0.1, 0)}C${f(0.75, -0.1)} ${f(0.8, -0.6)} ${f(0.05, -0.97)}C${f(0.75, -0.72)} ${f(1.2, -0.4)} ${f(o.roof === 'dome' ? 1 : 0.78, 0)}Z`, dim, 'none', 0);
      s.add(`M${f(-0.45, 0)}C${f(-0.62, -0.35)} ${f(-0.4, -0.75)} ${f(0, -0.98)}M${f(0.45, 0)}C${f(0.62, -0.35)} ${f(0.4, -0.75)} ${f(0, -0.98)}`, 'none', shade(top, 0.4), 0.08);
      s.add(`M${f(0, -1)}L${f(0, -1.3)}`, 'none', INK, 0.16);
      if (o.gild) s.add(`M${(cx - 0.35).toFixed(2)} ${(cy - r * 1.18).toFixed(2)}a.35 .35 0 1 0 .7 0a.35 .35 0 1 0-.7 0Z`, PAINT.gold, INK, 0.08);
      break;
    }
    case 'saw': {
      const n = o.teeth ?? Math.max(2, Math.round(o.w / 5));
      const tw = o.w / n;
      for (let i = 0; i < n; i++) {
        const a = x0 + tw * i, b = a + tw;
        s.poly([[a, y1, h], [b, y1, h], [a + tw * 0.12, y1, h + r]], wall);
        s.poly([[a + tw * 0.12, y1, h + r], [a + tw * 0.12, y0, h + r], [b, y0, h], [b, y1, h]], lit);
        const q = (t, y) => [a + tw * 0.12 + tw * 0.88 * t, y, h + r * (1 - t)];
        const panes = [];
        for (let k = 0; k < 4; k++) panes.push([q(0.18, y1 - o.d * (0.06 + k * 0.235)), q(0.72, y1 - o.d * (0.06 + k * 0.235)), q(0.72, y1 - o.d * (0.23 + k * 0.235)), q(0.18, y1 - o.d * (0.23 + k * 0.235))]);
        s.many(panes, PAINT.glass, 0.09);
      }
      break;
    }
    case 'barrel': {
      const N = 8;
      const at = (i, y) => { const a = Math.PI - (Math.PI * i) / N; return [xm + (o.w / 2) * Math.cos(a), y, h + r * Math.sin(a)]; };
      for (let i = N / 2 - 1; i < N; i++) s.poly([at(i, y1), at(i + 1, y1), at(i + 1, y0), at(i, y0)], mix(lit, dim, (i - N / 2 + 1) / 4), 0.08);
      s.poly(Array.from({ length: N + 1 }, (_, i) => at(i, y1)), wall);
      const fan = [];
      for (let i = 1; i < N; i++) fan.push([[xm, y1, h], at(i, y1)]);
      s.many([Array.from({ length: N + 1 }, (_, i) => { const p = at(i, y1); return [xm + (p[0] - xm) * 0.82, y1, h + (p[2] - h) * 0.82]; })], PAINT.glass, 0.1);
      s.lines(fan, INK, 0.08);
      break;
    }
    default: { // a show gable from PROFILE in front of a roof that runs back
      const prof = PROFILE[o.roof];
      if (!prof) throw new Error(`Unknown roof "${o.roof}"`);
      const hidden = o.roof === 'attic' || o.roof === 'battlement';
      if (hidden) {
        s.poly([[x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]], lit);
        s.poly(prof.map(([u, v]) => side(u * o.d, o.h + v * r)), shade(paint(o.trim ?? o.wall), 0.2));
        s.poly(prof.map(([u, v]) => front(u * o.w, o.h + v * r)), light(paint(o.trim ?? o.wall), 0.12));
        if (o.roof === 'attic') s.many(Array.from({ length: o.b * 2 }, (_, i) => arched(front, (o.w * (i + 0.25)) / (o.b * 2), o.h + r * 0.08, (o.w / (o.b * 2)) * 0.5, r * 0.32)), shade(wall, 0.3), 0.07);
      } else {
        const rr = r * 0.8;
        s.poly([[x1 + 0.2, y1, h], [x1 + 0.2, y0, h], [xm, y0, h + rr], [xm, y1, h + rr]], dim);
        tiles(s, [x1 + 0.2, y1, h], [x1 + 0.2, y0, h], [xm, y0, h + rr], [xm, y1, h + rr], dim, rows);
        s.poly(prof.map(([u, v]) => front(u * o.w, o.h + v * r)), wall, 0.18);
        if (o.trim) s.lines([prof.map(([u, v]) => front(u * o.w, o.h + v * r))], paint(o.trim), 0.2);
        s.lines([prof.map(([u, v]) => front(u * o.w, o.h + v * r + 0.12))], INK, 0.14);
        const gw = Math.min(1.1, o.w * 0.18);
        s.many([arched(front, o.w / 2 - gw / 2, o.h + r * 0.2, gw, Math.min(1.7, r * 0.36))], '#5d6f74', 0.1);
        if (o.hoist) s.lines([[front(o.w / 2, o.h + r * 0.7), [xm, y1 + 1.3, h + r * 0.7]]], INK, 0.3);
      }
    }
  }
  if (o.dorm && !['mansard', 'gable', 'chalet', 'halfhip', 'flat'].includes(o.roof) && !PROFILE[o.roof]) {
    const slope = r / (o.d / 2);
    const back = o.d * 0.16;
    for (let q = 0; q < o.dorm; q++) dormer(s, o, x0 + (o.w * (q + 0.5)) / o.dorm, y1 - back, h + slope * back * 0.75, Math.min(1.5, (o.w / o.dorm) * 0.45), Math.min(1.7, r * 0.4), true);
  }
  for (let q = 0; q < (o.chim ?? 0); q++) {
    const cx = o.chim === 1 ? x0 + o.w * 0.24 : x0 + o.w * (0.12 + (0.76 * q) / (o.chim - 1));
    const peak = roofHeightAt(o, cx);
    box(s, { x: cx - 0.45, y: ym - 0.45, z: h + peak - 0.5, w: 0.9, d: 0.9, h: 2.1 }, o.chimCol ?? (paint(o.wall) === PAINT.white ? 'stucco' : 'brick'));
  }
}

/** Height of the roof above the eaves at x, halfway back, so chimneys stand on the slope they rise from. */
function roofHeightAt(o, x) {
  const fromEnd = Math.min(x - o.x, o.x + o.w - x);
  if (['flat', 'attic', 'battlement'].includes(o.roof)) return 0;
  if (o.roof === 'mansard') return o.rh * 0.68;
  if (o.roof === 'hip') return o.rh * Math.min(1, fromEnd / (Math.min(o.w, o.d) / 2));
  if (['eaves', 'thatch', 'low'].includes(o.roof)) return o.rh;
  return o.rh * (PROFILE[o.roof] ? 0.8 : 1) * Math.min(1, fromEnd / (o.w / 2));
}

function dormer(s, o, cx, cy, z, w, h, isFront) {
  const c = paint(o.dormCol ?? 'cream'), t = paint(o.top);
  if (isFront) {
    const f = (u, v) => [cx - w / 2 + u, cy + 0.1, z + v];
    s.poly([[cx + w / 2, cy + 0.1, z], [cx + w / 2, cy - w, z + h * 0.6], [cx + w / 2, cy - w, z + h], [cx + w / 2, cy + 0.1, z + h]], shade(c, 0.22), 0.09);
    s.poly([[cx + w / 2 + 0.15, cy + 0.2, z + h], [cx + w / 2 + 0.15, cy - w, z + h], [cx, cy - w, z + h * 1.45], [cx, cy + 0.2, z + h * 1.45]], shade(t, 0.18), 0.09);
    s.poly([f(0, 0), f(w, 0), f(w, h), f(w / 2, h * 1.45), f(0, h)], c, 0.1);
    s.many([rect(f, w * 0.24, h * 0.12, w * 0.52, h * 0.78)], '#5d6f74', 0.08);
  } else {
    const f = (u, v) => [cx + 0.1, cy + w / 2 - u, z + v];
    s.poly([f(0, 0), f(w, 0), f(w, h), f(w / 2, h * 1.45), f(0, h)], shade(c, 0.2), 0.1);
    s.many([rect(f, w * 0.24, h * 0.12, w * 0.52, h * 0.78)], '#46575f', 0.08);
  }
}

// ---------------------------------------------------------------- objects

const num = (v, d) => (v === undefined ? d : Number(v));

function normal(o) {
  const n = { roof: 'eaves', wall: 'stucco', top: 'tile', ...o };
  n.x = num(o.x, 0); n.y = num(o.y, 0); n.z = num(o.z, 0);
  n.w = num(o.w, 9); n.d = num(o.d, 8); n.s = num(o.s, 2);
  n.h = num(o.h, n.s * num(o.sh, 3.3));
  n.b = num(o.b, Math.max(1, Math.round(n.w / 2.6)));
  n.bs = num(o.bs, Math.max(1, Math.round(n.d / 3)));
  n.rh = num(o.rh, { low: 1.7, flat: 0, thatch: n.d * 0.55, mansard: 4.2, chalet: n.w * 0.24, saw: 3, attic: 3, battlement: 2, onion: 5, dome: 4.5, helm: 6, spire: 12, pyramid: 4, hip: Math.min(n.w, n.d) * 0.42 }[n.roof] ?? (['gable', 'halfhip', 'stepped', 'neck', 'bell', 'spout', 'scroll', 'swoop'].includes(n.roof) ? n.w * 0.62 : n.d * 0.46));
  for (const k of ['dorm', 'chim', 'eaves', 'teeth', 'doorAt', 'timberFrom', 'balcony']) if (o[k] !== undefined && o[k] !== true) n[k] = Number(o[k]);
  return n;
}

const OBJECTS = {
  /** One building. */
  house(s, o) {
    const n = normal(o);
    wallFace(s, n, false);
    wallFace(s, n, true);
    if (n.jetty) s.lines(Array.from({ length: n.s - 1 }, (_, k) => [[n.x - 0.1, n.y + n.d + 0.12, (n.h / n.s) * (k + 1)], [n.x + n.w + 0.12, n.y + n.d + 0.12, (n.h / n.s) * (k + 1)], [n.x + n.w + 0.12, n.y, (n.h / n.s) * (k + 1)]]), INK, 0.3);
    roof(s, n);
    if (n.oriel) {
      const sh = n.h / n.s;
      const ow = Math.min(2.6, n.w * 0.3);
      const levels = Math.max(1, Math.min(n.s - 1, Number(n.oriel) || 1));
      const at = n.orielAt === undefined ? 0.5 : Number(n.orielAt);
      const v = { ...n, x: n.x + n.w * at - ow / 2, y: n.y + n.d, z: n.z + sh * 1.05, w: ow, d: 1.2, s: levels, h: sh * levels * 0.94, b: 2, bs: 1, roof: n.orielRoof ?? 'pyramid', rh: 1.6, dorm: 0, chim: 0, oriel: 0, door: 'none', ground: undefined, arcade: undefined, timber: undefined, balcony: undefined, plinth: undefined, stripes: undefined, eaves: 0.15, wall: n.orielCol ?? n.wall, upper: undefined, shut: undefined };
      wallFace(s, v, false); wallFace(s, v, true); roof(s, v);
    }
  },
  /** A terrace: n houses side by side; values split by "/" alternate from house to house. */
  row(s, o) {
    const n = num(o.n, 3);
    let x = num(o.x, 0);
    const pickAt = (v, i) => (typeof v === 'string' && v.includes('/') ? v.split('/')[i % v.split('/').length] : v);
    for (let i = 0; i < n; i++) {
      const h = Object.fromEntries(Object.entries(o).map(([k, v]) => [k, pickAt(v, i)]));
      const w = num(h.w, 5.4);
      OBJECTS.house(s, { ...h, x, w });
      x += w;
    }
  },
  tower(s, o) { OBJECTS.house(s, { w: 4.5, d: 4.5, s: 4, b: 1, bs: 1, roof: 'spire', door: 'none', win: 'arch', ...o }); },
  /** Round brick chimney or drum. */
  stack(s, o) { drum(s, { r: 0.9, h: 18, wall: 'brick', taper: 0.7, ...o }); },
  drum(s, o) { drum(s, { r: 7, h: 12, wall: 'orangebrick', ...o }); },
  /** A row of arches carrying a deck, for viaducts and quays. */
  viaduct(s, o) {
    const n = num(o.n, 4), w = num(o.w, 5), h = num(o.h, 12), d = num(o.d, 3), x = num(o.x, 0), y = num(o.y, 0), col = paint(o.wall ?? 'stone');
    const len = n * w;
    const f = frontFace({ x, y, z: 0, w: len, d });
    s.poly([[x + len, y + d, 0], [x + len, y, 0], [x + len, y, h], [x + len, y + d, h]], shade(col, 0.24));
    const outline = [f(0, h), f(0, 0)];
    for (let i = 0; i < n; i++) {
      const a = w * i + w * 0.13, b = w * (i + 1) - w * 0.13, r = (b - a) / 2, sp = h - r - h * 0.12;
      outline.push(f(a, 0), f(a, sp));
      for (let k = 1; k < 8; k++) outline.push(f((a + b) / 2 - r * Math.cos((Math.PI * k) / 8), sp + r * Math.sin((Math.PI * k) / 8)));
      outline.push(f(b, sp), f(b, 0));
      s.poly([f(a, 0), [x + a, y + d * 0.2, 0], [x + a, y + d * 0.2, sp + r * 0.5], f(a, sp + r * 0.4)], shade(col, 0.42), 0.09);
    }
    outline.push(f(len, 0), f(len, h));
    s.poly(outline, col);
    s.lines([1, 2, 3, 4].map((k) => [f(0, h * (0.2 * k)), f(0.5, h * 0.2 * k)]), shade(col, 0.4), 0.08);
    s.poly([[x, y, h], [x + len, y, h], [x + len, y + d, h], [x, y + d, h]], light(col, 0.25));
    s.poly([f(-0.2, h), f(len + 0.2, h), f(len + 0.2, h + 0.7), f(-0.2, h + 0.7)], light(col, 0.12), 0.12);
    if (o.rail) s.lines([[[x, y + d * 0.35, h + 0.1], [x + len, y + d * 0.35, h + 0.1]], [[x, y + d * 0.65, h + 0.1], [x + len, y + d * 0.65, h + 0.1]]], INK, 0.12);
  },
  /** Steel lattice mast with cross-bracing: headframes, lifts, gantries. */
  lattice(s, o) {
    const x = num(o.x, 0), y = num(o.y, 0), w = num(o.w, 4), d = num(o.d, 4), h = num(o.h, 16), z = num(o.z, 0), n = num(o.n, 4), t = num(o.top, 0.7), col = paint(o.col ?? 'steel');
    const at = (cx, cy, k) => { const q = 1 - (1 - t) * (k / n); return [x + w / 2 + (cx - 0.5) * w * q, y + d / 2 + (cy - 0.5) * d * q, z + (h * k) / n]; };
    const legs = [], brace = [];
    for (const [a, b] of [[[0, 1], [1, 1]], [[1, 1], [1, 0]], [[0, 0], [0, 1]], [[0, 0], [1, 0]]]) for (let k = 0; k < n; k++) brace.push([at(...a, k), at(...b, k + 1)], [at(...b, k), at(...a, k + 1)], [at(...a, k + 1), at(...b, k + 1)]);
    for (const c of [[0, 0], [0, 1], [1, 0], [1, 1]]) legs.push([at(...c, 0), at(...c, n)]);
    s.lines(brace, INK, 0.3); s.lines(brace, col, 0.16);
    s.lines(legs, INK, 0.6); s.lines(legs, col, 0.36);
  },
  wheel(s, o) {
    const [cx, cy] = s.p([num(o.x, 0), num(o.y, 0), num(o.z, 16)], 0), r = num(o.r, 1.8);
    s.box[1] = Math.min(s.box[1], cy - r);
    const e = (q) => `M${(cx - q * 0.86).toFixed(2)} ${cy.toFixed(2)}a${(q * 0.86).toFixed(2)} ${q.toFixed(2)} 0 1 0 ${(q * 1.72).toFixed(2)} 0a${(q * 0.86).toFixed(2)} ${q.toFixed(2)} 0 1 0 ${(-q * 1.72).toFixed(2)} 0`;
    s.add(e(r), 'none', INK, 0.5); s.add(e(r), 'none', paint(o.col ?? 'redsteel'), 0.26);
    s.add([0, 1, 2, 3].map((i) => { const a = (Math.PI * i) / 4; return `M${(cx - Math.cos(a) * r * 0.86).toFixed(2)} ${(cy - Math.sin(a) * r).toFixed(2)}L${(cx + Math.cos(a) * r * 0.86).toFixed(2)} ${(cy + Math.sin(a) * r).toFixed(2)}`; }).join(''), 'none', INK, 0.12);
  },
  beam(s, o) { box(s, { x: num(o.x, 0), y: num(o.y, 0), z: num(o.z, 0), w: num(o.w, 10), d: num(o.d, 1), h: num(o.h, 1) }, o.wall ?? 'steel'); },
  tank(s, o) { drum(s, { r: 3, h: 4, z: 12, wall: 'greensteel', ...o }); },
  tree(s, o) {
    const x = num(o.x, 0), y = num(o.y, 0), k = num(o.k, 1), col = paint(o.col ?? 'leaf');
    const [cx, cy] = s.p([x, y, 0], 0);
    s.add(`M${(cx - 0.25 * k).toFixed(2)} ${cy.toFixed(2)}L${(cx - 0.12 * k).toFixed(2)} ${(cy - 2.6 * k).toFixed(2)}H${(cx + 0.18 * k).toFixed(2)}L${(cx + 0.3 * k).toFixed(2)} ${cy.toFixed(2)}Z`, PAINT.oak, INK, 0.1);
    if (o.kind === 'fir') {
      for (let i = 0; i < 3; i++) { const b = cy - (1 + i * 1.7) * k, q = (2 - i * 0.5) * k; s.add(`M${(cx - q).toFixed(2)} ${b.toFixed(2)}L${cx.toFixed(2)} ${(b - 2.8 * k).toFixed(2)}L${(cx + q).toFixed(2)} ${b.toFixed(2)}Q${cx.toFixed(2)} ${(b + 0.7 * k).toFixed(2)} ${(cx - q).toFixed(2)} ${b.toFixed(2)}Z`, i % 2 ? light('#5e7452', 0.1) : '#5e7452', INK, 0.12); }
      s.box[1] = Math.min(s.box[1], cy - 7.4 * k);
    } else if (o.kind === 'poplar') {
      s.add(`M${cx.toFixed(2)} ${(cy - 1.4 * k).toFixed(2)}c${-1.5 * k} ${-1.6 * k} ${-1.1 * k} ${-5.6 * k} 0 ${-7.4 * k}c${1.1 * k} ${1.8 * k} ${1.5 * k} ${5.8 * k} 0 ${7.4 * k}Z`, col, INK, 0.13);
      s.box[1] = Math.min(s.box[1], cy - 9 * k);
    } else {
      const r = 2 * k;
      s.add(`M${(cx - r).toFixed(2)} ${(cy - 3 * k).toFixed(2)}c${-0.9 * k} ${-1.3 * k} ${0.1 * k} ${-2.4 * k} ${0.9 * k} ${-2.3 * k}c${0.3 * k} ${-1.5 * k} ${2.2 * k} ${-1.5 * k} ${2.5 * k} ${-0.1 * k}c${1.4 * k} ${-0.1 * k} ${1.7 * k} ${1.6 * k} ${0.7 * k} ${2.4 * k}c${-0.8 * k} ${1 * k} ${-3.2 * k} ${1.1 * k} ${-4.1 * k} 0Z`, col, INK, 0.13);
      s.add(`M${(cx + 0.1 * k).toFixed(2)} ${(cy - 2.5 * k).toFixed(2)}c${1.2 * k} ${0.1 * k} ${2 * k} ${-0.6 * k} ${1.9 * k} ${-1.8 * k}`, 'none', shade(col, 0.4), 0.12);
      s.box = [Math.min(s.box[0], cx - 2.9 * k), Math.min(s.box[1], cy - 6.7 * k), Math.max(s.box[2], cx + 2.7 * k), s.box[3]];
    }
  },
  hedge(s, o) { box(s, { x: num(o.x, 0), y: num(o.y, 0), w: num(o.w, 8), d: num(o.d, 1), h: num(o.h, 1.6) }, o.col ?? 'leaf'); },
  wall(s, o) {
    const b = { x: num(o.x, 0), y: num(o.y, 0), z: 0, w: num(o.w, 8), d: num(o.d, 0.5), h: num(o.h, 2.2) };
    box(s, b, o.wall ?? 'stone');
    if (o.gate) s.many([arched(frontFace(b), b.w * 0.5 - 1.3, 0, 2.6, b.h * 0.86)], paint(o.doorCol ?? 'oak'), 0.12);
  },
  /** Flat water, setts or grass laid under the buildings. */
  slab(s, o) {
    const x = num(o.x, 0), y = num(o.y, 0), w = num(o.w, 12), d = num(o.d, 4), col = paint(o.col ?? 'water');
    s.poly([[x, y, 0], [x + w, y, 0], [x + w, y + d, 0], [x, y + d, 0]], col, 0.12);
    if ((o.col ?? 'water') === 'water') s.lines([0.25, 0.5, 0.75].map((t) => [[x + w * 0.1 + w * t * 0.2, y + d * t, 0], [x + w * 0.45 + w * t * 0.3, y + d * t, 0]]), light(col, 0.5), 0.14);
  },
  /** Free-standing column hall: colonnades and canopies. */
  colonnade(s, o) {
    const x = num(o.x, 0), y = num(o.y, 0), w = num(o.w, 14), d = num(o.d, 4), h = num(o.h, 4), n = num(o.n, 7);
    s.poly([[x, y, 0], [x + w, y, 0], [x + w, y, h], [x, y, h]], shade(paint(o.wall ?? 'cream'), 0.35), 0.1);
    for (let i = 0; i < n; i++) box(s, { x: x + ((w - 0.5) * i) / (n - 1), y: y + d - 0.5, w: 0.5, d: 0.5, h }, o.wall ?? 'cream');
    OBJECTS.house(s, { ...o, x, y, z: h, w, d, s: 1, h: 0.9, win: 'none', door: 'none', roof: o.roof ?? 'low', rh: o.rh ?? 1.5 });
  },
};

function drum(s, o) {
  const x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 0), r = num(o.r, 5), h = num(o.h, 10), t = num(o.taper, 1), col = paint(o.wall);
  const [cx, cy] = s.p([x, y, z], 0);
  const R = r * 1.22, E = r * 0.7, q = R * t, F = E * t, top = cy - h;
  s.box = [Math.min(s.box[0], cx - R), Math.min(s.box[1], top - F), Math.max(s.box[2], cx + R), Math.max(s.box[3], cy + E)];
  const n = (v) => v.toFixed(2);
  s.add(`M${n(cx - R)} ${n(cy)}L${n(cx - q)} ${n(top)}H${n(cx + q)}L${n(cx + R)} ${n(cy)}A${n(R)} ${n(E)} 0 0 1 ${n(cx - R)} ${n(cy)}Z`, col, INK, 0.16);
  s.add(`M${n(cx + R * 0.25)} ${n(cy + E * 0.97)}L${n(cx + q * 0.25)} ${n(top)}H${n(cx + q)}L${n(cx + R)} ${n(cy)}A${n(R)} ${n(E)} 0 0 1 ${n(cx + R * 0.25)} ${n(cy + E * 0.97)}Z`, shade(col, 0.22), 'none', 0);
  if (o.tiers) {
    const wins = [];
    const tiers = num(o.tiers, 2);
    for (let k = 0; k < tiers; k++) for (let i = 0; i < 9; i++) {
      const a = Math.PI * (0.08 + (0.84 * i) / 8), wx = cx - R * Math.cos(a), wy = cy + E * Math.sin(a) - (h * (k + 0.22)) / tiers, ww = Math.max(0.12, 0.62 * Math.sin(a)) * (r / 7), wh = (h / tiers) * 0.5;
      wins.push(`M${n(wx - ww)} ${n(wy)}V${n(wy - wh)}Q${n(wx)} ${n(wy - wh - ww * 1.4)} ${n(wx + ww)} ${n(wy - wh)}V${n(wy)}Z`);
    }
    s.add(wins.join(''), '#4e5f66', INK, 0.09);
    for (let k = 1; k <= tiers; k++) s.add(`M${n(cx - R)} ${n(cy - (h * k) / tiers)}A${n(R)} ${n(E)} 0 0 0 ${n(cx + R)} ${n(cy - (h * k) / tiers)}`, 'none', INK, 0.2);
  } else if (o.bands) for (let k = 1; k < 4; k++) s.add(`M${n(cx - R)} ${n(cy - (h * k) / 4)}A${n(R)} ${n(E)} 0 0 0 ${n(cx + R)} ${n(cy - (h * k) / 4)}`, 'none', shade(col, 0.45), 0.12);
  s.add(`M${n(cx - q)} ${n(top)}A${n(q)} ${n(F)} 0 1 0 ${n(cx + q)} ${n(top)}A${n(q)} ${n(F)} 0 1 0 ${n(cx - q)} ${n(top)}Z`, o.cap ? paint(o.cap) : t < 1 ? PAINT.black : light(col, 0.2), INK, 0.14);
  if (o.domed) {
    const dh = num(o.domed, 3), dc = paint(o.cap ?? 'steel');
    s.box[1] = Math.min(s.box[1], top - dh * 1.2);
    s.add(`M${n(cx - q)} ${n(top)}C${n(cx - q * 0.8)} ${n(top - dh * 1.15)} ${n(cx + q * 0.8)} ${n(top - dh * 1.15)} ${n(cx + q)} ${n(top)}A${n(q)} ${n(F)} 0 0 1 ${n(cx - q)} ${n(top)}Z`, dc, INK, 0.16);
    s.add([-0.6, -0.2, 0.2, 0.6].map((k) => `M${n(cx + q * k)} ${n(top + F * Math.sqrt(1 - k * k))}Q${n(cx + q * k * 0.9)} ${n(top - dh * 0.6)} ${n(cx)} ${n(top - dh * 0.86)}`).join(''), 'none', shade(dc, 0.4), 0.1);
  }
}

export function parse(spec) {
  return spec.split(';').map((part) => {
    const [name, ...words] = part.trim().split(/\s+/);
    if (!OBJECTS[name]) throw new Error(`Unknown object "${name}" in "${spec}"`);
    return { name, options: Object.fromEntries(words.map((w) => { const i = w.indexOf('='); return i < 0 ? [w, true] : [w.slice(0, i), w.slice(i + 1)]; })) };
  });
}

/** @returns an SVG document for one description. The same text and seed always give the same drawing. */
export function draw(spec, seed = spec, { ground = true } = {}) {
  const objects = parse(spec);
  const s = new Sheet(seed);
  for (const { name, options } of objects) OBJECTS[name](s, options);
  if (ground) {
    const [a, , c, d] = s.box;
    const w = c - a, m = (a + c) / 2, y = d - w * 0.2, r = seeded(`${seed}g`);
    const k = () => (0.92 + r() * 0.16);
    const n = (v) => v.toFixed(2);
    const start = `${n(m - w * 0.56 * k())} ${n(y)}`;
    const blob = `M${start}C${n(m - w * 0.5)} ${n(y - w * 0.17 * k())} ${n(m - w * 0.2)} ${n(y - w * 0.24 * k())} ${n(m + w * 0.1)} ${n(y - w * 0.2)}S${n(m + w * 0.6 * k())} ${n(y - w * 0.12)} ${n(m + w * 0.57 * k())} ${n(y + w * 0.02)}S${n(m + w * 0.26)} ${n(d + w * 0.075 * k())} ${n(m)} ${n(d + w * 0.06)}S${n(m - w * 0.6)} ${n(y + w * 0.14 * k())} ${start}Z`;
    s.out.unshift({ d: blob, fill: '#d9bd8c', stroke: 'none', w: 0 });
    s.box = [m - w * 0.62, s.box[1], m + w * 0.64, d + w * 0.08];
  }
  return s.svg();
}
