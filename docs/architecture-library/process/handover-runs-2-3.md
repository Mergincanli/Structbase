# Handover: Runs 2 and 3 of the architecture library

Written on 18 December 2026 by the Claude session that ran Runs 4 and 1, for a Claude session in another account. That session cannot see the original project's files, memory or Claude Docs, so everything it needs is in this public repo, https://github.com/Mergincanli/Structbase. The person you work for is Musti.

## 1. What this is

Musti is a game designer making a hand-painted "living comic" game set in an alt-history dieselpunk Europe. The library documents real European building styles as they looked in the 1940s, closely enough to draw them as Nano Banana 3 concept sheets and to build them as modular Blender kits for Unreal Engine 5.9 with Astra.

| Run | Scope | Status |
| --- | --- | --- |
| 4 | WW2 Western Front villages, 1944–45 | Done on 16 December 2026: 22 village types |
| 1 | Netherlands, Belgium, Luxembourg, France and Denmark, and the styles they share with neighbours | Done on 17 December 2026: 57 styles |
| 2 | Germany, Austria and Switzerland | **Next: start here** |
| 3 | Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia and Latvia (mainly Riga) | After Run 2 |

One run at a time, with a checkpoint after each (section 11).

## 2. Set up

1. Attach this repo (Mergincanli/Structbase) with push access. Pushing needs Musti's GitHub account connected to this Claude account. If you can only read it, carry on and tell Musti once.
2. Rebuild the working folder from the repo. Put it in this account's project files folder if there is one, because the container's own disk does not last:
   `python3 docs/architecture-library/process/restore_research.py <repo> <workdir>`
   This puts back `<workdir>/README.md` (the original plan), the shared rule files in `<workdir>/research/`, and `research/run-1/` and `research/run-4/` with their reports, CSVs, `notes/`, `tools/`, `parts/`, plans and continuation notes.
3. Work in `<workdir>/research/run-2/` with Run 1's layout: `notes/`, `parts/`, `tools/`, `run2_plan.md`, `CONTINUATION.md`, and at the end `run2_report.md` and `.docx`, `run2_styles.csv` and `run2_examples.csv`. If this account has no project files folder, push the working folder to a branch named `run-2-work` every 30 minutes instead, so that nothing is lost.

## 3. Read first

1. `research/runs-1-3-rules.md`: binding. The era, at most 8 archetypes per country, up to 4 shared styles per country pair and which run owns each pair, up to 4 spotlights, visual-first depth. Where it differs from the base prompt, it wins.
2. `research/runs-1-3-base-prompt.md`: Musti's exact words: the 14 fields, the art style, the finish with its kit rules, the deliverables, and the Run 2 and Run 3 scope blocks.
3. `research/run-1/CONTINUATION.md`, section "START HERE: Run 2". It was written for the old project: read its paths as paths under `<workdir>/research/`, and its memory files as sections 6 to 9 of this handover.
4. Run 1 as the model to match: `research/run-1/run1_report.md` (one country chapter and the finish are enough), `run1_styles.csv` and `run1_examples.csv` (Run 2 must have exactly these columns), and the briefs and scripts in `research/run-1/tools/`.

## 4. Run 2 scope

- Germany, Austria and Switzerland. At most 8 archetypes each, silhouette-distinct, spread across urban or civic, regional vernacular and one or two industrial or expressive 1870–1939 styles. Fewer if fewer are truly distinct; never pad.
- Shared styles, up to 4 per pair. Run 2 owns the pairs among Germany, Austria and Switzerland, and their pairs with Poland, Czechia, Slovakia, Hungary and Slovenia. Northern Italy comes in only through genuine overlaps such as Ticino or South Tyrol. Pairs with the Netherlands, Belgium, Luxembourg, France and Denmark belong to Run 1: point to NLDE-1 to NLDE-3, LUDE-1, FRDE-1 to FRDE-3, FRCH-1, DKDE-1 and DKDE-2 instead of repeating them.
- Up to 4 local spotlights.
- Run 4 already covers German village types of 1944–45 (RHL-1 to RHL-3 and RHL-CH in the Rhineland, BAV-1 to BAV-3 and BAV-CH in Bavaria) and period German street furniture (its common chapter, section "Germany"). Reuse its opened sources and point to it rather than repeat it.
- Codes as in Run 1: DE-1, AT-1, CH-1 and so on; a shared style takes the two country codes (for example DEAT-1, DECZ-1, CHIT-1); spotlights are SP-1 to SP-4.
- Run 3 later works the same way. It owns the pairs among its own countries; its pairs with Germany and Austria belong to Run 2.

## 5. The pipeline that worked in Run 1

1. Plan the run in `run2_plan.md` and save it.
2. Research round 1, with the deep-research skill if this account has it: about six researchers in parallel (for example northern Germany, southern Germany, Austria, Switzerland, the shared pairs, and industrial and expressive 1870–1939 styles across all three). Give each an explicit allowance (Run 1 used about 30 searches and 55 fetches each), a brief adapted from `run1_research_brief.md`, and a notes file in `notes/` that ends with a "LINK LOG — OPENED" listing every page it actually opened.
3. Fix the style list from the notes (the caps, the shared styles, the spotlights), save it as `run2_style_list.md`, show it to Musti and carry on without waiting for an answer.
4. Check the Commons candidates through the Commons API (section 8).
5. Research round 2, in a fresh turn, only for real gaps (`run1_round2_brief.md`). There is at most one extra round.
6. Chapter writers in parallel, with no web access and a strict template (`run1_writer_brief.md`, `run1_writer_prompts.md`). Each copies its chapter to `parts/` after every entry. Writers ran 20 to 40 per cent over their word targets, and that was accepted.
7. The digest (`run1_digest.py`), then the finish writer (`run1_finish_brief.md`): styles that combine in one town, the ten to build first, and for each of the ten a Nano Banana 3 concept-sheet prompt and an Astra kit prompt.
8. Write `parts/00_method.md`. Build with `run1_build.py` renamed for Run 2 (change TITLE, ENTRY_FILES and the expected counts). Run `research/run-4/tools/check_links.py` on the report until it reports no link outside the opened logs.
9. Deliver (section 9), publish (section 10), checkpoint (section 11).

