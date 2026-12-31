// Which building a picture belongs to, when several buildings of a style link to it.
import { fold } from './text.mjs';

const words = (text) => fold(text).split(/[^\p{L}\d]+/u).filter((w) => w.length > 3 || /^\d+[a-z]?$/.test(w));
const isNumber = (w) => /^\d/.test(w);

/** Words that say little about a picture, because many buildings have them: "house", "strasse", "Amsterdam". */
export function commonWords(names, most = 6) {
  const count = new Map();
  for (const name of names) for (const w of new Set(words(name))) count.set(w, (count.get(w) ?? 0) + 1);
  return new Set([...count].filter(([w, n]) => n > most && !isNumber(w)).map(([w]) => w));
}

/**
 * Buildings of one town often share a category, and one may link to a wide one, such as all pit towers of the Ruhr.
 * A picture goes to the building that links to it by its own file name; else to the one whose name or address is in
 * the file name; else to the one with a much smaller category; else to the first.
 * Takes the examples of a style and gives a map from file name to example.
 */
export function owners(examples, common = new Set()) {
  const claims = new Map();
  for (const x of examples) for (const page of x.p) for (const { f } of page.f ?? []) {
    if (!claims.has(f)) claims.set(f, []);
    claims.get(f).push({ x, own: page.t?.startsWith('File:') ?? false, size: page.f.length });
  }
  const parts = new Map(examples.map((x) => [x, x.n.split(',').map(words)])); // "Villa Hubertus, Kalno g. 4, Juodkrante"
  const owner = new Map();
  for (const [file, claim] of claims) {
    const rivals = [...new Set(claim.map((c) => c.x))];
    if (rivals.length === 1) { owner.set(file, rivals[0]); continue; }
    const inFile = new Set(words(file));
    const telling = (w) => inFile.has(w) && !common.has(w) && !rivals.every((r) => parts.get(r).flat().includes(w));
    const match = (x) => {
      const names = new Set(parts.get(x).flat().filter((w) => !isNumber(w) && telling(w))).size;
      const address = parts.get(x).some((part) => part.some((w) => isNumber(w) && telling(w)) && part.some((w) => !isNumber(w) && inFile.has(w) && !common.has(w))); // a house number says something beside its street only
      return names + (address ? 0.5 : 0);
    };
    const rank = new Map(rivals.map((x) => [x, match(x)]));
    let best = claim[0];
    for (const c of claim) if ((c.own - best.own || rank.get(c.x) - rank.get(best.x) || best.size - 1.5 * c.size) > 0) best = c;
    owner.set(file, best.x);
  }
  return owner;
}
