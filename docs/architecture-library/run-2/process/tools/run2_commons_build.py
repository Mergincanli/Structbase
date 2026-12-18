# Builds run-2 notes/commons_verified.md from the browser API checks of 18 Dec 2026.
# Data lines: codes|category title|files|subcategories|first non-hidden parent categories (as returned).
import urllib.parse, sys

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

DATA = """
DE-1|Fembohaus Nürnberg|285|1|1590s architecture in Nuremberg; Buildings in Sankt Sebald (Nürnberg); Built in Bavaria in 1596
DE-1|Albrecht-Dürer-Haus|69|4|15th-century architecture in Nuremberg; 1871 establishments in Germany; Albrecht-Dürer-Straße (Nürnberg)
DE-1|Nassauer Haus|58|1|Buildings in Sankt Lorenz (Nürnberg); Gothic architecture in Nuremberg
DE-1|History of Nassauer Haus|36|0|History of Karolinenstraße (Nürnberg); History of Königstraße (Nürnberg); History of buildings in Nuremberg
DE-1|Pellerhaus|86|3|1600s architecture in Nuremberg; Archives in Bavaria; Buildings in Sankt Sebald (Nürnberg)
DE-1|Chörlein in Nürnberg|183|7|Bay windows in Middle Franconia; Windows in Nuremberg
DE-1|Bombing of Nuremberg in World War II|47|0|Bombing of Germany in World War II; History of Nuremberg; World War II destructions in Nuremberg
DE-1|Altstadt (Nürnberg)|114|4|Nuremberg; Old towns in Bavaria
DE-2|Knochenhaueramtshaus (Hildesheim)|118|1|1520s houses in Germany; 1520s timber framing in Lower Saxony; 16th-century houses in Lower Saxony
DE-2|Brusttuch|46|1|Buildings in Goslar by name; Cultural heritage monuments in Goslar; Hoher Weg (Goslar)
DE-2|Schnitzarbeiten am Haus Brusttuch|8|0|Brusttuch; Sculptures in Goslar
DE-2|Poststraße 8 (Celle)|27|0|1530s timber framing in Germany; Buildings in Celle; Built in Lower Saxony in 1532
DE-2|Old Town of Quedlinburg|154|2|Collegiate Church, Castle, and Old Town of Quedlinburg; Old towns in Saxony-Anhalt
DE-2|Rathaus Alsfeld|65|0|1510s timber framing in Hesse; Built in Hesse in 1516; Cultural heritage monuments in Alsfeld
DE-2|Haus Wertheym|37|0|1600s architecture in Frankfurt am Main; Buildings in Frankfurt-Altstadt; Buildings in Frankfurt am Main by name
DE-2|Ostzeile|34|6|Buildings in Frankfurt-Altstadt; Buildings in Frankfurt am Main by name; Ensembles of buildings in Frankfurt am Main
DE-2|Großer und Kleiner Engel|65|0|Buildings in Frankfurt am Main by name; Built in Frankfurt am Main in 1562; Built in Frankfurt am Main in 1984
DE-2|Historischer Marktplatz (Hildesheim)|69|7|Market squares in Hildesheim
DE-3|Zwinger, Dresden|144|14|1700s architecture in Dresden; Baroque architecture in Dresden; Buildings in Innere Altstadt (Dresden)
DE-3|Königstraße, Dresden|45|23|König streets in Germany; Streets in Dresden by name; Streets in Innere Neustadt
DE-3|Ruin of the Frauenkirche, Dresden|122|1|Frauenkirche (Dresden); Ruins in Dresden; Ruins of churches in Saxony
DE-3|Neumarkt, Dresden|913|37|Innere Altstadt (Dresden); Markets in Dresden; Streets in Dresden by name
DE-3|Bombing of Dresden in World War II|28|3|1945-02-13; 1945 events in Dresden; 1945 fires in Germany
DE-4|Chamissoplatz (Berlin-Kreuzberg)|8|5|Arndtstraße (Berlin-Kreuzberg); Squares in Berlin-Kreuzberg; Things named after Adelbert von Chamisso
DE-4|Denkmalensemble Chamissoplatz|129|2|Arndtstraße (Berlin-Kreuzberg); Chamissoplatz (Berlin-Kreuzberg); Cultural heritage monuments in Berlin-Kreuzberg
DE-4|Ensemble Senefelder Platz (Berlin-Prenzlauer Berg)|0|4|Cultural heritage monuments in Berlin-Prenzlauer Berg
DE-4|Ainmillerstraße 22 (München-Schwabing)|29|0|Ainmillerstraße (München); Art Nouveau houses in Schwabing-Freimann; Cultural heritage monuments in Schwabing
DE-4|Römerstraße 11 (München)|14|0|Art Nouveau houses in Schwabing-West; Buildings in Schwabing-West; Built in Munich in 1899
DE-5|Chilehaus|264|3|1920s architecture in Hamburg; Art Deco architecture in Hamburg; Buildings by Fritz Höger
DE-5|Speicherstadt and Kontorhaus District with Chilehaus|2|7|Cultural heritage monuments in Hamburg; World Heritage Sites in Hamburg
DE-5|Sprinkenhof|15|3|1920s architecture in Hamburg; 1940s architecture in Hamburg; Art Deco architecture in Hamburg
DE-5|Sprinkenhof facade decorations by Ludwig Kunstmann|16|0|Facades in Hamburg; Sculptures by Ludwig Kunstmann; Sprinkenhof
DE-5|Kontorhausviertel|18|23|20th-century architecture in Hamburg; Brick Expressionism in Hamburg; Brick buildings in Hamburg-Altstadt
DE-5|Anzeiger-Hochhaus|80|5|Brick Expressionism in Hanover; Buildings by Fritz Höger; Built in Hannover in 1928
DE-5|Kirche am Hohenzollernplatz (Berlin)|45|1|1930s brick churches in Berlin; Architectural basilicas in Berlin; Art Deco architecture in Berlin
DE-5|Bombing of Hamburg in World War II|26|4|1943 fires; Bombing of Germany in World War II; Events in Hamburg in the 1940s
DE-5|Operation Gomorrha|9|0|1943 in Hamburg; Bombing of Hamburg in World War II; World War II destructions in 1943
DE-6|Stuttgart Hauptbahnhof|28|17|Buildings in Stuttgart-Mitte; Dead-end train stations; ICE stations
DE-6|Kochenhofsiedlung|13|0|Architecture exhibitions; Buildings in Stuttgart; Cultural heritage monuments in Stuttgart-Nord
DE-6|Kreuzkirche (Stuttgart-Hedelfingen)|9|0|1930s churches in Stuttgart; Built in Stuttgart in 1930; Churches in Baden-Württemberg built in 1930
DE-6|Haus der Kunst Munich|98|6|Art approved by the Nazi regime; Art museums in Munich; Built in Munich in 1937
DE-7|Speicherstadt|489|33|19th-century architecture in Hamburg; Brick buildings in Hamburg-HafenCity; Cultural heritage monuments in Hamburg-HafenCity
DE-7|Block D (Speicherstadt)|13|2|Historical storage buildings in Speicherstadt; Kehrwieder (street in Hamburg)
DE-7|Block E (Speicherstadt)|23|0|Historical storage buildings in Speicherstadt
DE-7|Block L (Speicherstadt)|25|2|Am Sandtorkai; Historical storage buildings in Speicherstadt
DE-7|Block P (Speicherstadt)|27|0|Historical storage buildings in Speicherstadt
DE-7|Neuer Wandrahm|17|1|Streets in Hamburg-HafenCity; Streets in Hamburg by name; Wandrahm
DE-7|Kehrwieder (street in Hamburg)|38|2|Kehrwieder; Streets in Hamburg-HafenCity; Streets in Hamburg by name
DE-8|Zollverein Coal Mine industrial complex|610|19|1851 establishments in Essen; Coal in art; Coal mines at the Ruhr by name
DE-8|Zeche Zollern|32|3|1899 establishments in Dortmund; Coal mines at the Ruhr by name; Coal mines in Dortmund
DE-8|Zeche Westhausen|10|6|1872 establishments in Dortmund; Bodelschwingher Straße (Dortmund); Coal mines at the Ruhr by name
DE-8|Zeche Holland 1/2|18|2|Coal mines in Gelsenkirchen; Route der Industriekultur; Zeche Holland
DE-8|Winding engine house of Zeche Holland 1/2|6|0|Winding engine houses in Gelsenkirchen; Zeche Holland 1/2
DE-8|Zeche Osterfeld|8|6|1879 establishments in Oberhausen; Coal mines at the Ruhr by name; Coal mines in Oberhausen
DE-8|Zeche Prosper II|28|9|Knappenstraße (Bottrop); Prosperstraße (Bottrop); Zeche Prosper
DE-8|Malakoff towers|24|14|Winding towers
AT-1|Palais Ephrussi|30|3|Built in Vienna in 1873; City palaces; Cultural heritage monuments in Innere Stadt, Vienna
AT-1|Heinrichhof|9|1|Built in Vienna in 1863; Destroyed in 1954; Former structures of Vienna
AT-1|History of the exterior of the Vienna State Opera House|73|0|Exterior of Vienna State Opera House; History of the Vienna State Opera
AT-1|Vienna State Opera|19|12|August Sicard von Sicardsburg; Built in Vienna in 1869; Cultural heritage monuments in Innere Stadt, Vienna
AT-1|Vienna Ring Road|27|18|Beltways in Austria; Boulevards in Austria; Historicist architecture in Vienna
AT-1|Mahenovo divadlo|71|2|Buildings in Brno; Büro Fellner & Helmer; Cultural monuments in Brno City
AT-1|Českobratrský evangelický chrám Jana Amose Komenského|137|2|Churches in Brno City; Churches of the Evangelical Church of Czech Brethren
AT-2|Majolikahaus|123|0|Art Nouveau architecture in Vienna; Art Nouveau plants in architecture; Buildings in Mariahilf
AT-2|Linke Wienzeile 38|141|0|Art Nouveau architecture in Vienna; Built in Vienna in 1898; Cultural heritage monuments in Mariahilf
AT-2|Wienzeilenhäuser von Otto Wagner|6|3|Art Nouveau architecture in Vienna; Ensembles of buildings in Vienna; Otto Wagner
AT-2|Österreichische Postsparkasse (building by Otto Wagner)|78|4|Art Nouveau architecture in Vienna; Banks in Vienna; Biberstraße, Vienna
AT-2|Kirche am Steinhof|10|4|1900s churches in Vienna; Art Nouveau churches in Vienna; Built in Vienna in 1907
AT-2|Exterior of Kirche am Steinhof|21|5|Kirche am Steinhof
AT-2|Secession Hall (Austria)|152|9|Art Nouveau architecture in Vienna; Built in Vienna in 1897; Cultural heritage monuments in Innere Stadt, Vienna
AT-2|Stadtbahnpavillons Karlsplatz|159|3|Art Nouveau architecture in Vienna; Art Nouveau train stations; Built in Vienna in 1899
AT-2|Artaria-Haus|26|1|Art Nouveau architecture in Vienna; Artaria & Co.; Built in Vienna in 1902
AT-2|Hauptmann House|84|1|19th-century palaces in Ljubljana; Art Nouveau architecture in Slovenia; Buildings by Ciril Metod Koch
AT-2|Historical images of the Hauptmann House|12|0|Hauptmann House; Historical images of Prešeren Square; Historical images of buildings in the Center District
AT-2|Urbanc House|59|4|20th-century palaces in Ljubljana; Art Nouveau architecture in Slovenia; Built in Slovenia in 1903
AT-2|Grand Hotel Union|51|2|Buildings at Miklošičeva cesta; Buildings by Josip Vancaš; Built in Slovenia in 1908
AT-2|Historical images of Grand Hotel Union|12|1|Grand Hotel Union; Historical images of Miklošičeva cesta; Historical images of buildings in the Center District
AT-3|Karl-Marx-Hof|138|5|Art Deco architecture in Vienna; Built in Vienna in 1930; Cultural heritage monuments in Döbling
AT-3|Reumannhof|28|1|Adolf Stöckl; Built in Vienna in 1926; Cultural heritage monuments in Margareten
AT-3|Rabenhof|30|3|Built in Vienna in 1929; Cultural heritage monuments in Landstraße; Erdberg, Vienna
AT-3|Lindenhof, Wien|16|1|Built in Vienna in 1925; Cultural heritage monuments in Währing; Gemeindebau in Währing
AT-4|Vierkanthof aus St. Ulrich bei Steyr|31|0|Buildings in Österreichisches Freilichtmuseum; Farmhouses in Upper Austria; Vierkanter in Austria
AT-4|Vierkanthof Oberweitrag 13|3|0|Buildings in Altenberg bei Linz; Cultural heritage monuments in Altenberg bei Linz; Farmhouses in Upper Austria
AT-4|Vierseithof in Austria|4|0|Courtyard farms in Austria; Farmhouses in Austria; Vierseithof
AT-4|Carré farmhouses|3|2|Courtyard farms; Farmhouses by type
AT-5|Südbahnhotel Semmering|48|3|Built in Austria in 1882; Cultural heritage monuments in Semmering; Heimatstil in Lower Austria
AT-5|Hotel Panhans|31|0|Built in Austria in 1913; Büro Fellner & Helmer; Hotels in Semmering
AT-5|Hotel Straubinger, Bad Gastein|8|2|Bad Gastein (locality); Built in Salzburg (state) in 1880; Cultural heritage monuments in Bad Gastein
AT-5|Altes Hotel Straubinger, Bad Gastein|7|0|Built in Salzburg (state) in 1826; Cultural heritage monuments in Bad Gastein; Hotel Straubinger, Bad Gastein
AT-6|Wiener Stadtbahn|44|14|Rail transport in Vienna
AT-6|Vienna Stadtbahn arches|49|19|Arches in Austria; Vienna Stadtbahn architecture
AT-6|Hofpavillon Hietzing|146|0|Art Nouveau architecture in Vienna; Built in Vienna in 1898; Cultural heritage monuments in Hietzing
AT-6|Bahnhof Wien Hernals|178|0|Built in Vienna in 1898; Cultural heritage monuments in Hernals; Heigerleinstraße, Vienna
AT-6|Bahnhof Wien Ottakring|77|1|Art Nouveau architecture in Vienna; Built in Vienna in 1898; Cultural heritage monuments in Ottakring
AT-6|Wien Gersthof train station|60|1|Built in Vienna in 1898; Cultural heritage monuments in Währing; Gersthof
AT-6|Alser Straße metro station|39|2|Alser Straße, Vienna; Built in Vienna in 1898; Cultural heritage monuments in Alsergrund
AT-6|Vienna Stadtbahn station Alser Straße|10|0|Alser Straße metro station; Vienna Stadtbahn stations
CH-1|Kramgasse (Bern)|272|18|Grünes Quartier (Bern); Market squares in Switzerland; Streets in Bern by name
CH-1|Gerechtigkeitsgasse (Bern)|246|17|Justice streets; Streets in Bern by name; Streets in Bern with arcades
CH-1|Marktgasse (Bern)|135|58|Gelbes Quartier (Bern); Market streets in Switzerland; Streets in Bern by name
CH-1|Spitalgasse (Bern)|54|8|Roads and streets named after hospitals; Rotes Quartier (Bern); Streets in Bern by name
CH-1|Häuser Spitalgasse 36 38, Bern|5|0|Buildings in Bern; Cultural properties in Innere Stadt (West); Cultural properties of national significance
CH-1|Old City of Bern|142|4|Cultural properties in Innere Stadt (Mitte); History of Bern; Innere Stadt (Bern)
CH-2|Farmhouses in the canton of Bern|73|205|Farm buildings in the canton of Bern; Farmhouses in Switzerland; Houses in the canton of Bern
CH-2|Emmentaler-Haus|25|27|Farmhouses in the canton of Bern
CH-2|Bauernhaus Ober-Brandösch|9|1|Cultural properties of national significance in Trub; Emmentaler-Haus; Wooden houses in Switzerland
CH-2|Ballenberg 331 - Farm of Ostermundigen|8|0|Ballenberg areas: 3 Berner Mittelland; Ballenberg buildings by number; Ostermundigen
CH-2|Ballenberg 351 - Farmhouse from Eggiwil|2|0|Ballenberg areas: 3 Berner Mittelland; Ballenberg buildings by number; Eggiwil
CH-2|Geissbühlerhaus (Kirchbühlstrasse 1, Oberdiessbach)|1|0|Cultural properties of local significance in Oberdiessbach
CH-3|Halten (Grub AR)|0|4|Streets in Grub AR
CH-3|Halten 110 (Grub)|2|0|Buildings in Grub AR; Cultural properties of regional significance; Halten (Grub AR)
CH-3|Tätschdachhaus|1|4|Buildings in the canton of Appenzell Ausserrhoden; Buildings in the canton of Appenzell Innerrhoden; Wooden houses in Switzerland
CH-4|Grandhotel Giessbach|49|0|Buildings in Brienz by name; Giessbachfall; Hotelkomplex Giessbach
CH-4|Hôtel Montreux-Palace|43|0|Cultural properties of national significance; Fairmont Hotels and Resorts; Historic Hotels Worldwide
CH-4|Badrutt's Palace|29|1|Cultural properties of regional significance; Hotels in St. Moritz; Hotels in Switzerland by name
CH-4|Historical images of Badrutt's Palace|17|0|Badrutt's Palace; Historical images of St. Moritz; Historical images of hotels in Switzerland
CH-4|Hotel Paxmontana|24|0|Cultural properties of national significance; Flüeli-Ranft; Hotels
CH-5|La Chaux-de-Fonds/Le Locle Watchmaking Town Planning|0|2|Cultural properties in the canton of Neuchâtel; World Heritage Sites in Switzerland
CH-5|Rue du Progrès (La Chaux-de-Fonds)|9|5|Streets in La Chaux-de-Fonds
CH-5|Rue de la Serre (La Chaux-de-Fonds)|1|5|Streets in La Chaux-de-Fonds
CH-5|Rue de la Serre 24 (La Chaux-de-Fonds)|1|0|Buildings in La Chaux-de-Fonds; Built in Switzerland in 1920; Rue de la Serre (La Chaux-de-Fonds)
CH-5|Rue Jaquet-Droz (La Chaux-de-Fonds)|1|1|Streets in La Chaux-de-Fonds
CH-5|Crematorium (La Chaux-de-Fonds)|15|2|Art Nouveau architecture in the canton of Neuchâtel; Art in La Chaux-de-Fonds; Built in Switzerland in 1910
CH-6|Heimatstil architecture|14|4|Architecture by style; Historicist architecture by substyle
CH-6|Villa Fallet|19|0|Art Nouveau architecture in the canton of Neuchâtel; Art Nouveau houses; Buildings by Le Corbusier in Switzerland
CH-6|Basel Badischer Bahnhof|180|5|Border railway stations of Switzerland; Border train stations of Germany; Buildings in Basel
CH-6|Mercier Castle (Sierre)|10|0|Buildings in Sierre; Castles in the canton of Valais; Cultural properties of regional significance
CH-7|Albula line|209|42|Albulatal; Railway lines of Rhätische Bahn; Rhätische Bahn in the Albula and Bernina landscapes
CH-7|Landwasserviadukt|153|1|0.1-kilometer bridges in Switzerland; Albula line; Bridges over the Landwasser River
CH-7|Soliser Viadukt|25|0|0.1-kilometer bridges in Switzerland; Albula line; Alvaschein
CH-7|Wiesener Viadukt|35|1|0.2-kilometer bridges in Switzerland; Bridges in Davos; Bridges over the Landwasser River
CH-7|Wassen railway station|25|0|Buildings in Wassen; Disused railway stations in the canton of Uri; Gotthardbahn
CH-7|Intschireussbrücke|3|1|0.1-kilometer bridges in Switzerland; Bridges in Gurtnellen; Bridges in Silenen
DEAT-1|Inn-Salzach-Stil|12|54|Architecture in Trentino-South Tyrol; Architecture of Austria; Architecture of Bavaria
DEAT-1|Ensemble Altstadt (Wasserburg am Inn)|0|33|Cultural heritage ensembles in Landkreis Rosenheim; Cultural heritage monuments in Wasserburg am Inn
DEAT-1|Stadtplatz (Burghausen)|49|40|Streets and squares in Burghausen
DEAT-1|Stadtplatz 100 (Burghausen)|11|0|Cultural heritage monuments in Burghausen; Houses in Burghausen; Stadtplatz (Burghausen)
DEAT-1|Silberzeile|38|1|Colorful houses in Austria; Ensembles of buildings in Austria; Faced facades
DEAT-1|Herzog-Friedrich-Straße (Innsbruck)|196|32|Altstadt (Innsbruck); Streets in Innsbruck by name
DEAT-1|Goldenes Dachl|189|4|Ansitz in Innsbruck; Buildings in Innsbruck-Innenstadt; Built in Tyrol (state) in 1500
DEAT-1|Rattenberg (Tirol)|50|10|Bezirk Kufstein; Cities in Tyrol (state); Municipalities in Tyrol (state)
DEAT-1|Oberer Stadtplatz, Hall in Tirol|35|3|Squares in Hall in Tirol
DEAT-1|Via dei Portici (Bolzano)|32|32|Arcades in Trentino-South Tyrol; Streets in Bolzano
DEAT-1|Laubengasse (Meran)|98|30|Historic centre of Meran; Streets in Meran
DEAT-2|Wieskirche|1|5|1750s churches in Upper Bavaria; Baroque churches in Landkreis Weilheim-Schongau; Catholic pilgrimage sites in Upper Bavaria
DEAT-2|Wiltener Basilika|84|3|Baroque churches in Tyrol (state); Buildings in Wilten; Built in Innsbruck in 1756
DEAT-2|St. Jakobus der Ältere (Lenggries)|18|1|Baroque churches in Landkreis Bad Tölz-Wolfratshausen; Churches in Dekanat Bad Tölz-Wolfratshausen; Churches in Lenggries
DEAT-2|Frauenkirche (Munich)|50|10|1490s churches in Munich; 1821 establishments in Munich; 50-99-meter-tall buildings in Munich
DEAT-2|History of Frauenkirche (München)|59|0|Frauenkirche (Munich); History of buildings in Munich; History of churches in Bavaria
DEAT-2|Onion domes in Upper Bavaria|532|19|Onion domes in Bavaria; Towers in Upper Bavaria
DEAT-2|Onion domes in Bavaria|16|7|Onion domes in Germany by state; Towers in Bavaria by shape
DEAT-3|Lüftlmalerei|7|3|Frescos; Wall paintings on houses
DEAT-3|Ballenhausgasse (Mittenwald)|4|5|Streets and squares in Mittenwald
DEAT-3|Ensemble Ballenhausgasse (Mittenwald)|4|0|Ballenhausgasse (Mittenwald); Cultural heritage monuments in Mittenwald; Lüftlmalerei in Mittenwald
DEAT-3|Obermarkt (Mittenwald)|23|6|Squares named Obermarkt; Streets and squares in Mittenwald
DEAT-3|Haus zum Husaren (Garmisch-Partenkirchen)|9|0|Cultural heritage monuments in Garmisch-Partenkirchen; Fürstenstraße (Garmisch-Partenkirchen); Lüftlmalerei in Garmisch-Partenkirchen
DEAT-3|Grabherr-Haus, Reutte|13|0|Cultural heritage monuments in Reutte; Houses in Reutte; Lüftlmalerei in Reutte
DEAT-4|Gasometer Fichtestraße|23|1|Buildings in Berlin-Kreuzberg; Cultural heritage monuments in Berlin-Kreuzberg; Fichtestraße (Berlin-Kreuzberg)
DEAT-4|Gasometer, Vienna|111|6|Brick buildings in Vienna; Buildings by Jean Nouvel; Buildings by Wilhelm Holzbauer
DECH-1|Haus zum Ritter (Schaffhausen)|34|0|Buildings in Schaffhausen; Built in Switzerland in 1492; Carl Roesch (Maler)
DECH-1|Rathausplatz (Stein am Rhein)|38|7|Streets in Stein am Rhein; Town Hall squares in Switzerland
DECH-1|Altes Rathaus Lindau (Bodensee)|140|0|Bismarckplatz (Lindau am Bodensee); Cultural heritage monuments in Lindau (Bodensee); Former town halls in Bavaria
DECH-1|Maximilianstraße (Lindau am Bodensee)|122|8|Ensemble Altstadt (Lindau am Bodensee); Lindau (island); Maximilian streets in Germany
DECH-1|Stadtmuseum Lindau|17|3|City museums in Germany; Cultural buildings in Lindau (Bodensee); Cultural heritage monuments in Lindau (Bodensee)
DECH-2|Kraftwerk Laufenburg|38|0|Buildings in Laufenburg, Switzerland; Cultural heritage monuments in Laufenburg (Baden); Cultural properties of national significance
DECH-2|Kraftwerk NOK Eglisau – Rheinsfelden|89|0|Buildings in Eglisau; Built in Switzerland in 1920; Cultural properties of national significance
DECH-2|Kraftwerk Ryburg-Schwörstadt|37|0|Cultural heritage monuments in Schwörstadt; Hochrhein; Hydroelectric power stations in Baden-Württemberg
DECH-2|Albbruck-Dogern|30|3|Albbruck; Dogern; Hydroelectric power in the canton of Aargau
ATCH-1|Engadinerhaus|121|22|Engadin; Farmhouses by type; Farmhouses in the canton of Graubünden
ATCH-1|Guarda, Switzerland|46|11|Engadin; Inn (district); Places called Guarda
ATCH-1|Lavin|117|10|Engadin; Inn (district); Sur Tasna (circle)
ATCH-1|Chesa Planta|10|1|Buildings in Samedan; Cultural properties of regional significance
ATCH-1|Stugl|24|2|Bergün/Bravuogn; Former municipalities in the canton of Graubünden; Swiss Heritage Sites in the canton of Graubünden
CHIT-1|Corippo|28|0|Former municipalities in the canton of Ticino; Swiss Heritage Sites in the canton of Ticino; Swiss Heritage Sites of type village
CHIT-1|Linescio|10|5|Municipalities in the canton of Ticino; Swiss Heritage Sites in the canton of Ticino; Swiss Heritage Sites of type village
CHIT-1|Stampa, Switzerland|28|10|Former municipalities in the canton of Graubünden; Populated places in Val Bregaglia; Swiss Heritage Sites in the canton of Graubünden
CHIT-1|Castasegna|35|3|Former municipalities in the canton of Graubünden; Populated places in Val Bregaglia; Swiss Heritage Sites in the canton of Graubünden
CHIT-1|Domodossola|42|20|Municipalities in Italy by name; Municipalities in Piedmont; Municipalities in the province of Verbano-Cusio-Ossola
CHIT-2|Piazza Grande (Locarno)|72|3|Cultural properties of regional significance; Urban squares in Locarno
CHIT-2|Pinacoteca comunale Casa Rusca (Locarno)|15|0|Casa Rusca; Cultural properties of national significance
CHIT-2|Casa Rusca|2|1|Buildings in Locarno; Cultural properties of regional significance
CHIT-2|Town Hall (Locarno)|2|0|Buildings in Locarno; Piazza Grande (Locarno); Town halls in the canton of Ticino
DEPL-1|Postfuhramt (Berlin)|97|0|1880s architecture in Berlin; Carl Schwatlo; Cultural heritage monuments in Berlin-Mitte
DEPL-1|Post Office No 2 in Szczecin|27|0|Built in Poland in 1875; Carl Schwatlo; Cultural heritage monuments in Szczecin
DEPL-1|Gdańsk Główny|115|10|Cultural heritage monuments in Gdańsk; Ensembles of buildings; Main train stations in Poland
DEPL-2|Bäderarchitektur|11|4|Bathing structures in Germany
DEPL-2|Kurhaus (Heiligendamm)|46|0|Buildings in Heiligendamm; Carl Theodor Severin; Cultural heritage monuments in Heiligendamm
DEPL-2|Villa Oechsler (Heringsdorf)|11|0|Beach houses in Mecklenburg-Vorpommern; Cultural heritage monuments in Heringsdorf; Houses in Mecklenburg-Vorpommern built in 1883
DEPL-2|Villa Undine (Binz)|3|0|Accommodation buildings in Binz; Cultural heritage monuments in Binz; Strandpromenade (Binz)
DEPL-2|Ahlbeck pier|94|0|Buildings in Ahlbeck (Usedom); Bäderarchitektur in Heringsdorf (Usedom); Cultural heritage monuments in Ahlbeck
DECZ-1|Umgebinde|11|26|Log structures; Timber framed structures; Vernacular architecture
DECZ-1|Umgebinde in Upper Lusatia|7|33|Culture of Upper Lusatia; Umgebinde by region
DECZ-1|Obercunnersdorf (Kottmar)|36|6|Kottmar (municipality)
DECZ-1|Schunkelhaus in Obercunnersdorf|15|0|Cultural heritage monuments in Obercunnersdorf; Klippelgasse (Obercunnersdorf); Museums in Landkreis Görlitz
DECZ-1|Reiterhaus|81|0|Cultural heritage monuments in Neusalza-Spremberg; Local museums in Germany; Museums in Landkreis Görlitz
DECZ-1|Jílové (Děčín District)|8|11|Cities in Děčín District
DECZ-2|Milíkov (Cheb District)|28|10|Villages in Cheb District
DECZ-2|Doubrava (Lipová)|31|4|Districts of Lipová (Cheb District); Timber framed buildings in Cheb District
DECZ-2|Dolní Lažany (Lipová)|23|2|Districts of Lipová (Cheb District)
DECZ-2|Bad Neualbenreuth|124|13|Municipalities in Landkreis Tirschenreuth; Villages in Landkreis Tirschenreuth
DECZ-2|Gradlhof (Bad Neualbenreuth)|4|0|Buildings in Bad Neualbenreuth; Cultural heritage monuments in Bad Neualbenreuth
DECZ-2|Špalíček (Cheb)|63|8|Buildings in Cheb; Cultural monuments in Cheb; Náměstí Krále Jiřího z Poděbrad (Cheb)
DECZ-2|Egerland|18|1|History of Czechia
ATCZ-1|Palace of Schönbrunn|400|13|Baroque palaces in Vienna; Buildings inspired by the Palace of Versailles; Palace and gardens of Schönbrunn
ATCZ-1|Gloriette, Vienna|346|7|Buildings in Hietzing; Built in Vienna in 1775; Gloriettes in Austria
ATCZ-1|Karlskirche, Vienna|469|8|1730s churches in Vienna; 72-meter-tall buildings in Austria; Baroque churches in Vienna
ATCZ-1|Stift Seitenstetten|60|8|1112 establishments in Austria; Baroque architecture in Lower Austria; Benedictine abbeys in Austria
ATCZ-1|Josefov (Jaroměř)|4|14|Districts of Jaroměř
ATCZ-1|Military headquarters in Josefov (Jaroměř)|12|0|Austro-Hungarian Army barracks in Josefov (Jaroměř); Cultural monuments in Josefov (Jaroměř); Komenského (Josefov)
ATCZ-1|Bahnhof Stams|7|1|Arlberg Railway - valley section; Stams; Train stations in Bezirk Imst
ATCZ-1|Aufnahmsgebäude Bahnhof Stams|4|0|Bahnhof Stams; Built in Tyrol (state) in 1883; Cultural heritage monuments in Stams
ATCZ-2|Kellergasse Hundsschupfen/Zipf, Mailberg|35|1|Kellergassen in Mailberg
ATCZ-2|Kellergassen in Falkenstein (Niederösterreich)|1|4|Falkenstein (Lower Austria); Kellergassen in Bezirk Mistelbach
ATCZ-2|Kellergassen in Retzbach|1|8|Kellergassen in Bezirk Hollabrunn; Retzbach (Niederösterreich)
ATCZ-2|Kellerviertel, Heiligenbrunn|176|0|Agricultural buildings in Burgenland; Cultural heritage monuments in Heiligenbrunn; Cultural property protected by the Hague Convention
ATCZ-2|Plže|43|0|Cultural monuments in Petrov (Hodonín District); Kellergasse in the Czech Republic; Petrov (Hodonín District)
ATCZ-3|Mlýnská kolonáda|142|5|Colonnades in Karlovy Vary; Cultural monuments in Karlovy Vary; Josef Zítek
ATCZ-3|Grandhotel Pupp|158|2|Büro Fellner & Helmer; Casino Royale (2006 film); Cinemas in Karlovy Vary
ATCZ-3|Lázeňská kolonáda (Mariánské Lázně)|173|2|Built in the Czech Republic in 1889; Cast iron in the Czech Republic; Colonnades in Mariánské Lázně
ATCZ-3|Křížový pramen Pavilion|53|2|Lázeňský park (Mariánské Lázně); Masarykova (Mariánské Lázně); Spa buildings in Mariánské Lázně
ATCZ-3|Společenský dům (Františkovy Lázně)|48|0|Cultural monuments in Františkovy Lázně; Náměstí Míru (Františkovy Lázně); Národní (Františkovy Lázně)
ATCZ-3|Musikpavillon Kurpark Baden|7|0|Bandstands in Austria; Kurpark Baden
ATHU-1|Streckhof|22|7|Farmhouses in Germany by type; Housebarns
ATHU-1|Tschardakenhof, Lutzmannsburg|5|0|Buildings in Austria numbered 28; Cultural heritage monuments in Lutzmannsburg; Farmhouses in Burgenland
ATHU-1|Jabing|22|10|Bezirk Oberwart; Municipalities in Burgenland; Populated places in Vas County (Kingdom of Hungary)
ATHU-1|Unterwart|13|14|Bezirk Oberwart; Municipalities in Burgenland; Populated places in Vas County (Kingdom of Hungary)
ATHU-1|Mörbisch am See|65|6|Bezirk Eisenstadt-Umgebung; Lake Neusiedl; Municipalities in Burgenland
ATHU-1|Szalafő|29|3|Populated places in Vas County; Populated places in Vas County (Kingdom of Hungary); Villages in Hungary
SP-1|Wuppertaler Schwebebahn|0|13|Built in Wuppertal in 1901; Cultural heritage monuments in Wuppertal; European Route of Industrial Heritage
SP-1|Schwebebahn station Werther Brücke|23|3|Art Nouveau architecture in Wuppertal; Barmen-Mitte; Bridges over the Wupper in Wuppertal
SP-1|Schwebebahn station Völklinger Straße|9|2|Art Nouveau architecture in Wuppertal; Buildings in Wuppertal numbered 4; Built in Wuppertal in 2011
SP-1|Schwebebahn station Landgericht|8|2|Built in Wuppertal in 2011; Eiland (Wuppertal); Elberfeld-Mitte
SP-2|Böttcherstraße, Bremen|77|10|Cultural heritage monuments in Mitte (Bremen); Culture of Bremen; Expressionist architecture in Bremen
SP-2|Atlantis House|42|0|Bernhard Hoetger; Brick buildings in Bremen; Built in Bremen (state) in 1931
SP-2|Paula Modersohn-Becker Museum|55|2|1927 establishments in Germany; Art museums in Bremen (state); Built in Bremen (state) in 1927
SP-3|Mathildenhöhe|100|29|Art Nouveau in Darmstadt; Art of Hesse; Cultural heritage monuments in Darmstadt
SP-3|Hochzeitsturm|122|4|48-meter-tall buildings in Germany; Art Nouveau in Darmstadt; Brick towers in Hesse
SP-3|Ernst-Ludwig-Haus|55|2|1st Darmstadt Artists’ Colony Exhibition (1901); Cultural heritage monuments in Darmstadt; Houses in Hesse built in 1901
SP-3|Darmstadt Artists' Colony|2|5|Artist groups and collectives of Germany; Mathildenhöhe
SP-4|Kapellbrücke|137|6|1330s bridges; Bahnhofstrasse (Luzern); Bridges in Lucerne
SP-4|Kapellbrücke (interior)|29|1|Interiors of covered bridges in Switzerland; Kapellbrücke
SP-4|Kapellbrücke panels|70|0|Bridge elements in Switzerland; Kapellbrücke (interior); Painted objects
SP-4|Spreuerbrücke|104|3|Bridges in Lucerne; Bridges over the Reuss River; Bridges with 5 spans
SP-4|Luzerner Totentanz|19|0|Kaspar Meglinger; Paintings of the Spreuerbrucke
SP-4|Covered bridges in Switzerland|8|5|Bridges in Switzerland by type; Covered bridges by country
SP-4|Wooden covered bridges in Switzerland|4|1|Covered bridges in Switzerland; Wooden bridges in Switzerland; Wooden covered bridges by country
"""

