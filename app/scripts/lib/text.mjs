// Turns the research Markdown in a CSV cell into small, safe pieces of HTML.
// The cells use a narrow subset: bullets with a bold lead, paragraphs, *em*, **strong** and
// [label](url) links, where links in brackets after a sentence are its sources.

export const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Removes accents and case, so "Łódź" and "lodz" match. Shared with the browser's search box. */
export const fold = (s) => s
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/ß/g, 'ss').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/đ/g, 'd');

const isWeb = (url) => /^https?:\/\/[^\s"<>]+$/.test(url);

/** Reads a [label](url) at i. URLs may hold balanced brackets, as Wikipedia's do. */
function linkAt(s, i) {
  if (s[i] !== '[') return null;
  let j = i + 1;
  for (let depth = 1; j < s.length; j++) {
    if (s[j] === '[') depth++;
    else if (s[j] === ']' && --depth === 0) break;
  }
  if (s[j] !== ']' || s[j + 1] !== '(') return null;
  let k = j + 2;
  for (let depth = 1; k < s.length; k++) {
    if (/\s/.test(s[k])) return null;
    if (s[k] === '(') depth++;
    else if (s[k] === ')' && --depth === 0) break;
  }
  if (s[k] !== ')') return null;
  return { label: s.slice(i + 1, j), url: s.slice(j + 2, k), end: k + 1 };
}

/** Reads "([A](u); [B](u))" at i: a bracket that holds nothing but links. */
function citationAt(s, i) {
  if (s[i] !== '(' || s[i + 1] !== '[') return null;
  const links = [];
  let j = i + 1;
  for (;;) {
    const link = linkAt(s, j);
    if (!link) return null;
    links.push(link);
    j = link.end;
    if (s[j] === ')') return { links, end: j + 1 };
    const gap = /^(?:[;,]\s*|\s+(?:and\s+)?)/.exec(s.slice(j));
    if (!gap) return null;
    j += gap[0].length;
  }
}

/** Splits a line into text, emphasis, link and citation tokens. */
export function tokens(source) {
  const out = [];
  let text = '';
  const flush = () => { if (text) out.push({ t: 'text', v: text }); text = ''; };
  let em = false, strong = false;
  for (let i = 0; i < source.length;) {
    const cite = citationAt(source, i);
    if (cite) {
      text = text.replace(/\s+$/, '');
      flush();
      out.push({ t: 'cite', links: cite.links });
      i = cite.end;
      continue;
    }
    const link = linkAt(source, i);
    if (link) { flush(); out.push({ t: 'link', ...link }); i = link.end; continue; }
    if (source.startsWith('**', i)) { flush(); strong = !strong; out.push({ t: strong ? '<strong>' : '</strong>' }); i += 2; continue; }
    if (source[i] === '*' && (em || /\S/.test(source[i + 1] ?? ' '))) { flush(); em = !em; out.push({ t: em ? '<em>' : '</em>' }); i++; continue; }
    if (source[i] === '`') { i++; continue; }
    text += source[i++];
  }
  flush();
  if (em) out.push({ t: '</em>' });
  if (strong) out.push({ t: '</strong>' });
  return out;
}

/** Text without markup or sources. */
export const plain = (source) => tokens(source)
  .map((k) => (k.t === 'text' ? k.v : k.t === 'link' ? plain(k.label) : ''))
  .join('').replace(/\s+/g, ' ').replace(/\s+([.,;:)])/g, '$1').trim();

/**
 * @param {object} context
 * @param {(url: string, label: string) => number} context.cite gives a source its number
 * @param {(code: string) => {slug: string, name: string} | null} context.entry looks up "FR-7"
 */
export function toHtml(source, { cite, entry } = {}) {
  let html = '';
  for (const k of tokens(source)) {
    if (k.t === 'text') html += withEntryLinks(k.v, entry);
    else if (k.t === 'link') html += isWeb(k.url) ? `<a href="${escapeHtml(k.url)}">${toHtml(k.label)}</a>` : toHtml(k.label);
    else if (k.t === 'cite') {
      if (cite) html += `<sup>${k.links.filter((l) => isWeb(l.url)).map((l) => `<a href="${escapeHtml(l.url)}" title="${escapeHtml(plain(l.label))}">${cite(l.url, plain(l.label))}</a>`).join(' ')}</sup>`;
    } else html += k.t;
  }
  return html.replace(/<sup><\/sup>/g, '').trim();
}

