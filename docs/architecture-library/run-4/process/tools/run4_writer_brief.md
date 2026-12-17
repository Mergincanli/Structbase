# Run 4 writer brief: WW2 Western Front villages 1944–45

This brief is shared by every writer of the Run 4 report. Your own task message says which chapter is yours. Read this whole file before you write.

## Who the report is for

A game designer who is building a reference library of real building and village types. The library feeds two tools: Nano Banana 3 (an image model, for concept sheets) and Astra (an agent that builds modular Blender kits for Unreal Engine 5.9). The reader wants "the real places as they looked in the 1940s, not their modern rebuilt versions", with the atmosphere of Band of Brothers, Masters of the Air, Medal of Honor: Allied Assault and Spearhead, the early Call of Duty games, Hell Let Loose, Day of Defeat, Company of Heroes (first game and Ardennes Assault), and the family's country house in The Boy in the Striped Pyjamas. The reader is not an architectural historian: use the correct local term once, in italics, with a plain-English gloss, then plain words.

## The reader's rules (binding)

1. Cite a source for every factual claim.
2. Include only links that were actually opened during research. The only exceptions are Google Maps search links and Google Images search links, which are built from names by a script (see "Link placeholders").
3. Say plainly when something is not documented online, and flag it as something the reader should look up themselves.
4. Never pad or invent. A short, sourced field is better than a full, guessed one.
5. Where flags or insignia would appear in generated art, keep them blank or blurred. Every art prompt must say so.
6. No post-war buildings, no International Style white-box or glass-curtain modernism, no Brutalism, Plattenbau or contemporary buildings. Where a place was rebuilt after 1945, say so and describe the pre-war state only as far as sources allow. Expressive, civic, interwar and industrial architecture of 1870–1939 is explicitly in and must not be filtered out as "modernism" (rule refined by the reader on 16 December 2026; for Runs 1 to 3 see `/mnt/project-files/research/runs-1-3-rules.md`).

## Where the research is

Notes folder: `/home/claude/research_notes/WW2 Western Front village types/`

| File | What it holds |
|---|---|
| `normandy.md`, `normandy_pass2.md` | Normandy, first and second pass |
| `picardy_nord_pas_de_calais.md`, `france_north_east_pass2.md` (Region 2) | Picardy and Nord-Pas-de-Calais |
| `ardennes_belgium_luxembourg.md`, `ardennes_netherlands_pass2.md` (Part A) | Belgian and Luxembourg Ardennes |
| `southern_netherlands_arnhem.md`, `ardennes_netherlands_pass2.md` (Part B) | Southern Netherlands and Arnhem |
| `alsace_lorraine.md`, `france_north_east_pass2.md` (Region 1) | Alsace, Lorraine, Vosges |
| `rhineland.md`, `germany_pass2.md` (common section and Region 1) | German Rhineland |
| `bavaria.md`, `germany_pass2.md` (common section and Region 2) | Bavaria |
| `media_film_tv.md`, `media_games.md`, `media_pass2.md` | Media check |
| `streetscape_proportions.md`, `wartime_state.md`, `cross_cutting_pass2.md` | Cross-cutting: streets, furniture, proportions, damage, military dressing |
| `commons_verified.md` | 143 Wikimedia Commons categories and files with 1940s photos, checked through the Commons API |

How the notes work:
- Second-pass files hold only new facts and state where they correct the first pass. Where the two passes disagree, the second pass wins unless it says otherwise. Each second-pass file opens with verdicts and a conflicts list: read those first.
- Every notes file ends with "LINK LOG — OPENED" and "LINK LOG — NOT OPENED". **You may only use URLs from OPENED sections.** Never use a URL from a NOT OPENED section, never build or repair a URL yourself, and never cite from memory.
- Tags in the notes: "(fetch)", "fetch-relayed", "as relayed by the fetch tool" mean the page was read through a tool that returns a model's summary, so wording and figures may be slightly off. "(API)" or "read via Wikimedia API" means the article text was read directly. "[unsourced, verify]" means the researcher's own memory: do not use those as facts; you may list them under "Not documented online".
- Nobody looked at any photograph. Photo pages were checked by caption and metadata only. Never describe what a specific photograph shows; say what its caption or record says.
- The files are large. Do not try to hold everything at once. Work one type (or one topic) at a time: find its sections with `grep -n '^#' file`, read those line ranges from both passes, write that part of your chapter to disk, then move on. Append as you go so that nothing is lost.