# Extra words for a note, by category title. Facts here come only from the category names and parents above,
# or from the round-1 notes where that is said.
EXTRA = {
 "Bombing of Nuremberg in World War II": "wartime damage; photo dates not checked",
 "History of Nassauer Haus": "older views of the house (dates not checked)",
 "Altstadt (Nürnberg)": "place category, mixed subjects and dates",
 "Großer und Kleiner Engel": "parent categories say built 1562 and also built 1984, and the round-1 notes put it in the Ostzeile reconstructed in 1981–1983: use only pre-war photographs",
 "Ostzeile": "the round-1 notes say the Römerberg Ostzeile was reconstructed in 1981–1983: use only pre-war photographs",
 "Haus Wertheym": "Frankfurt Altstadt house, 1600s per its parent categories",
 "Historischer Marktplatz (Hildesheim)": "the square as a whole; the round-1 notes report that nearly all of the old town burned on 22 March 1945, so most photographs show the rebuilt square (dates not checked)",
 "Knochenhaueramtshaus (Hildesheim)": "the round-1 notes say the house burned out on 22 March 1945 and what stands is a reconstruction of 1986–1989, so use only pre-1945 photographs (dates not checked)",
 "Old Town of Quedlinburg": "World Heritage town category, mixed subjects",
 "Zwinger, Dresden": "has year subcategories (for example Zwinger, Dresden in 1955, 1970, 1972, 2002); 1930s or 1940s subcategories were not looked for",
 "Ruin of the Frauenkirche, Dresden": "the ruin after February 1945: a damage reference",
 "Neumarkt, Dresden": "very large place category; most files are probably of the rebuilt square (dates not checked)",
 "Bombing of Dresden in World War II": "February 1945 raids: a damage reference",
 "Königstraße, Dresden": "Baroque street in the Innere Neustadt",
 "Ensemble Senefelder Platz (Berlin-Prenzlauer Berg)": "no files of its own, only subcategories",
 "Chamissoplatz (Berlin-Kreuzberg)": "the square; for the houses use the ensemble category below",
 "Speicherstadt and Kontorhaus District with Chilehaus": "World Heritage umbrella category, mostly subcategories",
 "Sprinkenhof": "parent categories include 1920s and 1940s architecture in Hamburg",
 "Bombing of Hamburg in World War II": "1943 raids: a damage reference",
 "Operation Gomorrha": "July 1943 raids: a damage reference",
 "Kirche am Hohenzollernplatz (Berlin)": "further parent categories include Buildings by Fritz Höger; the name without (Berlin) is an empty redirect",
 "Haus der Kunst Munich": "parent categories say built 1937 and include Art approved by the Nazi regime: in any prompt every flag, banner and insignia stays blank",
 "Stuttgart Hauptbahnhof": "station category, mixed dates (not checked)",
 "Speicherstadt": "very large category; most files are recent photographs, dates not checked",
 "Kehrwieder (street in Hamburg)": "street category",
 "Neuer Wandrahm": "street category",
 "Zollverein Coal Mine industrial complex": "very large category; mixed dates, including the museum period (not checked)",
 "Malakoff towers": "generic type category (parent: Winding towers), not limited to the Ruhr; check each file's place",
 "Zeche Prosper II": "Bottrop colliery category",
 "Heinrichhof": "parent categories say built 1863 and destroyed in 1954, so its files show the building before then or its ruin (dates not checked)",
 "History of the exterior of the Vienna State Opera House": "older views of the exterior: use this rather than the main category for the period look",
 "Vienna State Opera": "main category, mostly subcategories and recent photographs",
 "Vienna Ring Road": "the boulevard as a whole, mixed dates",
 "Mahenovo divadlo": "Brno theatre by Fellner & Helmer (Brno is a pointer in AT-1)",
 "Českobratrský evangelický chrám Jana Amose Komenského": "Brno church (pointer in AT-1)",
 "Hauptmann House": "Ljubljana (pointer in AT-2)",
 "Historical images of the Hauptmann House": "old views (dates not checked)",
 "Urbanc House": "Ljubljana (pointer in AT-2)",
 "Grand Hotel Union": "Ljubljana (pointer in AT-2)",
 "Historical images of Grand Hotel Union": "old views (dates not checked)",
 "Wienzeilenhäuser von Otto Wagner": "umbrella for the Wienzeile houses",
 "Exterior of Kirche am Steinhof": "exterior views",
 "Lindenhof, Wien": "1925 Gemeindebau in Währing",
 "Vierkanthof aus St. Ulrich bei Steyr": "now in the Austrian open-air museum (parent: Buildings in Österreichisches Freilichtmuseum)",
 "Vierseithof in Austria": "small type category",
 "Carré farmhouses": "small generic type category",
 "Südbahnhotel Semmering": "parent categories include Heimatstil in Lower Austria",
 "Hotel Panhans": "parent categories say built 1913, by Fellner & Helmer",
 "Altes Hotel Straubinger, Bad Gastein": "the older hotel building (parent categories say built 1826)",
 "Wiener Stadtbahn": "umbrella category, mostly subcategories",
 "Vienna Stadtbahn arches": "viaduct arches (parent: Vienna Stadtbahn architecture)",
 "Wien Gersthof train station": "the name Bahnhof Wien Gersthof is an empty redirect to this one",
 "Vienna Stadtbahn station Alser Straße": "a subcategory of the one above",
 "Old City of Bern": "World Heritage umbrella, mixed subjects",
 "Häuser Spitalgasse 36 38, Bern": "two listed houses, 5 files",
 "Farmhouses in the canton of Bern": "very large umbrella; mixed regions and types",
 "Emmentaler-Haus": "type category for the Emmental farmhouse",
 "Bauernhaus Ober-Brandösch": "a farmhouse in Trub; its file Trub Bauernhaus Brandoesch Frontteil.jpg (2012 photograph) is captioned as an old 18th-century Bernese farmhouse built in the traditional style",
 "Ballenberg 331 - Farm of Ostermundigen": "a Ballenberg open-air museum building, from Ostermundigen by its name",
 "Ballenberg 351 - Farmhouse from Eggiwil": "a Ballenberg open-air museum building, from Eggiwil by its name",
 "Geissbühlerhaus (Kirchbühlstrasse 1, Oberdiessbach)": "a single file",
 "Halten (Grub AR)": "no files of its own, only subcategories",
 "Halten 110 (Grub)": "two files",
 "Tätschdachhaus": "low-pitched-roof house type; parent categories place it in both Appenzell cantons",
 "Historical images of Badrutt's Palace": "old views (dates not checked)",
 "Hotel Paxmontana": "Flüeli-Ranft (parent categories)",
 "La Chaux-de-Fonds/Le Locle Watchmaking Town Planning": "World Heritage umbrella, only subcategories",
 "Rue de la Serre 24 (La Chaux-de-Fonds)": "parent categories say built 1920; one file",
 "Rue Jaquet-Droz (La Chaux-de-Fonds)": "one file",
 "Rue de la Serre (La Chaux-de-Fonds)": "one file of its own",
 "Crematorium (La Chaux-de-Fonds)": "parent categories say built 1910, Art Nouveau (the local Style Sapin is discussed under CH-6)",
 "Heimatstil architecture": "style category; the name Heimatstil is an empty redirect to it",
 "Villa Fallet": "further parent categories include Buildings by Le Corbusier in Switzerland; the round-1 notes call it a Style Sapin piece",
 "Mercier Castle (Sierre)": "castle-style villa in Sierre",
 "Albula line": "very large umbrella for the line",
 "Wassen railway station": "Gotthard line; parent categories say it is now disused",
 "Inn-Salzach-Stil": "style category with many subcategories",
 "Ensemble Altstadt (Wasserburg am Inn)": "no files of its own, only subcategories",
 "Stadtplatz 100 (Burghausen)": "one house on the square",
 "Silberzeile": "the round-1 notes place it in Schärding; the parent categories shown do not name the town",
 "Rattenberg (Tirol)": "town category, mixed subjects",
 "Via dei Portici (Bolzano)": "South Tyrol arcade street (Italy, third country in DEAT-1)",
 "Laubengasse (Meran)": "South Tyrol arcade street (Italy, third country in DEAT-1)",
 "Wieskirche": "one file of its own; the photographs are in its subcategories",
 "History of Frauenkirche (München)": "older views (dates not checked)",
 "Onion domes in Upper Bavaria": "large type category",
 "Lüftlmalerei": "style category, mostly subcategories",
 "Ballenhausgasse (Mittenwald)": "street category",
 "Gasometer Fichtestraße": "Berlin-Kreuzberg; the name Fichtebunker is an empty redirect to it",
 "Gasometer, Vienna": "the category covers the later conversions too (parent categories include Buildings by Jean Nouvel and by Wilhelm Holzbauer), so most files probably show the converted buildings: use only pre-conversion photographs, whose dates were not checked",
 "Haus zum Ritter (Schaffhausen)": "painted-façade house; parent categories say built 1492 and include the painter Carl Roesch (Maler); who painted the front seen today was not checked",
 "Stadtmuseum Lindau": "the city museum; the round-1 notes describe the Haus zum Cavazzen in Lindau, but these parent categories do not say this is that building and no category named Haus zum Cavazzen was found",
 "Albbruck-Dogern": "power station between Albbruck and Dogern (parent: Hydroelectric power in the canton of Aargau)",
 "Kraftwerk NOK Eglisau – Rheinsfelden": "parent categories say built 1920",
 "Engadinerhaus": "type category",
 "Guarda, Switzerland": "village category; the name Guarda alone is a disambiguation page and Guarda GR an empty redirect",
 "Lavin": "village category, mixed subjects",
 "Chesa Planta": "Samedan (parent categories)",
 "Stugl": "village category; parent categories put it in Bergün/Bravuogn in the Albula valley, not in the Engadine",
 "Corippo": "village category (Swiss Heritage Site)",
 "Linescio": "village category (Swiss Heritage Site)",
 "Stampa, Switzerland": "village category, Val Bregaglia",
 "Castasegna": "village category, Val Bregaglia",
 "Domodossola": "town category (Italy), mixed subjects",
 "Pinacoteca comunale Casa Rusca (Locarno)": "the museum in Casa Rusca (parent: Casa Rusca); use this rather than Casa Rusca",
 "Casa Rusca": "two files and one subcategory (the one above)",
 "Town Hall (Locarno)": "two files; Commons does not name it Palazzo Marcacci, and no category of that name was found",
 "Postfuhramt (Berlin)": "Carl Schwatlo, 1880s",
 "Post Office No 2 in Szczecin": "Carl Schwatlo, parent categories say built 1875",
 "Gdańsk Główny": "station ensemble",
 "Bäderarchitektur": "style category",
 "Villa Oechsler (Heringsdorf)": "parent categories say built 1883; the name Villa Oechsler is an empty redirect to it",
 "Villa Undine (Binz)": "three files",
 "Ahlbeck pier": "the pier; Category:Seebrücke (Ahlbeck) is a street category with 2 files",
 "Umgebinde": "type category",
 "Umgebinde in Upper Lusatia": "regional subcategory, mostly subcategories",
 "Obercunnersdorf (Kottmar)": "village category; the name Obercunnersdorf alone is a disambiguation page",
 "Schunkelhaus in Obercunnersdorf": "museum house",
 "Reiterhaus": "museum house in Neusalza-Spremberg (parent categories)",
 "Jílové (Děčín District)": "town category, mostly subcategories",
 "Milíkov (Cheb District)": "village category",
 "Doubrava (Lipová)": "parent categories include Timber framed buildings in Cheb District",
 "Dolní Lažany (Lipová)": "village category",
 "Bad Neualbenreuth": "village category; the name Neualbenreuth is an empty redirect to it",
 "Gradlhof (Bad Neualbenreuth)": "four files",
 "Špalíček (Cheb)": "the Cheb houses group",
 "Egerland": "a history category (parent: History of Czechia), not buildings",
 "Palace of Schönbrunn": "very large category; the yellow palace front",
 "Gloriette, Vienna": "the name Gloriette Schönbrunn is an empty redirect to it",
 "Josefov (Jaroměř)": "fortress-town district category, mostly subcategories",
 "Military headquarters in Josefov (Jaroměř)": "Austro-Hungarian army building",
 "Aufnahmsgebäude Bahnhof Stams": "station building, parent categories say built 1883",
 "Kellergasse Hundsschupfen/Zipf, Mailberg": "the name Wine press houses in Mailberg is an empty redirect to it",
 "Kellergassen in Falkenstein (Niederösterreich)": "one file, four subcategories",
 "Kellergassen in Retzbach": "one file, eight subcategories",
 "Kellerviertel, Heiligenbrunn": "Burgenland cellar quarter",
 "Plže": "parent categories include Kellergasse in the Czech Republic: the Czech side of the style",
 "Grandhotel Pupp": "Fellner & Helmer (parent categories); some files relate to a 2006 film shoot",
 "Lázeňská kolonáda (Mariánské Lázně)": "cast-iron colonnade, parent categories say built 1889",
 "Musikpavillon Kurpark Baden": "bandstand, Baden bei Wien",
 "Streckhof": "generic type category (parents: Farmhouses in Germany by type, Housebarns), not limited to Burgenland",
 "Tschardakenhof, Lutzmannsburg": "farmhouse in Burgenland (parent categories)",
 "Jabing": "village category, mixed subjects",
 "Unterwart": "village category, mixed subjects",
 "Mörbisch am See": "village category, mixed subjects",
 "Szalafő": "village category (Hungary), mixed subjects",
 "Wuppertaler Schwebebahn": "no files of its own, only subcategories",
 "Schwebebahn station Werther Brücke": "parent categories include Art Nouveau architecture in Wuppertal",
 "Schwebebahn station Völklinger Straße": "parent categories say built 2011 (a rebuild in the old form): not the 1940s structure",
 "Schwebebahn station Landgericht": "parent categories say built 2011: not the 1940s structure",
 "Atlantis House": "Bernhard Hoetger, parent categories say built 1931",
 "Paula Modersohn-Becker Museum": "parent categories say built 1927",
 "Darmstadt Artists' Colony": "umbrella, mostly subcategories",
 "Kapellbrücke": "most files show the bridge after its 1993 rebuild (dates not checked): for the 1940s look use only older photographs",
 "Kapellbrücke (interior)": "interiors, mostly after 1993 (not checked)",
 "Kapellbrücke panels": "the painted roof panels",
 "Luzerner Totentanz": "the painted panels of the Spreuerbrücke",
}

