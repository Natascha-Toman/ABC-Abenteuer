// =====================================================================
//  Lese-Profi – Inhalte (nur Daten). Wird vom Programm und von stimmen\sammeln.js geladen.
//  Neue Sätze/Wörter hier eintragen; danach  python stimmen-erzeugen.py --los  (Tondateien).
//  Alle Inhalte sind von Hand geschrieben und so gewählt, dass immer genau EINE Antwort richtig ist.
// =====================================================================

// ---------------------------------------------------------------------
//  Lesen und verstehen: Geschichten mit Fragen
//  s = Sätze; q = Fragen: f = Frage, a = Antworten (die erste ist richtig), h = Nummer des Satzes mit der Antwort
// ---------------------------------------------------------------------
const PROFI_GESCHICHTEN = [
  // Stufe 1: zwei bis drei Sätze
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
  // Stufe 3: fünf Sätze – auch Schlussfolgerungen (Warum? Wie fühlt sich …?)
  { stufe: 3, s: ["Leonie wacht auf und schaut aus dem Fenster.", "Alles ist weiß, und die Dächer glitzern.", "Schnell zieht sie ihre dicke Jacke, Mütze und Handschuhe an.", "Ihr kleiner Bruder holt schon den Schlitten aus dem Keller.", "Gemeinsam laufen sie zum Hügel hinter dem Haus."],
    q: [{ f: "Welche Jahreszeit ist es?", a: ["Winter", "Sommer", "Frühling", "Herbst"], h: 1 },
        { f: "Was wollen die Kinder am Hügel machen?", a: ["Schlitten fahren", "schwimmen", "einen Drachen steigen lassen", "Blumen pflücken"], h: 3 },
        { f: "Wo war der Schlitten?", a: ["im Keller", "im Garten", "im Auto", "beim Nachbarn"], h: 3 }] },
  { stufe: 3, s: ["Max hat für Montag ein Referat über Pinguine vorbereitet.", "Am Sonntagabend merkt er, dass sein Plakat fehlt.", "Er sucht im ganzen Haus.", "Schließlich findet seine Schwester es hinter dem Schrank.", "Max ist erleichtert und bedankt sich bei ihr."],
    q: [{ f: "Worüber hält Max ein Referat?", a: ["über Pinguine", "über Eisbären", "über Delfine", "über Hunde"], h: 0 },
        { f: "Wer findet das Plakat?", a: ["seine Schwester", "seine Mutter", "Max selbst", "sein Vater"], h: 3 },
        { f: "Wie fühlt sich Max am Ende?", a: ["erleichtert", "wütend", "traurig", "gelangweilt"], h: 4 }] },
  { stufe: 3, s: ["Im Zoo darf die Klasse 3b bei der Fütterung zuschauen.", "Der Tierpfleger wirft den Seelöwen Fische zu.", "Ein Seelöwe fängt jeden Fisch geschickt mit dem Maul.", "Die Kinder klatschen begeistert.", "Der Tierpfleger erzählt, dass ein Seelöwe am Tag bis zu acht Kilo Fisch frisst."],
    q: [{ f: "Was bekommen die Seelöwen zu fressen?", a: ["Fische", "Fleisch", "Gras", "Brot"], h: 1 },
        { f: "Wie viel Fisch frisst ein Seelöwe am Tag höchstens?", a: ["acht Kilo", "zwei Kilo", "achtzig Kilo", "ein Kilo"], h: 4 },
        { f: "Warum klatschen die Kinder?", a: ["Der Seelöwe fängt die Fische so geschickt.", "Die Pause beginnt.", "Es fängt an zu regnen.", "Der Zoo schließt."], h: 2 }] },
  { stufe: 3, s: ["Sofia übt seit Wochen für ihr erstes Konzert auf der Geige.", "Am Abend des Konzerts ist sie sehr aufgeregt.", "Ihre Hände zittern ein wenig, als sie auf die Bühne geht.", "Doch sobald sie zu spielen beginnt, wird sie ruhig.", "Am Ende klatscht das ganze Publikum."],
    q: [{ f: "Welches Instrument spielt Sofia?", a: ["Geige", "Klavier", "Flöte", "Gitarre"], h: 0 },
        { f: "Wie fühlt sich Sofia vor dem Konzert?", a: ["aufgeregt", "gelangweilt", "wütend", "müde"], h: 1 },
        { f: "Was passiert, als Sofia zu spielen beginnt?", a: ["Sie wird ruhig.", "Sie hört auf.", "Sie weint.", "Sie vergisst die Noten."], h: 3 }] },
  { stufe: 3, s: ["Opa Karl erzählt gern Geschichten von früher.", "Als er ein Kind war, gab es noch keinen Fernseher.", "Abends saß die ganze Familie am Ofen und spielte Karten.", "Im Sommer badete er im Fluss, weil es kein Schwimmbad gab."],
    q: [{ f: "Was gab es früher noch nicht?", a: ["einen Fernseher", "einen Ofen", "Spielkarten", "einen Fluss"], h: 1 },
        { f: "Wo badete Opa Karl im Sommer?", a: ["im Fluss", "im Schwimmbad", "im Meer", "in der Badewanne"], h: 3 },
        { f: "Warum badete er im Fluss?", a: ["Es gab kein Schwimmbad.", "Das Wasser war wärmer.", "Seine Freunde waren dort.", "Er hatte keine Badewanne."], h: 3 }] },
];