## 6. Standing rules, and how Musti likes the work run

- Cite a source for every factual claim. Use only links that were actually opened; the only exceptions are Google Maps and Google Images search links built from names, Maps in the form `https://www.google.com/maps/search/?api=1&query=Place+Name`, never coordinates.
- Never pad or invent. Say plainly when something is not documented online, and flag it for Musti to look up.
- Real places as they looked in the 1940s, not their rebuilt versions. No post-1945 work, no International Style white boxes or glass curtain walls, no Brutalism, no prefab slab blocks, nothing contemporary. Prioritise 1870–1939 expressive, civic, interwar and industrial styles beside older styles with character.
- In every art prompt, flags and insignia stay blank or blurred.
- Commons links are checked by caption and metadata only, and nobody has looked at the photographs. Say so wherever it matters.
- Keep a checklist current, save progress to the project files at least every 30 minutes, and keep replies to Musti short.
- No need to ask permission to research or to open any source: Musti wants good work delivered.
- Musti sometimes refines the rules mid-run. Apply a refinement to the work still to come without restarting finished work, and write it into the briefs and the continuation note.
- Work at max effort, and let every agent you start inherit your model.

## 7. Art style, tools and kit rules

- The art style, in Musti's words: "a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, like the attached Townhouse Quarter kit sheet". Musti holds that sheet and attaches it when running the prompts; `run1_finish_brief.md` describes it (cream paper, thin ink frame, title top left, 0 to 10 m scale bar, a small figure for scale, intact, damaged and enterable-ruin states, a cutaway plan at 15 per cent of wall height, loose kit pieces).
- Tools: Nano Banana 3 for concept sheets, Astra for the Blender kits, Unreal Engine 5.9.
- Kit rules for every Astra prompt: as in the base prompt (400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner, and the rest). If a style's real storeys are much taller than 350 cm, say so and suggest a taller storey piece.

## 8. Tool limits learned in Runs 4 and 1 (they may have changed)

- WebSearch: about 200 calls per turn, shared by the session and every agent; eleven parallel researchers used it up in minutes. Run five or six researchers per turn with explicit allowances, and start each research round in a fresh turn.
- WebFetch: about 400 calls an hour, shared. It returns a model's summary of the page, not the raw text, so spot-check quotes and figures.
- The fetch tool could not open Wikimedia Commons or Wikipedia File: pages; nl.wikipedia.org and wikiwand.com were unreliable; web.archive.org, monumentum.fr, structurae and journals.openedition.org failed. The English, French and German Wikipedias, kuladig.de, the Bavarian monument-list PDFs on geodaten.bayern.de and the Dutch, Flemish and French heritage registers opened fine.

### Checking Wikimedia Commons

- Use a browser tool to load the Commons API; the JSON shows in the page and needs no sign-in.
  - Categories, up to 50 a call: `https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&prop=categoryinfo&titles=Category:A|Category:B` (add `|categories&clshow=!hidden` to `prop` to see the parent categories, which confirm which building a name means).
  - Files: `prop=imageinfo&iiprop=size|extmetadata&iiextmetadatafilter=DateTimeOriginal|ImageDescription` gives the caption and the capture date.
  - Search one name at a time: `generator=search&gsrnamespace=14&gsrlimit=10&prop=categoryinfo&gsrsearch=<name>`.
- A category with 0 files and 0 subcategories is usually a soft redirect: search for the working name. Commons often uses local names.
- Pace the calls: about 17 quick calls within two minutes hit "You are making too many requests to the API".
- With no browser tool, leave the Commons link out and write the example's note as: none verified. Look up yourself: search Wikimedia Commons for "<name>". Run 1 did this for 83 examples, and the visual browser turns that note into a search button.

## 9. Delivery

- One document for the run. If this account has Claude Docs, make one by Word import (pandoc to .docx, then the recipe in `research/run-4/CONTINUATION.md` under "Doc import"); otherwise deliver `run2_report.md` and `run2_report.docx` as files.
- `run2_styles.csv` and `run2_examples.csv`, with exactly Run 1's columns; the build script writes them.

## 10. Publishing to this repo

1. In `docs/architecture-library/process/publish_library.py`, add Run 2 to RUNS by copying Run 1's entry and changing num (2), folder (`run-2`), title ("Germany, Austria and Switzerland"), scope, the delivery date, report (`run2_report`), the two CSV names, and `countries` for the spotlights (they have no country column). Take Run 2 out of PLANNED.
2. Run `python3 docs/architecture-library/process/publish_library.py <repo> --research <workdir>/research`. It must end with "no problems found". It lists files it no longer makes and deletes them only with `--delete`.
3. Update the table in the repo's root README.md by hand.
4. Commit with a message that says what changed, and push to main.

The visual browser, `docs/architecture-library/index.html`, picks the new run up from the rebuilt `library-data.js`; nothing else needs changing.

## 11. Checkpoint after each run

Save everything, write `research/run-2/CONTINUATION.md` (where things stand, the decisions made, the exact next steps), publish, and send Musti a short message with the document, the CSVs and the repo link. Then stop until Musti says continue.