def note(files, subcats, parents, title):
    f = int(files); s = int(subcats)
    n = f"{f} file" + ("" if f == 1 else "s")
    if s:
        n += f", {s} subcategor" + ("y" if s == 1 else "ies")
    if parents:
        n += f"; parent categories include {parents}"
    if title in EXTRA:
        n += f"; {EXTRA[title]}"
    return n

rows = {}
for line in DATA.strip().splitlines():
    code, title, files, subcats, parents = line.split("|")
    rows.setdefault(code, []).append((title, files, subcats, parents))

DECADES = [("Nuremberg", "30", "14", "2", "11"), ("Dresden", "38", "16", "47", "18"), ("Hamburg", "11", "22", "4", "19"),
           ("Berlin", "20", "28", "23", "31"), ("Munich", "18", "16", "9", "14"), ("Bremen", "2", "10", "8", "14"),
           ("Hildesheim", "1", "1", "0", "3"), ("Wuppertal", "1", "13", "8", "9"), ("Vienna", "27", "12", "9", "17"),
           ("Innsbruck", "3", "6", "0", "5"), ("Bern", "9", "3", "0", "3"), ("Lucerne", "14", "2", "1", "0")]

head = """# Wikimedia Commons links checked for Run 2 (round-1 candidates)

Checked on 18 December 2026, about 18:00 to 18:20 UTC, through the live Wikimedia Commons API (api.php: category search, categoryinfo, non-hidden parent categories, page text of empty categories to find redirect targets, and imageinfo with the uploader's caption and capture date for one file) in the built-in browser of Musti's desktop app, because the fetch tool and the container cannot open Commons. For each category the check confirmed that it exists and counted its files and subcategories, and read its first parent categories. Photo dates inside categories were not checked. **Nobody looked at the pictures themselves: every link below is checked by caption and metadata only.** Writers: use only the Commons URLs below (and any added after round 2), describe them by category name and the facts in the note only, and do not construct others.

Codes follow `run2_style_list.md`. A note that says "dates not checked" means the category mixes old and new photographs: for the 1940s look, the writer should tell Musti to pick photographs dated before about 1945, or the older views where a "History of" or "Historical images of" category exists.
"""
out = [head]
log = []
for sec, codes in SECTIONS:
    out.append(f"\n## {sec}\n")
    for code in codes:
        for title, files, subcats, parents in rows.get(code, []):
            u = url("Category:" + title)
            n = note(files, subcats, parents, title)
            out.append(f"- **{LABEL[code]}** (category): <{u}> — {n}")
            log.append(f"- {u} | Commons category for {LABEL[code]}; {n}")

