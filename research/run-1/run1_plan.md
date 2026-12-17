# Run 1 working plan: North Sea and West building styles (NL, BE, LU, FR, DK)

Started 17 December 2026 (Musti said "You can continue" at 17:50 UTC). Rules: `/mnt/project-files/research/runs-1-3-rules.md`. Research brief for round 1: `tools/run1_research_brief.md`.

- Research title (deep-research skill): "North Sea and West building styles". Notes on the container: `/home/claude/research_notes/North Sea and West building styles/`; durable copy after each round: `/mnt/project-files/research/run-1/notes/`.
- Agents inherit the session model (Opus 5.5), effort max. Never Fable.

## Round 1 (17 December, one turn): six researchers, 30 searches and 55 fetches each
| Notes file | Area | Code prefix | Pairs |
|---|---|---|---|
| netherlands.md | Netherlands, non-industrial | NL | NL–BE, NL–DE |
| belgium_luxembourg.md | Belgium and Luxembourg, non-industrial | BE, LU | BE–LU, BE–DE, LU–DE, BE–FR, LU–FR |
| france_north_east.md | France: Paris and Île-de-France, the north, Champagne, Burgundy, Lorraine, Alsace, Franche-Comté | FN | FR–DE |
| france_west_south.md | France: Normandy, Brittany, Loire, south-west, Massif Central, Provence, Riviera, Alps, Pyrenees | FS | FR–CH, FR–IT, FR–ES, FR–MC, FR–AD |
| denmark.md | Denmark, non-industrial | DK | DK–DE (DK–SE only if genuine) |
| industrial.md | Industrial and infrastructure 1870–1939 in all five countries, plus shared industrial styles | IN | industrial pairs (BE–FR coal basin, LU–FR iron basin and so on) |

Country researchers propose ranked lists (NL and BE up to 8, LU up to 4, FN up to 6, FS up to 5, DK up to 8); the industrial researcher proposes 1–2 per country. The coordinator then fixes the list: at most 8 per country (fewer for LU), at most 4 shared per pair, at most 4 spotlights, and checks it against the era rule.

## Status
- 17 Dec, 18:00–18:38 UTC: round 1 done (six notes files, copied to `notes/`). Each researcher used about 30 searches and 55 fetches.
- 17 Dec, about 18:50 UTC: list fixed in `run1_style_list.md` (35 country styles, 18 shared, 4 spotlights) and sent to Musti, who can swap entries.
- 17 Dec, 18:10–19:10 UTC: round-1 Commons candidates checked through the Commons API in the cloud browser (Claude in Chrome was not connected). 134 working category and file links are in `notes/commons_verified.md` (with a LINK LOG — OPENED section, so the link checker accepts them); the script that builds it is `tools/run1_commons_build.py`. Several names had to be found by search (for example Adolphe Bridge, Town hall of Leuven, Grand-Place/Grote Markt, Ir. D.F. Wouda-gemaal, Københavns Politigård). Nobody looked at the pictures.
- 17 Dec, 19:25–20:00 UTC: round 2 done (six `*_r2.md` notes in `notes/`; each researcher about 20–30 searches and 55 fetches). SP-3 Villeurbanne kept (stepped Art Deco towers and town hall, not white-box).
- 17 Dec, 20:00–20:50 UTC: round-2 Commons candidates checked the same way; about 72 more links added to `notes/commons_verified.md` under "Round 2 additions" (206 links in all, every one in its LINK LOG — OPENED). Wikimedia rate-limited the last call, so a few categories say "parent categories not checked". Wrong or unusable: Antwerp V-2.jpg (a rocket on display), Solgården (a Swedish house), Rawe (Nordhorn) and Laforêt (identity unchecked).
- 17 Dec, 20:37 UTC: Musti asked for a save to project files at least every 30 minutes. Writers therefore save their chapter into `parts/` as they go.
- 17 Dec, 20:55–21:50 UTC: seven chapter writers done (all saved to `parts/`, link check 0 outside the logs). 21:45–22:30: finish writer done (top 10: BE-4, FR-8, DK-5, FR-4, NL-4, FR-7, BE-5, NL-6, BEFR-2, LU-3).
- 17 Dec, about 22:45 UTC: built (121,731 words, 3,549 checked links, no problems), Word-imported into a new Claude Doc https://claude.ai/artifact/UoSTCgNXYUpFkxSCw7Ef5L, checkpoint 3. Paused until Musti says continue. Next steps for Run 2: `CONTINUATION.md` in this folder.
- (older) Round 2 scheduled for about 19:25 UTC (a fresh turn resets the search allowance; the rolling fetch window needs about 45 minutes to clear). Prompts ready in `tools/run1_round2_prompts.md`; brief in `tools/run1_round2_brief.md`.

## Next steps
1. Done: list fixed.
2. Round 2 (the one extra round the skill allows), in a fresh turn: fill gaps for the fixed list (numbers against the kit grid, examples in pre-1940 fabric, damage look, palettes, street furniture, sources).
3. Round-1 Commons candidates done (see Status). After round 2, verify only the new candidates through a browser (fetch tool cannot open Commons): Claude in Chrome if connected, otherwise the cloud browser, reading the Commons API JSON (`/w/api.php?action=query&prop=categoryinfo&titles=...`).
4. Prepared on 17 Dec before round 2: `tools/run1_writer_brief.md` (strict 14-field template, link placeholders, link check), `tools/run1_writer_prompts.md` (seven chapter writers, ready to paste), `tools/run1_build.py` (assembles parts from `/home/claude/reports/run1_parts/`, expands Google placeholders, builds `run1_styles.csv` and `run1_examples.csv`, checks structure; tested on a sample), `notes/run4_opened_links.md` (Run 4 links, so reused Run 4 sources pass the check) and `/mnt/project-files/research/runs-1-3-base-prompt.md` (Musti's exact base prompt). Also ready: `tools/run1_finish_brief.md` (finish template, top-10 rules, concept-sheet and Astra prompt rules, and the finish-writer prompt) and `tools/run1_digest.py` (digest of all entries for the finish writer; tested). Still to write: the method chapter `00_method.md` with `<<AT_A_GLANCE>>` and `<<LINK_COUNT>>`.
   Original plan: Writer brief with a strict template (adapt `run-4/tools/run4_writer_brief.md`: 14 fields, link placeholders, fixed style sentence); writers per country (no web); overlaps and spotlights writer; finish writer (styles that combine in one town, top 10, concept-sheet and Astra prompts with the kit rules word for word).
5. Build with an adapted `run4_build.py`, link check to 0, CSV (one row per style, each kind of link in its own column), Word import into a new Claude Doc for Run 1, deliver, checkpoint 3.
