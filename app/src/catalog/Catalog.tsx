import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import '../styles/catalog.css';
import { loadSearch, type Category, type Index, type KitClass } from '../data';
import { go, href } from '../router';
import { EntryCard, useMedia, useTitle } from '../ui/bits';
import { CategoryIcon, Icon, KitIcon } from '../ui/icons';
import { countFor, GROUPS, none, passes, readQuery, writeQuery, type Group, type Query, type Sort } from './filters';
import { didYouMean, search, unpack, type Words } from './search';

export function Catalog({ index }: { index: Index }) {
  useTitle('Catalog');
  const [query, setQuery] = useState<Query>(() => readQuery(location.search));
  const [words, setWords] = useState<Words>();
  const [open, setOpen] = useState(false);
  const narrow = useMedia('(max-width: 900px)');
  const field = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  const loading = useRef(false);

  const wake = () => { // the full word list is only fetched by someone who searches
    if (loading.current) return;
    loading.current = true;
    loadSearch().then((d) => setWords(unpack(d)), () => { loading.current = false; });
  };
  useEffect(() => {
    if (query.q) wake();
    const back = () => setQuery(readQuery(location.search));
    const slash = (e: KeyboardEvent) => {
      if (e.key === '/' && !(e.target as Element).closest('input,textarea,select')) { e.preventDefault(); field.current?.focus(); }
    };
    addEventListener('popstate', back);
    addEventListener('keydown', slash);
    return () => { removeEventListener('popstate', back); removeEventListener('keydown', slash); };
  }, []);

  const change = (next: Query) => {
    setQuery(next);
    go(href.catalog(writeQuery(next)), { replace: true, quiet: true });
  };
  const toggle = (g: Group, v: string) => change({ ...query, on: { ...query.on, [g]: query.on[g].includes(v) ? query.on[g].filter((x) => x !== v) : [...query.on[g], v] } });

  const found = useMemo(() => search(index, words, query.q), [index, words, query.q]);
  const allowed = (i: number) => !found || found.score.has(i);
  const results = useMemo(() => {
    const list = index.entries.map((e, i) => ({ e, i })).filter(({ e, i }) => allowed(i) && passes(e, i, query.on, index));
    const by: Record<Sort, (a: typeof list[0], b: typeof list[0]) => number> = {
      '': (a, b) => (found ? found.score.get(b.i)! - found.score.get(a.i)! : 0) || a.i - b.i,
      pick: (a, b) => (a.e.rank ?? 99) - (b.e.rank ?? 99) || a.i - b.i,
      old: (a, b) => (a.e.years?.[0] ?? 1944) - (b.e.years?.[0] ?? 1944) || a.i - b.i,
      name: (a, b) => a.e.n.localeCompare(b.e.n, 'en'),
    };
    return list.sort(by[query.sort]);
  }, [index, found, query]);

  const labels = useLabels(index);
  const chosen = GROUPS.flatMap((g) => query.on[g].map((v) => ({ g, v, name: labels(g, v) })));
  const buildings = found?.buildings.filter((b) => passes(index.entries[b.entry], b.entry, query.on, index)) ?? [];

  const show = () => { panel.current?.showModal(); setOpen(true); };
  useEffect(() => { if (!narrow && panel.current?.open) panel.current.close(); }, [narrow]);

  const filters = <Filters index={index} query={query} toggle={toggle} set={(g, v) => change({ ...query, on: { ...query.on, [g]: v } })} count={(g, v) => countFor(g, v, index, query.on, allowed)} />;

  return (
    <main class="page catalog" id="main">
      <div class="catalog-head">
        <h1>Catalog</h1>
        <div class="search" role="search">
          <Icon name="search" size={24} />
          <input
            ref={field} type="search" value={query.q} placeholder="Search a style, town, material or building" aria-label="Search the catalog"
            onFocus={wake} onInput={(e) => { wake(); change({ ...query, q: e.currentTarget.value }); }} autocomplete="off" spellcheck={false} enterkeyhint="search"
          />
          {query.q && <button type="button" aria-label="Clear the search" onClick={() => { change({ ...query, q: '' }); field.current?.focus(); }}><Icon name="close" /></button>}
        </div>
      </div>

      <div class="catalog-body">
        {!narrow && <aside class="filters" aria-label="Filters">{filters}</aside>}
        <section class="results" aria-label="Results">
          <h2 class="visually-hidden">Results</h2>
          <div class="results-bar">
            <p role="status"><strong>{results.length}</strong> of {index.entries.length}</p>
            {narrow && <button type="button" class="chip strong" onClick={show} aria-expanded={open}><Icon name="filter" size={18} />Filters{chosen.length > 0 && <b class="count">{chosen.length}</b>}</button>}
            <label class="sort">Sort
              <select value={query.sort} onChange={(e) => change({ ...query, sort: e.currentTarget.value as Sort })}>
                <option value="">{query.q ? 'Best match' : 'By country'}</option>
                <option value="pick">Build first</option>
                <option value="old">Oldest first</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
          {chosen.length > 0 && (
            <div class="chosen">
              {chosen.map(({ g, v, name }) => <button key={g + v} type="button" class="chip on" onClick={() => toggle(g, v)} aria-label={`Remove filter ${name}`}>{name}<Icon name="close" size={14} /></button>)}
              <button type="button" class="link" onClick={() => change({ ...query, on: none() })}>Clear all</button>
            </div>
          )}
          {buildings.length > 0 && (
            <div class="buildings">
              <h2>Real buildings <small>{buildings.length}</small></h2>
              <ul>
                {buildings.slice(0, 8).map((b) => (
                  <li key={`${b.entry}-${b.example}`}><a href={`${href.entry(index.entries[b.entry].id)}?tab=places#b${b.example + 1}`}><Icon name="pin" size={18} /><span><b>{b.name}</b><small>{index.entries[b.entry].n}</small></span></a></li>
                ))}
              </ul>
            </div>
          )}
          {results.length > 0
            ? <div class="cards">{results.map(({ e }, n) => <EntryCard key={e.id} card={e} index={index} first={n < 12} eager={n < 4} />)}</div>
            : <Nothing query={query} index={index} words={words} chosen={chosen} toggle={toggle} say={(q) => change({ ...query, q })} clear={() => change({ q: '', sort: query.sort, on: none() })} allowed={allowed} />}
        </section>
      </div>

      <dialog class="filter-dialog" ref={panel} onClose={() => setOpen(false)} aria-label="Filters">
        <header><h2>Filters</h2><button type="button" class="tool" aria-label="Close the filters" onClick={() => panel.current!.close()}><Icon name="close" /></button></header>
        <div class="filters">{narrow && filters}</div>
        <footer>
          <button type="button" class="button plain" onClick={() => change({ ...query, on: none() })} disabled={!chosen.length}>Clear all</button>
          <button type="button" class="button" onClick={() => panel.current!.close()}>Show {results.length}</button>
        </footer>
      </dialog>
    </main>
  );
}

