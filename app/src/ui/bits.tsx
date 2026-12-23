import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { drawingUrl, type Card, type Index, type Photo } from '../data';
import { photoTitle, photoUrl } from '../commons';
import { href } from '../router';
import { board, togglePin, toast } from '../store';
import { CategoryIcon, KitIcon, StarIcon } from './icons';
import { memo } from './memo';

/** A Commons photo that never shows a broken frame: it retries once, then gives way to the drawing. */
export function CommonsPhoto({ photo, alt, width, sizes, eager, onShow, onFail }: { photo: Photo; alt: string; width: number; sizes?: string; eager?: boolean; onShow?: () => void; onFail?: () => void }) {
  const [tries, setTries] = useState(0);
  const [shown, setShown] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  if (tries > 1) return null;
  const src = photoUrl(photo, width);
  const larger = photoUrl(photo, width * 1.6);
  return (
    <img
      key={tries}
      class={shown ? 'photo shown' : 'photo'}
      src={src}
      srcset={larger !== src && !photo.t ? `${src} 1x, ${larger} 2x` : undefined}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerpolicy="no-referrer-when-downgrade"
      onLoad={() => { setShown(true); onShow?.(); }}
      onError={() => {
        if (tries) { setTries(2); onFail?.(); return; }
        timer.current = window.setTimeout(() => setTries(1), 1800 + Math.random() * 1500);
      }}
    />
  );
}

export const Drawing = ({ id, eager }: { id: string; eager?: boolean }) => (
  <img class="drawing" src={drawingUrl(id)} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
);

/** The picture of an entry: its photo with the inked building tucked in a corner, or the building alone. */
export function Picture({ card, eager }: { card: Card; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  const photo = failed ? undefined : card.ph;
  return (
    <div class={photo ? 'picture has-photo' : 'picture'}>
      {photo && <CommonsPhoto photo={photo} alt={photoTitle(photo)} width={330} eager={eager} onFail={() => setFailed(true)} />}
      {photo?.y && photo.y < 1946 ? <span class="year" title={`Dated ${photo.y} on Commons`}>{photo.y}</span> : null}
      <Drawing id={card.id} eager={eager} />
    </div>
  );
}

export function PinButton({ id, name, label }: { id: string; name: string; label?: boolean }) {
  const pinned = board.use().includes(id);
  return (
    <button
      type="button"
      class={pinned ? 'pin-button on' : 'pin-button'}
      aria-pressed={pinned}
      aria-label={label ? undefined : `${pinned ? 'Remove' : 'Add'} ${name} ${pinned ? 'from' : 'to'} the moodboard`}
      onClick={(e) => {
        e.preventDefault(); e.stopPropagation();
        toast(togglePin(id) ? `${name} is on your moodboard` : `${name} is off your moodboard`);
      }}
    >
      <StarIcon on={pinned} />
      {label && <span>{pinned ? 'On the moodboard' : 'Add to moodboard'}</span>}
    </button>
  );
}

export const Swatches = ({ colours }: { colours: string[] }) => (
  <span class="swatches" aria-hidden="true">{colours.map((c) => <i key={c} style={{ background: c }} />)}</span>
);

export const Medal = ({ rank }: { rank: number }) => <span class="medal" title={`Build first, number ${rank} of its run`}>{rank}</span>;

const coming = new Map<Element, () => void>();
const watcher = new IntersectionObserver((seen) => {
  for (const { target, isIntersecting } of seen) if (isIntersecting) coming.get(target)?.();
}, { rootMargin: '900px', scrollMargin: '900px' });

/** False until the element comes within a screen of being seen, then true for good. */
function useNear(now: boolean) {
  const [near, set] = useState(now);
  const ref = useRef<HTMLElement>(null);
  if (now && !near) set(true);
  useEffect(() => {
    const el = ref.current;
    if (near || !el) return;
    coming.set(el, () => set(true));
    watcher.observe(el);
    return () => { coming.delete(el); watcher.unobserve(el); };
  }, [near]);
  return { ref, near };
}

/**
 * A style's card. The catalog holds hundreds, so only those that change are drawn again, and one far down the page is
 * its words alone, at full size, until it comes near: pictures, icons and buttons are what takes a browser long.
 * `first` is for the cards on the first screen, and `eager` for those whose pictures should not wait either.
 */
export const EntryCard = memo(function EntryCard({ card, index, first = false, eager, note }: { card: Card; index: Index; first?: boolean; eager?: boolean; note?: ComponentChildren }) {
  const { ref, near } = useNear(first);
  const place = card.iso.map((c) => index.countries[c]).join(', ');
  return (
    <article class={card.rank ? 'card ranked' : 'card'} ref={ref}>
      <a class="card-link" href={href.entry(card.id)}>
        {near ? <Picture card={card} eager={eager} /> : <div class="picture" />}
        <div class="card-text">
          <h3>{card.n}</h3>
          <p class="card-place">{place}</p>
          <p class="card-glance">{card.glance}</p>
          <div class="card-foot">
            {near && <>
              <span class="tip" data-tip={index.categories.find((c) => c.key === card.cat)?.name}><CategoryIcon cat={card.cat} /></span>
              <span class="tip" data-tip={index.kit[card.kit]}><KitIcon kit={card.kit} /></span>
              <Swatches colours={card.sw} />
            </>}
          </div>
          {note}
        </div>
        {near && card.rank ? <Medal rank={card.rank} /> : null}
      </a>
      {near && <PinButton id={card.id} name={card.n} />}
    </article>
  );
});

export function Failed({ what, retry }: { what: string; retry: () => void }) {
  return (
    <div class="notice" role="alert">
      <p><strong>{what} did not load.</strong> Check the connection, then try again.</p>
      <button type="button" class="button" onClick={retry}>Try again</button>
    </div>
  );
}

export const Waiting = ({ what }: { what: string }) => <div class="waiting" role="status"><span class="hatch" />Loading {what}</div>;

export function useTitle(title: string) {
  useEffect(() => { document.title = title ? `${title} · Structbase` : 'Structbase: an atlas of European buildings'; }, [title]);
}

export function useMedia(query: string): boolean {
  const [on, set] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const m = matchMedia(query);
    const f = () => set(m.matches);
    m.addEventListener('change', f);
    f();
    return () => m.removeEventListener('change', f);
  }, [query]);
  return on;
}
