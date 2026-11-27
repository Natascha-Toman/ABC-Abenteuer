// =====================================================================
//  Lese-Profi – Inhalte (nur Daten). Wird vom Programm und von stimmen\sammeln.js geladen.
//  Neue Sätze/Wörter hier eintragen; danach  python stimmen-erzeugen.py --los  (Tondateien).
// =====================================================================

// Sätze für Lückensatz, Satz bauen, Groß oder klein und Diktat (Stufe 3).
//  t = der Satz (richtig geschrieben; Nomen groß – das erste Wort ist nie ein Nomen)
//  e = Bild dazu
//  l = Lücke: das gesuchte Wort und falsche Wörter, die nicht passen
const PROFI_SAETZE = [
  { t: "Der Hund bellt.", e: "🐕", l: ["bellt", "fliegt", "liest", "malt"] },
  { t: "Die Katze schläft.", e: "🐈", l: ["schläft", "singt", "fährt", "rechnet"] },
  { t: "Der Vogel singt.", e: "🐦", l: ["singt", "bellt", "rechnet", "kocht"] },
  { t: "Die Sonne scheint.", e: "☀️", l: ["scheint", "schwimmt", "bellt", "liest"] },
  { t: "Das Baby weint.", e: "👶", l: ["weint", "fliegt", "bellt", "fährt"] },
  { t: "Der Fisch schwimmt.", e: "🐟", l: ["schwimmt", "läuft", "liest", "klettert"] },
  { t: "Die Kuh muht.", e: "🐄", l: ["muht", "bellt", "malt", "fliegt"] },
  { t: "Der Zug fährt.", e: "🚂", l: ["fährt", "schläft", "singt", "lacht"] },
  { t: "Das Feuer brennt.", e: "🔥", l: ["brennt", "schwimmt", "lacht", "liest"] },
  { t: "Die Uhr tickt.", e: "⏰", l: ["tickt", "bellt", "isst", "springt"] },
  { t: "Der Ball rollt.", e: "⚽", l: ["rollt", "schläft", "isst", "weint"] },
  { t: "Die Blume blüht.", e: "🌷", l: ["blüht", "bellt", "fährt", "rechnet"] },
  { t: "Die Maus isst Käse.", e: "🐭", l: ["Käse", "Steine", "Schuhe", "Sand"] },
  { t: "Der Hase hüpft schnell.", e: "🐇", l: ["hüpft", "schwimmt", "liest", "kocht"] },
  { t: "Ich trinke kalte Milch.", e: "🥛", l: ["trinke", "lese", "male", "schneide"] },
  { t: "Wir spielen im Garten.", e: "⚽", l: ["Garten", "Kühlschrank", "Briefkasten", "Kochtopf"] },
  { t: "Der Opa liest ein Buch.", e: "📖", l: ["Buch", "Brot", "Ei", "Bett"] },
  { t: "Die Ente schwimmt im Teich.", e: "🦆", l: ["schwimmt", "liest", "kocht", "schreibt"] },
  { t: "Der Bäcker backt Brot.", e: "🍞", l: ["backt", "malt", "wäscht", "fährt"] },
  { t: "Das Auto ist rot.", e: "🚗", l: ["rot", "blau", "grün", "gelb"] },
  { t: "Die Banane ist gelb.", e: "🍌", l: ["gelb", "blau", "rot", "lila"] },
  { t: "Der Elefant ist groß.", e: "🐘", l: ["groß", "klein", "winzig", "dünn"] },
  { t: "Die Maus ist klein.", e: "🐭", l: ["klein", "riesig", "groß", "dick"] },
  { t: "Im Winter fällt Schnee.", e: "❄️", l: ["Schnee", "Sand", "Saft", "Laub"] },
  { t: "Ich putze meine Zähne.", e: "🪥", l: ["Zähne", "Wolken", "Bäume", "Sterne"] },
  { t: "Der Hund holt den Ball.", e: "⚽", l: ["Ball", "Mond", "Turm", "Berg"] },
  { t: "Die Kinder bauen eine Sandburg.", e: "🏖️", l: ["Sandburg", "Wolke", "Suppe", "Nase"] },
  { t: "Am Morgen geht die Sonne auf.", e: "🌅", l: ["Sonne", "Suppe", "Nase", "Gabel"] },
  { t: "Der Igel hat viele Stacheln.", e: "🦔", l: ["Stacheln", "Flügel", "Räder", "Blätter"] },
  { t: "Mit der Schere schneide ich Papier.", e: "✂️", l: ["Papier", "Wasser", "Suppe", "Nebel"] },
  { t: "Ich schreibe einen Brief an Oma.", e: "✉️", l: ["Brief", "Baum", "Schuh", "Turm"] },
  { t: "Der Pilot fliegt das Flugzeug.", e: "✈️", l: ["fliegt", "kocht", "gießt", "isst"] },
  { t: "Die Kuh gibt uns Milch.", e: "🐄", l: ["Milch", "Eier", "Wolle", "Honig"] },
  { t: "Das Huhn legt ein Ei.", e: "🐔", l: ["Ei", "Haus", "Bett", "Auto"] },
  { t: "Der Frosch springt in den Teich.", e: "🐸", l: ["springt", "liest", "kocht", "schreibt"] },
  { t: "Im Herbst fallen die Blätter.", e: "🍂", l: ["Blätter", "Steine", "Autos", "Häuser"] },
  { t: "Wir essen Suppe mit dem Löffel.", e: "🥄", l: ["Löffel", "Kamm", "Hammer", "Schuh"] },
  { t: "Der Bauer fährt mit dem Traktor.", e: "🚜", l: ["Traktor", "Bett", "Ball", "Sofa"] },
  { t: "Die Biene sammelt Honig.", e: "🐝", l: ["Honig", "Steine", "Schnee", "Socken"] },
  { t: "Nachts leuchten die Sterne am Himmel.", e: "⭐", l: ["Sterne", "Schuhe", "Äpfel", "Tische"] },
  { t: "Die Feuerwehr löscht das Feuer.", e: "🚒", l: ["löscht", "malt", "isst", "liest"] },
  { t: "Ich wasche meine Hände mit Seife.", e: "🧼", l: ["Seife", "Sand", "Saft", "Butter"] },
  { t: "Der Zahnarzt schaut in den Mund.", e: "🦷", l: ["Mund", "Schrank", "Ofen", "Topf"] },
  { t: "Im Sommer ist es heiß.", e: "☀️", l: ["heiß", "eisig", "verschneit", "frostig"] },
  { t: "Die Giraffe hat einen langen Hals.", e: "🦒", l: ["Hals", "Rüssel", "Schnabel", "Panzer"] },
];

