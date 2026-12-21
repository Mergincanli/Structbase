import { useEffect, useState } from 'preact/hooks';
import { BASE } from './data';

export type Route =
  | { view: 'atlas'; region?: string }
  | { view: 'catalog' }
  | { view: 'entry'; id: string }
  | { view: 'board' }
  | { view: 'about' }
  | { view: 'missing' };

/** Reads an address under the site's base path. Trailing slashes and capitals are forgiven. */
export function parse(pathname: string): Route {
  const inside = pathname.toLowerCase().startsWith(BASE.toLowerCase()) ? pathname.slice(BASE.length) : pathname.replace(/^\//, '');
  let path = inside;
  try { path = decodeURIComponent(inside); } catch { /* a broken escape is simply not one of our addresses */ }
  const [first = '', second = '', ...rest] = path.toLowerCase().replace(/(?:index\.html|\/)$/, '').split('/');
  if (rest.length) return { view: 'missing' };
  if (!first) return { view: 'atlas' };
  if (first === 'region' && second) return { view: 'atlas', region: second };
  if (first === 'entry' && second) return { view: 'entry', id: second };
  if (second) return { view: 'missing' };
  if (first === 'catalog') return { view: 'catalog' };
  if (first === 'moodboard') return { view: 'board' };
  if (first === 'about') return { view: 'about' };
  return { view: 'missing' };
}

export const href = {
  atlas: () => BASE,
  region: (key: string) => `${BASE}region/${key}/`,
  entry: (id: string) => `${BASE}entry/${id}/`,
  catalog: (query = '') => `${BASE}catalog/${query}`,
  board: () => `${BASE}moodboard/`,
  about: () => `${BASE}about/`,
};

const listeners = new Set<() => void>();
const changed = () => listeners.forEach((f) => f());
if (typeof window !== 'undefined') window.addEventListener('popstate', changed);

export function go(url: string, { replace = false, quiet = false } = {}) {
  const from = location.pathname;
  if (url === location.pathname + location.search + location.hash) return;
  history[replace ? 'replaceState' : 'pushState'](null, '', url);
  if (quiet) return;
  changed();
  if (location.pathname !== from && !/\/region\//.test(url) && url !== BASE) scrollTo(0, 0);
}

export function useRoute(): Route {
  const [path, set] = useState(location.pathname);
  useEffect(() => {
    const update = () => set(location.pathname);
    listeners.add(update);
    return () => { listeners.delete(update); };
  }, []);
  return parse(path);
}

/** Lets plain <a> tags drive the app: inside links are routed, outside ones open a new tab. */
export function interceptLinks() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.('a');
    if (!a) return;
    const entry = a.dataset.entry; // a style code inside the research text
    if (entry) { e.preventDefault(); go(href.entry(entry)); return; }
    if (!a.href || a.hasAttribute('download')) return;
    const url = new URL(a.href);
    if (url.origin === location.origin && url.pathname.startsWith(BASE) && a.target !== '_blank') {
      if (url.hash && url.pathname === location.pathname) return;
      e.preventDefault();
      go(url.pathname + url.search + url.hash);
    } else if (/^https?:$/.test(url.protocol)) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });
}
