import type { Ref } from 'preact';
import type { Index, Region } from '../data';
import { drawingUrl } from '../data';
import { Picture } from '../ui/bits';

export interface Hover { region?: string; card?: string }

/** Where the note goes, as a CSS transform: beside the pointer, and always inside the map. */
export function besidePointer([x, y]: [number, number], width: number, height: number): string {
  const left = x + 18 + 250 > width ? x - 18 - 250 : x + 18, top = Math.max(12, Math.min(height - 210, y - 30));
  return `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
}

const count = (n: number, one: string, many = `${one}s`) => (n ? `${n} ${n === 1 ? one : many}` : '');

export function summary(r: Region): string {
  if (r.kind === 'country') return [count(r.own.length, 'style'), count(r.shared!.length, 'shared'), count(r.spots!.length, 'spotlight'), count(r.villages!.length, 'WW2 village')].filter(Boolean).join(' · ').replace(/shareds/, 'shared');
  if (r.kind === 'pair') return count(r.own.length, 'shared style');
  if (r.kind === 'zone') return `${count(r.own.length, 'village type')}${r.date ? ` · ${r.date}` : ''}`;
  return 'Local spotlight';
}

export const kindName = (r: Region, index: Index): string => {
  if (r.kind === 'country') return 'Country';
  const places = r.isos!.map((i) => index.countries[i]).join(' and ');
  return r.kind === 'pair' ? `Across the border: ${places}` : r.kind === 'zone' ? `WW2 front line: ${places}` : places;
};

export function Preview({ hover, index, box, at }: { hover: Hover; index: Index; box: Ref<HTMLDivElement>; at: string }) {
  const region = index.regions.find((r) => r.key === hover.region);
  const card = index.entries.find((e) => e.id === hover.card) ?? (region?.kind === 'spot' ? index.entries[region.own[0]] : undefined);
  if (!region && !card) return null;
  const some = region ? [...region.own, ...(region.shared ?? [])].slice(0, 4).map((i) => index.entries[i]) : [];
  return (
    <div class="preview sheet" ref={box} style={{ transform: at }} aria-hidden="true">
      {card ? (
        <>
          <Picture card={card} eager />
          <p class="preview-name">{card.n}</p>
          <p>{card.rank && !region ? `Build first, number ${card.rank} of run ${card.run}` : card.glance}</p>
        </>
      ) : (
        <>
          <p class="preview-name">{region!.name}</p>
          <p>{summary(region!)}</p>
          <div class="preview-row">{some.map((e) => <img key={e.id} src={drawingUrl(e.id)} alt="" />)}</div>
        </>
      )}
    </div>
  );
}
