# Continuation note: research runs for the reference library

Last updated 16 December 2026 by Claude (Opus 5.5, max effort) in the thread "Research European architecture reference library", at **checkpoint 2: Run 4 delivered**. Musti wants a checkpoint after each run. **Do not start Run 1 until Musti says continue.** When they do, start at "START HERE: Run 1" below.

## Update, 17 December 2026: Run 1 started

Musti said "You can continue" on 17 December. Run 1 is under way; its plan, status and next steps are in `/mnt/project-files/research/run-1/run1_plan.md`. Read that first; the sections below describe Run 4 and the general method.

## Status at checkpoint 2 (16 December 2026)

- **Run 4 is finished and delivered.** Report in the Claude Doc (new first tab "Run 4 report") and as files in `/mnt/project-files/research/run-4/`:
  - `run4_report.md` (about 92,000 words) and `run4_report.docx` (the file that was imported into the Doc);
  - `run4_village_types.csv`: 22 rows (20 types plus 2 country houses), 29 columns, each kind of link in its own column (`google_maps_links`, `photo_links_1940s`, `google_images_links`, `source_links`), plus the finish columns (`build_first_rank`, `concept_sheet_prompt`, `astra_kit_prompt`, `vegetation_kit_pieces`, `props_kit_pieces`, `pieces_shared_with_other_types`);
  - `run4_examples.csv`: 82 rows, one per real example place, with its Maps, photo and Images links.
- Link check on the assembled report: 3,346 URLs, 0 outside the opened-link logs, 0 Google links in the wrong form (3,182 non-Google links checked).
- Top five to build first (finish, scored out of 15): 1 NOR-1 (14), 2 RHL-3 (14), 3 ALS-3 (14), 4 ARD-1 (13), 5 BAV-1 (13). Next in line: ALS-2, ARD-3, NL-3, NOR-2 (12). Sample map: "From the vineyards to the frozen plain".
- All 22 entries are rated Medium confidence. Nobody has viewed any photograph: photo links were checked by caption and metadata only. The report says so.
- The four checkpoint-1 defaults were applied: Remagen river town (RHL-3) has the 20th slot over the Picard plateau village; the country houses sit outside the count of 20; Walcheren is only "considered"; the depth question for Runs 1 to 3 was answered by Musti's 16 December rules.
- Still open to Musti, never taken up: looking at the photo pages for the top five types before relying on them.
- Musti's 16 December message (rule refinement and scope caps for Runs 1 to 3) is recorded in `/mnt/project-files/research/runs-1-3-rules.md`, in this note, in rule 6 of `tools/run4_writer_brief.md` and in project memory. Runs 1 to 3 had not started, so no style list needed a swap. Run 4 dropped nothing from 1870 to 1939.

## START HERE: Run 1 (when Musti says continue)

