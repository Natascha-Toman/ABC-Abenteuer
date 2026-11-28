// =====================================================================
//  Lese-Profi – Inhalte (nur Daten). Wird vom Programm und von stimmen\sammeln.js geladen.
//  Neue Sätze/Wörter hier eintragen; danach  python stimmen-erzeugen.py --los  (Tondateien).
//  Alle Inhalte sind von Hand geschrieben und so gewählt, dass immer genau EINE Antwort richtig ist.
//  Österreichische Ausdrücke (Semmel, Schultasche, Jänner …) werden bewusst verwendet.
// =====================================================================

// ---------------------------------------------------------------------
//  Lesen und verstehen: Geschichten und Alltagstexte mit Fragen
//  s = Sätze (bei Texten mit titel: Zeilen); q = Fragen: f = Frage, a = Antworten (die erste ist richtig),
//  h = Nummer des Satzes / der Zeile, in dem die Antwort steht bzw. aus dem man sie erschließt
// ---------------------------------------------------------------------
const PROFI_GESCHICHTEN = [
  // Stufe 1: zwei bis drei Sätze – einzelne Angaben finden
  { stufe: 1, s: ["Lena hat heute Geburtstag.", "Sie bekommt ein rotes Fahrrad.", "Am Nachmittag kommen ihre Freunde."],
    q: [{ f: "Was bekommt Lena?", a: ["ein rotes Fahrrad", "einen kleinen Hund", "ein dickes Buch"], h: 1 },
        { f: "Wann kommen ihre Freunde?", a: ["am Nachmittag", "am Morgen", "am Abend"], h: 2 }] },
  { stufe: 1, s: ["Tom geht mit seinem Hund Bello in den Park.", "Bello rennt einem Ball hinterher.", "Danach sind beide sehr müde."],
    q: [{ f: "Wie heißt der Hund?", a: ["Bello", "Tom", "Max"], h: 0 },
        { f: "Wohin gehen Tom und Bello?", a: ["in den Park", "in die Schule", "zum Bäcker"], h: 0 }] },
  { stufe: 1, s: ["Im Garten wächst ein großer Apfelbaum.", "Im Herbst pflückt Oma die Äpfel.", "Dann backt sie einen Apfelkuchen."],
    q: [{ f: "Wer pflückt die Äpfel?", a: ["Oma", "Opa", "der Nachbar"], h: 1 },
        { f: "Was backt Oma?", a: ["einen Apfelkuchen", "ein Brot", "Kekse"], h: 2 }] },
  { stufe: 1, s: ["Mia hat eine kleine Katze.", "Die Katze heißt Mimi und ist ganz schwarz.", "Am liebsten schläft sie auf dem Sofa."],
    q: [{ f: "Welche Farbe hat Mimi?", a: ["schwarz", "weiß", "grau"], h: 1 },
        { f: "Wo schläft Mimi am liebsten?", a: ["auf dem Sofa", "im Bett", "im Garten"], h: 2 }] },
  { stufe: 1, s: ["Es regnet schon den ganzen Tag.", "Paul zieht seine Gummistiefel an.", "Er springt in jede Pfütze."],
    q: [{ f: "Was zieht Paul an?", a: ["seine Gummistiefel", "seine Badehose", "seine Hausschuhe"], h: 1 },
        { f: "Wie ist das Wetter?", a: ["Es regnet.", "Die Sonne scheint.", "Es schneit."], h: 0 }] },
  { stufe: 1, s: ["Jonas fährt mit dem Bus zur Schule.", "Der Bus kommt jeden Morgen um sieben Uhr.", "Heute ist er zu spät."],
    q: [{ f: "Womit fährt Jonas zur Schule?", a: ["mit dem Bus", "mit dem Fahrrad", "mit dem Auto"], h: 0 },
        { f: "Wann kommt der Bus sonst?", a: ["um sieben Uhr", "um acht Uhr", "am Mittag"], h: 1 }] },
  { stufe: 1, s: ["Ben fährt mit seinem Rollstuhl zur Bücherei.", "Dort leiht er sich ein Buch über Dinosaurier aus."],
    q: [{ f: "Worüber ist Bens Buch?", a: ["über Dinosaurier", "über Pferde", "über Autos"], h: 1 },
        { f: "Wohin fährt Ben?", a: ["zur Bücherei", "in den Zoo", "in die Schule"], h: 0 }] },
  // Stufe 2: vier Sätze – Angaben finden und verbinden
  { stufe: 2, s: ["Am Samstag besucht Emma ihre Tante am See.", "Die beiden mieten ein kleines Ruderboot.", "In der Mitte des Sees sehen sie zwei Schwäne.", "Emma macht ein Foto für ihren Bruder."],
    q: [{ f: "Mit wem ist Emma am See?", a: ["mit ihrer Tante", "mit ihrem Bruder", "mit ihrer Oma", "mit ihrer Freundin"], h: 0 },
        { f: "Für wen macht Emma ein Foto?", a: ["für ihren Bruder", "für ihre Tante", "für ihre Mutter", "für die Schwäne"], h: 3 },
        { f: "Was sehen sie in der Mitte des Sees?", a: ["zwei Schwäne", "zwei Enten", "einen Fisch", "ein Segelboot"], h: 2 }] },
  { stufe: 2, s: ["Ben möchte einen Kuchen backen.", "Er hat Mehl, Zucker und Butter, aber keine Eier.", "Deshalb geht er zur Nachbarin.", "Frau Huber gibt ihm vier Eier."],
    q: [{ f: "Was fehlt Ben zum Backen?", a: ["Eier", "Mehl", "Zucker", "Butter"], h: 1 },
        { f: "Wie viele Eier bekommt Ben?", a: ["vier", "zwei", "sechs", "eins"], h: 3 },
        { f: "Wer ist Frau Huber?", a: ["die Nachbarin", "die Lehrerin", "Bens Oma", "die Bäckerin"], h: 2 }] },
  { stufe: 2, s: ["In der Pause spielen die Kinder Fangen.", "Lukas ist am schnellsten.", "Doch dann stolpert er über einen Stein.", "Zum Glück hat er sich nicht verletzt."],
    q: [{ f: "Wer ist am schnellsten?", a: ["Lukas", "Ben", "die Lehrerin", "Lena"], h: 1 },
        { f: "Worüber stolpert Lukas?", a: ["über einen Stein", "über einen Ball", "über eine Tasche", "über seine Schuhe"], h: 2 },
        { f: "Hat sich Lukas verletzt?", a: ["Nein.", "Ja, am Knie.", "Ja, an der Hand.", "Das steht nicht im Text."], h: 3 }] },
  { stufe: 2, s: ["Familie Wagner fährt in den Urlaub.", "Sie packen das Auto voll mit Koffern.", "Die Fahrt dauert sechs Stunden.", "Endlich sehen sie das Meer."],
    q: [{ f: "Womit fährt Familie Wagner?", a: ["mit dem Auto", "mit dem Zug", "mit dem Flugzeug", "mit dem Schiff"], h: 1 },
        { f: "Wie lange dauert die Fahrt?", a: ["sechs Stunden", "zwei Stunden", "einen ganzen Tag", "eine Stunde"], h: 2 },
        { f: "Wohin fahren sie?", a: ["ans Meer", "in die Berge", "in die Stadt", "zu Oma"], h: 3 }] },
  { stufe: 2, s: ["Anna hilft ihrem Papa im Garten.", "Zuerst pflanzen sie Tomaten.", "Dann gießen sie alle Pflanzen.", "Am Ende sind Annas Hände voller Erde."],
    q: [{ f: "Was pflanzen Anna und Papa zuerst?", a: ["Tomaten", "Blumen", "Kartoffeln", "Bäume"], h: 1 },
        { f: "Was machen sie danach?", a: ["Sie gießen die Pflanzen.", "Sie essen Tomaten.", "Sie gehen schwimmen.", "Sie spielen Fußball."], h: 2 },
        { f: "Warum sind Annas Hände schmutzig?", a: ["Sie hat im Garten gearbeitet.", "Sie hat gemalt.", "Sie hat gekocht.", "Sie ist hingefallen."], h: 3 }] },
  { stufe: 2, s: ["Mia benutzt einen Sprachcomputer.", "In der Pause erzählt sie ihrer Freundin Hanna einen Witz.", "Beide müssen laut lachen.", "Dann läutet die Glocke, und die Pause ist vorbei."],
    q: [{ f: "Was erzählt Mia in der Pause?", a: ["einen Witz", "eine Geschichte", "ein Geheimnis", "ein Gedicht"], h: 1 },
        { f: "Womit spricht Mia?", a: ["mit ihrem Sprachcomputer", "mit einem Telefon", "mit einem Mikrofon", "mit einem Brief"], h: 0 },
        { f: "Warum ist die Pause vorbei?", a: ["Die Glocke läutet.", "Es beginnt zu regnen.", "Hanna geht nach Hause.", "Mia ist müde."], h: 3 }] },
  { stufe: 2, s: ["Lisa und ihre Freunde spielen ein Brettspiel.", "Lisa würfelt mit einem elektronischen Würfel.", "Sie drückt auf einen großen Knopf, und der Würfel zeigt eine Sechs.", "Am Ende gewinnt Lisa das Spiel."],
    q: [{ f: "Womit würfelt Lisa?", a: ["mit einem elektronischen Würfel", "mit zwei Würfeln", "mit einem Holzwürfel", "mit Spielkarten"], h: 1 },
        { f: "Welche Zahl würfelt Lisa?", a: ["eine Sechs", "eine Eins", "eine Drei", "eine Vier"], h: 2 },
        { f: "Wer gewinnt das Spiel?", a: ["Lisa", "ihre Freunde", "niemand", "ihr Bruder"], h: 3 }] },
  { stufe: 2, s: ["Noah und seine Freundin Ella fahren gemeinsam in den Zoo.", "Am Eingang bekommen sie einen Plan.", "Zuerst möchten sie die Elefanten besuchen.", "Danach essen sie ein Eis beim Pinguinbecken."],
    q: [{ f: "Was bekommen die beiden am Eingang?", a: ["einen Plan", "ein Eis", "einen Luftballon", "ein Foto"], h: 1 },
        { f: "Welche Tiere besuchen sie zuerst?", a: ["die Elefanten", "die Pinguine", "die Affen", "die Löwen"], h: 2 },
        { f: "Wo essen sie ein Eis?", a: ["beim Pinguinbecken", "am Eingang", "bei den Elefanten", "zu Hause"], h: 3 }] },
  // Stufe 3: Zusammenhänge erkennen und Schlussfolgerungen ziehen
  { stufe: 3, s: ["Emma möchte mit ihrer Freundin auf den Spielplatz gehen.", "Als sie aus dem Fenster schaut, sieht sie dunkle Wolken.", "Sie steckt einen Regenschirm in ihre Tasche."],
    q: [{ f: "Warum nimmt Emma einen Regenschirm mit?", a: ["Sie glaubt, dass es regnen könnte.", "Die Sonne scheint so stark.", "Sie möchte schwimmen gehen.", "Ihre Freundin hat Geburtstag."], h: 1 }] },
  { stufe: 3, s: ["Leonie wacht auf und schaut aus dem Fenster.", "Alles ist weiß, und die Dächer glitzern.", "Schnell zieht sie ihre dicke Jacke, Mütze und Handschuhe an.", "Ihr kleiner Bruder holt schon den Schlitten aus dem Keller.", "Gemeinsam laufen sie zum Hügel hinter dem Haus."],
    q: [{ f: "Welche Jahreszeit ist es?", a: ["Winter", "Sommer", "Frühling", "Herbst"], h: 1 },
        { f: "Was wollen die Kinder am Hügel machen?", a: ["Schlitten fahren", "schwimmen", "einen Drachen steigen lassen", "Blumen pflücken"], h: 3 },
        { f: "Warum zieht Leonie ihre dicke Jacke an?", a: ["Es hat geschneit und ist kalt.", "Sie geht gleich in die Schule.", "Es regnet sehr stark.", "Ihre Jacke ist neu."], h: 1 }] },
  { stufe: 3, s: ["Max hat für Montag ein Referat über Pinguine vorbereitet.", "Am Sonntagabend merkt er, dass sein Plakat fehlt.", "Er sucht im ganzen Haus.", "Schließlich findet seine Schwester es hinter dem Schrank.", "Max ist erleichtert und bedankt sich bei ihr."],
    q: [{ f: "Wer findet das Plakat?", a: ["seine Schwester", "seine Mutter", "Max selbst", "sein Vater"], h: 3 },
        { f: "Wie fühlt sich Max am Ende?", a: ["erleichtert", "wütend", "traurig", "gelangweilt"], h: 4 },
        { f: "Warum sucht Max am Sonntagabend im ganzen Haus?", a: ["Er braucht das Plakat am Montag.", "Er hat Langeweile.", "Seine Schwester hat es versteckt.", "Er sucht seine Schultasche."], h: 1 }] },
  { stufe: 3, s: ["Im Zoo darf die Klasse 3b bei der Fütterung zuschauen.", "Der Tierpfleger wirft den Seelöwen Fische zu.", "Ein Seelöwe fängt jeden Fisch geschickt mit dem Maul.", "Die Kinder klatschen begeistert.", "Der Tierpfleger erzählt, dass Seelöwen jeden Tag viel Fisch fressen."],
    q: [{ f: "Was können Seelöwen besonders gut?", a: ["Fische fangen", "klettern", "singen", "graben"], h: 2 },
        { f: "Warum klatschen die Kinder?", a: ["Der Seelöwe fängt die Fische so geschickt.", "Die Pause beginnt.", "Es fängt an zu regnen.", "Der Zoo schließt."], h: 2 }] },
  { stufe: 3, s: ["Sofia übt seit Wochen auf ihrer Geige für ihr erstes Konzert.", "Am Abend des Konzerts ist sie sehr aufgeregt.", "Ihre Hände zittern ein wenig, als sie auf die Bühne geht.", "Doch sobald sie zu spielen beginnt, wird sie ruhig.", "Am Ende klatscht das ganze Publikum."],
    q: [{ f: "Warum zittern Sofias Hände?", a: ["Sie ist aufgeregt.", "Ihr ist kalt.", "Die Geige ist schwer.", "Sie ist müde."], h: 1 },
        { f: "Was passiert, als Sofia zu spielen beginnt?", a: ["Sie wird ruhig.", "Sie hört auf.", "Sie weint.", "Sie vergisst die Noten."], h: 3 },
        { f: "Wie hat Sofia gespielt?", a: ["gut – das Publikum klatscht", "schlecht – alle gehen nach Hause", "gar nicht", "nur ganz kurz"], h: 4 }] },
  { stufe: 3, s: ["Opa Karl erzählt gern Geschichten von früher.", "Als er ein Kind war, hatte seine Familie noch keinen Fernseher.", "Abends saß die ganze Familie am Ofen und spielte Karten.", "Im Sommer badete er im Fluss, weil es im Dorf kein Schwimmbad gab."],
    q: [{ f: "Was hatte Karls Familie früher noch nicht?", a: ["einen Fernseher", "einen Ofen", "Spielkarten", "ein Haus"], h: 1 },
        { f: "Warum badete Karl im Fluss?", a: ["Im Dorf gab es kein Schwimmbad.", "Das Wasser war wärmer.", "Seine Freunde waren dort.", "Er durfte nicht ins Schwimmbad."], h: 3 },
        { f: "Was machte die Familie abends statt fernzusehen?", a: ["Sie spielte Karten.", "Sie ging ins Kino.", "Sie badete im Fluss.", "Sie schlief sofort."], h: 2 }] },
  { stufe: 3, s: ["Jakob möchte seiner Oma eine Nachricht schreiben.", "Er wählt die Buchstaben mit seinen Augen aus.", "Das dauert eine Weile, aber Jakob gibt nicht auf.", "Am Abend schickt Oma ihm ein lustiges Foto zurück.", "Darauf trägt sie einen riesigen Sonnenhut."],
    q: [{ f: "Wie schreibt Jakob die Buchstaben?", a: ["mit seinen Augen", "mit einem Stift", "mit Kreide", "mit der Stimme"], h: 1 },
        { f: "Woran erkennt man, dass Jakob geduldig ist?", a: ["Er gibt nicht auf, obwohl es dauert.", "Er schickt ein Foto.", "Er schreibt am Abend.", "Er hat eine Oma."], h: 2 },
        { f: "Warum ist das Foto lustig?", a: ["Oma trägt einen riesigen Sonnenhut.", "Oma macht die Augen zu.", "Das Foto ist unscharf.", "Es zeigt Jakob."], h: 4 }] },
  // Stufe 3: Alltagstexte (titel = Überschrift, s = Zeilen)
  { stufe: 3, titel: "Einladung", s: ["Liebe Klasse 3b!", "Ich lade euch zu meinem Geburtstag ein.", "Wann: Samstag, 14. März, um 15 Uhr", "Wo: Gartenstraße 7", "Bitte bringt Badesachen mit!", "Eure Lea"],
    q: [{ f: "Wann beginnt die Feier?", a: ["um 15 Uhr", "um 14 Uhr", "um 17 Uhr", "um 7 Uhr"], h: 2 },
        { f: "Was sollen die Kinder mitbringen?", a: ["Badesachen", "Schlafsäcke", "einen Kuchen", "ihre Fahrräder"], h: 4 },
        { f: "Wer hat Geburtstag?", a: ["Lea", "die Lehrerin", "die ganze Klasse", "Lisa"], h: 5 }] },
  { stufe: 3, titel: "Speisekarte – Gasthaus Sonne", s: ["Nudeln mit Tomatensoße – 7 Euro", "Wiener Schnitzel mit Pommes – 12 Euro", "Gemüsesuppe – 5 Euro", "Grillhendl mit Reis – 11 Euro", "Apfelstrudel – 4 Euro"],
    q: [{ f: "Was ist am billigsten?", a: ["Apfelstrudel", "Gemüsesuppe", "Nudeln mit Tomatensoße", "Grillhendl mit Reis"], h: 4 },
        { f: "Was kostet das Wiener Schnitzel?", a: ["12 Euro", "7 Euro", "11 Euro", "5 Euro"], h: 1 },
        { f: "Lukas isst kein Fleisch. Welches Hauptgericht passt für ihn?", a: ["Nudeln mit Tomatensoße", "Wiener Schnitzel mit Pommes", "Grillhendl mit Reis"], h: 0 }] },
  { stufe: 3, titel: "Bücherei – Öffnungszeiten", s: ["Montag: 9 bis 12 Uhr", "Dienstag: geschlossen", "Mittwoch: 14 bis 18 Uhr", "Donnerstag: 9 bis 12 Uhr", "Freitag: 14 bis 18 Uhr", "Samstag und Sonntag: geschlossen"],
    q: [{ f: "An welchem dieser Tage ist die Bücherei geschlossen?", a: ["Dienstag", "Montag", "Mittwoch", "Freitag"], h: 1 },
        { f: "Wann kann man am Mittwoch Bücher ausleihen?", a: ["von 14 bis 18 Uhr", "von 9 bis 12 Uhr", "den ganzen Tag", "gar nicht"], h: 2 }] },
  { stufe: 3, titel: "Nachricht von Mama", s: ["Hallo Lisa!", "Ich komme heute erst um 6 nach Hause.", "Bitte bring nach der Schule Brot und Milch vom Supermarkt mit.", "Der Schlüssel liegt unter der Blumenvase.", "Bussi, Mama"],
    q: [{ f: "Was soll Lisa mitbringen?", a: ["Brot und Milch", "Käse und Brot", "Milch und Äpfel", "nur Brot"], h: 2 },
        { f: "Wo liegt der Schlüssel?", a: ["unter der Blumenvase", "unter der Fußmatte", "im Briefkasten", "bei der Nachbarin"], h: 3 },
        { f: "Warum soll Lisa einkaufen?", a: ["Mama kommt erst spät nach Hause.", "Lisa hat Geburtstag.", "Der Supermarkt schließt bald.", "Lisa hat Hunger."], h: 1 }] },
  { stufe: 3, titel: "Rezept: Bananen-Milchshake", s: ["Du brauchst: 1 Banane, 1 Glas Milch, 1 Löffel Honig", "1. Schäle die Banane.", "2. Gib die Banane und die Milch in den Mixer.", "3. Gib den Honig dazu.", "4. Mixe alles kurz und gieß den Shake in ein Glas."],
    q: [{ f: "Was machst du zuerst?", a: ["die Banane schälen", "den Honig dazugeben", "alles mixen", "den Shake ins Glas gießen"], h: 1 },
        { f: "Wie viel Honig brauchst du?", a: ["einen Löffel", "ein Glas", "drei Löffel", "keinen"], h: 0 }] },
  { stufe: 3, titel: "Kinderkonzert im Park", s: ["Am Sonntag, 21. Juni, spielt die Musikschule im Stadtpark.", "Beginn: 16 Uhr", "Der Eintritt ist frei.", "Bei Regen findet das Konzert im Rathaus statt."],
    q: [{ f: "Wo findet das Konzert bei Regen statt?", a: ["im Rathaus", "im Stadtpark", "in der Schule", "im Kino"], h: 3 },
        { f: "Was kostet der Eintritt?", a: ["nichts", "5 Euro", "2 Euro", "10 Euro"], h: 2 },
        { f: "Wo spielt die Musikschule, wenn die Sonne scheint?", a: ["im Stadtpark", "im Rathaus", "in der Musikschule", "im Zoo"], h: 0 }] },
  { stufe: 3, titel: "Bus 12 – Haltestelle Schule", s: ["7:15 Uhr", "7:45 Uhr", "8:15 Uhr", "12:30 Uhr", "13:30 Uhr"],
    q: [{ f: "Jakob ist um 7:30 Uhr an der Haltestelle. Wann fährt sein Bus?", a: ["um 7:45 Uhr", "um 7:15 Uhr", "um 8:15 Uhr", "um 12:30 Uhr"], h: 1 },
        { f: "Wie viele Busse fahren vor 9 Uhr?", a: ["drei", "zwei", "vier", "fünf"], h: 2 }] },
  { stufe: 3, titel: "Steckbrief: Igel", s: ["Größe: etwa 25 Zentimeter", "Nahrung: Käfer, Würmer und Schnecken", "Lebensraum: Gärten, Hecken und Wälder", "Besonderheit: Er hat viele tausend Stacheln.", "Im Winter hält der Igel Winterschlaf."],
    q: [{ f: "Wovon ernährt sich der Igel?", a: ["von Käfern, Würmern und Schnecken", "von Äpfeln und Birnen", "von Gras und Blättern", "von Fischen"], h: 1 },
        { f: "Was macht der Igel im Winter?", a: ["Er hält Winterschlaf.", "Er baut ein Nest im Baum.", "Er fliegt in den Süden.", "Er sammelt Nüsse."], h: 4 }] },
];

