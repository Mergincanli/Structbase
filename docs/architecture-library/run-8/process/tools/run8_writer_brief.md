# Run 8 writer brief: building styles of Turkey, 1905 to 1935

Shared by every writer of the Run 8 report. Your task message says which entries are yours. Read this whole file before you write.

## Who the report is for

The owner of this library is a game designer with Turkish roots, making a stylised, hand-painted "living comic" game set in an alt-history dieselpunk city world. The report is a reference library of real building styles. Each style becomes an image-model concept sheet and then a modular Blender kit for Unreal Engine 5.9. The kit grid is **400 cm bays, 350 cm storeys, 40 cm walls**. The owner knows Turkey well and wants solid, sourced results from Turkish archives and theses, and is put off by dense walls of text: short bullets with a bold lead-in, the correct Turkish term once in italics with a plain-English gloss, then plain words. The owner is not an architectural historian.

**Never write the owner's name and never address the owner** ("you could measure"): the pages are public. Write "worth measuring on the street" or "look it up in …".

## Rules (binding)

1. Cite a source for every factual claim.
2. Only links that were actually opened during research. The only exceptions are the Google Maps and Google Images links, which a script builds from placeholders.
3. Say plainly when something is not documented online, and say where to look.
4. Never pad or invent. A short, sourced field beats a full, guessed one.
5. A style is not a building type (field 1 says which it is).
6. Period: **1905 to 1935, as the streets stood then.** A regional type counts when it was still being built or was the normal street picture in those years; say so when the dated examples are older. Nothing after 1935 except where the entry says so (a building begun by 1935). Plain white modernism is out; Art Deco, heavy stone state buildings and brick or concrete factories are in.
7. Do not repeat Runs 1 to 7; point to an entry in plain text by its code only where it really helps, never by link.
8. Visual-first and game-practical. Skip history and biography that does not change how a building or a street looks.
9. Keep flags and insignia blank or blurred; never name an emblem as something to draw. Crescent and star, imperial monograms, coats of arms, slogans, statues and portraits of leaders become "a blank panel" or "a blank relief field".
10. **Neutral on history.** Many of these houses were built or lived in by Greek, Armenian, Jewish, Levantine, Kurdish, Assyrian and Russian people. Say so in one plain clause when the source says it and it helps to understand the look, with the source's words. No politics, no blame, no euphemism that hides who built a house. Mention wars, fires, earthquakes and the 1923 exchange of populations only where they change what stood in the street.
11. **The word "prompt" may stand only in the heading of field 12.** The app hides everything about image prompts from visitors, so no other field may mention a prompt, a concept sheet, Nano Banana or Astra: write "leave the panel blank", never "tell the prompt to leave it blank".
12. Say "listed" when a register lists a building. Say "still standing" only when a source says so.
13. **Photographs were looked at.** `photo_notes.md` says what small pictures on Wikimedia Commons show. Use it for colours, storey counts and outlines, and cite the category page: `mustard-yellow render today, as photographs show ([Commons: Ankara Palas](https://...))`. Copy the link from `photo_notes.md`. Say "today" for colours. A photograph never proves a date, an architect or a size.

## Where the research is

Folder: `/home/claude/structbase/docs/architecture-library/run-8/research-notes/`.

- The fixed list, with the round-1 and round-2 source of every entry: `../process/run8_style_list.md`. Its codes, names and order are final.
- **Round 2 (files ending in `_r2.md`) wins over round 1** where they disagree, unless it says otherwise. Start from its "Kit numbers" and "Examples to use" for your entry, then read round 1 for silhouette, façade, details, damage, weathering and architects.
- `photo_notes.md`: what the photographs show.
- `commons_verified.md`: **the final example names of every entry, in order.** Use exactly these names and all of them.
- Street furniture: sections "STREET FURNITURE" in the round-2 files (Istanbul in `istanbul_r2.md`, Ankara and İzmir in `ankara_izmir_r2.md`, the north-east in `northeast_r2.md`, the south in `south_r2.md`, stations in `rail_industry_r2.md`) and in round 1.

How the notes work:
- **You may only use URLs from "LINK LOG — OPENED" sections.** Never build or repair a URL, never cite from memory. Leave out pages of kulturenvanteri.com even if a log lists them.
- "Inference:" marks a researcher's reasoning from sourced figures: usable if labelled as an estimate, with the arithmetic shown once. "[unsourced, verify]" is never a fact; it may go into the "not documented" list.
- Work one entry at a time: find its sections with `grep -n '^#' <file>`, read them from both rounds, write that entry's file to disk, then move on.

## Cautions that came out of the research (obey them)

