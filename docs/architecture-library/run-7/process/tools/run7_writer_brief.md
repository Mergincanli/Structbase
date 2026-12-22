# Run 7 writer brief: building styles of Russia, Ukraine, Romania, Bulgaria and Serbia

Shared by every writer of the Run 7 report. Your task message says which chapter is yours and which files to read. Read this whole file before you write.

## Who the report is for

Musti, a game designer making a stylised, hand-painted "living comic" game set in an alt-history dieselpunk European city world. The report is a reference library of real building styles. Each style becomes a Nano Banana 3 concept sheet (an image model) and then a modular Blender kit built by Astra (an agent) for Unreal Engine 5.9. The kit grid is **400 cm bays, 350 cm storeys, 40 cm walls**. Musti's target scene is a mixed town: a red-brick sawtooth factory, a corner building with a green copper mansard roof, brick and stucco townhouses, and setts with tram rails. Musti is not an architectural historian and is put off by dense walls of text: short bullets with a bold lead-in, the correct local term once in italics with a plain-English gloss, then plain words.

## Musti's rules (binding)

1. Cite a source for every factual claim.
2. Only links that were actually opened during research. The only exceptions are the Google Maps and Google Images links, which a script builds from placeholders.
3. Say plainly when something is not documented online, and say where Musti could look.
4. Never pad or invent. A short, sourced field beats a full, guessed one.
5. A style is not a building type (field 1 says which it is).
6. Era: places as they looked in the late 1930s and early 1940s. No post-1945 buildings or reconstruction, no white-box or glass-curtain modernism, no Brutalism, no prefabricated slab housing. Expressive, civic, interwar and industrial architecture of 1870 to 1939 is in and gets strong treatment. Where an example was destroyed or rebuilt, say so in the example.
7. Do not repeat Runs 1 to 6; point to an entry in plain text by its code (for example "for Riga's timber streets, see Run 3's LV-2"), never by link.
8. Visual-first and game-practical. Skip history and biography that does not change how a building or a street looks.
9. Every art prompt keeps flags and insignia blank or blurred; never name an emblem.
10. **Politics.** Soviet, royal and authoritarian buildings are architecture here and nothing else. Never describe or name stars, hammers and sickles, coats of arms, slogans, statues of leaders or portraits as something to draw; write "a blank panel" or "a blank relief field" where one stood. Name states and occupations neutrally and only where they change what a building looks like.
11. **The word "prompt" may stand only in the heading of field 12.** The app hides everything about image prompts from visitors, so no other field may mention a prompt, a concept sheet, Nano Banana or Astra: write "leave the panel blank", never "tell the prompt to leave it blank".
12. Say "listed" when a register lists a building. Say "still standing" only when a source says so.
13. Nobody has looked at any photograph. Commons links were checked by title, file count and metadata only. Never describe what a picture shows.

## Where the research is

Folder: `/home/claude/run7/docs/architecture-library/run-7/research-notes/`.

- The fixed list, with the round-1 and round-2 source of every entry: `../process/run7_style_list.md`. **Its codes, names and order are final. Read its table "Old codes and final codes" first:** the notes use provisional codes.
- Round 1: one file per area. Round 2: the files ending in `_r2.md`. Gap pass, the last and most reliable where it covers an entry: the files beginning with `gap_`. The gap files also hold the street-furniture section for each country.

How the notes work:
- Where the rounds disagree, the gap notes win over round 2, and round 2 wins over round 1, unless they say otherwise. Start from the latest "Kit numbers" and "Examples to use".
- **You may only use URLs from "LINK LOG — OPENED" sections.** Never build or repair a URL, never cite from memory.
- "Inference:" marks a researcher's reasoning from sourced figures: usable if labelled as an estimate, with the arithmetic shown once. "[unsourced, verify]" is never a fact; it may go under "Not documented online".
- Figures marked doubtful get "(doubtful figure, check)" in place.
- Your sources for the examples are the latest "Examples to use" lists, in their order; an example marked destroyed, rebuilt or unconfirmed there is left out or flagged.
- Work one style at a time: find its sections with `grep -n '^#' <file>`, read them from both rounds, write that entry to disk, then move on.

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

Shared-style chapters use the same entry template; the heading names both sides' terms, in the form `### BGRS-1 · <English name> (Bulgarian *<term>*, Serbian *<term>*)` with the terms taken from the notes, and field 2 says which side of the border has what. Group the entries by country pair, in the order your task message gives, with a bold line such as `**Bulgaria and Serbia**` before each pair's first entry. Shared chapters have no "Considered" section unless your task message asks for one.

The local spotlights chapter uses the same template, with every field kept short.

What goes in each field:

1. **Name and local term.** English name, local term or terms in italics with a gloss, other names in use. Then one sentence that starts "Style, not building type:" saying what makes it a style and which building types it covers (or, for an industrial or infrastructure archetype, which building type it is built around and why it earns a slot).
2. **Regions and period.** Where it is found (regions and typical towns) and when it was built, with the peak years. Note any war destruction and rebuilding that changes what survives, and borders that moved (Lviv was Habsburg until 1918 and Polish between the wars; Chernivtsi and Transylvania Habsburg until 1918, Chernivtsi Romanian between the wars; Vojvodina Hungarian until 1918; Vyborg Finnish until 1940/44).
3. **Building types.** Short bullets: the building types it appears in (apartment house, corner shop, villa, farmhouse, manor, town hall, warehouse, market hall, colliery estate, station and so on), each with one sourced detail where possible.
4. **Silhouette and roof.** Roof form, pitch in degrees where a source gives it, covering and colour, ridge direction to the street, dormers, chimneys, towers, domes, gable shapes and attic parapets as seen against the sky. This is the most important field for the kit.
5. **Facade.** Wall materials and bond, render, trim, colours, window and door shapes, gables, storey count, ground-floor treatment (shopfront, arcade, plinth, cellar windows). End the field with one line: `**Palette:** <plain colour words, with documented paint names or hex values where the sources give them; say "reading of the sources" if you inferred it>.`
6. **Signature details.** The details that make it read at a glance, with the correct terms (*nalichniki* window surrounds, ogee gables, tented roofs, *chardak* and oriels, timber brackets, *kula* towers, "eyelid" dormers, trefoil arches, twisted columns, ribbon windows, stepped towers, water-tower tanks and so on). End the field with one line: `**Street furniture:** <signature street furniture for this style's streets, sourced from the Run 7 notes; or "Not documented online for this style.">`
7. **Typical proportions.** Only numbers a source gives: storey or ceiling heights, bay widths (window-axis spacing), window and door sizes, wall thickness, plot widths, roof pitch, eaves and ridge heights, building depth, building-code limits. Use the round-2 "Kit numbers" tables first. Then one line: `**Kit fit:** <how the real storey and bay compare with the 350 cm storey and 400 cm bay; if real storeys are much taller than 350 cm, say so and suggest a taller storey variant with a figure, labelled as an estimate with the arithmetic shown>.` If no numbers exist, write "No measured dimensions were found online for this style" and say where Musti could measure or look.
8. **Damaged and ruined look.** What fails first, what is exposed under the surface (brick core under render, log walls under clay or limewash, rubble-filled walls, iron or concrete frame, roof structure), how floors and roofs collapse, and documented war damage (1914–21, 1941–44, Belgrade in April 1941 and 1944, Bucharest in 1944) and, where a source says so, damage since 2022, with places and dates where sources give them.
9. **Weathering and vegetation.** Copper patina, soot, sandstone blackening, lichen and moss, ivy, vines, limewash wear, rust, efflorescence, with sources.
10. **Architects and builders.** Named architects, builders and workshops, including local and regional ones, each with one example. Mark uncertain attributions "(attribution uncertain)".
11. **Real examples.** Three or four (spotlights one or two), in this exact shape:

```
- **<Building name or street and number>, <town> (<region or country>)**. <One or two sentences: why it shows this style, when and by whom it was built, and whether it survived or was rebuilt, with a citation.>
  - Maps: {{MAPS: <exact address or building name>, <town>}}
  - Commons: {{COMMONS}}
  - Images: {{IMAGES: <style name> <town or building>}}
```

   **Write the Commons line exactly as shown, `  - Commons: {{COMMONS}}`:** a script fills it after the Commons check, matching on the bold example name. Never write a Commons link yourself. Spread the examples over different towns where the style is.
12. **Nano Banana 3 prompt.** One paragraph of 110 to 170 words, written as a blockquote (start the line with `> `), no line breaks inside it. It must name the subject (one street corner, building or short row of this style, in a named real setting, as it stood in the late 1930s, before wartime damage), list eight to twelve concrete, sourced things to draw (silhouette and roof, materials, details, palette, street surface and furniture), name two or three things to leave out (for example post-war reconstruction, plastic windows, modern signs), and end with this sentence, word for word: "Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred."
13. **Sources.** A bullet list of the sources used for this entry, most important first, each as `- [<Publisher or site>: <page title>](<URL>): <what it supports>.` Prefer heritage registers and inventories (the Russian and Ukrainian state registers, the Romanian LMI list, the Bulgarian NINKN register, the Serbian institutes for the protection of monuments), UNESCO and ICOMOS documents, and Commons; mark Wikipedia as Wikipedia.
14. **Confidence.** One line in exactly this form: `**Confidence: <High|Medium|Low>.** <One or two sentences saying which fields are solid and which are thin.>`