// ---------------------------------------------------------------------
//  Lückensatz – l = Antworten (die erste ist richtig; alle anderen passen sicher NICHT)
//  Stufe 1: Welches Wort ergibt Sinn? (kurze Sätze, mit Bild)  Stufe 2: Welche Form ist richtig?
//  Stufe 3: Bindewörter, Fälle und Zeiten
// ---------------------------------------------------------------------
const PROFI_LUECKEN = [
  { stufe: 1, t: "Der Hund frisst sein Futter.", e: "🐕", l: ["Futter", "Fahrrad", "Fenster", "Lied"] },
  { stufe: 1, t: "Die Katze trinkt Milch.", e: "🐈", l: ["Milch", "Steine", "Schuhe", "Bücher"] },
  { stufe: 1, t: "Im Winter fällt Schnee.", e: "❄️", l: ["Schnee", "Sand", "Gras", "Obst"] },
  { stufe: 1, t: "Ich putze meine Zähne.", e: "🪥", l: ["Zähne", "Wolken", "Gabeln", "Steine"] },
  { stufe: 1, t: "Der Vogel baut ein Nest.", e: "🐦", l: ["Nest", "Auto", "Sofa", "Klavier"] },
  { stufe: 1, t: "Das Baby schläft im Bett.", e: "👶", l: ["schläft", "kocht", "fliegt", "rechnet"] },
  { stufe: 1, t: "Der Bäcker backt Semmeln.", e: "🥖", l: ["Semmeln", "Schuhe", "Steine", "Socken"] },
  { stufe: 1, t: "Die Biene macht Honig.", e: "🐝", l: ["Honig", "Käse", "Brot", "Wurst"] },
  { stufe: 1, t: "Der Fisch schwimmt im Wasser.", e: "🐟", l: ["schwimmt", "läuft", "fliegt", "klettert"] },
  { stufe: 1, t: "Ich trinke ein Glas Wasser.", e: "🥛", l: ["Wasser", "Brot", "Holz", "Sand"] },
  { stufe: 1, t: "Im Herbst fallen die Blätter.", e: "🍂", l: ["Blätter", "Autos", "Häuser", "Teller"] },
  { stufe: 1, t: "Die Katze klettert auf den Baum.", e: "🐈", l: ["klettert", "schwimmt", "liest", "bellt"] },
  { stufe: 1, t: "Ein Schmetterling hat bunte Flügel.", e: "🦋", l: ["Flügel", "Räder", "Zähne", "Hufe"] },
  { stufe: 1, t: "In der Bücherei leiht man Bücher aus.", e: "📚", l: ["Bücher", "Kühe", "Autos", "Wolken"] },
  { stufe: 1, t: "Die Feuerwehr löscht das Feuer im Haus.", e: "🚒", l: ["löscht", "malt", "isst", "kämmt"] },
  { stufe: 1, t: "Der Pilot landet das Flugzeug sicher auf der Landebahn.", e: "✈️", l: ["landet", "kocht", "bügelt", "strickt"] },
  { stufe: 1, t: "Der Gärtner gießt die Blumen mit der Gießkanne.", e: "🌷", l: ["gießt", "schneidet", "pflückt", "kämmt"] },
  { stufe: 1, t: "Mein Opa liest die Zeitung mit seiner Brille.", e: "👓", l: ["Brille", "Gabel", "Zahnbürste", "Mütze"] },
  { stufe: 2, t: "Meine Schwester fährt jeden Tag mit dem Fahrrad zur Schule.", l: ["fährt", "fahren", "fährst", "fahre"] },
  { stufe: 2, t: "Wir spielen nach der Schule zusammen im Park.", l: ["spielen", "spielt", "spielst", "spiele"] },
  { stufe: 2, t: "Gestern sind wir mit dem Zug nach Wien gefahren.", l: ["gefahren", "fahren", "fährt", "fuhr"] },
  { stufe: 2, t: "Ich helfe meiner Mutter beim Kochen.", l: ["meiner", "meine", "meinen", "mein"] },
  { stufe: 2, t: "Kannst du mir bitte den Zucker geben?", l: ["den", "der", "dem", "die"] },
  { stufe: 2, t: "Die Kinder freuen sich auf die Ferien.", l: ["freuen", "freut", "freust", "freue"] },
  { stufe: 2, t: "Mein Bruder hat sich das Bein gebrochen.", l: ["gebrochen", "brechen", "gebrecht", "bricht"] },
  { stufe: 2, t: "Im Sommer schwimmen wir oft im See.", l: ["schwimmen", "schwimmt", "schwimmst", "schwamm"] },
  { stufe: 2, t: "Der Lehrer erklärt den Kindern die Aufgabe.", l: ["den", "die", "der", "dem"] },
  { stufe: 2, t: "Ich habe meinen Schlüssel verloren.", l: ["meinen", "meiner", "mein", "meine"] },
  { stufe: 2, t: "Lisa und Tom bauen ein Baumhaus.", l: ["bauen", "baut", "baust", "baue"] },
  { stufe: 2, t: "Hast du deine Hausübung schon gemacht?", l: ["gemacht", "machen", "gemachen", "macht"] },
  { stufe: 2, t: "Wir gehen heute mit unserem Hund spazieren.", l: ["unserem", "unseren", "unser", "unsere"] },
  { stufe: 2, t: "Das Mädchen gibt ihrer Freundin ein Geschenk.", l: ["ihrer", "ihre", "ihren", "ihr"] },
  { stufe: 2, t: "Morgen fahren wir in den Urlaub.", l: ["fahren", "fahrt", "fährt", "fahre"] },
  { stufe: 2, t: "Die Vögel bauen im Frühling ihre Nester.", l: ["bauen", "baut", "baue", "gebaut"] },
  { stufe: 3, t: "Ich ziehe eine Jacke an, weil es draußen kalt ist.", l: ["weil", "denn", "damit", "aber"] },
  { stufe: 3, t: "Wir bleiben im Haus, denn es regnet sehr stark.", l: ["denn", "weil", "obwohl", "damit"] },
  { stufe: 3, t: "Obwohl Paul müde war, spielte er noch eine Runde Fußball.", l: ["Obwohl", "Damit", "Denn", "Und"] },
  { stufe: 3, t: "Nachdem wir gegessen hatten, räumten wir den Tisch ab.", l: ["Nachdem", "Denn", "Aber", "Oder"] },
  { stufe: 3, t: "Leon fragt seine Mutter, ob er ins Kino gehen darf.", l: ["ob", "dass", "denn", "als"] },
  { stufe: 3, t: "Als ich klein war, hatte ich Angst vor Hunden.", l: ["Als", "Denn", "Ob", "Damit"] },
  { stufe: 3, t: "Die Sonne scheint, deshalb gehen wir ins Schwimmbad.", l: ["deshalb", "weil", "obwohl", "dass"] },
  { stufe: 3, t: "Gestern haben wir einen spannenden Film gesehen.", l: ["gesehen", "sehen", "sahen", "gesieht"] },
  { stufe: 3, t: "Letzten Sommer flogen wir mit dem Flugzeug nach Spanien.", l: ["flogen", "flog", "geflogen", "fliegt"] },
  { stufe: 3, t: "Der Junge, der neben mir sitzt, heißt Max.", l: ["der", "die", "das", "den"] },
  { stufe: 3, t: "Ich wünsche mir zum Geburtstag ein neues Fahrrad.", l: ["neues", "neuer", "neuen", "neue"] },
  { stufe: 3, t: "Wenn es morgen schneit, bauen wir einen Schneemann.", l: ["Wenn", "Als", "Ob", "Denn"] },
  { stufe: 3, t: "Mit dem schweren Rucksack konnte sie kaum gehen.", l: ["schweren", "schwerer", "schwere", "schweres"] },
];
// gezielte Hilfe nach dem zweiten Fehler – passend zur Art der Aufgabe
const PROFI_LUECKE_HILFE = ["", "Lies den ganzen Satz. Welches Wort ergibt einen Sinn?",
  "Achte darauf, wer etwas tut, und auf die Endung des Wortes.", "Achte darauf, wie die Satzteile zusammenpassen."];

