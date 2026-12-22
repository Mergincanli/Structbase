import { useEffect, useState } from 'preact/hooks';
import { useLoaded, type Detail, type MapData } from '../data';
import { photoTitle } from '../commons';
import { CommonsPhoto, Drawing } from '../ui/bits';
import { Icon } from '../ui/icons';
import { Html } from './Sections';
import { fullText } from '../store';
import type { Shot } from './Photos';

/** A small map of this entry's buildings. Pins stand at town level. */
function Locator({ detail, lit, setLit }: { detail: Detail; lit: number | null; setLit: (i: number | null) => void }) {
  const { data: map } = useLoaded<MapData>('map.json');
  if (!map) return <div class="locator" />;
  const xs = detail.examples.map((e) => map.towns[e.t][1]);
  const ys = detail.examples.map((e) => map.towns[e.t][2]);
  const [ratio, room] = [4 / 3, 46];
  const w = Math.max(150, Math.max(...xs) - Math.min(...xs) + room * 2, (Math.max(...ys) - Math.min(...ys) + room * 2) * ratio);
  const h = w / ratio;
  const [x, y] = [(Math.max(...xs) + Math.min(...xs) - w) / 2, (Math.max(...ys) + Math.min(...ys) - h) / 2];
  const u = w / 420; // one screen pixel, near enough
  const spots = new Map<number, number[]>(); // buildings of one town, or of towns too close to tell apart, share a pin
  detail.examples.forEach((e, i) => {
    const near = [...spots.keys()].find((t) => Math.hypot(map.towns[t][1] - xs[i], map.towns[t][2] - ys[i]) < 30 * u) ?? e.t;
    spots.set(near, [...(spots.get(near) ?? []), i]);
  });
  return (
    <svg class="locator" viewBox={`${x} ${y} ${w} ${h}`} role="img" aria-label="Map of the buildings">
      <rect x={x} y={y} width={w} height={h} fill="#a9c4bd" />
      <path d={map.other} fill="#e4d6b4" />
      {Object.entries(map.countries).map(([iso, c]) => <path key={iso} d={c.d} class={`tint-${c.colour}`} />)}
      <path class="locator-line faint" d={map.faint.map(([d]) => d).join('')} />
      <path class="locator-line" d={map.borders.join('')} />
      <path d={map.rivers.join('')} class="locator-river" /><path d={map.lakes} fill="#a9c4bd" />
      {[...spots].map(([t, list]) => {
        const [name, px, py] = map.towns[t];
        const right = px < x + w * 0.62;
        const on = lit !== null && list.includes(lit);
        const number = list.map((i) => i + 1).join('·');
        return (
          <g key={t} class={on ? 'locator-pin on' : 'locator-pin'} onPointerEnter={() => setLit(list[0])} onPointerLeave={() => setLit(null)}>
            <rect x={px - (7 + number.length * 4) * u} y={py - 11 * u} width={(14 + number.length * 8) * u} height={22 * u} rx={11 * u} stroke-width={1.6 * u} />
            <text x={px} y={py + 5 * u} font-size={15 * u} text-anchor="middle">{number}</text>
            <text class="locator-name" x={px + (right ? 1 : -1) * (13 + number.length * 4) * u} y={py + 5 * u} font-size={16 * u} stroke-width={3.4 * u} text-anchor={right ? 'start' : 'end'}>{name}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function Places({ detail, shots }: { detail: Detail; shots: Shot[] }) {
  const [lit, setLit] = useState<number | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  const everything = fullText.use();
  useEffect(() => { // arrive at the building a search result pointed to
    const which = /^#b(\d+)$/.exec(location.hash)?.[1];
    if (!which) return;
    document.getElementById(`b${which}`)?.scrollIntoView({ block: 'center' });
    setLit(Number(which) - 1);
  }, []);
  return (
    <div class="places-tab">
      <h2 class="visually-hidden">Real places</h2>
      <ol class="place-list">
        {detail.examples.map((e, i) => {
          const photo = shots.filter((s) => s.example === i).slice(0, 2).find((s) => !failed.includes(s.photo.f))?.photo; // two tries, then the drawing
          return (
            <li key={e.n} id={`b${i + 1}`} class={lit === i ? 'place lit' : 'place'} onPointerEnter={() => setLit(i)} onPointerLeave={() => setLit(null)}>
              <div class={photo ? 'picture has-photo' : 'picture'}>
                {photo ? <CommonsPhoto key={photo.f} photo={photo} alt={photoTitle(photo)} width={330} onFail={() => setFailed((f) => [...f, photo.f])} /> : <Drawing id={detail.id} />}
                {photo?.y && photo.y < 1946 ? <span class="year">{photo.y}</span> : null}
              </div>
              <div class="place-text">
                <h3><b>{i + 1}</b>{e.n}</h3>
                <p class="card-place">{e.a}{e.ap ? <span class="approx" title="The pin stands on the nearest listed town"> · pin is approximate</span> : null}</p>
                {everything ? <Html html={e.h} as="p" /> : <p>{e.w}</p>}
                <div class="place-links">
                  <a class="button small" href={e.m}><Icon name="pin" size={18} />Google Maps</a>
                  <a class="button plain small" href={e.g}><Icon name="photo" size={18} />Google Images</a>
                  {e.p.map((p, n) => <a key={p.u} class="button plain small" href={p.u} title={decodeURIComponent(p.u.split('/wiki/')[1] ?? '').replace(/_/g, ' ')}><Icon name="out" size={18} />Commons{e.p.length > 1 ? ` ${n + 1}` : ''}</a>)}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div class="locator-frame sheet"><Locator detail={detail} lit={lit} setLit={setLit} /></div>
    </div>
  );
}
