// Reads colour words out of a palette sentence and turns them into approximate swatches.
// The hex values are period paint and material tones chosen for this app, not measured colours.
import { plain } from './text.mjs';

const BASE = {
  red: '#a8412f', crimson: '#9c2f33', burgundy: '#6e2b30', oxblood: '#6b2a26', 'ox-blood': '#6b2a26', brick: '#a5503a', 'brick-red': '#a5503a', terracotta: '#bd6a45',
  orange: '#cc7236', ochre: '#cf9a45', ochres: '#cf9a45', yellow: '#dfb64f', yellowish: '#d8bd77', gold: '#c99a3a', gilded: '#c99a3a', gilding: '#c99a3a', buff: '#d8bb86', sand: '#d5b98a', honey: '#d3a254',
  cream: '#ecdcb0', ivory: '#eee3c6', beige: '#d8c6a0', white: '#f3eee0', whitewashed: '#f3eee0', whitewash: '#f3eee0', 'lime-white': '#f4f0e2', limewash: '#f1ebda', chalk: '#efeadb', pearl: '#e3dfd3', silver: '#c6c9c6',
  green: '#5f7f56', verdigris: '#6fa08c', olive: '#6c6a3b', turquoise: '#5aa39b', 'olive-drab': '#5f5b3c', khaki: '#8d7f55',
  blue: '#4d6f8c', ultramarine: '#33508c', sapphire: '#2f5488', cobalt: '#33538c', celeste: '#8fb7c4', bluish: '#7f97a4', turquoise_blue: '#5aa39b',
  brown: '#744d33', umber: '#6a4a33', russet: '#96532f', chestnut: '#7f4a30', caramel: '#a8713f', rust: '#9a5130',
  grey: '#8d8f8b', gray: '#8d8f8b', greyish: '#9a9a92', pewter: '#7d8486', charcoal: '#4a4b4b', anthracite: '#43474a', ash: '#a2a199', black: '#33302d', tarred: '#2f2c2a', soot: '#3b3733',
  pink: '#d29a8a', rose: '#cf8f82', violet: '#6d4f63', purple: '#6b4a5c', purplish: '#76545c', lilac: '#a490a8', mauve: '#94798f',
};
// materials that carry a colour of their own when no colour word stands before them
const MATERIAL = { slate: '#5b666e', copper: '#6fa08c', limestone: '#ddd0ae', sandstone: '#c9a46b', granite: '#8f8d88', zinc: '#9aa3a4', basalt: '#4e5053', thatch: '#a68c58', terracotta: '#bd6a45', shingle: '#857c6d', shingles: '#857c6d', larch: '#93643d', oak: '#6d4a30', millstone: '#a07a53', concrete: '#aeaba0', clinker: '#6d3c33', pantiles: '#b9593a', schist: '#747a7e' };
const LIGHTER = { pale: 0.45, light: 0.42, soft: 0.3, bright: 0.05, faded: 0.35, milky: 0.4 };
const DARKER = { dark: 0.36, deep: 0.3, smoked: 0.35, burnt: 0.3, wet: 0.15, dirty: 0.2 };

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
const distance = (a, b) => { const x = rgb(a), y = rgb(b); return Math.hypot(...x.map((v, i) => v - y[i])); };

const SKIP = /not documented|not found|not given|not recorded|not described|not period|no other|no white|none of|undocumented|may lack|does not (?:cover|say)|did not|sources? names?|sky\b|cloud|smoke|soiling|being (?:modern|post-war)|post-war|today|\bfog|\bmist|haze|\bsun\b/i;
const words = Object.keys(BASE).sort((a, b) => b.length - a.length).join('|');
const COLOUR = new RegExp(`(?<![\\w-])((?:(?:${[...Object.keys(LIGHTER), ...Object.keys(DARKER)].join('|')}|warm|muted|natural)[\\s-]+)*)(${words})(?:-to-|-and-|[\\s-])?(${words})?(?![\\w])([^,;.()]*)`, 'giu');
const THING = new RegExp(`(?<![\\w-])(${Object.keys(MATERIAL).join('|')})(?![\\w-])`, 'i');

function tone(modifiers, a, b) {
  let c = BASE[a.toLowerCase()];
  if (b) c = mix(c, BASE[b.toLowerCase()], 0.5);
  for (const m of modifiers.toLowerCase().split(/[\s-]+/)) {
    if (LIGHTER[m]) c = mix(c, '#f6efdf', LIGHTER[m]);
    if (DARKER[m]) c = mix(c, '#241c17', DARKER[m]);
  }
  return c;
}

function tidy(label) {
  let s = label.replace(/\s+/g, ' ').replace(/^(?:the|a|an|and|or|with|on|in)\s+/i, '').trim();
  s = s.replace(/\s+(?:on|in|with|and|or|under|over|at|after|before|from|of|for|against|by|to|as|is|are|was|were|that|which|then|also|rather|usually|often|sometimes|through|had|only|being|above|where|seen|again|throughout|turning|between|around|one|set|decreed|dates|au|ou|S \d)\b.*$/i, '').trim();
  if (s.length > 30) s = s.slice(0, s.lastIndexOf(' ', 30));
  return s ? s[0].toUpperCase() + s.slice(1) : '';
}

/** @returns {{c: string, n: string}[]} up to `max` swatches, in the order the text names them */
export function swatches(source, max = 7) {
  const out = [];
  const add = (c, n) => {
    if (!n || out.length >= max) return;
    if (out.some((s) => distance(s.c, c) < 20 || s.n.toLowerCase() === n.toLowerCase())) return;
    out.push({ c, n });
  };
  const text = plain(source).replace(/\([^()]*\)/g, '').replace(/["“”]/g, '');
  for (const clause of text.split(/;|\.\s+(?=[A-Z])/)) {
    if (/not documented|not found|not period|not given|not described/i.test(clause) && !/,/.test(clause)) continue;
    for (const part of clause.split(/,|\s+(?:under|over|against|beside|with)\s+/)) {
      if (SKIP.test(part)) continue;
      let found = false;
      for (const m of part.matchAll(COLOUR)) {
        found = true;
        const material = THING.exec(m[4]);
        let c = tone(m[1], m[2], m[3]);
        if (material && !m[3]) c = mix(c, MATERIAL[material[1].toLowerCase()], 0.25);
        add(c, tidy(m[0]));
      }
      const material = !found && THING.exec(part);
      if (material) add(MATERIAL[material[1].toLowerCase()], tidy(material[0]));
    }
  }
  return out;
}

/** Run 4 writes one palette per season as lines in its weather field. */
export function seasonPalettes(blocks) {
  const out = [];
  const take = (name, text) => {
    const list = swatches(text);
    if (list.length > 1) out.push({ season: name.replace(/\s*palettes?\b.*$/i, '').trim(), list });
  };
  for (const b of blocks) {
    if (!/palette/i.test(`${b.lead}${b.text.slice(0, 80)}`)) continue;
    if (/palettes?$/i.test(b.lead) || /palette\b/i.test(b.lead)) take(b.lead, b.text.replace(/^\([^()]*\)[:\s]*/, ''));
    else {
      const m = /^([^:.]{3,60}?palette)[^:]*:\s*(.+)$/is.exec(plain(b.text));
      if (m) take(m[1], m[2]);
    }
    for (const line of b.sub ?? []) {
      const m = /^([^:]{3,60}?palette)[^:]*:\s*(.+)$/is.exec(plain(line));
      if (m) take(m[1], m[2]);
    }
  }
  return out;
}
