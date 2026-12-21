// Which pictures of a Commons category come first. The photo index, the build and the live lookup share it.

export interface Candidate { f: string; w: number; x: number; y?: number; q?: number }

/** File names that promise something other than a building seen from outside. */
const OFF_TOPIC = new RegExp([
  /interi|inside|\binnen(?!stadt|hof)|detail|\bfloor|\baltar|\borgan\b|orgel|\bfenster\b|stained/, // indoors and close-ups
  /plaque|plaquette|gedenk|inscription|info ?board|\btafel\b|infotafel|\bsigns?\b|schild\b|keystone|door ?knob/,
  /\bplan\b|\bmaps?\b|\b(land|stadt)?karte\b|\b(land|stads)?kaart\b|\bcarte (de|du|des)\b|grundri|plattegrond|location|municipality/,
  /\blogo\b|wappen|\bblason|coat of arms|\bflags?\b|vlag\b|flagge|drapeau|swastika|hakenkreuz|\bnazi/, // emblems: the game keeps its flags blank
  /portrait|\bgraves?\b|gravestone|\btombs?\b|\bcats?\b|\bdogs?\b|\bbirds?\b(?!.?s?[ -]eye)/,
].map((r) => r.source).join('|'), 'i');

/** Higher is better: whole buildings, wide enough, wider than tall, praised by Commons, and old. */
export function score(p: Candidate, words: string[]): number {
  const ratio = p.w / p.x;
  const name = p.f.replace(/_/g, ' ').toLowerCase();
  let s = 0;
  if (p.w >= 1000) s += 2; else if (p.w < 500) s -= 3;
  if (ratio >= 1.15 && ratio <= 1.9) s += 2; else if (ratio > 2.4 || ratio < 0.5) s -= 3;
  if (p.q) s += 3;
  if (p.y && p.y < 1946) s += 2;
  if (OFF_TOPIC.test(name)) s -= 8;
  return s + Math.min(2, words.filter((w) => name.includes(w)).length);
}

/** The best pictures of a category, half of them from before 1946 where it has them. */
export function choose<P extends Candidate>(photos: P[], title: string, keep: number): P[] {
  const words = title.replace(/^\w+:/, '').toLowerCase().split(/[^\p{L}\d]+/u).filter((w) => w.length > 4);
  let ranked = photos.map((p, i) => ({ p, i, s: score(p, words) })).sort((a, b) => b.s - a.s || a.i - b.i);
  const good = ranked.filter((r) => r.s >= 0);
  if (good.length > 2) ranked = good; // a poor picture is only better than none
  const old = ranked.filter(({ p }) => p.y && p.y < 1946).slice(0, Math.ceil(keep / 2));
  const rest = ranked.filter((r) => !old.includes(r)).slice(0, keep - old.length);
  return [...old, ...rest].sort((a, b) => b.s - a.s || a.i - b.i).map(({ p }) => p);
}
