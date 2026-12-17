# Architecture and atmosphere research

Goal: a reference library of historic European building styles and WW2-era village atmospheres. Each entry links to real places and photos, so only what doesn't already exist gets generated, and each one leads to a concept sheet and a Blender kit.

## The four runs

| Run | Scope | Prompt |
| --- | --- | --- |
| 1 | North Sea and West: Netherlands, Belgium, Luxembourg, France, Denmark | `base-prompt.md` + Run 1 block in `scopes.md` |
| 2 | German-speaking and Alpine: Germany, Austria, Switzerland (northern Italy only through overlaps) | `base-prompt.md` + Run 2 block |
| 3 | Central and Eastern: Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia, Latvia (mainly Riga) | `base-prompt.md` + Run 3 block |
| 4 | WW2 Western Front villages, 1944–45: Normandy, the Ardennes, the southern Netherlands, Alsace-Lorraine, the Rhineland and Bavaria | `run-4-western-front.md` (stands on its own) |

Rules shared by every run: up to 20 styles per country (fewer if there genuinely aren't 20, never padded), up to 5 shared styles per overlapping pair of countries listed once, and mainly 1500–1939 with the emphasis on 1850–1930.

## How to send a run
1. Turn on web search, then click **+ → Research**.
2. Paste the prompt. For runs 1–3, put that run's Scope block where the base prompt says `[PASTE THE SCOPE BLOCK FOR THIS RUN HERE]`.
3. Attach images:
   - Runs 1–3: the blue-roof battle scene (the target town) and the Townhouse Quarter kit sheet (the art style).
   - Run 4: the Townhouse Quarter kit sheet, plus any stills from the series or games that capture the mood.
4. Send one run at a time. Research uses up usage limits faster than normal chats.

Good to know:
- Research picks its own model (Opus 5.5 at the time of writing). Choosing Fable for the chat doesn't change it.
- The API route works but costs money: $10 per 1,000 searches, plus tokens, and search results count as input tokens. Hundreds of searches add up, so wait for limits to reset instead.
- Research doesn't embed images. Each style comes with Google Maps search links (switch to Street View from there), Wikimedia Commons photos and a Google Images search link.

## What each run gives back
- A written report organised by country (or region), with sources and links for every style.
- A CSV with one row per style, for the database.
- At the end: which styles combine in one town, a top-10 shortlist (top 5 for run 4), and for each one a Nano Banana 3 prompt for the concept sheet plus an Astra prompt to build the Blender kit.

## Workflow after the research
1. **Research first.** Do run 1, and keep its report and CSV.
2. **Start the reference-library repo** once the first CSV exists, so its fields match real data. Let Astra try the first layout concept for a small database site. Then Claude and Astra both build on that repo. Each style gets a page with its links, your saved photos, and space for generated art.
3. **Curate.** Click through the links, save the real references you like, and tag favourites.
4. **Generate.** Make Nano Banana 3 concept sheets only for your picks.
5. **Build.** Send the sheets to Astra for Blender kits (rules in `../docs/KIT_SPEC.md`), then on to Unreal.
6. Add each later run's CSV to the same database.

Heads-up: many 1880–1910 townhouses had ceilings well above 3.5 m. The prompts ask the research to flag styles that need a taller storey variant.
