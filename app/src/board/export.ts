import type { Card, Detail, Index, Prompts } from '../data';
import { href } from '../router';
import { PROMPTS, promptText } from '../entry/prompts';

export interface Pinned { card: Card; detail: Detail; prompts?: Prompts }
/** `research` adds links to the research files, which hold the prompts too. */
export interface ExportOptions { title: string; prompts: boolean; preamble: boolean; research: boolean }

export const points = (d: Detail, ...keys: string[]) =>
  d.sections.filter((s) => keys.includes(s.key)).flatMap((s) => s.list).map((c) => (c.l ? { lead: c.l, text: c.b } : { text: c.b }));
export const builtText = (c: Card, index: Index) => (c.years ? (c.years[0] === c.years[1] ? `${c.years[0]}` : `${c.years[0]}–${c.years[1]}`) : c.eras.map((e) => index.eras[e]).join(', '));
export const placeText = (c: Card, index: Index) => c.iso.map((i) => index.countries[i]).join(', ');
export const furnitureOf = (d: Detail) => d.furniture?.b ?? points(d, 'furniture').map((p) => (p.lead ? `${p.lead}: ${p.text}` : p.text));
const paletteOf = (d: Detail) => d.palette.list ?? d.palette.seasons?.flatMap((s) => s.list.map((x) => ({ ...x, n: `${x.n} (${s.season})` }))) ?? [];
const link = (id: string) => `${location.origin}${href.entry(id)}`;

/** The shortlist as data, with the same short texts the page shows. */
export function toJson(list: Pinned[], index: Index, o: ExportOptions): string {
  return JSON.stringify({
    title: o.title || 'Structbase moodboard',
    exported: new Date().toISOString().slice(0, 10),
    styles: list.map(({ card, detail, prompts }) => ({
      code: card.code, run: card.run, name: card.n, localTerm: card.term, page: link(card.id), research: o.research ? detail.file : undefined,
      countries: card.iso.map((i) => index.countries[i]), type: index.categories.find((c) => c.key === card.cat)?.name,
      built: builtText(card, index), confidence: card.conf, buildFirst: card.rank,
      glance: card.glance,
      silhouette: points(detail, 'silhouette', 'buildings'),
      facade: points(detail, 'facade'),
      signatureDetails: points(detail, 'details'),
      palette: paletteOf(detail).map((s) => ({ name: s.n, hex: s.c })),
      streetFurniture: furnitureOf(detail),
      ruin: points(detail, 'ruin'),
      weathering: points(detail, 'weathering', 'landscape'),
      kitFit: { class: index.kit[card.kit], note: detail.kit.line },
      buildings: detail.examples.map((e) => ({ name: e.n, area: e.a, maps: e.m, images: e.g, commons: e.p.map((p) => p.u) })),
      prompts: o.prompts && prompts ? Object.fromEntries(PROMPTS.filter((p) => prompts[p.key]).map((p) => [p.name, promptText(prompts, p.key, o.preamble)])) : undefined,
    })),
  }, null, 2);
}

export function toMarkdown(list: Pinned[], index: Index, o: ExportOptions): string {
  const out = [`# ${o.title || 'Structbase moodboard'}`, '', `${list.length} ${list.length === 1 ? 'style' : 'styles'} from Structbase, exported ${new Date().toISOString().slice(0, 10)}. Colours are approximate tones read from the research.`];
  list.forEach(({ card, detail, prompts }, i) => {
    const say = (name: string, items: { lead?: string; text: string }[]) => {
      if (items.length) out.push('', `**${name}**`, '', ...items.map((p) => `- ${p.lead ? `${p.lead}: ` : ''}${p.text}`));
    };
    out.push('', `## ${i + 1}. ${card.n}`, '', card.glance, '',
      `- Code: [${card.code}, run ${card.run}](${link(card.id)})`,
      `- Where: ${placeText(card, index)}`, `- Built: ${builtText(card, index)}`,
      `- Type: ${index.categories.find((c) => c.key === card.cat)?.name}${card.rank ? `, build-first number ${card.rank} of run ${card.run}` : ''}`,
      `- Evidence: ${card.conf.toLowerCase()} confidence`,
      `- 350 cm kit: ${index.kit[card.kit]}. ${detail.kit.line}`,
      ...(o.research ? [`- [Full research](${detail.file})`] : []));
    say('Silhouette', points(detail, 'silhouette', 'buildings'));
    say('Façade', points(detail, 'facade'));
    say('Signature details', points(detail, 'details'));
    const palette = paletteOf(detail);
    if (palette.length) out.push('', '**Palette**', '', palette.map((s) => `${s.n} \`${s.c}\``).join(' · '));
    say('Street furniture', furnitureOf(detail).map((text) => ({ text })));
    say('Damaged look', points(detail, 'ruin'));
    out.push('', '**Real buildings**', '', ...detail.examples.map((e) => `- ${e.n}, ${e.a}: [Maps](${e.m}), [Images](${e.g})${e.p.map((p) => `, [Commons](${p.u})`).join('')}`));
    if (o.prompts && prompts) for (const p of PROMPTS) if (prompts[p.key]) out.push('', `**${p.name} prompt**`, '', '```text', promptText(prompts, p.key, o.preamble), '```');
  });
  return `${out.join('\n')}\n`;
}

export function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

export const fileName = (title: string, ending: string) =>
  `${(title || 'structbase-moodboard').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'moodboard'}.${ending}`;
