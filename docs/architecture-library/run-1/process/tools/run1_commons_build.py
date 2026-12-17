# Builds run-1 notes/commons_verified.md from the browser API checks of 17 Dec 2026.
import urllib.parse, sys

def url(title):
    return "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(title.replace(" ", "_"), safe=":,'/")

C, F = "category", "file"
S = []  # (section heading, [(label, kind, title, note)])

S.append(("Netherlands", [
 ("NL-1 canal house", C, "Category:Canalside houses in the Netherlands", "6 files, 4 subcategories"),
 ("NL-2 Dutch Renaissance", C, "Category:Vleeshal, Haarlem", "240 files, 3 subcategories; parent categories include Lieven de Key, Stepped gables in Haarlem and Rijksmonumenten in Haarlem"),
 ("NL-3 Zaan timber house", C, "Category:Zaanse Schans", "261 files"),
 ("NL-3 Zaan timber house", C, "Category:Zaandam", "67 files, 32 subcategories; place category, mixed subjects"),
 ("NL-3 Zaan timber house", C, "Category:Krommenie", "107 files, 13 subcategories; place category, mixed subjects"),
 ("NL-5 Nieuwe Kunst and Berlage", C, "Category:Beurs van Berlage", "244 files, 5 subcategories"),
 ("NL-6 Amsterdam School", C, "Category:Het Schip", "108 files"),
 ("NL-6 Amsterdam School", C, "Category:Scheepvaarthuis", "115 files"),
 ("NL-6 Amsterdam School", C, "Category:De Dageraad", "55 files, 3 subcategories; parent categories confirm the Amsterdam housing block (Amsterdam School buildings in Amsterdam, Michel de Klerk, Piet Kramer, Pieter Lodewijk Takstraat, built 1923)"),
 ("NL-6 Amsterdam School", C, "Category:Amsterdam School", "101 files, 165 subcategories; style category"),
 ("NL-6 / DKDE-2 brick", C, "Category:Brick Expressionism", "12 files, 11 subcategories; style category"),
 ("NL-7 interwar traditionalism", C, "Category:Vreewijk", "50 files, 2 subcategories; parent categories: Garden cities in the Netherlands, Feijenoord (this is Tuindorp Vreewijk, Rotterdam)"),
 ("NL-8 steam pumping station", C, "Category:Ir. D.F. Wouda-gemaal", "105 files, 3 subcategories (the spelling without the hyphen is an empty redirect)"),
 ("Considered: Dudok", C, "Category:Raadhuis Hilversum", "33 files, 11 subcategories (for example Tower of Raadhuis Hilversum, 37 files)"),
 ("Considered: Marken", C, "Category:Marken", "221 files, 25 subcategories; place category"),
 ("Considered: Thorn", C, "Category:Thorn (Netherlands)", "127 files, 11 subcategories; place category"),
 ("NLBE-1 Mosan Renaissance", C, "Category:Mosan Renaissance", "0 files, 8 subcategories; style category"),
]))

S.append(("Belgium", [
 ("BE-1 civic Gothic", C, "Category:Town hall of Leuven", "198 files, 5 subcategories; parent categories include Buildings in Brabantine Gothic and Grote Markt (Leuven)"),
 ("BE-3 Brussels guildhouse", C, "Category:Grand-Place/Grote Markt", "329 files, 21 subcategories"),
 ("BE-3 Brussels guildhouse", C, "Category:Houses on the Grand-Place/Grote Markt", "24 subcategories, one per house or group"),
 ("BE-3 Brussels guildhouse", C, "Category:Grand Place 1-7, Brussels", "162 files, 6 subcategories"),
 ("BE-3 Brussels guildhouse", C, "Category:Grand Place 8-12, Brussels", "78 files, 5 subcategories"),
 ("BE-3 Brussels guildhouse", C, "Category:Grand Place 20-28, Brussels", "71 files, 6 subcategories"),
 ("BE-3 Brussels guildhouse", C, "Category:Grand Place 30-39, Brussels", "14 files, 5 subcategories"),
 ("BE-3 Brussels guildhouse", C, "Category:Historical images of the Grand-Place/Grote Markt", "112 files, 2 subcategories; old views (dates not checked)"),
 ("BE-5 Brussels Art Nouveau", C, "Category:Hotel Tassel", "27 files"),
 ("BE-5 Brussels Art Nouveau", C, "Category:Hotel Saint-Cyr", "42 files"),
 ("BE-8 Antwerp (station, not docks)", F, "File:Antwerpen - Station Antwerpen-Centraal (11).jpg", "caption: Antwerp Central station, Louis Delacenserie (stone terminus and dome), Clement van Bogaert (iron and glass train shed), Jan Van Asperen (viaduct), 1895-1905; photo 28 September 2015"),
 ("BELU-1 damage look", F, "File:Photograph of Damage Done in Houffalize, Belgium - NARA - 12010159.jpg", "NARA caption: shelling damage in Houffalize, retaken by the 2nd Armored Division; dated 18 January 1945"),
 ("BELU-1 / Eifel damage look", F, "File:St. Vith, Belgium.jpg", "caption: St. Vith, Belgium; dated 1944"),
 ("BELU-1 damage look", C, "Category:Battle of the Bulge", "253 files; general"),
 ("SP-1 boat lifts", C, "Category:Canal du Centre (Belgium)", "0 files, 4 subcategories"),
]))