// ---------------------------------------------------------------------
//  Lückensatz – l = Antworten (die erste ist richtig; alle anderen passen sicher NICHT)
//  Stufe 1: Welches Wort ergibt Sinn?  Stufe 2: Welche Form ist richtig (Grammatik)?  Stufe 3: Bindewörter, Fälle, Zeiten
// ---------------------------------------------------------------------
const PROFI_LUECKEN = [
  { stufe: 1, t: "Der Bäcker backt jeden Morgen frische Brötchen.", e: "🥖", l: ["Brötchen", "Schuhe", "Steine", "Wolken"] },
  { stufe: 1, t: "Im Herbst fallen die bunten Blätter von den Bäumen.", e: "🍂", l: ["Blätter", "Autos", "Häuser", "Teller"] },
  { stufe: 1, t: "Nach dem Essen putze ich mir gründlich die Zähne.", e: "🪥", l: ["Zähne", "Wolken", "Gabeln", "Steine"] },
  { stufe: 1, t: "Die Feuerwehr löscht das brennende Haus.", e: "🚒", l: ["löscht", "malt", "isst", "kämmt"] },
  { stufe: 1, t: "Der Pilot landet das Flugzeug sicher auf dem Flughafen.", e: "✈️", l: ["landet", "kocht", "bügelt", "strickt"] },
  { stufe: 1, t: "Bei Regen nehme ich einen Schirm mit.", e: "☂️", l: ["Schirm", "Ofen", "Kühlschrank", "Teppich"] },
  { stufe: 1, t: "Die Bienen sammeln Nektar und machen daraus Honig.", e: "🐝", l: ["Honig", "Käse", "Brot", "Wurst"] },
  { stufe: 1, t: "Im Winter baut Lena mit ihrem Bruder einen Schneemann.", e: "⛄", l: ["Schneemann", "Regenbogen", "Sonnenstrahl", "Ozean"] },
  { stufe: 1, t: "Der Zahnarzt untersucht meine Zähne.", e: "🦷", l: ["untersucht", "backt", "faltet", "gießt"] },
  { stufe: 1, t: "Mit einem Fernglas kann man weit entfernte Dinge sehen.", e: "🔭", l: ["Fernglas", "Löffel", "Kissen", "Handtuch"] },
  { stufe: 1, t: "Die Katze klettert geschickt auf den hohen Baum.", e: "🐈", l: ["klettert", "schwimmt", "liest", "bellt"] },
  { stufe: 1, t: "Wenn ich Durst habe, trinke ich ein Glas Wasser.", e: "🥛", l: ["Wasser", "Brot", "Holz", "Sand"] },
  { stufe: 1, t: "Der Gärtner gießt jeden Tag die Blumen im Garten.", e: "🌷", l: ["gießt", "backt", "liest", "singt"] },
  { stufe: 1, t: "Mein Opa liest die Zeitung mit seiner Brille.", e: "👓", l: ["Brille", "Gabel", "Zahnbürste", "Mütze"] },
  { stufe: 1, t: "Ein Schmetterling hat bunte Flügel.", e: "🦋", l: ["Flügel", "Räder", "Zähne", "Hufe"] },
  { stufe: 1, t: "In der Bücherei kann man Bücher ausleihen.", e: "📚", l: ["Bücher", "Kühe", "Autos", "Wolken"] },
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
  { stufe: 2, t: "Hast du deine Hausaufgaben schon gemacht?", l: ["gemacht", "machen", "gemachen", "macht"] },
  { stufe: 2, t: "Wir gehen heute mit unserem Hund spazieren.", l: ["unserem", "unseren", "unser", "unsere"] },
  { stufe: 2, t: "Das Mädchen gibt ihrer Freundin ein Geschenk.", l: ["ihrer", "ihre", "ihren", "ihr"] },
  { stufe: 2, t: "Morgen fahren wir in den Urlaub.", l: ["fahren", "fahrt", "fährt", "fahre"] },
  { stufe: 2, t: "Die Vögel bauen im Frühling ihre Nester.", l: ["bauen", "baut", "baue", "gebaut"] },
  { stufe: 3, t: "Ich ziehe eine Jacke an, weil es draußen kalt ist.", l: ["weil", "obwohl", "damit", "aber"] },
  { stufe: 3, t: "Wir bleiben im Haus, denn es regnet sehr stark.", l: ["denn", "weil", "obwohl", "damit"] },
  { stufe: 3, t: "Obwohl Paul müde war, spielte er noch eine Runde Fußball.", l: ["Obwohl", "Damit", "Denn", "Und"] },
  { stufe: 3, t: "Nachdem wir gegessen hatten, räumten wir den Tisch ab.", l: ["Nachdem", "Denn", "Aber", "Oder"] },
  { stufe: 3, t: "Leon fragt seine Mutter, ob er ins Kino gehen darf.", l: ["ob", "dass", "denn", "als"] },
  { stufe: 3, t: "Als ich klein war, hatte ich Angst vor Hunden.", l: ["Als", "Denn", "Ob", "Damit"] },
  { stufe: 3, t: "Die Sonne scheint, deshalb gehen wir ins Schwimmbad.", l: ["deshalb", "weil", "obwohl", "dass"] },
  { stufe: 3, t: "Gestern haben wir einen spannenden Film gesehen.", l: ["gesehen", "sehen", "sahen", "gesieht"] },
  { stufe: 3, t: "Letzten Sommer flogen wir mit dem Flugzeug nach Spanien.", l: ["flogen", "fliegen", "geflogen", "fliegt"] },
  { stufe: 3, t: "Der Junge, der neben mir sitzt, heißt Max.", l: ["der", "die", "das", "den"] },
  { stufe: 3, t: "Ich wünsche mir zum Geburtstag ein neues Fahrrad.", l: ["neues", "neuer", "neuen", "neue"] },
  { stufe: 3, t: "Wenn es morgen schneit, bauen wir einen Schneemann.", l: ["Wenn", "Als", "Ob", "Denn"] },
  { stufe: 3, t: "Mit dem schweren Rucksack konnte sie kaum gehen.", l: ["schweren", "schwerer", "schwere", "schweres"] },
  { stufe: 3, t: "Er ist schneller gelaufen als sein großer Bruder.", l: ["als", "wie", "dann", "dass"] },
];
// gezielte Hilfe nach dem zweiten Fehler – passend zur Art der Aufgabe
const PROFI_LUECKE_HILFE = ["", "Lies den ganzen Satz. Welches Wort ergibt einen Sinn?",
  "Achte darauf, wer etwas tut, und auf die Endung des Wortes.", "Achte darauf, wie die Satzteile zusammenpassen."];

