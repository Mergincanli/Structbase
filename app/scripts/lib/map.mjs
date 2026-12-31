// Draws the atlas plate at build time: Natural Earth shapes (public domain), projected once and
// written as short SVG paths, so the browser needs no map library and no map service.
import { createRequire } from 'node:module';
import { geoConicConformal, geoContains, geoGraticule, geoPath } from 'd3-geo';
import { feature, merge, mesh } from 'topojson-client';
import { presimplify, simplify } from 'topojson-simplify';
import { COUNTRY } from './places.mjs';

const require = createRequire(import.meta.url);
export const WIDTH = 1600;
export const HEIGHT = 1300;
/** What is drawn: far past the plate on every side, so that no window size meets the edge of the land. */
export const DRAWN = [-1000, -900, 3000, 2200];
const ISLANDS = 130; // about 300 km: parts further out than this from their country stay out, such as Svalbard, unless a building of the library stands there

const projection = geoConicConformal().parallels([42, 58]).rotate([-11, 0]).center([0, 50.4]).scale(2750).translate([WIDTH / 2, HEIGHT / 2]).precision(0.2);
export const project = ([lon, lat]) => projection([lon, lat]).map((v) => Math.round(v * 10) / 10);

/** Natural Earth's numeric ids for the countries this library can cover. */
const NUMERIC = {
  528: 'NL', 56: 'BE', 442: 'LU', 250: 'FR', 208: 'DK', 276: 'DE', 40: 'AT', 756: 'CH', 616: 'PL', 203: 'CZ', 703: 'SK', 348: 'HU', 705: 'SI', 191: 'HR', 428: 'LV',
  380: 'IT', 724: 'ES', 492: 'MC', 233: 'EE', 440: 'LT', 578: 'NO', 752: 'SE', 246: 'FI', 826: 'GB', 372: 'IE', 620: 'PT', 642: 'RO', 100: 'BG', 688: 'RS', 70: 'BA', 499: 'ME',
  8: 'AL', 300: 'GR', 807: 'MK', 804: 'UA', 112: 'BY', 498: 'MD', 438: 'LI', 643: 'RU', 792: 'TR', 352: 'IS', 470: 'MT',
};

/** Whether two boxes lie within `gap` of each other. */
const beside = (a, b, gap) => a[0] < b[2] + gap && a[2] > b[0] - gap && a[1] < b[3] + gap && a[3] > b[1] - gap;

/** Rewrites d3's absolute path as relative moves with one decimal: about half the size. */
function compact(d, precision = 10) {
  if (!d) return '';
  const r = (v) => Math.round(v * precision);
  const s = (v) => { const t = String(v / precision); return t.replace(/^(-?)0\./, '$1.'); };
  let out = '';
  for (const ring of d.split('M').slice(1)) {
    const closed = ring.endsWith('Z');
    const pts = ring.replace('Z', '').split('L').map((p) => p.split(',').map((v) => r(Number(v))));
    const kept = pts.filter((p, i) => !i || p[0] !== pts[i - 1][0] || p[1] !== pts[i - 1][1]);
    if (closed && kept.length < 3) continue;
    let [x, y] = kept[0];
    out += `M${s(x)} ${s(y)}`;
    let run = '';
    for (const [a, b] of kept.slice(1)) {
      const dx = s(a - x), dy = s(b - y);
      run += `${run && !dx.startsWith('-') ? ' ' : ''}${dx}${dy.startsWith('-') ? '' : ' '}${dy}`;
      x = a; y = b;
    }
    if (run) out += `l${run}`;
    if (closed) out += 'z';
  }
  return out;
}

const area = (pts) => Math.abs(pts.reduce((s, [x, y], i) => { const [a, b] = pts[(i + 1) % pts.length]; return s + x * b - a * y; }, 0) / 2);