// ---------------------------------------------------------------------
//  Satz bauen – t = Satz, alt = weitere richtige Satzstellungen, x = Wort, das nicht dazugehört (Stufe 3)
//  Stufe 1: kurze Sätze, Emil liest vor – genau diese Reihenfolge. Ab Stufe 2 zählt jede richtige Satzstellung.
// ---------------------------------------------------------------------
const PROFI_SATZBAU = [
  { stufe: 1, t: "Der Hund bellt." }, { stufe: 1, t: "Die Katze schläft." }, { stufe: 1, t: "Der Ball rollt." },
  { stufe: 1, t: "Mia liest ein Buch." }, { stufe: 1, t: "Wir spielen Fußball." }, { stufe: 1, t: "Opa kocht Suppe." },
  { stufe: 1, t: "Ich male ein Bild." }, { stufe: 1, t: "Die Sonne scheint." },
  { stufe: 2, t: "Mia liest ein spannendes Buch.", alt: ["Ein spannendes Buch liest Mia."] },
  { stufe: 2, t: "Meine Oma strickt mir einen warmen Schal.",
    alt: ["Mir strickt meine Oma einen warmen Schal.", "Einen warmen Schal strickt mir meine Oma.", "Einen warmen Schal strickt meine Oma mir."] },
  { stufe: 2, t: "Am Samstag gehen wir ins Schwimmbad.", alt: ["Wir gehen am Samstag ins Schwimmbad.", "Ins Schwimmbad gehen wir am Samstag."] },
  { stufe: 2, t: "Tim schenkt seiner Schwester ein Buch.", alt: ["Seiner Schwester schenkt Tim ein Buch.", "Ein Buch schenkt Tim seiner Schwester."] },
  { stufe: 2, t: "Nach der Schule spielen die Kinder Fußball.", alt: ["Die Kinder spielen nach der Schule Fußball.", "Fußball spielen die Kinder nach der Schule."] },
  { stufe: 2, t: "Der Bäcker backt am Morgen frische Semmeln.", alt: ["Am Morgen backt der Bäcker frische Semmeln.", "Frische Semmeln backt der Bäcker am Morgen."] },
  { stufe: 2, t: "Im Zoo sehen wir einen großen Elefanten.", alt: ["Wir sehen im Zoo einen großen Elefanten.", "Einen großen Elefanten sehen wir im Zoo."] },
  { stufe: 2, t: "Heute Abend kochen wir gemeinsam Suppe.",
    alt: ["Wir kochen heute Abend gemeinsam Suppe.", "Gemeinsam kochen wir heute Abend Suppe.", "Suppe kochen wir heute Abend gemeinsam."] },
  { stufe: 3, t: "Am Wochenende fahren wir mit dem Zug zu meiner Oma.", x: "Fahrrad",
    alt: ["Wir fahren am Wochenende mit dem Zug zu meiner Oma.", "Mit dem Zug fahren wir am Wochenende zu meiner Oma.",
          "Zu meiner Oma fahren wir am Wochenende mit dem Zug."] },
  { stufe: 3, t: "In den Ferien haben wir am Meer eine Sandburg gebaut.", x: "Schnee",
    alt: ["Wir haben in den Ferien am Meer eine Sandburg gebaut.", "Am Meer haben wir in den Ferien eine Sandburg gebaut.",
          "Eine Sandburg haben wir in den Ferien am Meer gebaut."] },
  { stufe: 3, t: "Jeden Morgen putzt Lena vor dem Frühstück ihre Zähne.", x: "Abend",
    alt: ["Lena putzt jeden Morgen vor dem Frühstück ihre Zähne.", "Vor dem Frühstück putzt Lena jeden Morgen ihre Zähne.",
          "Ihre Zähne putzt Lena jeden Morgen vor dem Frühstück."] },
  { stufe: 3, t: "Gestern hat unser Hund einen Knochen im Garten vergraben.", x: "morgen",
    alt: ["Unser Hund hat gestern einen Knochen im Garten vergraben.", "Im Garten hat unser Hund gestern einen Knochen vergraben.",
          "Einen Knochen hat unser Hund gestern im Garten vergraben."] },
  { stufe: 3, t: "Im Herbst sammeln die Eichhörnchen Nüsse für den Winter.", x: "Sommer",
    alt: ["Die Eichhörnchen sammeln im Herbst Nüsse für den Winter.", "Nüsse sammeln die Eichhörnchen im Herbst für den Winter.",
          "Für den Winter sammeln die Eichhörnchen im Herbst Nüsse."] },
  { stufe: 3, t: "Nach dem Abendessen liest Papa uns eine Geschichte vor.", x: "Frühstück",
    alt: ["Papa liest uns nach dem Abendessen eine Geschichte vor.", "Eine Geschichte liest Papa uns nach dem Abendessen vor."] },
];