S.append(("Luxembourg", [
 ("LU-2 Belle Époque", F, "File:Luxembourg City ARBED building pediment.jpg", "caption: pediment over the main entrance of the ARBED building, rue de la Liberté, sculpture by René Rozet; photo 14 April 2013"),
 ("LU-3 stone arch bridges", C, "Category:Adolphe Bridge", "134 files, 5 subcategories; parent categories include Bridges completed in 1903, Paul Séjourné and Stone arch bridges in Luxembourg"),
]))

S.append(("France", [
 ("FR-1 brique et pierre", C, "Category:Place des Vosges (Paris)", "237 files, 11 subcategories; parent categories include Louis XIII style and Brick buildings in Paris (the name without (Paris) is an empty redirect)"),
 ("FR-2 Norman timber frame", C, "Category:Timber framed houses in France", "61 files"),
 ("FR-2 Norman timber frame", C, "Category:Timber framing in France by municipality", "286 subcategories, one per town"),
 ("FR-2 Norman timber frame", C, "Category:50 rue Saint-Nicolas, Rouen", "2 files"),
 ("FR-2 Norman timber frame", C, "Category:Maison à pans de bois d'Assemont (Lisieux)", "1 file"),
 ("FR-2 Norman timber frame", C, "Category:Houses in Calvados", "53 files, 20 subcategories"),
 ("FR-2 Norman timber frame", F, "File:The old town of Rouen includes about 2,000 half-timbered houses, of which half have been restored (30599720890).jpg", "photo 11 December 2014; the caption is generic text about half-timbering, so the subject rests on the file name only"),
 ("FR-2 Norman timber frame", F, "File:Maison à pans de bois dite du Cirier - Vue d'ensemble - Lisieux - Médiathèque de l'architecture et du patrimoine - APMH00004382.jpg", "heritage-archive photograph taken in 1893; the same house as the next file, demolished in 1899, so a style reference only, not a 1940s place"),
 ("FR-2 Norman timber frame", F, "File:Maison Plantefor Lisieux.jpg", "caption: 14th-century jettied timber house of the chandler Plantefor, corner of rue du Paradis and the Grande-Rue (now rue Henry-Chéron), demolished May 1899; photo before May 1899"),
 ("FR-4 Haussmannian block", C, "Category:Haussmannian architecture in Paris", "107 files"),
 ("FR-4 Haussmannian block", C, "Category:Haussmannian architecture", "11 files, 10 subcategories"),
 ("FR-4 Haussmannian block", C, "Category:Apartment buildings in Paris", "161 files"),
 ("FR-4 bow-window variant", C, "Category:1890s architecture in Paris", "6 files, 34 subcategories"),
 ("FR-4 bow-window variant", C, "Category:Immeubles de la rue de l'Alboni", "9 files, 6 subcategories (style not checked)"),
 ("FR-4 Haussmannian block", C, "Category:7 rue Auguste-Comte, Paris", "7 files (style not checked)"),
 ("FR-4 Haussmannian block", C, "Category:14 quai de la Mégisserie, Paris", "9 files (style not checked)"),
 ("FR-4 Haussmannian block", F, "File:Blv-haussmann-lafayette.jpg", "caption: Boulevard Haussmann seen from the roof of the Galeries Lafayette; photo November 2005"),
 ("FR-4 Haussmannian block", F, "File:Détail immeuble haussmannien.JPG", "caption: Haussmannian building at the corner of boulevard du Montparnasse and avenue de l'Observatoire, above the Closerie des Lilas; photo 30 April 2011"),
 ("FR-5 meulière villa", C, "Category:Meulière", "160 files"),
 ("FR-5 meulière villa", C, "Category:1920s houses in Île-de-France", "0 files, 5 subcategories"),
 ("FR-5 meulière villa", C, "Category:Houses in Île-de-France built in 1903", "0 files, 2 subcategories"),
 ("FR-5 meulière villa", C, "Category:Rue Cartault (Puteaux)", "16 files, 5 subcategories (style not checked)"),
 ("FR-6 Nancy Art Nouveau", C, "Category:Art Nouveau architecture in Nancy", "75 files"),
 ("FR-6 Nancy Art Nouveau", C, "Category:Villa Majorelle (Nancy)", "26 files"),
 ("FR-6 Nancy Art Nouveau", C, "Category:Villa Fruhinsholz (Nancy)", "5 files"),
 ("FR-6 Nancy Art Nouveau", C, "Category:Maison du Docteur Paul Jacques (Nancy)", "16 files"),
 ("FR-6 Nancy Art Nouveau", C, "Category:Musée de l'École de Nancy", "5 files, 4 subcategories"),
 ("FR-6 Nancy Art Nouveau", C, "Category:Art Nouveau in France", "49 files, 32 subcategories"),
 ("FR-6 Nancy Art Nouveau", C, "Category:Louis Lanternier", "6 files, 5 subcategories (who he is was not checked)"),
 ("FR-6 Guimard's Paris", C, "Category:Édicules Guimard", "20 files"),
 ("FR-6 Nancy Art Nouveau", F, "File:Maison Huot de style art nouveau (Nancy) (7965996816).jpg", "caption: entrance of the Maison Huot, Émile André, 1903, 92-92 bis quai Claude-le-Lorrain; photo 23 August 2012"),
 ("FR-6 Nancy Art Nouveau", F, "File:Le décor art nouveau de la brasserie Excelsior (Nancy) (3991419940).jpg", "caption: interior of the Brasserie Excelsior, opened 1911, architects Lucien Weissenburger and Alexandre Mienville; photo 3 October 2009"),
 ("FR-8 Roubaix mill", C, "Category:Centre des archives du monde du travail de Roubaix", "12 files, 1 subcategory; parent categories include Former factories in Roubaix, Industrial architecture in Métropole européenne de Lille, Motte family and Boulevard du Général-Leclerc (Roubaix). Inference: this is the former Motte-Bossut mill that the archive centre occupies; the category name does not say so"),
 ("SP-2 Burgundian roofs", C, "Category:Hôtel-Dieu de Beaune", "19 files, 6 subcategories; parent categories include Built in France in 1457 and Monuments historiques in Beaune"),
 ("Considered: Paris HBM", C, "Category:Cité d'habitations à bon marché du square Dufourmantelle", "16 files"),
 ("Considered: Paris HBM", C, "Category:Boulevard Mortier (Paris)", "49 files, 8 subcategories"),
 ("Considered: Paris HBM", C, "Category:Public housing in France", "29 files, 22 subcategories"),
 ("Considered: Paris HBM", C, "Category:Auguste Labussière", "7 files, 12 subcategories"),
 ("Considered: Paris HBM", C, "Category:7 rue de Trétaigne, Paris", "10 files"),
 ("Considered: Toulouse brick", C, "Category:Toulousaines", "4 files, 1 subcategory"),
 ("Considered: Toulouse brick", C, "Category:19th-century houses in Toulouse", "348 files, 6 subcategories"),
 ("Considered: Toulouse brick", C, "Category:19th-century buildings in Toulouse", "80 files, 33 subcategories"),
 ("Considered: Toulouse brick", C, "Category:Capitole de Toulouse", "160 files, 10 subcategories"),
 ("Considered: Toulouse brick", C, "Category:Monuments historiques in Toulouse", "20 files, 197 subcategories"),
 ("Considered: Périgord lauzes", F, "File:Sarlat-la-Canéda toits lauzes.JPG", "caption: lauze roofs, place de la Liberté, Sarlat, with the church of Sainte-Marie behind; photo 24 April 2013"),
 ("Considered: Périgord lauzes", F, "File:Sarlat 2008 05.jpg", "caption: Sarlat old town, south end of the market square; photo May 2008"),
 ("Considered: Périgord lauzes", C, "Category:Hôtel de ville de Sarlat-la-Canéda", "27 files"),
 ("Considered: Périgord lauzes", C, "Category:Lanterne des morts de Sarlat-la-Canéda", "43 files, 1 subcategory"),
 ("Considered: Breton granite", C, "Category:Locronan", "22 files, 15 subcategories; place category"),
 ("Considered: Lyon canut", C, "Category:La Croix-Rousse", "50 files, 35 subcategories"),
 ("Considered: Piedmontese arcades", C, "Category:Rue de Boigne (Chambéry)", "93 files, 1 subcategory"),
]))

