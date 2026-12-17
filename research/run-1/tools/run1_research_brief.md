# Run 1 research brief, round 1: North Sea and West building styles

You are one of six researchers in round 1 of Run 1 of a reference library. Read this whole brief right after the skill's `researcher.md` and before your first search. Your own assignment (area, allowance, code prefix, file name) is in your prompt. Where this brief and `researcher.md` differ on the notes format, follow this brief.

## Who it is for and what it is for

- The reader, Musti, is a game designer making a stylised, hand-painted "living comic" game set in an alt-history dieselpunk European city world. The library collects real European building styles so that only what does not already exist gets generated. Each style later becomes a Nano Banana 3 concept sheet and then a modular Blender kit (built with Astra) for Unreal Engine 5.9.
- The kit grid is **400 cm bays, 350 cm storeys, 40 cm walls**. So the numbers that matter most are: façade bay width (spacing of window axes), storey height floor to floor or ceiling height, window and door sizes, wall thickness, roof pitch, eaves and ridge heights, and frontage (plot) widths. If a style's real storeys are much taller than 350 cm, that must be visible in the notes.
- Musti's target scene is a mixed town: a red-brick sawtooth factory, a corner building with a green copper mansard roof, brick and stucco townhouses, and setts with tram rails.
- Art style, for context only (you write no prompts): hand-painted living comic, dark-brown ink outlines, flat cel shading, muted warm colours, isometric three-quarter view.

## Scope of Run 1

- Countries: the Netherlands, Belgium, Luxembourg, France (all of it, weighted toward the north and east) and Denmark.
- Period: mainly 1500 to 1939, emphasis on 1850 to 1930. Expressive, civic, interwar and industrial architecture of 1870 to 1939 gets strong slots.
- Include vernacular houses, townhouses, shops, civic buildings, stations and industrial buildings.

## Binding rules (Musti, 16 December 2026; full text in `/mnt/project-files/research/runs-1-3-rules.md`)

1. **Era.** Exclude post-1945 and post-war reconstruction; International Style white-box and glass-curtain modernism; Brutalism, Plattenbau and contemporary buildings. **Explicitly include, and give strong slots to, 1870–1939 expressive, civic, interwar and industrial architecture. Do not filter it out as "modernism".** That covers the Amsterdam School, Brick Expressionism, *Brique et Pierre* and Belle Époque, Dutch and Flemish Neo-Renaissance, Art Nouveau, interwar Art Deco civic and commercial façades and National Romanticism; and brick sawtooth factories and port warehouses, cast-iron-and-glass market halls and train sheds, brick railway viaducts, canal quays and lock-keepers' houses, interwar hydroelectric stations, and brick transformer and water towers. A building rebuilt after 1945 as a copy is not a clean example of its pre-war style: prefer buildings standing in their pre-1940 fabric, and flag rebuilt ones.
2. **Up to 8 archetypes per country**: the most visually unmistakable, silhouette-distinct archetypes, with **no near-duplicate sub-variants**, spread across (a) classic urban and civic architecture, (b) distinct regional or vernacular town styles, (c) 1 or 2 standout 1870–1939 industrial or expressive interwar styles. Fewer for a small country such as Luxembourg when fewer truly distinct styles exist. **Never pad or invent.**
3. **Cross-border shared styles: up to 4 per bordering country pair**, listed once. Run 1 owns every pair that involves the Netherlands, Belgium, Luxembourg, France or Denmark: NL–BE, NL–DE, BE–LU, BE–FR, BE–DE, LU–FR, LU–DE, FR–DE, FR–CH, FR–IT, FR–ES, FR–MC, FR–AD and DK–DE (DK–SE only if a style is genuinely shared across the Øresund). Shared styles do not use a country's 8 slots. Only a real shared archetype counts; a style that merely has a cousin abroad does not.
4. **Hyper-local standout styles** go either inside a country's 8 or into at most 4 short "local spotlight" entries for the whole run. Flag your best one or two candidates.
5. **A style is not a building type.** A style has a look a kit can be built from (silhouette, materials, details) and appears in several building types. "Belfry" or "windmill" is a building type: it can be a signature piece inside a style, or the core of an industrial or infrastructure archetype where Musti's era list names it.
6. **Depth is visual-first and game-practical:** silhouette, roof shape and pitch, wall materials and trim, window and door proportions against the 400 × 350 cm grid, colour palette, signature street furniture. Skip history, biographies and trivia that do not change how a building or street looks.

## The 14 fields of an entry (Musti's wording, slightly shortened)

1. Name in English and the local term.
2. Region(s) and period.
3. Building types it appears in (row house, corner shop, villa, farmhouse, factory and so on).
4. Silhouette and roof: shape, material, colour.
5. Façade: materials, colours, window and door shapes, gables, storey count.
6. Signature details, using the correct terms (for example Dutch gable stones (*gevelstenen*), keystones, cartouches, bay or oriel windows, shutters, cornices, ironwork).
7. Typical proportions: ceiling height and façade bay width, where sources give them.
8. How it looks damaged or ruined, and what is exposed underneath (timber frame, brick under render and so on).
9. Typical weathering and vegetation (copper patina, moss, ivy).
10. Notable architects or builders, including local and regional ones. Mark uncertain attributions.
11. Two to four real examples (specific towns, streets or buildings). Give the exact address or building name and the town: the Google Maps and Google Images links are built later from these names, and a Wikimedia Commons link is used only after it has been verified.
12. A Nano Banana 3 prompt: written later by the writers, **not by you**.
13. Sources, preferring heritage registers (Rijksmonumentenregister, the Flemish Inventaris Onroerend Erfgoed, the French Mérimée database, national monument lists) and Wikimedia Commons.
14. Confidence: high, medium or low.

