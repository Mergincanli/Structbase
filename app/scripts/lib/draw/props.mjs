// Everything around the houses: trees, walls, water, bridges, steelwork, and the ground itself.
import { face, extrude, box, lathe, project, frustum } from './solid.mjs';
import { paint, shade, light, lit } from './pen.mjs';
import { wall, facade, rect, opening, surface } from './walls.mjs';
import { shell, up, cover, turnedRoof, finial, smoke, lumps, TURNED } from './roofs.mjs';
import { house, prism, normal, walled, balcony, capSlab, ngon } from './houses.mjs';

const num = (v, d) => (v === undefined || v === true ? d : Number(v));
const E = [0.7071, -0.7071];
/** A point on the sheet of paper that stands upright at (x, y): u metres to the right, v up. */
const board = (x, y, z = 0) => (u, v) => [x + E[0] * u * 0.8165, y + E[1] * u * 0.8165, z + v];

const solidOf = (t, faces, colour, more) => { for (const f of faces) f.fill ??= lit(paint(colour), f.n); t.scene.solid(faces, more); return faces; };

function blob(at, cx, cy, rx, ry, rand, n = 9, rough = 0.22) {
  const turn = rand() * 2;
  return Array.from({ length: n }, (_, i) => { const a = turn + (i / n) * Math.PI * 2, k = 1 - rough / 2 + rand() * rough + (i % 2 ? 0.07 : -0.03); return at(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k); });
}

const TREES = {
  /** A round-headed tree in two tones with a few leaf marks. */
  round(at, k, c, rand) {
    const r = () => (rand() - 0.5) * 0.3 * k, big = [[-1.15, 3.7, 1.15], [1.1, 3.75, 1.2], [0, 3.4, 1.2], [-0.65, 4.9, 1.2], [0.75, 4.95, 1.1], [0.05, 5.5, 1.05]].map(([u, v, w]) => [u * k + r(), v * k + r(), w * k]);
    const hi = [[-1.15, 4.05, 0.7], [-0.6, 5.2, 0.85], [0.35, 5.6, 0.7]].map(([u, v, w]) => [u * k + r() * 0.5, v * k + r() * 0.5, w * k]);
    const marks = [[-1.3, 3.3], [0.5, 3], [1.2, 4], [0.1, 4.4], [1, 5]].map(([u, v]) => { const x = (u + rand() * 0.3) * k, y = (v + rand() * 0.3) * k; return [[at(x - 0.26 * k, y + 0.1 * k), at(x, y - 0.06 * k), 0], [at(x, y - 0.06 * k), at(x + 0.26 * k, y + 0.12 * k), 0]]; }).flat();
    return [{ polys: [[at(-0.26 * k, 0), at(0.28 * k, 0), at(0.15 * k, 2.8 * k), at(-0.12 * k, 2.8 * k)]], fill: paint('oak'), ink: 0.55 }, ...lumps(at, big, shade(c, 0.12), rand, { ink: 0.62 }), { polys: lumps(at, hi, c, rand)[0].polys, fill: light(c, 0.12), soft: true }, { segs: marks, c: shade(c, 0.46), w: 0.42 }];
  },
  fir(at, k, c) {
    const out = [{ polys: [[at(-0.2 * k, 0), at(0.2 * k, 0), at(0.14 * k, 1.2 * k), at(-0.14 * k, 1.2 * k)]], fill: paint('oak'), ink: 0.5 }];
    [[0.9, 1.95, 2.6], [2.5, 1.5, 2.4], [4, 1.02, 2.5]].forEach(([v, w, h], i) => {
      const p = [at(0, (v + h) * k), at(w * 0.46 * k, (v + h * 0.42) * k), at(w * k, v * k), at(w * 0.4 * k, (v + 0.14) * k), at(0, (v - 0.22) * k), at(-w * 0.45 * k, (v + 0.12) * k), at(-w * k, (v + 0.06) * k), at(-w * 0.46 * k, (v + h * 0.42) * k)];
      out.push({ polys: [p], fill: i % 2 ? c : shade(c, 0.08), ink: 0.62 }, { polys: [[p[0], p[1], p[2], p[3], at(0.12 * k, (v + 0.4) * k)]], fill: shade(c, 0.22) });
    });
    return out;
  },
  /** Tall and narrow: poplars and cypresses. */
  poplar(at, k, c, rand) {
    const p = [[0.05, 8.6], [0.62, 6.8], [0.95, 4.4], [0.8, 2.2], [0.1, 1.2], [-0.75, 2.1], [-0.92, 4.2], [-0.55, 6.6]].map(([u, v]) => at(u * k, (v + rand() * 0.2) * k));
    return [{ polys: [[at(-0.16 * k, 0), at(0.16 * k, 0), at(0.1 * k, 1.8 * k), at(-0.1 * k, 1.8 * k)]], fill: paint('oak'), ink: 0.45 }, { polys: [p], fill: c, ink: 0.72, soft: true }, { polys: [[[0.15, 7.6], [0.55, 5.6], [0.7, 3.6], [0.5, 2], [0.12, 2.4], [0.25, 5]].map(([u, v]) => at(u * k, v * k))], fill: shade(c, 0.17), soft: true }, { segs: [[at(-0.3 * k, 3 * k), at(-0.2 * k, 3.7 * k), 0], [at(-0.12 * k, 4.8 * k), at(-0.05 * k, 5.6 * k), 0]], c: shade(c, 0.42), w: 0.34 }];
  },
  /** An umbrella pine. */
  pine(at, k, c, rand) {
    return [{ polys: [[at(-0.2 * k, 0), at(0.2 * k, 0), at(0.24 * k, 4.4 * k), at(0.02 * k, 4.4 * k)]], fill: paint('oak'), ink: 0.5 }, { segs: [[at(0.1 * k, 3.2 * k), at(1 * k, 4.6 * k), 0], [at(0.1 * k, 3.4 * k), at(-0.9 * k, 4.6 * k), 0]], c: paint('oak'), w: 1 }, ...lumps(at, [[-1.75, 4.95, 0.85], [-0.75, 5.25, 1.1], [0.55, 5.35, 1.15], [1.7, 5, 0.9], [0, 4.9, 1.1]].map(([u, v, w]) => [u * k, v * k, w * k, 0.72]), shade(c, 0.1), rand, { ink: 0.6 }), { polys: lumps(at, [[-1.5, 5.25, 0.5], [-0.6, 5.65, 0.75], [0.5, 5.75, 0.7]].map(([u, v, w]) => [u * k, v * k, w * k, 0.6]), c, rand)[0].polys, fill: light(c, 0.14), soft: true }];
  },
  palm(at, k, c) {
    const top = [0.25 * k, 5 * k], out = [{ polys: [[at(-0.18 * k, 0), at(0.2 * k, 0), at(0.36 * k, 5 * k), at(0.14 * k, 5 * k)]], fill: paint('greyoak'), ink: 0.5 }];
    for (const [u, v, b] of [[-2.1, 4.4, 1.2], [-1.6, 5.7, 1], [-0.4, 6.6, 0.4], [1, 6.4, 0.5], [2, 5.5, 1], [2.4, 4.2, 1.2]]) { const e = [top[0] + u * k * 0.95, v * k], m = [(top[0] + e[0]) / 2, (top[1] + e[1]) / 2 + b * 0.55 * k]; out.push({ polys: [[at(...top), at(m[0], m[1] + 0.2 * k), at(...e), at(m[0], m[1] - 0.28 * k)]], fill: u < 0 ? c : shade(c, 0.14), ink: 0.5 }); }
    return out;
  },
  birch(at, k, c, rand) {
    return [{ polys: [[at(-0.15 * k, 0), at(0.17 * k, 0), at(0.1 * k, 5.4 * k), at(-0.05 * k, 5.4 * k)]], fill: paint('white'), ink: 0.45 }, { segs: [[at(-0.08 * k, 1 * k), at(0.08 * k, 1 * k), 0], [at(-0.05 * k, 1.9 * k), at(0.12 * k, 1.95 * k), 0], [at(-0.08 * k, 0.4 * k), at(0.04 * k, 0.42 * k), 0]], w: 0.6 }, { polys: [blob(at, 0.05, 5.1 * k, 1.35 * k, 2.3 * k, rand, 10, 0.3)], fill: c, ink: 0.7, soft: true }, { polys: [blob(at, -0.35 * k, 5.8 * k, 0.7 * k, 1.1 * k, rand, 8, 0.3)], fill: light(c, 0.16), soft: true }];
  },
  bush(at, k, c, rand) { return [...lumps(at, [[-0.7 * k, 0.6 * k, 0.65 * k], [0.7 * k, 0.6 * k, 0.65 * k], [0, 0.95 * k, 0.8 * k]], shade(c, 0.1), rand, { ink: 0.55 }), { polys: lumps(at, [[-0.25 * k, 1.2 * k, 0.45 * k], [-0.8 * k, 0.8 * k, 0.3 * k]], c, rand)[0].polys, fill: light(c, 0.12), soft: true }]; },
};