S.append(("Denmark", [
 ("DK-1 Christian IV Renaissance", C, "Category:Rosenborg Castle", "58 files"),
 ("DK-1 Christian IV Renaissance", C, "Category:Børsen", "61 files (Børsen burned in April 2024; check photo dates before use)"),
 ("DK-1 Christian IV Renaissance", C, "Category:Rundetårn", "84 files, 6 subcategories"),
 ("DK-1 Christian IV Renaissance", C, "Category:Jens Bangs Stenhus", "19 files (Aalborg)"),
 ("DK-2 half-timbered market town", C, "Category:Ærøskøbing", "32 files, 5 subcategories; place category"),
 ("DK-2 / DK-3 Copenhagen old town", C, "Category:Gråbrødretorv", "32 files, 16 subcategories"),
 ("DK-3 plastered merchant house", C, "Category:Nyhavn", "474 files"),
 ("DK-4 Skagen", C, "Category:Skagen", "9 files, 20 subcategories; place category"),
 ("DK-6 National Romanticism", C, "Category:Copenhagen City Hall", "60 files"),
 ("DK-7 Nordic Classicism", C, "Category:Københavns Politigård", "23 files (Copenhagen Police Headquarters)"),
 ("DK-7 Nordic Classicism", C, "Category:Faaborg Museum", "9 files, 2 subcategories"),
 ("DK-7 Nordic Classicism", C, "Category:Hornbækhus", "8 files"),
 ("DK-8 Carlsberg brewery", C, "Category:Elefantporten, Carlsberg", "50 files"),
 ("DK-8 Carlsberg brewery", C, "Category:Dipylon, Carlsberg", "28 files"),
 ("DK-8 Carlsberg brewery", C, "Category:Kedelhallen, Carlsberg", "5 files"),
 ("DK-8 Carlsberg brewery", C, "Category:Ny Carlsberg Bryghus", "6 files, 1 subcategory"),
 ("DK-8 Carlsberg brewery", C, "Category:Carlsberg Museum", "24 files"),
 ("DK-8 Carlsberg brewery", C, "Category:Vagttårnet (Carlsberg)", "3 files"),
 ("DK-8 Carlsberg brewery", F, "File:Elefantporten Ny Carlsberg.jpg", "caption: the Elephant Gate, Vilhelm Dahlerup, 1901, Bornholm granite; photo 3 June 2007"),
 ("Considered: Kartoffelrækkerne", C, "Category:Kartoffelrækkerne", "15 files, 10 subcategories"),
 ("SP-4 Grundtvig's Church", C, "Category:Grundtvigs Kirke", "60 files, 1 subcategory"),
 ("SP-4 Grundtvig's Church", C, "Category:Interior of Grundtvigs Kirke", "51 files, 2 subcategories"),
]))

