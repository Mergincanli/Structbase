// A stand-in drawing for an entry that has no description in config/drawings.json yet. It reads the
// roof, walls, windows and size out of the research text, so a new run looks reasonable before anyone
// describes it by hand. The words it writes are explained in draw/README.md.

/** The value whose word comes first in the text. */
const first = (text, table, fallback) => {
  let best = fallback, at = Infinity;
  for (const [re, value] of table) { const m = re.exec(text); if (m && m.index < at) { at = m.index; best = value; } }
  return best;
};

const ROOF = [
  [/mansard/i, 'mansard'], [/thatch|reed roof/i, 'thatch'], [/stepped gable/i, 'stepped'], [/bell gable/i, 'bell'], [/scroll(?:ed)? gable|curved gable|volute/i, 'scroll'], [/half-hip/i, 'halfhip'], [/hipped|hip roof|pyramid roof/i, 'hip'],
  [/flat roof|flat-topped|roof terrace|cube/i, 'flat'], [/sawtooth|saw-tooth/i, 'saw'], [/battlement|crenell/i, 'battlement'], [/chalet|broad eaves|wide eaves/i, 'chalet'], [/gable (?:to|on|facing) the street|gable-end|gable front/i, 'gable'], [/parapet|attic wall/i, 'flat'],
];
const TOP = [[/slate/i, 'slate'], [/copper/i, 'copper'], [/zinc|sheet metal/i, 'zinc'], [/thatch/i, 'thatch'], [/reed/i, 'reed'], [/shingle/i, 'shingle'], [/stone slab|slab roof/i, 'slab'], [/tile/i, 'tile'], [/turf|sod/i, 'turf']];
const WALL = [
  [/half-timber|timber.fram/i, 'white timber=oak timberFrom=0'], [/\blogs?\b/i, 'log'], [/weatherboard|boarding|wooden|timber/i, 'timber'], [/yellow brick/i, 'yellowbrick'], [/brick/i, 'brick'],
  [/sandstone/i, 'sandstone'], [/limestone/i, 'limestone'], [/granite/i, 'granite'], [/concrete/i, 'concrete'], [/whitewash|limewash|lime-white/i, 'white'], [/render|stucco|plaster/i, 'cream'], [/stone/i, 'stone'],
];
const WINDOW = [[/horseshoe/i, 'horseshoe'], [/pointed (?:arch|window)|gothic/i, 'point'], [/round-arched|arched window|round arch/i, 'arch'], [/segmental/i, 'seg'], [/ribbon window|strip window|bands? of windows/i, 'band']];
const TOWER = [[/onion/i, 'onion'], [/dome/i, 'dome'], [/spire|needle/i, 'spire'], [/battlement|crenell/i, 'battlement'], [/flat/i, 'flat']];
const SHOW = new Set(['stepped', 'bell', 'scroll']);

/** What covers a tower: domes are seldom tiled, and nobody thatches a spire. */
const capped = (kind, top) => (kind === 'flat' || kind === 'battlement' ? 'lead' : (kind === 'dome' || kind === 'onion') && top === 'tile' ? 'copper' : top === 'thatch' || top === 'reed' ? 'tile' : top);

/** @returns a drawing description in the format of config/drawings.json */
export function describe(row) {
  const look = row.village ? row.f02_buildings : [row.at_a_glance, row.f04_silhouette_roof, row.f05_facade, row.palette].join(' ');
  const industrial = /industrial/i.test(row.category ?? ''), rural = row.village || /vernacular|regional/i.test(row.category ?? '');
  const roof = first(look, ROOF, rural ? 'eaves' : 'hip'), wall = first(look, WALL, 'cream'), skin = wall.split(' ')[0];
  const top = roof === 'flat' || roof === 'battlement' ? 'lead' : first(look, TOP, 'tile'), win = first(look, WINDOW, rural ? 'small' : industrial ? 'seg' : 'sash');
  const water = /\b(?:quay|harbour|canal|waterfront|lagoon)\b/i.test(look), trim = skin === 'white' || skin === 'cream' ? 'stone' : 'white', out = [];
  if (rural) {
    const s = /two[- ]store|two floors/i.test(look) ? 2 : 1;
    out.push(`house w=14 d=8 s=${s} sh=2.9 b=4 bs=2 roof=${roof} top=${top} wall=${wall} win=${win} eaves=.6 chim=1`, 'tree x=18 y=5', 'tree kind=bush x=2 y=11', 'ground kind=grass');
  } else if (industrial) {
    out.push(`house w=22 d=11 s=${roof === 'saw' ? '1 sh=5 teeth=4' : '3 sh=3.6'} b=7 bs=3 roof=${roof} top=${top} wall=${wall} win=${win} trim=${trim}`, 'stack x=26 y=3 h=22 smoke');
  } else if (SHOW.has(roof)) {
    out.push(`row n=4 s=3/4/3/4 sh=3 w=5.4 d=9 b=2 bs=3 roof=${roof} rh=4 top=${top} wall=${wall} win=${win} trim=${trim}`);
  } else {
    const more = [/shop/i.test(look) ? 'ground=shop awning=none shopcol=green' : /arcade|portic/i.test(look) ? 'ground=arcade' : 'door=1 doorkind=arch', /balcon/i.test(look) && 'balcony=1', /oriel|bay window/i.test(look) && 'oriel=2 orielAt=.7', (roof === 'mansard' || (roof !== 'flat' && roof !== 'battlement' && /dormer/i.test(look))) && 'dorm=3', roof !== 'flat' && roof !== 'battlement' && 'chim=2'].filter(Boolean).join(' ');
    out.push(`house w=17 d=11 s=4 sh=3.2 gh=3.7 b=5 bs=3 roof=${roof} top=${top} wall=${wall} win=${win} trim=${trim} ${more}`);
  }
  if (!industrial && /tower|turret|spire/i.test(look)) {
    const kind = first(look, TOWER, 'pyramid');
    out.push(`tower x=${rural ? 14 : 17 + 4.6 * SHOW.has(roof)} y=1 w=4.6 s=${rural ? 3 : 6} h=${rural ? 10 : 19} wall=${skin} trim=${trim} roof=${kind} top=${capped(kind, top)}`);
  }
  if (water) out.push(`water y=${rural ? 12 : 14} d=5`);
  return out.join('; ');
}
