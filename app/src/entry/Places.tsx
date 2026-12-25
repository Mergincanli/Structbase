import { useEffect, useState } from 'preact/hooks';
import { useLoaded, type Detail, type MapData } from '../data';
import { photoTitle } from '../commons';
import { CommonsPhoto, Drawing } from '../ui/bits';
import { Icon } from '../ui/icons';
import { Html } from './Sections';
import { fullText } from '../store';
import type { Shot } from './Photos';
import { layOut, NAME } from './locator';

/** A small map of this entry's buildings. Pins stand at town level; a number says how many buildings a town has. */
function Locator({ detail, lit, setLit, goTo }: { detail: Detail; lit: number | null; setLit: (i: number | null) => void; goTo: (i: number) => void }) {
  const { data: map } = useLoaded<MapData>('map.json');
  if (!map) return <div class="locator" />;
  const xs = detail.examples.map((e) => map.towns[e.t][1]);
  const ys = detail.examples.map((e) => map.towns[e.t][2]);
  const [ratio, room] = [4 / 3, 46];
  const w = Math.max(150, Math.max(...xs) - Math.min(...xs) + room * 2, (Math.max(...ys) - Math.min(...ys) + room * 2) * ratio);
  const h = w / ratio;
  const [x, y] = [(Math.max(...xs) + Math.min(...xs) - w) / 2, (Math.max(...ys) + Math.min(...ys) - h) / 2];
  const u = w / 420; // one screen pixel, near enough
  const town = (i: number) => map.towns[detail.examples[i].t][0];
  const pins = layOut(detail.examples.map((_, i) => ({ x: xs[i], y: ys[i], name: town(i) })), { x, y, w, h }, u);
  const on = lit === null ? undefined : pins.find((p) => p.list.includes(lit));
  const right = on && on.x < x + w * 0.62;
  const spot = on && ((town(lit!) === on.name && on.label) || { x: on.x + (right ? 1 : -1) * (on.r + 4 * u), y: on.y + 5 * u, anchor: right ? 'start' as const : 'end' as const });
  return (
    <svg class="locator" viewBox={`${x} ${y} ${w} ${h}`} role="img" aria-label="Map of the buildings">
      <rect x={x} y={y} width={w} height={h} fill="#a9c4bd" />
      <path d={map.other} fill="#e4d6b4" />
      {Object.entries(map.countries).map(([iso, c]) => <path key={iso} d={c.d} class={`tint-${c.colour}`} />)}
      <path class="locator-line faint" d={map.faint.map(([d]) => d).join('')} />
      <path class="locator-line" d={map.borders.join('')} />
      <path d={map.rivers.join('')} class="locator-river" /><path d={map.lakes} fill="#a9c4bd" />
      {pins.map((p) => (
        <g key={p.list[0]} class="locator-pin" onPointerEnter={() => setLit(p.list[0])} onPointerLeave={() => setLit(null)} onClick={() => goTo(p.list[0])}>
          <title>{p.list.map((i) => `${i + 1}. ${detail.examples[i].n}`).join('\n')}</title>
          <circle class="locator-hit" cx={p.x} cy={p.y} r={Math.max(p.r, 16 * u)} />
          <circle class="locator-dot" cx={p.x} cy={p.y} r={p.r} stroke-width={1.6 * u} />
          {p.list.length > 1 && <text x={p.x} y={p.y + 5 * u} font-size={15 * u} text-anchor="middle">{p.list.length}</text>}
          {p.label && p !== on && <text class="locator-name" x={p.label.x} y={p.label.y} font-size={NAME * u} stroke-width={3.4 * u} text-anchor={p.label.anchor}>{p.name}</text>}
        </g>
      ))}
      {on && ( // the lit pin once more, above all names; a pin may stand for a few towns close together, so it says which
        <g class="locator-pin on">
          <circle class="locator-dot" cx={on.x} cy={on.y} r={on.r} stroke-width={1.6 * u} />
          {on.list.length > 1 && <text x={on.x} y={on.y + 5 * u} font-size={15 * u} text-anchor="middle">{on.list.length}</text>}
          <text class="locator-name" x={spot!.x} y={spot!.y} font-size={NAME * u} stroke-width={3.4 * u} text-anchor={spot!.anchor}>{town(lit!)}</text>
        </g>
      )}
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
  const goTo = (i: number) => { setLit(i); document.getElementById(`b${i + 1}`)?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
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
      <div class="locator-frame sheet"><Locator detail={detail} lit={lit} setLit={setLit} goTo={goTo} /></div>
    </div>
  );
}