// ---------------------------------------------------------------------
//  Satz bauen – t = Satz, alt = weitere richtige Satzstellungen, x = Wort, das nicht dazugehört (Stufe 3)
// ---------------------------------------------------------------------
const PROFI_SATZBAU = [
  { stufe: 1, t: "Der Hund spielt im Garten.", alt: ["Im Garten spielt der Hund."] },
  { stufe: 1, t: "Wir essen heute Nudeln.", alt: ["Heute essen wir Nudeln."] },
  { stufe: 1, t: "Mia liest ein spannendes Buch.", alt: [] },
  { stufe: 1, t: "Die Katze schläft auf dem Sofa.", alt: ["Auf dem Sofa schläft die Katze."] },
  { stufe: 1, t: "Morgen fahren wir zur Oma.", alt: ["Wir fahren morgen zur Oma."] },
  { stufe: 1, t: "Der Vogel baut ein Nest.", alt: [] },
  { stufe: 1, t: "Ich trinke gerne Kakao.", alt: ["Gerne trinke ich Kakao."] },
  { stufe: 2, t: "Am Samstag gehen wir ins Schwimmbad.", alt: ["Wir gehen am Samstag ins Schwimmbad."] },
  { stufe: 2, t: "Tim schenkt seiner Schwester ein Buch.", alt: ["Seiner Schwester schenkt Tim ein Buch."] },
  { stufe: 2, t: "Nach der Schule spielen die Kinder Fußball.", alt: ["Die Kinder spielen nach der Schule Fußball."] },
  { stufe: 2, t: "Der Bäcker backt am Morgen frisches Brot.", alt: ["Am Morgen backt der Bäcker frisches Brot."] },
  { stufe: 2, t: "Im Zoo sehen wir einen großen Elefanten.", alt: ["Wir sehen im Zoo einen großen Elefanten."] },
  { stufe: 2, t: "Heute Abend kochen wir gemeinsam Suppe.", alt: ["Wir kochen heute Abend gemeinsam Suppe.", "Gemeinsam kochen wir heute Abend Suppe."] },
  { stufe: 2, t: "Meine Oma strickt mir einen warmen Schal.", alt: [] },
  { stufe: 3, t: "Am Wochenende fahren wir mit dem Zug zu meiner Oma.", x: "Fahrrad",
    alt: ["Wir fahren am Wochenende mit dem Zug zu meiner Oma.", "Mit dem Zug fahren wir am Wochenende zu meiner Oma."] },
  { stufe: 3, t: "In den Ferien haben wir am Meer eine Sandburg gebaut.", x: "Schnee",
    alt: ["Wir haben in den Ferien am Meer eine Sandburg gebaut.", "Am Meer haben wir in den Ferien eine Sandburg gebaut."] },
  { stufe: 3, t: "Jeden Morgen putzt Lena vor dem Frühstück ihre Zähne.", x: "Abend",
    alt: ["Lena putzt jeden Morgen vor dem Frühstück ihre Zähne.", "Vor dem Frühstück putzt Lena jeden Morgen ihre Zähne."] },
  { stufe: 3, t: "Gestern hat unser Hund einen Knochen im Garten vergraben.", x: "morgen",
    alt: ["Unser Hund hat gestern einen Knochen im Garten vergraben.", "Im Garten hat unser Hund gestern einen Knochen vergraben."] },
  { stufe: 3, t: "Im Herbst sammeln die Eichhörnchen Nüsse für den Winter.", x: "Sommer",
    alt: ["Die Eichhörnchen sammeln im Herbst Nüsse für den Winter."] },
  { stufe: 3, t: "Nach dem Abendessen liest Papa uns eine Geschichte vor.", x: "Frühstück",
    alt: ["Papa liest uns nach dem Abendessen eine Geschichte vor."] },
];

