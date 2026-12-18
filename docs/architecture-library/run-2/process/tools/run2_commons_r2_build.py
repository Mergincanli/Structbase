# Builds the "Round 2 additions" part of run-2 notes/commons_verified.md from the browser API checks
# of 18 Dec 2026, about 19:18-19:30 UTC (Commons api.php in the built-in browser of Musti's desktop app).
# Usage: python3 run2_commons_r2_build.py commons_verified.md  (rewrites the file in place; run on a local copy)
import urllib.parse, sys, re

def url(title):
    return "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(title.replace(" ", "_"), safe=":,'/")

LABEL = {
 "DE-1": "DE-1 Nuremberg burgher house", "DE-2": "DE-2 Lower Saxon half-timbered house", "DE-3": "DE-3 Dresden Baroque",
 "DE-4": "DE-4 Berlin tenement and Jugendstil fronts", "DE-5": "DE-5 Kontorhaus and Brick Expressionism",
 "DE-6": "DE-6 interwar traditionalism and stone civic", "DE-7": "DE-7 Speicherstadt warehouse", "DE-8": "DE-8 Ruhr colliery",
 "AT-1": "AT-1 Ringstraße and Zinshaus", "AT-2": "AT-2 Vienna Secession and Wagner school", "AT-3": "AT-3 Red Vienna Gemeindebau",
 "AT-4": "AT-4 Vierkanthof", "AT-5": "AT-5 Semmering resort", "AT-6": "AT-6 Vienna Stadtbahn",
 "CH-1": "CH-1 Bern arcade house", "CH-2": "CH-2 Bernese farmhouse", "CH-3": "CH-3 Appenzell house",
 "CH-4": "CH-4 Belle Époque grand hotel", "CH-5": "CH-5 Jura watchmaking town", "CH-6": "CH-6 Heimatstil and Style Sapin",
 "CH-7": "CH-7 Alpine railway",
 "DEAT-1": "DEAT-1 Inn-Salzach and Tyrolean town house", "DEAT-2": "DEAT-2 onion-dome Baroque", "DEAT-3": "DEAT-3 Lüftlmalerei",
 "DEAT-4": "DEAT-4 brick gasholder", "DECH-1": "DECH-1 Lake Constance painted town house", "DECH-2": "DECH-2 Upper Rhine power station",
 "ATCH-1": "ATCH-1 Engadine house", "CHIT-1": "CHIT-1 piode stone house", "CHIT-2": "CHIT-2 Lombard arcaded town",
 "DEPL-1": "DEPL-1 Prussian red-brick public building", "DEPL-2": "DEPL-2 Baltic resort villa",
 "DECZ-1": "DECZ-1 Umgebindehaus", "DECZ-2": "DECZ-2 Egerland farmstead", "ATCZ-1": "ATCZ-1 Habsburg imperial yellow",
 "ATCZ-2": "ATCZ-2 wine-cellar lane", "ATCZ-3": "ATCZ-3 Habsburg spa town", "ATHU-1": "ATHU-1 Pannonian long house",
 "SP-1": "SP-1 Wuppertal Schwebebahn", "SP-2": "SP-2 Böttcherstraße", "SP-3": "SP-3 Mathildenhöhe", "SP-4": "SP-4 Lucerne covered bridges",
}
SECTIONS = [
 ("Germany", ["DE-1", "DE-2", "DE-3", "DE-4", "DE-5", "DE-6", "DE-7", "DE-8"]),
 ("Austria", ["AT-1", "AT-2", "AT-3", "AT-4", "AT-5", "AT-6"]),
 ("Switzerland", ["CH-1", "CH-2", "CH-3", "CH-4", "CH-5", "CH-6", "CH-7"]),
 ("Shared styles: Germany and Austria", ["DEAT-1", "DEAT-2", "DEAT-3", "DEAT-4"]),
 ("Shared styles: Germany and Switzerland", ["DECH-1", "DECH-2"]),
 ("Shared styles: Austria and Switzerland", ["ATCH-1"]),
 ("Shared styles: Switzerland and Italy", ["CHIT-1", "CHIT-2"]),
 ("Shared styles: Germany and Poland", ["DEPL-1", "DEPL-2"]),
 ("Shared styles: Germany and Czechia", ["DECZ-1", "DECZ-2"]),
 ("Shared styles: Austria and Czechia", ["ATCZ-1", "ATCZ-2", "ATCZ-3"]),
 ("Shared styles: Austria and Hungary", ["ATHU-1"]),
 ("Local spotlights", ["SP-1", "SP-2", "SP-3", "SP-4"]),
]

