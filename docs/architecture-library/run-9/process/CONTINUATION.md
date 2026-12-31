# Run 9: how to carry on

State on 31 December 2026: Iceland (IS-1 to IS-9) and Malta (MT-1 to MT-9), 18 styles and 299 buildings, on branch `claude/project-thread-n0egme`. Spain was widened in the same round; that part is in Run 6.

**To change an entry:** edit `parts/entries/IS-<n>.md` or `MT-<n>.md`, `parts/entries/_chapters.md`, `parts/00_method.md` or `parts/40_finish.md`, then run `tools/run9_make.sh`. It checks the shape of every entry, joins the entries into chapters, builds the report and both CSVs, checks every link against `../research-notes/opened_pages.md` and writes everything at the top of `run-9/`. It works in `/tmp/run9_build` and writes only inside `run-9/`. Never edit the chapters, `styles/` or CSVs by hand: they are generated.

**What is different from Run 8.** The sheets are shorter, there is no list of styles to build first and there are no kit texts per style. The compact sheets, building lists and scripts the entries were made from are in `research/spain-iceland-malta/` of the project files.

**Sources.** Iceland rests on the national register of protected buildings (minjastofnun.is), town surveys of old quarters and the two Wikipedias; Malta on Wikipedia, the national inventory and papers of the University of Malta. A street is given only where a page gives it.

**Commons.** The categories were found with searches limited to Commons. The app's Photo index workflow then read each of them through the Commons database after a push. About half of the Icelandic buildings have none: Reykjavík's iron-clad houses (IS-4) and Akureyri's villas (IS-5) are the largest gap.

**In the app.** `places.json` holds the towns and farms the gazetteer lacks, `drawings.json` one line per style (keys `9:IS-1` to `9:MT-9`), `years.json` the years of the temples (MT-9).

**Gaps worth another round:** measured storey heights and window sizes in both countries, plot widths in Valletta, the builders of Iceland's concrete houses, and photographs for the Icelandic buildings without a Commons page.
