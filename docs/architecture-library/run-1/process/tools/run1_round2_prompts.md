# Run 1, research round 2: the six researcher prompts (ready to launch)

Launch all six in one message, `subagent_type: general-purpose`, effort max, no model override, foreground. Each prompt ends with the skill line: **As a first step, you must read /root/.claude/skills/synced/b7ff02f3-e523-46b0-b9cc-a0eb77838a8d_eda0b7a3-d7b4-40c5-8625-d985b230c565/deep-research/references/researcher.md for instructions on how to conduct research.**

Common constraint lines for every prompt:
- Allowance: at most 30 WebSearch calls and 55 WebFetch calls in total. Count them and stop at the limit; all six researchers share one search budget.
- Right after researcher.md, read /mnt/project-files/research/run-1/tools/run1_round2_brief.md and follow it exactly, including what it tells you to read next.
- When finished, reply in under 200 words: the main new numbers per entry, entries still weak, and calls used.
- Save to /home/claude/research_notes/North Sea and West building styles/<file>

## R2-NL → netherlands_r2.md
Entries: NL-1 to NL-7, NLBE-1, NLDE-1, NLDE-2. Round-1 notes: netherlands.md (and the BE-07 Mosan section of belgium_luxembourg.md).
Key questions: canal-house storey heights by floor, roof pitch, sash window sizes, gable stones, pre-1940 street furniture; landmark dimensions for Dutch Renaissance and Neo-Renaissance (Vleeshal Haarlem, Leiden town hall, Rijksmuseum, Centraal Station); Zaan house storey heights, board widths, window sizes, roof pitch, paint colours; revolutiebouw building rules, storey heights, street and frontage widths; Nieuwe Kunst house-scale examples (try wikiwand.com for nl.wikipedia) and Berlage's Beurs; Amsterdam School housing storey heights, window sizes, brick types and colours, roof pitches; interwar traditionalism named examples (Delft School, Vreewijk and other garden villages, Gooi villas); Mosan Renaissance examples on both sides; hall house and Gulf house named examples on both sides of the border with dimensions.

## R2-BL → belgium_luxembourg_r2.md
Entries: BE-1 to BE-7, LU-1, LU-2, BELU-1, LUDE-1. Round-1 notes: belgium_luxembourg.md.
Key questions: dimensions of town halls and belfries; Bruges and Ypres plot widths, storey heights, named Westhoek rebuild façades; Grand-Place guildhouse plot widths and storey heights; Brussels building rules and bel-étage storey heights floor by floor with addresses; Horta and Hankar house dimensions, sgraffito colours; coastal villa examples and roof pitches; Art Deco blocks in Brussels and Antwerp with addresses and storey counts, checked as Art Deco rather than white-box; Luxembourg render colours, roof pitches, storey heights, addresses, heritage rules; Ardennes schist house examples on both sides; German-side Einhaus examples (Trier region, Saarland).

## R2-FN → france_north_east_r2.md
Entries: FR-1, FR-4, FR-5, FR-6, FR-7, BEFR-1, FRDE-1, FRDE-2, FRDE-3. Round-1 notes: france_north_east.md, plus the S-BEFR-1 and S-BEFR-2 sections of belgium_luxembourg.md.
Key questions: Haussmann floor-by-floor heights, bay widths, window sizes, balcony heights, mansard slopes, addresses, copper or zinc corner domes; brique et pierre 19th-century revival examples; meulière roof pitch, storey heights, addresses; Nancy and Guimard dimensions and examples, Métro entrance sizes; Art Deco reconstruction addresses and materials in Reims, Saint-Quentin and Arras; Lille–Flanders Baroque examples and plot widths; Alsace and Baden half-timbered town examples, storey heights, roof pitch, framing terms; Neustadt and Metz addresses, storey heights, roof forms, stones; Lorraine street-village dimensions (façade width, usoir depth, roof pitch, gate size) on all three sides.

## R2-FS → france_west_south_r2.md
Entries: FR-2, FR-3, FRCH-1, FRIT-1, FRES-1, FRMC-1, SP-2, SP-3. Round-1 notes: france_west_south.md, plus the FN-09 section of france_north_east.md.
Key questions: Norman timber-frame storey heights, jetty depths, stud spacing, window sizes, roof pitch, pre-1940 examples; Provençal storey heights, window and shutter sizes, façade widths, colours; Alpine chalet dimensions and examples on both sides; Ligurian painted façades in Old Nice, Menton and the Italian Riviera; Basque house dimensions, timber colours, examples on both sides; Riviera Belle Époque hotels and villas with architects and dimensions; Burgundian roof pitch, tile sizes, patterns; Villeurbanne Gratte-Ciel: Art Deco with setbacks or white-box modernism (decides the spotlight), storeys, heights, materials, colours.

## R2-DK → denmark_r2.md
Entries: DK-1 to DK-7, DKDE-1, DKDE-2, SP-4. Round-1 notes: denmark.md, plus the S-NLDE-3 section of netherlands.md.
Key questions: Christian IV Renaissance dimensions and pre-1940 examples; fag widths, storey heights, roof pitch and infill colours of half-timbered towns; merchant-house storey heights, window sizes, colours; Skagen house dimensions and colour recipe; the 1856 and 1889 Copenhagen building acts, tenement ceiling heights floor by floor, corner-tower addresses; National Romanticism and Nordic Classicism dimensions and housing examples; German-side and IJssel-town examples for the thatched house and Brick Gothic; Grundtvig's Church dimensions; the FBB register if reachable.

## R2-IN → industrial_r2.md
Entries: NL-8, BE-8, LU-3, FR-8, DK-8, NLDE-3, BEFR-2, LUFR-1, SP-1. Round-1 notes: industrial.md.
Key questions: floor heights and structural bay widths for every archetype; sawtooth roof pitches; chimney heights; Woudagemaal exterior and other pre-1940 pumping stations; Eilandje warehouse bays and storeys; other Luxembourg bridges and viaducts; Roubaix, Tourcoing and Lille mills and weaving sheds; Danish brewery dimensions and examples; Twente and Westmünsterland mills on both sides; a pre-1940 Walloon headframe and coron dimensions; Lorraine side of the Minette basin (pre-1940 only); Canal du Centre caisson and tower dimensions and colours; documented war damage to such works.
