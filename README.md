# Structbase
A database for historical European structures with distinct architectural styles

## The app

**https://mergincanli.github.io/Structbase/** is a map of Europe you can click through: every country, border region, local spotlight and WW2 front zone, with photos, colours, kit fit and copy-ready prompts for each style, a search page and a moodboard. It builds itself from the CSVs below. How it works, and how to add a Run 5: [app/README.md](app/README.md).

## The architecture library

Everything researched so far is in **[docs/architecture-library/](docs/architecture-library/README.md)**: real European building styles and WW2-era village types, written up so they can be drawn and built as modular kits for a hand-painted "living comic" game set in an alt-history dieselpunk Europe. Every entry links to real places, to Wikimedia Commons pages and to its sources. All four runs checked their Commons pages by caption and metadata; nobody has looked at each photo.

| Run | Scope | Status |
| --- | --- | --- |
| 1 | Netherlands, Belgium, Luxembourg, France and Denmark | Done, 17 December 2026: 57 styles |
| 2 | Germany, Austria and Switzerland | Done, 18 December 2026: 42 styles |
| 3 | Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia and Latvia | Done, 20 December 2026: 46 styles |
| 4 | WW2 Western Front villages, 1944–45 | Done, 16 December 2026: 22 village types |

Each run has its own folder, with the report split into chapter files, one file per style or village type, and the CSV files beside them.

## Offline browser

The older single-page browser still works without a server. Download or clone the repo and open [docs/architecture-library/index.html](docs/architecture-library/index.html) in a web browser. It shows every entry as a card with live Wikimedia Commons photos, filters by run, country, era, category and confidence, and copies the Nano Banana 3, concept-sheet and Astra prompts with one click. The photos need an internet connection.