S.append(("Shared styles", [
 ("BEFR-1 Lille-Flanders Baroque", C, "Category:Vieille Bourse", "154 files, 6 subcategories; the subcategories are named for the Vieille Bourse (Lille), for example Postcards of Vieille Bourse (Lille), 16 files"),
 ("BEFR-2 coal basin", C, "Category:Fosse n° 11 - 19 des mines de Lens", "203 files, 2 subcategories"),
 ("BEFR-2 coal basin", C, "Category:Cités de la fosse n° 11 - 19 des mines de Lens", "2 files, 3 subcategories; miners' housing"),
 ("BEFR-2 coal basin", C, "Category:Cité Saint-Albert (Liévin et Loos-en-Gohelle)", "57 files, 1 subcategory; miners' housing"),
 ("BEFR-2 coal basin", C, "Category:Cité n° 11 de Lens (Loos-en-Gohelle)", "7 files; miners' housing"),
 ("FRDE-2 Wilhelmine Reichsland", C, "Category:Quartier impérial de Metz", "5 files, 12 subcategories"),
 ("FRIT-1 Ligurian painted town", C, "Category:Quartier du Vieux-Nice", "88 files"),
 ("FRIT-1 Ligurian painted town", C, "Category:Palais communal de Nice", "16 files"),
 ("FRIT-1 Ligurian painted town", C, "Category:Historical images of Menton", "181 files (dates not checked)"),
 ("FRIT-1 Ligurian painted town", F, "File:Nice-clocher-place-rue-Prefecture.jpg", "caption: the clock tower beside the Caserne Rusca and the place du Palais de Justice, Old Nice; photo 3 May 2006"),
 ("FRIT-1 Ligurian painted town", F, "File:Linteau 1485 Nice.jpg", "caption: carved lintel in an Old Nice street (the caption says 1482, the file name 1485); photo 10 August 2010"),
 ("FRMC-1 Riviera Belle Époque", C, "Category:Villas in Nice", "19 files, 26 subcategories"),
 ("FRMC-1 Riviera Belle Époque", C, "Category:Villa La Belle Époque", "4 files"),
 ("FRMC-1 Riviera Belle Époque", C, "Category:Hôtel Négresco (Nice)", "82 files"),
 ("FRMC-1 Riviera Belle Époque", C, "Category:Hotel de Paris, Monaco", "109 files"),
 ("FRMC-1 Riviera Belle Époque", C, "Category:Architecture of Nice", "5 files, 15 subcategories"),
 ("FRMC-1 Riviera Belle Époque", F, "File:Negresco.JPG", "exists; no caption or date in its metadata"),
 ("FRMC-1 Riviera Belle Époque", F, "File:Nice Hotel Negresco hall central.jpg", "caption: the central hall of the Negresco (interior); photo 28 December 2009"),
 ("FRMC-1 Riviera Belle Époque", F, "File:Hotel de Paris (Monte-Carlo).jpg", "caption: Hotel de Paris, Monte-Carlo; photo 2008"),
 ("FRMC-1 Riviera Belle Époque", F, "File:Hôtel de Paris Monte-Carlo 001.jpg", "caption: Hotel de Paris, Monaco; photo 26 August 2020"),
 ("FRES-1 Basque house", C, "Category:Labourd", "39 files"),
 ("FRES-1 Basque house", C, "Category:Ainhoa", "62 files"),
 ("FRES-1 Basque house", C, "Category:Espelette", "42 files"),
 ("FRES-1 Basque house", F, "File:Espelette Euskadi.jpg", "caption: Espelette house front hung with drying peppers; photo 17 August 2007"),
 ("DKDE-1 Uthland-Frisian house", C, "Category:Kommandørgården Museum", "40 files, 3 subcategories (Rømø)"),
 ("DKDE-1 Uthland-Frisian house", C, "Category:Møgeltønder", "3 files, 3 subcategories; place category"),
 ("DKDE-1 Uthland-Frisian house", C, "Category:Tønder", "3 files, 12 subcategories; place category"),
]))


