import { useEffect, useRef, useState } from 'preact/hooks';
import '../styles/entry.css';
import { useLoaded, type Card, type Detail, type Index } from '../data';
import { go, href } from '../router';
import { aiPrompts, fullText } from '../store';
import { Drawing, EntryCard, Failed, Medal, PinButton, Swatches, Waiting, useMedia, useTitle } from '../ui/bits';
import { CategoryIcon, Icon, KitIcon } from '../ui/icons';
import { usePromptParts } from '../ui/promptParts';
import { Furniture, Html, KitFit, Palette, Panel, Points } from './Sections';
import { PhotoStrip, useShots } from './Photos';
import { Places } from './Places';

const TABS = [['look', 'Look'], ['build', 'Build'], ['places', 'Real places'], ['research', 'Research']] as const;
type Tab = typeof TABS[number][0];
const readTab = (): Tab => TABS.find(([key]) => key === new URLSearchParams(location.search).get('tab'))?.[0] ?? 'look';

export function Entry({ index, id }: { index: Index; id: string }) {
  const at = index.entries.findIndex((e) => e.id === id);
  if (at < 0) return <NoSuchEntry id={id} />;
  return <Sheet index={index} at={at} />;
}

function NoSuchEntry({ id }: { id: string }) {
  useTitle('No such style');
  return (
    <main class="page" id="main">
      <div class="notice"><h1>No style “{id}”</h1><p>The code may be mistyped, or a later research run may have renamed it.</p><a class="button" href={href.catalog()}>Search the catalog</a></div>
    </main>
  );
}

function Sheet({ index, at }: { index: Index; at: number }) {
  const card = index.entries[at];
  useTitle(card.n);
  const { data: detail, error, retry } = useLoaded<Detail>(`entry/${card.id}.json`);
  const { shots, searching } = useShots(detail);
  const region = index.regions.find((r) => r.key === card.home);
  const [prev, next] = [index.entries[at - 1], index.entries[at + 1]];
  const narrow = useMedia('(max-width: 760px)'); // a phone gets the prompts in the page, a wide screen as a bar along its foot
  const prompts = usePromptParts();
  const run = index.runs.find((r) => r.run === card.run)!;
  return (
    <main class="page entry" id="main">
      <nav class="crumbs" aria-label="Where this is">
        {region && <a href={href.region(region.key)}><Icon name="atlas" size={18} />{region.name}</a>}
        <span class="crumb-steps">
          {prev && <a href={href.entry(prev.id)} aria-label={`Previous: ${prev.n}`} title={prev.n}><Icon name="left" size={18} /></a>}
          {next && <a href={href.entry(next.id)} aria-label={`Next: ${next.n}`} title={next.n}><Icon name="right" size={18} /></a>}
        </span>
      </nav>

      <header class="hero">
        <div class="hero-text">
          <h1>{card.n}</h1>
          {(card.full || card.term) && <p class="hero-term">{[card.full, card.term && !card.full?.includes(card.term) ? card.term : ''].filter(Boolean).join(' · ')}</p>}
          <p class="hero-glance">{card.glance}</p>
          <Facts card={card} index={index} detail={detail} />
          <PinButton id={card.id} name={card.n} label />
        </div>
        <div class="hero-drawing sheet">
          {card.rank ? <Medal rank={card.rank} /> : null}
          <Drawing id={card.id} eager />
          <Swatches colours={card.sw} />
        </div>
      </header>

      {error ? <Failed what="This sheet" retry={retry} /> : !detail ? <Waiting what="the sheet" /> : (
        <>
          <PhotoStrip key={card.id} shots={shots} searching={searching} examples={detail.examples} run={run} />
          {prompts && narrow && <prompts.PromptBar id={card.id} />}
          <Tabs detail={detail} card={card} shots={shots} />
          <More index={index} at={at} />
          {prompts && !narrow && <prompts.PromptBar id={card.id} />}
        </>
      )}
    </main>
  );
}

function Facts({ card, index, detail }: { card: Card; index: Index; detail?: Detail }) {
  const sure = { High: 3, Medium: 2, Low: 1 }[card.conf] ?? 0;
  const when = card.years ? (card.years[0] === card.years[1] ? `${card.years[0]}` : `${card.years[0]}–${card.years[1]}`) : card.eras.map((e) => index.eras[e]).join(', ');
  return (
    <dl class="facts">
      <div><dt>Where</dt><dd>{card.iso.map((c) => index.countries[c]).join(', ')}</dd></div>
      <div><dt>{card.cat === 'village' ? 'Fighting' : 'Built'}</dt><dd>{card.cat === 'village' && detail?.fought ? detail.fought : when}</dd></div>
      <div><dt>Type</dt><dd><CategoryIcon cat={card.cat} />{index.categories.find((c) => c.key === card.cat)?.name}</dd></div>
      <div><dt>350 cm kit</dt><dd><KitIcon kit={card.kit} />{index.kit[card.kit]}</dd></div>
      <div><dt>Evidence</dt><dd><span class="sure" aria-hidden="true">{[1, 2, 3].map((n) => <i key={n} class={n <= sure ? 'on' : ''} />)}</span>{card.conf}</dd></div>
      {card.rank ? <div><dt>Build first</dt><dd>Number {card.rank} of run {card.run}</dd></div> : null}
    </dl>
  );
}