// ---------------------------------------------------------------------
//  Diktat – Stufe 1: leichte Wörter, Stufe 2: schwierige Rechtschreibwörter, Stufe 3: Sätze und Fragen
//  (Groß/klein und Satzzeichen zählen; die höchste Länge lässt sich in den Einstellungen begrenzen)
// ---------------------------------------------------------------------
const PROFI_DIKTAT = {
  1: ["Ball", "Haus", "Maus", "Nase", "Hase", "Blume", "malen", "lesen", "Hund", "Sofa", "rot", "Kuh", "Mond", "Oma", "Tomate", "rufen"],
  2: ["Fahrrad", "Schmetterling", "Geburtstag", "Kühlschrank", "Frühstück", "Eichhörnchen", "gefährlich", "schwimmen", "Straße",
      "Zahnbürste", "springen", "Fenster", "Brücke", "Spielplatz", "verstecken", "Regenschirm", "fröhlich", "schreiben"],
  3: ["Wer ist da?", "Ich bin müde.", "Wo ist Mia?", "Der Hund bellt laut.", "Wir spielen Fußball.", "Ich esse gern Äpfel.", "Mama kocht Suppe.", "Lisa malt ein Bild.",
      "Wo ist mein Ball?", "Kommst du mit?", "Der Zug fährt schnell.", "Am Montag fahren wir mit dem Bus zur Schule.",
      "Hast du schon deine Hausübung gemacht?", "Im Sommer gehen wir oft ins Schwimmbad.", "Warum ist der Himmel blau?",
      "Mein Bruder spielt am Nachmittag Fußball.", "Im Herbst fallen bunte Blätter von den Bäumen."],
};