function useLabels(index: Index) {
  return (g: Group, v: string): string => {
    switch (g) {
      case 'cat': return index.categories.find((c) => c.key === v)?.name ?? v;
      case 'era': return index.eras[Number(v)] ?? v;
      case 'place': return index.countries[v.toUpperCase()] ?? index.regions.find((r) => r.key === v)?.name ?? v;
      case 'kit': return index.kit[v as KitClass] ?? v;
      case 'run': return `Run ${v}`;
      case 'conf': return `${v[0].toUpperCase()}${v.slice(1)} confidence`;
      case 'pick': return 'Build-first picks';
    }
  };
}

function Nothing({ query, index, words, chosen, toggle, say, clear, allowed }: { query: Query; index: Index; words?: Words; say: (q: string) => void; chosen: { g: Group; v: string; name: string }[]; toggle: (g: Group, v: string) => void; clear: () => void; allowed: (i: number) => boolean }) {
  const meant = useMemo(() => (words && query.q && !search(index, words, query.q)?.score.size ? didYouMean(index, words, query.q) : null), [index, words, query.q]);
  if (query.q && !words) return <p class="nothing" role="status">Looking through the full text</p>;
  const helps = chosen.map((c) => ({ ...c, n: index.entries.filter((e, i) => allowed(i) && passes(e, i, { ...query.on, [c.g]: query.on[c.g].filter((x) => x !== c.v) }, index)).length })).filter((c) => c.n);
  return (
    <div class="nothing">
      <h2>Nothing matches all of that</h2>
      {meant && <p class="meant" role="status">Did you mean <button type="button" class="link" onClick={() => say(meant)}>{meant}</button>?</p>}
      {helps.length > 0 && <><p>Dropping one filter helps:</p><div class="chosen">{helps.map((c) => <button key={c.g + c.v} type="button" class="chip" onClick={() => toggle(c.g, c.v)}>Without {c.name}: {c.n}</button>)}</div></>}
      {!helps.length && !meant && <p>Try a shorter word, a town or a material such as “clinker” or “slate”.</p>}
      <button type="button" class="button" onClick={clear}>Start over</button>
    </div>
  );
}

