# Run 2 working plan: German-speaking and Alpine building styles (DE, AT, CH)

Started 18 December 2026 at 17:11 UTC, when Musti asked in the Claude project "Structbase - Alt" for Run 2 to begin. Rules: `research/runs-1-3-rules.md` (binding). Scope and pipeline: `research/HANDOVER-RUNS-2-3.md`. Round-1 brief: `tools/run2_research_brief.md`; prompts: `tools/run2_round1_prompts.md`.

- **Working folder:** `/mnt/project-files/structbase/` (rebuilt from the repo with `restore_research.py` at 17:18 UTC: 92 files). This run: `/mnt/project-files/structbase/research/run-2/`.
- **Research title** (deep-research skill): "Run 2 Germany Austria Switzerland". Notes on the container: `/home/claude/research_notes/Run 2 Germany Austria Switzerland/`; researchers copy each section to `notes/` as they go.
- **Agents** run on Opus 5.5 (model opus) at max effort.
- **Repo:** https://github.com/Mergincanli/Structbase, push access confirmed. Working branch `claude/project-thread-pcazxl`.
- **Commons:** the container's network blocks commons.wikimedia.org (and Wikipedia) from the shell, so the Commons API is read in the built-in browser of Musti's Claude desktop app.
- **Earlier sources:** `notes/prior_opened_links.md` lists the 2,197 URLs opened in Runs 1 and 4 (built by `tools/run2_prior_links.py`), so a reused source passes the link check.

## Round 1 (18 December, one turn): six researchers, 30 searches and 55 fetches each

| Notes file | Area | Code prefix | Pairs |
|---|---|---|---|
| germany_north_east.md | Northern, central and eastern Germany, non-industrial | DN | Baltic resort architecture across today's DE–PL border |
| germany_south_west.md | Southern and western Germany, non-industrial | DS | DE–AT |
| austria.md | Austria, non-industrial | AT | AT–IT (South Tyrol) |
| switzerland.md | Switzerland, non-industrial | CH | DE–CH, AT–CH, CH–IT |
| east_pairs.md | Styles Germany and Austria share with Poland, Czechia, Slovakia, Hungary and Slovenia | EP | DE–PL, DE–CZ, AT–CZ, AT–SK, AT–HU, AT–SI |
| industrial.md | Industrial and infrastructure 1870–1939 in all three countries and all Run 2 pairs | IN | industrial pairs |

DN and DS propose up to 6 each toward Germany's 8; AT and CH up to 7 each; IN 1–2 per country and up to 2 shared industrial styles; EP shared styles only. The coordinator then fixes the list: at most 8 per country, at most 4 shared per pair, at most 4 spotlights, checked against the era rule and against Runs 1 and 4.

## Steps

1. Round 1 (this turn).
2. Fix the list in `run2_style_list.md`, show it to Musti, carry on without waiting.
3. Check the Commons candidates through the Commons API in the built-in browser; results in `notes/commons_verified.md` with its own LINK LOG — OPENED.
4. Round 2 in a fresh turn, only for real gaps (adapt `run-1/tools/run1_round2_brief.md`).
5. Chapter writers in parallel, no web access (adapt `run1_writer_brief.md` and `run1_writer_prompts.md`); each saves its chapter to `parts/` after every entry.
6. Digest (`run2_digest.py`), then the finish writer (adapt `run1_finish_brief.md`).
7. Write `parts/00_method.md`; build with `run2_build.py`; run `tools/check_links.py` until no link is outside the opened logs.
8. Deliver: a Claude Doc by Word import, plus `run2_report.md` and `.docx`, `run2_styles.csv` and `run2_examples.csv` with exactly Run 1's columns.
9. Publish: add Run 2 to RUNS in `publish_library.py`, run it until "no problems found", update the root README table, commit and push.
10. Write `CONTINUATION.md`, update project memory, and stop until Musti says continue.

## Status

- 18 Dec, 17:11 UTC: started. 17:18: working folder restored; `prior_opened_links.md` built. 17:35: plan, brief and prompts saved; round 1 started.
- 18 Dec, about 17:57–18:05 UTC: round 1 done (six notes files in `notes/`, about 123 searches and 323 fetches in all). Main gaps: measured storey heights, bay widths and roof pitches; few Commons names.
- 18 Dec, about 18:05 UTC: list fixed in `run2_style_list.md` (8 DE, 6 AT, 7 CH, 17 shared, 4 spotlights: 42 entries) and sent to Musti without waiting.
- 18 Dec, about 18:00–18:20 UTC: Commons check of the round-1 candidates in the built-in browser: `notes/commons_verified.md` (270 links in its LINK LOG — OPENED; built by `tools/run2_commons_build.py`). Nobody looked at the pictures.
- 18 Dec, 18:20 UTC: round 2 brief and eight prompts ready (`tools/run2_round2_brief.md`, `tools/run2_round2_prompts.md`); round 2 starts in a fresh turn at about 19:05 UTC so the hourly fetch limit has reset. Writing tools being adapted meanwhile.

