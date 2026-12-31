import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { useLoaded, drawingUrl, type Index, type MapData, type Region } from '../data';
import { go, href } from '../router';
import { layers } from '../store';
import { Failed, useMedia, useTitle, Waiting } from '../ui/bits';
import { Icon, StarIcon } from '../ui/icons';
import { spread, type Mark } from './spread';
import { Camera, CLOSEST, type Padding, type View } from './camera';
import { Drawer } from './Drawer';
import { gather } from './groups';
import { Landmarks } from './Landmarks';
import { Legend, type LayerKey } from './Legend';
import { near } from './near';
import { Plate, Rivers } from './Plate';
import { besidePointer, Preview, type Hover } from './Preview';
import { ScaleBar } from './ScaleBar';

type Box = [number, number, number, number];
const around = (points: [number, number][], pad: number): Box => [
  Math.min(...points.map((p) => p[0])) - pad, Math.min(...points.map((p) => p[1])) - pad,
  Math.max(...points.map((p) => p[0])) + pad, Math.max(...points.map((p) => p[1])) + pad,
];

/** A country's styles lie in a sheet along the foot of a phone or an upright tablet, and beside the map elsewhere. styles/atlas.css splits at the same sizes. */
const SHEET = '(max-width: 760px), (max-width: 1000px) and (orientation: portrait)';
/** Here the open key would lie over the United Kingdom or the zoom buttons, so it folds up. */
const SHORT = '(max-width: 1100px) and (orientation: landscape), (max-height: 620px)';
const GROUPED = 44; // the size of a building or a group on a crowded phone map: just enough for a finger
const ROAM = 400; // how far the middle of the map may leave the covered countries
/** Country names shrink a little as the whole map gets smaller, so that more countries still fit. */
const sizeAt = (k: number) => Math.round(Math.min(1, Math.max(0.72, 0.24 + k)) * 100) / 100;

export function Atlas({ index, region: regionKey }: { index: Index; region?: string }) {
  const { data: map, error, retry } = useLoaded<MapData>('map.json');
  const region = index.regions.find((r) => r.key === regionKey);
  useTitle(region ? region.name : '');
  useEffect(() => { if (regionKey && !region) go(href.atlas(), { replace: true }); }, [regionKey]);
  if (error) return <main class="atlas empty"><Failed what="The map" retry={retry} /></main>;
  if (!map) return <main class="atlas empty"><Waiting what="the map" /></main>;
  return <Stage index={index} map={map} region={region} />;
}

