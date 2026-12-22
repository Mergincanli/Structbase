## How to read this library

This is Run 4 of the reference library: the villages, small towns and country houses of the WW2 Western Front as they stood in 1944–45, described so that they can be drawn and built. It covers Normandy, Picardy and Nord-Pas-de-Calais, the Belgian and Luxembourg Ardennes, the southern Netherlands with the Arnhem area, Alsace-Lorraine, the Rhineland and Bavaria. The research was done on 13 December 2026 and the report was written on 16 December 2026.

### What is in it

- **Media check.** What each reference work depicts, and where it was filmed or what it was modelled on.
- **Seven region chapters.** Twenty village and town types and two country houses, each under the same eleven fields: name and places, buildings, streets, street furniture, landscape by season, weather and palette, wartime state, proportions, real examples with links, a Nano Banana 3 prompt, and sources with a confidence rating. Each region chapter ends with the candidates that were considered and not given a slot.
- **Finish.** Which types mix in one believable map, with a sample map; the five types to build first; a concept-sheet prompt and an Astra kit prompt for each of the five; and their vegetation and props as separate kit pieces.
- **Common to every type.** Country by country: roads, signs, lamps, post boxes, advertising and village features; measured buildings against the kit grid; how villages were damaged; German and Allied additions; and the things that look period but are post-war. The type entries take their country-wide lines from this chapter, so it sits at the back as a reference.
- **Not documented online.** Everything the research looked for and could not find, region by region, with where to look.
- **Two CSV files.** `run4_village_types.csv` has one row per entry and one column per field, with Google Maps links, 1940s photo links, Google Images links and source links each in their own column; the five types to build first also carry their prompts and kit lists. `run4_examples.csv` has one row per example place.

### The entries at a glance

<<AT_A_GLANCE>>

### IDs and the list of types

- **The IDs.** NOR is Normandy, NPC Picardy and Nord-Pas-de-Calais, ARD the Ardennes, NL the Netherlands, ALS Alsace-Lorraine, RHL the Rhineland and BAV Bavaria; CH marks a country house.
- **Twenty plus two.** The request asked for up to twenty village or town types, and named the country houses of the Rhineland and Bavaria on their own. The two country houses (RHL-CH and BAV-CH) are therefore extra entries outside the count of twenty.
- **The twentieth slot.** Twenty-one candidates had solid support after two research passes. The Picard chalk-plateau farm village lost its slot to the Middle Rhine and Ahr river town (RHL-3), because its 1944–45 fighting role is the smallest and no reference work is set there. It keeps a full paragraph in its region chapter and can be swapped in.
- **Variants.** Where the research found a sub-form rather than a type of its own, it sits inside the nearest entry and is marked as a variant: for example the Luxembourg Éislek villages in ARD-1 and ARD-3, the Monschau hedge country in RHL-1 and the Berchtesgaden pair farms in BAV-2.
- **Considered, no slot.** Walcheren, South Limburg, the High and Middle Vosges, the Normandy bocage hill town, the Picard plateau village and the coal-basin mining town each have a paragraph in their region chapter. The Saar–Palatinate border villages were not researched.

### How the research was done

- **Two passes.** A first pass covered each region, the media and two cross-cutting topics. A second pass filled gaps in streets, street furniture and proportions, strengthened the thinnest types and settled the open questions. Where the two passes disagree, the later reading is used, and real conflicts between sources are given with both figures and both sources.
- **Sources.** Heritage registers and inventories, official landscape atlases, US, British and Canadian official histories, museum and archive pages, local history pages, and Wikipedia, which is named as Wikipedia wherever it is cited.
- **How pages were read.** Wikipedia articles in the second pass were read as full text. Most other pages were read through a tool that returns a summary of the page rather than its exact words. Figures and quotations from those pages are close but should be checked against the page before you print them. Field 11 of each entry says which sources were read which way.

### Links

- **Only opened pages.** Every link to a source or a photo page points to a page that a researcher actually opened, or that was read through the Wikimedia Commons database. A script checked all <<LINK_COUNT>> such links in this document against the logs of opened pages; none falls outside them.
- **Search links.** The Google Maps and Google Images links are searches built from place names. They were not opened, and the Maps links never use coordinates.
- **Photo links.** Wikimedia Commons categories and files were checked through the Commons database: that they exist, how many files they hold, and that their capture dates fall in the 1940s. Archive pages were checked by their captions. Apart from the samples looked at in the depth pass below, nobody has looked at the photographs themselves, so open one before you rely on it.
- **Commons check of 20 December 2026.** Every category and file on the photo lines was read again through the Commons API, from a cloud session signed in to Commons. The counts were refreshed, and each category's note now says how many of its files carry a year before 1946 in their date field, and the latest such year: of the 69 categories whose files were read, 56 hold at least one. The 27 places that had no Commons link now link the Commons category of the village, town or castle, with 14 subcategories whose titles mark old views, such as "History of" or "Postcards of". These place categories mostly hold later views: for 7 of the 27 places a file is dated 1930 to 1945, for 13 only older files are, and for 7 none is dated before 1946. So the lines keep their pointers to wartime photographs elsewhere, and the finish's scores count only the 1940s photo pages known when it was written. The photo lines now link 84 categories and 32 single files. A date field is the uploader's statement, not a check of the picture: a postcard may carry its printing year. **Nobody has looked at the photographs themselves, so open one before you rely on it.** The details are in the run's notes, `commons_verified_2.md`.
- **Depth pass, 22 December 2026.** All twenty-two entries went from two to four real examples each to ten, 138 new examples in all, chosen for a wide range of views: the ordinary village street, a corner or square, a shopfront or arcade, a public building, a yard, mill or works, a second town, and a war-damaged case. Every new example rests on a page that was opened, and links a Commons category or file read through the Commons API; sample photographs of the new places were looked at. 106 of the 138 link at least one picture dated before 1946. The earlier examples keep their text. The list, and the categories that were read and not used, is in the run's notes, `depth_pass_6.md`.

### Confidence, gaps and the kit grid

- **Ratings.** Each entry ends with High, Medium or Low and one or two sentences on which fields are solid and which are thin. All twenty-two entries came out Medium: buildings, landscape, weather and war damage are well sourced, while village streets, street furniture and measured dimensions mostly rest on country-wide facts.
- **Gaps.** "Not found" lines inside the entries and the closing chapter list what is not documented online and where to look for it.
- **Post-war features.** Each entry flags rebuilt and post-war features to leave out, and every art prompt names some of them.
- **The kit grid.** Two measured farmhouses of the late 17th century, one from Franconia and one from Lorraine, have rooms about 2.10 to 2.30 m high ([Hessenpark Werkstattbericht 16.5](https://www.hessenpark.de/wp-content/uploads/HP_Werkstattbericht-16.5_final.pdf); [Maisons Paysannes de Lorraine: Hambach](https://lorraine.maisons-paysannes.org/wp-content/uploads/sites/15/2014/01/Hambach-description-de-la-maison.pdf)), and a Bavarian building rule of 1881 asked only 2.40 m for new living rooms ([de.wikisource: Verletzung der Bauordnung](https://de.wikisource.org/wiki/Oberlandesgericht_M%C3%BCnchen_%E2%80%93_Verletzung_der_Bauordnung)). By the common chapter's arithmetic, which is an inference, the kit's 350 cm storey is too tall for such farm buildings rather than too short. Field 8 of each entry and the finish's Astra prompts say what this means type by type.