- 18 Dec, 18:20–18:35 UTC: pre-1946 photo scan in the browser: for 86 key categories, every file's metadata date was read and the latest-dated files before 1946 were listed ("Period photographs by metadata date" in `notes/commons_verified.md`; 200 titles re-checked to exist; tools `run2_commons_dates.py` with its data files). Writer brief, writer prompts (six writers), finish brief, `run2_build.py` (expects 42 entries), `run2_digest.py` and a draft `parts/00_method.md` (placeholders `<<…>>` to fill at the end) are ready. Round 2 starts in a fresh turn at 18:50 UTC.
- To publish later: add Run 2 to RUNS in `process/publish_library.py` (copy Run 1's dict: num=2, folder 'run-2', date '18 December 2026', report 'run2_report', CSVs `run2_styles.csv` and `run2_examples.csv`, countries SP-1 to SP-3 Germany, SP-4 Switzerland), take it out of PLANNED and make Run 3 'Next'; run with `--research /mnt/project-files/structbase/research`.
- 18 Dec, 18:51–19:15 UTC: round 2 done. Eight researchers (North Germany, South Germany, Alpine towns, Vienna and Habsburg, eastern rural, Swiss towns, Alpine houses, industrial) wrote `notes/*_r2.md`, each copy checked with `cmp`; together about 160 searches and 320 fetches. Settled conflicts include: Südbahnhotel architect Wilhelm von Flattich; Karl-Marx-Hof 1,100 m; Prosper II Malakow tower 1875; Bratislava theatre 1886; Werther Brücke station is a 2013 copy; Inn-Salzach "guild colours" undated (use light pastel render after 1850). Kit variants found: 250 cm bay (Berlin), about 300 cm bay (Inn-Salzach), two 200 cm axes per 400 cm bay (Vienna), about 280 cm storey (1930s Stuttgart), 250 cm storey (Bernese farmhouse). Still missing online: many measured storey heights, arcade spans and 1930s colours (flag for Musti).
- 18 Dec, 19:20 UTC: Commons check of the round-2 candidates started in the built-in browser (about 150 names); then the six chapter writers.
- 18 Dec, 19:18–19:30 UTC: Commons check of the round-2 candidates done in the built-in browser: "Round 2 additions" in `notes/commons_verified.md` (built by `tools/run2_commons_r2_build.py`; every file title confirmed to exist; dated pre-1946 files listed for 80 more categories). Nobody looked at the pictures.
- 18 Dec, 19:31–20:26 UTC: six chapter writers wrote `parts/10` to `parts/30`, saving after every entry. 20:26: digest (`parts/run2_digest.md`). About 20:27–21:09: finish writer (`parts/40_finish.md`).
- 18 Dec, 21:11 UTC: `parts/00_method.md` filled; `tools/run2_build.py` built `run2_report.md` (100,328 words, "no problems found"), `run2_styles.csv` (42 rows) and `run2_examples.csv` (144 rows), both with exactly Run 1's columns; `tools/check_links.py`: 3,062 URLs, none outside the opened logs; pandoc made `run2_report.docx`.
- 18 Dec, 21:15 UTC: Claude Doc made by Word import: https://claude.ai/artifact/PrsurkegkJp5YKbaxkxta4
- 18 Dec, about 21:20 UTC: `CONTINUATION.md` written. Published to the repo under `docs/architecture-library/run-2/`: branch `claude/project-thread-pcazxl`, draft pull request https://github.com/Mergincanli/Structbase/pull/1, then main.
- 20 Dec, 16:00–16:45 UTC: Commons check of the photo lines through the Commons API, with Runs 1 and 4 (helper thread on the Commons environment, then `research/commons-gaps/` tools): counts and date fields refreshed, 7 of 14 unlinked examples now link a category, 5 stray pair headings out of `f14_confidence`; `notes/commons_verified_2.md`; rebuilt (no problems), 3,076 URLs, none outside the logs. See CONTINUATION.md.
