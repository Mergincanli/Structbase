# Run 1 writer brief: North Sea and West building styles

This brief is shared by every writer of the Run 1 report. Your own task message says which chapter is yours and which files to read. Read this whole file before you write. Where this brief differs from the general report-writing instructions you were asked to read, this brief wins on structure; keep those instructions' rules on accuracy, sourcing and clear writing.

## Who the report is for

Musti, a game designer making a stylised, hand-painted "living comic" game set in an alt-history dieselpunk European city world. The report is a reference library of real building styles, so that only what does not already exist gets generated. Each style becomes a Nano Banana 3 concept sheet (an image model) and then a modular Blender kit built by Astra (an agent) for Unreal Engine 5.9. The kit grid is **400 cm bays, 350 cm storeys, 40 cm walls**. Musti's target scene is a mixed town: a red-brick sawtooth factory, a corner building with a green copper mansard roof, brick and stucco townhouses, and setts with tram rails. Musti is not an architectural historian: give the correct local term once, in italics, with a plain-English gloss, then use plain words.

## Musti's rules (binding)

1. Cite a source for every factual claim.
2. Include only links that were actually opened during research. The only exceptions are Google Maps and Google Images search links, which a script builds from names (see "Link placeholders").
3. Say plainly when something is not documented online, and flag it as something Musti should research on the street or in an archive.
4. Never pad or invent. A short, sourced field beats a full, guessed one.
5. Distinguish a style from a building type. A style has a look a kit can be built from and appears in several building types; a belfry, a windmill or a market hall is a building type, which can be a signature piece inside a style.
6. Era (Musti, 16 December 2026; full text in `/mnt/project-files/research/runs-1-3-rules.md`): no post-1945 buildings or post-war reconstruction, no International Style white-box or glass-curtain modernism, no Brutalism, Plattenbau or contemporary buildings. Expressive, civic, interwar and industrial architecture of 1870 to 1939 is explicitly in and gets strong treatment: never filter it out as "modernism". Where an example was rebuilt after 1945 (or after 1918), say so in the example and describe the pre-war state only as far as sources allow.
7. Visual-first and game-practical: spend the words on silhouette, roof shape and pitch, wall materials and trim, window and door proportions against the 400 × 350 cm grid, colour palette and signature street furniture. Skip history, biographies and trivia that do not change how a building or a street looks.
8. Every art prompt keeps flags and insignia blank or blurred.
9. Nobody has looked at any photograph. Commons links were checked by caption and metadata only. Never describe what a picture shows; say what its caption, file name or category says.

## Where the research is

Notes folder: `/home/claude/research_notes/North Sea and West building styles/`

| File | What it holds |
|---|---|
| `netherlands.md`, `netherlands_r2.md` | Netherlands, round 1 and round 2 (round 2 also covers NLBE-1, NLDE-1, NLDE-2) |
| `belgium_luxembourg.md`, `belgium_luxembourg_r2.md` | Belgium and Luxembourg (round 2 also BELU-1, LUDE-1) |
| `france_north_east.md`, `france_north_east_r2.md` | France north and east (round 2 also BEFR-1, FRDE-1 to FRDE-3) |
| `france_west_south.md`, `france_west_south_r2.md` | France west and south (round 2 also FRCH-1, FRIT-1, FRES-1, FRMC-1, SP-2, SP-3) |
| `denmark.md`, `denmark_r2.md` | Denmark (round 2 also DKDE-1, DKDE-2, SP-4) |
| `industrial.md`, `industrial_r2.md` | Every industrial and infrastructure entry: NL-8, BE-8, LU-3, FR-8, DK-8, NLDE-3, BEFR-2, LUFR-1, SP-1 |
| `commons_verified.md` | Wikimedia Commons categories and files checked through the Commons API, by style code |
| `run4_opened_links.md` | Every link opened during Run 4, so that Run 4 sources you reuse pass the link check |

