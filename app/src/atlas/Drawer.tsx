import { useEffect, useRef } from 'preact/hooks';
import type { Index, Region } from '../data';
import { href } from '../router';
import { EntryCard } from '../ui/bits';
import { Icon } from '../ui/icons';
import { kindName, summary } from './Preview';

interface Props { region: Region; index: Index; active: string | null; onActive: (id: string | null) => void; onClose: () => void; tall: boolean; onTall: (v: boolean) => void; narrow: boolean }

export function Drawer({ region, index, active, onActive, onClose, tall, onTall, narrow }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);

  const groups: { title: string; list: number[] }[] = region.kind === 'country'
    ? [
      { title: `${region.name}'s own styles`, list: region.own },
      { title: 'Local spotlights', list: region.spots! },
      { title: 'Shared across its borders', list: region.shared! },
      { title: 'WW2 villages, 1944–45', list: region.villages! },
    ]
    : [{ title: '', list: region.own }];

  const near = neighbours(region, index);
  return (
    <aside class={`drawer sheet${tall ? ' tall' : ''}`} data-panel aria-labelledby="drawer-title">
      <header>
        {narrow && <button type="button" class="grip" aria-label={tall ? 'Show more map' : 'Show more styles'} aria-expanded={tall} onClick={() => onTall(!tall)}><Icon name={tall ? 'down' : 'up'} /></button>}
        <p class="drawer-kind">{kindName(region, index)}</p>
        <h2 id="drawer-title" ref={heading} tabIndex={-1}>{region.name}</h2>
        <p class="drawer-count">{region.kind === 'spot' ? index.entries[region.own[0]].glance : summary(region)}</p>
        <button type="button" class="tool close" aria-label="Close and show all of Europe" onClick={onClose}><Icon name="close" /></button>
      </header>
      <div class="drawer-body">
        {groups.filter((g) => g.list.length).map((g) => (
          <section key={g.title}>
            {g.title && <h3 class="group-title">{g.title} <small>{g.list.length}</small></h3>}
            <div class={g.list.length === 1 ? 'cards one' : 'cards two'}>
              {g.list.map((i) => {
                const card = index.entries[i];
                return (
                  <div key={card.id} class={active === card.id ? 'spot lit' : 'spot'} onPointerEnter={() => onActive(card.id)} onPointerLeave={() => onActive(null)} onFocusIn={() => onActive(card.id)} onFocusOut={() => onActive(null)}>
                    <EntryCard card={card} index={index} />
                  </div>
                );
              })}
            </div>
          </section>
        ))}
        {near.length > 0 && (
          <nav class="hop" aria-label="Nearby regions">
            <p>Next door</p>
            {near.map((r) => <a key={r.key} class={`chip kind-${r.kind}`} href={href.region(r.key)}>{r.name}</a>)}
          </nav>
        )}
      </div>
    </aside>
  );
}

function neighbours(region: Region, index: Index): Region[] {
  const mine = region.iso ? [region.iso] : region.isos ?? [];
  const borders = index.regions.filter((r) => r.kind === 'pair' && r.isos!.some((i) => mine.includes(i)));
  if (region.kind === 'country') {
    const beside = new Set(borders.flatMap((r) => r.isos!));
    return [...index.regions.filter((r) => r.kind === 'country' && r !== region && beside.has(r.iso!)), ...borders];
  }
  const homes = index.regions.filter((r) => r.kind === 'country' && mine.includes(r.iso!));
  const alike = index.regions.filter((r) => r.kind === region.kind && r !== region);
  return [...homes, ...(region.kind === 'pair' ? borders.filter((r) => r !== region).slice(0, 6) : alike.slice(0, 11))];
}
