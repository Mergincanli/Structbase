// The same period rules as docs/architecture-library/process/publish_library.py, so an entry gets
// the same eras here as in the published library. A unit test compares the two.
import { plain } from './text.mjs';

export const ERAS = ['Before 1700', '1700–1869', '1870–1913', '1914–1939', '1944–45 front line'];
const BOUNDS = [[-Infinity, 1699], [1700, 1869], [1870, 1913], [1914, 1939]];
export const FRONT_LINE = 4;

const YEAR = /(?<![\d./])(1\d{3})(?!\d)(?!\s?(?:m|mm|cm|km|ha|m²|kg|t|ft)(?![\p{L}\p{N}_]))/gu;
const CENTURY = /\b(?:(early|mid|late|first half of the|second half of the|first quarter of the|second quarter of the|third quarter of the|last quarter of the|end of the|start of the)[\s-]+)?(\d{1,2})(?:st|nd|rd|th)(?=[\s-](?:(?:and|or|to)\s+(?:the\s+)?\d{1,2}(?:st|nd|rd|th)[\s-])?centur)/gi;
const PART = {
  '': [0, 99], early: [0, 33], mid: [33, 66], late: [66, 99], 'first half of the': [0, 49], 'second half of the': [50, 99],
  'first quarter of the': [0, 24], 'second quarter of the': [25, 49], 'third quarter of the': [50, 74], 'last quarter of the': [75, 99],
  'end of the': [90, 99], 'start of the': [0, 10],
};

export function yearSpan(text, cap = 1939) {
  const from = [], to = [];
  for (const m of text.matchAll(YEAR)) {
    const y = Number(m[1]);
    if (y >= 1000 && y <= cap) { from.push(y); to.push(y); }
  }
  for (const m of text.matchAll(CENTURY)) {
    const century = Number(m[2]);
    if (century < 10 || century > 20) continue;
    const [a, b] = PART[(m[1] ?? '').toLowerCase()];
    const base = (century - 1) * 100;
    if (base + a <= cap) { from.push(base + a); to.push(Math.min(base + b, cap)); }
  }
  return from.length ? [Math.min(...from), Math.max(...to)] : null;
}

export const erasFor = (span) => (span ? BOUNDS.flatMap(([a, b], i) => (span[0] <= b && span[1] >= a ? [i] : [])) : []);

/** Only years from 1000 on are read; config/years.json has the older styles. Years in the style's own name win; otherwise those in its "regions and period" field. */
export function styleYears(row) {
  return yearSpan(plain(row.style_name)) ?? yearSpan(`${plain(row.style_name)}\n${plain(row.f02_regions_period ?? '')}`);
}