"Considered and not given a slot" holds one compact paragraph per candidate from the style list's "Considered and not given a slot" for your country, with its key sourced facts (silhouette, place, period) and the reason it has no slot; say "could be swapped in" where the style list says so, and say "not researched" where the style list says so instead of inventing facts. "Not documented online" is a bullet list of the gaps for your chapter, each with where Musti could look (archive, museum, book, local society, or "measure it on the street"), taken from the notes' "NOT FOUND ONLINE — LOOK UP YOURSELF" sections and from your own fields.

## Citations and style

- Cite inline, right after the claim, as a markdown link in round brackets: `The roofs were tiled in red beaver-tail tiles ([Source name](https://...)).` One citation can cover a sentence or a bullet.
- When sources conflict, give both figures and their sources in one sentence. Do not pick silently.
- Full sentences in plain English. Short bullets with a bold lead-in (two to five words) inside fields 3 to 9, so Musti can skim. No em-dashes, no arrows. Sentence case in headings. Dates as "2 January 1945". Metric units, with the source's own unit in brackets when it is not metric (for example *palmi*, *varas* or *arshins*).
- Transliterate Cyrillic once and consistently: Ukrainian names from Ukrainian (Kyiv, Kharkiv, Odesa, Lviv, Dnipro, Zaporizhzhia), Russian names from Russian, Bulgarian by the official streamlined system, Serbian in Latin script with its letters (č, ć, š, ž, đ). Romanian keeps ă, â, î, ș, ț. A local term may add the Cyrillic once in brackets.
- Length: country entries 900 to 1,200 words each, shared entries 700 to 1,000, spotlights 350 to 550, not counting field 13. Shorter is fine where the evidence is thin. Do not repeat a fact in two fields.
- No executive summary, conclusion or table of contents in your chapter: the coordinator assembles the document.

## Link placeholders

Do not write Google links yourself. Write placeholders; a script expands them:
- `{{MAPS: Rusakov Club, Moscow, Russia}}` or `{{MAPS: Balabanov House, Plovdiv, Bulgaria}}` becomes a Google Maps search link in the form Musti asked for (an exact address from the notes, or the building name plus town; never coordinates).
- `{{IMAGES: Plovdiv revival house Balabanov}}` becomes a Google Images search link for the style name plus the place.
Use real names with their accents.

- **The map.** The app pins each example by the town at the end of its name, so end every example name and every MAPS placeholder with the plain town name (`Rusakov Club, Moscow`), and the MAPS placeholder with the country too (`{{MAPS: Rusakov Club, Moscow, Russia}}`). No brackets inside a MAPS placeholder, and no brackets inside the bold example name. Use the common English town name (Moscow, Saint Petersburg, Kyiv, Bucharest, Belgrade, Sofia) in the example name and the MAPS placeholder, and today's country in its plain English name: Russia, Ukraine, Romania, Bulgaria, Serbia (never "USSR").

## Errors a fact check found in Run 6 (do not repeat them)

- A caution in the notes ("one source", "not clear whether the cornice is included", "one house only", "Inference") was dropped, so an estimate read like a measurement.
- A figure was tied to the wrong building or town, or to a page the notes do not credit with it. Copy the citation from the same line of the notes as the fact.
- Clear room height was used as floor to floor height. Say which it is.
- Two different walls, wings or towers were merged into one; "the tallest", "the first" or "most" was read into a sentence that does not say it.
- Field 12 contradicted fields 4 to 7 (storey count, order of balconies, wall material), or mixed details of several towns in one named street. Keep field 12 to one real place, and to details your own fields source for that place or for the type as a whole.
- "Kit fit" sums were wrong. Recompute each one.

## Before you finish

Run `python3 /home/claude/run7/docs/architecture-library/run-7/process/tools/check_links.py <your chapter file>` and fix every line it reports. It must report "0 not in any opened log" and "0 Google links in the wrong form". A rejected URL was not opened: remove it, and either find the claim's real opened source in the notes or move the claim to "Not documented online". Do not change scripts or notes, run no git command, use no web tool, start no other agent. Then check that every entry has the `**Category:**` and `**At a glance:**` lines and all 14 field headings in order, the `**Palette:**`, `**Street furniture:**` and `**Kit fit:**` lines, and a field 12 that ends with the style sentence word for word.

Reply in under 200 words: file path, word count, link-check line, which entries or fields are thin, any example destroyed or rebuilt, and any source conflict the coordinator should know about.
