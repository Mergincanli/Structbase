// A stand-in drawing for an entry that has no description in config/drawings.json yet. It reads the
// roof, wall and size out of the research text, so a new run looks reasonable before anyone tunes it.

const FIRST = (text, table, fallback) => {
  let best = fallback, at = Infinity;
  for (const [re, value] of table) { const m = re.exec(text); if (m && m.index < at) { at = m.index; best = value; } }
  return best;
};

const ROOF = [
  [/mansard/i, 'mansard'], [/thatch|reed roof/i, 'thatch'], [/stepped gable/i, 'stepped'], [/bell gable/i, 'bell'], [/half-hip/i, 'halfhip'], [/hipped|hip roof/i, 'hip'],
  [/flat roof|roof terrace/i, 'flat'], [/sawtooth|saw-tooth/i, 'saw'], [/dome/i, 'dome'], [/chalet|broad eaves|wide eaves/i, 'chalet'], [/gable (?:to|on|facing) the street|gable-end|gable front/i, 'gable'], [/parapet|attic wall/i, 'attic'],
];
const TOP = [[/slate/i, 'slate'], [/copper/i, 'copper'], [/zinc/i, 'zinc'], [/thatch|reed/i, 'thatch'], [/shingle/i, 'shingle'], [/stone slab|slab roof/i, 'slab'], [/tile/i, 'tile'], [/turf|sod/i, 'leaf']];
const WALL = [[/half-timber|timber.fram/i, 'white timber=oak infill=white timberFrom=0'], [/log\b|logs\b/i, 'log'], [/weatherboard|boarding|wooden|timber/i, 'timber boards'], [/yellow brick/i, 'yellowbrick'], [/brick/i, 'brick'], [/sandstone/i, 'sandstone'], [/limestone/i, 'limestone'], [/granite/i, 'granite'], [/render|stucco|plaster|limewash|whitewash/i, 'cream'], [/stone/i, 'stone']];

/** @returns a drawing description in the format of config/drawings.json */
export function describe(row) {
  const look = row.village ? row.f02_buildings : [row.at_a_glance, row.f04_silhouette_roof, row.f05_facade, row.palette].join(' ');
  const industrial = /industrial/i.test(row.category ?? '');
  const rural = row.village || /vernacular|regional/i.test(row.category ?? '');
  const roof = FIRST(look, ROOF, rural ? 'eaves' : 'hip');
  const top = FIRST(look, TOP, 'tile'), wall = FIRST(look, WALL, 'cream');
  const storeys = rural ? 1 + /two[- ]store/i.test(look) : industrial ? 3 : 4;
  const size = rural ? 'w=16 d=9' : 'w=16 d=11';
  const parts = [`house ${size} s=${storeys} roof=${roof} top=${top} wall=${wall} trim=white chim=${rural ? 1 : 2}`];
  if (industrial) parts.push('stack x=20 y=4');
  else if (/tower|turret|spire/i.test(look)) parts.push(`tower x=16 y=3 w=5 d=5 s=${storeys + 1} h=${storeys * 3.4 + 5} wall=${wall.split(' ')[0]} roof=pyramid top=${top}`);
  else if (rural) parts.push('tree x=20 y=7');
  return parts.join('; ');
}
