import { plain } from './text.mjs';

/** The name without its local term in brackets, which the app shows on its own line. */
export function fullName(raw, localTerm = '') {
  let s = plain(raw);
  const term = plain(localTerm);
  if (term) s = s.replace(` (${term})`, '');
  return s;
}

/** A card-length name: the full one, cut at its first colon, bracket, comma or "with". */
export function shortName(full, limit = 38) {
  let s = full.replace(/\s*\([^()]*\)\s*$/, '');
  if (s.length <= limit) return s;
  for (const mark of [/:\s/, /\s\(/, /,\s/, /\swith\s/, /\sand\s(?:its|the)\s/]) {
    const m = mark.exec(s);
    if (m && m.index >= 9) s = s.slice(0, m.index);
    if (s.length <= limit) return s;
  }
  return s;
}
