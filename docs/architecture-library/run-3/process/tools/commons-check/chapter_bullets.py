#!/usr/bin/env python3
"""Second Commons check, Run 3: the chapter bullets about Commons, rewritten after the check of 20 Dec 2026.

    python3 chapter_bullets.py PARTS_DIR

Each edit replaces an exact old text and fails loudly if that text is not there.
"""
import os, sys
D = "20 December 2026"
EDITS = [
    ("10_poland.md",
     "- **Commons categories still to find by hand:** Kamienica Celejowska, the Palace of Art's exterior, Szucha 25, the Orłowo and Przemysław arcaded houses, Bronów manor and Milusin were not found as verified categories; dates and file counts of every Commons category in this chapter were not read.",
     f"- **Commons categories still to find by hand:** the Przemysław arcaded house (PL-3) and the former Chamber of Industry and Commerce in Warsaw (PL-7) have no Commons category; the Orłowo house is linked only through its village, Szucha 25 through its avenue and the Palace of Art through its interior. File counts, redirects and photo dates of every category in this chapter were read through the Commons API on {D}."),
    ("11_czechia.md",
     "- **Commons categories to find by hand:** U Zlatého jelena (Tomášská 4), Dům U Nováků, Hotel Paříž and the Hodek house (Neklanova 30) have no verified category, and the Fanta building has two categories under one name; the dates and file counts of every Commons category in this chapter were not read.",
     f"- **Commons categories:** U Zlatého jelena (Tomášská 4), Dům U Nováků, Hotel Paříž and the Hodek house (Neklanova 30) were found by a search through the Commons API on {D}, and the Fanta building's two names are one category (the short title points to the long one). File counts, redirects and photo dates of every category in this chapter were read the same day."),
    ("13_hungary.md",
     "- **Commons categories still to find by hand:** Szentkirályi utca 6 (HU-1), the bishop's palace in Szeged (HU-5) and the Kőbánya water tower (HU-7) have no verified category, and the Bird House (HU-4) and the Mezőberény houses (HU-2) have only umbrella categories; dates and file counts of every Commons category in this chapter were not read.",
     f"- **Commons categories still to find by hand:** Szentkirályi utca 6 (HU-1), the bishop's palace in Szeged (HU-5) and the Kőbánya water tower (HU-7) have no Commons category (the category of the water tower in Népliget is a brick tower of the 1890s by Mihály Kajlinger, by its parent categories, not the Kőbánya one), and the Bird House (HU-4) and the Mezőberény houses (HU-2) have only umbrella categories. File counts, redirects and photo dates of every category in this chapter were read through the Commons API on {D}."),
    ("16_latvia.md",
     "- **Commons:** no Commons search was made for Latvia (the browser went offline), so every Commons line in this chapter reads \"none verified\".",
     f"- **Commons:** a search through the Commons API on {D} found a category for most Latvian examples, some only for the street, as their lines say; the Peitavas iela warehouse, the Bulduri boarding house and Stabu iela 19 have none. File counts, redirects and photo dates were read the same day."),
    ("21_shared_south.md",
     "Commons was not searched for this chapter; check the search names in each field 11, and a Komen category named on the English Wikipedia page, before use.",
     f"Commons was searched through its API on {D}: the Škratelj Homestead, the *kažuni* round Vodnjan and the villas Santa Maria and Frappart in Opatija have no category, and the Karst House is linked only through Štanjel's village category."),
    ("30_spotlights.md",
     "- **Commons for all four spotlights.** Not searched. Names from the notes to try: \"Centennial Hall (Wrocław)\", \"Four Domes Pavilion, Wrocław\", \"Saint Paraskevi Orthodox church in Kwiatoń\", \"Temple of St Nicholas, Bodružal\" and \"Wooden churches in the Slovak region of the Carpathian Mountains\"; for SP-2 and SP-3 search \"Průmyslový palác\" and \"Riga Central Market\".",
     f"- **Commons for all four spotlights.** Searched through the Commons API on {D}: every spotlight example now links a category (the former milk pavilion in Riga only through its street), with file counts and photo dates read the same day."),
]
parts = sys.argv[1]
for name, old, new in EDITS:
    p = os.path.join(parts, name)
    s = open(p, encoding="utf-8").read()
    if s.count(old) != 1:
        sys.exit(f"{name}: old text found {s.count(old)} times")
    open(p, "w", encoding="utf-8").write(s.replace(old, new))
    print("edited", name)