## Final type list (decided; do not add, merge or rename)

Twenty village and town types, plus two country-house entries that sit outside the count of twenty.

| ID | Kind | Type name | Notes for the writer |
|---|---|---|---|
| NOR-1 | Village and market bourg | Cotentin hedgerow-and-marsh stone village and market bourg | Normandy type 1, widened per pass 2 to the inner Cotentin and Saint-Lô bocage and the bocage market bourgs (Périers, La Haye-du-Puits, Villers-Bocage, Aunay-sur-Odon). Marsh-edge earth-walled variant. |
| NOR-2 | Village | Caen-plain limestone village with closed farms | Normandy type 2, with three sub-variants: open Caen plain; hedged Bessin with manor-farms; open Argentan–Trun plain (Trun, Chambois, Saint-Lambert-sur-Dive). |
| NOR-3 | Village and bourg | Pays d'Auge half-timbered farmstead country and bourg | Normandy type 3. Falaise pocket villages are NOT here. |
| NPC-1 | Small town and countryside | Flemish brick town and drained plain | Picardy/NPdC type 1. |
| NPC-2 | Village | Boulonnais and Opal Coast stone-and-limewash village | Picardy/NPdC type 2. |
| ARD-1 | Village | Central Ardenne plateau farm hamlet and crossroads village (Bastogne perimeter) | Ardennes type 1. Carries the Luxembourg Éislek ridge village as a named variant (six distinguishing details from pass 2). |
| ARD-2 | Village and small town | East Cantons border farm village and plateau market town | Ardennes type 2. |
| ARD-3 | Small town | Gorge-and-bridge small town of the Ourthe, Amblève and Salm valleys | Ardennes type 3, with Malmedy. Carries the Luxembourg valley and castle towns (Clervaux, Wiltz and similar) as a named variant. |
| NL-1 | Village | Betuwe river-dike and levee village ("the Island") | Netherlands type 1. |
| NL-2 | Village | Veluwe-edge villa village (Oosterbeek, Wolfheze, Renkum) | Netherlands type 2, with the Arnhem bridge quarter as a short urban annex note. |
| NL-3 | Village | Brabant sand village on Hell's Highway and the Peel edge | Netherlands type 3. |
| ALS-1 | Village | Lorraine street-village with usoirs | Alsace-Lorraine type A. Low Vosges villages on the Lorraine side as a forest-valley setting variant. |
| ALS-2 | Village | Alsace wine village of the Vosges foothills | Alsace-Lorraine type B. |
| ALS-3 | Village and small town | Alsace plain and Outre-Forêt half-timbered courtyard-farm village, with Haguenau | Alsace-Lorraine type C. Haguenau as the town case. |
| RHL-1 | Village | North Eifel ridge-top street village (Hürtgen type), with the Monschau hedge country as a variant | Rhineland type 1. |
| RHL-2 | Village and small town | Brick farming village and small town of the Roer plain and Lower Rhine | Rhineland type 2. |
| RHL-3 | Small town | Middle Rhine and Ahr river town (Remagen, Erpel, Ahrweiler) | Rhineland type 4 in the notes. |
| RHL-CH | Country house | Rhineland moated country house (Rimburg, Merode, Moyland) | Rhineland type 3 in the notes. Outside the count of twenty. |
| BAV-1 | Small town and village | Franconian walled small town and barn-ringed village | Bavaria type A. |
| BAV-2 | Village | Upper Bavarian Alpine-foothill farm village and resort, with the Berchtesgaden pair-farm variant | Bavaria type B. |
| BAV-3 | Small town | Old Bavarian–Swabian river-terrace market town (Landsberg am Lech) | Bavaria type C. |
| BAV-CH | Country house | Bavarian country house: the Obersalzberg Landhaus compound and three wider variants | Bavaria type D. Outside the count of twenty. Variants: alpine Landhaus or villa; large private country house of 1907–39; noble Schloss or Gutshof. |

