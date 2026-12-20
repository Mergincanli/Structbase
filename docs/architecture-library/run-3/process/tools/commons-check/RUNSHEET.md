# Run sheet: finishing Run 3's Commons check (prepared 20 Dec 2026, 09:00–09:30 UTC, browser offline)

## Cloud route (use this one; added 20 Dec 2026, 12:45 UTC)
The built-in browser freezes whenever its pane is hidden or the Claude window is covered, so on 20 Dec Musti approved a
personal cloud environment, "Structbase library (Commons access)" (`env_01MEipkgQeashPJVEvi74NXC`), whose network adds
only commons.wikimedia.org. A thread running on it reaches the Commons API from the container:
1. Check the session is on that environment (`get_environment`); if it is on "Built-in", stop and tell Musti to select
   the environment under Cloud environment in Project settings.
2. Copy this folder to the container, then run
   `python3 collect_all.py work <out dir>` (about 10 to 20 minutes). It runs `commons_api.py` (the Python twin of
   `commons_api.js`, same output lines; tested offline with `test_mock_py.py` and `test_collect.py`): info on the
   244 titles, the 111 searches, the 14 files, info on redirect targets and the first five hits of each search, and
   the date scan of every category with files.
3. Copy the outputs (`info.txt`, `search.txt`, `files.txt`, `dates.txt`, `log.txt`) to `live/` in this folder.
4. Go on from "Choosing" below (steps 5, 6, 8 to 11); step 7's dates are already in `dates.txt`.

Rate limit (found 20 Dec 2026, 14:00 UTC): since March 2026 Wikimedia limits anonymous API requests, and the cloud
machine shares its address with many users, so the first cloud run got HTTP 429 after 200 info lines
(`live/info_cloud_partial.txt`, `live/log_cloud_429.txt`). The scripts now wait out 429 and 503 as Retry-After asks
(`COMMONS_MAX_WAIT` seconds per request, default 3600) and resume: a rerun keeps the lines already in the output files
and retries only the rest, so copy `live/info_cloud_partial.txt` to `<out dir>/info.txt` before the first rerun.
Signed-in requests get Wikimedia's higher limit: with `COMMONS_BOT_USER` and `COMMONS_BOT_PASSWORD` set (a bot password
made by Musti at Special:BotPasswords on Commons, basic rights only, stored as environment variables of the cloud
environment) every request is made signed in; the password goes only in the login request's POST body. Tested offline
with `test_resume_auth.py`.

Everything here was built and tested offline (`node test_mock.js` runs the browser script against a mock API).
Work lists come from `prep_todo.py` and sit in `work/`: 244 category titles to check (`browser_titles.json`),
111 search terms (`browser_terms.json`: the 79 "none verified" examples plus the round-2 search terms) and
14 single files (`browser_files.json`). `todo_candidates.txt` holds the round-2 COMMONS CANDIDATES, copied by hand.

## In the browser (built-in browser of Musti's desktop app on the MSI)
1. Open a tab on `https://commons.wikimedia.org/wiki/Main_Page` (`preview_start` with that URL).
2. Paste `commons_api.js` with `javascript_tool`. It answers `SB ready`. It overrides `setTimeout` (the hidden pane
   throttles timers) and runs every request one after another, never in parallel.
3. Start the three first jobs, one at a time, each with its JSON array pasted in:
   - `SB.run('info', 'info', <browser_titles.json>)`
   - `SB.run('search', 'search', <browser_terms.json>)`
   - `SB.run('files', 'files', <browser_files.json>)`
   Poll with `SB.status()`. Read results with `SB.out('info', 0, 80)`, then 80, 160 and so on.
4. Save the lines to `work/info.txt`, `work/search.txt` and `work/files.txt` in the container.

## Choosing (in the container)
5. Read `search.txt`. For each "none verified" example, pick the category that names the building or the place
   (never an umbrella category if a closer one exists); write `work/choices.txt` as
   `code|example key|titles joined by ;;|qualifier|search term`. Run `info` in the browser on any new title, for its
   parents (they confirm which building a name means), and append those lines to `info.txt`.
6. Also decide, from parents and counts, on the open questions of the first part: `Kamienica pod Aniołem` (Zamość?),
   `Munjara` (Ozalj's?), `Mennonite house in Marynowy 51/52` (the example?), `Arch. Plečnik's Marketplace` against
   `Ljubljana Central Market`, the two Fanta categories (CZ-4), and `Orłowo (Pomeranian Voivodeship)` (the Żuławy Orłowo?).

## Dates (browser)
7. `python3 commons_update.py lines work work/todo.json` lists, under Problems, each linked category without a date
   scan. Run `SB.run('dates', 'dates', [those titles])` (about one request per 50 files, up to 500 files per category);
   save to `work/dates.txt`.

## Writing (container)
8. `python3 commons_update.py lines work work/todo.json`; read `work/commons_lines_review.md`; fix `choices.txt` until
   the Problems list holds only accepted drops; then `python3 commons_update.py apply work <parts dir>`.
9. By hand: the non-example Commons mentions. Hungary's sources lines "(title only)" (372, 485, 597, 717–719, 839–840),
   the "More Commons categories ... found by title search only" lines (Slovenia 116 and 240, Croatia 111 and 227),
   Slovenia 267 (Bogojina), and the chapter bullets on Commons: Poland 980, Czechia 726, Hungary 879, Latvia 516,
   shared south 522, spotlights 363; the method chapter (00_method.md) lines 39 and 41.
10. Notes: `python3 commons_notes2.py work work/todo.json work/search_hits_round1.md <parts dir> "about HH:MM to HH:MM UTC" notes2.md`,
    then append `notes2.md` to `notes/commons_verified.md` (change its first heading and first paragraph to say that a
    second check followed).
11. Rebuild: `run3_build.py`, `check_links.py` with `NOTES_DIR` on the notes folder, pandoc to .docx; import into the
    Claude Doc as a new tab or a new version; change `commons_note`, `commons_note_none` and `photo_caveat` for Run 3 in
    `publish_library.py`; republish (branch, draft PR, fast-forward main); update CONTINUATION, the plan log and memory.