const CODE = /\b([A-Z]{2,5}-(?:\d+|[A-Z]{2}))\b(?!-)/g;
function withEntryLinks(text, entry) {
  if (!entry) return escapeHtml(text);
  let out = '', last = 0;
  for (const m of text.matchAll(CODE)) {
    const target = entry(m[1]);
    if (!target) continue;
    out += `${escapeHtml(text.slice(last, m.index))}<a data-entry="${target.slug}" title="${escapeHtml(target.name)}">${m[1]}</a>`;
    last = m.index + m[1].length;
  }
  return out + escapeHtml(text.slice(last));
}

const LEAD = /^\*\*(.+?)\*\*(\s*\([^()]*\))?[.:]?\s*/;

const row = (line) => line.trim().slice(1, -1).split('|').map((c) => c.trim());
/** Rewrites Markdown tables as bullets, since the pages show lists: "| Door | 90 cm | Kars |" becomes "- **Door.** 90 cm, Kars". */
function untable(cell) {
  const lines = cell.split('\n'), out = [];
  for (let i = 0; i < lines.length; i++) {
    if (!/^\s*\|.*\|\s*$/.test(lines[i]) || !/^\s*\|[\s|:-]+\|\s*$/.test(lines[i + 1] ?? '')) { out.push(lines[i]); continue; }
    const head = row(lines[i]);
    if (head.length === 2 && !/^(?:figure|size)$/i.test(head[1])) out.push(`- ${head[1]}`); // the one building all its figures are of
    for (i += 2; /^\s*\|.*\|\s*$/.test(lines[i] ?? ''); i++) { const [first, ...rest] = row(lines[i]); out.push(`- **${plain(first)}.** ${rest.filter(Boolean).join(', ')}`); }
    i--;
  }
  return out.join('\n');
}

/** Cuts a cell into blocks: one per bullet, paragraph or table row, each with its bold lead split off. */
export function blocks(cell) {
  const out = [];
  for (const line of untable(cell).split('\n')) {
    if (!line.trim()) continue;
    const sub = /^\s{2,}[-*] (.*)$/.exec(line);
    const top = /^[-*] (.*)$/.exec(line);
    const body = (sub ?? top)?.[1] ?? line.trim();
    if (sub && out.length) { (out.at(-1).sub ??= []).push(body); continue; }
    const m = LEAD.exec(body);
    // a lead ends the sentence; "**390 cm noble storey** and ..." is only emphasis
    const isLead = m && (/[.:]$/.test(m[1]) || /[.:]\s*$/.test(m[0]));
    out.push(isLead
      ? { lead: plain(m[1]).replace(/[.:]$/, ''), text: ((m[2] ?? '').trim() + ' ' + body.slice(m[0].length)).trim(), bullet: !!top }
      : { lead: '', text: body, bullet: !!top });
  }
  return out;
}

const ABBREVIATION = /(?:^|[\s(])(?:[A-Z]|St|Ste|c|ca|cf|No|Nr|nos?|Dr|Mr|Mrs|approx|e\.g|i\.e|vs|ch|p|pp|vol|art|fig|Inv|Jr|Sr|incl|resp|etc)\.$/;

/** The first sentence, or its first clauses, for the short view. Plain text. */
export function brief(source, limit = 150) {
  const text = plain(source);
  let end = text.length;
  for (const m of text.matchAll(/[.!?]["”’)]?\s+(?=["“‘(]?[\p{Lu}\d])/gu)) {
    const head = text.slice(0, m.index + 1);
    if (!ABBREVIATION.test(head)) { end = m.index + m[0].trimEnd().length; break; }
  }
  let first = text.slice(0, end);
  if (first.length <= limit) return first;
  const clause = Math.max(...['; ', ': ', ', '].map((mark) => {
    const at = first.lastIndexOf(mark, limit);
    return at > limit * 0.5 ? at : -1;
  }));
  if (clause > 0) return `${first.slice(0, clause)}…`;
  return `${first.slice(0, first.lastIndexOf(' ', limit))}…`;
}