# code|category title|files|subcategories|first non-hidden parent categories (as returned)|note
DATA = """
DE-1|Pilatushaus (Nürnberg)|42|0|1480s architecture in Nuremberg; Beim Tiergärtnertor (Nürnberg); Built in Bavaria in 1489; Corner houses in Nuremberg|the round-2 notes name it as a late-Gothic burgher house standing in pre-war fabric; date scan below
DE-1|Weißgerbergasse (Nürnberg)|39|21|Sankt Sebald (Nürnberg); Streets in Nuremberg; Weißgerber streets in Germany|street of half-timbered houses on the Sebald side; date scan below
DE-1|Weißgerbergasse 30 (Nürnberg)|3|0|Cultural heritage monuments in Sankt Sebald (Nürnberg); Timber framing in Nuremberg; Weißgerbergasse (Nürnberg)|one house in the street; dates not checked
DE-1|Weißgerbergasse 37 (Nürnberg)|9|0|Apartment buildings in Sankt Sebald (Nürnberg); Corner houses in Nuremberg; Cultural heritage monuments in Sankt Sebald (Nürnberg); Maxplatz (Nürnberg)|one corner house; dates not checked
DE-1|Beim Tiergärtnertor (Nürnberg)|56|11|Sankt Sebald (Nürnberg); Squares in Nuremberg|the square by the Tiergärtnertor; date scan below
DE-1|Sandstone buildings in Nuremberg|41|206|Sandstone buildings in Bavaria by district; Sandstone buildings in Bavaria by municipality; Sandstone buildings in Germany by city|umbrella for sandstone colours; mixed dates
DE-1|Cultural heritage monuments in Sankt Sebald (Nürnberg)|100|203|Cultural heritage monuments in Nuremberg; Sankt Sebald (Nürnberg)|umbrella for the Sebald side; mixed dates
DE-1|Altstadtfreunde Nürnberg|92|1|Historical societies in Germany|houses restored by the society; the round-2 notes say this is mostly post-war work: check dates
DE-2|Eickesches Haus|12|0|17th-century houses in Lower Saxony; Cultural heritage monuments in Einbeck; Marktstraße (Einbeck); Renaissance houses in Lower Saxony|the carved merchant house in Einbeck; date scan below
DE-2|Timber framing in Einbeck|75|6|Buildings in Einbeck; Timber framing in Landkreis Northeim|Einbeck's half-timbered houses; date scan below
DE-2|Cultural heritage monuments in Einbeck|423|111|Cultural heritage monuments in Landkreis Northeim; Cultural heritage monuments in Lower Saxony by municipality; Einbeck|umbrella; mixed dates
DE-3|Kronentor (Zwinger, Dresden)|532|0|1710s architecture in Dresden; Exterior of Zwinger, Dresden; Gates in Dresden; Sandstone buildings in Dresden|the Zwinger crown gate; date scan below (it found files of 1932, 1933 and 1942)
DE-3|Wallpavillon (Zwinger, Dresden)|273|2|Built in Dresden in 1728; Built in Dresden in 1964; Destroyed in Dresden in 1945; Exterior of Zwinger, Dresden|its parent categories say destroyed in 1945 and built again in 1964: use only views dated before February 1945 (and the 1945 ruin views as a damage reference); date scan below
DE-3|Rampische Straße, Dresden|88|7|Streets in Dresden by name; Streets in Innere Altstadt (Dresden)|the Baroque street off the Neumarkt (the round-2 notes' house no. 29 has no category of its own); date scan below
DE-4|Hackesche Höfe|60|6|Art Nouveau architecture in Berlin; August Endell; Built in Berlin in 1906; Commerce buildings in Berlin-Mitte|Endell's glazed-brick courts; the round-2 notes say court I was restored in 1993–1997 and the street front is a 1997 re-creation: use pre-war views for the front; date scan below
DE-5|Montanhof|17|0|Buildings in Hamburg-Altstadt; Buildings in Hamburg by name; Built in Hamburg in 1926; Cultural heritage monuments in Hamburg-Altstadt; Hermann Distel|Kontorhaus of 1926 per its parent categories; date scan below
DE-5|Miramarhaus|26|0|Buildings in Hamburg-Altstadt; Buildings in Hamburg by name; Built in Hamburg in 1922; Cultural heritage monuments in Hamburg-Altstadt; Kontorhausviertel|the round-2 notes say it lost its pitched roof in the bombing, so today's photographs show a later roof; date scan below
DE-5|Meßberghof|45|1|Buildings in Hamburg-Altstadt; Buildings in Hamburg by name; Built in Hamburg in 1924; Cultural heritage monuments in Hamburg-Altstadt|the round-2 notes say it was the Ballinhaus until 1938; date scan below
DE-5|Mohlenhof|26|0|Buildings in Hamburg-Altstadt; Buildings in Hamburg by name; Built in Hamburg in 1928; Burchardstraße (Hamburg)|date scan below
DE-6|Mustersiedlung Ramersdorf|40|2|Cultural heritage ensembles in Munich; Cultural heritage monuments in Ramersdorf; Franz Ruf; Houses in Munich built in 1934|the 1934 Munich model settlement; date scan below
DE-6|Detlev-Rohwedder-Haus|6|5|Built in Berlin in 1936; Bundesministerium der Finanzen; Cultural heritage monuments in Berlin-Mitte; Detlev Karsten Rohwedder|today's Federal Finance Ministry; the round-2 notes name it as the former Air Ministry: flags, emblems and insignia stay blank in any prompt; date scan below
DE-8|Zeche Hannover|45|14|1870 establishments in Bochum; Bochum-Hordel; Coal mines at the Ruhr by name; Coal mines in Bochum|the Bochum colliery with its Malakow tower; date scan below
DE-8|Malakow-Turm (Zeche Julius-Philipp)|8|0|Cultural heritage monuments in Bochum (Stadtbezirk Süd); Malakoff towers; Medical museums in Germany; Museums in Bochum|another Malakow tower, a museum today per its parent categories; date scan below
AT-4|Vierkanter in Austria|45|12|Carré farmhouses; Courtyard farms in Austria; Farmhouses in Austria|type category for four-sided farms; date scan below
AT-4|Buildings in Österreichisches Freilichtmuseum|0|74|Buildings in open air museums in Austria; Structures in Österreichisches Freilichtmuseum|the Stübing open-air museum's buildings (74 subcategories, no files of its own); museum buildings, mostly moved there
AT-4|Farmhouses in Upper Austria|188|79|Agricultural buildings in Upper Austria; Farmhouses in Austria; Houses in Upper Austria|broad; mixed dates
AT-4|Courtyard farms in Austria|0|3|Courtyard farms; Farm buildings in Austria|only subcategories
AT-5|Hotel-Sanatorium-Kurhaus Semmering|31|0|Built in Lower Austria in 1909; Cultural heritage monuments in Semmering; Franz von Krauß; Heimatstil in Lower Austria; Hotels in Semmering|the Kurhaus, built 1909 per its parent categories; date scan below
AT-5|Grand Hotel de l'Europe, Bad Gastein|41|1|Bad Gastein (locality); Built in Salzburg (state) in 1909; Casinos in Austria; Cultural heritage monuments in Bad Gastein; Former hotels in Austria|built 1909 per its parent categories; date scan below
AT-6|Unter St. Veit metro station|10|0|Metro line U4 (Vienna); Metro stations in Vienna; Transport in Penzing; Unterbaumgarten|the round-2 notes say the Stadtbahn halt was destroyed on 21 February 1945, so these are photographs of a later station; date scan below
AT-6|Schottenring metro station|134|1|Built in Vienna in 1978; Franz-Josefs-Kai, Vienna; Metro line U2 (Vienna); Metro line U4 (Vienna)|today's station is of 1978 per its parent categories; the date scan found one 1925 view of the Stadtbahn station (below): use only that
AT-6|Stadtpark metro station|105|2|Built in Vienna in 1898; Metro line U4 (Vienna); Metro stations in Vienna; Railway stations opened in 1899|Wagner's station of 1898 per its parent categories; date scan below
AT-6|Metro line U4 (Vienna)|161|23|Public transport routes designated 4 in Austria; Vienna U-Bahn lines|today's U-Bahn line on the old Wiental and Donaukanal lines; mostly modern photographs
AT-6|Images from Wien am Anfang des XX. Jahrhunderts|177|0|Vienna in the 1900s|plates from a book on Vienna, all dated 1905 in their metadata (date scan below); which plates show the Stadtbahn was not checked
CH-2|Ballenberg 321 - Farm of Madiswil BE|15|0|Ballenberg areas: 3 Berner Mittelland; Ballenberg buildings by number; Madiswil|the Madiswil farmhouse, moved to the Ballenberg open-air museum; dates not checked
CH-2|Ballenberg 311 - House of Rapperswil|5|0|Ballenberg areas: 3 Berner Mittelland; Ballenberg buildings by number; Rapperswil BE|the Rapperswil house in the museum; dates not checked
CH-2|Ballenberg 382: Stöckli from Köniz|9|0|Ballenberg areas: 3 Berner Mittelland; Ballenberg buildings by number; Köniz|a Stöckli (the retirement house) from Köniz in the museum; dates not checked
CH-2|Stöckli, 1883 (Ober Brandösch 146a, Trub)|2|0|Bauernhaus Ober-Brandösch; Cultural properties of local significance in Trub|the Stöckli of the Ober-Brandösch farm, dated 1883 by its name; dates not checked
CH-3|Ballenberg 911 – Farmhouse from Brülisau|3|0|Ballenberg areas: 9 Ostschweiz; Ballenberg buildings by number; Brülisau|the Brülisau house of the round-2 notes, in the museum; dates not checked
CH-3|Dorfplatz (Gais AR)|10|12|Dorf squares in Switzerland; Streets in Gais AR|the village square of Gais; dates not checked
CH-3|Haus zum Neuen Ochsen, Gais|7|0|Buildings in Gais AR; Built in Switzerland in 1796; Cultural properties of national significance in Gais AR; Dorfplatz (Gais AR); Konrad Langenegger (master builder)|built 1796 per its parent categories; dates not checked
CH-3|Kirchplatz 1, Heiden|3|0|Buildings in Heiden AR; Cultural properties of local significance in Heiden AR|one house on the Heiden church square; dates not checked
CH-3|Kirchplatz 3, Heiden|1|0|Buildings in Heiden AR; Cultural properties of local significance in Heiden AR|one house on the Heiden church square; dates not checked
CH-3|Kirchplatz 4, Heiden|1|0|Buildings in Heiden AR|one house on the Heiden church square; dates not checked
CH-3|Kirchplatz 6, Heiden|1|0|Buildings in Heiden AR; Cultural properties of local significance in Heiden AR|one house on the Heiden church square; dates not checked
CH-3|Kirchplatz 9, Heiden|1|0|Buildings in Heiden AR; Cultural properties of local significance in Heiden AR|one house on the Heiden church square; dates not checked
CH-4|Suvretta House|22|0|Cultural properties of regional significance in St. Moritz; Hotels in St. Moritz; Hotels in Switzerland by name|Karl Koller's hotel (round-2 notes); date scan below (15 files dated 1839–1945)
CH-4|Grand Hotel St. Moritz|16|0|Built in Switzerland in 1905; Destroyed in Switzerland in 1944; Hotels in St. Moritz; Hotels in Switzerland by name|built 1905 and destroyed 1944 per its parent categories, so every view is of the lost building; date scan below
CH-4|Karl Koller (architect)|3|4|1873 births; 1946 deaths; 20th-century architects from Switzerland; Births in Bad Ragaz|the architect's category (his buildings are subcategories)
CH-4|Grand Hotel National (Luzern)|18|0|Buildings designed by Emil Vogt; Built in Switzerland in 1869; Cultural properties of national significance in Lucerne; Haldenstrasse (Luzern)|the round-2 notes say its ornament stayed until 1957/58: use views from before then; date scan below
CH-4|Hotel Schweizerhof (Luzern)|29|0|Cultural properties of national significance in Lucerne; Hotels in Lucerne; Hotels in Switzerland by name; Schweizerhofquai (Luzern)|date scan below
CH-4|Nationalquai (Luzern)|7|1|Streets in Lucerne|the hotel quay; dates not checked
CH-4|Haldenstrasse (Luzern)|2|10|Streets in Lucerne|the hotel street; dates not checked
CH-4|Grand Hotel Carlton (St. Moritz)|20|0|Buildings designed by Emil Vogt; Cultural properties of regional significance in St. Moritz; Hotels in St. Moritz; Hotels in Switzerland by name|not researched in the notes; date scan below
CH-4|Grand Hotel Victoria (St. Moritz)|12|0|Cultural properties of regional significance in St. Moritz; Hotels in St. Moritz; Hotels in Switzerland by name; St. Moritz-Bad|not researched in the notes; date scan below
CH-7|Gotthard rail tunnel - northern portal|30|0|Buildings in Göschenen; Gotthard rail tunnel; Göschenen railway station; Rail tunnel portals in Switzerland|the Göschenen portal; date scan below
CH-7|Gotthard rail tunnel|107|5|15 kilometer tunnels; Cultural properties of regional significance in Göschenen; Gotthard pass; Gotthardbahn|the tunnel; date scan below
CH-7|Göschenen railway station|93|2|Bahnhofplatz (Göschenen); Buildings in Göschenen; Cisalpino stations in Switzerland; Cultural properties of regional significance in Göschenen|the round-2 notes say the station was rebuilt in 1957: old views only; date scan below
CH-7|Historical images of the Gotthardbahn|192|16|Gotthardbahn; Historical images of rail transport in Switzerland; History of rail transport in Switzerland|old views of the line; date scan below (156 files dated 1839–1945, and SBB Historic albums as subcategories)
DEAT-1|Braunau am Inn|91|11|Bezirk Braunau; Cities in Upper Austria|town category, mixed subjects and dates; date scan below
DEAT-1|Via dei Portici 20 (Bolzano)|1|0|Buildings in Bolzano; Cultural heritage monuments in Bolzano; Via dei Portici (Bolzano)|one Bozen arcade house (the name Lauben 20 (Bozen) is an empty redirect to it); dates not checked
DEAT-1|Stadtplatz (Mühldorf am Inn)|149|14|Streets and squares in Mühldorf am Inn|the Mühldorf square; date scan below
DEAT-1|Ludwigstraße (Neuötting)|23|63|Ludwig streets in Bavaria; Streets and squares in Neuötting|the Neuötting street; most of its 63 subcategories are single houses; date scan below
DEAT-2|Salzburger Dom|2|10|81-meter-tall buildings in Austria; Architectural basilicas in Salzburg (state); Baroque cathedrals; Baroque churches in Salzburg|Salzburg Cathedral (the English name is an empty redirect to it); mostly subcategories; date scan below
DEAT-2|Dome of Salzburg Cathedral|7|0|Church domes in Austria; Church elements in Salzburg (state); Exterior of Salzburg Cathedral|the round-2 notes say the dome collapsed on 16 October 1944, so today's dome is the rebuilt one; date scan below
DEAT-2|St. Peter und Paul (Mittenwald)|44|2|Churches in Dekanat Werdenfels-Rottenbuch; Churches in Mittenwald; Cultural heritage monuments in Mittenwald; Lüftlmalerei in Mittenwald|Mittenwald parish church with its painted tower; date scan below (one 1938 file)
DEAT-2|Pfarrkirche St. Nikolaus Tannheim (Tirol)|14|1|Baroque churches in Tyrol; Buildings by Johann Jakob Herkomer; Churches in Austria built in 1724; Churches in Bezirk Reutte|the Tannheim church of the round-2 notes; date scan below
DEAT-3|Lüftlmalerei in Tyrol (state)|26|9|Lüftlmalerei in Austria; Murals in Tyrol (state)|Tyrolean painted fronts; date scan below
DEAT-3|Lüftlmalerei in Mittenwald|23|23|Culture of Mittenwald; Lüftlmalerei in Upper Bavaria|date scan below
DEAT-3|Lüftlmalerei in Garmisch-Partenkirchen|34|21|Art of Garmisch-Partenkirchen; Lüftlmalerei in Upper Bavaria|date scan below
DEAT-3|Lüftlmalerei in Oberammergau|45|22|Culture of Oberammergau; Lüftlmalerei in Upper Bavaria|date scan below
DEAT-3|Lüftlmalerei in Reutte|0|7|Lüftlmalerei in Tyrol (state); Reutte|only subcategories
DEAT-3|Pilatushaus (Oberammergau)|45|0|Buildings in Oberammergau; Built in Bavaria in 1775; Cultural heritage monuments in Oberammergau; Culture of Oberammergau|the painted house of the round-2 notes (painted 1784 per the notes); date scan below
DEAT-3|Grünes Haus, Reutte|21|1|16th-century houses in Tyrol (state); Cultural heritage monuments in Reutte; Green buildings in Austria; Houses in Reutte; Johann Jakob Zeiller|the painted house in Reutte (J. J. Zeiller is a parent category); date scan below
DECH-1|Rathaus, Stein am Rhein|41|0|Cultural properties of national significance in Stein am Rhein; Murals in Stein am Rhein; Rathausplatz (Stein am Rhein); Timber framing in Stein am Rhein|the town hall with its painted front (round-2 notes: painted about 1900); date scan below
DECH-1|Cultural properties of national significance in Stein am Rhein|5|11|Cultural properties in Stein am Rhein; Cultural properties of national significance in Switzerland by city; Cultural properties of national significance in the canton of Schaffhausen|umbrella
DECH-1|Rathaus Meersburg|18|0|Buildings in Meersburg; Cultural heritage monuments in Meersburg; Town halls in Bodenseekreis|date scan below
DECH-1|Buildings in Meersburg|75|34|Architecture of Meersburg; Buildings in Bodenseekreis by municipality; Buildings in Germany by city|umbrella; mixed dates
DECH-1|Cultural heritage monuments in Meersburg|32|33|Cultural heritage monuments in Baden-Württemberg by municipality; Cultural heritage monuments in Bodenseekreis; Culture of Meersburg|umbrella; mixed dates
DECH-1|Buildings in Konstanz|656|232|Buildings in Germany by city; Buildings in Landkreis Konstanz by municipality; Konstanz|very large umbrella; mixed dates
ATCH-1|Chasa Cläglüna, Ardez|4|0|Buildings in Ardez; Cultural properties of regional significance in Scuol; Engadinerhaus|dates not checked
ATCH-1|Chasa Pult, Zuoz|4|0|Buildings in Zuoz; Cultural properties of national significance in Zuoz; Houses in the canton of Graubünden|dates not checked
ATCH-1|Chesa Planta Sur (Plazzet 28, Zuoz)|9|0|Buildings in Zuoz; Cultural properties of regional significance in Zuoz|dates not checked
ATCH-1|Chasa Wieland|4|0|Cultural properties of national significance in Scuol; Engadinerhaus; Houses in Scuol; Scuol (Ort)|dates not checked
ATCH-1|Vnà|121|2|Engadin; Ramosch; Swiss Heritage Sites in the canton of Graubünden; Swiss Heritage Sites of type village|the village of the round-2 ISOS sheet; date scan below
ATCH-1|Rechelerhaus Ladis|4|0|Cultural heritage monuments in Ladis; Ladis|the Tyrolean house of the round-2 notes; dates not checked
ATCH-1|Stockerhaus (Ladis)|13|0|Cultural heritage monuments in Ladis; Ladis|dates not checked
ATCH-1|Museum Tiroler Bauernhöfe|33|7|1974 establishments in Austria; Agriculture in Tyrol (state); Agriculture museums in Austria; Kramsach|the open-air museum at Kramsach (farms moved there); dates not checked
ATCH-1|Burgeis|30|22|Villages in Mals; Vinschgau|the South Tyrol village of the round-2 notes; date scan below
CHIT-1|Sonogno|147|8|Former municipalities in the canton of Ticino; Swiss Heritage Sites in the canton of Ticino; Valle Verzasca; Villages in Verzasca, Switzerland|date scan below (1934 photographs)
CHIT-1|Broglio (Lavizzara)|7|1|Swiss Heritage Sites in the canton of Ticino; Swiss Heritage Sites of type village; Valle Maggia; Villages in Lavizzara|the Valle Maggia village of the round-2 notes (the name Broglio alone is a disambiguation page); date scan below
CHIT-1|Soglio, Switzerland|69|3|Swiss Heritage Sites in the canton of Graubünden; Swiss Heritage Sites of type village; Val Bregaglia; Via Bregaglia|date scan below (1939 photographs)
CHIT-1|Hotel Palazzo Salis, Soglio|8|0|Buildings in Soglio, Switzerland; Cultural properties of national significance in Bregaglia; Hotels in Bregaglia; Hotels in Switzerland by name|dates not checked
CHIT-1|Palazzo Salis (Bondo)|2|0|Bondo, Switzerland; Buildings in Bregaglia; Cultural properties of national significance in Bregaglia; Palaces in Switzerland|dates not checked
CHIT-1|Croveo|31|1|Villages in Baceno|the Ossola village of the round-2 notes; date scan below
CHIT-2|Teatro Galletti (Domodossola)|4|0|Buildings in Domodossola; Palaces in Domodossola|the theatre on the market square (round-2 notes); date scan below
DEPL-1|Main Post Office in Bydgoszcz|208|1|1880s architecture in Bydgoszcz; 1890s architecture in Bydgoszcz; Brick buildings in Kuyavian-Pomeranian Voivodeship; Cultural heritage monuments in Bydgoszcz|the Bromberg (Bydgoszcz) main post office of the round-2 notes; date scan below
DEPL-1|Main post office in Gliwice|49|0|1900s architecture in Poland; Cultural heritage monuments in Gliwice; Dolnych Wałów Street in Gliwice; Gothic Revival architecture in Poland|by its parent categories a Gothic Revival post office of the 1900s on Dolnych Wałów Street, so not the 1887 neo-Renaissance post office of the round-2 notes; usable as another Gleiwitz (Gliwice) brick post office; date scan below
DEPL-2|Delbrückstraße 13 (Heringsdorf)|8|0|Cultural heritage monuments in Heringsdorf; Delbrückstraße (Heringsdorf); Villas in Heringsdorf (Usedom)|named on the Heringsdorf monument list (round-2 notes); date scan below
DEPL-2|Grenzstraße 1 (Heringsdorf)|3|0|Cultural heritage monuments in Heringsdorf; Grenzstraße (Heringsdorf); Villas in Heringsdorf (Usedom)|dates not checked
DEPL-2|Villa Westfalia (Heringsdorf)|3|0|Cultural heritage monuments in Heringsdorf; Kulmstraße (Heringsdorf); Villas in Heringsdorf (Usedom)|dates not checked
DEPL-2|Maxim-Gorki-Straße 49 (Heringsdorf)|2|0|Cultural heritage monuments in Heringsdorf; Maxim-Gorki-Straße (Heringsdorf)|dates not checked
DEPL-2|Maxim-Gorki-Straße 51 (Heringsdorf)|1|0|Cultural heritage monuments in Heringsdorf; Maxim-Gorki-Straße (Heringsdorf); Villas in Heringsdorf (Usedom)|dates not checked
DEPL-2|Villa Quisisana (Binz)|11|0|Accommodation buildings in Binz; Cultural heritage monuments in Binz; Houses in Mecklenburg-Vorpommern built in 1890; Strandpromenade (Binz)|date scan below
DEPL-2|Villa Ruscha (Binz)|3|0|Accommodation buildings in Binz; Bäderarchitektur in Binz; Cultural heritage monuments in Binz; Strandpromenade (Binz)|dates not checked
DEPL-2|Kaiser-Wilhelm-Brücke (Heringsdorf)|43|0|Bridges named after royalty; Buildings destroyed by fire in Germany; Built in Mecklenburg-Vorpommern in 1893; Destroyed in Germany in 1958|the timber pier of 1893, destroyed in 1958 per its parent categories, so every view is of the lost pier; date scan below (31 files dated 1839–1945)
DECZ-1|Klippelgasse (Obercunnersdorf)|3|6|Streets in Obercunnersdorf|the lane of the Schunkelhaus (round-2 notes); date scan below
DECZ-1|Cultural heritage monuments in Obercunnersdorf|67|127|Cultural heritage monuments in Kottmar; Obercunnersdorf (Kottmar)|the village's listed Umgebinde houses; date scan below
DECZ-1|Cultural heritage monuments in Neusalza-Spremberg|20|13|Cultural heritage monuments in Landkreis Görlitz; Cultural heritage monuments in Saxony by municipality; Neusalza-Spremberg|includes the Reiterhaus per the round-2 notes; dates not checked
DECZ-1|Umgebinde by region|0|10|Architecture by region by style; Umgebinde|only subcategories (regions)
DECZ-2|Timber framed buildings in Cheb District|75|44|Buildings in Cheb District; Timber framed buildings in Karlovy Vary Region; Timber framed buildings in the Czech Republic by district|Egerland framing on the Czech side; date scan below
DECZ-2|Cultural heritage monuments in Bad Neualbenreuth|24|8|Bad Neualbenreuth; Cultural heritage monuments in Landkreis Tirschenreuth; Cultural heritage monuments in Upper Palatinate by municipality|the Neualbenreuth farms of the round-2 notes; dates not checked
DECZ-2|Buildings in Bad Neualbenreuth|45|9|Bad Neualbenreuth; Buildings in Landkreis Tirschenreuth; Buildings in Upper Palatinate by municipality|date scan below
DECZ-2|Velká Šitboř|7|1|Districts of Milíkov (Cheb District); Milíkov (Cheb District)|the village of the 1764 cart shed (round-1 notes); date scan below
ATCZ-2|Kellergasse in the Czech Republic|0|7|Kellergasse|only subcategories (Czech cellar lanes)
ATCZ-2|Cultural monuments in Petrov (Hodonín District)|21|2|Cultural monuments in Hodonín District; Petrov (Hodonín District)|includes the Plže cellars per the round-2 notes; date scan below
ATCZ-2|Kellergassen in Mailberg|0|2|Kellergassen in Bezirk Hollabrunn; Mailberg|only subcategories
ATCZ-2|Kellergassen in Bezirk Mistelbach|0|33|Bezirk Mistelbach; Kellergassen in Lower Austria by district; Kellergassen in Weinviertel|33 lane subcategories
ATCZ-2|Kellergassen in Bezirk Hollabrunn|1|22|Bezirk Hollabrunn; Kellergassen in Lower Austria by district; Kellergassen in Weinviertel|22 lane subcategories
ATCZ-2|Cultural heritage monuments in Heiligenbrunn|3|7|Cultural heritage monuments in Bezirk Güssing; Heiligenbrunn|the listed log cellars of the round-2 notes are in its subcategories (not checked)
ATCZ-2|Agricultural buildings in Burgenland|20|12|Agricultural buildings in Austria by state; Agriculture in Burgenland; Buildings in Burgenland by function|date scan below
ATCZ-3|Trinkhalle (Bad Ischl)|29|0|Auböckplatz; Buildings in Bad Ischl; Built in Austria in 1831; Cultural heritage monuments in Bad Ischl|the pump room of 1829–31 (round-2 notes); date scan below
ATHU-1|Farmhouses in Burgenland|57|16|Agricultural buildings in Burgenland; Farmhouses in Austria; Houses in Burgenland|date scan below
ATHU-1|Cultural heritage monuments in Lutzmannsburg|12|4|Cultural heritage monuments in Bezirk Oberpullendorf; Lutzmannsburg|home of the Tschardakenhof (round-2 notes); dates not checked
SP-1|Stations of Wuppertal Schwebebahn|0|25|Monorail stations; Rapid transit stations in North Rhine-Westphalia; Train stations in Wuppertal; Wuppertal Schwebebahn infrastructure|one subcategory per station; check each against the round-2 notes (several stations were rebuilt)
SP-1|Zeitreise Schwebebahn|0|36|Educational trails in Wuppertal; Wuppertaler Schwebebahn|an educational trail per its parent categories, not a photo archive; contents not checked
SP-1|Rebuilt buildings in Wuppertal|0|17|Buildings in Wuppertal by condition; Rebuilt buildings in Germany by city; Rebuilt buildings in North Rhine-Westphalia|a list of what was rebuilt: use it to avoid rebuilt stations
SP-2|Haus des Glockenspiels|86|0|Böttcherstraße, Bremen; Carillon clocks with automata; Cultural heritage monuments in Mitte (Bremen)|date scan below (one 1934 file)
SP-2|Der Lichtbringer by Bernhard Hoetger in Bremen, Böttcherstraße|40|0|1936 reliefs; 1936 sculptures in Germany; Art Deco in Germany; Hinter dem Schütting (Bremen)|the 1936 relief (round-2 notes: put up ungilded in 1936); date scan below
SP-2|Robinson Crusoe Haus|20|2|Brick buildings in Bremen; Built in Bremen (state) in 1931; Böttcherstraße, Bremen; Eduard Scotland|the round-2 notes say it was rebuilt in 1954; date scan below
SP-2|Ludwig Roselius Museum|62|1|Brick buildings in Bremen; Böttcherstraße, Bremen; Cultural heritage monuments in Mitte (Bremen); Museums in Bremen|the closest category to the Roselius-Haus (no category of that name was found); whether it is the same building was not checked; dates not checked
SP-3|Haus Behrens, Darmstadt|32|1|1st Darmstadt Artists’ Colony Exhibition (1901); Art Nouveau in Darmstadt; Buildings by Peter Behrens; Cultural heritage monuments in Darmstadt|Behrens's villa of 1901; date scan below
SP-3|Haus Deiters|14|0|Art Nouveau in Darmstadt; Cultural heritage monuments in Darmstadt; Darmstadt in the 21st century; Houses in Darmstadt|the round-2 notes say it is the one colony house undamaged in the war; date scan below
SP-3|Art Nouveau in Darmstadt|15|11|Art Nouveau architecture in Germany by city; Art Nouveau architecture in Hesse; Art in Darmstadt; Buildings in Darmstadt|umbrella
SP-3|Buildings by Peter Behrens|8|37|Works by Peter Behrens|architect umbrella
SP-3|Joseph Maria Olbrich|44|28|1867 births; 1908 deaths; Births in Opava|the architect's person category (works are subcategories)
SP-4|Wasserturm Luzern|299|0|Cultural properties of national significance in Lucerne; Defense towers in Switzerland; Kapellbrücke; Water towers in Switzerland|the tower at the Kapellbrücke; date scan below (photographs of 1936 and 1937)
SP-4|Holzbrücke Bad Säckingen|91|1|0.2-kilometer bridges in Germany; 13th-century bridges in Baden-Württemberg; Bridges in Landkreis Waldshut; Bridges in Stein, Aargau|the covered Rhine bridge (DE–CH); date scan below
SP-4|Museggmauer|69|10|Cultural properties of national significance in Lucerne; Town walls of Lucerne|Lucerne's town wall and towers above the bridges; date scan below
"""

