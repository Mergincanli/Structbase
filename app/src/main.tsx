import { render } from 'preact';
import './styles/base.css';
import './styles/cards.css';
import './styles/atlas.css';
import './styles/opening.css';
import { App, Entry, prepare } from './App';
import { load } from './data';
import { interceptLinks, parse } from './router';

// After a new release the old page's files are gone: fetch the new page, once.
addEventListener('vite:preloadError', (e) => {
  if (document.documentElement.classList.contains('opening')) return; // the opening's own file: the page is fine without it
  const key = 'structbase:reloaded';
  if (sessionStorage.getItem(key) === location.pathname) return;
  sessionStorage.setItem(key, location.pathname);
  e.preventDefault();
  location.reload();
});

declare global { interface Window { /** Settles once the still that covers the front page is there (scripts/prerender.mjs). */ still?: Promise<void> } }
const wait = (ms: number) => new Promise((done) => { setTimeout(done, ms); });

interceptLinks();
// A sheet starts loading while the pointer rests on its link, so it opens at once.
let rest = 0;
document.addEventListener('pointerover', (e) => {
  clearTimeout(rest);
  const a = (e.target as Element).closest?.('a');
  const route = a && a.origin === location.origin ? parse(a.pathname) : null;
  if (route?.view === 'entry') rest = window.setTimeout(() => void Promise.allSettled([load(`entry/${route.id}.json`), Entry.fetch()]), 70);
});
const root = document.getElementById('app')!;
const page = document.documentElement.classList;
const rendered = prepare().then(async () => {
  // drawing the map keeps a slow computer busy for a moment, so the closed roll that covers it goes first
  if (page.contains('opening') && window.still) { await Promise.race([window.still, wait(800)]); await wait(40); }
  root.textContent = ''; // the pre-rendered page has done its work
  render(<App />, root);
});
if (page.contains('opening')) import('./opening/play').then((o) => o.play(rendered)).catch(() => page.remove('opening', 'held', 'roll'));