function Stage({ index, map, region }: { index: Index; map: MapData; region?: Region }) {
  const on = layers.use() as LayerKey[];
  const stage = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null), overlay = useRef<HTMLDivElement>(null);
  const marks = useRef<HTMLDivElement>(null);
  const camera = useRef<Camera>(null);
  const [k, setK] = useState(1); // the scale the map came to rest at
  const [inView, setInView] = useState(''); // once somebody zooms in: the part of the map on show and its scale, a little ahead of k
  const [ready, setReady] = useState(false);
  const [hover, setHover] = useState<Hover | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [tall, setTall] = useState(false);
  const narrow = useMedia(SHEET), short = useMedia(SHORT);
  const [shapes, setShapes] = useState(0); // counts the changes of the window's shape that the map was placed anew for
  const canHover = useMedia('(hover: hover)');
  const pointer = useRef<[number, number]>([0, 0]);
  const preview = useRef<HTMLDivElement>(null);
  const seenEurope = useRef(false); // a visitor who comes for one country does not load the buildings of all the others
  if (!region) seenEurope.current = true;

  const countryRegion = useMemo(() => new Map(index.regions.filter((r) => r.kind === 'country').map((r) => [r.iso!, r.key])), [index]);
  const regionOf = useCallback((iso: string) => countryRegion.get(iso)!, [countryRegion]);
  const byKey = useMemo(() => new Map(index.regions.map((r) => [r.key, r])), [index]);
  const point = (town: number): [number, number] => [map.towns[town][1], map.towns[town][2]];

  const home = useMemo<Box>(() => {
    const boxes = Object.values(map.countries).map((c) => c.box);
    return [Math.min(...boxes.map((b) => b[0])), Math.min(...boxes.map((b) => b[1])), Math.max(...boxes.map((b) => b[2])), Math.max(...boxes.map((b) => b[3]))];
  }, [map]);

  // ------------------------------------------------------------ camera

  /** How much of the stage's foot the sheet of an open region hides, with the menu bar of a phone below it; 0 beside a drawer. */
  const under = (open: boolean) => { const { w, h } = camera.current!.size; return open && narrow ? h * 0.56 + (w > 760 ? 8 : 70) : 0; };
  /** What the legend covers when nothing is open, and what the drawer covers when a region is. */
  const clear = (open: boolean): Padding => {
    const { w, h } = camera.current!.size;
    const edge = h < 620 ? 14 : 34;
    if (open) return narrow ? { top: w > 760 ? 46 : 30, right: 34, bottom: under(true) + (w > 760 ? 26 : 22), left: 34 } : { top: 80, right: (w > 1100 ? 470 : 430) + 60, bottom: 70, left: 70 };
    return narrow ? { top: 60, right: 14, bottom: 60, left: 14 } : { top: edge, right: 40, bottom: edge, left: w > 1100 && !short ? 300 : 40 };
  };
  const middle = (pad: Padding) => { const { w, h } = camera.current!.size; return [(pad.left + w - pad.right) / 2, (pad.top + h - pad.bottom) / 2]; };

  const overview = () => {
    const cam = camera.current!;
    const { w, h } = cam.size;
    const fit = cam.fit(home, clear(false));
    if (h < 480) return { k: 0.4, x: w / 2 - 760 * 0.4, y: h / 2 - 740 * 0.4 }; // a phone on its side: all of Europe would be a heap of names
    if (!narrow) return fit;
    // a phone shows the middle of the map larger; the rest is a swipe away
    const k = Math.max(fit.k, Math.min(0.62, (h - 40) / (home[3] - home[1])));
    return { k, x: w / 2 - 760 * k, y: h / 2 - (w > 760 ? 595 : 690) * k }; // on a tablet a little further north, or Iceland lies under the key
  };

  const boxOf = (r: Region): Box => {
    if (r.kind === 'country') return map.countries[r.iso!].box;
    if (r.kind === 'zone') return map.zones[r.key].box;
    const points = r.own.flatMap((i) => index.entries[i].pins.map(point));
    if (r.kind === 'pair') points.push(map.ribbons[r.key].middle);
    return around(points, r.kind === 'spot' ? 45 : 22);
  };
  /** A country as small as Malta is shown from nearer by than a map of Europe is made for; elsewhere the lines would turn coarse. */
  const nearest = (r?: Region) => { const [x0, y0, x1, y1] = r?.kind === 'country' ? map.countries[r.iso!].box : [0, 0, 99, 99]; return Math.max(x1 - x0, y1 - y0) < 20 ? 24 : 9; };
  const viewOf = (r: Region) => camera.current!.fit(boxOf(r), clear(true), nearest(r));
  /** An entry's town in the middle, as close as its region is shown. */
  const viewOfEntry = (id: string): View | undefined => {
    const card = index.entries.find((e) => e.id === id);
    const r = card && byKey.get(card.home);
    if (!r) return;
    const [x, y] = point(card.pins.find((p) => map.towns[p][3] === r.iso) ?? card.pins[0]);
    const { k } = viewOf(r), [mx, my] = middle(clear(true));
    return { k, x: mx - x * k, y: my - y * k };
  };
  /** After Escape or the drawer's cross: a quarter of the way back to the whole map, with the same place in the middle. */
  const pulledBack = ({ k: from, x, y }: View): View => {
    const k = from * Math.min(1, overview().k / from) ** 0.25;
    const [ax, ay] = middle(clear(true)), [bx, by] = middle(clear(false));
    return { k, x: bx - ((ax - x) / from) * k, y: by - ((ay - y) / from) * k };
  };

  useLayoutEffect(() => {
    let shownK = 0, wasMoving = false, looked = 0;
    const look = (v: View) => {
      const { w, h } = camera.current!.size;
      looked = performance.now();
      setInView(v.k > 0.6 ? [-v.x / v.k, -v.y / v.k, (w - v.x) / v.k, (h - v.y) / v.k].map(Math.round).join(' ') + ` ${v.k.toFixed(2)}` : '');
    };
    const cam: Camera = new Camera(stage.current!, (v, moving) => {
      const m = marks.current, printed = [plate.current, overlay.current];
      if (!m) return;
      for (const layer of printed) layer!.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.k})`;
      m.style.transform = `translate(${v.x}px, ${v.y}px)`;
      if (v.k !== shownK) { // a pan only shifts the layers
        shownK = v.k;
        m.style.setProperty('--k', String(v.k));
        m.style.setProperty('--size', String(sizeAt(v.k)));
      }
      if (moving !== wasMoving) { wasMoving = moving; stage.current!.classList.toggle('moving', moving); }
      if (moving) { // somebody who zooms in finds the drawings ready when the map comes to rest
        if (v.k > 0.6 && !before.current && performance.now() - looked > 200) look(v);
        return;
      }
      for (const layer of printed) layer!.style.setProperty('--z', String(v.k ** 0.72));
      setK(v.k);
      look(v);
    }, [home[0] - ROAM, home[1] - ROAM, home[2] + ROAM, home[3] + ROAM], map.drawn);
    camera.current = cam;
    cam.minK = Math.min(overview().k * 0.75, 0.5);
    cam.maxK = Math.max(cam.maxK, nearest(region));
    const left = near.take(), beside = !region && left ? viewOfEntry(left) : undefined;
    cam.jump(region ? viewOf(region) : beside ?? overview(), under(!!region || !!beside));
    cam.moved = !!beside;
    setReady(true);
    const quiet = cam.listen();
    let first = true, lying = cam.size.w > cam.size.h;
    const resize = new ResizeObserver(() => {
      const { w, h } = cam.size;
      if (!first && w && h) {
        if (cam.moved && lying === w > h) cam.pan(0, 0); // somebody chose this view; only turning a tablet undoes that
        else setShapes((n) => n + 1);
        lying = w > h;
      }
      else if (first && beside) cam.fly(pulledBack(beside), 700, 0);
      first = false; // it also reports the size it starts with
    });
    resize.observe(stage.current!);
    return () => { quiet(); resize.disconnect(); cam.destroy(); };
  }, [map]);

  const before = useRef(region?.key);
  useEffect(() => {
    if (before.current === region?.key) return;
    const opened = !before.current;
    before.current = region?.key;
    setHover(null); setActive(null);
    const cam = camera.current!, back = !region && near.take();
    cam.moved = !!back;
    cam.maxK = Math.max(CLOSEST, nearest(region), cam.view.k); // never less than now, or the flight would start with a jolt
    if (region) cam.fly(viewOf(region), opened ? 900 : 1000, under(true));
    else cam.fly(back ? pulledBack(cam.view) : overview(), 800, 0);
  }, [region?.key]);

  const laidOut = useRef(false);
  useEffect(() => { // what covers the map now lies elsewhere
    const cam = camera.current!;
    if (laidOut.current) {
      cam.moved = false;
      cam.minK = 0.2; // the old limit may be too close for the new shape
      cam.minK = Math.min(overview().k * 0.75, 0.5);
      cam.jump(region ? viewOf(region) : overview(), under(!!region));
    }
    laidOut.current = true;
  }, [narrow, short, shapes]);

  const open = (key: string) => { setHover(null); go(href.region(key)); };
  const close = () => go(href.atlas());

  // ------------------------------------------------------------ marks

  const zones = index.regions.filter((r) => r.kind === 'zone');
  const spots = index.regions.filter((r) => r.kind === 'spot');
  const pairs = index.regions.filter((r) => r.kind === 'pair');
  const picks = useMemo(() => index.entries.filter((e) => e.rank), [index]);
  const labelled = Object.entries(map.countries);
  const size = narrow ? 0.72 : sizeAt(k);

  /** Everything that floats over the overview, spread so that nothing hides anything else. */
  const floating = useMemo(() => {
    interface Item { key: string; at: [number, number]; w: number; h: number; weight?: number; town?: number }
    const items: Item[] = [];
    if (on.includes('countries')) for (const [iso, c] of labelled) items.push({ key: `c:${iso}`, at: c.label, w: iso === 'LU' ? 26 : 8.4 * index.countries[iso].length * size + 14, h: iso === 'LU' ? 18 : 38 * size, weight: 8 });
    if (on.includes('pairs')) for (const r of pairs) items.push({ key: r.key, at: map.ribbons[r.key].middle, w: 25, h: 25 });
    if (on.includes('spots')) for (const r of spots) { const town = index.entries[r.own[0]].pins[0]; items.push({ key: r.key, at: point(town), w: 25, h: 25, town }); }
    if (on.includes('picks')) for (const e of picks) items.push({ key: `p:${e.id}`, at: point(e.pins[0]), w: 29, h: 29, town: e.pins[0] });
    if (on.includes('zones')) for (const r of zones) { const b = map.zones[r.key].box; items.push({ key: r.key, at: [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], w: 7.4 * r.name.length + 22, h: 24 }); }
    const moves = spread(items.map(({ at, ...size }): Mark => ({ ...size, x: at[0] * k, y: at[1] * k })));
    return new Map(items.map((i, n) => [i.key, { at: i.at, by: moves[n] }]));
  }, [k, on.join(), map, size]);

  const place = (key: string) => {
    const f = floating.get(key);
    return f ? { '--mx': f.at[0], '--my': f.at[1], '--dx': `${f.by[0]}px`, '--dy': `${f.by[1]}px` } : undefined;
  };

  /** The open region's own buildings, standing at their towns. */
  const standing = useMemo(() => {
    if (!region) return [];
    if (!camera.current) return []; // it knows the scale they will be seen at
    const target = viewOf(region).k;
    const group = (list: number[] | undefined, big: boolean) => (list ?? []).map((i) => ({ card: index.entries[i], big }));
    const all = [...group(region.own, true), ...group(region.spots, true), ...group(region.shared, false), ...(on.includes('zones') ? group(region.villages, false) : [])];
    const scale = narrow ? Math.max(0.62, camera.current.size.w / 1000) : 1;
    const few = all.length < 7; // room for larger drawings, with their names on show
    const items = all.map(({ card, big }) => {
      const town = card.pins.find((p) => !region.iso || map.towns[p][3] === region.iso) ?? card.pins[0];
      const px = (big ? (few ? 128 : all.length > 14 ? 78 : 92) : 50) * scale;
      return { card, big, few, px, town, at: point(town) };
    });
    const moves = spread(items.map((i) => ({ x: i.at[0] * target, y: i.at[1] * target - i.px * 0.4, w: i.px * 0.94, h: i.px * 0.84 + (few ? 30 : 0), town: i.town })), 0.05, 160);
    return items.map((i, n) => ({ ...i, by: moves[n] }));
  }, [region?.key, map, ready, narrow, shapes, on.includes('zones')]);

  /** In a sheet's small window a full country would push its buildings into the sea and the neighbours. */
  const crowded = narrow && standing.some(({ by, px }) => Math.hypot(...by) > px * 1.6);
  const [unfolded, setUnfolded] = useState<{ ids: string[]; k: number } | null>(null); // the buildings of one town, opened by a tap
  useEffect(() => setUnfolded(null), [region?.key, narrow, shapes]);
  useEffect(() => { if (unfolded && k < unfolded.k * 0.7) setUnfolded(null); }, [k]);

  const arrived = useRef<string | undefined>(undefined); // the region that k belongs to: on the way to a new one, k is still the old scale
  useEffect(() => { arrived.current = region?.key; }, [k]);

  /** What a crowded map shows at this scale: buildings at their towns, and one marker for those that would cover each other. */
  const { buildings, groups } = useMemo(() => {
    if (!crowded || !region) return { buildings: standing, groups: [] };
    const px = GROUPED, scale = arrived.current === region.key ? k : viewOf(region).k;
    const box = (at: [number, number]) => ({ x: at[0] * scale, y: at[1] * scale, w: px, h: px });
    const open = standing.filter((b) => unfolded?.ids.includes(b.card.id)), rest = standing.filter((b) => !open.includes(b));
    const ring = spread(open.map((b) => ({ ...box(b.at), town: b.town })), 0.05, 160);
    const alone = open.map((b, n) => ({ ...b, px, by: [ring[n][0], ring[n][1] + px * 0.4] as [number, number] }));
    const groups: { ids: string[]; at: [number, number]; lead: string; towns: [number, number][] }[] = [];
    for (const g of gather(rest.map((b) => box(b.at)), GROUPED)) {
      const members = g.list.map((i) => rest[i]);
      if (members.length === 1) alone.push({ ...members[0], px, by: [0, px * 0.4] });
      else groups.push({ ids: members.map((b) => b.card.id), at: [g.x / scale, g.y / scale], lead: members[0].card.id, towns: members.map((b) => b.at) });
    }
    return { buildings: alone, groups };
  }, [standing, crowded, k, unfolded]);

  /** Goes as near as it takes for a group to fall apart. Buildings of one town never do, so those stand around it. */
  const openGroup = ({ ids, towns }: { ids: string[]; towns: [number, number][] }) => {
    const cam = camera.current!, pad = clear(true), closest = 9;
    const apart = new Set(towns.map(String)).size > 1;
    const to = cam.fit(around(towns, apart ? 6 : 14), pad, Math.max(closest, cam.view.k));
    const falls = apart && gather(towns.map(([x, y]) => ({ x: x * to.k, y: y * to.k })), GROUPED).length > 1;
    if (!falls) setUnfolded({ ids, k: to.k });
    cam.moved = true;
    cam.fly(to, 600);
  };

  const activeCard = active ? index.entries.find((e) => e.id === active) : undefined;
  const lit = hover?.region ?? null;
  const litIso = lit ? byKey.get(lit)?.iso : undefined;

  const overMap = (e: PointerEvent) => {
    if (!canHover || e.pointerType === 'touch' || (e.buttons & 1)) return;
    const el = (e.target as Element).closest<HTMLElement | SVGElement>('[data-region],[data-card]');
    if (!el || (region && el.dataset.region === region.key)) { setHover(null); return; }
    const r = stage.current!.getBoundingClientRect();
    pointer.current = [e.clientX - r.left, e.clientY - r.top];
    if (hover && hover.region === el.dataset.region && hover.card === el.dataset.card) { // the same place: only the note moves along
      if (preview.current) preview.current.style.transform = besidePointer(pointer.current, r.width, r.height);
    } else setHover({ region: el.dataset.region, card: el.dataset.card });
  };
  const focusMark = (e: FocusEvent) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-region],[data-card]');
    if (!el || !el.matches(':focus-visible')) return;
    const r = stage.current!.getBoundingClientRect(), b = el.getBoundingClientRect();
    pointer.current = [b.right - r.left, b.top - r.top + b.height / 2];
    setHover({ region: el.dataset.region, card: el.dataset.card });
  };
  const clickMap = (e: MouseEvent) => {
    const el = (e.target as Element).closest<HTMLElement | SVGElement>('[data-region]');
    if (el?.dataset.region) { e.preventDefault(); if (el.dataset.region !== region?.key) open(el.dataset.region); }
  };

  const regionLink = (r: Region, className: string, children: preact.ComponentChildren, label: string) => (
    <a key={r.key} class={`mark ${className}${lit === r.key ? ' lit' : ''}`} href={href.region(r.key)} data-region={r.key} style={place(r.key)} aria-label={label}>{children}</a>
  );

  return (
    <main class={`atlas${region ? ' focused' : ''}${narrow ? ' narrow' : ''}`} id="main">
      <h1 class="visually-hidden">{region ? region.name : 'Atlas of European buildings'}</h1>
      <div
        class={`stage${ready ? ' ready' : ''}`} ref={stage} tabIndex={0} role="group"
        aria-label="Map of Europe. Use the arrow keys to pan, plus and minus to zoom, and Tab to reach the regions."
        onPointerMove={overMap} onPointerLeave={() => setHover(null)} onFocusIn={focusMark} onFocusOut={() => setHover(null)} onClick={clickMap}
      >
        <div class="plate" ref={plate}>
          <Plate map={map} regionOf={regionOf} />
        </div>
        <div class="film">
          <div class="overlay" ref={overlay}>
            <svg class="plate-svg over" viewBox={`0 0 ${map.width} ${map.height}`} width={map.width} height={map.height} aria-hidden="true">
              {!region && litIso && <g class="lifted"><use href={`#c-${litIso}`} class="lift-shadow" /><use href={`#c-${litIso}`} class={`country tint-${map.countries[litIso].colour}`} /></g>}
              {region && <Focus region={region} map={map} />}
              {zones.filter((z) => on.includes('zones') || z === region).map((z) => (
                <g key={z.key} class={`zone${lit === z.key || region?.key === z.key ? ' lit' : ''}`} data-region={z.key}>
                  <path d={map.zones[z.key].d} fill="url(#pencil)" /><path d={map.zones[z.key].d} class="zone-edge" />
                </g>
              ))}
              {(on.includes('pairs') || region?.kind === 'pair') && pairs.filter((p) => on.includes('pairs') || p === region).map((p) => {
                const d = map.ribbons[p.key].d;
                return (
                  <g key={p.key} class={`ribbon${lit === p.key || region?.key === p.key ? ' lit' : ''}`} data-region={p.key}>
                    <path d={d} class="ribbon-hit" /><path d={d} class="ribbon-edge" /><path d={d} class="ribbon-band" /><path d={d} class="ribbon-stitch" />
                  </g>
                );
              })}
            </svg>
            {ready && seenEurope.current && <Landmarks map={map} k={k} grow={narrow ? 0.95 : 0.82} view={inView} />}
          </div>
        </div>

        <div class="marks" ref={marks}>
          {!region && on.includes('countries') && labelled.map(([iso]) => {
            const r = byKey.get(regionOf(iso))!;
            const n = r.own.length + r.shared!.length + r.spots!.length + r.villages!.length;
            return (
              <a key={iso} class={`mark country-label${iso === 'LU' ? ' tiny' : ''}${lit === r.key ? ' lit' : ''}`} href={href.region(r.key)} data-region={r.key} style={place(`c:${iso}`)} aria-label={`${r.name}, ${n} entries`}>
                <b>{iso === 'LU' ? 'Lux.' : r.name}</b>{iso !== 'LU' && <small>{n}</small>}
              </a>
            );
          })}
          {!region && on.includes('pairs') && pairs.map((r) => regionLink(r, 'pair-badge', r.own.length, `${r.name}: ${r.own.length} shared ${r.own.length > 1 ? 'styles' : 'style'}`))}
          {!region && on.includes('zones') && zones.map((r) => regionLink(r, 'zone-label', r.name, `${r.name}, ${r.date ?? '1944–45'}: ${r.own.length} wartime village types`))}
          {!region && on.includes('spots') && spots.map((r) => regionLink(r, 'spot-star', <StarIcon on size={18} />, `Spotlight: ${r.name}`))}
          {!region && on.includes('picks') && picks.map((e) => (
            <a key={e.id} class={`mark pick-medal run-${e.run}${hover?.card === e.id ? ' lit' : ''}`} href={href.entry(e.id)} data-card={e.id} style={place(`p:${e.id}`)} aria-label={`Build first, number ${e.rank} of run ${e.run}: ${e.n}`}>{e.rank}</a>
          ))}

          {region && activeCard && [...new Set(activeCard.pins)].map((t) => (
            <span key={t} class="mark town" style={{ '--mx': map.towns[t][1], '--my': map.towns[t][2] }}><i />{map.towns[t][0]}</span>
          ))}
          {region && buildings.map(({ card, at, by, px, big, few }) => (
            <a
              key={card.id} class={`mark building${big ? '' : ' small'}${few ? ' named' : ''}${active === card.id ? ' lit' : ''}${active && active !== card.id ? ' quiet' : ''}`}
              href={href.entry(card.id)} style={{ '--mx': at[0], '--my': at[1], '--dx': `${by[0]}px`, '--dy': `${by[1] - px * 0.4}px`, '--px': `${px}px` }}
              onPointerEnter={() => setActive(card.id)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(card.id)} onBlur={() => setActive(null)}
            >
              <img src={drawingUrl(card.id)} alt="" draggable={false} /><span>{card.n}</span>
            </a>
          ))}
          {region && groups.map((g) => (
            <button key={g.ids.join()} type="button" class={`mark building-group${active && g.ids.includes(active) ? ' lit' : ''}`} style={{ '--mx': g.at[0], '--my': g.at[1] }} aria-label={`${g.ids.length} buildings close together: zoom in`} onClick={() => openGroup(g)}>
              <img src={drawingUrl(g.lead)} alt="" draggable={false} /><b>{g.ids.length}</b>
            </button>
          ))}
        </div>
      </div>

      <div class="neatline" aria-hidden="true" />
      <Legend index={index} on={on} closed={!!region || narrow || short} narrow={narrow} />
      <div class="map-tools" data-panel>
        <button type="button" class="tool" aria-label="Zoom in" onClick={() => camera.current!.zoomBy(1.6)}><Icon name="plus" /></button>
        <button type="button" class="tool" aria-label="Zoom out" onClick={() => camera.current!.zoomBy(1 / 1.6)}><Icon name="minus" /></button>
        <button type="button" class="tool" aria-label="Show all of Europe" onClick={() => { if (region) { close(); return; } camera.current!.moved = false; camera.current!.fly(overview()); }}><Icon name="whole" /></button>
      </div>
      <ScaleBar k={k} />
      {narrow && !region && <RegionStrip index={index} on={on} />}
      {hover && canHover && <Preview hover={hover} index={index} box={preview} at={besidePointer(pointer.current, stage.current!.clientWidth, stage.current!.clientHeight)} />}
      {region && <Drawer key={region.key} region={region} index={index} active={active} onActive={setActive} onClose={() => { near.leave(region.key); close(); }} tall={tall} onTall={setTall} narrow={narrow} />}
    </main>
  );
}