R2 = []  # round-2 additions, checked 17 Dec 2026 about 20:00-20:50 UTC
R2.append(("Netherlands", [
 ("NL-2 Dutch Renaissance (Leiden)", C, "Category:Stadhuis Leiden", "272 files, 5 subcategories; found by search (Stadhuis van Leiden, Leiden City Hall and Town hall of Leiden do not exist)"),
 ("NL-2 Neo-Renaissance revival", C, "Category:Amsterdam Central station", "195 files, 20 subcategories; found by search (Amsterdam Centraal station and Amsterdam Centraal railway station do not exist)"),
 ("NL-6 Amsterdam School", C, "Category:Spaarndammerbuurt", "32 files, 13 subcategories; neighbourhood category"),
 ("NL-6 Amsterdam School", C, "Category:Zaanhof", "57 files, 1 subcategory (style and parent categories not checked)"),
 ("NL-6 Amsterdam School", C, "Category:Eigen Haard (Amsterdam)", "9 files, 3 subcategories; parent categories: Eigen Haard (housing), Expressionist architecture, Housing associations in Amsterdam (a category for the housing association, so its files may cover several of its blocks)"),
 ("NL-6 Amsterdam School", F, 'File:Woningen - Houses "Eigen Haard" (6828945457).jpg', "caption: houses 'Eigen Haard', Spaarndammerplantsoen, Amsterdam, 1913, architect M. de Klerk, photographer unknown, NAi collection TENT_n45; the NAi text says all photos in that set were taken in the first half of the 20th century (the date field, 12 November 2009, is a scan or upload date): a historical photograph"),
 ("NLDE-1 Low German hall house", C, "Category:Museumsdorf Hösseringen", "61 files, 2 subcategories; parent categories: Country life museums, Hösseringen, Lüneburger Heide, Open air museums in Lower Saxony (the Kötnerhaus itself has no category under the names tried)"),
 ("NLDE-3 cotton mill", C, "Category:LWL-Museum Textilwerk Weberei", "313 files, 1 subcategory; found by searching 'TextilWerk Bocholt' (parent categories not checked)"),
 ("NLDE-3 cotton mill", C, "Category:LWL-Museum Textilwerk Spinnerei", "177 files; found by the same search (parent categories not checked)"),
 ("NLDE-3 cotton mill", C, "Category:Textilmuseum Bocholt", "75 files, 3 subcategories; found by the same search"),
 ("DKDE-2 western outlier (IJssel towns)", C, "Category:Sassenpoort", "116 files, 1 subcategory; parent categories: Binnenstad (Zwolle), City gates in Zwolle, Rijksmonumenten in Zwolle"),
]))
R2.append(("Belgium", [
 ("BE-1 civic Gothic", C, "Category:Belfry of Brugge", "330 files, 12 subcategories; found by search (Belfry of Bruges is an empty redirect)"),
 ("BE-1 civic Gothic", C, "Category:Belfry of Ghent", "276 files, 8 subcategories"),
 ("BE-1 civic Gothic", C, "Category:Town hall of Oudenaarde", "217 files, 3 subcategories"),
 ("BE-1 civic Gothic", C, "Category:Brussels town hall", "8 files, 9 subcategories"),
 ("BE-1 civic Gothic (rebuilt)", C, "Category:Cloth Hall (Ypres)", "141 files, 3 subcategories; per the round-2 notes the belfry was rebuilt before 1940 but most of the hall after 1945, so most photos show the post-war rebuild: not a 1940s view"),
 ("BE-2 Westhoek reconstruction", C, "Category:Boterstraat (Ieper)", "1 file, 1 subcategory; street category (parent categories not checked)"),
 ("BE-5 Brussels Art Nouveau", C, "Category:Maison Hankar", "7 files"),
 ("BE-7 interwar Art Deco apartment", C, "Category:Résidence de La Cambre", "15 files; parent categories: Apartment buildings in Ixelles, Art Deco architecture in Brussels-Capital Region, Boulevard Général Jacques/Generaal Jacqueslaan, Built in Belgium in 1935, Cultural heritage monuments in Ixelles, Modernist architecture in Belgium"),
 ("BE-7 interwar Art Deco apartment", C, "Category:Jan Van Rijswijcklaan (Antwerpen)", "65 files, 6 subcategories; street category found by search (parent categories not checked)"),
 ("BE-8 Antwerp docks", C, "Category:Red Star Line Museum", "29 files"),
 ("BEFR-1 Belgian side (Tournai)", F, "File:TOURNAI (Doornik) Maison du XVIIe Siècle, 8 quai Notre Dame.jpg", "caption is only the Wallonia heritage-monument template (number left blank); the file name says a 17th-century house at 8 quai Notre-Dame; photo 28 October 2018"),
 ("BEFR-1 Belgian side (Tournai)", F, "File:TOURNAI (Doornik) — Maison du XVIIe siècle, à l'angle des rues Frinoise & Floc à Brebis.jpg", "same template caption; the file name says a 17th-century corner house at the rues Frinoise and Floc à Brebis; photo 28 October 2018"),
 ("BEFR-1 Belgian side (Tournai)", F, "File:TOURNAI (Doornik) —Façades, charpentes et toitures des 36 & 37 quai Notre-Dame.jpg", "same template caption; the file name says the protected fronts, roof frames and roofs of 36 and 37 quai Notre-Dame (date and style not stated); photo 11 December 2018"),
 ("BEFR-1 Belgian side (Tournai)", F, "File:TOURNAI (Doornik) —Façade et toiture de la maison sise place de Lille, N°16.jpg", "same template caption; the file name says the protected front and roof of 16 place de Lille (date and style not stated); photo 17 February 2019"),
 ("BEFR-2 coal basin (Liège side)", C, "Category:Charbonnage du Hasard (Cheratte)", "0 files, 4 subcategories; found by search"),
 ("BEFR-2 coal basin (Liège side)", C, "Category:Charbonnage du Hasard (documents d'époque)", "5 files; period documents (dates not checked)"),
 ("BEFR-2 coal basin, ruin look", C, "Category:Charbonnage du Hasard (abandon)", "112 files; the abandoned site in recent decades, so a ruin and weathering reference, not a 1940s view"),
 ("BEFR-2 coal basin (Liège side)", C, "Category:Cité minière de Cheratte", "34 files, 3 subcategories; miners' housing (parent categories not checked)"),
]))
R2.append(("Luxembourg", [
 ("LU-1 fortress-town quarters", C, "Category:Grund (Luxembourg City)", "355 files, 20 subcategories; district category"),
 ("LU-1 fortress-town quarters", C, "Category:Grand Ducal Palace (Luxembourg)", "212 files, 3 subcategories (Grand Ducal Palace, Luxembourg and Palais grand-ducal (Luxembourg) do not exist; Grand Ducal Palace is an empty redirect)"),
 ("LU-2 Belle Époque", C, "Category:Spuerkeess Building (Place de Metz)", "120 files, 1 subcategory; found by search (parent categories not checked)"),
 ("LU-2 Belle Époque", C, "Category:Banque et caisse d'épargne de l'État", "5 files, 4 subcategories; the bank as an institution"),
 ("LU-2 Belle Époque", C, "Category:Building ornaments on Banque et caisse d'épargne de l'État", "12 files; ornament details"),
 ("LU-3 stone arch bridges", C, "Category:Pont Viaduc/Passerelle (Luxembourg)", "88 files, 1 subcategory; found by search (Passerelle (Luxembourg) is an empty redirect)"),
]))
R2.append(("France", [
 ("FR-2 Norman timber frame", C, "Category:Manoir Desmares (Lisieux)", "6 files (style not checked)"),
 ("FR-2 Norman timber frame", C, "Category:Manoir des pavements (Lisieux)", "3 files (style not checked)"),
 ("FR-2 Norman timber frame", F, "File:Façade sud de l'immeuble au 8 rue Paul Banaston (Lisieux, Calvados, France).jpg", "caption: south front of the building at 8 rue Paul Banaston, Lisieux, with the Mérimée template PA00111476 (inscrit); photo 24 September 2011; the caption gives no style or date"),
 ("FRDE-2 Wilhelmine Reichsland", C, "Category:Gare de Metz", "18 files, 7 subcategories"),
 ("FRDE-2 Wilhelmine Reichsland", C, "Category:Avenue Foch (Metz)", "15 files, 25 subcategories"),
 ("LUFR-1 Minette steel basin", C, "Category:Usine sidérurgique d'Uckange", "21 files, 1 subcategory; found by search (parent categories not checked)"),
 ("SP-3 Villeurbanne", C, "Category:Gratte-ciel (Villeurbanne)", "44 files, 7 subcategories"),
 ("SP-3 Villeurbanne", C, "Category:Town hall of Villeurbanne", "27 files, 1 subcategory"),
]))
R2.append(("Shared styles: Alps and Riviera", [
 ("FRCH-1 Alpine chalet", C, "Category:Grand Chalet Rossinière", "38 files; parent categories: Chalets in Rossinière, Chalets in the canton of Vaud, Cultural properties of national significance in Rossinière, Wooden facades in Switzerland, Wooden houses in Switzerland, Wooden shingle roofs in the canton of Vaud, Balthus"),
 ("FRCH-1 Alpine chalet", C, "Category:Chalets in the canton of Vaud", "108 files, 11 subcategories"),
 ("FRCH-1 Alpine chalet", C, "Category:Chalets in Switzerland", "47 files, 7 subcategories"),
 ("FRCH-1 Alpine chalet", C, "Category:Rossinière - Maison de la place", "1 file"),
 ("FRCH-1 Alpine chalet", F, "File:Rossinière - Maison de la place.jpg", "caption: Rossinière, Maison de la place; photo 4 September 2011"),
 ("FRCH-1 Alpine chalet", F, "File:Le Grand Chalet (cropped).jpg", "caption: Le Grand Chalet (garden side); photo 6 July 2025; the caption does not name the town"),
 ("FRMC-1 Riviera Belle Époque", C, "Category:Hôtel Winter Palace", "1 file; parent categories: Avenue Riviera (Menton), Albert Tournaire, Hotels (and former hotels) in Menton, Monuments historiques in Menton, Patrimoine du XXe siècle in Alpes-Maritimes"),
 ("FRMC-1 Riviera Belle Époque", F, "File:Menton - Hôtel Winter Palace depuis l'avenue général Leclerc.jpg", "caption: Hôtel Winter-Palace; photo 25 August 2014"),
 ("FRMC-1 Riviera Belle Époque", F, "File:Beausoleil, ancien hôtel Riviera Palace.jpg", "caption is only the Mérimée template PA00080928 (inscrit); the file name says the former Riviera Palace hotel at Beausoleil, above Monte-Carlo; photo 1 December 2009"),
 ("FRMC-1 Riviera Belle Époque", C, "Category:Hôtel Pretti, Menton", "4 files"),
 ("FRMC-1 Riviera Belle Époque", C, "Category:Palais Carnolès", "11 files, 3 subcategories"),
]))
R2.append(("Denmark and the Danish-German border", [
 ("DK-1 Christian IV Renaissance", C, "Category:Frederiksborg slot", "340 files, 12 subcategories; found by search (Frederiksborg Slot, Frederiksborg Palace and Frederiksborg Castle do not exist)"),
 ("DK-1 Christian IV Renaissance", C, "Category:Frederiksborg Slotskirke", "117 files, 3 subcategories; the castle church"),
 ("DK-1 Christian IV Renaissance (Børsen)", C, "Category:2024 Børsen fire", "97 files; the April 2024 fire, so damage views of today, not the 1940s"),
 ("DK-3 merchant house", C, "Category:Rådhusstræde 7", "5 files (style not checked)"),
 ("DK-3 merchant house", C, "Category:Gammel Strand 48", "4 files (style not checked)"),
 ("DK-4 Skagen house", C, "Category:Michael and Anna Ancher's House", "18 files, 1 subcategory; parent categories: Houses in Skagen, Museums in Skagen, Listed buildings in Frederikshavn Kommune, Anna Ancher, Michael Ancher"),
 ("DK-5 tenement and corner block", C, "Category:Søtorvet", "61 files, 5 subcategories; parent categories include Historicist architecture in Copenhagen, Housing in Copenhagen, Ferdinand Meldahl, Vilhelm Petersen (architect), Ferdinand Vilhelm Jensen, Listed buildings in Københavns Kommune"),
 ("DK-6 National Romanticism", C, "Category:Gefion og Gylfe", "22 files; parent categories: 1900s architecture in Copenhagen, Built in Denmark in 1902, Philip Smidth, Østbanegade, Mandalsgade, Listed buildings in Københavns Kommune"),
 ("DK-6 National Romanticism", C, "Category:Strandboulevarden 35", "6 files; parent categories: Built in Denmark in 1902, Corner buildings in Østerbro, Apartment buildings in Østerbro, Eugen Jørgensen, Listed buildings in Københavns Kommune"),
 ("DK-7 Nordic Classicism", C, "Category:Ved Classens Have", "9 files; parent categories: Apartment buildings in Østerbro, Buildings by Povl Baumann, Ole Falkentorp"),
 ("DK-8 brewery", C, "Category:Tuborg", "36 files, 9 subcategories; the brewery company (parent categories: Breweries in Denmark, Brands of Denmark, Hellerup, Strandvejen, Henri Glæsel, Sven Risom), so the files mix buildings with products and advertising"),
 ("SP-4 Grundtvig's Church and På Bjerget", C, "Category:På Bjerget (Bispebjerg)", "29 files, 1 subcategory; found by search (parent categories not checked)"),
 ("SP-4 Grundtvig's Church and På Bjerget", C, "Category:Interior of Grundtvigs Kirke", "51 files, 2 subcategories; interiors"),
 ("DKDE-1 Uthland-Frisian house", C, "Category:Altfriesisches Haus (Keitum)", "21 files; parent categories: Am Kliff (Keitum), Buildings in Keitum, Cultural heritage monuments in Keitum (Sylt), Museums in Kreis Nordfriesland, Thatched roofs in Sylt"),
 ("DKDE-2 Brick Gothic", C, "Category:Nordertor", "93 files, 3 subcategories; parent categories confirm Flensburg (City gates in Flensburg, Brick Gothic city gates in Schleswig-Holstein, Stepped gables in Schleswig-Holstein)"),
 ("DKDE-2 Brick Gothic", C, "Category:Schiffergesellschaft", "37 files, 2 subcategories; parent categories confirm the Lübeck house (Breite Straße (Lübeck), Built in Schleswig-Holstein in 1535, Brick buildings in Lübeck, Stepped gables in Lübeck)"),
 ("DKDE-2 Brick Gothic", C, "Category:Interior of Schiffergesellschaft", "13 files; interiors"),
 ("DKDE-2 whitewashed village church", C, "Category:Sandager Kirke", "10 files; parent categories: Churches in Assens Kommune, Romanesque churches in Region Syddanmark, White churches in Denmark (a Romanesque white church on Funen: a whitewashed-church reference, not Brick Gothic)"),
]))