// Mehrzahl (Einzahl -> Mehrzahl) – nur Wörter mit Bild aus WORDS
const PROFI_MEHRZAHL = {
  Affe: "Affen", Apfel: "Äpfel", Ameise: "Ameisen", Ampel: "Ampeln", Anker: "Anker", Auto: "Autos", Auge: "Augen",
  Banane: "Bananen", Baum: "Bäume", "Bär": "Bären", Biene: "Bienen", Buch: "Bücher", Blume: "Blumen", Brot: "Brote",
  Bus: "Busse", Bett: "Betten", Bein: "Beine", Brille: "Brillen", Brief: "Briefe", Dino: "Dinos", Delfin: "Delfine",
  Dose: "Dosen", Ente: "Enten", Elefant: "Elefanten", Erdbeere: "Erdbeeren", Esel: "Esel", Ei: "Eier", Fisch: "Fische",
  Frosch: "Frösche", Fuchs: "Füchse", Fee: "Feen", Flugzeug: "Flugzeuge", Fahrrad: "Fahrräder", Flasche: "Flaschen",
  Gurke: "Gurken", Geschenk: "Geschenke", Gabel: "Gabeln", Glas: "Gläser", Hund: "Hunde", Haus: "Häuser", Hase: "Hasen",
  Herz: "Herzen", Hut: "Hüte", Hand: "Hände", Igel: "Igel", Insel: "Inseln", Jacke: "Jacken", Katze: "Katzen", Kuh: "Kühe",
  Krone: "Kronen", Keks: "Kekse", Kerze: "Kerzen", Kirsche: "Kirschen", "Löwe": "Löwen", "Löffel": "Löffel", Lampe: "Lampen",
  Maus: "Mäuse", Mond: "Monde", Melone: "Melonen", Nase: "Nasen", Nest: "Nester", Nuss: "Nüsse", Ohr: "Ohren", Pilz: "Pilze",
  Pferd: "Pferde", Pinguin: "Pinguine", Ring: "Ringe", Rose: "Rosen", Rakete: "Raketen", Sonne: "Sonnen", Socke: "Socken",
  Tomate: "Tomaten", Tiger: "Tiger", "Tür": "Türen", Uhr: "Uhren", Vogel: "Vögel", Wolke: "Wolken", Wolf: "Wölfe",
  Zug: "Züge", Zahn: "Zähne", Zelt: "Zelte", Ziege: "Ziegen", Zitrone: "Zitronen",
};