// ---------------------------------------------------------------------
//  Diktat – Stufe 1: Wörter (Groß/klein zählt!), Stufe 2: kurze Sätze, Stufe 3: längere Sätze und Fragen
// ---------------------------------------------------------------------
const PROFI_DIKTAT = {
  1: ["Fahrrad", "schwimmen", "Schmetterling", "lustig", "Geburtstag", "springen", "Kühlschrank", "fröhlich", "Straße",
      "Zahnbürste", "laufen", "Fenster", "schreiben", "Brücke", "Spielplatz", "gefährlich", "Eichhörnchen", "verstecken",
      "Frühstück", "Regenschirm"],
  2: ["Der Hund bellt laut.", "Wir spielen Fußball.", "Ich esse gern Äpfel.", "Mama kocht Suppe.", "Die Sonne scheint hell.",
      "Lisa malt ein Bild.", "Opa liest die Zeitung.", "Wo ist mein Ball?", "Kommst du mit?", "Der Zug fährt schnell."],
  3: ["Am Montag fahren wir mit dem Bus zur Schule.", "Meine Katze schläft gern auf dem Sofa.",
      "Hast du schon deine Hausaufgaben gemacht?", "Im Sommer gehen wir oft ins Schwimmbad.", "Der Bäcker verkauft frische Brötchen.",
      "Warum ist der Himmel blau?", "Mein Bruder spielt am Nachmittag Fußball.", "Im Herbst fallen bunte Blätter von den Bäumen."],
};

