import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { before, describe, test } from 'node:test';
import { parseCsv } from '../../scripts/lib/csv.mjs';
import { kitClass } from '../../scripts/lib/kit.mjs';
import { swatches } from '../../scripts/lib/palette.mjs';
import { commonWords, owners } from '../../scripts/lib/owners.mjs';
import { gazetteer, locate } from '../../scripts/lib/places.mjs';
import { blocks, toHtml } from '../../scripts/lib/text.mjs';
import { draw, floating, covered } from '../../scripts/lib/draw.mjs';
import { describe as standIn } from '../../scripts/lib/draw-auto.mjs';
import { drawMap, project, zoneShape } from '../../scripts/lib/map.mjs';
import { judge, written } from '../../scripts/look.mjs';
import { hashOf, oddAddress } from '../../scripts/photos.mjs';
import { photoUrl } from '../../src/commons.ts';
import { choose } from '../../src/photo-choice.ts';
import { passes, readQuery, writeQuery } from '../../src/catalog/filters.ts';
import { didYouMean, distance, search, unpack } from '../../src/catalog/search.ts';
import { build } from './helpers.mjs';

describe('CSV reader', () => {
  test('reads quotes, commas, line breaks and a byte-order mark', () => {
    assert.deepEqual(parseCsv('\ufeffa,b\r\n"x ""y"", z","two\r\nlines"\r\n'), [{ a: 'x "y", z', b: 'two\r\nlines' }]);
  });
  test('refuses a broken file', () => {
    assert.throws(() => parseCsv('a,b\n"open,1\n'));
    assert.throws(() => parseCsv('a,b\n1,2,3\n'));
  });
});