export const OBJECTS = {
  house,
  /** Houses side by side; values split by "/" go from house to house, and x means "not on this one". */
  row(t, o) {
    const n = num(o.n, 3), pick = (v, i) => (typeof v === 'string' && v.includes('/') ? v.split('/')[i % v.split('/').length] : v);
    let x = num(o.x, 0);
    for (let i = 0; i < n; i++) {
      const h = Object.fromEntries(Object.entries(o).map(([k, v]) => [k, pick(v, i)]).filter(([, v]) => v !== 'x')), w = num(h.w, 5.4), last = i === n - 1;
      house(t, { ...h, n: undefined, name: 'row house', x, w, near: h.near ?? (['eaves', 'low', 'thatch', undefined].includes(h.roof) ? (last ? 0.3 : 0) : undefined), first: i === 0 ? undefined : false, eaves: h.eaves ?? (['gable', 'halfhip'].includes(h.roof) ? 0.16 : undefined) });
      x += w;
    }
  },
  tower(t, o) {
    const w = num(o.w, 4.6);
    house(t, { name: 'tower', w, d: w, s: 4, b: 1, bs: 1, roof: 'spire', door: 'none', win: 'arch', winw: 0.8, cornice: ['spire', 'pyramid', 'gable', 'eaves', 'hip'].includes(o.roof ?? 'spire') ? 'none' : undefined, ...o });
  },
  /** A round or many-sided building with a turned roof: turrets, drums, rotundas. */
  drum(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 0), r = num(o.r, 4), h = num(o.h, 9), sides = num(o.sides, r > 5 ? 22 : r > 3 ? 16 : 12), s = num(o.s, 2);
    prism(t, { win: 'arch', door: 'none', ...o, w: undefined, s, winw: o.winw ?? 1.1, everyOther: num(o.every, 1) }, x, y, r, z, h, sides);
    t.scene.stand(o.name ?? 'drum', x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, z, z + h);
    t.feet(x - r, y - r, x + r, y + r, z, z + h, o.wet);
    if (o.cornice !== 'none') capSlab(t, ngon(x, y, r + 0.24, sides), z + h - 0.2, 0.34, o.cornice ?? o.trim ?? o.wall ?? 'stucco', { crease: 0 });
    if (o.roof && o.roof !== 'flat') turnedRoof(t.scene, { tip: o.tip, ...o, top: o.top ?? 'slate' }, x, y, z + h + 0.12, r * num(o.wide, 1.03), num(o.rh, r * (o.roof === 'cone' ? 1.7 : 0.8)), o.roof, { sides: sides < 9 ? sides : Math.max(14, sides), rand: t.rand });
  },
  /** A factory chimney. */
  stack(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 0), r = num(o.r, 1.05), h = num(o.h, 18), top = r * num(o.taper, 0.66), c = o.wall ?? 'brick';
    const base = box(x - r * 1.3, y - r * 1.3, z, r * 2.6, r * 2.6, h * 0.1);
    solidOf(t, base.all, c);
    const q = lathe(x, y, [[r, z + h * 0.1], [top, z + h * 0.93], [top * 1.28, z + h * 0.95, 1], [top * 1.22, z + h, 1]], { sides: 12 });
    for (const f of q.all) { const s = f.n[0] * -0.35 + f.n[1] * 0.72; f.fill = f.tag === 'top' ? '#3b302b' : s > 0.35 ? light(paint(c), 0.05) : s > -0.1 ? shade(paint(c), 0.08) : shade(paint(c), 0.26); }
    for (let i = 1; i < 4 && o.bands; i++) { const v = i / 4; for (const f of q.walls) if (f.ring === 0) f.on.push({ segs: [[f.p[0].map((a, k) => a + (f.p[3][k] - a) * v), f.p[1].map((a, k) => a + (f.p[2][k] - a) * v), 0]], c: '#40342f', w: 0.6 }); }
    t.scene.solid(q.all, { crease: 0.45 });
    t.scene.stand('stack', x - r, y - r, x + r, y + r, z, z + h); t.feet(x - r * 1.3, y - r * 1.3, x + r * 1.3, y + r * 1.3, z, h * 0.7);
    if (o.smoke) smoke(t.scene, x, y, z + h, t.rand, num(o.smoke, 1.5));
  },
  /** A brick bottle: pottery kilns, hop kilns, lime kilns. */
  kiln(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 0), r = num(o.r, 3), h = num(o.h, 14), c = paint(o.wall ?? 'brick');
    const q = lathe(x, y, [[r, z], [r * 1.04, z + h * 0.14], [r * 0.97, z + h * 0.32], [r * 0.74, z + h * 0.52], [r * 0.48, z + h * 0.7], [r * 0.36, z + h * 0.9], [r * 0.44, z + h * 0.93, 1], [r * 0.42, z + h, 1]], { sides: 16 });
    for (const f of q.all) { const s = f.n[0] * -0.35 + f.n[1] * 0.72 + f.n[2] * 0.3; f.fill = f.tag === 'top' ? '#3b302b' : s > 0.42 ? light(c, 0.07) : s > -0.02 ? shade(c, 0.05) : shade(c, 0.24); if (f.ring < 5 && f.tag !== 'top' && t.rand() < 0.4) f.on.push({ segs: [[0.2, 0.62], [0.36, 0.9]].map(([a, b], i) => [a, b].map((k) => [0, 1, 2].map((m) => { const v = 0.35 + i * 0.3, lo = f.p[0][m] + (f.p[1][m] - f.p[0][m]) * k, hi = f.p[3][m] + (f.p[2][m] - f.p[3][m]) * k; return lo + (hi - lo) * v; })).concat(0)), c: shade(c, 0.36), w: 0.26 }); }
    t.scene.solid(q.all, { crease: 0.4 });
    t.scene.stand('kiln', x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, z, z + h); t.feet(x - r, y - r, x + r, y + r, z, h * 0.7);
    if (o.smoke) smoke(t.scene, x, y, z + h, t.rand, num(o.smoke, 1.2));
  },
  /** A bank of earth or rock that falls towards the viewer; `pipes` lays pipelines down it. */
  slope(t, o) {
    const x = num(o.x, 0), y = num(o.y, -8), w = num(o.w, 14), d = num(o.d, 8), h = num(o.h, 10), c = paint(o.wall ?? 'leaf'), flat = num(o.flat, 1.2), f = extrude([[y, 0], [y + d, 0], [y + flat, h], [y, h]], 'x', x, x + w);
    for (const g of f.all) g.fill = lit(shade(c, 0.05), g.n);
    const top = f.sides.find((g) => g.n[1] > 0.05 && g.n[2] > 0.05), at = (u, v) => [x + u, y + d + (flat - d) * v, h * v], n = num(o.pipes, 0), segs = [];
    for (let i = 0; i < w * h * 0.12; i++) { const u = 0.4 + t.rand() * (w - 1.2), v = 0.06 + t.rand() * 0.86; segs.push([at(u, v), at(u + 0.5, v + 0.03), 0]); }
    top.on.push({ segs, c: shade(c, 0.36), w: 0.32 });
    if (n) { const pipes = Array.from({ length: n }, (_, i) => { const u = w * (0.5 + (i - (n - 1) / 2) * 0.17); return [at(u, 0), at(u, 1), 0]; }); top.on.push({ segs: pipes, c: '#2d1d14', w: 0, wide: 1.25 }, { segs: pipes, c: paint(o.col ?? 'steel'), w: 0, wide: 0.9 }, { segs: pipes.map(([a, b]) => [[a[0] - 0.2, a[1], a[2]], [b[0] - 0.2, b[1], b[2]], 0]), c: light(paint(o.col ?? 'steel'), 0.3), w: 0, wide: 0.2 }); }
    t.scene.solid(f.all, { crease: 0.4 });
    t.scene.stand('slope', x, y, x + w, y + d, 0, h); t.feet(x, y, x + w, y + d, 0, h * 0.4, false);
  },
  /** A tank: gasholders, water towers, silos. */
  tank(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 0), r = num(o.r, 3), h = num(o.h, 4), c = paint(o.wall ?? 'greensteel'), cap = num(o.domed, r * 0.35), sides = 18, under = num(o.under, 0);
    const rings = [...(under ? [[r * 0.35, z - under], [r, z, 1]] : [[r, z]]), [r, z + h], [r * 1.05, z + h + 0.1, 1], [r * 0.72, z + h + cap * 0.62, 1], [r * 0.3, z + h + cap * 0.94], [0, z + h + cap]], q = lathe(x, y, rings, { sides });
    for (const f of q.all) { const s = f.n[0] * -0.35 + f.n[1] * 0.72 + f.n[2] * 0.5, k = f.p.every((p) => p[2] >= z + h - 0.01) ? paint(o.cap ?? o.wall ?? 'steel') : c; f.fill = s > 0.55 ? light(k, 0.12) : s > 0.05 ? k : shade(k, 0.24); }
    for (const f of q.walls) if (f.p.length === 4 && f.ring === (under ? 1 : 0)) { if (f.tag % 3 === 0) f.on.push({ segs: [[f.p[0], f.p[3], 0]], c: shade(f.fill, 0.35), w: 0.3 }); if (o.bands) for (const v of [0.33, 0.66]) f.on.push({ segs: [[f.p[0].map((a, k) => a + (f.p[3][k] - a) * v), f.p[1].map((a, k) => a + (f.p[2][k] - a) * v), 0]], c: shade(f.fill, 0.35), w: 0.4 }); }
    t.scene.solid(q.all, { crease: 0.5 });
    t.scene.stand('tank', x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, z - under, z + h); t.feet(x - r, y - r, x + r, y + r, z, z + h);
    if (o.tip) finial(t.scene, x, y, z + h + cap, o);
  },
  /** Arches carrying a deck. `rail` lays track on it, `tiers` stacks a second row. */
  viaduct(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 0), n = num(o.n, 4), w = num(o.w, 5), h = num(o.h, 10), d = num(o.d, 3.2), col = o.wall ?? 'stone', len = n * w, pier = num(o.pier, 0.16), line = [];
    const flat = num(o.rise, 1);
    for (let i = 0; i < n; i++) {
      const a = x + w * i + (i ? w * pier * 0.5 : w * pier), b = x + w * (i + 1) - (i === n - 1 ? w * pier : w * pier * 0.5), r = (b - a) / 2, sp = Math.max(0.2, h - 1.1 - r * flat);
      if (i === 0) line.push([x, z]);
      line.push([a, z]);
      for (let k = 0; k <= 10; k++) line.push([(a + b) / 2 - r * Math.cos((Math.PI * k) / 10), z + sp + r * flat * Math.sin((Math.PI * k) / 10)]);
      line.push([b, z]);
    }
    line.push([x + len, z], [x + len, z + h], [x, z + h]);
    const per = 13, q = extrude(line, 'y', y, y + d, { round: (i) => (i > 0 && i < n * per ? `a${Math.floor((i - 1) / per)}` : undefined) });
    for (const f of q.all) { f.fill = lit(paint(col), f.n); if (f.n[2] < -0.05 || (f.tag !== 'near' && f.tag !== n * per + 1 && f.n[0] > 0.5)) f.fill = shade(paint(col), 0.34); }
    const wl = wall([x, y + d], [x + len, y + d], z, q.near, t.rand), holes = Array.from({ length: n }, (_, i) => [w * i + w * 0.1, 0, w * 0.8, h - 1]);
    const marks = []; // the ring of stones over each arch
    if (o.ring !== 'none') for (let i = 0; i < n; i++) { const a = w * i + (i ? w * pier * 0.5 : w * pier), b = w * (i + 1) - (i === n - 1 ? w * pier : w * pier * 0.5), r = (b - a) / 2, sp = Math.max(0.2, h - 1.1 - r * flat); for (let k = 0; k < 10; k++) { const p = (v) => [(a + b) / 2 - (r + 0.42) * Math.cos((Math.PI * v) / 10), sp + (r * flat + 0.42) * Math.sin((Math.PI * v) / 10)]; marks.push([p(k), p(k + 1)]); } }
    wl.line(marks, shade(paint(col), 0.34), 0.34);
    if (surface(col)) { const segs = []; for (let i = 0; i < len * h * 0.05; i++) { const u = t.rand() * (len - 1.4), v = t.rand() * (h - 1); if (holes.some(([a, , c, k]) => u + 1.1 > a && u < a + c && v < k)) continue; segs.push([[u, v], [u + 0.9, v]]); } wl.line(segs, shade(paint(col), 0.3), 0.26); }
    t.scene.solid(q.all, { crease: 0.45 });
    const edge = num(o.edge, 0.55); // parapets on both sides, the deck between them
    for (const b of [box(x - 0.1, y - 0.12, z + h, len + 0.2, 0.34, edge), box(x - 0.1, y + d - 0.22, z + h, len + 0.2, 0.34, edge)]) solidOf(t, b.all, o.trim ?? col, { outline: 0.62, crease: 0.4, meets: false });
    if (o.rail) t.scene.loose([x + len / 2, y + d * 0.5, z + h + 0.05], [{ segs: [0.38, 0.62].map((k) => [[x, y + d * k, z + h + 0.06], [x + len, y + d * k, z + h + 0.06], 0]), w: 0.45 }], [[x, y, z + h], [x + len, y, z + h], [x + len, y + d, z + h]]);
    t.scene.stand('viaduct', x, y, x + len, y + d, z, z + h); t.feet(x, y, x + len, y + d, z, h * 0.5);
  },
  /** Steel lattice: headframes, lifts, bridge towers. `top` is its width at the head as a share of the foot. */
  lattice(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), w = num(o.w, 4), d = num(o.d, 4), h = num(o.h, 16), z = num(o.z, 0), n = num(o.n, 4), q = num(o.top, 0.7), col = paint(o.col ?? 'steel');
    const at = (cx, cy, k) => { const s = 1 - (1 - q) * (k / n); return [x + w / 2 + (cx - 0.5) * w * s, y + d / 2 + (cy - 0.5) * d * s, z + (h * k) / n]; };
    const side = (a, b, dim, behind) => {
      const c = dim ? shade(col, 0.22) : col, brace = [], legs = [];
      for (let k = 0; k < n; k++) { brace.push([at(...a, k), at(...b, k + 1), 0], [at(...b, k), at(...a, k + 1), 0], [at(...a, k + 1), at(...b, k + 1), 0]); }
      legs.push([at(...a, 0), at(...a, n), 0], [at(...b, 0), at(...b, n), 0]);
      const f = face([at(...a, 0), at(...b, 0), at(...b, n), at(...a, n)]);
      f.on = [{ segs: brace, c: '#2d1d14', w: 0, wide: 0.42 }, { segs: brace, c, w: 0, wide: 0.24 }, { segs: legs, c: '#2d1d14', w: 0, wide: 0.72 }, { segs: legs, c: behind ? shade(c, 0.1) : light(c, 0.08), w: 0, wide: 0.46 }];
      f.id = ++t.scene.count; f.sheet = true; t.scene.faces.push(f);
    };
    side([0, 0], [1, 0], true, true); side([0, 0], [0, 1], true, true); side([1, 1], [1, 0], true); side([0, 1], [1, 1], false);
    t.scene.stand('lattice', x, y, x + w, y + d, z, z + h); t.feet(x, y, x + w, y + d, z, h * 0.35);
    if (o.shoes !== 'none' && z === 0) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) solidOf(t, box(x + a * w - 0.5, y + b * d - 0.5, 0, 1, 1, 0.5).all, 'greystone', { outline: 0.6, crease: 0.36, meets: false });
  },
  /** Shukhov's towers: straight bars leaning both ways between two rings make a waist. `tiers` stacks them. */
  net(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), z0 = num(o.z, 0), r = num(o.r, 5), top = num(o.top, 0.4) * r, h = num(o.h, 20), tiers = num(o.tiers, 1), n = num(o.n, 12), col = paint(o.col ?? 'steel');
    const wide = (k) => r + (top - r) * (k / tiers), at = (q, a, z) => [x + q * Math.cos(a), y + q * Math.sin(a), z], turn = (Math.PI * 2) / n, near = (a) => Math.cos(a - Math.PI / 4) > -0.05;
    const back = [], front = [], hoops = [[], []];
    for (let k = 0; k < tiers; k++) {
      const lo = z0 + (h * k) / tiers, hi = z0 + (h * (k + 1)) / tiers, a = wide(k), b = wide(k + 1);
      for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const u = i * turn, v = u + s * turn * 1.5; (near((u + v) / 2) ? front : back).push([at(a, u, lo), at(b, v, hi), 0]); }
      for (const [q, zz] of [...(k ? [] : [[a, lo]]), [b, hi], [(a + b) / 2 * 0.93, (lo + hi) / 2]]) for (let i = 0; i < 24; i++) { const u = (i * Math.PI) / 12, v = u + Math.PI / 12; hoops[near((u + v) / 2) ? 1 : 0].push([at(q, u, zz), at(q, v, zz), 0]); }
    }
    const bars = (segs, c, w) => [{ segs, c: '#2d1d14', w: 0, wide: w + 0.2 }, { segs, c, w: 0, wide: w }], hull = [at(r, -Math.PI / 4, z0), at(r, (3 * Math.PI) / 4, z0), at(r, Math.PI / 4, z0), at(top, -Math.PI / 4, z0 + h), at(top, (3 * Math.PI) / 4, z0 + h), at(top, (-3 * Math.PI) / 4, z0 + h)];
    t.scene.loose([x, y, z0 + 0.02], [...bars(back, shade(col, 0.3), 0.2), ...bars(hoops[0], shade(col, 0.3), 0.3), ...bars(front, col, 0.24), ...bars(hoops[1], light(col, 0.08), 0.36)], hull);
    if (o.tip) finial(t.scene, x, y, z0 + h, o);
    t.scene.stand('net', x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, z0, z0 + h); t.feet(x - r, y - r, x + r, y + r, z0, h * 0.3);
  },
  /** A cable or a rope from (x, y, z) to (x2, y2, z2), hanging `sag` metres below the straight line. */
  cable(t, o) {
    const a = [num(o.x, 0), num(o.y, 0), num(o.z, 10)], b = [num(o.x2, 10), num(o.y2, a[1]), num(o.z2, a[2])], sag = num(o.sag, 1), n = sag ? 10 : 1;
    const at = (k) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * k - (i === 2 ? sag * 4 * k * (1 - k) : 0)), pts = Array.from({ length: n + 1 }, (_, i) => at(i / n)), segs = pts.slice(1).map((p, i) => [pts[i], p, 0]);
    if (o.hang) for (let i = 1; i < n; i++) segs.push([pts[i], [pts[i][0], pts[i][1], num(o.hang, 0)], 0]);
    t.scene.loose(at(0.5), [{ segs, c: '#2d1d14', w: 0, wide: num(o.wide, 0.22) }], pts);
  },
  /** A winding wheel that hangs in a frame. */
  wheel(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 16), r = num(o.r, 1.8), c = paint(o.col ?? 'redsteel'), ring = (k) => Array.from({ length: 18 }, (_, i) => [x, y + k * Math.cos((i * Math.PI) / 9), z + k * Math.sin((i * Math.PI) / 9)]);
    const loop = (k) => { const p = ring(k); return p.map((a, i) => [a, p[(i + 1) % p.length], 0]); }, spokes = [0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 4; return [[x, y - r * Math.cos(a), z - r * Math.sin(a)], [x, y + r * Math.cos(a), z + r * Math.sin(a)], 0]; });
    t.scene.loose([x, y, z], [{ segs: spokes, w: 0.45 }, { segs: loop(r), w: 0, wide: 0.5 }, { segs: loop(r), c, w: 0, wide: 0.27 }], ring(r));
  },
  /** Any block: crates, piers, girders, plinths. */
  block(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 0), w = num(o.w, 4), d = num(o.d, 1), h = num(o.h, 1), f = box(x, y, z, w, d, h);
    for (const g of f.all) g.fill = lit(paint(g.n[2] > 0.9 ? o.top ?? o.wall ?? 'stone' : o.wall ?? 'stone'), g.n);
    if (o.truss) for (const g of f.sides) if (g.n[0] + g.n[1] > 0) { const l = g.n[1] > 0.9 ? w : d, n = Math.max(2, Math.round(l / (h * 1.1))), wl = wall(g.n[1] > 0.9 ? [x, y + d] : [x + w, y + d], g.n[1] > 0.9 ? [x + w, y + d] : [x + w, y], z, g, t.rand), s = l / n; wl.fill(Array.from({ length: n }, (_, i) => rect(s * i + 0.18, 0.2, s - 0.36, h - 0.4)), shade(paint(o.wall ?? 'steel'), 0.5), 0.3); wl.line(Array.from({ length: n }, (_, i) => (i % 2 ? [[s * i + 0.1, 0.1], [s * (i + 1) - 0.1, h - 0.1]] : [[s * i + 0.1, h - 0.1], [s * (i + 1) - 0.1, 0.1]])), wl.tone(o.wall ?? 'steel'), 0, { wide: 0.24 }); }
    t.scene.solid(f.all, { meets: !o.free, outline: Math.min(1, 0.55 + Math.min(w, d, h) * 0.3), crease: 0.42 });
    t.scene.stand(o.name ?? 'block', x, y, x + w, y + d, z, z + h);
    if (z < 0.5) t.feet(x, y, x + w, y + d, z, h);
  },
  tree(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 0), k = num(o.k, 1), kind = o.kind ?? 'round', c = paint(o.col ?? { fir: 'pine', cypress: 'cypress', pine: 'pine', palm: 'pine', poplar: 'leaf' }[kind] ?? 'leaf'), at = board(x, y, z), draw = TREES[kind === 'cypress' ? 'poplar' : kind];
    if (!draw) throw new Error(`Unknown tree "${kind}"`);
    const wide = { fir: 2, poplar: 1, cypress: 1, bush: 1.4, palm: 2.6, pine: 2.7, birch: 1.5 }[kind] ?? 2.3, tall = { fir: 6.6, poplar: 8.7, cypress: 8.7, bush: 1.9, palm: 6.7, pine: 6.2, birch: 7.6 }[kind] ?? 6.5;
    t.scene.loose([x, y, z + 0.01], draw(at, k * (kind === 'cypress' ? 0.85 : 1), c, t.rand), [at(-wide * k, 0), at(wide * k, 0), at(wide * k, tall * k), at(-wide * k, tall * k)]);
    t.spot(x, y, wide * k * 0.8, kind === 'bush' ? 0.5 : 1);
  },
  /** A garden hedge, trimmed but soft along the top. */
  hedge(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), w = num(o.w, 8), d = num(o.d, 0.9), h = num(o.h, 1.2), c = paint(o.col ?? 'leaf'), f = box(x, y, 0, w, d, h);
    for (const g of f.all) { g.fill = lit(shade(c, 0.06), g.n); if (g.n[2] > 0.9) g.fill = light(c, 0.1); }
    for (const [g, l, a, b] of [[f.sides.find((s) => s.n[1] > 0.9), w, [x, y + d], [x + w, y + d]], [f.sides.find((s) => s.n[0] > 0.9), d, [x + w, y + d], [x + w, y]]]) { const wl = wall(a, b, 0, g, t.rand); wl.line(Array.from({ length: Math.ceil(l * h * 0.8) }, () => { const u = t.rand() * Math.max(0.1, l - 0.5), v = 0.15 + t.rand() * (h - 0.4); return [[u, v], [u + 0.3, v + 0.1]]; }), shade(g.fill, 0.34), 0.32); }
    t.scene.solid(f.all, { outline: 0.75, crease: 0.4 }); t.scene.stand('hedge', x, y, x + w, y + d, 0, h); t.feet(x, y, x + w, y + d, 0, h);
  },
  /** A garden or yard wall with a coping, and an arched or flat gate. `side` runs it back instead of across. */
  wall(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), l = num(o.w, 8), h = num(o.h, 2.2), th = num(o.d, 0.45), side = !!o.side, col = o.wall ?? 'stone', gw = num(o.gatew, 2.4), high = o.gate ? Math.max(h, num(o.gateh, h)) : h;
    const f = side ? box(x, y, 0, th, l, h) : box(x, y, 0, l, th, h);
    for (const g of f.all) g.fill = lit(paint(col), g.n);
    const g = f.sides.find((s) => (side ? s.n[0] : s.n[1]) > 0.9), wl = side ? wall([x + th, y + l], [x + th, y], 0, g, t.rand) : wall([x, y + th], [x + l, y + th], 0, g, t.rand);
    const mid = l * num(o.gateAt, 0.5);
    if (o.fence) wl.line(Array.from({ length: Math.floor(l / 0.4) }, (_, i) => [[0.2 + i * 0.4, 0.05], [0.2 + i * 0.4, h - 0.05]]), shade(wl.tone(col), 0.42), 0.34);
    else if (surface(col)) { const segs = []; for (let i = 0; i < l * h * 0.22; i++) { const u = t.rand() * (l - 1), v = t.rand() * (h - 0.4); if (!o.gate || Math.abs(u + 0.4 - mid) > gw / 2 + 0.6) segs.push([[u, v + 0.1], [u + 0.7, v + 0.1]]); } wl.line(segs, shade(wl.tone(col), 0.32), 0.26); }
    if (o.gate && high <= h + 0.2) { const kind = o.gate === 'flat' ? 'rect' : 'arch', gh = Math.min(h * 0.84, 3.2); wl.fill([opening(kind, mid - gw / 2 - 0.22, 0, gw + 0.44, gh + 0.22)], wl.tone(o.trim ?? 'stone', 0.1), 0.3); wl.fill([opening(kind, mid - gw / 2, 0, gw, gh)], wl.tone(o.doorCol ?? 'oak'), 0.4); wl.line([[[mid, 0], [mid, gh]]], shade(wl.tone(o.doorCol ?? 'oak'), 0.45), 0.34); }
    t.scene.solid(f.all, { outline: 0.8, crease: 0.42 });
    const cap = side ? box(x - 0.08, y, h, th + 0.16, l, 0.16) : box(x, y - 0.08, h, l, th + 0.16, 0.16);
    if (o.cap !== 'none' && !o.fence) solidOf(t, cap.all, o.cap ?? light(paint(col), 0.12), { outline: 0.55, crease: 0.35, meets: false });
    if (o.gate && high > h + 0.2) house(t, { x: side ? x - 0.3 : x + mid - gw / 2 - 0.7, y: side ? y + l - mid - gw / 2 - 0.7 : y - 0.3, w: side ? th + 0.6 : gw + 1.4, d: side ? gw + 1.4 : th + 0.6, s: 1, h: high, wall: col, ground: 'gate', gate: o.gate === 'flat' ? 'flat' : undefined, doorCol: o.doorCol, trim: o.trim, roof: o.gateroof ?? 'eaves', rh: num(o.gaterh, 1), top: o.top ?? 'tile', eaves: 0.25, near: 0.2, win: 'none', b: 1, bs: 0, gw: 'none', gws: 0, name: 'gate' });
    t.scene.stand('wall', x, y, side ? x + th : x + l, side ? y + l : y + th, 0, h); t.feet(x, y, side ? x + th : x + l, side ? y + l : y + th, 0, h);
  },
  /** Columns under a roof: porticoes, colonnades, verandas, market halls. Open on all sides. */
  portico(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 0), w = num(o.w, 6), d = num(o.d, 2.4), h = num(o.h, 4), n = num(o.n, 4), col = o.wall ?? 'white', r = num(o.r, 0.26), deep = num(o.nd, d > 3.4 ? Math.round(d / 2.6) + 1 : 2), square = o.post === 'square' || ['oak', 'timber', 'log', 'darklog', 'steel', 'iron', 'greensteel'].includes(col), beam = num(o.beam, 0.5);
    const post = (px, py) => {
      if (square) solidOf(t, box(px - r, py - r, z, 2 * r, 2 * r, h - beam).all, col, { outline: 0.6, crease: 0.4, meets: false });
      else { const q = lathe(px, py, [[r * 1.35, z], [r * 1.3, z + 0.2], [r, z + 0.24, 1], [r * 0.86, z + h - beam - 0.3], [r * 1.3, z + h - beam - 0.16, 1], [r * 1.35, z + h - beam]], { sides: 10 }); for (const f of q.all) { const s = f.n[0] * -0.35 + f.n[1] * 0.72; f.fill = s > 0.1 ? light(paint(col), 0.05) : s > -0.25 ? shade(paint(col), 0.12) : shade(paint(col), 0.26); } t.scene.solid(q.all, { outline: 0.6, crease: 0, meets: false }); }
    };
    for (let i = 0; i < n; i++) post(x + r * 1.4 + ((w - r * 2.8) * i) / (n - 1), y + d - r * 1.4);
    for (let j = 1; j < deep - (o.free ? 0 : 1); j++) post(x + w - r * 1.4, y + d - r * 1.4 - ((d - r * 2.8) * j) / (deep - 1));
    if (o.free) for (let i = 0; i < n - 1; i++) post(x + r * 1.4 + ((w - r * 2.8) * i) / (n - 1), y + r * 1.4);
    t.scene.stand('portico', x, y, x + w, y + d, z, z + h); t.feet(x, y, x + w, y + d, z, z + h * 0.6);
    if (o.floor) solidOf(t, box(x - 0.2, y, z - num(o.floor, 0.3), w + 0.4, d + 0.3, num(o.floor, 0.3)).all, 'greystone', { outline: 0.6, crease: 0.4, meets: false });
    house(t, { x, y, z: z + h - beam, w, d, h: beam, s: 1, b: 0, bs: 0, door: 'none', wall: o.beamcol ?? col, top: o.top ?? 'slate', roof: o.roof ?? 'hip', rh: o.rh ?? 1.2, eaves: o.eaves ?? 0.25, near: o.near ?? 0.25, gw: o.gw ?? 'none', gws: 0, cornice: o.cornice, trim: o.trim, dorm: o.dorm, drum: o.drum, sides: o.sides, tip: o.tip, gild: o.gild, gcol: o.gcol, corner: o.corner, clip: o.clip, climb: o.climb, tex: 'none', nofoot: true, name: 'portico roof' });
  },
  /** A gallery on posts along a front, with a railing: balconies of farms and courtyards. */
  gallery(t, o) { const x = num(o.x, 0), y = num(o.y, 0), w = num(o.w, 8), z = num(o.z, 2.8); balcony(t, { balw: 'full', bald: o.d ?? 1.2, balcol: o.wall ?? 'timber', z: 0 }, x, x + w, y, z, null); if (o.posts !== 'none') for (let i = 0, n = num(o.n, 4); i < n; i++) solidOf(t, box(x + 0.1 + ((w - 0.42) * i) / (n - 1), y + num(o.d, 1.2) - 0.24, 0, 0.22, 0.22, z - 0.16 + num(o.up, 0)).all, o.wall ?? 'timber', { outline: 0.5, crease: 0.32, meets: false }); t.feet(x, y, x + w, y + num(o.d, 1.2), 0, 1); t.scene.stand('gallery', x, y - 0.3, x + w, y + 0.2, o.posts === 'none' ? z : 0, z + 1); },
  /** Outside steps that climb towards the building, or along it with `side`. */
  steps(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), w = num(o.w, 3), n = num(o.n, 4), h = num(o.h, 1.2), go = num(o.go, 0.4), col = o.wall ?? 'greystone', side = !!o.side;
    const p = [[0, 0]]; for (let i = 0; i < n; i++) p.push([go * i, (h / n) * (i + 1)], [go * (i + 1), (h / n) * (i + 1)]); p.push([go * n + num(o.land, 0), h], [go * n + num(o.land, 0), 0]);
    const total = go * n + num(o.land, 0), f = side ? extrude(p.map(([a, b]) => [x + total - a, b]), 'y', y, y + w) : extrude(p.map(([a, b]) => [y + total - a, b]), 'x', x, x + w);
    solidOf(t, f.all, col, { outline: 0.62, crease: 0.38, meets: false });
    t.scene.stand('steps', side ? x : x, y, side ? x + total : x + w, side ? y + w : y + total, 0, h); t.feet(x, y, side ? x + total : x + w, side ? y + w : y + total, 0, h * 0.5);
  },
  /** A rounded end: apses and bows. */
  apse(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), r = num(o.r, 3), h = num(o.h, 5), z = num(o.z, 0), sides = num(o.sides, 14);
    prism(t, { win: 'arch', door: 'none', s: 1, ...o, everyOther: num(o.every, sides > 8 ? 2 : 1) }, x, y, r, z, h, sides);
    turnedRoof(t.scene, { ...o, tip: o.tip ?? 'none', ribs: 'none' }, x, y, z + h, r * 1.02, num(o.rh, r * 0.75), o.roof ?? 'cone', { sides: Math.max(sides, 8) });
    t.scene.stand('apse', x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, z, z + h); t.feet(x - r, y - r, x + r, y + r, z, z + h);
  },
  /** Four sails on a cap, or a water wheel, or a well, or a boat: the things that give a place away. */
  sails(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 9), r = num(o.r, 6), on = [], q = num(o.turn, 0.5);
    for (let i = 0; i < 4; i++) { const a = q + (i * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a), at = (u, v) => [x + c * u - s * v, y, z + s * u + c * v]; on.push({ polys: [[at(r * 0.18, 0.05), at(r, 0.05), at(r, 1.15), at(r * 0.18, 1.15)]], fill: '#efe4c9', ink: 0.4 }, { segs: [[at(0, 0), at(r, 0), 0]], w: 0.95 }, { segs: [0.3, 0.45, 0.6, 0.75, 0.9].map((k) => [at(r * k, 0.05), at(r * k, 1.15), 0]), w: 0.3 }); }
    t.scene.loose([x, y, z], on, [[x - r, y, z - r], [x + r, y, z - r], [x + r, y, z + r], [x - r, y, z + r]]);
  },
  waterwheel(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), r = num(o.r, 2.2), z = num(o.z, r * 0.7), c = paint('oak'), ring = (k) => Array.from({ length: 16 }, (_, i) => [x + k * Math.cos((i * Math.PI) / 8), y, z + k * Math.sin((i * Math.PI) / 8)]), loop = (k) => ring(k).map((a, i, p) => [a, p[(i + 1) % 16], 0]);
    t.scene.loose([x, y, z + 0.4], [{ polys: [ring(r)], fill: shade(c, 0.35), ink: 0.4 }, { segs: ring(r * 1.1).map((p) => [[x, y, z], p, 0]), c: '#2d1d14', w: 0, wide: 0.3 }, { segs: ring(r * 1.1).map((p) => [[x, y, z], p, 0]), c, w: 0, wide: 0.16 }, { segs: [...loop(r), ...loop(r * 0.72)], c: '#2d1d14', w: 0, wide: 0.42 }, { segs: [...loop(r), ...loop(r * 0.72)], c: light(c, 0.1), w: 0, wide: 0.24 }], ring(r * 1.1));
  },
  boat(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), l = num(o.w, 5), k = num(o.d, 1.5), z = num(o.z, -0.75), c = paint(o.wall ?? 'oak'), plan = [[0, 0], [l * 0.18, k / 2], [l * 0.82, k / 2], [l, 0], [l * 0.82, -k / 2], [l * 0.18, -k / 2]].map(([a, b]) => [x + a, y + b]);
    const f = frustum(plan.map(([a, b]) => [x + l / 2 + (a - x - l / 2) * 0.82, y + (b - y) * 0.7]), z, plan, z + 0.8);
    for (const g of f.all) g.fill = lit(c, g.n);
    if (f.top) { f.top.fill = shade(c, 0.35); f.top.on.push({ polys: [plan.map(([a, b]) => [x + l / 2 + (a - x - l / 2) * 0.86, y + (b - y) * 0.7, z + 0.8])], fill: shade(c, 0.5), ink: 0.3 }); }
    t.scene.solid(f.all, { outline: 0.7, crease: 0.4, meets: false });
    if (z > -0.3) t.feet(x, y - k / 2, x + l, y + k / 2, 0, 0.6); // drawn up on the beach
    if (o.mast) { const m = [x + l * 0.45, y, z + 0.8], at = board(...m); t.scene.loose(m, [{ segs: [[at(0, 0), at(0, num(o.mast, 5)), 0]], w: 0.7 }, { polys: [[at(0.15, num(o.mast, 5) - 0.3), at(0.15, 0.7), at(2.1, 0.9)]], fill: paint(o.sail ?? 'cream'), ink: 0.4 }], [at(-0.4, 0), at(2.2, 0), at(0, num(o.mast, 5))]); }
  },
  lamp(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), at = board(x, y, num(o.z, 0)), h = num(o.h, 3.6);
    t.scene.loose([x, y, 0.01], [{ segs: [[at(0, 0), at(0, h), 0]], w: 0.95 }, { polys: [[at(-0.28, h), at(0.28, h), at(0.4, h + 0.7), at(-0.4, h + 0.7)]], fill: '#f0d48a', ink: 0.45 }, { polys: [[at(-0.48, h + 0.7), at(0.48, h + 0.7), at(0, h + 1.1)]], fill: paint('black'), ink: 0.4 }], [at(-0.5, 0), at(0.5, 0), at(0.5, h + 1.1), at(-0.5, h + 1.1)]);
    t.spot(x, y, 0.4, 0.4);
  },
  haystack(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), k = num(o.k, 1), q = lathe(x, y, [[1.3 * k, 0], [1.45 * k, 0.8 * k], [1.1 * k, 1.9 * k], [0.45 * k, 2.8 * k], [0, 3.1 * k]], { sides: 14 }), c = paint(o.wall ?? 'thatch');
    for (const f of q.all) { const s = f.n[0] * -0.35 + f.n[1] * 0.72 + f.n[2] * 0.5; f.fill = s > 0.5 ? light(c, 0.1) : s > 0 ? c : shade(c, 0.2); if (t.rand() < 0.5 && f.p.length === 4) f.on.push({ segs: [[f.p[0].map((v, i) => (v + f.p[1][i]) / 2), f.p[3].map((v, i) => (v + f.p[2][i]) / 2), 0]], c: shade(c, 0.4), w: 0.3 }); }
    t.scene.solid(q.all, { outline: 0.75, crease: 0 }); t.feet(x - k, y - k, x + k, y + k, 0, 2 * k); t.scene.stand('haystack', x - k, y - k, x + k, y + k, 0, 3 * k);
  },
  well(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), q = lathe(x, y, [[0.95, 0], [0.95, 0.9]], { sides: 12 });
    for (const f of q.all) f.fill = f.tag === 'top' ? '#5c5048' : lit(paint(o.wall ?? 'greystone'), f.n);
    t.scene.solid(q.all, { outline: 0.65, crease: 0.4, meets: false }); t.feet(x - 1, y - 1, x + 1, y + 1, 0, 1); t.scene.stand('well', x - 0.9, y - 0.9, x + 0.9, y + 0.9, 0, 0.9);
    if (o.sweep) { const at = board(x, y); t.scene.loose([x, y, 1], [{ segs: [[at(2, 0), at(2, 3.6), 0], [at(3.6, 2.2), at(-0.1, 5.3), 0]], w: 0.95 }, { segs: [[at(0, 5.2), at(0, 1), 0]], w: 0.36 }], [at(-0.2, 0), at(3.6, 0), at(0, 5.3)]); }
    else for (const s of [-0.8, 0.8]) solidOf(t, box(x + s - 0.09, y - 0.09, 0.8, 0.18, 0.18, 1.5).all, 'oak', { outline: 0.5, crease: 0.3, meets: false });
    if (!o.sweep) house(t, { x: x - 1.1, y: y - 0.7, z: 2.3, w: 2.2, d: 1.4, s: 1, h: 0.02, b: 0, bs: 0, door: 'none', wall: 'oak', top: o.top ?? 'shingle', roof: 'eaves', rh: 0.7, eaves: 0.1, near: 0.1, gws: 0, nofoot: true, thick: 0.14, name: 'well roof' });
  },
  crane(t, o) {
    const x = num(o.x, 0), y = num(o.y, 0), h = num(o.h, 12), c = paint(o.col ?? 'blacksteel'), at = board(x, y);
    const legs = [[at(-1.4, 0), at(-0.4, h * 0.55), 0], [at(1.4, 0), at(0.4, h * 0.55), 0], [at(-0.4, h * 0.55), at(0.4, h * 0.55), 0], [at(-1, h * 0.25), at(1, h * 0.25), 0], [at(-0.9, h * 0.28), at(0.5, h * 0.52), 0]], jib = [[at(0, h * 0.55), at(h * 0.62, h), 0], [at(-0.5, h * 0.78), at(h * 0.62, h), 0], [at(-0.5, h * 0.55), at(-0.5, h * 0.8), 0]];
    t.scene.loose([x, y, 0.02], [{ segs: [...legs, ...jib], c: '#2d1d14', w: 0, wide: 0.46 }, { segs: [...legs, ...jib], c, w: 0, wide: 0.26 }, { polys: [[at(-1.2, h * 0.55), at(0.6, h * 0.55), at(0.6, h * 0.72), at(-1.2, h * 0.72)]], fill: paint(o.cab ?? 'oxblood'), ink: 0.5 }, { segs: [[at(h * 0.62, h), at(h * 0.62, h * 0.42), 0]], w: 0.36 }], [at(-1.4, 0), at(h * 0.62, 0), at(h * 0.62, h), at(-1.4, h)]);
    t.spot(x, y, 1.4, 0.6);
  },
  /** A pitched or flat roof over nothing: canopies, train sheds. */
  canopy(t, o) { OBJECTS.portico(t, { wall: 'greensteel', r: 0.16, roof: 'hip', free: true, beam: 0.35, ...o }); },
  spirelet(t, o) { const w = num(o.w, 1.6), x = num(o.x, 0), y = num(o.y, 0), z = num(o.z, 8); house(t, { x: x - w / 2, y: y - w / 2, z, w, d: w, s: 1, h: o.h ?? 1.7, b: 1, bs: 1, win: 'arch', door: 'none', wall: 'white', roof: 'spire', rh: w * 2.2, top: 'slate', eaves: 0.18, cornice: 'none', winw: 1.2, nofoot: true, name: 'spirelet', perched: true, ...o, ...{ w, d: w, x: x - w / 2, y: y - w / 2, z } }); },
};