// ---------------------------------------------------------------------
//  Groß oder klein – Stufe 1: kurze Sätze, Stufe 2: lange Sätze mit mehreren Namenwörtern,
//  Stufe 3: zwei Sätze – Satzanfänge und Namenwörter aus Tun- und Wiewörtern, gegenübergestellt (lesen – das Lesen)
// ---------------------------------------------------------------------
const PROFI_GROSS = [
  { stufe: 1, t: "Der kleine Hund bellt den Briefträger an." },
  { stufe: 1, t: "Im Garten blühen viele bunte Blumen." },
  { stufe: 1, t: "Die alte Katze schläft auf dem warmen Sofa." },
  { stufe: 1, t: "Ein großer Vogel sitzt auf dem Dach." },
  { stufe: 1, t: "Der Bäcker verkauft frische Semmeln." },
  { stufe: 1, t: "Wir fahren mit dem Zug in die Stadt." },
  { stufe: 2, t: "Meine Schwester trinkt jeden Morgen eine Tasse heißen Kakao." },
  { stufe: 2, t: "Am Wochenende besuchen wir den Zoo und sehen die Giraffen." },
  { stufe: 2, t: "In den Ferien fahren meine Eltern mit uns ans Meer." },
  { stufe: 2, t: "Der freundliche Busfahrer wartet an der Haltestelle auf die Kinder." },
  { stufe: 2, t: "Mein Opa repariert das kaputte Fahrrad in der Garage." },
  { stufe: 2, t: "Die mutige Feuerwehrfrau rettet die Katze vom Baum." },
  { stufe: 3, t: "Ich lese gerne. Das Lesen macht mir Spaß." },
  { stufe: 3, t: "Wir schwimmen im See. Beim Schwimmen werde ich müde." },
  { stufe: 3, t: "Ich esse gerne Nudeln. Das Essen schmeckt gut." },
  { stufe: 3, t: "Die Kinder spielen. Beim Spielen vergeht die Zeit." },
  { stufe: 3, t: "Der Ball ist rot. Das Rot gefällt mir." },
  { stufe: 3, t: "Ich kann gut schreiben. Beim Schreiben brauche ich Ruhe." },
  { stufe: 3, t: "Unser Hund heißt Bruno. Er spielt gern mit seinem roten Ball." },
  { stufe: 3, t: "Zum Frühstück gibt es Brot mit Honig. Danach putze ich meine Zähne." },
];

