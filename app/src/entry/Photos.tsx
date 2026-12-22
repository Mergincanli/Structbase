import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Detail, Example, Photo } from '../data';
import { photoPage, photoTitle, photoUrl, usePhotos } from '../commons';
import { score } from '../photo-choice.ts';
import { CommonsPhoto } from '../ui/bits';
import { Icon } from '../ui/icons';

export interface Shot { photo: Photo; example: number }
const MOST = 24; // a strip longer than this is no longer a glance
const REFUSED = 8; // this many failures before the first photo shows means Wikimedia is refusing or out of reach

/** Photos of an entry, dealt round its buildings so the first few show different places, the best of each round first. */
export function useShots(detail: Detail | undefined): { shots: Shot[]; searching: boolean } {
  const pages = detail?.examples.flatMap((e) => e.p) ?? [];
  const { photos, searching } = usePhotos(pages);
  const shots = useMemo(() => {
    const piles = (detail?.examples ?? []).map((e, example) => photos.filter(({ page }) => e.p.includes(page)).map(({ photo }): Shot => ({ photo, example })));
    const dealt: Shot[] = [];
    for (let i = 0; piles.some((p) => i < p.length); i++) {
      dealt.push(...piles.flatMap((p) => p[i] ?? []).sort((a, b) => score(b.photo) - score(a.photo)));
    }
    return dealt;
  }, [detail, photos]);
  return { shots, searching: searching && !!detail };
}

export function PhotoStrip({ shots, searching, examples }: { shots: Shot[]; searching: boolean; examples: Example[] }) {
  const strip = useRef<HTMLDivElement>(null);
  const [broken, setBroken] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState<{ shots: Shot[]; at: number } | null>(null); // keeps its own list, as more photos may still arrive
  const [edge, setEdge] = useState({ start: true, end: false });
  const measure = () => {
    const el = strip.current;
    if (!el) return;
    const start = el.scrollLeft < 8, end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
    setEdge((now) => (now.start === start && now.end === end ? now : { start, end })); // not a redraw for every step of a scroll
  };
  // a failed photo makes room for the next one, but only so often: a busy Wikimedia is not asked for hundreds
  const refused = !loaded && broken.length >= REFUSED;
  const good = refused ? [] : shots.slice(0, 2 * MOST).filter((s) => !broken.includes(s.photo.f)).slice(0, MOST);
  useEffect(measure, [good.length]);
  const slide = (by: number) => strip.current?.scrollBy({ left: by * strip.current.clientWidth * 0.8, behavior: 'smooth' });

  if (!good.length) {
    if (searching && !refused) return <div class="strip waiting-strip" role="status"><span class="hatch" />Asking Wikimedia Commons for photos</div>;
    const links = examples.flatMap((e) => (e.p.length ? [{ u: e.p[0].u, n: e.n, w: 'Wikimedia Commons' }] : [{ u: e.g, n: e.n, w: 'Google Images' }]));
    return (
      <div class="no-photos">
        <p><strong>{shots.length ? 'The photos did not load.' : 'No Commons photos were found for these buildings.'}</strong> See them at the source:</p>
        <ul>{links.map((l) => <li key={l.n}><a href={l.u} title={l.w}>{l.n}</a></li>)}</ul>
        {shots.length > 0 && <button type="button" class="button plain small" onClick={() => { setBroken([]); setLoaded(false); }}>Try the photos again</button>}
      </div>
    );
  }
  return (
    <section class="photos" aria-label="Photos">
      <div class="strip" ref={strip} tabindex={0} onScroll={measure}>
        {good.map((s, i) => (
          <figure key={s.photo.f} style={{ aspectRatio: String(Math.max(0.66, Math.min(1.9, s.photo.w / s.photo.x || 1.4))) }}>
            <button type="button" onClick={() => setOpen({ shots: good, at: i })} aria-label={`Open photo: ${photoTitle(s.photo)}`}>
              <CommonsPhoto photo={s.photo} alt={photoTitle(s.photo)} width={500} eager={i < 4} onShow={() => setLoaded(true)} onFail={() => setBroken((b) => [...b, s.photo.f])} />
              {s.photo.y && s.photo.y < 1946 ? <span class="year">{s.photo.y}</span> : null}
            </button>
            <figcaption>{examples[s.example].n}</figcaption>
          </figure>
        ))}
        {shots.length > MOST && <p class="strip-end"><b>More on Commons</b>{examples.filter((e) => e.p.length).map((e) => <a key={e.n} href={e.p[0].u}>{e.n}</a>)}</p>}
      </div>
      {!edge.start && <button type="button" class="round strip-left" aria-label="Earlier photos" onClick={() => slide(-1)}><Icon name="left" /></button>}
      {!edge.end && <button type="button" class="round strip-right" aria-label="More photos" onClick={() => slide(1)}><Icon name="right" /></button>}
      <details class="caveat"><summary>{good.length === 1 ? '1 photo' : `${good.length} photos`} from Wikimedia Commons</summary><p>Pictures without a building in them, and pictures taken indoors, were filtered out, though a stray one may be left. Nobody checked that a photo shows this very building, and some show a rebuilt or modern state.</p></details>
      {open && <Lightbox {...open} examples={examples} move={(at) => setOpen(at === null ? null : { ...open, at })} />}
    </section>
  );
}

