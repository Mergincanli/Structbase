import type { ComponentType } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Atlas } from './atlas/Atlas';
import { loadIndex, useLoaded, type Index } from './data';
import { href, useRoute } from './router';
import { board, useToast } from './store';
import { Failed, Waiting } from './ui/bits';
import { Icon, type IconName } from './ui/icons';

type Page<P = object> = ComponentType<{ index: Index } & P>;

/** Pages other than the atlas load when first opened. */
function lazy<P extends object>(load: () => Promise<Page<P>>): Page<P> {
  let ready: Page<P> | null = null;
  return function Lazy(props) {
    const [, redraw] = useState(0);
    const [failed, setFailed] = useState(false);
    const start = () => { setFailed(false); load().then((c) => { ready = c; redraw((n) => n + 1); }, () => setFailed(true)); };
    useEffect(() => { if (!ready) start(); }, []);
    if (failed) return <main class="page"><Failed what="This page" retry={start} /></main>;
    if (!ready) return <main class="page"><Waiting what="the page" /></main>;
    const Ready = ready;
    return <Ready {...props} />;
  };
}

const Catalog = lazy(() => import('./catalog/Catalog').then((m) => m.Catalog));
const Entry = lazy<{ id: string }>(() => import('./entry/Entry').then((m) => m.Entry));
const Board = lazy(() => import('./board/Board').then((m) => m.Board));
const About = lazy(() => import('./about/About').then((m) => m.About));

export function App() {
  const route = useRoute();
  const { data: index, error, retry } = useLoaded(loadIndex, 'index');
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
  const links: { view: string; to: string; icon: IconName; name: string }[] = [
    { view: 'atlas', to: href.atlas(), icon: 'atlas', name: 'Atlas' },
    { view: 'catalog', to: href.catalog(), icon: 'catalog', name: 'Catalog' },
    { view: 'board', to: href.board(), icon: 'board', name: 'Moodboard' },
    { view: 'about', to: href.about(), icon: 'about', name: 'About' },
  ];
  return (
    <header class="top">
      <a class="wordmark" href={href.atlas()} aria-label="Structbase, to the atlas"><Mark />Structbase</a>
      <nav aria-label="Main">
        {links.map((l) => (
          <a key={l.view} href={l.to} aria-current={view === l.view ? 'page' : undefined}>
            <Icon name={l.icon} /><span>{l.name}</span>{l.view === 'board' && count > 0 && <b class="count" aria-label={`${count} pinned`}>{count}</b>}
          </a>
        ))}
      </nav>
    </header>
  );
}

const Mark = () => (
  <svg class="logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
    <path d="M4 14 10 7l6 7v14H4Z" fill="#b9553c" /><path d="M16 11h12v17H16Z" fill="#dba94e" /><path d="M14.5 11 18 5h8l3.5 6Z" fill="#5f8f7d" />
    <path d="M4 14 10 7l6 7v14H4ZM16 11h12v17H16ZM14.5 11 18 5h8l3.5 6ZM8 28v-6h4v6M8 16.5h4M19.5 15.5h2v3h-2ZM24 15.5h2v3h-2ZM19.5 22h2v3h-2ZM24 22h2v3h-2ZM2 28h28" fill="none" stroke="#33221a" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
  </svg>
);

function Missing() {
  useEffect(() => { document.title = 'Not on the map · Structbase'; }, []);
  return (
    <main class="page" id="main">
      <div class="notice"><h1>Not on the map</h1><p>There is no page at this address. The code may be mistyped, or the style may have moved in a later run.</p><p><a class="button" href={href.atlas()}>Open the atlas</a> <a class="button plain" href={href.catalog()}>Search the catalog</a></p></div>
    </main>
  );
}