function Tabs({ detail, card, shots }: { detail: Detail; card: Card; shots: ReturnType<typeof useShots>['shots'] }) {
  const [tab, setTab] = useState<Tab>(readTab);
  const top = useRef<HTMLDivElement>(null);
  const buttons = useRef<Partial<Record<Tab, HTMLButtonElement | null>>>({});
  useEffect(() => {
    if (!location.hash && readTab() !== 'look') top.current?.scrollIntoView();
    const back = () => setTab(readTab());
    addEventListener('popstate', back);
    return () => removeEventListener('popstate', back);
  }, []);
  const show = (t: Tab, focus = false) => {
    setTab(t);
    go(href.entry(card.id) + (t === 'look' ? '' : `?tab=${t}`), { replace: true, quiet: true });
    if (focus) buttons.current[t]?.focus();
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  };
  const keys = (e: KeyboardEvent) => {
    const by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    const i = TABS.findIndex(([key]) => key === tab);
    show(TABS[(i + by + TABS.length) % TABS.length][0], true);
  };
  const sections = detail.sections.filter((s) => s.tab === tab);
  return (
    <div class="tabs" ref={top}>
      <div class="tab-bar">
        <div role="tablist" aria-label="Parts of the sheet" onKeyDown={keys}>
          {TABS.map(([key, name]) => (
            <button
              key={key} ref={(el) => { buttons.current[key] = el; }} type="button" role="tab" id={`tab-${key}`} aria-controls="tab-panel"
              aria-selected={tab === key} tabindex={tab === key ? 0 : -1} onClick={() => show(key)}
            >{name}{key === 'places' && <small>{detail.examples.length}</small>}</button>
          ))}
        </div>
        <Length />
      </div>
      <div role="tabpanel" id="tab-panel" aria-labelledby={`tab-${tab}`} class="tab-panel">
        <Length />
        {tab === 'places' ? <Places detail={detail} shots={shots} /> : (
          <div class="panels">
            {tab === 'look' && <Palette palette={detail.palette} />}
            {tab === 'build' && <KitFit kit={card.kit} detail={detail} />}
            {sections.map((s) => <Points key={s.key} section={s} />)}
            {tab === 'look' && detail.furniture && <Furniture furniture={detail.furniture} />}
            {tab === 'research' && <Evidence detail={detail} />}
          </div>
        )}
      </div>
    </div>
  );
}

/** Short points or the full research text. It sits in the tab bar, and above the text on a phone. */
function Length() {
  const everything = fullText.use();
  return (
    <div class="length" role="group" aria-label="How much text">
      <button type="button" aria-pressed={!everything} onClick={() => fullText.set(false)}>Short</button>
      <button type="button" aria-pressed={everything} onClick={() => fullText.set(true)}>Full, with sources</button>
    </div>
  );
}

function Evidence({ detail }: { detail: Detail }) {
  const checks = detail.examples.filter((e) => e.c);
  const prompts = aiPrompts.use(); // the research files hold them too
  return (
    <>
      <Panel title={`Evidence: ${detail.confidence.level.toLowerCase()} confidence`}>
        <Html html={detail.confidence.h} as="p" />
        {detail.remarks.map((r) => <Html key={r} html={r} as="p" class="small-note" />)}
        {prompts && <p><a class="button plain small" href={detail.file}><Icon name="text" size={18} />Research file on GitHub</a></p>}
      </Panel>
      {detail.sources.length > 0 && (
        <Panel title="Sources" wide>
          <ol class="sources">{detail.sources.map((s) => <li key={s.u}><a href={s.u}>{s.l}</a>{s.n && <Html html={s.n} as="span" />}</li>)}</ol>
        </Panel>
      )}
      {checks.length > 0 && (
        <section class="panel wide">
          <details class="fold"><summary>What the photo check found on Commons</summary><ul class="checks">{checks.map((e) => <li key={e.n}><strong>{e.n}</strong><Html html={e.c!} as="span" /></li>)}</ul></details>
        </section>
      )}
    </>
  );
}

/** Four neighbours: from the same place first, then of the same type. */
function More({ index, at }: { index: Index; at: number }) {
  const card = index.entries[at];
  const near = (e: Card) => (e.home === card.home ? 4 : 0) + (e.iso.some((c) => card.iso.includes(c)) ? 2 : 0) + (e.cat === card.cat ? 1 : 0);
  const list = index.entries.map((e, i) => ({ e, s: near(e), d: Math.abs(i - at) })).filter(({ e, s }) => e !== card && s > 1).sort((a, b) => b.s - a.s || a.d - b.d).slice(0, 4);
  if (!list.length) return null;
  const region = index.regions.find((r) => r.key === card.home);
  return (
    <section class="more-row">
      <h2>{list[0].e.home === card.home && region ? `More from ${region.name}` : 'Close by'}</h2>
      <div class="cards">{list.map(({ e }) => <EntryCard key={e.id} card={e} index={index} />)}</div>
    </section>
  );
}