# code|file title|date field|caption (uploader's description)|categories|note
FILES = """
DE-2|File:Eickesches Haus 575-vh.jpg|2011-04-03|Eicke's House, timberframe built around 1612 in Einbeck, last restauration 2008, today: tourist information|Eickesches Haus|a 2011 photograph taken after the 2008 restoration: shape reference only, not 1940s colour
DECH-1|File:Rathaus-Stein-am-Rhein.JPG|2011-07-18|Hotel de ville de Stein am Rhein|Rathaus, Stein am Rhein|a 2011 photograph
DECH-1|File:Stein am Rhein Haus 'Zum steinernen Trauben'.jpg|2008-07-19|Haus 'Zum steinernen Trauben'|Haus Steinerner Trauben (Rathausplatz 11 / Bärengass 12, Stein am Rhein)|a 2008 photograph of a painted house on the Rathausplatz
DECH-1|File:Erker und Fassadenmalereien in Stein am Rhein.jpg|2020-03-08|Stein am Rhein: Oriel windows and murals|Buildings in Stein am Rhein; Murals in Stein am Rhein; Oriel windows in the canton of Schaffhausen|a 2020 photograph of oriels and painted fronts
SP-3|File:Haus Behrens Pläne DKD 1901 02.jpg|(none)|Haus Behrens|Deutsche Kunst und Dekoration, vol. 9 (1901-1902); Floor plans of buildings in Hesse; Floor plans of houses; Haus Behrens, Darmstadt|plans of the house as published in the 1901–1902 volume of Deutsche Kunst und Dekoration (by its categories): a measuring source
CH-7|File:Göschenen traforo Gottardo portale nord.jpg|2013-10-16|The northern portal of the Gotthard railway tunnel with the Roman numeral for the year 1882 of the inauguration ceremony. The right portal is the actual tunnel. The left tunnel was built around 1960.|Gotthard rail tunnel - northern portal|a 2013 photograph; by its caption the right-hand portal is the 1882 tunnel and the left-hand one was built about 1960, so for the 1940s leave the left portal out
CH-4|File:Suvretta House Grundriss Erdgeschoss.jpg|1917|Hotel Suvretta House, Grundriss Erdgeschoss mit Schnitt durch Festsaal und Restaurant|Floor plans of hotels; Karl Koller (architect); Suvretta House|the ground-floor plan with a section through the ballroom and restaurant, dated 1917: a measuring source
CH-4|File:Grand Hotel St. Moritz 1904-1944 LBS SR02-10480.jpg|1933-01-01|Grand Hotel St. Moritz 1904-1944: Sightseeing-Flüge Anfang der 1930er-Jahre statt, bei der Swissair zwischen 1932 und 1934|1930 in St. Moritz; 1930 in aviation in Switzerland; Aircraft with snow in Switzerland; CH-157 (aircraft)|dated 1933; its categories are aircraft categories, so the aeroplane may be the main subject and the hotel a backdrop
SP-4|File:Zollamt Säckingerbrücke in Stein AG (Gebäude).JPG|6 July 2012|Zollinspektorat Stein-Bad Säckingen (Aargau) — Dienstgebäude.|Zollamt Säckingerbrücke|a 2012 photograph of the customs office at the Stein end of the bridge; the building's own date is not given
ATCZ-3|File:Kolonnade Eingang Marianske Lazne.jpg|2011-08-09|The entrance to the Main or Cast-iron Colonnade in Mariánské Lázně in the Czech Republic .|Lázeňská kolonáda (Mariánské Lázně)|a 2011 photograph of the colonnade entrance
DEPL-2|File:Heringsdorf, Gesellschaftshaus und Weißes Schloss, D0163-3.jpg|2018-06-23|(a link to a web page of old Heringsdorf views)|Buildings in Heringsdorf (Usedom); History of Heringsdorf (Usedom); Views of Heringsdorf (Usedom); Weißes Schloss (Heringsdorf)|the only file of the Weißes Schloss (its category page was never created); the date field is the 2018 upload ("own work"), but it sits in History of Heringsdorf and its caption links to a page of old views, so it may be an old postcard (not checked)
"""