function Filters({ index, query, toggle, set, count }: { index: Index; query: Query; toggle: (g: Group, v: string) => void; set: (g: Group, v: string[]) => void; count: (g: Group, v: string) => number }) {
  const { on } = query;
  const confidences = [...new Set(index.entries.map((e) => e.conf.toLowerCase()))].sort((a, b) => ['high', 'medium', 'low'].indexOf(a) - ['high', 'medium', 'low'].indexOf(b));
  const isos = Object.keys(index.countries).sort((a, b) => index.countries[a].localeCompare(index.countries[b], 'en'));
  const special = index.regions.filter((r) => r.kind !== 'country');
  const row = (g: Group, v: string, name: string, icon?: preact.ComponentChildren) => {
    const n = count(g, v), picked = on[g].includes(v);
    return (
      <button key={v} type="button" class="row" aria-pressed={picked} disabled={!n && !picked} onClick={() => toggle(g, v)}>
        {icon}<span>{name}</span><small>{n}</small>
      </button>
    );
  };
  return (
    <>
      <button type="button" class="row pick" aria-pressed={on.pick.length > 0} onClick={() => toggle('pick', '1')}><span class="key-picks">1</span><span>Build-first picks</span><small>{count('pick', '1')}</small></button>
      <fieldset><legend>Kind</legend>{index.categories.map((c) => row('cat', c.key, c.name, <CategoryIcon cat={c.key as Category} size={22} />))}</fieldset>
      <fieldset class="eras"><legend>Era</legend>{index.eras.map((name, i) => row('era', String(i), name))}</fieldset>
      <fieldset class="places">
        <legend>Place</legend>
        <div>{isos.map((iso) => row('place', iso.toLowerCase(), index.countries[iso]))}</div>
        <select aria-label="Border, front line or spotlight" value={on.place.find((p) => special.some((r) => r.key === p)) ?? ''} onChange={(e) => set('place', [...on.place.filter((p) => !special.some((r) => r.key === p)), ...(e.currentTarget.value ? [e.currentTarget.value] : [])])}>
          <option value="">A border or front line…</option>
          {([['pair', 'Across a border'], ['zone', 'WW2 front line'], ['spot', 'Local spotlight']] as const).map(([kind, name]) => (
            <optgroup key={kind} label={name}>{special.filter((r) => r.kind === kind).map((r) => <option key={r.key} value={r.key}>{r.name}</option>)}</optgroup>
          ))}
        </select>
      </fieldset>
      <fieldset><legend>Fit with the 350 cm kit</legend>{(Object.keys(index.kit) as KitClass[]).map((k) => row('kit', k, index.kit[k], <KitIcon kit={k} size={22} />))}</fieldset>
      <fieldset class="flat"><legend>Confidence</legend>{confidences.map((c) => row('conf', c, c[0].toUpperCase() + c.slice(1)))}</fieldset>
      <fieldset class="flat"><legend>Research run</legend>{index.runs.map((r) => row('run', String(r.run), `Run ${r.run}`))}</fieldset>
    </>
  );
}