/** Dims the rest of Europe and outlines what is open. */
function Focus({ region, map }: { region: Region; map: MapData }) {
  const isos = (region.iso ? [region.iso] : region.isos ?? []).filter((iso) => map.countries[iso]);
  const [left, top, right, bottom] = map.drawn;
  return (
    <g>
      <rect class="dim" x={left} y={top} width={right - left} height={bottom - top} />
      {isos.map((iso) => <use key={iso} href={`#c-${iso}`} class={`country open tint-${map.countries[iso].colour}`} />)}
      <Rivers map={map} />
    </g>
  );
}

function RegionStrip({ index, on }: { index: Index; on: string[] }) {
  const kinds = [on.includes('countries') && 'country', on.includes('zones') && 'zone', on.includes('pairs') && 'pair', on.includes('spots') && 'spot'];
  const byName = (a: Region, b: Region) => (a.kind === 'country' && b.kind === 'country' ? a.name.localeCompare(b.name, 'en') : 0); // the countries lead the list
  return (
    <nav class="region-strip" aria-label="Regions" data-panel>
      {index.regions.filter((r) => kinds.includes(r.kind)).sort(byName).map((r) => <a key={r.key} class={`chip kind-${r.kind}`} href={href.region(r.key)}>{r.name}</a>)}
    </nav>
  );
}
