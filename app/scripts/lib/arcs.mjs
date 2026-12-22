// Neighbours share their borders, so the map file holds every stretch of line once. A country, a border and a ribbon
// are lists of such stretches. src/atlas/shapes.ts puts them together again in the browser.
import { topology } from 'topojson-server';

/** Reads the short SVG paths that map.mjs writes ("M1 2l.5-3 4 5z") as lines of whole tenths. */
export function lines(d) {
  return d.split('M').slice(1).map((part) => {
    const n = part.match(/-?(?:\d+\.?\d*|\.\d+)/g).map((v) => Math.round(v * 10)), line = [[n[0], n[1]]];
    for (let i = 2; i < n.length; i += 2) line.push([line.at(-1)[0] + n[i], line.at(-1)[1] + n[i + 1]]);
    if (part.endsWith('z')) line.push([...line[0]]);
    return line;
  });
}

/** "x y dx dy dx dy": the first point, then the steps from one point to the next. */
const written = (arc) => arc.map(([x, y], i) => { const [a, b] = i ? [x - arc[i - 1][0], y - arc[i - 1][1]] : [x, y]; return `${i && a >= 0 ? ' ' : ''}${a}${b < 0 ? '' : ' '}${b}`; }).join('');

/** Replaces the paths of the countries, their borders and the ribbons by lists of shared arcs. -1 is arc 0 backwards, as in TopoJSON. */
export function share({ countries, borders, ribbons, ...rest }) {
  const objects = { borders: { type: 'MultiLineString', coordinates: lines(borders) } };
  for (const [iso, c] of Object.entries(countries)) objects[`c ${iso}`] = { type: 'MultiPolygon', coordinates: lines(c.d).map((ring) => [ring]) };
  for (const [key, r] of Object.entries(ribbons)) objects[`r ${key}`] = { type: 'MultiLineString', coordinates: lines(r.d) };
  const { arcs, objects: shared } = topology(objects);
  const swap = (list, prefix, arcsOf) => Object.fromEntries(Object.entries(list).map(([key, { d: _, ...more }]) => [key, { ...more, arcs: arcsOf(shared[`${prefix} ${key}`].arcs) }]));
  return { ...rest, arcs: arcs.map(written), borders: shared.borders.arcs, countries: swap(countries, 'c', (polygons) => polygons.map(([ring]) => ring)), ribbons: swap(ribbons, 'r', (list) => list) };
}