# code|category|files scanned|dated 1839-1945|of them 1930-1945|top files year~title~~...|subcats name~files~subcats;;...
SCAN = r"""
DE-1|Pilatushaus (Nürnberg)|42|3|0|1872~Photo - Pilatushaus - 1872.jpg~~1854~William Bell Scott - Albrecht Duerer on the Balcony of his House.jpeg~~1850~Het Pilatushuis in Neurenberg Pilatus Haus (titel op object) Nürnberg (serietitel op object) Deutschland (serietitel op object), RP-F-F13601.jpg|
DE-1|Weißgerbergasse (Nürnberg)|39|1|0|1906~Alt-Nürnbergs Profanarchitektur T 095.jpg|
DE-1|Beim Tiergärtnertor (Nürnberg)|56|2|0|1907~Nürnberg (7493633822).jpg~~1854~William Bell Scott - Albrecht Duerer on the Balcony of his House.jpeg|History of Beim Tiergärtnertor (Nürnberg)~13~1
DE-2|Eickesches Haus|12|1|0|1900~Einbeck, Niedersachsen - Altdeutsches Haus (Zeno Ansichtskarten).jpg|
DE-2|Timber framing in Einbeck|75|0|0||
DE-3|Kronentor (Zwinger, Dresden)|500|28|5|1942~PK 009096 Dresden, Zwinger, Kronentor und Sophienkirche.jpg~~1933~Fotothek df hauptkatalog 0129050 Dresden. Zwinger mit Kronentor gegen Sophienkirche.jpg~~1932~Fotothek df ps 0000697 Stadt ^ Stadtimpressionen.jpg|
DE-3|Wallpavillon (Zwinger, Dresden)|273|26|11|1945~Fotothek df ps 0000115 001 Zwinger. Ruine des Wallpavillons und der nördlichen B.jpg~~1945~Fotothek df ps 0000115 002 Zwinger. Ruine des Wallpavillons und der nördlichen B.jpg~~1945~Fotothek df ps 0001049 Schlösser ^ Lustschlösser.jpg|
DE-3|Rampische Straße, Dresden|88|6|2|1935~Fotothek df ps 0000536 Stadt ^ Stadtlandschaften.jpg~~1930~Bundesarchiv B 145 Bild-P019710, Dresden, Rampesche Strasse 7.jpg~~1920~Oppler Rampische Gasse 1920.jpg|
DE-4|Hackesche Höfe|60|1|0|1915~Treppenhaus zum Theater Fm1035665 Bildarchiv Foto Marburg Foto unbekannt; 1915.jpg|
DE-5|Montanhof|17|0|0||
DE-5|Miramarhaus|26|0|0||
DE-5|Meßberghof|45|0|0||
DE-5|Mohlenhof|26|1|1|1936~BASA-3K-7-355-10-Cultural review of the nations in Hamburg, 1936.jpg|
DE-6|Mustersiedlung Ramersdorf|40|0|0||
DE-6|Detlev-Rohwedder-Haus|6|0|0||
DE-8|Zeche Hannover|45|1|0|1892~Zeche Hannover Schacht III - IV in Bochum 1892.jpg|
DE-8|Malakow-Turm (Zeche Julius-Philipp)|8|1|0|1920~Julius-Phil (1).jpg|
AT-4|Vierkanter in Austria|45|0|0||
AT-5|Hotel-Sanatorium-Kurhaus Semmering|31|0|0||
AT-5|Grand Hotel de l'Europe, Bad Gastein|41|0|0||
AT-6|Unter St. Veit metro station|10|0|0||
AT-6|Schottenring metro station|134|1|0|1925~Wiener Stadtbahn Station Schottenring 1925.jpg|
AT-6|Stadtpark metro station|105|0|0||
AT-6|Images from Wien am Anfang des XX. Jahrhunderts|177|177|0|1905~S 102 Abb 43 Aufnahmsgebäude der öst.-ung. Staatseisenbahn-Gesellschaft.jpg~~1905~S 105 Abb 47 Ansicht des Südbahnhofes.jpg~~1905~S 106 Abb 48 Vestibül des Südbahnhofes.jpg|
CH-4|Suvretta House|22|15|0|1923~CH-NB Photoglob-Wehrli EAD-WEHR-32268-B.tif~~1921~CH-NB Photoglob-Wehrli EAD-WEHR-30059-B.tif~~1919~ETH-BIB-Suvretta-Haus aus 300 m-Inlandflüge-LBS MH01-001498.tif|
CH-4|Grand Hotel National (Luzern)|18|2|0|1904~AG Grand Hotel National 1904.jpg~~1904~AG Grand Hotel National 1904 Amortisationsplan.jpg|
CH-4|Hotel Schweizerhof (Luzern)|29|9|0|1910~CH-NB Photoglob-Wehrli EAD-WEHR-11762-B.tif~~1902~Hotel Schweizerhof Lucerna na druku firmowym.jpg~~1900~LUNCH (held by) HOTEL SCHWEIZERHOF LUCERNE (at) "(LUCERNE,SWITZERLAND?)" (FOREIGN;HOTEL;) (NYPL Hades-274794-469069).tiff|
CH-4|Grand Hotel Carlton (St. Moritz)|20|10|2|1934~ETH-BIB-St. Moritzer-See, Fokker CH-162, Dragon Rapide HB-ARA der "Aero St. Gallen" sowie Dewoitine D-27 und Fokker C-V der schweiz. Fliegertruppe, Winter 1934-40-Inlandflüge-LBS MH05-28-06.tif~~1934~ETH-BIB-St. Moritzer-See, Fokker CH-162, Dragon Rapide HB-ARA der "Aero St. Gallen" sowie Dewoitine D-27 und Fokker C-V der schweiz. Fliegertruppe, Winter 1934-40-Inlandflüge-LBS MH05-28-07.tif~~1925~ETH-BIB-St. Moritz, Samedan v. S.-Inlandflüge-LBS MH01-004965.tif|
CH-4|Grand Hotel Victoria (St. Moritz)|12|2|0|1910~Hotel Victoria St Moritz 1910.jpg~~1906~CH-NB Photoglob-Wehrli EAD-WEHR-7008-B.tiff|
CH-4|Grand Hotel St. Moritz|16|15|5|1934~ETH-BIB-St. Moritz, Palace Hotel-Inlandflüge-LBS MH01-008079.tif~~1934~ETH-BIB-St. Moritzer-See, Fokker CH-162, Dragon Rapide HB-ARA der "Aero St. Gallen" sowie Dewoitine D-27 und Fokker C-V der schweiz. Fliegertruppe, Winter 1934-40-Inlandflüge-LBS MH05-28-08.tif~~1934~ETH-BIB-St. Moritzer-See, Fokker CH-162, Dragon Rapide HB-ARA der "Aero St. Gallen" sowie Dewoitine D-27 und Fokker C-V der schweiz. Fliegertruppe, Winter 1934-40-Inlandflüge-LBS MH05-28-06.tif|
CH-7|Gotthard rail tunnel - northern portal|30|9|0|1908~Göschenen Tunnel CH-NB Photoglob-Wehrli EAD-WEHR-15240-B (cropped).webp~~1907~Göschenen Tunnel CH-NB Photoglob-Wehrli EAD-WEHR-14767-B (cropped).webp~~1905~SBB Historic - F VARIA 00002 032 Gotthardtunnel Nordportal mit Expresszug.tiff|
CH-7|Göschenen railway station|93|19|0|1928~CH-NB Photoglob-Wehrli EAD-WEHR-35185-B.tif~~1928~CH-NB Photoglob-Wehrli EAD-WEHR-35188-B — Göschenen, Ort und Bahnhof, August 1928.tiff~~1910~CH-NB Photoglob-Wehrli EAD-WEHR-12315-B.tif|
CH-7|Historical images of the Gotthardbahn|192|156|4|1941~SBB Historic - F 112 00049 018 - Ce 6 8 III 14304 nach Absturz beim Pianotondotunnel.tif~~1940~SV 340 13 - Gotthard, Biaschina, Blick nach oben, Pianotondo-Viadukt.tif~~1938~SV 291 08 - Bahnhof und Stadt Lugano, Pfingstverkehr, Blick von der Via Lucerna.tif|SBB Historic - A tire d'aile par le Saint Gothard~62~0;;SBB Historic - Album Schutzbauten an der Gotthardlinie~82~0;;SBB Historic - Bewachung der Gotthardbahn im Ersten Weltkrieg~40~0;;SBB Historic - Gotthard~385~0;;SBB Historic - Photographische Ansichten der Gotthardbahn~198~0;;SBB Historic - Sammlung historischer Fotos und Zeichnungen der Gotthardbahn~79~0
CH-7|Gotthard rail tunnel|107|13|0|1914~FreggioAndPratoSpiralTunnelsBetweenRodi-FiessoAndFaidoStationsOnSouthernRampToGotthardTunnel.jpg~~1914~LongitudinalProfileGotthardtbahnAndTunnelSwitzerland.jpg~~1914~PianotondoAndTraviSpiralTunnelsOnSouthernRampOfGotthardbahn.jpg|
DEAT-1|Braunau am Inn|91|1|1|EXCLUDED|History of Braunau am Inn~16~8
DEAT-1|Stadtplatz (Mühldorf am Inn)|149|0|0||
DEAT-1|Ludwigstraße (Neuötting)|23|0|0||
DEAT-2|Salzburger Dom|2|0|0||History of Salzburg Cathedral~4~3
DEAT-2|Dome of Salzburg Cathedral|7|0|0||
DEAT-2|St. Peter und Paul (Mittenwald)|44|1|1|1938~CH-NB - Deutschland, Mittenwald- Häuser - Annemarie Schwarzenbach - SLA-Schwarzenbach-A-5-18-049.jpg|
DEAT-2|Pfarrkirche St. Nikolaus Tannheim (Tirol)|14|0|0||
DEAT-3|Lüftlmalerei in Mittenwald|23|0|0||
DEAT-3|Lüftlmalerei in Garmisch-Partenkirchen|34|0|0||
DEAT-3|Lüftlmalerei in Oberammergau|45|0|0||
DEAT-3|Pilatushaus (Oberammergau)|45|0|0||
DEAT-3|Grünes Haus, Reutte|21|0|0||
DEAT-3|Lüftlmalerei in Tyrol (state)|26|0|0||
DECH-1|Rathaus, Stein am Rhein|41|1|0|1908~Automobil i Stein am Rhein - TEK - TEKA0118311.tif|
DECH-1|Rathaus Meersburg|18|1|0|1850~Karl Theodor von Dalberg Rathaus Meersburg.jpg|
ATCH-1|Vnà|121|1|1|1934~ETH-BIB-Unterengadin von Süden, mit Ramosch, Vna und Fluchthorn im Hintergrund-Inlandflüge-LBS MH01-007965.tif|
ATCH-1|Burgeis|30|1|0|1899~Tony Grubhofer Burgeis Abtei Marienberg 1899.jpg|
CHIT-1|Sonogno|147|5|4|1934~CH-NB Archive Rudolf Zinggeler EAD-ZING-15696.tif~~1934~CH-NB Archive Rudolf Zinggeler EAD-ZING-15699.tif~~1934~CH-NB Archive Rudolf Zinggeler EAD-ZING-15721.tif|
CHIT-1|Soglio, Switzerland|69|3|3|1939~ETH-BIB-Soglio, Gässchen von Süden-Dia 247-12152.tif~~1939~ETH-BIB-Soglio, Gasse von Westen-Dia 247-12151.tif~~1939~ETH-BIB-Soglio, Einfahrt, Strasse-Dia 247-12154.tif|
CHIT-1|Croveo|31|4|4|1937~Fig 32 bis, 32 ter e 34, croveo sbarramento al passo, p146, dis nigra, nigra il novarese.jpg~~1937~Fig 32, sbarramento a croveo, fronte a ponente, p147, foto nigra, nigra il novarese.jpg~~1937~Fig 33, sbarramento a croveo, fronte a levante, p147, foto nigra, nigra il novarese.jpg|
CHIT-1|Broglio (Lavizzara)|7|1|1|1931~CH-NB Archive Rudolf Zinggeler EAD-ZING-15773.tif|
CHIT-2|Teatro Galletti (Domodossola)|4|0|0||
DEPL-1|Main Post Office in Bydgoszcz|208|1|0|1924~Flood in Poland (1924)k, Bydgoszcz.jpg|
DEPL-1|Main post office in Gliwice|49|0|0||
DEPL-2|Villa Quisisana (Binz)|11|0|0||
DEPL-2|Kaiser-Wilhelm-Brücke (Heringsdorf)|43|31|0|1929~Usedom- Unter der Landungsbrücke in Heringsdorf - LABW - Staatsarchiv Freiburg W 134 Nr. 008005A.jpg~~1929~Usedom- Unter der Landungsbrücke in Heringsdorf - LABW - Staatsarchiv Freiburg W 134 Nr. 008005B.jpg~~1925~Usedom Postkarte 036.jpg|
DEPL-2|Delbrückstraße 13 (Heringsdorf)|8|0|0||
DECZ-1|Cultural heritage monuments in Obercunnersdorf|67|0|0||
DECZ-1|Klippelgasse (Obercunnersdorf)|3|0|0||
DECZ-2|Timber framed buildings in Cheb District|75|0|0||
DECZ-2|Velká Šitboř|7|0|0||
DECZ-2|Buildings in Bad Neualbenreuth|45|0|0||
ATCZ-2|Cultural monuments in Petrov (Hodonín District)|21|0|0||
ATCZ-2|Agricultural buildings in Burgenland|20|0|0||
ATHU-1|Farmhouses in Burgenland|57|0|0||
ATCZ-3|Trinkhalle (Bad Ischl)|29|1|0|1845~Heinrich Schönfeld Trinkhalle in Ischl.jpg|
SP-2|Haus des Glockenspiels|86|1|1|1934~BremenHoetgerHdG01.jpg|
SP-2|Der Lichtbringer by Bernhard Hoetger in Bremen, Böttcherstraße|40|1|0|1927~Lichtbringer 1927.jpg|
SP-2|Robinson Crusoe Haus|20|0|0||
SP-3|Haus Behrens, Darmstadt|32|6|1|1931~Peter Behrens, Darmstadt House Garden.jpg~~1913~Abb. 7. Haus Behrens in Darmstadt.jpg~~1901~MusikzimmerHausBehrensSchiedmayer.jpg|
SP-3|Haus Deiters|14|1|0|1901~Haus Deiters Muthesius Das moderne Landhaus und seine innere Ausstattung (1904).jpg|
SP-4|Wasserturm Luzern|299|22|5|1937~ETH-BIB-Luzern, Kappelbrücke-Dia 247-10815.tif~~1937~Kappelbrücke in 1937, Leo Wehrli (ETH-BIB-Luzern, Kappelbrücke-Dia 247-10815).tif~~1936~Luzern - KMB - 16001000180586.jpg|
SP-4|Holzbrücke Bad Säckingen|91|1|0|1890~Saeckingen 1900.jpg|
SP-4|Museggmauer|69|15|3|1937~ETH-BIB-Luzern, Müsegg Reuss aufwärts-Dia 247-10676.tif~~1931~Lucerna 1931 foto ZSzcz 10.jpg~~1931~Lucerna zurich006 (2).jpg|
"""

