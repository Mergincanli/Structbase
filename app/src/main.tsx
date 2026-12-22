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
const rendered = prepare().then(() => {
  root.textContent = ''; // the pre-rendered page has done its work
  render(<App />, root);
});
const page = document.documentElement.classList;
if (page.contains('opening')) import('./opening/play').then((o) => o.play(rendered)).catch(() => page.remove('opening', 'held'));
