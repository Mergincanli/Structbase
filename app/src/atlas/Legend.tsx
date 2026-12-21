import { useState } from 'preact/hooks';
import type { Index } from '../data';
import { layers } from '../store';
import { Icon, StarIcon } from '../ui/icons';

export type LayerKey = 'countries' | 'pairs' | 'spots' | 'zones' | 'picks';
const LAYERS: { key: LayerKey; name: string }[] = [
  { key: 'countries', name: 'Countries' },
  { key: 'pairs', name: 'Cross-border styles' },
  { key: 'spots', name: 'Local spotlights' },
  { key: 'zones', name: 'WW2 villages 1944–45' },
  { key: 'picks', name: 'Build-first picks' },
];

const Key = ({ layer }: { layer: LayerKey }) => (
  <span class={`key key-${layer}`} aria-hidden="true">
    {layer === 'spots' && <StarIcon on size={16} />}
    {layer === 'picks' && '1'}
    {layer === 'pairs' && <svg viewBox="0 0 26 18"><path d="M1 13C7 3 13 17 25 5" class="ribbon-edge" /><path d="M1 13C7 3 13 17 25 5" class="ribbon-band" /><path d="M1 13C7 3 13 17 25 5" class="ribbon-stitch" /></svg>}
  </span>
);

/** The map's title plate and its key. Each line of the key switches a layer on or off. */
export function Legend({ index, on, closed, narrow }: { index: Index; on: LayerKey[]; closed: boolean; narrow: boolean }) {
  const [open, setOpen] = useState(false);
  const shown = !closed || open;
  const count: Record<LayerKey, number> = {
    countries: index.covered.length,
    pairs: index.regions.filter((r) => r.kind === 'pair').length,
    spots: index.regions.filter((r) => r.kind === 'spot').length,
    zones: index.entries.filter((e) => e.cat === 'village').length,
    picks: index.entries.filter((e) => e.rank).length,
  };
  const examples = index.runs.reduce((n, r) => n + r.examples, 0);
  const toggle = (key: LayerKey) => layers.set(on.includes(key) ? on.filter((l) => l !== key) : [...on, key]);
  return (
    <aside class={`legend sheet${shown ? '' : ' folded'}`} data-panel aria-label="Map layers">
      {closed && (
        <button type="button" class="legend-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'layers'} /><span>Layers</span>
        </button>
      )}
      {shown && (
        <>
          {!closed && (
            <header>
              <p class="legend-title">Europe, building by building</p>
              <p>{index.entries.length} styles and villages, {examples} real places. Pick a country to walk in.</p>
            </header>
          )}
          <ul>
            {LAYERS.map(({ key, name }) => (
              <li key={key}>
                <button type="button" class="layer" role="switch" aria-checked={on.includes(key)} onClick={() => toggle(key)}>
                  <Key layer={key} /><span>{name}</span><small>{count[key]}</small><i class="switch" />
                </button>
              </li>
            ))}
          </ul>
          {!narrow && <p class="legend-note"><span class="key key-none" aria-hidden="true" />Not covered yet</p>}
        </>
      )}
    </aside>
  );
}