// ---------------------------------------------------------------------
//  Groß oder klein – Stufe 1: ein Satz, Stufe 2: lange Sätze mit mehreren Namenwörtern,
//  Stufe 3: zwei Sätze, auch Satzanfänge und Namenwörter aus Tunwörtern (das Lesen, beim Schwimmen)
// ---------------------------------------------------------------------
const PROFI_GROSS = [
  { stufe: 1, t: "Der kleine Hund bellt den Briefträger an." },
  { stufe: 1, t: "Im Garten blühen viele bunte Blumen." },
  { stufe: 1, t: "Die alte Katze schläft auf dem warmen Sofa." },
  { stufe: 1, t: "Ein großer Vogel sitzt auf dem Dach." },
  { stufe: 1, t: "Der Bäcker verkauft leckere Brötchen." },
  { stufe: 1, t: "Wir fahren mit dem Zug in die Stadt." },
  { stufe: 2, t: "Meine Schwester trinkt jeden Morgen eine Tasse heißen Kakao." },
  { stufe: 2, t: "Am Wochenende besuchen wir den Zoo und sehen die Giraffen." },
  { stufe: 2, t: "In den Ferien fahren meine Eltern mit uns ans Meer." },
  { stufe: 2, t: "Der freundliche Busfahrer wartet an der Haltestelle auf die Kinder." },
  { stufe: 2, t: "Mein Opa repariert das kaputte Fahrrad in der Garage." },
  { stufe: 2, t: "Die mutige Feuerwehrfrau rettet die Katze vom Baum." },
  { stufe: 3, t: "Beim Schwimmen hat Lena viel Spaß. Danach isst sie ein Eis." },
  { stufe: 3, t: "Das Lesen macht mir Freude. Am liebsten lese ich spannende Bücher." },
  { stufe: 3, t: "Im Winter ist es draußen kalt. Wir bauen einen großen Schneemann." },
  { stufe: 3, t: "Unser Hund heißt Bruno. Er spielt gern mit seinem roten Ball." },
  { stufe: 3, t: "Zum Frühstück gibt es Brot mit Honig. Danach putze ich meine Zähne." },
];

// ---------------------------------------------------------------------
//  Schwierigere Wörter (Richtig geschrieben?, Schwierige Laute ab Stufe 2) – ohne Bild
// ---------------------------------------------------------------------
const PROFI_WOERTER = ["Fahrrad", "Schmetterling", "Geburtstag", "Kühlschrank", "Spielplatz", "Feuerwehr", "Hausaufgabe",
  "Zahnbürste", "Weihnachten", "Schwimmbad", "Rucksack", "Taschenlampe", "Fußball", "Straße", "Fenster", "Brücke",
  "Eichhörnchen", "Schneemann", "Frühstück", "Gewitter", "Regenschirm", "Pflaster", "Glück", "Zucker", "Nachbar",
  "Wasser", "Geschichte", "Bäckerei", "Höhle", "Quelle", "Vogelnest", "Kaninchen", "Pfütze", "Tasche", "Mütze", "Jacke",
  "Schlüssel", "Mäuse", "Heizung", "Ziege", "Spiegel", "Fliege", "Blitz", "Katze", "Schatz", "Brille", "Glocke", "Puppe"];

// ---------------------------------------------------------------------
//  der, die, das – schwierigere Wörter für Stufe 3 (Endungen -ung, -chen, Zusammensetzungen)
// ---------------------------------------------------------------------
const PROFI_ARTIKEL = [
  { w: "Schulranzen", g: "der" }, { w: "Bücherei", g: "die" }, { w: "Messer", g: "das" }, { w: "Fenster", g: "das" },
  { w: "Butter", g: "die" }, { w: "Käfer", g: "der" }, { w: "Mädchen", g: "das" }, { w: "Zeitung", g: "die" },
  { w: "Geburtstag", g: "der" }, { w: "Rucksack", g: "der" }, { w: "Wetter", g: "das" }, { w: "Freundschaft", g: "die" },
  { w: "Spielplatz", g: "der" }, { w: "Taschenlampe", g: "die" }, { w: "Schwimmbad", g: "das" }, { w: "Gemüse", g: "das" },
  { w: "Heizung", g: "die" }, { w: "Gewitter", g: "das" }, { w: "Erdbeerkuchen", g: "der" }, { w: "Zahnbürste", g: "die" },
  { w: "Bleistift", g: "der" }, { w: "Lineal", g: "das" }, { w: "Tafel", g: "die" }, { w: "Kaninchen", g: "das" },
  { w: "Regenschirm", g: "der" }, { w: "Höhle", g: "die" },
];

