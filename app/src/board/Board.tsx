import type { ComponentChildren } from 'preact';
import { useEffect, useMemo, useState } from 'preact/hooks';
import '../styles/board.css';
import { loadEntry, loadPrompts, type Card, type Detail, type Index, type Prompts } from '../data';
import { go, href } from '../router';
import { aiPrompts, board, boardTitle, copy, preamble, toast, togglePin } from '../store';
import { PROMPTS } from '../entry/prompts';
import { Drawing, Picture, Swatches, useTitle } from '../ui/bits';
import { CategoryIcon, Icon, KitIcon, StarIcon, type IconName } from '../ui/icons';
import { usePromptParts } from '../ui/promptParts';
import { builtText, download, fileName, furnitureOf, placeText, points, toJson, toMarkdown, type Pinned } from './export';

/** A board someone sent as a link: ?pick=r1-nl-1,r4-nor-1&title=River%20town */
function readShared(index: Index): { ids: string[]; title: string } | null {
  const p = new URLSearchParams(location.search);
  const known = new Set(index.entries.map((e) => e.id));
  const ids = [...new Set((p.get('pick') ?? '').toLowerCase().split(','))].filter((id) => known.has(id));
  return ids.length ? { ids, title: (p.get('title') ?? '').slice(0, 80) } : null;
}

export function Board({ index }: { index: Index }) {
  const mine = board.use();
  const title = boardTitle.use();
  const [shared, setShared] = useState(() => readShared(index));
  useEffect(() => {
    const back = () => setShared(readShared(index));
    addEventListener('popstate', back);
    return () => removeEventListener('popstate', back);
  }, []);
  const byId = useMemo(() => new Map(index.entries.map((e) => [e.id, e])), [index]);
  const cards = (shared?.ids ?? mine).flatMap((id) => byId.get(id) ?? []);
  const name = shared ? shared.title : title;
  useTitle(name || 'Moodboard');
  const [details, setDetails] = useState<Record<string, Detail>>({});
  const [prompts, setPrompts] = useState<Record<string, Prompts>>({});
  const ids = cards.map((c) => c.id).join(' ');
  const ai = aiPrompts.use();
  useEffect(() => {
    let live = true;
    for (const { id } of cards) {
      loadEntry(id).then((d) => live && setDetails((now) => ({ ...now, [id]: d })), () => {});
      if (ai) loadPrompts(id).then((p) => live && setPrompts((now) => ({ ...now, [id]: p })), () => {});
    }
    return () => { live = false; };
  }, [ids, ai]);

  const leave = () => { go(href.board(), { replace: true, quiet: true }); setShared(null); };
  if (!cards.length) return <Empty index={index} />;
  return (
    <main class="page board" id="main">
      <div class="board-head">
        {shared
          ? <h1>{shared.title || 'A shared moodboard'}</h1>
          : <h1><input class="board-title" value={title} maxLength={80} placeholder="Name this map" aria-label="Name of this moodboard" onInput={(e) => boardTitle.set(e.currentTarget.value)} /></h1>}
        <p>{cards.length} {cards.length === 1 ? 'style' : 'styles'}{shared ? ' in this link' : ', saved in this browser'}</p>
      </div>
      {shared && (
        <div class="shared-bar">
          <p>You are looking at someone’s link. Your own board is untouched.</p>
          <button type="button" class="button small" onClick={() => { board.set([...new Set([...mine, ...shared.ids])]); if (!title && shared.title) boardTitle.set(shared.title); leave(); toast('Added to your moodboard'); }}>Add these to my board</button>
          <button type="button" class="button plain small" onClick={leave}>Open my board</button>
        </div>
      )}
      <LineUp cards={cards} />
      <Actions cards={cards} details={details} prompts={ai ? prompts : null} index={index} name={name} own={!shared} />
      <Compare cards={cards} details={details} prompts={ai ? prompts : null} index={index} own={!shared} />
    </main>
  );
}

