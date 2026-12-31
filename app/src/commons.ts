// Wikimedia Commons photos. The build ships a photo index, so a page normally needs no API call: the
// thumbnails are plain image addresses. Pages missing from the index are looked up live, one at a time.
import { useEffect, useMemo, useState } from 'preact/hooks';
import type { CommonsPage, Photo } from './data';
import { choose } from './photo-choice.ts';

/** Wikimedia only serves these widths freely; other sizes are rate-limited. */
const WIDTHS = [330, 500, 960, 1280, 1920];

/** Previews and originals live on hosts of their own; the wrong host answers with the Commons front page. */
const PREVIEWS = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
const ORIGINALS = 'https://upload.wikimedia.org/wikipedia/commons/';

export function photoUrl(p: Photo, wanted: number): string {
  const width = WIDTHS.find((w) => w >= wanted) ?? 1920;
  if (p.t) {
    const at = (w: number) => p.t!.replace(/\/(lossy-page1-|page1-)?\d+px-/, (_, page = '') => `/${page}${w}px-`);
    if (p.w > width || !p.t.includes('/thumb/')) return at(width);
    // no wider than the size wanted: the original, or for a TIFF, which browsers cannot show, the widest preview
    return /\.tiff?\//i.test(p.t) ? at(WIDTHS.findLast((w) => w < p.w) ?? WIDTHS[0]) : ORIGINALS + p.t.split('/thumb/')[1].replace(/\/[^/]*$/, '');
  }
  const name = encodeURIComponent(p.f.replace(/ /g, '_'));
  // Commons does not enlarge: ask for the original when it is no wider than the size wanted
  return p.w <= width ? `${ORIGINALS}${p.h[0]}/${p.h}/${name}` : `${PREVIEWS}${p.h[0]}/${p.h}/${name}/${width}px-${name}`;
}

export const photoPage = (p: Photo) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.f.replace(/ /g, '_'))}`;
export const photoTitle = (p: Photo) => p.f.replace(/\.\w{3,4}$/, '').replace(/_/g, ' ');

// ---------------------------------------------------------------- live lookup

const API = 'https://commons.wikimedia.org/w/api.php';
const KEEP = 14; // pictures per category, as in the index
const KEEP_DAYS = 14;
const waiting: (() => Promise<void>)[] = [];
let busy = false;
let pauseUntil = 0;
let failures = 0; // in a row, whatever was asked for
let downUntil = 0; // after three of them nobody waits for the API; it is asked again a minute later

async function drain() {
  if (busy) return;
  busy = true;
  while (waiting.length) {
    const wait = pauseUntil - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    await waiting.shift()!();
  }
  busy = false;
}

function remembered(title: string): Photo[] | null {
  try {
    const hit = JSON.parse(localStorage.getItem(`structbase:photos:${title}`) ?? 'null');
    return hit && Date.now() - hit.at < KEEP_DAYS * 864e5 && Array.isArray(hit.list) ? hit.list : null;
  } catch { return null; }
}

interface ApiPage { title: string; imageinfo?: { width: number; height: number; mime: string; thumburl?: string; extmetadata?: Record<string, { value: string }> }[] }
const plain = (s = '') => s.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();

/** The pictures of a page, or null when Commons did not answer, which says nothing about whether there are any. */
function lookUp(title: string): Promise<Photo[] | null> {
  return new Promise((resolve) => {
    const giveUp = () => { asked.delete(title); resolve(null); };
    const run = async () => {
      if (Date.now() < downUntil) { giveUp(); return; }
      const which: Record<string, string> = title.startsWith('Category:')
        ? { generator: 'categorymembers', gcmtitle: title, gcmtype: 'file', gcmlimit: '50' }
        : { titles: title };
      const query = new URLSearchParams({
        action: 'query', format: 'json', formatversion: '2', origin: '*', maxlag: '5', ...which,
        prop: 'imageinfo', iiprop: 'size|mime|url|extmetadata', iiurlwidth: '330', iiextmetadatafilter: 'DateTimeOriginal|LicenseShortName|Artist|Assessments',
      });
      try {
        const r = await fetch(`${API}?${query}`);
        const j = r.ok ? await r.json() : null;
        if (!j || j.error) throw Number(r.headers.get('retry-after')) || 0;
        const found = ((j.query?.pages ?? []) as ApiPage[]).flatMap((page): (Photo & { q?: number })[] => {
          const i = page.imageinfo?.[0];
          if (!i || !/^image\/(jpeg|png|tiff|webp)$/.test(i.mime) || !i.thumburl) return [];
          const year = /(?<!\d)(1[5-9]\d\d|20[0-2]\d)(?!\d)/.exec(plain(i.extmetadata?.DateTimeOriginal?.value))?.[1];
          return [{ f: page.title.replace(/^File:/, ''), h: '', w: i.width, x: i.height, t: i.thumburl.replace(/\?.*$/, ''), ...(year ? { y: Number(year) } : {}), a: plain(i.extmetadata?.Artist?.value).slice(0, 70), l: plain(i.extmetadata?.LicenseShortName?.value), ...(/featured|quality|valued/.test(i.extmetadata?.Assessments?.value ?? '') ? { q: 1 } : {}) }];
        });
        const list = choose(found, title, KEEP);
        failures = 0;
        try { localStorage.setItem(`structbase:photos:${title}`, JSON.stringify({ at: Date.now(), list })); } catch { /* storage is full or off */ }
        resolve(list);
      } catch (after) {
        if (++failures > 2) { failures = 0; downUntil = Date.now() + 60_000; giveUp(); return; }
        pauseUntil = Date.now() + (typeof after === 'number' && after > 0 ? Math.min(after, 30) * 1000 : 1500 * failures);
        waiting.push(run);
      }
    };
    waiting.push(run);
    void drain();
  });
}

const asked = new Map<string, Promise<Photo[] | null>>();

/**
 * Photos for a set of Commons pages: those in the index at once, the rest as the API answers.
 * `silent` says that some pages got no answer; `again` asks for those once more.
 */
export function usePhotos(pages: CommonsPage[]): { photos: { page: CommonsPage; photo: Photo }[]; searching: boolean; silent: boolean; again: () => void } {
  const key = pages.map((p) => p.u).join('|');
  const [live, set] = useState<Record<string, Photo[] | null>>({});
  const [round, setRound] = useState(0);
  const missing = pages.filter((p) => p.t && !p.f);
  useEffect(() => {
    let on = true;
    for (const { t } of missing) {
      const title = t!;
      const known = remembered(title);
      if (!asked.has(title)) asked.set(title, known ? Promise.resolve(known) : lookUp(title));
      asked.get(title)!.then((list) => on && set((now) => ({ ...now, [title]: list })));
    }
    return () => { on = false; };
  }, [key, round]);
  const photos = useMemo(() => {
    const seen = new Set<string>();
    return pages.flatMap((page) => (page.f ?? live[page.t ?? ''] ?? []).map((photo) => ({ page, photo })))
      .filter(({ photo }) => !seen.has(photo.f) && seen.add(photo.f));
  }, [key, live]);
  const again = () => {
    downUntil = 0; // somebody asks, so do not wait out the minute
    set((now) => Object.fromEntries(Object.entries(now).filter(([, list]) => list)));
    setRound((n) => n + 1);
  };
  return { photos, searching: missing.some((p) => live[p.t!] === undefined), silent: missing.some((p) => live[p.t!] === null), again };
}