// ---------------------------------------------------------------------
//  Schwierigere Wörter (Richtig geschrieben?, Buchstaben-Detektiv ab Stufe 2) – ohne Bild
// ---------------------------------------------------------------------
const PROFI_WOERTER = ["Vogel", "Vulkan", "Qualle", "Quark", "Fuß", "Gruß", "Schloss", "Fluss", "Nuss", "Räuber", "Läufer", "Fahrrad", "Schmetterling", "Geburtstag", "Kühlschrank", "Spielplatz", "Feuerwehr", "Hausübung",
  "Zahnbürste", "Weihnachten", "Schwimmbad", "Rucksack", "Taschenlampe", "Fußball", "Straße", "Fenster", "Brücke",
  "Eichhörnchen", "Schneemann", "Frühstück", "Gewitter", "Regenschirm", "Pflaster", "Glück", "Zucker", "Nachbar",
  "Wasser", "Geschichte", "Bäckerei", "Höhle", "Quelle", "Kaninchen", "Pfütze", "Tasche", "Mütze", "Jacke",
  "Schlüssel", "Heizung", "Spiegel", "Fliege", "Blitz", "Katze", "Schatz", "Brille", "Glocke", "Puppe",
  "Sonne", "Hammer", "Teller", "Mutter", "Zahn", "Uhr", "Huhn", "Stuhl", "Spinne", "Spiel", "Stein", "Stern",
  "Vater", "Tiger", "Igel", "Rose", "Nase", "Berg", "Wald", "Kind", "Korb", "Gras", "Käse", "Bär", "Häuser", "Bäume"];