/** Every pinned building on one strip of ground, to see how the silhouettes and colours sit together. */
function LineUp({ cards }: { cards: Card[] }) {
  return (
    <section class="line-up sheet" aria-label="All pinned styles side by side">
      <div class="line-up-row">
        {cards.map((c) => <a key={c.id} href={href.entry(c.id)}><Drawing id={c.id} eager /><span>{c.n}</span></a>)}
      </div>
      <Swatches colours={[...new Set(cards.flatMap((c) => c.sw.slice(0, 4)))]} />
    </section>
  );
}

function Actions({ cards, details, prompts, index, name, own }: { cards: Card[]; details: Record<string, Detail>; prompts: Record<string, Prompts> | null; index: Index; name: string; own: boolean }) {
  const [wanted, setWanted] = useState(true);
  const [sure, setSure] = useState(false);
  const top = preamble.use();
  const list = cards.flatMap((card): Pinned[] => (details[card.id] && (!prompts || prompts[card.id]) ? [{ card, detail: details[card.id], prompts: prompts?.[card.id] }] : []));
  const ready = list.length === cards.length;
  const options = { title: name, prompts: !!prompts && wanted, preamble: top, research: !!prompts };
  const link = `${location.origin}${href.board()}?pick=${cards.map((c) => c.id).join(',')}${name ? `&title=${encodeURIComponent(name)}` : ''}`;
  const act = async (text: string, said: string) => toast((await copy(text)) ? said : 'The browser blocked copying');
  const Act = ({ icon, children, run, wait }: { icon: IconName; children: ComponentChildren; run: () => void; wait?: boolean }) => (
    <button type="button" class="button plain small" disabled={wait} onClick={run}><Icon name={icon} size={18} />{children}</button>
  );
  return (
    <div class="board-actions">
      <Act icon="copy" wait={!ready} run={() => void act(toMarkdown(list, index, options), 'Moodboard copied as Markdown')}>Copy Markdown</Act>
      <Act icon="download" wait={!ready} run={() => download(fileName(name, 'md'), toMarkdown(list, index, options), 'text/markdown')}>Markdown file</Act>
      <Act icon="download" wait={!ready} run={() => download(fileName(name, 'json'), toJson(list, index, options), 'application/json')}>JSON file</Act>
      {prompts && <label class="tick"><input type="checkbox" checked={wanted} onChange={(e) => setWanted(e.currentTarget.checked)} />with prompts</label>}
      <Act icon="link" run={() => void act(link, 'Link to this board copied')}>Copy link</Act>
      {own && (sure
        ? <span class="sure-row">Take all {cards.length} off? <button type="button" class="button small" onClick={() => { board.set([]); boardTitle.set(''); setSure(false); }}>Clear</button><button type="button" class="button plain small" onClick={() => setSure(false)}>Keep</button></span>
        : <Act icon="trash" run={() => setSure(true)}>Clear board</Act>)}
    </div>
  );
}

const Few = ({ list, max = 3 }: { list: { lead?: string; text: string }[]; max?: number }) => (
  <ul>{list.slice(0, max).map((p) => <li key={p.text}>{p.lead && <b>{p.lead}. </b>}{p.text}</li>)}</ul>
);