function hull(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const h = [];
    for (const q of list) { while (h.length > 1 && cross(h.at(-2), h.at(-1), q) <= 0) h.pop(); h.push(q); }
    return h.slice(0, -1);
  };
  return [...half(p), ...half([...p].reverse())];
}

/** Points of a rough grid that lie well inside an outline: where a small drawing can stand. */
function roomIn(ring, step = 14, margin = 16) {
  const xs = ring.map((p) => p[0]), ys = ring.map((p) => p[1]), out = [];
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  /** Where a level line crosses the outline. A point on it lies inside when an odd number of crossings are to its right. */
  const crossings = (y) => {
    const at = [];
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) if ((ys[i] > y) !== (ys[j] > y)) at.push(((xs[j] - xs[i]) * (y - ys[i])) / (ys[j] - ys[i]) + xs[i]);
    return at;
  };
  const inside = (at, x) => { let odd = false; for (const c of at) if (x < c) odd = !odd; return odd; };
  for (let y = top; y < bottom; y += step) {
    const [here, above, below] = [y, y - margin, y + margin].map(crossings);
    for (let x = left; x < right; x += step) {
      if (inside(here, x) && inside(here, x + margin) && inside(here, x - margin) && inside(below, x) && inside(above, x)) out.push([Math.round(x), Math.round(y)]);
    }
  }
  return out;
}

/** The atlas data draws Crimea as part of Russia; by international law it is Ukraine's. */
function giveBackCrimea(geometries, isoOf, isCrimea) {
  const russia = geometries.find((g) => isoOf(g) === 'RU'), ukraine = geometries.find((g) => isoOf(g) === 'UA');
  const at = russia?.type === 'MultiPolygon' ? russia.arcs.findIndex(isCrimea) : -1;
  if (at < 0 || !ukraine) return;
  const crimea = russia.arcs[at];
  russia.arcs = russia.arcs.toSpliced(at, 1);
  Object.assign(ukraine, { arcs: [...(ukraine.type === 'Polygon' ? [ukraine.arcs] : ukraine.arcs), crimea], type: 'MultiPolygon' });
}

/** Places a stretch of empty country apart make separate groups; a few strays stay with the group nearest to them. */
function groups(points, gap = 30, few = 5) {
  const apart = (a, b) => Math.min(...a.flatMap((p) => b.map((q) => Math.hypot(p[0] - q[0], p[1] - q[1]))));
  const found = [];
  for (const p of points) {
    const near = found.filter((g) => apart(g, [p]) <= gap);
    for (const g of near) found.splice(found.indexOf(g), 1);
    found.push([p, ...near.flat()]);
  }
  while (found.length > 1) {
    const small = found.find((g) => g.length < few);
    if (!small) break;
    found.splice(found.indexOf(small), 1);
    found.toSorted((a, b) => apart(a, small) - apart(b, small))[0].push(...small);
  }
  return found;
}

/** A soft outline round a front's places, like a zone pencilled on a staff map: one for each group of them. */
export function zoneShape(points, radius = 13) {
  const parts = groups(points).map((g) => outlineOf(g, radius)), edge = (i, pick) => pick(...parts.map((p) => p.box[i]));
  return { d: parts.map((p) => p.d).join(''), box: [edge(0, Math.min), edge(1, Math.min), edge(2, Math.max), edge(3, Math.max)] };
}