SCAN_NOTES = {
 "Images from Wien am Anfang des XX. Jahrhunderts": "the three named are main-line station plates (Staatsbahn and Südbahnhof), not the Stadtbahn; the other plates were not checked",
 "Grand Hotel Carlton (St. Moritz)": "the 1934 files are aircraft photographs on the frozen lake (by their titles), with the hotels at most as a backdrop",
 "Grand Hotel St. Moritz": "the 1934 files are aerial or aircraft photographs (by their titles); the 15 dated files are all of the lost hotel's lifetime",
 "Historical images of the Gotthardbahn": "the 1941 file shows a locomotive after a crash at the Pianotondo tunnel (by its title)",
 "Croveo": "the 1937 files are figures from a book on the road barrier at Croveo (by their titles), not views of the houses",
 "Braunau am Inn": "the one file is a US Army photograph of two soldiers (by its title), left out here as no use as a building reference",
 "Main Post Office in Bydgoszcz": "a 1924 flood photograph, from the years when Bydgoszcz was already Polish",
 "Wallpavillon (Zwinger, Dresden)": "the 1945 files show the ruin (by their titles): a damage reference",
 "Kaiser-Wilhelm-Brücke (Heringsdorf)": "the pier as it stood (built 1893, destroyed 1958)",
}

