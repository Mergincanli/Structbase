#!/usr/bin/env python3
"""Write notes/commons_verified.md for Run 3 from the Commons category search of 20 December 2026.

Only a category title search was possible (Commons API, list=search, namespace 14, in the built-in
browser of Musti's desktop app) before the browser went offline at 00:49 UTC: file counts, parent
categories and photo dates were not read. Usage: python3 run3_commons_build.py OUT.md
"""
import sys, urllib.parse

def cat_url(title):
    return "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(("Category:" + title).replace(" ", "_"), safe=":,'/")

LABEL = {
 'PL-1': 'Polish attic town house', 'PL-2': 'Gdańsk gabled burgher house', 'PL-3': 'Vistula delta arcaded house',
 'PL-4': 'Polish manor house', 'PL-5': 'Zakopane style', 'PL-6': "Kraków's Young Poland and Talowski",
 'PL-7': "Warsaw's interwar classicism and Art Deco", 'PL-8': 'Upper Silesian miners\' estate',
 'CZ-1': 'Renaissance sgraffito town house', 'CZ-2': 'Prague Baroque', 'CZ-3': 'South Bohemian folk Baroque farmstead',
 'CZ-4': 'Prague Art Nouveau', 'CZ-5': 'Czech Cubism', 'CZ-6': 'Rondocubism',
 'SK-1': 'East Slovak attic town', 'SK-2': 'Central Slovak mining town', 'SK-3': 'Liptov and Orava log village',
 'SK-4': 'Gemer blast-furnace house',
 'HU-1': 'Budapest gallery-courtyard house', 'HU-2': 'Great Plain porch house', 'HU-3': "Lechner's Secession",
 'HU-4': 'Kós and Zrumeczky National Romanticism', 'HU-5': "Szeged's Dóm tér", 'HU-6': 'Budapest iron hall',
 'HU-7': 'Zielinski water tower',
 'SI-1': 'Upper Carniolan farmstead and toplar', 'SI-2': "Plečnik's Ljubljana",
 'HR-1': 'Posavina oak-plank house', 'HR-2': 'early hydroelectric station', 'HR-3': 'Rijeka port warehouse',
}
SECTIONS = [('Poland', 'PL-'), ('Czechia', 'CZ-'), ('Slovakia', 'SK-'), ('Hungary', 'HU-'), ('Slovenia', 'SI-'), ('Croatia', 'HR-')]

