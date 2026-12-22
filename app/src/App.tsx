import type { ComponentType } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Atlas } from './atlas/Atlas';
import { near } from './atlas/near';
import { BASE, load, useLoaded, type Index } from './data';
import { go, href, parse, useRoute } from './router';
import { board, useToast } from './store';
import { Failed, Waiting } from './ui/bits';
import { Icon } from './ui/icons';
import { LOGO, NAV } from './ui/paths';
import { isTyping, SecretOptions } from './ui/Secret';

type Page<P = object> = ComponentType<{ index: Index } & P>;

/** Pages other than the atlas load when first opened. */
function lazy<P extends object>(load: () => Promise<Page<P>>): Page<P> & { fetch: () => Promise<void> } {
  let ready: Page<P> | null = null;
  const fetch = () => load().then((c) => { ready = c; });
  return Object.assign(function Lazy(props: { index: Index } & P) {
    const [, redraw] = useState(0);
    const [failed, setFailed] = useState(false);
    const start = () => { setFailed(false); fetch().then(() => redraw((n) => n + 1), () => setFailed(true)); };
    useEffect(() => { if (!ready) start(); }, []);
    if (failed) return <main class="page"><Failed what="This page" retry={start} /></main>;
    if (!ready) return <main class="page"><Waiting what="the page" /></main>;
    const Ready = ready;
    return <Ready {...props} />;
  }, { fetch });
}

const Catalog = lazy(() => import('./catalog/Catalog').then((m) => m.Catalog));
export const Entry = lazy<{ id: string }>(() => import('./entry/Entry').then((m) => m.Entry));
const Board = lazy(() => import('./board/Board').then((m) => m.Board));
const About = lazy(() => import('./about/About').then((m) => m.About));

/** Everything the first view needs, fetched side by side while the pre-rendered page is on screen. */
export async function prepare(): Promise<void> {
  const route = parse(location.pathname);
  const page = { catalog: Catalog, entry: Entry, board: Board, about: About }[route.view as string];
  await Promise.allSettled([load('index.json'), page?.fetch(), route.view === 'atlas' && load('map.json'), route.view === 'entry' && load(`entry/${route.id}.json`)]);
}

/** Escape leads back to the map from every page. An open dialog closes first, and a text field is left first. */
function escape(e: KeyboardEvent) {
  if (e.key !== 'Escape' || e.repeat || e.isComposing || e.defaultPrevented || document.querySelector('dialog[open]')) return;
  if (isTyping(e)) { (e.target as HTMLElement).blur(); return; }
  const route = parse(location.pathname);
  if (route.view === 'atlas' && !route.region) return;
  near.leave(route.view === 'entry' ? route.id : route.view === 'atlas' ? route.region! : null);
  go(href.atlas());
}

export function App() {
  const route = useRoute();
  useEffect(() => { addEventListener('keydown', escape); return () => removeEventListener('keydown', escape); }, []);
  const { data: index, error, retry } = useLoaded<Index>('index.json');
  const toast = useToast();
  return (
    <div class={`app view-${route.view}`}>
      <a class="skip" href="#main">Skip to the content</a>
      <Header view={route.view} />
      {error ? <main class="page"><Failed what="The library" retry={retry} /></main>
        : !index ? <main class="page"><Waiting what="the library" /></main>
        : route.view === 'atlas' ? <Atlas index={index} region={route.region} />
        : route.view === 'catalog' ? <Catalog index={index} />
        : route.view === 'entry' ? <Entry key={route.id} index={index} id={route.id} />
        : route.view === 'board' ? <Board index={index} />
        : route.view === 'about' ? <About index={index} />
        : <Missing />}
      <SecretOptions />
      <Toast text={toast} />
    </div>
  );
}

/** A popover, so that it also shows above an open dialog. The words are read out from a plain live region. */
function Toast({ text }: { text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [last, setLast] = useState(''); // keeps the words while the box fades
  useEffect(() => {
    if (!text) return;
    setLast(text);
    const el = box.current!;
    if (el.matches(':popover-open')) el.hidePopover();
    el.showPopover();
  }, [text]);
  return (
    <>
      <div class="visually-hidden" role="status">{text}</div>
      <div ref={box} popover="manual" class={text ? 'toast on' : 'toast'} aria-hidden="true">{text || last}</div>
    </>
  );
}

function Header({ view }: { view: string }) {
  const count = board.use().length;
  return (
    <header class="top">
      <a class="wordmark" href={href.atlas()} aria-label="Structbase, to the atlas"><Mark />Structbase</a>
      <nav aria-label="Main">
        {NAV.map((l) => (
          <a key={l.view} href={BASE + l.to} aria-current={view === l.view ? 'page' : undefined}>
            <Icon name={l.icon} /><span>{l.name}</span>{l.view === 'board' && count > 0 && <b class="count" aria-label={`${count} pinned`}>{count}</b>}
          </a>
        ))}
      </nav>
    </header>
  );
}

const Mark = () => <svg class="logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" dangerouslySetInnerHTML={{ __html: LOGO }} />;

function Missing() {
  useEffect(() => { document.title = 'Not on the map · Structbase'; }, []);
  return (
    <main class="page" id="main">
      <div class="notice"><h1>Not on the map</h1><p>There is no page at this address. The code may be mistyped, or the style may have moved in a later run.</p><p><a class="button" href={href.atlas()}>Open the atlas</a> <a class="button plain" href={href.catalog()}>Search the catalog</a></p></div>
    </main>
  );
}
