import '../styles/about.css';
import type { Index } from '../data';
import { href } from '../router';
import { aiPrompts } from '../store';
import { Drawing, useTitle } from '../ui/bits';

const REPO = 'https://github.com/Mergincanli/Structbase';

export function About({ index }: { index: Index }) {
  useTitle('About');
  const prompts = aiPrompts.use(); // the research files hold them too
  const total = index.runs.reduce((n, r) => ({ entries: n.entries + r.entries, examples: n.examples + r.examples }), { entries: 0, examples: 0 });
  const photos = index.entries.filter((e) => e.ph).length;
  return (
    <main class="page about" id="main">
      <header class="about-head">
        <div>
          <h1>A field guide to building Europe</h1>
          <p>{total.entries} building styles and village types, {total.examples} real places to look at, gathered as references for the game Shamble Frontlines.</p>
        </div>
        <div class="about-row">{['r1-nl-1', 'r2-de-1', 'r3-pl-1', 'r4-nor-1'].filter((id) => index.entries.some((e) => e.id === id)).map((id) => <Drawing key={id} id={id} eager />)}</div>
      </header>

      <section>
        <h2>Three ways in</h2>
        <ul class="ways">
          <li><a href={href.atlas()}>The atlas</a><span>Click a country, a border ribbon, a spotlight or a 1944–45 front zone.</span></li>
          <li><a href={href.catalog()}>The catalog</a><span>Search by name, town, material or building, then filter.</span></li>
          <li><a href={href.board()}>The moodboard</a><span>Star five or six styles, compare them, export the shortlist.</span></li>
        </ul>
      </section>

      <section>
        <h2>The research</h2>
        <table>
          <thead><tr><th>Run</th><th>Covers</th><th class="num">Entries</th><th class="num">Real places</th><th>Published</th></tr></thead>
          <tbody>{index.runs.map((r) => (
            <tr key={r.run}><td><a href={href.catalog(`?run=${r.run}`)}>Run {r.run}</a></td><td>{r.title}</td><td class="num">{r.entries}</td><td class="num">{r.examples}</td><td>{r.date}</td></tr>
          ))}</tbody>
        </table>
        <p>Every line comes from {prompts ? <a href={`${REPO}/tree/main/docs/architecture-library`}>the research files on GitHub</a> : 'these runs'}. The Research tab of each sheet lists its sources.</p>
      </section>

      <section class="notes">
        <h2>What to trust, and what to check</h2>
        <dl>
          <dt>Photos</dt>
          <dd>They load from Wikimedia Commons, from categories the research checked by name, file count and date. Pictures without a building in them, and pictures taken indoors, were filtered out, though a stray one may be left. Some show a rebuilt or modern state. {photos > 0 ? `${photos} of ${total.entries} entries have at least one photo; the others show their drawing.` : ''}</dd>
          <dt>Drawings</dt>
          <dd>Each inked building is a sketch of the type, drawn by code from the entry’s description. It is not a survey of one house.</dd>
          <dt>Colours</dt>
          <dd>The swatches are approximate tones read from colour words in the text, not measured paint.</dd>
          <dt>Pins</dt>
          <dd>Pins stand on the town, not on the building. Where a village could not be found, its pin stands on the nearest listed town, and the building says so. The Google Maps button searches for the building by name.</dd>
          <dt>350 cm fit</dt>
          <dd>The class is read from the entry’s own fit note. “Not measured” means the research found no storey height.</dd>
        </dl>
      </section>

      <section class="notes">
        <h2>Credits</h2>
        <dl>
          <dt>Coast and borders</dt><dd><a href="https://www.naturalearthdata.com/">Natural Earth</a>, public domain. Today’s borders, also under the 1944–45 zones.</dd>
          <dt>Town positions</dt><dd><a href="https://www.geonames.org/">GeoNames</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</dd>
          <dt>Photographs</dt><dd>Their authors on <a href="https://commons.wikimedia.org/">Wikimedia Commons</a>. Open a photo to see its author and licence.</dd>
          <dt>Typefaces</dt><dd>Sofia Sans Extra Condensed and Alegreya Sans, both under the SIL Open Font License.</dd>
        </dl>
      </section>
    </main>
  );
}