head = """# Wikimedia Commons links checked for Run 1 (round-1 candidates)

Checked on 17 December 2026, about 18:10 to 19:10 UTC, through the live Wikimedia Commons API (api.php: categoryinfo, parent categories, category search, and imageinfo with the uploader's caption and capture date) in a cloud browser, because the fetch tool cannot open Commons. For each category the check confirmed that it exists and counted its files and subcategories; for each file it confirmed that it exists and read its caption and capture date. Photo dates inside categories were not checked in this pass. Nobody looked at the pictures themselves. Writers: use only the Commons URLs below (and any added after round 2), describe them by caption and category name only, and do not construct others.

Codes follow `run1_style_list.md`. Round-2 candidates (checked the same evening, about 20:00 to 20:50 UTC, the same way) are in the section "Round 2 additions" further down; their URLs are in the same LINK LOG.
"""
out = [head]
log = []
def emit(sections, prefix=""):
    for sec, rows in sections:
        out.append(f"\n## {prefix}{sec}\n")
        for label, kind, title, note in rows:
            u = url(title)
            out.append(f"- **{label}** ({kind}): <{u}> — {note}")
            log.append(f"- {u} | Commons {kind} for {label}; {note}")
emit(S)
out.append("""
# Round 2 additions

Checked on 17 December 2026, about 20:00 to 20:50 UTC, the same way as above (Commons API in a cloud browser; existence, file and subcategory counts, parent categories where stated, and for files the caption and capture date). Nobody looked at the pictures. Where a note says "parent categories not checked", the Wikimedia API rate limit stopped that last check: use the link but describe it only by its name.
""")
emit(R2, "Round 2: ")