Also collect, for each style, its **colour palette** (named colours, and paint colours where documented) and its **signature street furniture**.

## What your notes file must contain, in this order

1. **Header:** your assignment; searches and fetches used; which sites opened and which did not.
2. **Candidate survey:** a table of every candidate you considered (aim for 12 to 16 for a big country): code; English name; local term; category (**U** urban or civic; **V** regional or vernacular town style; **X** expressive 1870–1939; **I** industrial or infrastructure 1870–1939); period; one-line silhouette; verdict (propose / alternate / merge into another code / shared with a pair / spotlight / drop) with the reason.
3. **Recommended list:** your proposed slots, ranked, each with one line on why its silhouette differs from the others; then 2 or 3 alternates; then the candidates you think belong in a shared entry (name the pair) or a local spotlight.
4. **One section per proposed style:** a heading `# <CODE> — <English name> (<local term>)`, then `## F1` to `## F14` (skip F12) as dense notes, with an inline source link on every factual claim. Put the effort into F4 to F9 and F11. Give numbers wherever a source gives them. For F8, research the construction layers (the wall core behind the façade, the floor and roof structure, what the render covers) and, where they exist, documented descriptions of such buildings damaged by war or fire (1914–18 or 1940–45, for example); otherwise write "Inference:" and reason from the construction. For F11 give 3 or 4 examples, each with the exact address or building name, the town, and why it is typical; prefer examples standing in their pre-1940 fabric.
5. **Shared styles for your pairs**, if your prompt gives you pairs: same heading pattern and fields, shorter.
6. **NOT FOUND ONLINE — LOOK UP YOURSELF:** a numbered list of what you looked for and did not find, and where Musti could look (archive, museum, book, or "measure it on the street").
7. **COMMONS CANDIDATES (not opened):** Wikimedia Commons category or file names you saw named on pages or in search results, one per line, with the style code and what it should show. Your fetch tool cannot open Commons; the coordinator checks these later. Wikipedia articles usually name their Commons category at the bottom: ask the fetch tool for it.
8. **LINK LOG — OPENED:** every URL you actually opened and read, one per line: `- <url> | <what it gave>`.
9. **LINK LOG — NOT OPENED:** URLs that failed, and URLs seen in search results but not opened.

Write the file as you go, section by section, so the work survives if you run out of allowance or time.

## Citation and link rules (binding)

- Cite a source for every factual claim, inline, as a markdown link to a page you opened: `[short title](url)`.
- Every URL in the body must also appear in LINK LOG — OPENED. A script later rejects any URL that is not there.
- Your own reasoning starts with "Inference:". A claim you could not source gets "[unsourced, verify]". Say plainly when something is not documented online.
- WebFetch returns a small model's summary, not the page. Mark figures and quotations taken from fetched pages "(as relayed by the fetch tool)". Ask the fetch prompt for exactly what you need: measurements, materials, colours, dates, construction, and the page's Commons category.
- Nobody sees images. Never describe what a photograph shows unless its caption or description says so, and then say it comes from a caption.
- Do not build Google Maps or Google Images links, and do not write Commons URLs in the body (list them under COMMONS CANDIDATES).
- Flags and insignia: mention neutrally if at all, never in design detail.
- Use only what this session's sources say.

## Tools and known limits (learned in Run 4)

- Keep to the search and fetch allowance in your prompt. Count your calls and give the totals in the header. All six researchers share one search budget, so going over starves the others.
- The fetch tool could not open: commons.wikimedia.org and Wikipedia "File:" pages; web.archive.org; journals.openedition.org; inventaire.hautsdefrance.fr (the host inventaire-qualif.hautsdefrance.fr does open). nl.wikipedia.org failed once: try it, and if it fails use the en, fr, de or da Wikipedia.
- Opened fine in Run 4: en, fr and de Wikipedia articles; kuladig.de; many PDFs; iwm.org.uk item pages.
- Not yet tried, worth trying: monumentenregister.cultureelerfgoed.nl; inventaris.onroerenderfgoed.be; monument.heritage.brussels; the Walloon heritage inventory; pop.culture.gouv.fr (if a Mérimée record fails there, monumentum.fr mirrors the Mérimée data: cite it as a mirror); the regional Inventaire général sites; the Danish FBB register of listed and preservation-worthy buildings; da.wikipedia.org; the Luxembourg heritage institute (INPA). Say in your header which worked.
- Property listings and renovation guides often state ceiling heights (*plafondhoogte*, *hauteur sous plafond*, *loftshøjde*). They count as sources if opened, but mark them as single-building evidence. Building regulations (for example a city's *bouwverordening*, Paris's height rules, the Copenhagen building acts) are good for storey and street-width rules.
