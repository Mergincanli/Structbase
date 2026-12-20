# Run 3 finish brief: from styles to kits

For the one writer of the finish chapter of Run 3. Read `/home/claude/tools/run3_writer_brief.md` first (Musti's rules, citation style, link rules and link check all apply), then this file. Where they differ, this file wins for the finish.

## What Musti asked for (exact words)

"Finish with:
1. A short section on which styles combine naturally in one believable town, like my target scene.
2. A shortlist of the 10 styles you'd build as game kits first, and why.
3. For each of those 10, two ready-to-paste prompts:
   a. A Nano Banana 3 prompt for a concept sheet in my style: the building intact, damaged and as an enterable ruin, plus its modular kit pieces laid out on paper, like the attached Townhouse Quarter sheet.
   b. An Astra prompt that turns that concept sheet into a modular Blender kit for Unreal Engine 5.9, using these rules: [the kit rules below]."

Musti's target scene: a mixed town with a red-brick sawtooth factory, a corner building with a green copper mansard roof, brick and stucco townhouses, and setts with tram rails. The game is an alt-history dieselpunk "living comic" European city world, so 1870 to 1939 expressive, civic, interwar and industrial architecture is core to the look. Everything is shown as it stood in the late 1930s and early 1940s, never as rebuilt after 1945.

The Townhouse Quarter sheet (Musti's reference, "Fortified Townhouse — Enterable Ruins & 15% Cutaway Kit") is a labelled kit sheet on cream paper in a thin ink frame, with a title top left, a 0 to 10 m scale bar bottom left, a small soldier for scale, a damage progression "intact / damaged / enterable ruin", a floor plan cut away at 15 per cent of wall height, and loose modular pieces (wall, window wall, door with awning, roof with dormer, balcony with sandbags).

## Your inputs

- The digest `/home/claude/reports/run3_digest.md`: one block per entry (46 entries) (code, category, silhouette, palette, details, kit fit, damage, examples). Start here.
- The chapters in `/home/claude/reports/run3_parts/` (10 to 30): read an entry in full before you write its prompts, and take every fact in a prompt from that entry. Cite entries, not raw notes: the finish's citations are the same links the entries use, copied from them.
- Models for the form: Run 2's finish `/mnt/project-files/structbase/research/run-2/parts/40_finish.md` (the closest model: same template, same checks) and Run 1's `/mnt/project-files/structbase/research/run-1/parts/40_finish.md`. Copy their shape, never their facts.
- Do not use the notes folder unless an entry points you there for a figure; any URL you use must pass the link check.

## Chapter template (strict: a script parses section 3)

~~~
## Finish: from styles to kits

<Two or three sentences: what this chapter does.>

### 1. Styles that combine in one believable town

#### Mixes the sources support
<Bullets: each names a real town or district where several of the report's styles stand together (for example Kraków, Prague, Budapest, Riga, Gdańsk, Bratislava, Szeged, Zlín, Katowice, Ljubljana, Zagreb, Rijeka, Piran, Opatija), the codes, and one sentence on how they sit together, with citations copied from the entries. Runs 1, 2 and 4 styles may be named as neighbours (plain text, for example "Run 2's AT-1" for Bratislava's or Zagreb's ring-road blocks), never cited by link.>

#### Mixes to avoid
<Bullets: combinations that would look wrong together, and why (period, region, material or scale).>

#### Sample town: <a title>
<One paragraph, about 200 words: a believable town built from the report's styles that delivers Musti's target scene (red-brick sawtooth factory, corner building with green copper mansard roof, brick and stucco townhouses, setts with tram rails), naming the codes it uses and where each sits. Say which parts are documented together in one real place and which are a designer's combination.>

### 2. The ten styles to build first

| Rank | Code | Style | Why first | Real storey vs 350 cm | Shares pieces with |
|---|---|---|---|---|---|

<One short paragraph on how the ten were chosen.>

### 3. Concept-sheet and kit prompts for the ten

<One sentence: each style gets a concept sheet for Nano Banana 3, run with the Townhouse Quarter sheet attached, and a paste-ready Astra prompt; the prompts carry no citations, so the line under each names the entry fields it draws on.>

#### <CODE> · <Style name exactly as its entry heading>

##### Nano Banana 3 concept sheet

> <One paragraph, 170 to 240 words, no line breaks.>

##### Astra kit prompt

```text
<The prompt.>
```

Sources: see <CODE>, fields <numbers>.
~~~

Repeat the `####` block for all ten, in rank order. Use no other `###`, `####` or `#####` headings.

## Choosing the ten

Choose from the full entries (country and shared styles; spotlights only if one is clearly stronger). The ten must, together:
- cover every element of Musti's target scene: at least one red-brick industrial style (colliery, warehouse, gasholder or works), at least one style with a green copper or slate mansard, dome or turret corner building, at least one brick townhouse or brick office style and at least one rendered (stucco) townhouse style;
- give at least five of the ten slots to 1870 to 1939 styles (expressive, civic, interwar or industrial);
- spread across the seven countries and the shared styles: at least four countries and at least one shared style, with no more than three from any one country;
- favour silhouettes that read at once, styles that appear in many towns, pieces that can be shared between kits (and with Runs 1, 2 and 4 kits where an entry says so), and entries with High or Medium confidence;
- prefer styles whose real storeys fit or can be adapted to the 350 cm grid, and flag the ones that need a taller storey variant.
In "Why first", give the concrete reason in one sentence (scene element covered, reuse, distinct silhouette, confidence).

## The concept-sheet prompt (3a)

One paragraph that describes one kit sheet like the Townhouse Quarter sheet: cream paper, thin ink frame, the title top left (an English kit name such as "Riga Art Nouveau Apartment House Kit"), a 0 to 10 m scale bar bottom left, a small figure for scale in plain clothes or a plain uniform with no insignia. Then, from the entry: part one, the building intact (silhouette, roof form and pitch, materials, colours, openings, signature details, a slice of street with its paving and furniture); part two, the same building damaged (what fails first, what is exposed, from field 8); part three, the enterable ruin, with the floor plan cut away at 15 per cent of wall height like the reference sheet; part four, the labelled modular kit pieces laid out on paper (walls, window walls, door walls, corner, gable or roof pieces, the signature details as separate pieces). Name two or three things to leave out (post-war reconstruction, modern shopfronts, plastic windows). End with this sentence, word for word: "Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred."

## The Astra prompt (3b)

A paste-ready prompt in a ```text block, in this order (model it on Run 1's prompts, for example the BE-4 one in Run 1's finish, section 3):
1. One paragraph: build a modular Blender kit for Unreal Engine 5.9 of <style>, the real places it must be able to assemble (from field 11), and the period (as it stood in the late 1930s).
2. "Reference" bullets from the entry: walls, roof (form, pitch, covering), openings (shapes and sizes in cm where the entry gives them), forms (storeys, plot widths, depth), signature details, street surface and furniture, wartime damage look (field 8), and "Leave out".
3. "Pieces": a numbered list of 12 to 18 pieces with their grid size in bays and storeys, each with intact, damaged and ruined versions (say what damaged and ruined mean once, as Run 1 did). Include the signature pieces (attic parapets, arcades, gables, galleries, copper domes and turrets, majolica roof sections, log-wall corners, shingled roof modules, shopfronts, chimneys, ironwork, steel window walls) and the street pieces.
4. "Kit rules", then this text word for word, on its own: "400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant."
5. "Storey height": the entry's sourced storey or ceiling heights and bay widths against 350 cm and 400 cm. If the real storeys are much taller than 350 cm, say so and give a taller storey variant with its height (for example 420 or 450 cm for the ground and main floors), labelled as an estimate when the entry labels it so. Say the same for bay width and wall thickness when they differ.
6. One line on textures: hand-painted in the art style, flat shading, muted warm colours, with the entry's palette; any sign, flag, banner, eagle or other insignia on a texture stays blank or illegible.

## Length and checks

About 9,000 to 12,000 words in all. Run the link check from the writer brief on your file until it reports "0 not in any opened log". Check that section 3 has exactly ten `####` blocks, each with both `#####` headings, that every concept sheet ends with the style sentence word for word, and that every Astra prompt contains the kit rules word for word.

Report back in under 250 words: the file path, word count, the link-check result line, the ten codes in rank order, and anything in the entries that made a prompt thin.

## Prompt for the finish writer (send as one general-purpose agent, model opus, effort max)

Read the Run 3 report chapters in /home/claude/reports/run3_parts/ and the digest /home/claude/reports/run3_digest.md, and write the finish chapter of a research report. The full report answers: "What are the most distinctive real building styles of Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia and Latvia (mainly 1500 to 1939, emphasising 1870 to 1939 expressive, civic, interwar and industrial architecture), as they looked in the 1940s, and the styles these countries share with each other, described visually and against a 400 × 350 cm modular kit grid, so that a game designer can draw them and build them as kits?"

Earlier research in this conversation to build on: Runs 1, 2 and 4 of the same library (their finish chapters are models for the form only).

Save your final chapter to this exact path: /home/claude/reports/run3_parts/40_finish.md

**As a first step, you must read {SKILL_DIR}/references/report-writer.md for instructions on how to write your research report.** Then read /home/claude/tools/run3_writer_brief.md and /home/claude/tools/run3_finish_brief.md in full; the finish brief wins on structure. Use only URLs that already appear in the chapters (they all passed the link check). Do not edit the chapters, the notes or the digest. After you finish, copy your file to /mnt/project-files/structbase/research/run-3/parts/ (a network mount: copy only your own file, wait ten seconds, check with `cmp`).