function Compare({ cards, details, prompts, index, own }: { cards: Card[]; details: Record<string, Detail>; prompts: Record<string, Prompts> | null; index: Index; own: boolean }) {
  const parts = usePromptParts();
  const move = (id: string, by: number) => {
    const list = [...board.get()];
    const at = list.indexOf(id);
    if (list[at + by] === undefined) return;
    [list[at], list[at + by]] = [list[at + by], list[at]];
    board.set(list);
  };
  const rows: [name: string, cell: (c: Card, d: Detail) => ComponentChildren][] = [
    ['Silhouette', (_, d) => <Few list={points(d, 'silhouette', 'buildings')} />],
    ['Façade and streets', (_, d) => <Few list={points(d, 'facade', 'streets')} />],
    ['Palette', (_, d) => { const l = d.palette.list ?? d.palette.seasons?.[0]?.list ?? []; return l.length ? <ul class="mini-paints">{l.map((s) => <li key={s.n}><i style={{ background: s.c }} />{s.n}</li>)}</ul> : <p class="quiet">No colours documented</p>; }],
    ['Street furniture', (_, d) => <Few list={furnitureOf(d).map((text) => ({ text }))} />],
    ['350 cm kit', (c, d) => <><p class="with-icon"><KitIcon kit={c.kit} size={22} /><b>{index.kit[c.kit]}</b></p><p>{d.kit.line}</p></>],
    ['Damaged look', (_, d) => <Few list={points(d, 'ruin')} max={2} />],
  ];
  if (prompts && parts) rows.push(['Prompts', (c) => { const own = prompts[c.id]; return own && <div class="cell-prompts">{PROMPTS.filter((p) => own[p.key]).map((p) => <parts.CopyPrompt key={p.key} prompts={own} which={p.key} small />)}</div>; }]);
  return (
    <section class="compare-wrap" aria-label="Compare side by side">
      <div class="compare-head"><h2>Side by side</h2>{prompts && cards.some((c) => prompts[c.id]?.astra) && parts && <parts.PreambleSwitch />}</div>
      <div class="compare" tabindex={0} style={{ '--rows': rows.length + 1 }}>
        {cards.map((c, i) => (
          <article key={c.id} class="column">
            <header>
              <a href={href.entry(c.id)}><Picture card={c} /><h3>{c.n}</h3></a>
              <p class="card-place">{placeText(c, index)} · {builtText(c, index)}</p>
              <p class="with-icon"><CategoryIcon cat={c.cat} />{index.categories.find((x) => x.key === c.cat)?.name}</p>
              <p>{c.glance}</p>
              {own && (
                <div class="column-tools">
                  <button type="button" class="round" disabled={!i} aria-label={`Move ${c.n} left`} onClick={() => move(c.id, -1)}><Icon name="left" size={18} /></button>
                  <button type="button" class="round" disabled={i === cards.length - 1} aria-label={`Move ${c.n} right`} onClick={() => move(c.id, 1)}><Icon name="right" size={18} /></button>
                  <button type="button" class="link" onClick={() => { togglePin(c.id); toast(`${c.n} is off your moodboard`); }}><StarIcon on size={18} />Remove</button>
                </div>
              )}
            </header>
            {rows.map(([name, cell]) => <section key={name}><h4>{name}</h4>{details[c.id] ? cell(c, details[c.id]) : <span class="hatch" />}</section>)}
          </article>
        ))}
      </div>
    </section>
  );
}

function Empty({ index }: { index: Index }) {
  useTitle('Moodboard');
  const sets = index.runs.map((r) => ({ run: r, picks: index.entries.filter((e) => e.run === r.run && e.rank).sort((a, b) => a.rank! - b.rank!).slice(0, 5) })).filter((s) => s.picks.length);
  return (
    <main class="page board" id="main">
      <div class="board-empty">
        <h1>Pick styles for one map</h1>
        <p>Press the star on any building. It lands here, where you can compare five or six of them and export the shortlist. The board stays in this browser.</p>
        <p class="empty-links"><a class="button" href={href.atlas()}><Icon name="atlas" />Pick on the atlas</a><a class="button plain" href={href.catalog()}><Icon name="catalog" />Pick in the catalog</a></p>
      </div>
      <h2 class="sets-title">Or start with the first five to build</h2>
      <div class="sets">
        {sets.map(({ run, picks }) => (
          <button key={run.run} type="button" class="set" onClick={() => { board.set(picks.map((p) => p.id)); toast(`${picks.length} styles are on your moodboard`); }}>
            <span class="set-row">{picks.map((p) => <Drawing key={p.id} id={p.id} />)}</span>
            <b>{run.title}</b>
            <span>{picks.map((p) => p.n).join(', ')}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