out.append("""
## Exist but empty or hidden (do not use)

- Category:Place des Vosges, Category:Ir. D.F. Woudagemaal, Category:Art Nouveau in Brussels, Category:Grand Place (Brussels), Category:Rang du Beauregard: 0 files and 0 subcategories (soft redirects; the working names are above where one was found).
- Category:Carlsberg: hidden and empty. Category:Middelburg: hidden maintenance category with 1 file.
- Category:Carlsberg Byen (44 files, 28 subcategories): the post-2008 redevelopment district (parent categories include Construction sites in Denmark), so mostly new buildings; not recommended.

## Not found under the names tried

- Not found, and no working name found yet: Usine Motte-Bossut (only the person category Louis Motte-Bossut, 1 file, and the archive centre above); La Condition Publique (Roubaix); Magazijn or Pakhuis Montevideo (Rotterdam); Rigtersbleek; Cromhouthuizen; Hôtel de Ville de Lille; Ostersl ars Church; Hospices de Beaune (use Hôtel-Dieu de Beaune above); Bombing of Middelburg.
- Found under another name (use the name above): Woudagemaal, Pont Adolphe, Leuven Town Hall, Grand-Place (Brussels), Hotel Tassel, Grundtvig's Church, Vleeshal (Haarlem), Politigården, Kommandørgården, Tuindorp Vreewijk, Fosse 11-19, Vieille Bourse (Lille).
- Not tried yet: Watertoren Ootmarsum, Halles centrales de Limoges, Metzeschmelz, Magazijn Godfried, Trinity Church Kristianstad.

## Round 2: do not use, not found, or found under another name

- Do not use: File:Antwerp V-2.jpg (its caption: a V-2 rocket exhibited on the Groenplaats, Antwerp, 1945, a family photograph; it shows no building or damage). Category:Solgården (6 files) is a house in Rättvik, Sweden, not the Copenhagen block. Category:Rawe (Nordhorn) (33 files, found by searching 'Weberei Nordhorn'): what it shows was not checked. Category:Laforêt (16 files, 1 subcategory, Pont de Claies (Laforêt)): probably the Semois village, but parent categories were not checked, so do not use it yet.
- Empty redirects (0 files, 0 subcategories): Belfry of Bruges, Passerelle (Luxembourg), Avenue Henri-Barbusse, Grand Ducal Palace. Category:Boterstraat (without the town) is hidden and empty.
- Found under another name (use the name in the Round 2 sections): Belfry of Brugge (not Belfort van Brugge, Belfry and Halls of Bruges or Belfort (Bruges)); Stadhuis Leiden; Amsterdam Central station; Frederiksborg slot; Town hall of Oudenaarde (not Oudenaarde Town Hall or Stadhuis van Oudenaarde); Grand Ducal Palace (Luxembourg); Pont Viaduc/Passerelle (Luxembourg) (not Luxembourg Viaduct or Passerelle (Luxembourg City)); Cloth Hall (Ypres) (not Lakenhalle (Ieper)); Schiffergesellschaft (not Haus der Schiffergesellschaft (Lübeck)); Nordertor (not Nordertor (Flensburg)); Michael and Anna Ancher's House (not Anchers Hus (Skagen)); Spuerkeess Building (Place de Metz) (not Place de Metz (Luxembourg) or Spuerkeess); På Bjerget (Bispebjerg).
- Not found under the names or searches tried: Bauernhausmuseum Vreden; Henriëtte Ronnerplein; Leidsegracht 1 (Amsterdam); Kötnerhaus von 1596 and Kötnerhaus (Hösseringen); Valkendorfsgade 36; Solgården (Copenhagen); any Nijkerk pumping-station category (search 'Nijkerk gemaal' found nothing); Filature Le Blan (search 'Le Blan Lille' found nothing); Tissage Lepoutre (search 'Lepoutre' found only people, a street in Ixelles and Hôtel Auguste-Lepoutre, 1 file); Villa Beaumesnil on the Belgian coast (search found only the Normandy château and communes).
- Not tried: Neckelshaus, Haus Gorges, Otzenhausen, Menenstraat (Ieper), Zoutelaan (Knokke), Marnixstraat, Sauerbréck (Echternach), Cité de la Clochette, Hagondange.
""")
out.append("\n## LINK LOG — OPENED\n")
out.extend(log)
out.append("\n## LINK LOG — NOT OPENED\n\n- none\n")
text = "\n".join(out)
text = text.replace("Ostersl ars", "Østerlars")
sys.stdout.write(text)