DO_NOT_USE = [
 ("Post-War Modernism in Nuremberg", "59 files, 95 subcategories", "post-war buildings by its name (the round-2 notes list it only so that it is avoided)"),
 ("Seebrücke Heringsdorf", "76 files, 1 subcategory", "its parent categories say built in Mecklenburg-Vorpommern in 1995: today's pier, not the 1893 timber pier, and none of its files is dated before 1946. Use Kaiser-Wilhelm-Brücke (Heringsdorf), its subcategory, above"),
 ("Schwebebahn station Vohwinkel", "66 files, 4 subcategories", "its parent categories say built in Wuppertal in 2007, and none of its 66 files is dated before 1946: not the station hit on 1 January 1945"),
 ("File:Wuppertal - Schwebebahn Kluse 02 ies.jpg", "taken 31 December 2007, in Schwebebahn station Kluse", "the round-2 notes say Kluse burned out in June 1943, so this shows a later station"),
 ("Kleinsiedlungen", "8 files, 1 subcategory", "its only parent is Populated places in Germany, so it is not clearly about the 1930s small-settlement house: contents not checked"),
]

EMPTY = [
 "Empty redirects, with the working name above: Lauben 20 (Bozen) (to Via dei Portici 20 (Bolzano)), Grand-Hotel National, Luzern (to Grand Hotel National (Luzern)), Salzburg Cathedral (to Salzburger Dom).",
 "Disambiguation pages: Broglio (the Valle Maggia village is Broglio (Lavizzara)); Soglio (the Bregaglia village is Soglio, Switzerland).",
 "Weißes Schloss (Heringsdorf): the category page was never created; it holds one file, listed under files above.",
]