// ---------------------------------------------------------------------
//  Mehrzahl – Stufe 1–2: Wörter mit Bild (WORDS), Stufe 3: schwierigere Formen (Umlaut, -er, gleich bleibend …)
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
  Zug: "Züge", Zahn: "Zähne", Zelt: "Zelte", Ziege: "Ziegen", Zitrone: "Zitronen", Wald: "Wälder",
};
const PROFI_MEHRZAHL_SCHWER = [
  { w: "Kind", g: "das", m: "Kinder" }, { w: "Mutter", g: "die", m: "Mütter" }, { w: "Vater", g: "der", m: "Väter" },
  { w: "Bruder", g: "der", m: "Brüder" }, { w: "Tochter", g: "die", m: "Töchter" }, { w: "Museum", g: "das", m: "Museen" },
  { w: "Baby", g: "das", m: "Babys" }, { w: "Messer", g: "das", m: "Messer" }, { w: "Fenster", g: "das", m: "Fenster" },
  { w: "Stadt", g: "die", m: "Städte" }, { w: "Blatt", g: "das", m: "Blätter" }, { w: "Dorf", g: "das", m: "Dörfer" },
  { w: "Nacht", g: "die", m: "Nächte" }, { w: "Wurst", g: "die", m: "Würste" }, { w: "Mann", g: "der", m: "Männer" },
  { w: "Frau", g: "die", m: "Frauen" }, { w: "Lehrerin", g: "die", m: "Lehrerinnen" }, { w: "Schiff", g: "das", m: "Schiffe" },
  { w: "Garten", g: "der", m: "Gärten" }, { w: "Schloss", g: "das", m: "Schlösser" }, { w: "Stuhl", g: "der", m: "Stühle" },
  { w: "Wand", g: "die", m: "Wände" }, { w: "Kissen", g: "das", m: "Kissen" }, { w: "Tasche", g: "die", m: "Taschen" },
];

// ---------------------------------------------------------------------
//  Wortarten
// ---------------------------------------------------------------------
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
// Stufe 3: ein Wort im Satz bestimmen – auch Namenwörter aus Tun- und Wiewörtern (das Laufen, das Grün)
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
  { t: "Am Abend lesen wir ein Buch.", w: "Abend", a: "nomen" },
  { t: "Der kleine Igel schläft im Laub.", w: "kleine", a: "adj" },
  { t: "Wir bauen eine Hütte aus Ästen.", w: "bauen", a: "verb" },
  { t: "Ihr Lachen steckt alle an.", w: "Lachen", a: "nomen" },
  { t: "Die Straße ist nass vom Regen.", w: "nass", a: "adj" },
  { t: "Der Hund gräbt ein Loch.", w: "gräbt", a: "verb" },
];

// ---------------------------------------------------------------------
//  Schwierige Laute: Buchstabengruppe -> Auswahl (die erste ist richtig, die anderen klingen ähnlich)
// ---------------------------------------------------------------------
const PROFI_LAUTE = [
  { g: "sch", f: ["sh", "ch", "s"], stufe: 1 }, { g: "ie", f: ["i", "ei", "ih"], stufe: 1 }, { g: "ei", f: ["ai", "ie", "eu"], stufe: 1 },
  { g: "ch", f: ["sch", "h", "k"], stufe: 1 }, { g: "eu", f: ["äu", "oi", "ei"], stufe: 2 }, { g: "ck", f: ["k", "kk", "g"], stufe: 2 },
  { g: "tz", f: ["z", "zz", "ts"], stufe: 2 }, { g: "pf", f: ["f", "p", "ph"], stufe: 2 }, { g: "ng", f: ["nk", "n", "g"], stufe: 2 },
  { g: "ß", f: ["ss", "s", "z"], stufe: 2 }, { g: "ss", f: ["ß", "s", "z"], stufe: 3 }, { g: "qu", f: ["kw", "q", "k"], stufe: 3 },
  { g: "äu", f: ["eu", "oi", "au"], stufe: 3 }, { g: "v", f: ["f", "w", "ph"], stufe: 3 }, { g: "ü", f: ["ie", "u", "i"], stufe: 3 },
  { g: "tt", f: ["t", "d", "dt"], stufe: 3 },
];