- **TR-1:** no window sizes exist for this style; borrow nothing without saying so. Ministry-type storeys are 400 to 450 cm.
- **TR-2:** Muradiye Han is the kit model. Ceilings are clear heights, not floor to floor.
- **TR-3:** Istanbul and Ankara are joined in one entry; say which figure belongs to which city.
- **TR-5:** Hıdiv Kasrı, Perili Köşk and Bulgur Palas are masonry: neighbours, not examples.
- **TR-6:** a type that carried over from the 1890s; no example has an exact year after 1905. Say so in field 2 and in field 14.
- **TR-7:** three examples are dated in the period; bay and window sizes are thin.
- **TR-8:** no measurements exist; borrow from TR-2 and say so. Do not print a date for Çatalkaya Han, Yeni Kavaflar Çarşısı, Atlas Hotel, the fire station or the Gazi school.
- **TR-9:** use the three visible rules that separate Art Deco from a plain 1930s flat. Pertev Apartmanı is undated in our sources.
- **TR-10:** the Commons categories "Court of Cassation" and "Court of Accounts" show later buildings: do not use them. Variant A has a hidden roof, variant B (Egli's schools) a tiled one.
- **TR-11:** Enver Soylu Evi in Denizli (1923) is the kit model.
- **TR-12:** "a type that went on": two examples date from the period.
- **TR-13:** nothing after 1911. **TR-14:** the dated examples are public buildings; Gazi Köşkü is centuries older, so it is out.
- **TR-15:** title "Kars and Ardahan". **TR-16:** the Priest's House in Germir is of 1878, too old.
- **TR-17:** no house has both an address and a year after 1905: say so.
- **TR-18:** most examples were destroyed or damaged on 6 February 2023. The Assembly building and Adalı Mansion are reconstructions, reopened 27 December 2025. Say it in the examples and in field 8.
- **TR-19:** not only the Baghdad Railway: Balıkesir and Kırklareli belong to other companies.
- **TR-21:** the sugar factories are the variant. Hasanpaşa and İzmir gasworks (19th century) are parents only.
- **TR-23:** Kayseri was finished in 1935; Nazilli was begun in 1935 and finished in 1937: say so.
- **TR-24:** oil and soap works, with the İzmir flour mill as the tall variant. No tobacco warehouse.

## File per entry (strict: scripts parse it)

Write one file per entry: `/home/claude/structbase/docs/architecture-library/run-8/process/parts/entries/TR-<n>.md`. The first line is a comment with the overview row, the last block a comment with the gaps:

```
<!-- row: | TR-<n> | <English name> | <Category> | <silhouette in one line> | <real storey vs 350 cm, short> | <High|Medium|Low> | -->
### TR-<n> · <English name> (<*Turkish term*>)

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

<!-- notdoc:
- <gap 1>: <where to look>
- <gap 2>: <where to look>
-->
```

Use exactly these headings in this order, no others, never a single `#`. The category letters in the style list: U Urban or civic, V Regional or vernacular, X Expressive 1870–1939, I Industrial or infrastructure 1870–1939. The category line uses the full words. The overview row's cells hold no `|` and no link.

What goes in each field:

1. **Name and local term.** English name, Turkish terms in italics with a gloss, other names in use. Then one sentence that starts "Style, not building type:" saying what makes it a style and which building types it covers (or, for an industrial archetype, which building type it is built around and why it earns a slot).
2. **Regions and period.** Regions and typical towns; when built, with the peak years inside 1905 to 1935. Fires, wars and earthquakes that changed what survives (for example Istanbul's fires of 1911 and 1918, İzmir's fire of September 1922, the Erzurum fighting of 1916 to 1918, the earthquakes of 6 February 2023), if sourced.
3. **Building types.** Short bullets, each with one sourced detail where possible.
4. **Silhouette and roof.** Roof form, pitch in degrees where a source gives it, covering and colour, ridge direction to the street, eaves depth, domes, towers, chimneys, parapets as seen against the sky. The most important field for the kit.
5. **Facade.** Wall materials, render, trim, colours, window and door shapes, storey count, ground floor (shopfront, arcade, plinth, cellar windows). End with one line: `**Palette:** <plain colour words, with documented paint names or hex values where the sources give them; say "from photographs" or "reading of the sources" where that is the basis>.`
6. **Signature details.** What makes it read at a glance, with the correct terms (*cumba* bay, *saçak* eaves, *çini* tile panels, *mukarnas* stalactite capitals, *eyvan*, *kafes* lattice, *muşabak*, *hayat*, *cihannüma* and so on, only where a source uses them). End with one line: `**Street furniture:** <what stood in this style's streets, sourced; or "Not documented online for this style.">`
7. **Typical proportions.** Only numbers a source gives: storey or ceiling heights, bay widths, window and door sizes, wall thickness, plot widths, pitch, eaves, depth, legal limits. Bullets, or one small table. Then one line: `**Kit fit:** <how the real storey and bay compare with the 350 cm storey and 400 cm bay; if real storeys are much taller or lower than 350 cm, say so and suggest a variant with a figure, labelled as an estimate with the arithmetic shown>.` If no numbers exist, write "No measured dimensions were found online for this style" and say where to look.
8. **Damaged and ruined look.** What fails first, what is exposed under the surface, how floors and roofs collapse, documented damage with places and dates; name the ruin model from the notes if there is one.
9. **Weathering and vegetation.** Only sourced or seen in photographs.
10. **Architects and builders.** Named people, each with one example. Mark uncertain attributions "(attribution uncertain)".
11. **Real examples.** All the names from `commons_verified.md`, in that order, in this exact shape:

```
- **<exact name from commons_verified.md>**. <One or two sentences: why it shows this style, when and by whom it was built, and its state today or what happened to it, with a citation.>
  - Maps: {{MAPS: <building name or address>, <town>, Turkey}}
  - Commons: {{COMMONS}}
  - Images: {{IMAGES: <building name> <town>}}
```

   Write the Commons line exactly as shown: a script fills it. Never write a Commons link in this field's Commons line yourself. No brackets inside a MAPS placeholder. A stand-in (built before 1905, or undated) says so in its first words: "Stand-in, 1901."
12. **Nano Banana 3 prompt.** One paragraph of 110 to 170 words, as a blockquote (start the line with `> `), no line breaks inside it. It names the subject (one street corner, building or short row of this style, in a named real setting, in a year between 1905 and 1935), lists eight to twelve concrete things to draw that fields 4 to 7 of the same entry source (silhouette and roof, materials, details, palette, street surface and furniture), names two or three things to leave out (for example later storeys, plastic windows, modern signs), and ends with this sentence, word for word: "Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred."
13. **Sources.** A bullet list of the sources used for this entry, most important first, each as `- [<Publisher or author, year: page title>](<URL>): <what it supports>.` Theses and journal articles first, then heritage boards and municipalities, then Commons; mark Wikipedia as Wikipedia.
14. **Confidence.** One line in exactly this form: `**Confidence: <High|Medium|Low>.** <One or two sentences saying which fields are solid and which are thin.>`

## Citations and style

- Cite inline, right after the claim, as a markdown link in round brackets with a readable label: `([Karahan 2007, Muradiye Han](https://...))`. One citation can cover a sentence or a bullet. Copy it from the same line of the notes as the fact.
- When sources conflict, give both figures and their sources in one sentence.
- Full sentences in plain English. Short bullets with a bold lead-in (two to five words) inside fields 3 to 10. No em-dashes, no arrows. Sentence case. Dates as "2 January 1925". Metric units.
- Turkish spelling with its letters (ç, ğ, ı, İ, ö, ş, ü). Town names: Istanbul, İzmir, Ankara, Diyarbakır and so on, as in `commons_verified.md`.
- Length: 1,000 to 1,400 words per entry, not counting field 13. Shorter is fine where the evidence is thin. Do not repeat a fact in two fields.

## Errors that fact checks found in earlier runs (do not repeat them)

- A caution in the notes ("one source", "one house only", "Inference") was dropped, so an estimate read like a measurement.
- A figure was tied to the wrong building or town, or to a page the notes do not credit with it.
- Clear room height was used as floor-to-floor height. Say which it is.
- Two different walls, wings or towers were merged into one; "the tallest", "the first" or "most" was read into a sentence that does not say it.
- Field 12 contradicted fields 4 to 7 (storey count, wall material, colours), or mixed details of several towns in one named street. Keep field 12 to one real place.
- "Kit fit" sums were wrong. Recompute each one.

## Before you finish

Run `python3 /home/claude/structbase/docs/architecture-library/run-8/process/tools/check_links.py <your entry files>` and fix every line it reports. It must report "0 not in any opened log" and "0 Google links in the wrong form". A rejected URL was not opened: remove it, and either find the claim's real opened source in the notes or move the claim to the gaps. Then run `python3 /home/claude/structbase/docs/architecture-library/run-8/process/tools/run8_assemble.py --check <your entry files>`, which checks the shape of each file, and fix what it reports. Do not change scripts or notes, run no git command, use no web tool, start no other agent.

Reply in under 200 words: files written with word counts, the two check lines, which entries or fields are thin, and any source conflict the coordinator should know about.