Considered and not given a slot (each gets one compact, sourced paragraph at the end of its region chapter, under the heading given in the template):
- Normandy: bocage hill town on a rock or ridge with a walled upper town (Saint-Lô, Vire, Mortain). Reason: no opened page gives its pre-war streets, so it could only be drawn as ruins.
- Picardy and Nord-Pas-de-Calais: Picard chalk-plateau farm village with the 1920s Reconstruction look (well researched; lost its slot only to the cap, because its 1944–45 fighting role is the smallest of the candidates and no reference work is set there); coal-basin mining town (industrial town, touched marginally in 1940).
- Netherlands: Zeeland ring village on Walcheren (distinct and important, but only a short fact base was gathered; first candidate for a follow-up); South Limburg hill village (visually distinct, low combat relevance, US rear area).
- Alsace-Lorraine: High and Middle Vosges dispersed gable-fronted farm and valley town (ranked last; fields 3 and 4 thin).
- Rhineland: Saar–Palatinate border villages (not researched; say so).

## Chapter template for region chapters (strict: a script parses it)

Use exactly these headings and this order. Do not add other `###` or `####` headings inside a type. Do not use `#`. Do not number types differently.

```
## <Region title>

<One short paragraph: what was fought here and when, and which types follow.>

| ID | Type | Typical places | Fought over | Confidence |
|---|---|---|---|---|
| ... one row per type in this chapter ... |

### <ID> · <Type name exactly as in the list above>

**Kind:** <Kind from the list>

#### 1. Name, region and typifying places
#### 2. Buildings
#### 3. Streets
#### 4. Street furniture and village features
#### 5. Landscape and vegetation by season
#### 6. Weather, atmosphere and palette
#### 7. Wartime state, 1944–45
#### 8. Proportions
#### 9. Real examples
#### 10. Nano Banana 3 prompt
#### 11. Sources and confidence

### Considered and not given a slot: <Region>

### Not documented online: <Region>
```

What goes in each field:

1. **Name, region and typifying places.** Local name of the type if one exists, the sub-region, the real villages and towns that typify it, and in one or two sentences which fighting passed through and when. If a reference work depicts these places, say which in one sentence (the media chapter has the detail).
2. **Buildings.** Houses, farms and barns, church, café or shop, town hall or school, mill, and anything else the sources give. Materials, roof form and covering, colours, signature details with the correct local terms. Say what is post-war and must not be copied.
3. **Streets.** Paving, kerbs, width, drainage, pavements, tram or rail in the street. Give type-specific facts first. Then one short paragraph of country-wide facts that apply, taken from the common chapter (`/home/claude/reports/run4_parts/02_common.md`), with its citations. If nothing type-specific was found, say so plainly.
4. **Street furniture and village features.** Signs, lamps, poles, pumps, wells, troughs, wash-houses, crosses and shrines, memorials, post boxes, advertising, fences, gates, manure heaps. Same split: type-specific first, then country-wide.
5. **Landscape and vegetation by season.** Field pattern, hedges, trees, crops, orchards, woods, water; how it looks in the months the fighting happened and in the other seasons.
6. **Weather, atmosphere and palette.** The documented weather of the campaign months, then two short palette lines in plain colour words, labelled "Summer palette:" and "Winter palette:" (or the seasons that fit the campaign). Palette lines are your reading of the sourced materials and weather: say "reading of the sources" once.
7. **Wartime state, 1944–45.** Documented damage (with figures and dates), what collapses first and what is left standing, rubble, and additions: sandbags, roadblocks, wire, foxholes, vehicles, painted signs, mines, white tape, blackout paint. Use place-specific facts first, then the country-wide wartime facts from the common chapter.
8. **Proportions.** Only numbers a source gives: storey and eaves heights, bay and plot widths, street widths, roof pitches, hedge and bank heights. End with one sentence on how the real storey height compares with the kit's 350 cm storey and 400 cm bay, if sources allow. If no numbers exist, say "No measured dimensions were found online for this type" and point to where to look.
9. **Real examples.** Two to four places, in this exact shape:

```
- **<Place name> (<département, province or Land>)**. <One or two sentences: why it is a good example and what happened there in 1944–45, with a citation.>
  - Maps: {{MAPS: <Place name>, <area>, <country>}}
  - 1940s photos: [<Archive or "Commons">: <title of the page>](<URL>) (<what the check showed, e.g. "category with 14 files, capture dates 1944">) · [<second link if any>](<URL>) (<...>)
  - Images: {{IMAGES: <Place name> 1944}}
```

   If no photo page was verified for a place, write the photos line as: `  - 1940s photos: none verified online. Look up yourself: <where to look, e.g. "IWM, search 'Oosterbeek 1944'">`. Photo links must come from `commons_verified.md` or from an archive item page in a LINK LOG — OPENED section whose caption names that place and a 1940s date.
10. **Nano Banana 3 prompt.** One paragraph of 120 to 180 words, written as a blockquote (start the line with `> `), no line breaks inside it. It must: name the scene (one village of this type, season and month, light and weather); list eight to twelve concrete, sourced, period-correct things to draw (buildings, street surface, furniture, vegetation, wartime additions); name two or three things to leave out because they are post-war; and end with this sentence, word for word: "Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred."
11. **Sources and confidence.** A bullet list of the sources used for this type, most important first, each as `- [<Publisher or site>: <page title>](<URL>): <what it supports>. <"Read in full" or "Read through a summarising tool">.` Prefer heritage registers, official histories, museum and archive pages; mark Wikipedia as Wikipedia. Then a last line in exactly this form: `**Confidence: <High|Medium|Low>.** <One or two sentences saying which fields are solid and which are thin.>`

"Considered and not given a slot" holds one compact paragraph per candidate, with its key sourced facts and the reason it has no slot. "Not documented online" is a bullet list of the gaps for this region, each with where the reader could look (archive, book, local society), taken from the notes' "NOT FOUND ONLINE — LOOK UP YOURSELF" sections.

## Citations and style

- Cite inline, right after the claim, as a markdown link in round brackets: `Houses were whitewashed every spring ([Source name](https://...)).` One citation can cover a sentence or a bullet. Several claims from one source in one bullet need the link once.
- When a figure or a quotation came through the summarising tool, the method chapter warns the reader once for the whole report. You do not need to repeat it, except for any figure the notes themselves call doubtful: flag those in place with "(doubtful figure, check)".
- When sources conflict, give both figures and their sources in one sentence. Do not pick silently.
- Write full sentences in plain English. Prefer short bullets with a bold lead-in (two to five words) inside each field so the reader can skim. No em-dashes, no arrows, no "utilise". Sentence case in headings. Dates as "17 September 1944". Metric units, with the source's imperial figure in brackets when the source is imperial.
- Aim for 900 to 1,400 words per type, not counting field 11. Do not repeat the same fact in two fields.
- No executive summary, no conclusion and no table of contents in your chapter: the coordinator assembles the document.
- Where this brief's template differs from the general report-writing instructions you were asked to read, this template wins for structure; keep those instructions' rules on accuracy, sourcing and clear writing.

## Link placeholders

Do not write Google links yourself. Write placeholders and a script will expand them:
- `{{MAPS: Sainte-Mère-Église, Manche, France}}` becomes a Google Maps search link in the form the reader asked for.
- `{{IMAGES: Sainte-Mère-Église 1944}}` becomes a Google Images search link.
Use the place's real name with its accents. Never write coordinates.

## Before you finish

Run the link check on your chapter and fix every line it reports:

```
python3 /home/claude/tools/check_links.py <your chapter file>
```

It must report "0 not in any opened log". A URL it rejects was not opened: remove the claim's link and either find the claim's real opened source in the notes or move the claim to "Not documented online". Do not change the script or the notes.

Then report back in under 250 words: the file path, word count, the result line of the link check, any type or field you had to leave thin and why, and any conflict between sources that the coordinator should know about. Your report is read by the coordinator, not by the reader, and it is raw material for the next step.
