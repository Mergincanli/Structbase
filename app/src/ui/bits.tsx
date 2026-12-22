import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { drawingUrl, type Card, type Index, type Photo } from '../data';
import { photoTitle, photoUrl } from '../commons';
import { href } from '../router';
import { board, togglePin, toast } from '../store';
import { CategoryIcon, Icon, KitIcon, StarIcon } from './icons';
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

/** A style's card. The catalog holds hundreds: only those that change are drawn again. */
export const EntryCard = memo(function EntryCard({ card, index, eager, note }: { card: Card; index: Index; eager?: boolean; note?: ComponentChildren }) {
  const place = card.iso.map((c) => index.countries[c]).join(', ');
  return (
    <article class="card">
      <a class="card-link" href={href.entry(card.id)}>
        <Picture card={card} eager={eager} />
        <div class="card-text">
          <h3>{card.n}</h3>
          <p class="card-place">{place}</p>
          <p class="card-glance">{card.glance}</p>
          <div class="card-foot">
            <span class="tip" data-tip={index.categories.find((c) => c.key === card.cat)?.name}><CategoryIcon cat={card.cat} /></span>
            <span class="tip" data-tip={index.kit[card.kit]}><KitIcon kit={card.kit} /></span>
            <Swatches colours={card.sw} />
          </div>
          {note}
        </div>
        {card.rank ? <Medal rank={card.rank} /> : null}
      </a>
      <PinButton id={card.id} name={card.n} />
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

export { Icon };