test('text becomes safe HTML', () => {
  const html = toHtml('**Bold** <script> & [a page](https://example.org/a_(b))');
  assert.match(html, /<strong>Bold<\/strong> &lt;script&gt; &amp;/);
  assert.match(html, /href="https:\/\/example\.org\/a_\(b\)"/);
  assert.doesNotMatch(toHtml('[x](javascript:alert(1))'), /href="javascript/);
});

test('a table reads as a list, with nothing of its lines left', () => {
  const list = blocks('- **Kit fit.** Good.\n\n| Element | Figure | Where |\n| --- | :--- | --- |\n| Door, *kapı* | 90 cm | Kars ([Study](https://example.org/a)) |\n| Wall | 80 cm | the same |\n\n| Element | Muradiye Han (1914) |\n|---|---|\n| Ceiling | 4.50 m |\nThe end.');
  assert.deepEqual(list.map((b) => [b.lead, b.text]), [
    ['Kit fit', 'Good.'], ['Door, kapı', '90 cm, Kars ([Study](https://example.org/a))'], ['Wall', '80 cm, the same'], ['', 'Muradiye Han (1914)'], ['Ceiling', '4.50 m'], ['', 'The end.'],
  ]);
});

test('towns are found by name, in the right country', () => {
  const towns = gazetteer();
  const at = (name, query, isos) => { const hit = locate(towns, { name, query, isos }); return hit && `${hit.town}, ${hit.iso}`; };
  assert.equal(at('Long Market, Gdańsk', 'Długi Targ, Gdańsk, Poland', ['PL']), 'Gdańsk, PL');
  assert.equal(at('Herengracht 168, Amsterdam', '', ['NL']), 'Amsterdam, NL');
});

test('colour words become swatches, and an absent colour does not', () => {
  assert.ok(swatches('red-brown brick; white sashes; doors dark green').length === 3);
  assert.deepEqual(swatches('not documented online'), []);
});

test('kit notes fall into a class', () => {
  assert.equal(kitClass('not documented online'), 'open');
  assert.equal(kitClass('Main floor 3.81 to 4.15 m ceiling: taller, add a 450 cm piece'), 'tall');
});

test('photo addresses use the widths and hosts Wikimedia serves, and never ask for more than there is', () => {
  const previews = 'https://thumb.wikimedia.org/wikipedia/commons/thumb';
  const originals = 'https://upload.wikimedia.org/wikipedia/commons';
  const listed = { f: 'Old mill.jpg', h: 'ab', w: 3000, x: 2000 };
  assert.equal(photoUrl(listed, 330), `${previews}/a/ab/Old_mill.jpg/330px-Old_mill.jpg`);
  assert.equal(photoUrl(listed, 400), `${previews}/a/ab/Old_mill.jpg/500px-Old_mill.jpg`);
  assert.equal(photoUrl({ ...listed, w: 1000 }, 1280), `${originals}/a/ab/Old_mill.jpg`);
  const live = { ...listed, h: '', t: `${previews}/a/ab/Old_mill.jpg/330px-Old_mill.jpg` };
  assert.equal(photoUrl(live, 1280), `${previews}/a/ab/Old_mill.jpg/1280px-Old_mill.jpg`);
  assert.equal(photoUrl({ ...live, w: 1000 }, 1280), `${originals}/a/ab/Old_mill.jpg`);
  const tiff = { ...live, w: 1000, t: `${previews}/a/ab/Plan.tif/lossy-page1-330px-Plan.tif.jpg` };
  assert.equal(photoUrl(tiff, 1280), `${previews}/a/ab/Plan.tif/lossy-page1-960px-Plan.tif.jpg`);
  const tiny = { ...live, w: 300, t: `${originals}/a/ab/Sign.png` };
  assert.equal(photoUrl(tiny, 500), `${originals}/a/ab/Sign.png`);
  assert.equal(oddAddress('Old mill.jpg', `${previews}/${hashOf('Old mill.jpg')[0]}/${hashOf('Old mill.jpg')}/Old_mill.jpg/330px-Old_mill.jpg?x=1`), undefined);
});

test('whole buildings come before maps, plaques and emblems', () => {
  const files = ['Kaart van Delft', 'Plaque on the Waag', 'Captured flag', 'Interior of the Waag'].map((f) => ({ f: `${f}.jpg`, w: 2000, x: 1400 }));
  const views = ['Ansichtkaart Delft 1910', "Bird's-eye view of Delft", 'Innenstadt', "Waag, 's-Gravenhage"].map((f) => ({ f: `${f}.jpg`, w: 2000, x: 1400 }));
  assert.deepEqual(choose([...files, ...views], 'Category:Waag', 14), views);
  assert.equal(choose(files.slice(0, 2), 'Category:Waag', 14).length, 2, 'a poor picture is better than none');
  const shunned = ['München, Hitler', 'Malmedy Massacre', 'American Dead Carentan 1944'].map((f) => ({ f: `${f}.jpg`, w: 2000, x: 1400 }));
  assert.equal(choose(shunned, 'Category:1944', 14).length, 0, 'but some pictures never show');
});

test('what a picture shows counts for more than its name', () => {
  const at = { w: 2000, x: 1400 };
  const close = { f: 'House with a view of the street.jpg', ...at, s: 'd' }, whole = { f: 'Detail 12.jpg', ...at, s: 'b' };
  assert.deepEqual(choose([close, whole], 'Category:Waag', 14), [whole, close]);
  assert.equal(choose([close, whole, { ...whole, f: 'a.jpg' }, { ...whole, f: 'b.jpg' }], 'Category:Waag', 14).length, 4, 'close-ups stay, behind the buildings');
});

test('the image model leaves a picture out on a small doubt', () => {
  const model = { letters: ['b', 'd', 'i', 'n'], weights: [[4, 0], [0, 0], [0, 0], [0, 4]], bias: [0, -9, -9, 0], doubt: 0.3 };
  assert.equal(judge([9, 0], model), 'b');
  assert.equal(judge([1, 1], model), 'n', 'an even chance is not enough');
  assert.equal(judge([0, 0.1], model), 'n');
});

test('the list of looks is one line a picture, in a fixed order', () => {
  assert.equal(written({ 'b.jpg': 'n', 'a "b".jpg': 'B' }), '{\n"a \\"b\\".jpg": "B",\n"b.jpg": "n"\n}\n');
});

test('countries keep their near islands and lose the far ones, and Crimea is Ukrainian', () => {
  const { countries, drawn } = drawMap({ covered: ['NO', 'ES', 'FR', 'UA', 'RU'], pairs: [] });
  const [, north] = project([25.8, 71.2]), [, south] = project([-5.6, 36]), [corsica] = project([9.5, 42]), [, yalta] = project([34.1, 44.5]);
  assert.ok(Math.abs(countries.NO.box[1] - north) < 12, 'Norway ends at the North Cape, without Svalbard');
  assert.ok(countries.ES.box[3] - south < 70, 'Spain ends at Tarifa and Melilla, without the Canary Islands');
  assert.ok(countries.RU.box[0] < project([21, 54.7])[0], 'Russia keeps Kaliningrad');
  assert.ok(countries.FR.box[2] >= corsica - 5, 'France keeps Corsica');
  assert.ok(countries.UA.box[3] >= yalta - 5, 'Ukraine reaches the south coast of Crimea');
  assert.ok(countries.NO.box[1] > drawn[1] + 300 && countries.ES.box[3] < drawn[3] - 300, 'there is land and sea to spare on every side');
});

test('far islands are drawn, all of their group, where a building of the library stands', () => {
  const teide = project([-16.6, 28.3]), without = drawMap({ covered: ['ES'], pairs: [] }).countries.ES, withPlace = drawMap({ covered: ['ES'], pairs: [], towns: [['La Laguna', ...teide, 'ES']] }).countries.ES;
  const parts = (c) => c.d.match(/M/g).length;
  assert.ok(parts(withPlace) >= parts(without) + 6, 'the Canary Islands are there');
  assert.deepEqual(withPlace.box, without.box, 'the country is shown as large as before');
});

test('a front whose places lie far apart gets an outline for each group of them', () => {
  const near = [[0, 0], [10, 0], [20, 0], [10, 10], [0, 10], [20, 10]], far = near.map(([x, y]) => [x + 100, y]), outlines = (points) => zoneShape(points).d.match(/M/g).length;
  assert.equal(outlines(near), 1);
  assert.equal(outlines([...near, ...far]), 2);
  assert.equal(outlines([...near, [70, 0], [72, 0]]), 1, 'two strays stay with the rest');
  assert.deepEqual(zoneShape([...near, ...far]).box, [zoneShape(near).box[0], zoneShape(near).box[1], zoneShape(far).box[2], zoneShape(far).box[3]]);
});

test('a drawing is repeatable and closed', () => {
  const a = draw('row n=3 s=4 roof=neck wall=brick top=tile', 'x');
  assert.equal(a, draw('row n=3 s=4 roof=neck wall=brick top=tile', 'x'));
  assert.match(a, /<\/svg>$/);
});

test('nothing in a drawing hovers', () => {
  const lines = JSON.parse(readFileSync(new URL('../../config/drawings.json', import.meta.url), 'utf8'));
  assert.deepEqual(Object.entries(lines).flatMap(([key, line]) => floating(line, key).map((f) => `${key}: a ${f.name} hangs ${f.gap.toFixed(1)} m above what is under it`)), []);
  assert.equal(floating('house w=10 d=8 s=2 roof=flat; tower x=10 y=2 z=3 w=4 h=12').length, 1, 'a tower one storey up is caught');
  assert.equal(floating('house w=10 d=8 s=2 roof=flat; tower x=3 y=2 z=6 w=4 h=6').length, 0, 'a tower on a roof is fine');
});

test('what stands in front is painted in front', () => {
  const lines = JSON.parse(readFileSync(new URL('../../config/drawings.json', import.meta.url), 'utf8'));
  assert.deepEqual(Object.entries(lines).flatMap(([key, line]) => covered(line, key).map((c) => `${key}: objects ${c.parts.join(' and ')} are painted in the wrong order`)), []);
});

test('a word the drawing tool does not know is an error, not a silent gap', () => {
  assert.throws(() => draw('castle w=9'), /Unknown object "castle"/);
  assert.throws(() => draw('house roof=hat'), /Unknown roof "hat"/);
  assert.throws(() => draw('house wall=plaid'), /Unknown colour "plaid"/);
  assert.throws(() => draw('house win=porthole'), /Unknown window "porthole"/);
});

test('an entry without a line still gets a whole building', () => {
  for (const look of ['Brick houses with a stepped gable and a church tower with an onion dome on a canal quay', 'A thatched, whitewashed house', 'A flat-topped concrete block with a tower', '']) for (const category of ['Urban residential', 'Rural vernacular', 'Industrial']) {
    const line = standIn({ category, at_a_glance: look, f04_silhouette_roof: '', f05_facade: '', palette: '' });
    assert.deepEqual(floating(line), [], line);
    assert.doesNotMatch(draw(line), /NaN|undefined/, line);
  }
});

describe('search and filters', () => {
  let index; let words; let first;
  before(() => {
    const site = build();
    index = site.index;
    words = unpack(JSON.parse(readFileSync(`${site.out}/search.json`, 'utf8')));
    first = (q) => { const { score } = search(index, words, q); return [...score].sort((a, b) => b[1] - a[1] || a[0] - b[0]).map(([i]) => index.entries[i]); };
  });
  test('finds names, local terms, towns and materials, with or without accents', () => {
    assert.equal(first('grachtenpand')[0].id, 'r1-nl-1');
    assert.ok(first('gdansk').some((e) => e.iso.includes('PL')));
    assert.ok(first('Bergün').some((e) => e.code === 'CH-7') && first('bergun').some((e) => e.code === 'CH-7'));
    assert.ok(first('thatch').length > 5);
    assert.equal(first('zzzz').length, 0);
  });
  test('lists the matching real buildings', () => {
    assert.ok(search(index, words, 'hotel tassel').buildings.some((b) => /Tassel/.test(b.name)));
  });
  test('needs every word', () => assert.ok(first('amsterdam brick').length <= first('amsterdam').length));
  test('works on names alone while the word list loads', () => assert.ok(search(index, undefined, 'canal house').score.size > 0));
  test('puts a typing mistake right', () => {
    assert.equal(didYouMean(index, words, 'amsterdm'), 'Amsterdam');
    assert.equal(didYouMean(index, words, 'Copenhagne'), 'Copenhagen');
    assert.equal(didYouMean(index, words, 'half-timbred denmark'), 'half timbered denmark');
    assert.equal(didYouMean(index, words, 'qqqqqqqq'), null);
    assert.equal(didYouMean(index, words, 'xyz'), null);
  });
  test('counts the letters between two words', () => {
    assert.equal(distance('gdansk', 'gdansk', 2), 0);
    assert.equal(distance('gdnask', 'gdansk', 1), 1); // two letters swapped are one mistake
    assert.equal(distance('riga', 'riva', 1), 1);
    assert.equal(distance('riga', 'roma', 1), Infinity);
  });
  test('a query survives its address', () => {
    const q = readQuery('?q=brick%20gable&cat=urban,village&era=1&place=nl&kit=tall&run=1&conf=High&pick=1&sort=old');
    assert.deepEqual(readQuery(writeQuery(q)), q);
  });
  test('filters agree with the data', () => {
    const count = (text) => index.entries.filter((e, i) => passes(e, i, readQuery(text).on, index)).length;
    const all = index.entries;
    assert.equal(count(''), all.length);
    assert.equal(count('?run=4'), index.runs.find((r) => r.run === 4).entries);
    assert.equal(count('?cat=village'), all.filter((e) => e.cat === 'village').length);
    assert.equal(count('?pick=1'), all.filter((e) => e.rank).length);
    assert.equal(count('?run=1,2') + count(`?run=${index.runs.map((r) => r.run).filter((n) => n > 2)}`), all.length);
  });
});

describe('a picture that two buildings link to', () => {
  const page = (t, ...files) => ({ t, f: files.map((f) => ({ f })) });
  const of = (file, ...examples) => owners(examples, commonWords([])).get(file).n;
  test('belongs to the one that links to it by its own name', () => {
    assert.equal(of('Well.jpg', { n: 'Mill, Lede', p: [page('Category:Lede', 'Well.jpg')] }, { n: 'Farm, Lede', p: [page('File:Well.jpg', 'Well.jpg')] }), 'Farm, Lede');
  });
  test('belongs to the one named in its file name', () => {
    const both = () => [page('Category:Cule', 'Cula Duca.jpg', 'Kalno g. 4.jpg')];
    assert.equal(of('Cula Duca.jpg', { n: 'Cula Greceanu, Maldaresti', p: both() }, { n: 'Cula Duca, Maldaresti', p: both() }), 'Cula Duca, Maldaresti');
    assert.equal(of('Kalno g. 4.jpg', { n: 'Villa Elisabeth, Kalno g. 5', p: both() }, { n: 'Villa Hubertus, Kalno g. 4', p: both() }), 'Villa Hubertus, Kalno g. 4');
  });
  test('a house number without its street says nothing', () => {
    const both = () => [page('Category:Lviv', '2 Hlibova.jpg')];
    assert.equal(of('2 Hlibova.jpg', { n: 'Bank, Ruska 20, Lviv', p: both() }, { n: 'Dormitory, Ozarkevycha 2, Lviv', p: both() }), 'Bank, Ruska 20, Lviv');
  });
  test('belongs to the one with the much smaller category, or else to the first', () => {
    const wide = { n: 'Prosper, Bottrop', p: [page('Category:Pit towers', 'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg')] };
    assert.equal(of('a.jpg', wide, { n: 'Tiefbau, Bochum', p: [page('Category:Tiefbau', 'a.jpg', 'b.jpg')] }), 'Tiefbau, Bochum');
    assert.equal(of('a.jpg', wide, { n: 'Carl, Essen', p: [page('Category:Essen', 'a.jpg', 'b.jpg', 'e.jpg')] }), 'Prosper, Bottrop');
  });
});
