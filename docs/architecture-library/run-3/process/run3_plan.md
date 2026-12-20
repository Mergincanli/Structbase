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
- 20 Dec 09:06: Musti wrote "Continue" (from the phone app); read as the unfinished Commons check, the only open item. 09:07: the built-in browser was still offline (device bridge not connected, no device listed), and no Chrome browser was connected. 09:10–09:20: prepared the check while waiting: `tools/commons-check/` (see `RUNSHEET.md` there). Asked Musti to open the Claude desktop app on the MSI.
- 20 Dec 10:50–12:41: the browser route froze twice (pane hidden, window covered); Musti asked for a background route and approved the cloud environment "Structbase library (Commons access)" (`env_01MEipkgQeashPJVEvi74NXC`, allows only commons.wikimedia.org). This session cannot move onto it, so `collect_all.py` (tested on a mock) was written to gather all data in one background run; see `tools/commons-check/RUNSHEET.md`, "Cloud route".
- 20 Dec 12:43: Musti: "Continue your work, once you're done push it to main". 12:45: tools and inputs committed on `claude/project-thread-pcazxl` (101ff6d) under `docs/architecture-library/run-3/process/tools/commons-check/`; draft PR https://github.com/Mergincanli/Structbase/pull/3 (assigned to Musti). 12:48: asked for a new thread on the Commons environment to run `collect_all.py` and copy its output to `tools/commons-check/live/`.
- 20 Dec 13:55: Musti selected the Commons environment for the project (and set its network to full); a helper thread ran `collect_all.py` there. 14:06: Wikimedia answered HTTP 429 after 200 of 244 info lines (anonymous API limits since March 2026; the cloud address is shared), saved as `live/info_cloud_partial.txt` and `live/log_cloud_429.txt`. 14:10–14:15: scripts made to wait out 429 per Retry-After, resume, and sign in with a bot password from `COMMONS_BOT_USER`/`COMMONS_BOT_PASSWORD` (tested, `test_resume_auth.py`; commit cee998b). Decision card to Musti: bot password (recommended), run on the PC, or a slow run without dates. Meanwhile the helper restarts a slow resumable run, copying partial output to `tools/commons-check/live/partial/` every 15 minutes.
- 20 Dec 14:36: Musti made a Commons account and bot password and stored it in the environment; a fresh signed-in helper resumes the date scan from `live/partial/` (the slow run had finished info, search, files and the redirect rounds, and 10 of 444 date scans). 14:40–15:00: `work/choices.txt` written (64 choices: the 79 "none verified" examples where the search found the building or place, plus Orłowo for PL-3); open questions settled from parents: Kamienica pod Aniołem is Zamość's (Armenian houses), Munjara is Ozalj's, Orłowo (Pomeranian Voivodeship) is the Żuławy village, Fanta and Plečnik market names are redirects to one category each; the Népliget water tower (brick, 1890s, Kajlinger) is not HU-7's Kőbánya tower (1903, concrete), so HU-7's Kőbánya example stays "none found". Six chosen categories not yet checked were added to `work/browser_titles.json` (250) for the helper's last pass.
- 20 Dec 14:42: the slow helper stopped (info 494, search 111, files 14, dates 29 of 444; only 429 waits, all waited out); the signed-in helper resumes from `live/partial/`. 14:45–15:05: working copy of the parts in `parts_v2/` (project folder): `manual_edits.py` gave the 13 other Commons mentions their sizes (Hungary's "(title only)" lines, the "found by title search only" lines of Slovenia and Croatia, Bogojina; Kozolec now points to Hayracks; Munjara confirmed as Ozalj's), and `chapter_bullets.py` rewrote the Commons bullets of Poland, Czechia, Hungary, Latvia, shared south and spotlights. Qualifiers added to 10 choices (street, village or town categories). 15 of 173 examples stay "none found". Still to do after the date scan: `commons_update.py lines` and `apply` on `parts_v2/`, method chapter lines 39 and 41, `commons_notes2.py`, rebuild, Doc, publish.
- 20 Dec 14:55: signed-in collection done (info 501, search 111, files 14, dates 450; three short 429 waits). 14:56–15:10: `commons_update.py lines` (4 problems, all categories with no files of their own, so no date scan) and `apply` (173 lines); method chapter line 41 rewritten; `commons_notes2.py` → `notes/commons_verified_2.md` (548 KB, 822 opened links; `commons_verified.md` header points to it); rebuild (123,225 words, 46 styles, 173 examples, no problems); `check_links.py` 3,533 URLs, 0 outside the logs; pandoc; Doc tab re-imported from the new .docx (one empty comment dropped, as before); `publish_library.py` Run 3 notes changed to the API check.
- 20 Dec about 15:15: published (`publish_library.py`: 91 files new or changed, no problems; library README's Commons lines updated by hand); commit 0eb75d5 on `claude/project-thread-pcazxl`, PR https://github.com/Mergincanli/Structbase/pull/3 marked ready and fast-forwarded to main (GitHub shows it merged). Commons check of Run 3 finished; paused until Musti says what is next.