1. Read `/mnt/project-files/research/runs-1-3-rules.md` (binding), Musti's first message in the thread (the base style prompt with the 14 fields and the Run 1 scope block), project memory (`research-tooling.md` for budgets and the browser route, `art-style-and-kit-spec.md`), and "How Run 4 was built" below.
2. Run 1 covers the Netherlands, Belgium, Luxembourg, France and Denmark. Up to 8 archetypes per country (Luxembourg likely fewer; never pad), spread across urban and civic, regional vernacular, and 1 or 2 industrial or expressive 1870–1939 styles. Run 1 owns every cross-border pair involving these five countries, including NL–DE, BE–DE, LU–DE, FR–DE, DK–DE and FR–CH: up to 4 shared styles per pair, listed once. Up to 4 local spotlights for the whole run.
3. Before any researcher starts, write a Run 1 shortlist step into the plan: researchers propose candidates per country, and the coordinator fixes the list of at most 8 per country, checks it against the era rule (1870–1939 expressive and industrial styles must have slots), and only then sends writers. Lead from Run 4: the Nord coal-basin mining town (miners' terraces, pit-head frames, spoil heaps) is a candidate industrial slot for France or Belgium; notes in `run-4/notes/picardy_nord_pas_de_calais.md`, section "NOT KEPT". Run 4's `parts/02_common.md` has period street furniture by country with citations.
4. Budgets: start each research round in a fresh turn; at most 5 or 6 researchers per turn, each with an explicit search and fetch allowance (about 32 searches and 55 fetches each held in Run 4). A suggested split: Netherlands; Belgium with Luxembourg; France north and east; France west, centre and south; Denmark; cross-border pairs. At most one extra research round (deep-research skill).
5. Writer brief: make `run1_writer_brief.md` from `tools/run4_writer_brief.md` (same strict-template idea: fixed headings, link placeholders `{{MAPS: …}}` and `{{IMAGES: …}}`, opened-link logs, the fixed style sentence) with the 14 fields, the 8-per-country cap and the visual-first depth. Writers per country, then one finish writer (combinations in one town, top 10 to build first, for each a Nano Banana 3 concept-sheet prompt with intact, damaged, enterable ruin and kit pieces, and an Astra prompt with the kit rules word for word).
6. Build: adapt `tools/run4_build.py` (placeholder expansion, merged "Not documented online" chapter, at-a-glance table, CSV with each kind of link in its own column, consistency checks), run `tools/check_links.py` on the assembled report until it reports 0, then Word import into a **new Claude Doc for Run 1** (one document per run), deliver with the CSV, update this note and memory, and stop for checkpoint 3.
7. All agents inherit the session model (never Fable); Musti asked for max effort.

## What Musti asked for (short)

Four research runs in one thread. Full prompts are in the thread's first message; `/mnt/project-files/README.md` summarises them (its "up to 20 styles" and "up to 5 per pair" are superseded by `runs-1-3-rules.md`).
- Run 4 (done first): WW2 Western Front villages 1944–45. Up to 20 village or town types across Normandy, Picardy and Nord-Pas-de-Calais, the Belgian and Luxembourg Ardennes, the southern Netherlands and Arnhem, Alsace-Lorraine, and the villages, small towns and country houses of the Rhineland and Bavaria. Media check, 11 fields per type, finish with mixes and a sample map, top 5 with prompts, vegetation and props lists; one document by region plus a CSV.
- Runs 1, 2, 3: architectural styles (14 fields per style, up to 8 archetypes per country since 16 December, overlaps, top 10 with prompts, one document per run plus a CSV). Run 1: NL, BE, LU, FR, DK. Run 2: DE, AT, CH. Run 3: PL, CZ, SK, HU, SI, HR, Latvia.
- Binding rules: cite a source for every factual claim; only links actually opened, except Google Maps and Google Images search links built from names; Maps links as `https://www.google.com/maps/search/?api=1&query=Place+Name`, never coordinates; say plainly what is not documented online and flag it for Musti; never pad or invent; flags and insignia blank or blurred in art prompts; no post-war buildings or International Style modernism, while 1870–1939 expressive, civic, interwar and industrial architecture is explicitly in (refined 16 December).

## History

- 13 December: Run 4 research in two passes (18 notes files, 143 Commons links verified through the API), type list fixed, media and common chapters written; checkpoint 1 shown to Musti.
- 14 December: Musti ran out of Fable 5.2 usage; handover prompt `/mnt/project-files/research/HANDOVER-PROMPT.md` written for Opus 5.5 at max effort.
- 16 December: Musti pasted the handover prompt (the go-ahead). Seven region writers, the finish writer, the method section, assembly, CSVs, link check and Doc import done the same day. Musti's rule refinement for Runs 1 to 3 arrived mid-run and was recorded.

## How Run 4 was built (reuse for Runs 1 to 3)

1. **Research:** deep-research skill, researchers per region with explicit allowances, each keeping a "LINK LOG — OPENED" at the end of its notes. Commons links verified through the Wikimedia API from the built-in browser on Musti's computer.
2. **Writer brief** (`tools/run4_writer_brief.md`): strict template so scripts can parse it (`## <Region>`, a table, `### <ID> · <Type name>`, `**Kind:**`, eleven `#### N. …` headings, example bullets with `  - Maps: {{MAPS: …}}`, `  - 1940s photos: …`, `  - Images: {{IMAGES: …}}`, a blockquote prompt ending with the fixed style sentence, `**Confidence: …**`, then "Considered and not given a slot" and "Not documented online"). Writers need no web access; one per chapter, effort max; a chapter took about 20 minutes.
3. **Finish writer** read a digest (`tools/run4_digest.py` builds `parts/00_digest_for_finish.md`) plus the media and common chapters.
4. **Build** (`tools/run4_build.py`): order method, media, regions, finish, common, then one merged "Not documented online" chapter; expands placeholders; fills `<<AT_A_GLANCE>>` and `<<LINK_COUNT>>` in `parts/00_method.md`; writes both CSVs; checks 22 entries, no empty required cells, Maps links equal examples, no leftover placeholders.
5. **Link check** (`tools/check_links.py`, `NOTES_DIR=<folder>` to point at the notes): every URL must appear in an opened log; Google Maps and Images search links must have the right form. On 16 December it was changed so opened Google-hosted pages (Arts & Culture, Sites) are checked against the logs like any other page.
6. **Doc import:** see below.

## The Claude Doc (Run 4)

- Link: https://claude.ai/artifact/9LqwQTgBYH3rncMpCB8VnD (doc id and artifact slug `438e6668-4e99-4da1-9f39-6e558a804286`). Link to the report tab: https://claude.ai/artifact/9LqwQTgBYH3rncMpCB8VnD#92e73501-f6fa
- Tabs: "Run 4 report" first (order `a0`, file id `92e73501-f6fa`, node `d31c47dc-d19f`, imported from `run4_report.docx` on 16 December); "Tab 1" second (order `a1`, file id `e63e63d5-9c85`, node `4551646a-ad1f`), the checkpoint-1 view from 13 December, name left as it was. The doc stores `display.tabsLocation: "left"`.
- Word import recipe: `pandoc file.md -f gfm -t docx -o file.docx`; `mcp__claude-artifacts__upload_asset(slug, files=[{name, path}])` gives `opaque_id`; `mcp__Claude_Docs__create(object="blob", engine="blob", container={"kind":"project","id":slug}, payload={"asset": opaque_id})` gives `blob/<id>`; then one `mcp__Claude_Docs__batch`:
  - for a new doc's empty tab: create a prose node with `payload.parent = {"object":"file","id":<tab file id>}` and `payload.source = {"as":"docx","from":{"kind":"blob","id":"blob/<id>"}}`, then update the tab file `{"kind":"value","value":{"birthName":"Doc.ldoc","content":{"kind":"node","id":"$lid:<node>"}}}`;
  - for a new tab in an existing doc (used on 16 December): create file `{"birthName":"Run4Report.ldoc"}`, create the node from the blob with that file as parent, update the file to point at the node, and a project patch placing the tab (`tabs.<new id> = {"name":…, "order":"a0"}` and the old tab's `order` to `a1`). Without the placing member the tab does not show. Read `guide(items=["topic.tabs"])` first.
  - Headings, tables, lists and links come through. The import reports "dropped 1 comment": pandoc's empty comments part, harmless.

## Tooling limits (details in project memory, `research-tooling.md`)

- WebSearch: 200 calls per turn, shared by all agents. WebFetch: about 400 per hour, shared. Run at most 5 or 6 researchers per turn with explicit allowances, and start each research round in a fresh turn.
- The fetch tool returns summaries, never images, and cannot open Commons, Wikipedia File pages and several other hosts. The built-in browser on Musti's computer (needs the Claude desktop app open) reaches the Wikimedia APIs without a budget.
- Writers need no web access.

## Files

- `/mnt/project-files/research/runs-1-3-rules.md`: binding rules for Runs 1 to 3.
- `/mnt/project-files/research/run-4/`: `run4_report.md`, `run4_report.docx`, `run4_village_types.csv`, `run4_examples.csv`, this note.
- `run-4/notes/`: 18 research notes files plus `commons_verified.md`.
- `run-4/parts/`: `00_method.md`, `00_digest_for_finish.md`, `01_media.md`, `02_common.md`, `03_normandy.md` to `09_bavaria.md`, `10_finish.md`.
- `run-4/tools/`: `run4_writer_brief.md`, `region_writer_prompt_template.md`, `check_links.py`, `run4_digest.py`, `run4_build.py`, `build_commons.py`, `commons_src.txt`, `run4_plan.md`, `docs_guide.txt`.
- `run-4/checkpoint-1/`: what Musti was shown on 13 December.
- Working copies on the container disk (`/home/claude/research_notes/`, `/home/claude/reports/`, `/home/claude/tools/`) are not durable. To restore: `mkdir -p "/home/claude/research_notes/WW2 Western Front village types" /home/claude/tools /home/claude/reports/run4_parts && cp /mnt/project-files/research/run-4/notes/*.md "/home/claude/research_notes/WW2 Western Front village types/" && cp /mnt/project-files/research/run-4/tools/* /home/claude/tools/ && cp /mnt/project-files/research/run-4/parts/*.md /home/claude/reports/run4_parts/`
- Project memory: `/channel_private/research-runs.md`, `research-tooling.md`, `art-style-and-kit-spec.md`, `working-preferences.md`.

## 20 December 2026: Commons check through the Commons API
- Every Commons category and file on the photo lines was read again through the Commons API from a cloud helper signed in to Commons (16:00 to 16:22 UTC), and Commons was searched for every example with no link. Counts were refreshed, each category's note now gives how many files carry a year before 1946 in their date field and the latest such year, and subcategories whose titles mark old views were added. All 27 places that had no Commons link now link the category of the village, town or castle; 82 of 82 examples link Commons. `tools/run4_build.py` now reads RUN4_PARTS and RUN4_BUILD from the environment (defaults unchanged). The finish's photo scores were left as they were.
- New notes file: `notes/commons_verified_2.md` (with its LINK LOG); new bullet in `parts/00_method.md`. Link check: 0 URLs outside the opened logs. Nobody has looked at the photographs.
- Tools, choices and the line-by-line review: `research/commons-gaps/` (README there; published under `process/commons-gaps/`). This run's Claude Doc is in Musti's other account and was not updated; the repo copy and the project files were.

## Depth pass 6 (22 December 2026)
- 138 new examples in all 22 entries; `run4_examples.csv` went from 82 to 220 rows. The numbers and names in the new texts were compared with the cited pages. Existing examples keep their text.
- Row data, helper scripts and the photo check are in `research/depth-pass-6/` of the project files; the list is in `notes/depth_pass_6.md`.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Pass 7, period photographs (22 December 2026)
- 5 of the 37 examples that linked only modern pictures now link period pictures (8 files), first in the photo line where they show the whole building or street. 0 examples that had no Commons picture at all now link one. No example was added or removed, and no other column changed.
- The search results, the picks and the scripts are in `research/depth-pass-7/` of the project files; the list, with the examples that still have none, is in `notes/depth_pass_7.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Pass 8, source check (22 December 2026)
- 806 cited pages requested again: 22 links repaired (15 of them to Internet Archive copies), 3 pages marked as removed, 13 passages corrected. No example was added or removed.
- 48 pages could not be read from the cloud machine and are listed in `notes/depth_pass_8.md`, with every correction. The scripts are in `research/depth-pass-8/` of the project files.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Pass 9, numbers in the style texts (22 December 2026)
- 1,063 statements with a number compared with their cited pages, 6 passages corrected or settled, 1 working notes taken out. No example was added or removed. Details in `notes/depth_pass_9.md`; scripts in `research/depth-pass-9/` of the project files.
- Numbers read from old scans deserve a look at the page image: the text layer misread one Dutch window pane (21½ for 27½ inches).

## Pass 10, map pins and exact pictures (22 December 2026)
- 188 pins compared with the coordinates on Commons; 0 examples now link the building itself, 15 have a new period picture. No example was added or removed. Details in `notes/depth_pass_10.md`; scripts in `research/depth-pass-10/` of the project files.
- When a building has no Commons category under its own name, look through the files and subcategories of its street and town: about sixty exact pictures were hidden there.

## Pass 11, what the buildings look like (22 December 2026)
- 23 of 42 short example texts now describe the building; 19 stay short because their pages say no more. No example was added or removed, and no link to a map or a picture changed. Details in `notes/depth_pass_11.md`; scripts in `research/depth-pass-11/` of the project files.

## Pass 12, open remarks (22 December 2026)
- 1 of 8 example texts with an open remark now give the answer; 7 keep it. No example was added or removed and no picture link changed. Details in `notes/depth_pass_12.md`; scripts in `research/depth-pass-12/` of the project files.

## Pass 13, building records (22 December 2026)
- 314 linked Commons categories compared with the texts; 2 texts and 4 photo lines changed. No example was added or removed. Details in `notes/depth_pass_13.md`; scripts in `research/depth-pass-13/` of the project files.

## Pass 14, what the photographs show (22 December 2026)
- 40 example texts gained a sentence on materials, colours, roof and shape, written from the linked photographs; 8 photo lines changed. No example was added or removed. Details in `notes/depth_pass_14.md`; scripts in `research/depth-pass-14/` of the project files.

## Pass 15, more of what the photographs show (22 December 2026)
- 38 example texts gained one to three sentences on materials, colours, roof and shape, written from the linked photographs; 11 photo lines changed. No example was added or removed. Details in `notes/depth_pass_15.md`; scripts in `research/depth-pass-15/` of the project files.

## Pass 16, real colour photographs of 1910 to 1929 (22 December 2026)
- 18 examples now link colour photographs from the Musée Albert-Kahn collection on Commons, and 18 texts say what they show. No example was added or removed and no link was taken away. Details in `notes/depth_pass_16.md`; scripts in `research/depth-pass-16/` of the project files.

## Pass 17, the war years (22 December 2026)
- 30 texts have a sentence on 1939 to 1946, and 34 examples link chosen photographs of those years. No example was added or removed and no link was taken away. Details in `notes/depth_pass_17.md`; scripts in `research/depth-pass-17/` of the project files.

## Pass 18, plain wording (22 December 2026)
- 14 example texts reworded; no example, picture or source link was added or removed. Details in `notes/depth_pass_18.md`; scripts in `research/depth-pass-18/` of the project files.

## Pass 19, sizes measured from the air (22 December 2026)
- 38 example texts and 20 village types carry measured sizes; no example, picture or source link was removed. Details in `notes/depth_pass_19.md`; scripts and raw counts in `research/depth-pass-19/` of the project files.

## Pass 20, the first photograph (22 December 2026)
- 61 examples now show the building itself in their first photograph. No link was removed. Details in `notes/depth_pass_20.md`; scripts in `research/depth-pass-20/` of the project files.

## Pass 21, measured sizes in the Astra prompts (22 December 2026)
- 5 kit prompts changed: NOR-1, ARD-1, ALS-3, RHL-3, BAV-1. Old and new text in `notes/depth_pass_21.md`; scripts in `research/depth-pass-21/` of the project files.