function Lightbox({ shots, at, examples, move }: { shots: Shot[]; at: number; examples: Example[]; move: (i: number | null) => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const from = useRef<number | null>(null);
  const [failed, setFailed] = useState<Record<string, number>>({}); // by photo: 1, show the strip's size instead; 2, give up
  const { photo, example } = shots[at];
  const step = (by: number) => move((at + by + shots.length) % shots.length);
  useEffect(() => { box.current?.showModal(); }, []);
  useEffect(() => { // have the neighbours ready
    for (const by of [1, -1]) new Image().src = photoUrl(shots[(at + by + shots.length) % shots.length].photo, 1280);
  }, [at]);
  return (
    <dialog
      ref={box} class="lightbox" autofocus aria-label="Photo" onClose={() => move(null)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
      onPointerDown={(e) => { from.current = e.clientX; }}
      onPointerUp={(e) => {
        const by = from.current === null ? 0 : e.clientX - from.current;
        from.current = null;
        if (e.pointerType !== 'mouse' && Math.abs(by) > 60) step(by < 0 ? 1 : -1);
      }}
    >
      <div class="lightbox-stage" onClick={(e) => { if (e.target === e.currentTarget) box.current?.close(); }}>
        {failed[photo.f] > 1
          ? <p class="lightbox-failed">This photo did not load. <a href={photoPage(photo)}>Open it on Commons</a></p>
          : <img key={photo.f} src={photoUrl(photo, failed[photo.f] ? 500 : 1280)} style={{ backgroundImage: `url("${photoUrl(photo, 500)}")`, '--ratio': photo.w / photo.x, aspectRatio: `${photo.w} / ${photo.x}` }} alt={photoTitle(photo)} onError={() => setFailed((f) => ({ ...f, [photo.f]: (f[photo.f] ?? 0) + 1 }))} draggable={false} />}
      </div>
      <div class="lightbox-foot">
        <div>
          <p class="lightbox-name">{examples[example].n}</p>
          <p class="lightbox-by">{photoTitle(photo)}{photo.y ? `, ${photo.y}` : ''}. {photo.a ? `Photo: ${photo.a}` : 'Author on Commons'}{photo.l ? `, ${photo.l}` : ''}.</p>
        </div>
        <a class="button plain small" href={photoPage(photo)}><Icon name="out" />Commons</a>
      </div>
      <button type="button" class="round lightbox-close" aria-label="Close" onClick={() => box.current?.close()}><Icon name="close" /></button>
      {shots.length > 1 && <>
        <button type="button" class="round lightbox-left" aria-label="Previous photo" onClick={() => step(-1)}><Icon name="left" /></button>
        <button type="button" class="round lightbox-right" aria-label="Next photo" onClick={() => step(1)}><Icon name="right" /></button>
        <span class="lightbox-count">{at + 1} / {shots.length}</span>
      </>}
    </dialog>
  );
}