NOT_FOUND = [
 "Meyers Hof (Berlin): no category under that name, and searches for \"Meyers Hof\" and \"Ackerstraße 132\" found nothing on the Wedding tenement. Flag for Musti.",
 "Rampische Straße 29 (Dresden): no category; use Rampische Straße, Dresden above.",
 "Montanhof (Hamburg) and Miramar-Haus (Hamburg): use Montanhof and Miramarhaus above. Kronentor (Dresden) and Wallpavillon (Dresden): use the \"(Zwinger, Dresden)\" names above.",
 "Haus des Glockenspiels (Bremen), Lichtbringer (Bremen) and Robinson-Crusoe-Haus (Bremen): use the names above. Roselius-Haus (Bremen): not found; a search for \"Roselius\" found Ludwig Roselius Museum (above).",
 "Kirchplatz (Heiden): no category for the square; only single houses (above).",
 "Casa Tomé or Casa Tomè (Poschiavo): not found (a search found other Poschiavo houses, not checked).",
 "The 1887 post office of Gleiwitz (Gliwice) at Plac Inwalidów Wojennych 10–12: not found; Main post office in Gliwice (above) is a different building.",
]

def esc(t):
    return t

def build_part():
    rows = [ln.split("|") for ln in DATA.strip().split("\n")]
    files = [ln.split("|") for ln in FILES.strip().split("\n")]
    scan = [ln.split("|") for ln in SCAN.strip().split("\n")]
    out, log = [], []
    out.append("# Round 2 additions")
    out.append("")
    out.append("Checked on 18 December 2026, about 19:18 to 19:30 UTC, the same way as the round-1 part above (Commons API in the built-in browser of Musti's desktop app: categoryinfo, non-hidden parent categories, page text of empty categories, category search for the names that did not exist, and for single files the date field and the uploader's caption). The names came from the COMMONS CANDIDATES sections of the eight round-2 notes files, including the search terms they suggested. **Nobody looked at the pictures: every link below is checked by caption and metadata only.** Writers: use only the Commons URLs in this file, describe them by name and by the facts in the note, and do not construct others.")
    out.append("")
    by = {}
    for r in rows:
        by.setdefault(r[0], []).append(r)
    fby = {}
    for f in files:
        fby.setdefault(f[0], []).append(f)
    for sec, codes in SECTIONS:
        lines = []
        for c in codes:
            for code, title, nf, ns, parents, note in by.get(c, []):
                t = "Category:" + title
                cnt = f"{nf} files" + (f", {ns} subcategor{'y' if ns == '1' else 'ies'}" if ns != "0" else "")
                lines.append(f"- **{LABEL[code]}** (category): <{url(t)}> — {cnt}; parent categories include {parents}; {note}")
                log.append(f"- {url(t)} | Commons category for {LABEL[code]}; {cnt}; parent categories include {parents}; {note}")
            for code, title, date, cap, cats, note in fby.get(c, []):
                lines.append(f"- **{LABEL[code]}** (file): <{url(title)}> — date field {date}; caption \"{cap}\"; in {cats}; {note}")
                log.append(f"- {url(title)} | Commons file for {LABEL[code]}; date field {date}; in {cats}; {note}")
        if lines:
            out.append(f"## Round 2: {sec}")
            out.append("")
            out.extend(lines)
            out.append("")
    # date scan
    out.append("## Round 2: period photographs by metadata date")
    out.append("")
    out.append("For each category below, the check listed up to 500 of its files and read each file's date field (DateTimeOriginal), then kept the files whose earliest year in that field falls between 1839 and 1945, as in the round-1 scan. **A date field is the uploader's statement, not a check of the picture. Nobody looked at the pictures.** The files named are the latest-dated ones before 1946.")
    out.append("")
    sby = {}
    for s in scan:
        sby.setdefault(s[0], []).append(s)
    for sec, codes in SECTIONS:
        for c in codes:
            if c not in sby:
                continue
            out.append(f"### {LABEL[c]}")
            out.append("")
            for code, cat, scanned, n, n30, top, subs in sby[c]:
                t = "Category:" + cat
                if n == "0":
                    out.append(f"- **{t}**: <{url(t)}> — none of {scanned} files scanned is dated before 1946 in its metadata")
                else:
                    verb = "is" if n == "1" else "are"
                    their = "its" if n == "1" else "their"
                    out.append(f"- **{t}**: <{url(t)}> — {n} of {scanned} files scanned {verb} dated 1839–1945 in {their} metadata, {n30} of them 1930–1945" + (f"; {SCAN_NOTES[cat]}" if cat in SCAN_NOTES else ""))
                    if top and top != "EXCLUDED":
                        for item in top.split("~~"):
                            y, ft = item.split("~", 1)
                            ftitle = "File:" + ft
                            out.append(f"  - {y}: <{url(ftitle)}> ({ftitle})")
                            log.append(f"- {url(ftitle)} | Commons file in {t} for {LABEL[code]}; dated {y} in its metadata (not checked against the picture)")
                if subs:
                    for sub in subs.split(";;"):
                        sname, sf, ss = sub.split("~")
                        st = "Category:" + sname
                        out.append(f"  - subcategory: <{url(st)}> ({st}; {sf} files, {ss} subcategor{'y' if ss == '1' else 'ies'}; its name suggests old views, contents not checked)")
                        log.append(f"- {url(st)} | Commons category (subcategory of {t}) for {LABEL[code]}; {sf} files, {ss} subcategories; contents not checked")
            out.append("")
    out.append("## Round 2: do not use")
    out.append("")
    for name, cnt, why in DO_NOT_USE:
        out.append(f"- {name} ({cnt}): {why}.")
    out.append("")
    out.append("## Round 2: exist but empty (soft redirects or disambiguation pages)")
    out.append("")
    for e in EMPTY:
        out.append(f"- {e}")
    out.append("")
    out.append("## Round 2: not found under the names tried")
    out.append("")
    for e in NOT_FOUND:
        out.append(f"- {e}")
    out.append("")
    return "\n".join(out), log

def main(path):
    text = open(path, encoding="utf-8").read()
    if "# Round 2 additions" in text:
        sys.exit("already has a Round 2 additions part")
    part, log = build_part()
    i = text.index("## LINK LOG — OPENED")
    j = text.index("## LINK LOG — NOT OPENED")
    opened = text[i:j].rstrip("\n") + "\n" + "\n".join(log) + "\n\n"
    new = text[:i] + part + "\n" + opened + text[j:]
    new = new.replace("# Wikimedia Commons links checked for Run 2 (round-1 candidates)", "# Wikimedia Commons links checked for Run 2 (round-1 and round-2 candidates)", 1)
    open(path, "w", encoding="utf-8").write(new)
    print(f"added {len(log)} log lines; part {len(part)} chars")

if __name__ == "__main__":
    main(sys.argv[1])