# code | category title | what it is (from the title and the notes; nobody has looked at the pictures)
DATA = """
PL-1|Przybyła brothers tenement houses in Kazimierz Dolny|the Przybyła houses on the market square (example in poland.md)
PL-1|Rynek Wielki, Zamość|Zamość's Great Market Square
PL-1|Old Town in Zamość|place category, mixed subjects and dates
PL-1|Chełmno Town hall|Chełmno town hall (example in poland.md)
PL-2|Golden House in Gdańsk|the Golden House, Długi Targ 41/42 (example in poland.md); façade survived 1945, rest rebuilt
PL-2|Wielka Zbrojownia w Gdańsku|the Great Armoury (example in poland.md); gables rebuilt after 1945
PL-2|Mariacka Street in Gdańsk|Mariacka street with its front terraces (example in poland.md); rebuilt after 1945
PL-2|Długi Targ Square in Gdańsk|Długi Targ; rebuilt after 1945
PL-2|Mariacka Gate in Gdańsk|the gate at the end of Mariacka street
PL-3|Mennonite house in Trutnowy|the arcaded house at Trutnowy (example Trutnowy No. 4 in poland.md)
PL-3|Mennonite house in Klecie|the arcaded house at Klecie (example Klecie No. 4 in poland.md)
PL-3|Mennonite house in Marynowy 51/52|an arcaded house in Marynowy; whether it is the example at ul. Podcieniowa 19 is not checked
PL-3|Arcaded House in Nowy Staw|an arcaded house in Nowy Staw
PL-3|Arcaded House in Gniazdowo 28/29|an arcaded house in Gniazdowo
PL-3|Mennonite houses in Pomeranian Voivodeship|umbrella category
PL-3|Arcade houses in Poland|umbrella category
PL-4|Łopuszna Manor House|the Łopuszna manor (example in poland.md)
PL-4|Manor house in Żelazowa Wola|Chopin's birthplace at Żelazowa Wola (example in poland.md)
PL-4|Manor houses in Poland|umbrella category, mixed dates
PL-5|Villa Koliba in Zakopane|Villa Koliba (example in poland.md)
PL-5|Villa Pod Jedlami in Zakopane|Villa Pod Jedlami (example in poland.md)
PL-5|Villa Oksza in Zakopane|Villa Oksza (example in poland.md)
PL-5|Sacred Heart chapel in Zakopane Jaszczurówka|the Jaszczurówka chapel (example in poland.md)
PL-5|Zakopane style architecture|umbrella category for the style
PL-5|Zakopane style architecture in Zakopane|the style in Zakopane itself
PL-6|House under the spider in Kraków|Kamienica Pod Pająkiem, Karmelicka 35 (example in poland.md)
PL-6|Dom pod Globusem w Krakowie|Dom Pod Globusem, Basztowa 11 (example in poland.md)
PL-6|Retoryka Street in Kraków|the street of Talowski's houses
PL-6|7 Retoryka street in Kraków|one of Talowski's Retoryka houses (example in poland.md)
PL-6|9 Retoryka street in Kraków|one of Talowski's Retoryka houses (example in poland.md)
PL-6|Works by Teodor Talowski|umbrella category for Talowski's buildings
PL-6|Interior of Art Palace in Kraków|interior of the Palace of Art only; no exterior category was found under the names tried
PL-7|Bank Gospodarstwa Krajowego building in Warsaw|the BGK building (example in poland.md)
PL-7|Prudential building in Warsaw|the Prudential building
PL-7|Prudential building in Warsaw during World War II|the Prudential in 1939 to 1945: the category title names the war years
PL-7|Aleja Szucha in Warsaw|the avenue of the Szucha 25 ministry (example in poland.md); no category for the building itself was found
PL-8|Nikiszowiec|the estate (examples in industrial_north.md)
PL-8|Workers' houses in Nikiszowiec|the housing blocks
PL-8|Janów-Nikiszowiec|the district
PL-8|Giszowiec|the cottage estate
PL-8|Urban layout of Giszowiec housing estate|plans and aerial views of Giszowiec, by the title
PL-8|Królowa Luiza Mining Museum in Zabrze|the Królowa Luiza mine in Zabrze (named in industrial_north.md)
CZ-1|Náměstí Zachariáše z Hradce|Telč's arcaded main square
CZ-1|Slavonice|place category, mixed subjects and dates
CZ-1|Knížecí dům (Prachatice)|a sgraffito house in Prachatice
CZ-1|Dům U Minuty|the House At the Minute, Prague, whose sgraffito was uncovered in the 1920s (czechia.md)
CZ-2|Church of Saint Nicholas in Malá Strana|St Nicholas's, Malá Strana
CZ-2|Nerudova (Prague)|the street of house signs
CZ-2|U tří pštrosů|the house At the Three Ostriches
CZ-2|Faustův dům|the Faust House on Karlovo náměstí, named in czechia.md as damaged in February 1945
CZ-3|Holašovice|the village (example in czechia.md)
CZ-3|Plástovice|the village (example in czechia.md)
CZ-3|Plástovice čp. 14|a farmstead in Plástovice
CZ-3|Plástovice čp. 18|a farmstead in Plástovice
CZ-3|Plástovice čp. 24|a farmstead in Plástovice
CZ-3|Dolní Nakvasovice|a folk Baroque village
CZ-3|Předslavice|a folk Baroque village with the museum of rural life named in czechia.md
CZ-4|Municipal House (Prague)|the Municipal House
CZ-4|Fantova budova (Praha hlavní nádraží)|the Fanta building of the main station
CZ-4|Fantova budova|a second category under the same name; check which one holds the station building
CZ-5|House of the Black Madonna|the House of the Black Madonna
CZ-5|Diamant House (Prague)|the Diamant House
CZ-5|Kovařovicova vila|the Kovařovic villa
CZ-5|Cubist architecture in Prague|umbrella category
CZ-5|Czech Cubism|umbrella category (art and architecture)
CZ-6|Bank of the Czechoslovak Legions, Prague|Legiobanka
CZ-6|Palác Adria|the Adria Palace
CZ-6|Radiopalác, Prague|Radiopalác
CZ-6|Crematorium in Pardubice|the Pardubice crematorium
CZ-6|Rondocubism in the Czech Republic|umbrella category
CZ-6|Rondocubism in Slovakia|the style in Slovakia
SK-1|Radničné námestie (Bardejov)|Bardejov's town-hall square
SK-1|Levoča Town Hall|Levoča's town hall
SK-1|Spišská Sobota|place category, mixed subjects and dates
SK-1|Bell tower (Spišská Sobota)|the bell tower of Spišská Sobota
SK-2|Banská Štiavnica|place category, mixed subjects and dates
SK-2|Starý zámok, Banská Štiavnica|the Old Castle
SK-2|Klopačka (Banská Štiavnica)|the Klopačka mining building
SK-3|Vlkolínec|the village (example in slovakia.md)
SK-3|Bell tower, Vlkolínec|the 1770 belfry
SK-3|Múzeum oravskej dediny|the Orava village museum (re-erected houses)
SK-3|Čičmany|the village of painted log houses
SK-3|Views of Čičmany|views of the village
SK-3|Radenov dom v Čičmanoch|Raden's house, a museum house in Čičmany
SK-4|Hnúšťa-Likier|place category for Likier (Hnúšťa), named in industrial_south.md; no category for a furnace was found
SK-4|Vlachovo|place category for Vlachovo, the village of the Karol furnace; no category for the furnace was found
SK-4|Červeňany|place category for Červeňany, named in industrial_south.md; no category for the furnace was found
HU-1|Szimpla Kert|the ruin bar at Kazinczy utca 14 (example in hungary.md); today's dressing, not the 1940s look
HU-1|Kazinczy utca (Budapest 7)|the street of the first example
HU-1|Akácfa utca, Budapest|the street of the second example
HU-1|Király utca, Budapest|the street of the third example
HU-1|Dob utca, Budapest|the street of the fourth example
HU-1|Klauzál utca (Budapest 7)|the street named with the fourth example
HU-1|Courtyards in Budapest|umbrella category for courtyards
HU-2|Vernacular architecture of Hungary|umbrella category
HU-2|Vernacular architecture of Hungary by county|umbrella category, by county
HU-2|Tájház|umbrella category for village heritage houses
HU-2|Open air museums in Hungary|umbrella category, including Szentendre
HU-2|Tiszabábolna|place category for a village named in hungary.md
HU-2|Röszke|place category for a village named in hungary.md
HU-2|Taktaharkány|place category for a village named in hungary.md
HU-3|Budapest Museum of Applied Arts|the Museum of Applied Arts (example in hungary.md)
HU-3|Exterior of the Budapest Museum of Applied Arts|its exterior
HU-3|Postal Savings Bank Budapest|the former Postal Savings Bank (example in hungary.md)
HU-3|Roof of the Postal Savings Bank Budapest|its tiled roof
HU-3|Geological Institute of Hungary|the Geological Institute (example in hungary.md)
HU-3|Kecskemét Town Hall|Kecskemét's town hall (example in hungary.md)
HU-3|Saint Ladislaus church in Budapest, Kőbánya|St Ladislaus, Kőbánya (alternative example in hungary.md)
HU-3|Buildings by Ödön Lechner|umbrella category
HU-3|Blue Church (Bratislava)|the Blue Church, the cross-border example
HU-4|Budapest Zoo|the zoo, with the Kós and Zrumeczky buildings among much else
HU-4|Wekerletelep|the Wekerle estate (example in hungary.md)
HU-4|Kós Károly tér (Budapest)|the estate's central square (example in hungary.md)
HU-4|Kós Károly tér, 7 (Budapest)|a house on the central square
HU-4|Kós Károly tér, 10 (Budapest)|a house on the central square
HU-4|Kós Károly tér, 11 (Budapest)|a house on the central square
HU-4|Kós Károly tér, 12 (Budapest)|a house on the central square
HU-4|Kós Károly tér, 15 (Budapest)|a house on the central square
HU-4|Károly Kós|the architect (works and portraits)
HU-5|Dóm tér (Szeged)|the square (example in hungary.md)
HU-5|Szeged cathedral|the Votive Church (example in hungary.md)
HU-5|Views of Szeged cathedral|views of the Votive Church
HU-5|University building in Dóm Square, Szeged|a university building on the square
HU-5|Dóm tér 15 (Szeged)|a building on the square
HU-5|Dömötör tower|the old tower standing on the square
HU-6|Grand Market Hall, Budapest|the Central Market Hall (example in industrial_south.md)
HU-6|Grand Market Hall, Budapest (main facade)|its main front
HU-6|Klauzál Market Hall, Budapest|the Klauzál tér market hall (example in industrial_south.md)
HU-6|Fővám tér|the square in front of the Central Market Hall
HU-6|Historical images of Fővám tér|old views of the square, by the title
HU-6|Budapest-Nyugati pályaudvar|Nyugati station (example in industrial_south.md)
HU-6|Historical images of Budapest-Nyugati pályaudvar|old views of Nyugati station, by the title
HU-6|Budapest-Keleti pályaudvar|Keleti station (example in industrial_south.md)
HU-6|Hold Market Hall, Budapest|the Hold utca hall, one of the four smaller Pest halls opened with the Central Market Hall in 1897 (industrial_south_r2.md)
HU-6|Rákóczi Market Hall, Budapest|the Rákóczi tér hall, one of the four smaller Pest halls opened in 1897 (industrial_south_r2.md)
HU-7|Water tower in Szeged by Szilárd Zielinski|the Szeged water tower (example in industrial_south.md)
HU-7|Water tower (Margaret Island)|the Margaret Island water tower (example in industrial_south.md)
HU-7|Szent István tér (Szeged)|the square of the Szeged water tower
HU-7|Szilárd Zielinski|the engineer
HU-7|Water towers in Budapest|umbrella category
HU-7|Concrete water towers in Hungary|umbrella category
SI-1|Studor v Bohinju|the village (example in slovenia_croatia.md)
SI-1|Hayracks in Studor v Bohinju|its double hayracks (example in slovenia_croatia.md)
SI-1|Oplen House|the Oplen House museum farmhouse (example in slovenia_croatia.md)
SI-1|Land of Hayracks|the open-air museum at Šentrupert (example in slovenia_croatia.md)
SI-1|Simončič Hayrack|the Simončič hayrack (example in slovenia_croatia.md)
SI-1|Roofed double hayracks in Slovenia|the toplar type
SI-1|Hayracks in Slovenia|umbrella category
SI-1|Kozolec|umbrella category for the hayrack
SI-1|Farmhouses in Slovenia|umbrella category
SI-1|Historical images of farmhouses in Slovenia|old views, by the title
SI-2|Triple Bridge|the Triple Bridge (example in slovenia_croatia.md)
SI-2|History of the Triple Bridge|old views of the bridge, by the title
SI-2|National and University Library of Slovenia|the NUK (example in slovenia_croatia.md)
SI-2|Cobblers' Bridge|the Cobblers' Bridge
SI-2|Ljubljana Central Market|the market, with Plečnik's market hall and colonnade
SI-2|Bridges by Jože Plečnik|umbrella category
SI-2|Jože Plečnik|the architect
SI-2|Church of the Ascension of Christ (Bogojina)|Plečnik's Bogojina church (pointer in SI-2)
HR-1|Krapje, Jasenovac|the village of Krapje (example in slovenia_croatia.md)
HR-1|Čigoč|the village of Čigoč (example in slovenia_croatia.md)
HR-1|Open air museum Staro selo, Kumrovec|the Staro selo museum (example in slovenia_croatia.md)
HR-1|Kumrovec|place category
HR-1|Wooden houses in Croatia|umbrella category
HR-2|Ozalj Hydroelectric Power Plant|the Munjara at Ozalj (example in industrial_south.md)
HR-2|Munjara|a second category under the station's local name; check that it is Ozalj's
HR-2|Jaruga Hydroelectric Power Plant|Jaruga (example in industrial_south.md)
HR-2|Old Jaruga Hydroelectric Power Plant|the old Jaruga station
HR-2|Skradinski buk|the falls beside Jaruga
HR-3|Port of Rijeka|the port (examples in industrial_south.md)
HR-3|Rijeka harbour|the harbour
HR-3|Historical images of Rijeka harbour|old views of the harbour, by the title
"""

