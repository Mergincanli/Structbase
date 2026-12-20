# Run 3 working plan: Central and Eastern European building styles (PL, CZ, SK, HU, SI, HR, LV)

Started 19 December 2026 at 23:45 UTC (00:45 on 20 December, Amsterdam time), when Musti wrote "continue with run 3" in the Claude project "Structbase - Alt". Rules: `research/runs-1-3-rules.md` (binding). Scope and pipeline: `research/HANDOVER-RUNS-2-3.md` and `run-2/CONTINUATION.md`, section "START HERE: Run 3". Round-1 brief: `tools/run3_research_brief.md`; prompts: `tools/run3_round1_prompts.md`.

- **Working folder:** `/mnt/project-files/structbase/research/run-3/` (notes/, parts/, tools/).
- **Research title** (deep-research skill): "Run 3 Central and Eastern Europe". Notes on the container: `/home/claude/research_notes/Run 3 Central and Eastern Europe/`; researchers copy each section to `notes/` as they go.
- **Agents** run on Opus 5.5 (model opus) at max effort.
- **Repo:** https://github.com/Mergincanli/Structbase, branch `claude/project-thread-pcazxl` (equal to main at b519ed9 when Run 3 started).
- **Commons:** checked through the Commons API in the built-in browser of Musti's Claude desktop app (the container's shell cannot reach Commons or Wikipedia).
- **Earlier sources:** `notes/prior_opened_links.md` lists the 3,444 URLs opened in Runs 1, 2 and 4 (built by `tools/run3_prior_links.py`), so a reused source passes the link check.
- **Scope decisions already made:** Run 3 owns PL–CZ, PL–SK, CZ–SK, SK–HU, HU–SI, HU–HR and SI–HR; pairs with Germany and Austria are Run 2's (DEPL-1, DEPL-2, DECZ-1, DECZ-2, ATCZ-1 to ATCZ-3, ATHU-1; Brno and Bratislava inside AT-1; Ljubljana's Secession inside AT-2). Musti, 19 December, 16:15 Amsterdam time: no Gdańsk–Riga shared style; Hanseatic brick goes in Poland's (Gdańsk) and Latvia's (Riga) own entries, each pointing to the other. Latvia has no pairs.

## Round 1 (20 December, one turn): nine researchers

| Notes file | Area | Code prefix | Searches / fetches |
|---|---|---|---|
| poland.md | Poland, non-industrial | PO | 21 / 40 |
| czechia.md | Czechia, non-industrial | CS | 20 / 38 |
| slovakia.md | Slovakia, non-industrial | SV | 18 / 34 |
| hungary.md | Hungary, non-industrial | MA | 21 / 40 |
| slovenia_croatia.md | Slovenia and Croatia, non-industrial | SC-SI, SC-HR | 24 / 44 |
| latvia.md | Latvia (mainly Riga), non-industrial | RL | 17 / 32 |
| cross_pairs.md | Non-industrial shared styles of the seven pairs | XP | 22 / 42 |
| industrial_north.md | Industrial 1870–1939 in PL, CZ, LV; industrial pairs PL–CZ, PL–SK, CZ–SK | IN | 20 / 40 |
| industrial_south.md | Industrial 1870–1939 in SK, HU, SI, HR; industrial pairs SK–HU, HU–SI, HU–HR, SI–HR | IS | 18 / 36 |

Total allowance: 181 searches and 346 fetches. Country researchers also write a short STREET FURNITURE AND SIGNS section, because Run 4's common chapter has none for these countries. The coordinator then fixes the list: at most 8 per country (fewer for Latvia if fewer distinct styles exist), at most 4 shared per pair, at most 4 spotlights, checked against the era rule and against Runs 1, 2 and 4.

## Steps

1. Round 1 (this turn).
2. Fix the list in `run3_style_list.md`, show it to Musti, carry on without waiting.
3. Check the Commons candidates through the Commons API in the built-in browser; results in `notes/commons_verified.md` with its own LINK LOG — OPENED.
4. Round 2 in a fresh turn, only for real gaps (adapt `run-2/tools/run2_round2_brief.md` and its prompts).
5. Chapter writers in parallel, no web access (adapt `run2_writer_brief.md` and `run2_writer_prompts.md`); each saves its chapter to `parts/` after every entry.
6. Digest (`run3_digest.py`), then the finish writer (adapt `run2_finish_brief.md`).
7. Write `parts/00_method.md`; build with `run3_build.py`; run `tools/check_links.py` until no link is outside the opened logs.
8. Deliver: a Claude Doc by Word import, plus `run3_report.md` and `.docx`, `run3_styles.csv` and `run3_examples.csv` with exactly Run 1's columns.
9. Publish: add Run 3 to RUNS in `publish_library.py` and take it out of PLANNED, run it until "no problems found", update the root README table, commit on the session branch, open a draft pull request, push to main.
10. Write `CONTINUATION.md`, update project memory, send Musti a short message, and stop until Musti says continue.

