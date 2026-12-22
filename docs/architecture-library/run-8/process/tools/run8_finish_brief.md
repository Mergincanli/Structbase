# Run 8 finish brief: from Turkish styles to kits

For the one writer of the finish chapter of Run 8. Read `run8_writer_brief.md` in this folder first (its rules, citation style, cautions and link check all apply), then this file. Where they differ, this file wins for the finish.

## What was asked for

1. A section on which styles combine naturally in one believable town, with **three believable street mixes: Istanbul about 1912, İzmir about 1930, Ankara about 1930.**
2. A shortlist of the 10 styles to build as game kits first, and why.
3. For each of those 10, two ready-to-paste texts: (a) a Nano Banana 3 concept sheet: the building intact, damaged and as an enterable ruin, plus its modular kit pieces laid out on paper, like the attached Townhouse Quarter sheet; (b) an Astra text that turns that sheet into a modular Blender kit for Unreal Engine 5.9, with the kit rules below.

The game is an alt-history dieselpunk "living comic" city world, so expressive, civic, interwar and industrial architecture is core to the look. The owner has Turkish roots and will notice a wrong mix: what stood in the same street in the same years matters more than variety.

The Townhouse Quarter sheet (the reference, "Fortified Townhouse — Enterable Ruins & 15% Cutaway Kit") is a labelled kit sheet on cream paper in a thin ink frame, with a title top left, a 0 to 10 m scale bar bottom left, a small figure for scale, a damage progression "intact / damaged / enterable ruin", a floor plan cut away at 15 per cent of wall height, and loose modular pieces (wall, window wall, door with awning, roof with dormer, balcony).

## Your inputs

- The 24 entries in `../parts/entries/TR-<n>.md`. Read all of them; read an entry in full before you write its kit texts, and take every fact from that entry. (Fact checkers are correcting small errors in these files while you write: read each file again just before you use it. Do not edit them.)
- For the street mixes also the notes in `../../research-notes/`: the building law of 1882 and Istanbul's street furniture (trams, gas lamps, paving) in `istanbul_r2.md`, Ankara and İzmir furniture in `ankara_izmir_r2.md`, `photo_notes.md`, and the round-1 files.
- Model for the form: `../../../run-7/process/parts/40_finish.md` (same template, same checks). Copy its shape, never its facts; read only as much as you need.

## Chapter template (strict: a script parses section 3)

Write `../parts/40_finish.md`:

~~~
## Finish: from styles to kits

<Two or three sentences: what this chapter does.>

### 1. Styles that combine in one believable town

#### Street mix: Istanbul about 1912
#### Street mix: İzmir about 1930
#### Street mix: Ankara about 1930
<Each: one or two sentences that set the place and the year, then a bullet list "from corner to corner" of five to eight buildings with their codes, storeys and colours, then a bullet for street surface, lamps, tram or no tram, shop fronts; then one line "**Documented together:** ..." and one line "**Our combination:** ..." that says honestly what no source shows side by side. Each building must have stood by the year named: check its date in the entry. Istanbul about 1912 comes before the electric tram (February 1914) and before every building finished after 1912. İzmir about 1930 is the rebuilt burnt area after the fire of September 1922 beside surviving old quarters. Ankara about 1930 joins Ulus and the new Yenişehir.>

#### Other mixes the sources support
<Four to seven bullets for the regions, for example Mardin, Kars, Erzurum, Ayvalık with Cunda, Antakya, Kayseri (a stone town with the cloth works), Adana or the railway towns: real town, codes, one sentence, citation copied from the entries.>

#### Mixes to avoid
<Five to eight bullets: combinations that would look wrong together, and why (period, region, material or scale).>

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

Repeat the `####` block for all ten, in rank order. Use no other headings.

## Choosing the ten

Together the ten must cover: at least five slots for expressive, civic or industrial styles; Istanbul, İzmir, Ankara and at least three regions; at least one industrial or railway kit; at least one timber house. Every one of the three street mixes must be buildable mostly from the ten. Favour silhouettes that read at once, pieces that can be shared between kits, and entries with High or Medium confidence with real numbers. In "Why first", give the concrete reason in one sentence.

## The concept sheet (3a)

One paragraph that describes one kit sheet like the Townhouse Quarter sheet: cream paper, thin ink frame, the title top left (an English kit name), a 0 to 10 m scale bar bottom left, a small figure for scale in plain clothes. Then, from the entry: part one, the building intact (silhouette, roof, materials, colours, openings, signature details, a slice of street with its paving and furniture); part two, the same building damaged (what fails first, what is exposed, from field 8); part three, the enterable ruin, with the floor plan cut away at 15 per cent of wall height; part four, the labelled modular pieces laid out on paper. Name two or three things to leave out. End with this sentence, word for word: "Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred."

## The Astra text (3b)

In a ```text block, in this order:
1. One paragraph: build a modular Blender kit for Unreal Engine 5.9 of <style>, the real places it must be able to assemble (from field 11), and the year or years it shows (between 1905 and 1935).
2. "Reference" bullets from the entry: walls, roof (form, pitch, covering), openings (shapes and sizes in cm where the entry gives them), forms (storeys, plot widths, depth), signature details, street surface and furniture, damage look (field 8), and "Leave out".
3. "Pieces": a numbered list of 12 to 18 pieces with their grid size in bays and storeys, each with intact, damaged and ruined versions (say what damaged and ruined mean once). Include the signature pieces (bays, corner domes, bracketed eaves, tile panels, iron doors, timber cells and so on) and the street pieces.
4. "Kit rules", then this text word for word, on its own: "400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant."
5. "Storey height": the entry's sourced storey or ceiling heights and bay widths against 350 cm and 400 cm; a taller or lower variant with its height where needed, labelled as an estimate when the entry labels it so. The same for wall thickness.
6. One line on textures: hand-painted in the art style, flat shading, muted warm colours, with the entry's palette; any sign, flag or insignia on a texture stays blank or illegible.

No emblem is named anywhere: a panel is blank.

## Length and checks

About 10,000 to 12,000 words in all. Run `python3 check_links.py ../parts/40_finish.md` until it reports "0 not in any opened log". Check that section 3 has exactly ten `####` blocks, each with both `#####` headings, that every concept sheet ends with the style sentence word for word, and that every Astra text contains the kit rules word for word. Never write the owner's name. No em-dashes outside the quoted sheet title.

Report back in under 250 words: file path, word count, link-check line, the ten codes in rank order, and anything that made a text thin or a mix doubtful.