def main(out):
    rows = [l.split('|') for l in DATA.strip().split('\n')]
    L = ["# Wikimedia Commons categories found for Run 3 (search hits; not fully checked)", "",
         "Found on 20 December 2026, about 00:40 to 00:49 UTC, through the live Wikimedia Commons API (api.php, list=search in the category namespace, every word of a name as an `intitle:` term), run in the built-in browser of Musti's Claude desktop app, because the container cannot reach Commons. **Only this first step was done.** The browser went offline at 00:49 UTC, before the second step that Run 2 made (file counts, parent categories, redirects and photo dates). So each line below says only that a category with this exact title exists on Commons, and what the title and the notes say it is. Nobody has looked at any photograph.", "",
         "For the 1940s look, every category here mixes old and new photographs unless its title says otherwise (\"Historical images of\", \"History of\", \"during World War II\"): the writer adds \"(pick photographs from before 1945)\" to each Commons line.", "",
         "Codes follow `run3_style_list.md` as updated after round 2.", ""]
    n = 0
    for sec, pre in SECTIONS:
        L += [f"## {sec}", ""]
        for code, title, what in rows:
            if code.startswith(pre):
                L.append(f"- **{code} {LABEL[code]}** (category): <{cat_url(title)}> — {what}; file count not read")
                n += 1
        L.append("")
    L += ["## Not checked: the built-in browser was offline", "",
          "No Commons search was made for these entries. Their Commons lines read \"none verified\", with a name to search for:", "",
          "- Latvia: LV-1, LV-2, LV-3, LV-4.",
          "- Shared styles: PLSK-1, CZSK-1, CZSK-2, SKHU-1, HUHR-1, SIHR-1, SIHR-2, SIHR-3.",
          "- Local spotlights: SP-1, SP-2, SP-3, SP-4.",
          "- The names proposed in the round-2 notes (each file's COMMONS CANDIDATES section), for example `Centennial Hall (Wrocław)`, `Dům U Nováků`, `Rijeka railway station` and `Komen`.", "",
          "## Do not use", "",
          "- `Kamienica pod Aniołem`: the title names no town; check that it is the Zamość house at ul. Ormiańska 26 before using it.",
          "- `Uphagen's House`: found, but no notes file describes the house.",
          "- `Teleki Market Hall, Budapest`: found, but no notes file describes this hall.",
          "- `Holy Cross Church (Žale, Ljubljana)`, `Reformed church (Wekerletelep)`, `Our Lady of the Snow Church in Zebegény`, `Holy Trinity Column (Dom Square, Szeged)`: found, but the notes do not tie them to the style.",
          "- `Cukrovar Modřany`, `Sugar factories in the Czech Republic`: CZ-7 left the list after round 2.", "",
          "## Not found under the names tried", "",
          "Kamienica Celejowska (Kazimierz Dolny); the exterior of the Palace of Art (Kraków); Szucha 25 (Warsaw); the Hodek apartment house (Prague); Námestie Majstra Pavla (Levoča); the Spišská Belá belfry; Trojičné námestie, the Calvary and the Thurzo house (Banská Štiavnica); the Etelka and Karol furnaces; Kazinczy utca 14, Akácfa utca 51, Király utca 26 and Dob utca 29 as categories of their own (Budapest); the Bird House and the castle ruins at the Budapest Zoo; the Votive Church under that name (it is `Szeged cathedral`); the Rókus school and the bishop's palace (Szeged); the Kőbánya water tower; the toplar as a title word; Žale cemetery under its own name and the Črna vas church (Ljubljana); Miljacka and Kraljevac (hydroelectric stations); the Rijeka port warehouses.", "",
          "## LINK LOG — OPENED", ""]
    for code, title, what in rows:
        L.append(f"- {cat_url(title)} | Commons category for {code} {LABEL[code]}, found by Commons API category search on 20 December 2026: {what}; file count not read")
    L += ["", "## LINK LOG — NOT OPENED", "", "- None.", ""]
    open(out, 'w', encoding='utf-8').write('\n'.join(L))
    print(out, n, 'category lines')

if __name__ == '__main__':
    main(sys.argv[1])