Also useful: `/mnt/project-files/research/run-1/run1_style_list.md` (the fixed list, with each code's round-1 source code, for example NL-6 came from NL-02; read it first) and Run 4's common chapter `/mnt/project-files/research/run-4/parts/02_common.md` (period street furniture, signs, lamps and paving by country, with citations), which you may reuse for the "Street furniture" line.

How the notes work:
- Round-1 files use round-1 codes (NL-01, FN-02, IN-NL-1 and so on); round-2 files use the final codes. Map them with `run1_style_list.md`.
- Round-2 files hold only new facts and settle conflicts. Where the two rounds disagree, round 2 wins unless it says otherwise. Read each round-2 file's opening verdicts and conflicts first.
- Every notes file ends with "LINK LOG — OPENED" and "LINK LOG — NOT OPENED". **You may only use URLs from OPENED sections.** Never use a URL from a NOT OPENED section, never build or repair a URL yourself, and never cite from memory.
- "(as relayed by the fetch tool)" or "(fetch)" means the page was read through a tool that returns a model's summary, so wording and figures may be slightly off; the method chapter warns the reader once, so you need not repeat it, except for figures the notes call doubtful: flag those in place with "(doubtful figure, check)".
- "Inference:" marks a researcher's own reasoning from sourced figures. You may use it, labelled as an estimate, with the arithmetic shown once.
- "[unsourced, verify]" is a researcher's memory: never use it as a fact; you may list it under "Not documented online".
- The files are large. Work one style at a time: find its sections with `grep -n '^#' <file>`, read those line ranges from both rounds (and from `industrial*.md` for industrial codes), write that entry to disk, then move on. Append as you go so nothing is lost.

## Chapter template (strict: a script parses it)

Use exactly these headings in this order. Never use a single `#`. Do not add other `###` or `####` headings inside an entry. Field headings are `####` with the number and the exact words below.

```
## <Country, or "Shared styles: <group title>", or "Local spotlights">

<One short paragraph: which styles follow and how they spread across urban or civic, regional or vernacular, and 1870–1939 expressive or industrial.>

| Code | Style | Category | Silhouette in one line | Real storey vs 350 cm | Confidence |
|---|---|---|---|---|---|
| ... one row per entry in this chapter ... |

### <CODE> · <English name> (<local term>)

**Category:** <one of: Urban or civic · Regional or vernacular · Expressive 1870–1939 · Industrial or infrastructure 1870–1939>
**At a glance:** <one sentence: the silhouette and what makes it unmistakable.>

#### 1. Name and local term
#### 2. Regions and period
#### 3. Building types
#### 4. Silhouette and roof
#### 5. Facade
#### 6. Signature details
#### 7. Typical proportions
#### 8. Damaged and ruined look
#### 9. Weathering and vegetation
#### 10. Architects and builders
#### 11. Real examples
#### 12. Nano Banana 3 prompt
#### 13. Sources
#### 14. Confidence

### Considered and not given a slot: <Country or group>

### Not documented online: <Country or group>
```

Shared-style chapters use the same entry template; the heading names both sides, for example `### NLDE-1 · Low German hall house (Dutch *hallehuis*, German *Niederdeutsches Hallenhaus*)`, and field 2 says which side of the border has what. Group the entries by country pair, in the order your task message gives, with a bold line such as `**Netherlands and Germany**` before each pair's first entry. Shared chapters have no "Considered" section unless your task message asks for one.

The local spotlights chapter uses the same template, with every field kept short.

What goes in each field:

1. **Name and local term.** English name, local term or terms in italics with a gloss, other names in use. Then one sentence that starts "Style, not building type:" saying what makes it a style and which building types it covers (or, for an industrial or infrastructure archetype, which building type it is built around and why it earns a slot).
2. **Regions and period.** Where it is found (regions and typical towns) and when it was built, with the peak years. Note any war destruction and rebuilding that changes what survives.
3. **Building types.** Short bullets: the building types it appears in (row house, corner shop, villa, farmhouse, town hall, warehouse, factory, station and so on), each with one sourced detail where possible.
4. **Silhouette and roof.** Roof form, pitch in degrees where a source gives it, covering and colour, ridge direction to the street, dormers, chimneys, towers, gable shapes as seen against the sky. This is the most important field for the kit.
5. **Facade.** Wall materials and bond, render, trim, colours, window and door shapes, gables, storey count, ground-floor treatment (shopfront, plinth, cellar windows). End the field with one line: `**Palette:** <plain colour words, with documented paint names where the sources give them; say "reading of the sources" if you inferred it>.`
6. **Signature details.** The details that make it read at a glance, with the correct terms (gable stones, anchors, keystones, cartouches, oriels, shutters, cornices, ironwork, glazing bars, tiles, sgraffito). End the field with one line: `**Street furniture:** <signature street furniture for this style's streets, sourced; reuse Run 4's common chapter where it applies, with its citations; or "Not documented online for this style.">`
7. **Typical proportions.** Only numbers a source gives: storey or ceiling heights, bay widths (window-axis spacing), window and door sizes, wall thickness, plot widths, roof pitch, eaves and ridge heights, building depth. Then one line: `**Kit fit:** <how the real storey and bay compare with the 350 cm storey and 400 cm bay; if real storeys are much taller than 350 cm, say so and suggest a taller storey variant with a figure, labelled as an estimate with the arithmetic shown>.` If no numbers exist, write "No measured dimensions were found online for this style" and say where Musti could measure or look.
8. **Damaged and ruined look.** What fails first, what is exposed under the surface (brick core under render, timber frame under plaster, rubble-filled walls, iron frame, roof structure), how floors and roofs collapse, and documented war damage in 1914–18 or 1940–45 with places and dates where sources give them.
9. **Weathering and vegetation.** Copper patina, soot, salt, lichen and moss, ivy, wisteria, vines, limewash wear, rust, efflorescence, with sources.
10. **Architects and builders.** Named architects, builders and workshops, including local and regional ones, each with one example. Mark uncertain attributions "(attribution uncertain)".
11. **Real examples.** Two to four, in this exact shape:

```
- **<Building name or street and number>, <town> (<province, région or region>)**. <One or two sentences: why it shows this style, when and by whom it was built, and whether it survived or was rebuilt, with a citation.>
  - Maps: {{MAPS: <exact address or building name>, <town>}}
  - Commons: [Commons: <category or file title>](<URL from commons_verified.md>) (<what the check showed, for example "category, 240 files">)
  - Images: {{IMAGES: <style name> <town or building>}}
```

   A Commons link must be one listed in `commons_verified.md` for this building or style. You may give two, separated by " · ". If none is verified, write the line as `  - Commons: none verified. Look up yourself: search Wikimedia Commons for "<name>".`
12. **Nano Banana 3 prompt.** One paragraph of 110 to 170 words, written as a blockquote (start the line with `> `), no line breaks inside it. It must name the subject (one street corner, building or short row of this style, in a named real setting, as it stood in the 1930s), list eight to twelve concrete, sourced things to draw (silhouette and roof, materials, details, palette, street surface and furniture), name two or three things to leave out (for example post-war shopfronts, plastic windows, modern signs), and end with this sentence, word for word: "Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred."
13. **Sources.** A bullet list of the sources used for this entry, most important first, each as `- [<Publisher or site>: <page title>](<URL>): <what it supports>.` Prefer heritage registers (Rijksmonumentenregister, Inventaris Onroerend Erfgoed, Mérimée, the Danish and Luxembourg registers) and Commons; mark Wikipedia as Wikipedia.
14. **Confidence.** One line in exactly this form: `**Confidence: <High|Medium|Low>.** <One or two sentences saying which fields are solid and which are thin.>`

"Considered and not given a slot" holds one compact paragraph per candidate from the style list's "Considered, no slot" for your country, with its key sourced facts (silhouette, place, period) and the reason it has no slot; say "could be swapped in" where the style list says so. "Not documented online" is a bullet list of the gaps for your chapter, each with where Musti could look (archive, museum, book, local society, or "measure it on the street"), taken from the notes' "NOT FOUND ONLINE — LOOK UP YOURSELF" sections and from your own fields.

## Citations and style

- Cite inline, right after the claim, as a markdown link in round brackets: `The gables were tarred black ([Source name](https://...)).` One citation can cover a sentence or a bullet.
- When sources conflict, give both figures and their sources in one sentence. Do not pick silently.
- Full sentences in plain English. Short bullets with a bold lead-in (two to five words) inside fields 3 to 9, so Musti can skim. No em-dashes, no arrows. Sentence case in headings. Dates as "17 September 1944". Metric units, with the source's own unit in brackets when it is not metric (Amsterdam feet, Danish alen, Paris toises).
- Length: country entries 900 to 1,300 words each, shared entries 600 to 900, spotlights 300 to 500, not counting field 13. Do not repeat a fact in two fields.
- No executive summary, conclusion or table of contents in your chapter: the coordinator assembles the document.

## Link placeholders

Do not write Google links yourself. Write placeholders; a script expands them:
- `{{MAPS: Herengracht 168, Amsterdam}}` or `{{MAPS: Vleeshal, Grote Markt, Haarlem}}` becomes a Google Maps search link in the form Musti asked for (exact address or building name plus town, never coordinates).
- `{{IMAGES: Amsterdam School Het Schip Amsterdam}}` becomes a Google Images search link for the style name plus the place.
Use real names with their accents.

## Before you finish

Run the link check on your chapter file and fix every line it reports:

```
NOTES_DIR="/home/claude/research_notes/North Sea and West building styles" python3 /home/claude/tools/check_links.py <your chapter file>
```

It must report "0 not in any opened log". A rejected URL was not opened: remove that link and either find the claim's real opened source in the notes or move the claim to "Not documented online". Do not change the script or the notes. Then check the structure: every entry has the `**Category:**` and `**At a glance:**` lines and all 14 field headings in order, and field 12 ends with the style sentence word for word.

Report back in under 250 words: the file path, word count, the link-check result line, which entries or fields are thin and why, any example that turned out to be rebuilt after 1945, and any conflict between sources the coordinator should know about. The coordinator reads this, not Musti.