## Log (UTC)

- 19 Dec 23:45: Musti: "continue with run 3".
- 20 Dec 00:00: folders made, `prior_opened_links.md` built (3,444 links), brief, prompts and this plan written.
- 20 Dec 00:01–00:30: round 1, nine researchers (143 of 181 searches and 346 of 346 fetches used); all nine notes files saved and checked.
- 20 Dec 00:40: style list fixed in `run3_style_list.md`: 35 country styles (PL 8, CZ 7, HU 7, SK 4, LV 4, HR 3, SI 2), 8 shared styles and 4 spotlights, with 5 entries provisional until round 2.
- 20 Dec about 00:40–00:49: Commons category search in the built-in browser for PL, CZ, SK, HU, SI and HR, saved as `notes/commons_search_hits.md`. The browser went offline at 00:49 (Musti's computer disconnected), before Latvia, the shared styles and the spotlights; the fetch tool cannot reach Commons, so the rest of the check waits for the browser.
- 20 Dec 00:55: round-2 brief and prompts written (`tools/run3_round2_brief.md`, `tools/run3_round2_prompts.md`): nine researchers, at most 180 searches and 342 fetches, to start in a fresh turn after 01:05.
- 20 Dec 00:57: writer brief adapted from Run 2's (`tools/run3_writer_brief.md`, also in `/home/claude/tools/`); round 2 scheduled for a fresh turn at 01:08.
- 20 Dec 01:09–01:31: round 2, nine researchers (179 of 180 searches and 342 of 342 fetches); all nine `*_r2.md` files saved and checked.
- 20 Dec 01:36: style list updated after round 2: 46 entries (CZ-7 to the considered list; no LV-5; HU-5, HU-7 and HR-3 kept; SK-2 at low confidence; PL-1 and SK-1 confirmed as two archetypes). `notes/commons_verified.md` written from the search hits (172 categories for PL to HR; file counts not read; LV, the shared styles and the spotlights not searched).
- 20 Dec 01:40: eight chapter writers launched (`tools/run3_writer_prompts.md`).
- 20 Dec 01:40–02:19: eight chapter writers finished: ten chapter files (`parts/10_poland.md` to `parts/30_spotlights.md`), each link-checked with no link outside the opened logs and copied to `parts/`.
- 20 Dec 02:20: digest built (`parts/run3_digest.md`, 46 entries); finish writer about 02:20–03:06 (`parts/40_finish.md`, 12,407 words; ranked CZSK-2, HU-1, CZ-4, LV-3, PL-8, PL-6, HU-6, HUHR-1, PL-7, HR-3).
- 20 Dec 03:13: `parts/00_method.md` written; `run3_build.py` changed to keep the next pair's heading out of the last entry's confidence cell (Run 1 has that leak in nine rows and Run 2 in five); build "no problems found": 46 entries, 121,421 words, 3,103 checked links in the report, `run3_styles.csv` 46 × 34 and `run3_examples.csv` 173 × 9, both with Run 1's columns exactly. `check_links.py` on the build: 3,449 URLs, 0 not in any opened log, 0 Google links in the wrong form. pandoc to `run3_report.docx`.
- 20 Dec about 03:16: Claude Doc by Word import: https://claude.ai/artifact/HwJj6kuRqMmjzj3bSEHkKj (doc id `89274e5b-6d5e-4985-a49c-7f63fb5ae7ba`; tab file `173a10d2-0da1`, body node `3116de39-1b26`; the birth title node `5d69a4ab-b551` is stored out of view). The import dropped one comment part (pandoc's empty one); headings, tables and links came through, down to the closing "Not documented online" chapter.
- 20 Dec 03:20: published with `publish_library.py` ("no problems found"; Run 3 added to RUNS, PLANNED emptied, a Commons note per run added, and the browser's photo caveat made per run); root README updated; committed on `claude/project-thread-pcazxl`, draft pull request https://github.com/Mergincanli/Structbase/pull/2 (assigned to Musti), then main fast-forwarded to the branch. `CONTINUATION.md` written. Run 3 delivered; paused until Musti says what is next.