out.append("\n## Period photographs by decade (any style in that city)\n\nThese decade categories exist. Their contents (which buildings, which years) were not checked; they are the place to look for 1930s and 1940s views.\n")
for city, f30, s30, f40, s40 in DECADES:
    for dec, f, s in (("1930s", f30, s30), ("1940s", f40, s40)):
        title = f"{city} in the {dec}"
        u = url("Category:" + title)
        n = f"{f} files, {s} subcategories; decade category, contents not checked"
        out.append(f"- **{title}** (category): <{u}> — {n}")
        log.append(f"- {u} | Commons decade category {title}; {n}")

out.append("""
## Do not use

- Category:Frauenkirche, Dresden (Vorgängerbau) (39 files): its parent categories say Demolished churches in Dresden and Destroyed in the 1720s, so it is the church that stood before George Bähr's, not the Baroque church of the 1940s. For the church as it fell in 1945 use Ruin of the Frauenkirche, Dresden, above.
- Category:Malakoff Tower (13 files): a tower in Recife, Brazil (parent categories: Eclectic buildings in Brazil, Observatories in Brazil, Praça do Arsenal (Recife)), not a Ruhr winding tower. Use Malakoff towers (plural) above.
- Category:Gasometer A, Vienna (5 files): the converted residential building (parent categories: Buildings by Jean Nouvel, Residential buildings in Vienna), not the gasholder as it stood in the 1940s.
- Category:Gartenhof mit Laube, Brunnen und Gartenplastiken des Mietshauses Heynstraße 8 (Berlin-Pankow): exists but has 0 files.

## Exist but empty (soft redirects or disambiguation pages)

- Empty redirects, with the working name above: Heimatstil (to Heimatstil architecture), Kirche am Hohenzollernplatz (to … (Berlin)), Zeche Zollverein (to Zollverein Coal Mine industrial complex), Bahnhof Wien Gersthof (to Wien Gersthof train station), Fichtebunker (to Gasometer Fichtestraße), Wine press houses in Mailberg (to Kellergasse Hundsschupfen/Zipf, Mailberg), Villa Oechsler (to … (Heringsdorf)), Gloriette Schönbrunn (to Gloriette, Vienna), Neualbenreuth (to Bad Neualbenreuth), Guarda GR (to Guarda, Switzerland).
- Disambiguation pages: Guarda; Obercunnersdorf (the Kottmar village is Obercunnersdorf (Kottmar)).

## Not found under the names tried

- Zollverein Coal Mine Industrial Complex (capital I and C; the working name is lower-case, above), Zwinger (Dresden) (use Zwinger, Dresden), Zeche Prosper-Haniel (the search found Bergwerk Prosper-Haniel, Kokerei Prosper and Zeche Prosper; Zeche Prosper II is used above).
- Palazzo Marcacci (Locarno's town hall: only Town Hall (Locarno) was found, see above).
- Weisser Adler, Haus zum Weissen Adler and Zum Weissen Adler (Stein am Rhein): not found, and a search for "Weisser Adler Stein am Rhein" found no category. Use Rathausplatz (Stein am Rhein) above and flag the painted house for Musti to look up.
- Lauben (Meran) (use Laubengasse (Meran)), Herzog-Friedrich-Straße, Innsbruck (use Herzog-Friedrich-Straße (Innsbruck)), Guarda (Engadin), Kellergassen in Rohrau, Haus zum Cavazzen, Cavazzen (Lindau), Haus zum Cavazzen (Lindau), Ründi, Appenzeller Haus, Appenzell houses, Farmhouses in Appenzell Ausserrhoden, Kapellbrücke fire.
""")
out.append("\n## LINK LOG — OPENED\n")
out.extend(log)
out.append("\n## LINK LOG — NOT OPENED\n\n- none\n")
sys.stdout.write("\n".join(out))