function outlineOf(points, radius) {
  const ring = [];
  for (const [x, y] of points) for (let i = 0; i < 16; i++) ring.push([x + radius * Math.cos((i * Math.PI) / 8), y + radius * Math.sin((i * Math.PI) / 8)]);
  const outline = hull(ring);
  const at = (i) => outline[(i + outline.length) % outline.length];
  const n = (v) => Math.round(v * 10) / 10;
  let d = `M${n(at(0)[0])} ${n(at(0)[1])}`;
  for (let i = 0; i < outline.length; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 7)} ${n(p1[1] + (p2[1] - p0[1]) / 7)} ${n(p2[0] - (p3[0] - p1[0]) / 7)} ${n(p2[1] - (p3[1] - p1[1]) / 7)} ${n(p2[0])} ${n(p2[1])}`;
  }
  const xs = outline.map((p) => p[0]), ys = outline.map((p) => p[1]);
  return { d: `${d}Z`, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(n) };
}

/**
 * @param {{covered: string[], pairs: {key: string, isos: string[], clip?: number[]}[], towns?: [string, number, number, string][]}} options
 *   `towns` are the places on the map: name, x, y and country
 */
export function drawMap({ covered, pairs, towns = [] }) {
  const [left, top, right, bottom] = DRAWN;
  projection.clipExtent([[left, top], [right, bottom]]);
  const world = require('world-atlas/countries-10m.json');
  const near = (g) => { // keep only what is drawn; France's overseas parts stay out
    const [[a, b], [c, d]] = geoPath(projection).bounds(feature(world, g));
    return Number.isFinite(a) && c > left && a < right && d > top && b < bottom;
  };
  const all = world.objects.countries.geometries.map((g) => {
    if (g.type !== 'MultiPolygon') return g;
    return { ...g, arcs: g.arcs.filter((arcs) => near({ type: 'Polygon', arcs })) };
  }).filter((g) => (g.type === 'Polygon' ? near(g) : g.type === 'MultiPolygon' && g.arcs.length));
  const isoOf = (g) => NUMERIC[Number(g.id)] ?? null;
  giveBackCrimea(all, isoOf, (arcs) => geoContains(feature(world, { type: 'Polygon', arcs }), [34.3, 45.2]));

  // simplify in lon/lat: enough detail for a close look at Luxembourg, no more
  const weighted = presimplify({ ...world, objects: { countries: { type: 'GeometryCollection', geometries: all } } });
  const atlantic = ([lon, lat]) => lon < -13.35 && lat > 27.5 && lat < 40; // the Canaries, Madeira and the Azores
  for (const arc of weighted.arcs) for (const point of arc) if ((point[0] < -25 || point[0] > 45 || point[1] < 34) && !atlantic(point)) point[2] /= 12; // the far edges are only ever seen from afar
  for (const arc of weighted.arcs) for (const point of arc) point[2] *= Math.cos((point[1] * Math.PI) / 180); // degrees get narrower to the north, so Norway needs no finer line than Italy
  for (const g of all) if (covered.includes(isoOf(g)) && geoPath(projection).area(feature(world, g)) < 150) { // Malta is seen from so near that every point counts
    for (const i of g.arcs.flat(3)) for (const point of weighted.arcs[i < 0 ? ~i : i]) point[2] = Infinity;
  }
  const topology = simplify(weighted, 0.00025);
  const geometries = topology.objects.countries.geometries;
  const rough = simplify(weighted, 0.012); // for land the library does not cover: every point is painted again after each zoom
  const path = geoPath(projection);
  const draw = (object, precision) => compact(path(object), precision);

  // specks smaller than a pixel only cost bytes
  const solid = (geojson, least = 1.2) => {
    const polygons = geojson.type === 'Polygon' ? [geojson.coordinates] : geojson.coordinates;
    return { type: 'MultiPolygon', coordinates: polygons.filter((rings) => { const p = rings[0].map((c) => projection(c)).filter(Boolean); return p.length < 3 || area(p) > least; }) };
  };
  const byIso = new Map();
  for (const g of geometries) { const iso = isoOf(g); if (iso) byIso.set(iso, g); }

  const countries = {};
  for (const iso of covered) {
    const g = byIso.get(iso);
    if (!g) throw new Error(`No map shape for ${COUNTRY[iso] ?? iso}`);
    const small = geoPath(projection).area(feature(topology, g)) * 0.005; // a country as small as Malta keeps its small islands
    const whole = solid(feature(topology, g).geometry, Math.min(1.2, small));
    const parts = whole.coordinates.map((rings) => { const part = { type: 'Polygon', coordinates: rings }; return { part, box: path.bounds(part).flat(), size: path.area(part) }; }).sort((a, b) => b.size - a.size);
    const [{ part: largest, box: main }] = parts;
    const close = parts.filter((p) => beside(p.box, main, ISLANDS));
    const lived = parts.filter((p) => !close.includes(p) && towns.some(([, x, y, of]) => of === iso && beside(p.box, [x, y, x, y], 5))); // with their whole group: all of the Canaries
    const shape = { type: 'MultiPolygon', coordinates: close.map(({ part }) => part.coordinates) }, far = parts.filter((p) => !close.includes(p) && lived.some((l) => beside(p.box, l.box, 60))).map(({ part }) => part.coordinates);
    const [[x0, y0], [x1, y1]] = path.bounds(shape);
    countries[iso] = { d: draw({ ...shape, coordinates: [...shape.coordinates, ...far] }), box: [x0, y0, x1, y1].map(Math.round), centre: path.centroid(largest).map(Math.round), area: Math.round(path.area(shape)), room: roomIn(largest.coordinates[0].map((c) => projection(c))) };
  }
  const inCovered = (g) => covered.includes(isoOf(g));
  const other = draw(solid(merge(rough, rough.objects.countries.geometries.filter((g) => !inCovered(g))), 25), 5);
  const borders = draw(mesh(topology, topology.objects.countries, (a, b) => a !== b && (inCovered(a) || inCovered(b))));
  const faint = draw(mesh(rough, rough.objects.countries, (a, b) => a !== b && !inCovered(a) && !inCovered(b)), 5);

  const ribbons = {};
  for (const pair of pairs) {
    const [a, b] = pair.isos;
    let line = mesh(topology, topology.objects.countries, (p, q) => p !== q && ((isoOf(p) === a && isoOf(q) === b) || (isoOf(p) === b && isoOf(q) === a)));
    if (pair.clip) {
      const [w, s, e, n] = pair.clip;
      const lines = line.coordinates.flatMap((part) => {
        const runs = [[]];
        for (const c of part) { if (c[0] >= w && c[0] <= e && c[1] >= s && c[1] <= n) runs.at(-1).push(c); else if (runs.at(-1).length) runs.push([]); }
        return runs.filter((r) => r.length > 1);
      });
      line = { type: 'MultiLineString', coordinates: lines };
    }
    const d = draw(line);
    if (!d) throw new Error(`${a} and ${b} share no border on the map, so their shared styles have nowhere to go`);
    ribbons[pair.key] = { d, box: path.bounds(line).flat().map(Math.round), middle: middleOf(line) };
  }

  const water = require('sane-topojson/dist/europe_50m.json');
  const rivers = draw(clipLines(feature(water, water.objects.rivers)), 5);
  const lakes = draw(feature(water, water.objects.lakes), 5);
  const graticule = draw(geoGraticule().step([5, 5]).extent([[-60, 25], [90, 80]])(), 2);

  return { width: WIDTH, height: HEIGHT, drawn: DRAWN, other, borders, faint, rivers, lakes, graticule, countries, ribbons };
}

const clipLines = (collection) => ({ type: 'GeometryCollection', geometries: collection.features.map((f) => f.geometry) });

function middleOf(line) {
  const longest = line.coordinates.map((c) => c.map((p) => projection(p))).sort((a, b) => length(b) - length(a))[0];
  let left = length(longest) / 2;
  for (let i = 1; i < longest.length; i++) {
    const step = Math.hypot(longest[i][0] - longest[i - 1][0], longest[i][1] - longest[i - 1][1]);
    if (step >= left) { const t = left / step; return [0, 1].map((k) => Math.round((longest[i - 1][k] + (longest[i][k] - longest[i - 1][k]) * t) * 10) / 10); }
    left -= step;
  }
  return longest[0].map(Math.round);
}
const length = (pts) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);