// ---------------------------------------------------------------------
//  der, die, das – Stufe 3: Wörter mit erkennbaren Regeln (-ung, -heit, -keit, -schaft, -chen, -lein,
//  zusammengesetzte Wörter: das letzte Wort bestimmt den Artikel). Keine Wörter mit zwei erlaubten Artikeln
//  (Butter, Joghurt, Ketchup …).
// ---------------------------------------------------------------------
const PROFI_ARTIKEL = [
  { w: "Heizung", g: "die" }, { w: "Zeitung", g: "die" }, { w: "Wohnung", g: "die" }, { w: "Rechnung", g: "die" },
  { w: "Freiheit", g: "die" }, { w: "Gesundheit", g: "die" }, { w: "Krankheit", g: "die" },
  { w: "Freundlichkeit", g: "die" }, { w: "Schwierigkeit", g: "die" }, { w: "Freundschaft", g: "die" }, { w: "Mannschaft", g: "die" },
  { w: "Mädchen", g: "das" }, { w: "Häuschen", g: "das" }, { w: "Kätzchen", g: "das" }, { w: "Brötchen", g: "das" },
  { w: "Büchlein", g: "das" }, { w: "Entlein", g: "das" },
  { w: "Haustür", g: "die", teil: "die Tür" }, { w: "Baumhaus", g: "das", teil: "das Haus" }, { w: "Apfelbaum", g: "der", teil: "der Baum" },
  { w: "Schultasche", g: "die", teil: "die Tasche" }, { w: "Kinderzimmer", g: "das", teil: "das Zimmer" },
  { w: "Fahrradhelm", g: "der", teil: "der Helm" }, { w: "Sonnenhut", g: "der", teil: "der Hut" }, { w: "Zahnbürste", g: "die", teil: "die Bürste" },
];
const PROFI_ARTIKEL_NICHT = ["Joghurt", "Butter", "Ketchup", "Cola", "Radiergummi", "Spaghetti", "Nudeln"];   // mehrere Artikel üblich / Mehrzahl

// ---------------------------------------------------------------------
//  Mehrzahl – die Stufen richten sich nach der Bildung: Stufe 1 regelmäßig (-n, -en, -e, -s),
//  Stufe 2 Umlaut und -er, Stufe 3 besondere Formen (gleich bleibend, -en statt -um …) und umgekehrt (die Mäuse – eine …)
// ---------------------------------------------------------------------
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
  Zug: "Züge", Zahn: "Zähne", Zelt: "Zelte", Ziege: "Ziegen", Zitrone: "Zitronen", Wald: "Wälder", Berg: "Berge", Korb: "Körbe", Kind: "Kinder",
};
const PROFI_MEHRZAHL_SCHWER = [
  { w: "Kind", g: "das", m: "Kinder" }, { w: "Mutter", g: "die", m: "Mütter" }, { w: "Vater", g: "der", m: "Väter" },
  { w: "Bruder", g: "der", m: "Brüder" }, { w: "Tochter", g: "die", m: "Töchter" }, { w: "Museum", g: "das", m: "Museen" },
  { w: "Baby", g: "das", m: "Babys" }, { w: "Messer", g: "das", m: "Messer" }, { w: "Fenster", g: "das", m: "Fenster" },
  { w: "Stadt", g: "die", m: "Städte" }, { w: "Blatt", g: "das", m: "Blätter" }, { w: "Dorf", g: "das", m: "Dörfer" },
  { w: "Nacht", g: "die", m: "Nächte" }, { w: "Wurst", g: "die", m: "Würste" }, { w: "Mann", g: "der", m: "Männer" },
  { w: "Lehrerin", g: "die", m: "Lehrerinnen" }, { w: "Garten", g: "der", m: "Gärten" }, { w: "Schloss", g: "das", m: "Schlösser" },
  { w: "Kissen", g: "das", m: "Kissen" }, { w: "Zimmer", g: "das", m: "Zimmer" }
];

// ---------------------------------------------------------------------
//  Wortarten
// ---------------------------------------------------------------------
const PROFI_VERBEN = ["laufen", "springen", "lesen", "schreiben", "malen", "singen", "tanzen", "schwimmen", "schlafen",
  "essen", "trinken", "spielen", "lachen", "weinen", "rennen", "kochen", "backen", "bauen", "fahren", "fliegen", "klettern",
  "rechnen", "turnen", "hüpfen", "werfen", "fangen", "waschen", "putzen", "rufen", "hören", "sehen", "riechen", "helfen",
  "sitzen", "stehen", "liegen", "kaufen", "lernen", "träumen", "sein", "werden", "bleiben", "heißen", "wachsen"];
const PROFI_ADJEKTIVE = ["groß", "klein", "rot", "blau", "grün", "gelb", "schnell", "langsam", "laut", "leise", "warm", "kalt",
  "heiß", "nass", "trocken", "dick", "dünn", "lang", "kurz", "hell", "dunkel", "weich", "hart", "süß", "sauer", "alt", "neu",
  "jung", "müde", "lustig", "traurig", "fröhlich", "schön", "leicht", "schwer", "rund", "spitz", "sauber", "frisch", "stark",
  "mutig", "freundlich", "ängstlich", "wütend"];