// Wortarten: Tunwörter (Verben) und Wiewörter (Adjektive); Namenwörter kommen aus WORDS
const PROFI_VERBEN = ["laufen", "springen", "lesen", "schreiben", "malen", "singen", "tanzen", "schwimmen", "schlafen",
  "essen", "trinken", "spielen", "lachen", "weinen", "rennen", "kochen", "backen", "bauen", "fahren", "fliegen", "klettern",
  "rechnen", "turnen", "hüpfen", "werfen", "fangen", "waschen", "putzen", "rufen", "hören", "sehen", "riechen", "helfen",
  "sitzen", "stehen", "liegen", "kaufen", "packen", "lernen", "träumen"];
const PROFI_ADJEKTIVE = ["groß", "klein", "rot", "blau", "grün", "gelb", "schnell", "langsam", "laut", "leise", "warm", "kalt",
  "heiß", "nass", "trocken", "dick", "dünn", "lang", "kurz", "hell", "dunkel", "weich", "hart", "süß", "sauer", "alt", "neu",
  "jung", "müde", "lustig", "traurig", "fröhlich", "schön", "leicht", "schwer", "rund", "spitz", "sauber", "frisch", "stark"];
const PROFI_WORTARTEN = [
  { id: "nomen", name: "Namenwort", info: "Nomen – Menschen, Tiere, Dinge", ico: "🏷️" },
  { id: "verb", name: "Tunwort", info: "Verb – was man tut", ico: "🏃" },
  { id: "adj", name: "Wiewort", info: "Adjektiv – wie etwas ist", ico: "🎨" },
];

// Schwierige Laute: Buchstabengruppe -> Auswahl (die erste ist richtig, die anderen klingen ähnlich)
// stufe = ab welcher Stufe die Gruppe vorkommt
const PROFI_LAUTE = [
  { g: "sch", f: ["sh", "ch", "s"], stufe: 1 }, { g: "ie", f: ["i", "ei", "ih"], stufe: 1 }, { g: "ei", f: ["ai", "ie", "eu"], stufe: 1 },
  { g: "ch", f: ["sch", "h", "k"], stufe: 1 }, { g: "eu", f: ["äu", "oi", "ei"], stufe: 2 }, { g: "ck", f: ["k", "kk", "g"], stufe: 2 },
  { g: "tz", f: ["z", "zz", "ts"], stufe: 2 }, { g: "pf", f: ["f", "p", "ph"], stufe: 2 }, { g: "ng", f: ["nk", "n", "g"], stufe: 2 },
  { g: "au", f: ["ou", "aw", "äu"], stufe: 2 }, { g: "ß", f: ["ss", "s", "z"], stufe: 3 }, { g: "ss", f: ["ß", "s", "z"], stufe: 3 },
  { g: "qu", f: ["kw", "q", "k"], stufe: 3 }, { g: "äu", f: ["eu", "oi", "au"], stufe: 3 }, { g: "v", f: ["f", "w", "ph"], stufe: 3 },
];
