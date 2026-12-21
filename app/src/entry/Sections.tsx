import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import type { Chunk, Detail, KitClass, Section, Swatch } from '../data';
import { fullText } from '../store';

export const Html = ({ html, as: Tag = 'div', ...rest }: { html: string; as?: 'div' | 'p' | 'span'; class?: string }) => <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;

const EMPTY = /^(?:not (?:documented|found)|undocumented|no source)/i;

/** One point: a bold lead and a short line. A line that was cut offers the rest in place. */
function Point({ c }: { c: Chunk }) {
  const everything = fullText.use();
  const [open, setOpen] = useState(false);
  const cut = c.b.endsWith('…') || !!c.s?.length;
  const full = everything || open;
  const quiet = EMPTY.test(c.l ?? '') || EMPTY.test(c.b);
  return (
    <li class={`${c.l ? 'point' : 'point plain'}${quiet ? ' quiet' : ''}`}>
      {c.l && <h3>{c.l}</h3>}
      <div>
        {full ? <Html html={c.h} as="p" /> : <p>{c.b}</p>}
        {full && c.s?.length ? <ul class="subpoints">{c.s.map((s) => <li key={s}><Html html={s} as="span" /></li>)}</ul> : null}
        {cut && !everything && <button type="button" class="more" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Less' : 'More'}</button>}
      </div>
    </li>
  );
}

export function Panel({ title, wide, children }: { title: string; wide?: boolean; children: ComponentChildren }) {
  return <section class={wide ? 'panel wide' : 'panel'}><h2>{title}</h2>{children}</section>;
}

export const Points = ({ section }: { section: Section }) => (
  <Panel title={section.title}><ul class="points">{section.list.map((c, i) => <Point key={i} c={c} />)}</ul></Panel>
);

const Chips = ({ list }: { list: Swatch[] }) => (
  <ul class="paints">{list.map((s) => <li key={s.c + s.n}><i style={{ background: s.c }} /><span>{s.n}</span></li>)}</ul>
);

export function Palette({ palette }: { palette: Detail['palette'] }) {
  const everything = fullText.use();
  const some = palette.list?.length || palette.seasons?.length;
  return (
    <Panel title="Colour palette" wide>
      {palette.list?.length ? <Chips list={palette.list} /> : null}
      {palette.seasons?.map((s) => <div class="season" key={s.season}><h3>{s.season}</h3><Chips list={s.list} /></div>)}
      {everything || !some ? <Html html={palette.h} as="p" class="palette-text" /> : <p class="small-note">Tones read from the research text. Treat them as a starting point, not as measured paint.</p>}
    </Panel>
  );
}

export function Furniture({ furniture }: { furniture: NonNullable<Detail['furniture']> }) {
  const everything = fullText.use();
  return (
    <Panel title="Street furniture">
      {everything ? <Html html={furniture.h} as="p" /> : <ul class="ticks">{furniture.b.map((b) => <li key={b}>{b}</li>)}</ul>}
    </Panel>
  );
}

const HEADLINE: Record<KitClass, string> = {
  fits: 'The 350 cm storey fits',
  tall: 'Taller than the 350 cm storey',
  low: 'Lower than the 350 cm storey',
  hero: 'Build it as a hero piece',
  keep: 'Keep 350 cm for now',
  open: 'No storey height was found',
};

/** The kit's 350 cm wall beside the real thing, by class: a sketch of the fit, not a survey. */
export function KitFit({ kit, detail }: { kit: KitClass; detail: Detail }) {
  const everything = fullText.use();
  const y = (cm: number) => 196 - cm * 0.36;
  const real = { fits: 350, tall: 450, low: 255, hero: 505, keep: 350, open: 350 }[kit];
  const unsure = kit === 'open' || kit === 'keep';
  return (
    <section class="panel wide kit-fit">
      <svg viewBox="0 0 380 214" role="img" aria-label={`Sketch: ${HEADLINE[kit]}`}>
        <defs><pattern id="gap" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#b04a34" stroke-width="2.4" /></pattern></defs>
        <rect class="kit-wall" x="58" y={y(350)} width="112" height={350 * 0.36} />
        <path class="kit-hole" d={`M94 ${y(90)}V${y(260)}h40V${y(90)}Z`} />
        <path class="kit-real" d={kit === 'hero' ? `M214 ${y(0)}V${y(320)}a56 ${185 * 0.36} 0 0 1 112 0V${y(0)}Z` : `M214 ${y(0)}V${y(real)}H326V${y(0)}Z`} stroke-dasharray={unsure ? '7 6' : undefined} />
        {kit === 'tall' && <rect x="214" y={y(450)} width="112" height={36} fill="url(#gap)" />}
        {kit === 'low' && <rect x="214" y={y(350)} width="112" height={95 * 0.36} fill="url(#gap)" opacity=".55" />}
        {unsure && <text x="270" y={y(140)} class="kit-ask">?</text>}
        {!unsure && kit !== 'hero' && <path class="kit-hole" d={`M250 ${y(90)}V${y(Math.min(real - 70, 300))}h40V${y(90)}Z`} />}
        {kit === 'hero' && <path class="kit-hole" d={`M244 ${y(0)}V${y(260)}a26 30 0 0 1 52 0V${y(0)}Z`} />}
        <path class="kit-line" d={`M14 ${y(350)}H366`} /><text x="14" y={y(350) - 7} class="kit-label">350 cm</text>
        <g class="kit-man" transform={`translate(192 ${y(0)})`}><circle cx="0" cy="-58" r="6" /><path d="M0-51V-26M0-26-6 0M0-26 6 0M-8-31 0-46 8-31" /></g>
        <path class="kit-ground" d={`M8 ${y(0)}H372`} />
        <text x="114" y="211" class="kit-name">Kit wall</text><text x="270" y="211" class="kit-name">Real one</text>
      </svg>
      <div>
        <h2>{HEADLINE[kit]}</h2>
        {everything ? <Html html={detail.kit.h} as="p" /> : <><p class="kit-says">{detail.kit.line}</p>{detail.kit.h.length > detail.kit.line.length + 40 && <details class="fold"><summary>Fit notes for the modeller</summary><Html html={detail.kit.h} as="p" /></details>}</>}
        <p class="small-note">The sketch shows the class of fit. Kit grid: 400 cm bays, 350 cm storeys, 40 cm walls.</p>
      </div>
    </section>
  );
}