// ---------------------------------------------------------------- the ground

/** Laid before anything else: water, streets, gardens. They are listed here and painted by `ground`. */
export const GROUND = new Set(['water', 'street', 'grass', 'ground', 'field']);

function hull(pts) {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = (l) => { const h = []; for (const q of l) { while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (q[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (q[0] - h.at(-2)[0]) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  return [...half(p), ...half([...p].reverse())];
}

const SOIL = { town: 'setts', earth: 'earth', sand: 'sand', grass: 'grass', snow: 'snow', stone: 'paving', dock: 'greystone' };

/** The patch of ground: big enough that everything stands on it. Returns its outline on paper. */
export function patch(t, rand) {
  const g = t.lay.find((l) => l.name === 'ground')?.options ?? {}, m = num(g.m, 2.4), pts = [];
  if (!t.foot.length) t.foot.push(...t.scene.stands.map((s) => [s.x0, s.y0, s.x1, s.y1, false]));
  for (const [x0, y0, x1, y1] of t.foot) for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; pts.push([x + Math.cos(a) * m, y + Math.sin(a) * m]); }
  const fx = t.foot.map((q) => q[0]), lx = t.foot.map((q) => q[2]); // water and streets widen the patch towards the viewer
  for (const { name, options: o } of t.lay) if (name !== 'ground') { const x = num(o.x, Math.min(...fx) + 1), y = num(o.y, 0), w = o.x === undefined || o.w === undefined ? Math.max(...lx) - x - 1 : num(o.w, 4), d = num(o.d, 4); for (const [a, b] of [[x + 0.6, y], [x + w - 0.6, y], [x + w - 0.6, y + d * 0.86], [x + 0.6, y + d * 0.86]]) pts.push([a, b]); }
  const h = hull(pts), out = [], total = h.reduce((s, q, i) => s + Math.hypot(h[(i + 1) % h.length][0] - q[0], h[(i + 1) % h.length][1] - q[1]), 0), n = Math.max(12, Math.min(26, Math.round(total / 4)));
  const cx = h.reduce((s, q) => s + q[0], 0) / h.length, cy = h.reduce((s, q) => s + q[1], 0) / h.length;
  for (let i = 0; i < n; i++) { let d = (total * i) / n; for (let j = 0; j < h.length; j++) { const a = h[j], b = h[(j + 1) % h.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l) { const q = [a[0] + ((b[0] - a[0]) * d) / l, a[1] + ((b[1] - a[1]) * d) / l], k = 1.03 + (rand() - 0.5) * 0.09 * Math.min(1.6, 26 / total * 2); out.push([cx + (q[0] - cx) * k, cy + (q[1] - cy) * k]); break; } d -= l; } }
  return { soil: g.kind ?? t.soil, world: out, line: out.map(([x, y]) => project([x, y, 0])), g };
}

/** Paints soil, paving, water and shadows on a sheet of their own. */
export function ground(paper, t, p) {
  const { rand } = paper, u = paper.unit, base = paint(SOIL[p.soil] ?? p.soil), put = (pts, fill, ink = 0, c, thin) => paper.add(paper.path(paper.line(pts.map(project), true), true), fill, ink * u * 0.3, c, thin), segs = (list, c, w) => { if (list.length) paper.add(list.map((s) => paper.path(paper.line(s.map(project), false), false)).join(''), 'none', w * u * 0.3, c); };
  const inside = (x, y) => { let c = false; for (let i = 0, j = p.world.length - 1; i < p.world.length; j = i++) { const [a, b] = p.world[i], [d, e] = p.world[j]; if ((b > y) !== (e > y) && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
  const xs = p.world.map((q) => q[0]), ys = p.world.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), busy = [];
  // a second, uneven wash
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  paper.add(paper.soft(p.world.map(([x, y]) => project([cx + (x - cx) * (0.8 + rand() * 0.1) + 0.5, cy + (y - cy) * (0.8 + rand() * 0.1) + 0.5, 0]))), p.soil === 'grass' ? shade(base, 0.05) : light(base, 0.2));
  for (const { name, options: o } of t.lay) {
    if (name === 'ground') continue;
    const x = num(o.x, x0 - 2), y = num(o.y, 0), w = num(o.w, x1 - x + 4), d = num(o.d, 4), quad = [[x, y, 0], [x + w, y, 0], [x + w, y + d, 0], [x, y + d, 0]];
    busy.push([x, y, x + w, y + d]);
    if (name === 'water') {
      const c = paint(o.col ?? 'water'), deep = num(o.deep, 1), bank = o.bank === 'none' ? null : paint(o.bank ?? 'greystone');
      put(quad, c, 0.5);
      if (bank) { put([[x, y, 0], [x + w, y, 0], [x + w, y, -deep], [x, y, -deep]], shade(bank, 0.08), 0.4); put([[x, y, 0], [x, y + d, 0], [x, y + d, -deep], [x, y, -deep]], shade(bank, 0.24), 0.4); segs(Array.from({ length: Math.round(w / 2.6) }, (_, i) => [[x + 1.2 + i * 2.6 + rand(), y, -deep * 0.5], [x + 2.3 + i * 2.6 + rand(), y, -deep * 0.5]]), shade(bank, 0.4), 0.3); }
      const from = Math.max(x0, x), to = Math.min(x1, x + w), rows = Math.max(1, Math.round(d / 1.5));
      segs(Array.from({ length: rows * 3 }, (_, i) => { const v = y + d * ((Math.floor(i / 3) + 0.62) / (rows + 0.3)), a = from + ((to - from) * ((i % 3) + rand() * 0.7)) / 3; return [[a, v, -deep * 0.6], [a + 1 + rand() * 1.6, v, -deep * 0.6]]; }), light(c, 0.6), 0.6);
    } else if (name === 'street') {
      const c = paint(o.col ?? 'setts');
      put(quad, light(c, num(o.light, 0.12)));
      segs([[quad[0], quad[1]], [quad[3], quad[2]]], shade(c, 0.45), 0.4);
      if (o.rail) segs([0.4, 0.58].map((k) => [[x, y + d * k, 0], [x + w, y + d * k, 0]]), '#574b43', 0.6);
    } else {
      const c = paint(o.col ?? (name === 'field' ? 'leaf' : 'grass'));
      put(quad, c, o.ink ? 0.3 : 0, shade(c, 0.35));
      if (name === 'field') segs(Array.from({ length: Math.round(d / 0.9) }, (_, i) => [[x + 0.2, y + 0.45 + i * 0.9, 0], [x + w - 0.2, y + 0.45 + i * 0.9, 0]]), shade(c, 0.3), 0.55);
    }
  }
  // paving under town houses, with its kerb
  const pave = p.g.pave === undefined ? (p.soil === 'town' ? 1.5 : 0) : Number(p.g.pave);
  if (pave) for (const [a, b, c, d, own] of t.foot) if (own) {
    const q = [[a - pave, b - pave * 0.6, 0], [c + pave, b - pave * 0.6, 0], [c + pave, d + pave, 0], [a - pave, d + pave, 0]];
    t.kerbs.push(q);
  }
  for (const q of t.kerbs) { put([q[3], q[2], [q[2][0], q[2][1], -0.24], [q[3][0], q[3][1], -0.24]], shade(paint('paving'), 0.3), 0.36); put([q[2], q[1], [q[1][0], q[1][1], -0.24], [q[2][0], q[2][1], -0.24]], shade(paint('paving'), 0.42), 0.36); }
  for (const q of t.kerbs) put(q, light(paint(p.g.pavecol ?? 'paving'), 0.12), 0.34, shade(paint('paving'), 0.5));
  for (const q of t.kerbs) put(q, light(paint(p.g.pavecol ?? 'paving'), 0.12));
  for (const q of t.kerbs) { const n = Math.round((q[1][0] - q[0][0]) / 2.3); segs(Array.from({ length: n }, (_, i) => { const x = q[3][0] + ((i + 0.6) * (q[1][0] - q[0][0])) / n; return [[x, q[3][1] - 0.1, 0], [x, q[3][1] - pave * 0.8, 0]]; }), shade(paint('paving'), 0.24), 0.28); }
  // cast shadows lie to the right, on whatever is there
  for (const l of t.casts) paper.add(paper.path(paper.line(hull(l).map(([x, y]) => project([x, y, 0])), true), true), '#5b4038', 0, undefined, 0.26);
  // tufts, setts and pebbles where the ground is free
  const free = (x, y, r = 0.5) => inside(x, y) && !t.foot.some(([a, b, c, d]) => x > a - r && x < c + r && y > b - r && y < d + r) && !busy.some(([a, b, c, d]) => x > a - r && x < c + r && y > b - r && y < d + r) && !(pave && t.kerbs.some((q) => x > q[0][0] - 0.3 && x < q[1][0] + 0.3 && y > q[0][1] - 0.3 && y < q[2][1] + 0.3));
  const marks = [], tuft = shade(paint(p.soil === 'grass' ? 'leaf' : 'leaf'), 0.3), stone = shade(base, 0.34), area = (x1 - x0) * (y1 - y0), greens = [];
  for (let i = 0; i < Math.min(60, area * 0.09); i++) {
    const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0);
    if (!free(x, y) || !free(x + 0.8, y)) continue;
    if (p.soil === 'town' || p.soil === 'dock') { for (let r = 0; r < 2; r++) marks.push([[x + r * 0.3, y + r * 0.42, 0], [x + r * 0.3 + 0.55, y + r * 0.42, 0]], [[x + r * 0.3 + 0.75, y + r * 0.42, 0], [x + r * 0.3 + 1.2, y + r * 0.42, 0]]); }
    else if (p.soil === 'grass' || (p.soil !== 'snow' && i % 3 === 0)) { const [a, b] = [x, y]; for (const [e, h] of [[-0.2, 0.42], [0, 0.6], [0.2, 0.4]]) greens.push([[a, b, 0], [a + e, b - e, h]]); }
    else marks.push([[x, y, 0], [x + 0.35, y, 0]]);
  }
  segs(marks, stone, 0.34); segs(greens, tuft, 0.42);
  for (const [x, y, r, k] of t.spots) paper.add(paper.soft(Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return project([x + 0.5 * r * k + r * 0.8 * Math.cos(a) * 0.9, y - 0.5 * r * k + r * 0.8 * Math.sin(a) * 0.9, 0]); })), '#5b4038', 0, undefined, 0.22);
}

export { facade, normal, walled, shell, up, cover, TURNED };