// Namenwörter für Gefühle, Gedanken und Begriffe (zusätzlich zu den Wörtern mit Bild)
const PROFI_NOMEN_BEGRIFFE = ["Freude", "Angst", "Liebe", "Mut", "Glück", "Idee", "Hunger", "Durst", "Wut", "Traum", "Spaß", "Zeit"];
const PROFI_WORTARTEN = [
  { id: "nomen", name: "Namenwort", info: "Nomen – Menschen, Tiere, Dinge, Gefühle und Gedanken", ico: "🏷️" },
  { id: "verb", name: "Tunwort", info: "Verb – was jemand tut, was geschieht oder ist", ico: "🏃" },
  { id: "adj", name: "Wiewort", info: "Adjektiv – wie jemand oder etwas ist", ico: "🎨" },
];
// Stufe 3: ein Wort im Satz bestimmen – auch Namenwörter aus Tun- und Wiewörtern (das Laufen, das Grün), Gefühle, sein/werden
const PROFI_WORTART_SAETZE = [
  { t: "Das Laufen macht mir großen Spaß.", w: "Laufen", a: "nomen" },
  { t: "Der schnelle Hase hüpft über die Wiese.", w: "schnelle", a: "adj" },
  { t: "Wir singen im Chor ein fröhliches Lied.", w: "singen", a: "verb" },
  { t: "Meine Freundin malt ein buntes Bild.", w: "buntes", a: "adj" },
  { t: "Im Winter frieren die Seen zu.", w: "Winter", a: "nomen" },
  { t: "Das Baby lacht laut.", w: "lacht", a: "verb" },
  { t: "Beim Lesen vergesse ich die Zeit.", w: "Lesen", a: "nomen" },
  { t: "Der Tee ist noch sehr heiß.", w: "heiß", a: "adj" },
  { t: "Die Kinder rennen zum Spielplatz.", w: "rennen", a: "verb" },
  { t: "Das Grün der Wiese leuchtet.", w: "Grün", a: "nomen" },
  { t: "Unser Lehrer erklärt die Aufgabe.", w: "erklärt", a: "verb" },
  { t: "Die Suppe schmeckt salzig.", w: "salzig", a: "adj" },
  { t: "Der kleine Igel schläft im Laub.", w: "kleine", a: "adj" },
  { t: "Ihr Lachen steckt alle an.", w: "Lachen", a: "nomen" },
  { t: "Die Straße ist nass vom Regen.", w: "nass", a: "adj" },
  { t: "Die Freude über das Geschenk war riesig.", w: "Freude", a: "nomen" },
  { t: "Ich habe Angst vor dem Gewitter.", w: "Angst", a: "nomen" },
  { t: "Wir sind heute sehr müde.", w: "sind", a: "verb" },
  { t: "Es wird bald dunkel.", w: "wird", a: "verb" },
  { t: "Mein Bruder ist sehr mutig.", w: "mutig", a: "adj" },
  { t: "Ihre Liebe zu Tieren ist groß.", w: "Liebe", a: "nomen" },
];

// ---------------------------------------------------------------------
//  Buchstaben-Detektiv (Rechtschreibung): re = wo im Wort (klein geschrieben), f = falsche Möglichkeiten,
//  tipp = Strategie, die Emil nach einem Fehler erklärt. "$1" in f/g = der gefundene Buchstabe (Doppelmitlaut, Dehnungs-h).
// ---------------------------------------------------------------------
const PROFI_LAUTE = [
  { id: "sch", re: "sch", f: ["sh", "ch", "s"], stufe: 1, tipp: "Den Laut sch schreibt man mit drei Buchstaben: s, c und h." },
  { id: "ie", re: "ie", f: ["i", "ei", "ih"], stufe: 1, tipp: "Ein langes i schreibt man meistens ie." },
  { id: "ei", re: "ei", f: ["ai", "ie", "eu"], stufe: 1, tipp: "Den Laut ei schreibt man fast immer ei." },
  { id: "doppel", re: "(nn|mm|ll|pp|tt|ff|rr)", stufe: 1, tipp: "Nach einem kurzen Selbstlaut folgen oft zwei gleiche Mitlaute." },
  { id: "auslaut-d", re: "d$", f: ["t", "tt"], stufe: 1, verl: true, tipp: "Verlängere das Wort, dann hörst du es besser." },
  { id: "ch", re: "(?<!s)ch", f: ["sch", "h", "k"], stufe: 2, tipp: "Hör genau: ch klingt anders als sch." },
  { id: "ck", re: "ck", f: ["k", "kk", "g"], stufe: 2, tipp: "Nach einem kurzen Selbstlaut schreibt man ck." },
  { id: "tz", re: "tz", f: ["z", "zz", "ts"], stufe: 2, tipp: "Nach einem kurzen Selbstlaut schreibt man tz." },
  { id: "pf", re: "pf", f: ["f", "p", "ph"], stufe: 2, tipp: "Sprich genau: Man hört zuerst p und dann f." },
  { id: "eu", re: "eu", f: ["äu", "oi", "ei"], stufe: 2, tipp: "Gibt es ein verwandtes Wort mit au? Dann schreibt man äu. Sonst schreibt man eu." },
  { id: "dehnung", re: "([aeiouäöü])h(?=[lmnr])", stufe: 2, tipp: "Der Selbstlaut ist lang. Vor l, m, n und r steht oft ein h." },
  { id: "auslaut-g", re: "g$", f: ["k", "ck"], stufe: 2, verl: true, tipp: "Verlängere das Wort, dann hörst du es besser." },
  { id: "auslaut-b", re: "b$", f: ["p", "pp"], stufe: 2, verl: true, tipp: "Verlängere das Wort, dann hörst du es besser." },
  { id: "i", re: "(?<![aeu])i(?![ech])", f: ["ie", "ih"], stufe: 2, tipp: "Manche Wörter schreibt man mit einem einfachen i, zum Beispiel Tiger und Igel. Das muss man sich merken." },
  { id: "ß", re: "ß", f: ["ss", "s"], stufe: 3, tipp: "Nach einem langen Selbstlaut oder nach ei, au und eu schreibt man ß." },
  { id: "ss", re: "ss", f: ["ß", "s"], stufe: 3, tipp: "Nach einem kurzen Selbstlaut schreibt man ss." },
  { id: "s", re: "(?<=[aeiouäöü])s(?=[aeiou])", f: ["ss", "ß"], stufe: 3, tipp: "Ein weiches, summendes s zwischen zwei Selbstlauten schreibt man mit einem s." },
  { id: "qu", re: "qu", f: ["kw", "q", "k"], stufe: 3, tipp: "Den Laut kw schreibt man qu." },
  { id: "äu", re: "äu", f: ["eu", "oi", "au"], stufe: 3, tipp: "Gibt es ein verwandtes Wort mit au? Dann schreibt man äu: Haus, Häuser." },
  { id: "ä", re: "ä(?!u)", f: ["e"], stufe: 3, tipp: "Gibt es ein verwandtes Wort mit a? Dann schreibt man ä: Apfel, Äpfel." },
  { id: "v", re: "^v", f: ["f", "w"], stufe: 3, tipp: "Wörter wie Vogel, Vater und viel schreibt man mit v. Das muss man sich merken." },
  { id: "sp", re: "^sp", f: ["schp"], stufe: 3, tipp: "Am Wortanfang schreibt man sp, auch wenn man schp hört." },
  { id: "st", re: "^st", f: ["scht"], stufe: 3, tipp: "Am Wortanfang schreibt man st, auch wenn man scht hört." },
];
