// Which pictures of a Commons category come first. The photo index, the build and the live lookup share it.

/** `s` is there when the picture was looked at (scripts/look.mjs): 'b' shows a building, 'd' a close-up of one. Without it only the name can tell. */
export interface Candidate { f: string; w: number; x: number; y?: number; q?: number; s?: 'b' | 'd' }

/** File names that promise something other than a building seen from outside. */
const OFF_TOPIC = new RegExp([
  /interi|inside|\binnen(?!stadt|hof)|detail|\bfloor|\baltar|\borgan\b|orgel|\bfenster\b|stained|escalier|staircase|treppenhaus|trappenhuis|schodišt|vestib|\btüre?n?\b|doorway|fragment|büste|\bbust\b|sculptur|skulptur/, // indoors and close-ups
  /plaque|plaquette|gedenk|inscription|info ?board|\btafel\b|infotafel|\bsigns?\b|schild\b|keystone|door ?knob|naam op|straatbord|gevelteken|nom de rue|panneau|hausnummer|plakette/,
  /\bplan\b|\bmaps?\b|\b(land|stadt)?karte\b|\b(land|stads)?kaart\b|\bcarte (de|du|des)\b|grundri|plattegrond|location|municipality|\w{4}plan\b|\bmodel (of|de|van)\b|\bmodell\b|-(sols|hydro)\b|^osm\b|ausschnitt|madurodam|minimundus|miniatur/,
  /\blogo\b|wappen|\bblason|coat of arms|\bflags?\b|vlag\b|flagge|drapeau|swastika|hakenkreuz|\bnazi/, // emblems: the game keeps its flags blank
  /engine|motor\b|aircraft|airplane|cockpit|\bcars?\b|\bbeer|\bfood\b|\bmenu\b|document|\bbook\b|\bcover\b|\bpaintings?\b|\bposter\b|\bquartz\b|\bturbin|\blaser/,
  /portrait|\bgraves?\b|gravestone|\btombs?\b|\bcats?\b|\bdogs?\b|\bbirds?\b(?!.?s?[ -]eye)/,
].map((r) => r.source).join('|'), 'i');

/** People and machines in front of it: fine in the strip, seldom the best first look. */
const PEOPLE = /soldier|soldat|infant(ry|er)|airborne|paratroop|\bpfc\b|commemoration|posten\b|afscheid|familien\b|\btroops|\bpatrol|dressing station|\bcrew\b|\bguns?\b|\btanks?\b|\bjeep|\bjeunes\b|\bfamily\b|\bwedding|children|playground|brunnen\b|fountain/;

/** Scans of album pages and prints, mostly paper around a small picture. */
const PAPER = /titel op object|\brp-[pt]-|\bboekillustratie|\balbum de\b/;

/** Never shown: Nazi leaders and the dead. Single pictures can be added to `never` in config/photos.json. */
const NEVER = /\bhitler\b(?!.s )|goebbels|himmler|göring im|by eva braun|natzweiler|massacre|corpse|leiche\b|\bdead (american|german|british|canadian|soldier)|(american|german|british|canadian) dead\b|the dead of the unit/i;

/** Words for a building, a street or a view, in the languages the file names use. */
const BUILDING = new RegExp([
  /house|huis|huizen|haus|häuser|maison|kamienic|\bház|épület|palác|palais|palota|pałac|building|gebouw|gebäude|budynek|budova|bâtiment|bygning|zgrada/,
  /fa[cç]ade|gevel|fassade|homlokzat|elewacj|street|straat|stra(ß|ss)e|gasse|\brue\b|gade\b|ulic|utca|square|plein|platz|\bplace\b|plac\b|náměstí|trg\b/,
  /church|kerk|kirche|kirke|[ée]glise|ko[śs]ci[óo][łl]|kostel|templom|crkva|chapel|town ?hall|rathaus|mairie|stadhuis|radnic|ratusz|h[ôo]tel|theat|school|schule|villa\b/,
  /village|dorp|dorf|\bwie[śs]|farm|\bhof\b|ferme|castle|ch[âa]teau|schloss|kasteel|zamek|hrad\b|\bview|\bvue\b|blick|gezicht|panorama|postcard|ansichtkaart|carte postale|pohled/,
  /canal|gracht|bridge|brug\b|br[üu]cke|\bpont\b|viadu|station|bahnhof|\bgare\b|n[áa]dra[žz]|dworzec|mill\b|molen|m[üu]hle|moulin|factory|fabri|usine|tower|toren|turm\b|ruin|damage|destr/,
].map((r) => r.source).join('|'), 'i');

/** Higher is better: whole buildings, wide enough, wider than tall, named as one, and old. */
export function score(p: Candidate, words: string[] = []): number {
  const ratio = p.w / p.x;
  const name = p.f.replace(/_/g, ' ').toLowerCase();
  let s = 0;
  if (p.w >= 1000) s += 2; else if (p.w < 500) s -= 3;
  if (ratio >= 1.15 && ratio <= 1.9) s += 2; else if (ratio > 2.4 || ratio < 0.5) s -= 3;
  if (p.q) s += 1;
  if (p.y && p.y < 1946) s += 2;
  if (p.s) s += p.s === 'b' ? 2 : -4; // looked at: whole buildings first, close-ups after them
  else if (OFF_TOPIC.test(name)) s -= 8; else if (BUILDING.test(name)) s += 2;
  if (PEOPLE.test(name)) s -= 3;
  if (PAPER.test(name)) s -= 4;
  return s + Math.min(2, words.filter((w) => name.includes(w)).length);
}

/** For the one photo on an entry's card, where materials and colours count for more than age. */
export const cardScore = (p: Candidate) => score(p) - (p.y && p.y < 1946 ? 2 : 0);

/** The best pictures of a category, half of them from before 1946 where it has them. */
export function choose<P extends Candidate>(photos: P[], title: string, keep: number): P[] {
  const words = title.replace(/^\w+:/, '').toLowerCase().split(/[^\p{L}\d]+/u).filter((w) => w.length > 4);
  let ranked = photos.filter((p) => !NEVER.test(p.f.replace(/_/g, ' '))).map((p, i) => ({ p, i, s: score(p, words) })).sort((a, b) => b.s - a.s || a.i - b.i);
  const good = ranked.filter((r) => r.s >= 0);
  if (good.length > 2) ranked = good; // a poor picture is only better than none
  const old = ranked.filter(({ p }) => p.y && p.y < 1946).slice(0, Math.ceil(keep / 2));
  const rest = ranked.filter((r) => !old.includes(r)).slice(0, keep - old.length);
  return [...old, ...rest].sort((a, b) => b.s - a.s || a.i - b.i).map(({ p }) => p);
}

export const MOST = 24; // a strip longer than this is no longer a glance

/** Deals the pictures round the buildings they belong to, so the first few show different places, the best of each round first. */
export function deal<S>(piles: S[][], photo: (one: S) => Candidate): S[] {
  const dealt: S[] = [];
  for (let i = 0; piles.some((p) => i < p.length); i++) {
    dealt.push(...piles.flatMap((p) => p[i] ?? []).sort((a, b) => score(photo(b)) - score(photo(a))));
  }
  return dealt;
}
