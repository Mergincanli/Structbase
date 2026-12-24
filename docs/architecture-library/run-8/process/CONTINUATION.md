# Run 8: how to carry on

State on 22 December 2026: research (two rounds), 24 entries, finish, fact check, CSVs, style files and the app's map are finished on branch `claude/project-thread-mt6g2q`. The list of styles and the reasons for it are in `run8_style_list.md`; the fact-check logs are in `fact-check/`.

**24 December 2026: 18 older styles added (TR-25 to TR-42), 360 buildings, 42 styles in all.** They came from six surveys, one writer per style and six second readers. A new chapter source, "Older landmarks", holds TR-33 to TR-40; the chapter lists are in `tools/run8_assemble.py` (CHAPTERS) and `tools/run8_build.py` (ENTRY_FILES). The first 24 entries and the finish chapter are unchanged, apart from one sentence in the finish that says so. Open points and the pages opened are in `../research-notes/tr_depth_1.md`; the reserves are at the end of `run8_style_list.md`.

**To change an entry:** edit `parts/entries/TR-<n>.md`, `parts/entries/_chapters.md`, `parts/00_method.md` or `parts/40_finish.md`, then run `tools/run8_make.sh`. It checks the shape of every entry, joins the entries into chapters, fills the Commons lines, builds the report and both CSVs, checks every link against the opened logs and writes everything at the top of `run-8/`. It works in `/tmp/run8_build` and writes only inside `run-8/`.

Never edit the chapters, `styles/` or CSVs at the top of `run-8/` by hand: they are generated.

**Commons.** The container cannot reach Commons. The categories were checked, and about 550 small pictures looked at, through the desktop app's built-in browser. The checked links per building are in `research-notes/commons_verified.md`; what the pictures show is in `research-notes/photo_notes.md`. The app's Photo index workflow reads the Commons API for every link of the CSVs after a push.

**In the app.** `places.json` holds the Turkish towns that the gazetteer lacks, `drawings.json` one line per style (keys `8:TR-1` to `8:TR-42`), `years.json` the years of the styles older than the year 1000, `places.mjs` and `map.mjs` the country code.

**Left for whoever owns the shared files:** `library.json`, the library README and the root README do not name Run 8 yet, as with Runs 5 to 7. `RUN` is ready in `tools/run8_publish.py`; Turkey must join `COUNTRIES` in `docs/architecture-library/process/publish_library.py`.

**Leave alone:** kulturenvanteri.com (its robots.txt asks AI tools to stay out), the İYTE repository (bot check) and the Arkitekt PDF scans.

**Gaps worth another round:** window sizes of the civic palaces, İzmir's banks and the state blocks; storey heights of TR-6, TR-7, TR-9, TR-12 and TR-15; a house with an address and a year after 1905 for TR-6, TR-7, TR-14 and TR-17; lamps, paving and kiosks of all three cities. First style to swap in: the Trabzon merchant's villa.
