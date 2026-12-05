// =====================================================================
//  Lese-Profi – der zweite Modus für komplexere Lese- und Schreibübungen.
//  Wird VOR app.js geladen: hier stehen nur Spiele, Stufen und Menüeinträge;
//  app.js übernimmt sie (PROFI_GAMES, PROFI_LV, PROFI_TASKS) und stellt alles Übrige bereit
//  (Auswahl-Aufgaben, Sprachausgabe, Sterne, Sticker, Mitteil-Tafel, Lupe …).
//  Inhalte (Geschichten, Sätze, Wörter) stehen in profi-daten.js.
//  Alle festen Ansagen stehen in P_MSG (stimmen\sammeln.js erzeugt daraus die Tondateien).
//
//  Grundsätze: Hilfen (Bild, Vorlesen) werden von Stufe zu Stufe weniger; die Stufen stellen andere
//  Anforderungen (nicht nur mehr Antworten); nach Fehlern gibt es gezielte Hinweise, die Lösung erst spät.
//  Falsche Antworten bleiben auswählbar (nicht ausgegraut).
// =====================================================================

// Menü-Symbole aus Text (gut lesbar, passend zum ABC-Symbol)
const pIcoText = (t, col = "#4d96ff") => `<svg viewBox="0 0 100 100" width="1em" height="1em" style="vertical-align:-0.12em"><text x="50" y="66" font-size="${t.length > 2 ? 30 : 46}" font-weight="700" text-anchor="middle" fill="${col}" font-family="Andika, sans-serif">${t}</text></svg>`;

// Reihenfolge im Menü: von leicht (einzelne Wörter) zu schwer (Sätze, Texte), zum Schluss das Sticker-Rätsel
const PROFI_GAMES = [
  { id: "p_laute", ico: "🕵️", name: "Buchstaben-Detektiv" },
  { id: "p_artikel", ico: pIcoText("der", "#9b72cf"), name: "der, die, das" },
  { id: "p_wortart", ico: "🏷️", name: "Wortarten" },
  { id: "p_mehrzahl", ico: "🍎", name: "Einzahl – Mehrzahl" },
  { id: "p_gross", ico: pIcoText("Aa", "#3cb371"), name: "Groß oder klein" },
  { id: "p_richtig", ico: "✅", name: "Richtig geschrieben?" },
  { id: "p_diktat", ico: "🎧", name: "Diktat" },
  { id: "p_satzbau", ico: "🧱", name: "Satz bauen" },
  { id: "p_luecke", ico: "📝", name: "Lückensatz" },
  { id: "p_verstehen", ico: "🧐", name: "Lesen und verstehen" },
  { id: "p_raetsel", ico: "🏆", name: "Sticker-Rätsel" },
];

// Stufen (⭐ leicht, ⭐⭐ mittel, ⭐⭐⭐ schwer)
const PROFI_LV = {
  p_verstehen: [null, { stufe: 1 }, { stufe: 2 }, { stufe: 3 }],
  p_luecke:    [null, { stufe: 1, n: 3, pic: true }, { stufe: 2, n: 4 }, { stufe: 3, n: 4 }],
  p_satzbau:   [null, { stufe: 1, vorlesen: true }, { stufe: 2 }, { stufe: 3 }],
  p_diktat:    [null, { stufe: 1 }, { stufe: 2 }, { stufe: 3 }],
  p_laute:     [null, { n: 3, pool: "bild" }, { n: 3, pool: "schwer" }, { n: 4, pool: "schwer" }],
  p_richtig:   [null, { n: 3, pool: "bild", sagen: true }, { n: 3, pool: "schwer", sagen: true }, { n: 4, pool: "schwer", gross: true }],
  p_gross:     [null, { stufe: 1 }, { stufe: 2 }, { stufe: 3 }],
  p_artikel:   [null, { pool: "bild", pic: true }, { pool: "bild" }, { pool: "schwer" }],
  p_mehrzahl:  [null, { n: 3, art: "regel", pic: true, sagen: true }, { n: 4, art: "umlaut", pic: true }, { n: 4, art: "besonders" }],
  p_wortart:   [null, { }, { gross: true }, { satz: true }],
  p_raetsel:   [null, { n: 3, lesen: true }, { n: 4, lesen: true }, { n: 4, woerter: true, lesen: true }],
};

// Alle festen Ansagen (werden als Tondateien erzeugt)
const P_MSG = {
  passtNicht: "Das passt nicht.",
  hoerNoch: "Hör noch einmal:",
  verstehen: { intro: "Lies die Geschichte und beantworte die Frage.", w1: "Lies noch einmal genau.", w2: "Schau dir den markierten Satz noch einmal an." },
  satzbau: { extra: "Dieses Wort passt nicht in den Satz.", lege: "Lege den Satz.", bilde: "Bilde aus den Wörtern einen richtigen Satz.", bilde3: "Bilde aus den Wörtern einen richtigen Satz. Ein Wort gehört nicht dazu.",
    zeig: "Schau, dieses Wort passt jetzt." },
  diktat: {
    wort: "Schreib das Wort, das ich sage.", satz: "Schreib den Satz, den ich sage.", leer: "Schreib zuerst etwas.",
    ausbessern: "Schau auf das rot markierte Wort. Dann kannst du es gleich dort ausbessern.",
    ausbessernM: "Schau auf ein rot markiertes Wort. Dann kannst du es gleich dort ausbessern.",
    nochmal: "Hör noch einmal.", zeigen: "Schau, so schreibt man das. Verbessere deine Antwort.", loesung: "So schreibt man das:",
    phWort: "Schreib das Wort, das Emil sagt.", phSatz: "Schreib den Satz, den Emil sagt.",
  },
  // Rückmeldungen beim Diktat – möglichst genau: was ist falsch und warum
  dfehl: {
    gk: "Fast! Achte auf die Groß- und Kleinschreibung.", anfangGross: "Fast! Am Satzanfang schreibt man groß.",
    nomenGross: "Fast! Nomen schreibt man groß.", klein: "Fast! Dieses Wort schreibt man klein.",
    punkt: "Fast! Am Ende des Satzes steht ein Punkt.", frage: "Fast! Am Ende einer Frage steht ein Fragezeichen.",
    zeichen: "Fast! Achte auf die Satzzeichen.", keinZeichen: "Fast! Ein einzelnes Wort braucht kein Satzzeichen.",
    luecken: "Fast! Denk an die Lücken zwischen den Wörtern.", wortFehlt: "Da fehlt ein Wort.", wortZuviel: "Da ist ein Wort zu viel.",
    sz: "Nach einem langen Selbstlaut schreibt man ein scharfes s, zum Beispiel „Straße“.",
    ss: "Nach einem kurzen Selbstlaut schreibt man Doppel-s, zum Beispiel „Wasser“.",
    ssAlt: "Nach einem kurzen Selbstlaut schreibt man Doppel-s. Früher hat man hier ein scharfes s geschrieben, heute schreibt man Doppel-s.",
    ie: "Das i klingt lang. Dann schreibt man fast immer noch ein e dahinter, zum Beispiel „Biene“.",
    i: "Hier schreibt man nur ein einfaches i.",
    ck: "Nach einem kurzen Selbstlaut schreibt man c und k, zum Beispiel „Brücke“.",
    k: "Hier schreibt man nur k, ohne c.",
    tz: "Nach einem kurzen Selbstlaut schreibt man t und z, zum Beispiel „Katze“.",
    z: "Hier schreibt man nur z, ohne t.",
    aeu: "Hier schreibt man ä und u, weil es ein verwandtes Wort mit a und u gibt, zum Beispiel „Bäume“ und „Baum“.",
    eu: "Hier schreibt man e und u, weil es kein verwandtes Wort mit a und u gibt.",
    ae: "Hier schreibt man ä, weil es ein verwandtes Wort mit a gibt, zum Beispiel „Äpfel“ und „Apfel“.",
    e: "Hier schreibt man e, nicht ä.",
    ei: "Den Laut ei schreibt man fast immer mit e und i.",
    pf: "Hier hört man zuerst p und dann f. Man schreibt beide Buchstaben.",
    sch: "Den Laut sch schreibt man mit s, c und h.",
    v: "Dieses Wort schreibt man mit v. Das muss man sich merken.",
    qu: "Den Laut kw schreibt man mit q und u.",
    lich: "Am Ende schreibt man l, i, c, h, zum Beispiel „fröhlich“.", ig: "Am Ende schreibt man i und g, zum Beispiel „lustig“.",
    punkte: "Achte auf die Pünktchen: ä, ö und ü.",
    doppel: "Nach einem kurzen Selbstlaut schreibt man den Mitlaut doppelt, zum Beispiel „schwimmen“.",
    nichtDoppel: "Hier schreibt man den Mitlaut nur einmal, nicht doppelt.",
    hFehlt: "Hier fehlt das stumme h. Man hört es nicht, aber man schreibt es.",
    hZuviel: "Hier gehört kein h hin.",
    d: "Am Wortende klingt d wie t. Sag dir im Kopf ein längeres Wort aus derselben Familie vor, dann hörst du es.",
    g: "Am Wortende klingt g wie k. Sag dir im Kopf ein längeres Wort aus derselben Familie vor, dann hörst du es.",
    b: "Am Wortende klingt b wie p. Sag dir im Kopf ein längeres Wort aus derselben Familie vor, dann hörst du es.",
    sp: "Am Wortanfang schreibt man s und p, auch wenn man schp hört.",
    st: "Am Wortanfang schreibt man s und t, auch wenn man scht hört.",
    fehlt: "In einem Wort fehlt ein Buchstabe.", zuviel: "In einem Wort ist ein Buchstabe zu viel.",
    // bei einzelnen Wörtern (Stufe 1 und 2)
    wfehlt: "Da fehlt ein Buchstabe.", wzuviel: "Da ist ein Buchstabe zu viel.", wvertauscht: "Da sind zwei Buchstaben vertauscht.",
    wfalsch: "Da stimmt etwas noch nicht ganz.",
    vertauscht: "In einem Wort sind zwei Buchstaben vertauscht.", falsch: "Da stimmt etwas noch nicht ganz.",
    mehrere: "Da sind noch ein paar Fehler. Die Wörter sind rot markiert.",
  },
  mehrzahl: { sprich: "Sag dir im Kopf die Mehrzahl vor:", deutlich: "Jetzt hörst du es deutlich.", unklar: "Am Wortende hört man nicht genau, welcher Buchstabe es ist.",
    nicht: "Das ist nicht die Mehrzahl.", nichtEinz: "Das ist nicht die Einzahl.",
    gleich: "Hier bleibt das Wort gleich. Nur der Artikel ändert sich.", merke: "Diese Mehrzahl ist besonders. Die muss man sich merken." },
  richtig: { gk: "Die Buchstaben stimmen, aber achte auf die Groß- und Kleinschreibung. Nomen schreibt man groß.",
    w1: "Schau noch einmal genau.", vergleich: "Sag dir das Wort im Kopf langsam vor. Vergleiche dann die Wörter Buchstabe für Buchstabe.",
    nicht: "So schreibt man das Wort nicht." },
  // alte Rechtschreibung: Fluß, Schloß, muß waren früher richtig
  alt: "Früher hat man dieses Wort mit scharfem s geschrieben. Heute schreibt man nach einem kurzen Selbstlaut Doppel-s.",
  // Richtig geschrieben?: zwei Antworten unterscheiden sich nur durch ß und ss
  ssNeu: "Die beiden Wörter unterscheiden sich nur durch Doppel-s und scharfes s. Mit scharfem s ist die alte Schreibweise. Heute schreibt man nach einem kurzen Selbstlaut Doppel-s.",
  ssLang: "Die beiden Wörter unterscheiden sich nur durch scharfes s und Doppel-s. Nach einem langen Selbstlaut schreibt man ein scharfes s.",
  ssKurz: "Die beiden Wörter unterscheiden sich nur durch Doppel-s und scharfes s. Nach einem kurzen Selbstlaut schreibt man Doppel-s, zum Beispiel „Wasser“.",
  // Groß oder klein: warum man ein Wort klein schreibt
  klein: {
    V: "Dieses Wort ist ein Verb. Verben schreibt man klein.",
    A: "Dieses Wort ist ein Adjektiv. Adjektive schreibt man klein. Groß schreibt man sie nur, wenn sie selbst zum Nomen werden: Dann steht ein Artikel oder ein Wort wie „etwas“ davor, und danach kommt kein Nomen, zum Beispiel „das Gute“ oder „etwas Schönes“.",
    ART: "Dieses Wort ist ein Artikel. Artikel schreibt man klein, außer am Satzanfang.",
    PRO: "Dieses Wort ist ein Pronomen. Pronomen schreibt man klein, außer am Satzanfang.",
    PRP: "Dieses Wort ist eine Präposition. Präpositionen schreibt man klein, außer am Satzanfang.",
    ADV: "Dieses Wort ist ein Adverb. Adverbien schreibt man klein, außer am Satzanfang.",
    KON: "Dieses Wort ist eine Konjunktion. Konjunktionen schreibt man klein, außer am Satzanfang.",
    FW: "Dieses Wort ist ein Fragewort. Fragewörter schreibt man klein, außer am Satzanfang.",
    NUM: "Dieses Wort ist ein Zahlwort. Zahlwörter schreibt man klein.",
    VZ: "Dieses Wort ist ein Teil des Verbs. Verben schreibt man klein.",
    X: "Dieses Wort schreibt man klein.",
    verbNomen: "Nur wenn ein Artikel davor steht, wird ein Verb zum Nomen, zum Beispiel „das Lesen“.",
    tipp: "Vor ein Nomen passt „der“, „die“ oder „das“.", tipp3: "Denk an die Satzanfänge und an die Nomen. Vor ein Nomen passt „der“, „die“ oder „das“.",
    zeig: "Schau, dieses Wort schreibt man groß.",
  },
  wortart: { tipp: "Tipp: Vor ein Nomen passt „der“, „die“ oder „das“. Ein Verb sagt, was man tut. Ein Adjektiv sagt, wie etwas ist.",
    davor: "Tipp: Schau, welches Wort davor steht. Steht ein Artikel davor, ist es ein Nomen.",
    nomen: "Du kannst einen Artikel davor setzen:", adj: "Du kannst fragen: Wie ist jemand oder etwas?", verb: "Du kannst fragen: Was tut jemand?",
    frag: "Frag:", sein: "Auch „sein“ und „werden“ sind Verben. Sie sagen, wie oder was jemand ist oder wird.",
    // besondere Verben: man „tut“ dabei nichts – Probe: Man kann sie verändern wie jedes Verb
    sv: {
      sein: "„sein“ ist ein besonderes Verb. Man tut dabei nichts, aber es sagt, wie oder was jemand ist. Man kann es verändern wie jedes Verb: ich bin, du bist, er ist.",
      werden: "„werden“ ist ein besonderes Verb. Es sagt, dass sich etwas verändert, zum Beispiel: Es wird dunkel. Man kann es verändern wie jedes Verb: ich werde, du wirst, er wird.",
      bleiben: "„bleiben“ ist ein Verb. Es sagt, dass sich etwas nicht verändert, zum Beispiel: Ich bleibe zu Hause. Man kann es verändern: ich bleibe, du bleibst.",
      heißen: "„heißen“ ist ein Verb. Man kann es verändern wie jedes Verb: ich heiße, du heißt, er heißt.",
    },
    kommtVon: { sein: "kommt von „sein“.", werden: "kommt von „werden“." } },
  // der, die, das: Wörter, deren Mehrzahl gleich aussieht (das Bärchen, die Bärchen)
  artikel: { auch: "Auch richtig, wenn du mehrere meinst:", einer: "Bei nur einem sagt man:", mehrere: "Bei mehreren sagt man:",
    regelDie: "Wörter auf „ung“, „heit“, „keit“ und „schaft“ haben immer den Artikel „die“.",
    regelDas: "Wörter auf „chen“ und „lein“ haben immer den Artikel „das“.",
    teil: "Bei zusammengesetzten Wörtern bestimmt das letzte Wort den Artikel:",
    kopf: "Sag es dir im Kopf laut vor: „der“, „die“ oder „das“? Was klingt richtig?" },
  gross: { frage3: "Welche Wörter schreibt man groß? Achte auch auf den Anfang jedes Satzes." },
  rae2: { weiter: "Nächste Rätsel", stufen: "Rätsel-Stufen" },
  raetsel: {
    frage: "Lies das Rätsel. Wer bin ich?", wer: "Wer bin ich?", w1: "Das bin ich nicht. Lies noch einmal.",
    w2: "Lies alle drei Hinweise noch einmal genau.",
    ab5: "Das Sticker-Rätsel gibt es ab 5 Stickern. Spiel die anderen Übungen, dann bekommst du Sticker.",
    ab15: "Diese Stufe gibt es ab 15 Stickern. Sammle weiter!", ab30: "Diese Stufe gibt es ab 30 Stickern. Sammle weiter!",
    fertig: "Super gemacht! Weiter geht's mit den nächsten Rätseln.",
    naechste: "Super! Du hast alle Rätsel dieser Stufe gelöst. Jetzt kannst du die nächste Stufe spielen.",
    sticker: "Super! Du hast alle Rätsel dieser Stufe gelöst. Für die nächste Stufe brauchst du noch mehr Sticker.",
    alleAlle: "Wow! Du hast alle Rätsel dieser Stufe gelöst!",
  },
  // Antwort bestätigen (Augensteuerung)
  ok: { zuerst: "Schau zuerst auf eine Antwort. Dann schau auf OK.", an: "Du bestätigst deine Antwort jetzt mit OK.", aus: "Deine Antwort wird jetzt sofort geprüft." },
};

// ---------------------------------------------------------------------
//  Hilfen
// ---------------------------------------------------------------------
// Schreibweise nach Einstellung (GROSS / Groß und klein / klein) – ß bleibt ß
const pUpper = x => [...x].map(c => c === "ß" ? c : c.toUpperCase()).join("");
const pCase = x => S.letterCase === "upper" ? pUpper(x) : S.letterCase === "lower" ? x.toLowerCase() : x;
const pTok = t => t.replace(/[.!?]$/, "").split(" ");
const P_EIN = { der: "Ein", die: "Eine", das: "Ein" };
const pPic = e => `<div class="bigpic" style="font-size:${u(17)}">${e}</div>`;
const pMitW = arr => arr.map(x => Object.assign({ w: x.t || x.w }, x));        // für pickFresh (braucht .w)
const pStufe = (arr, s) => arr.filter(x => x.stufe === s);

// Wortart eines Wortes im Satz (für die Hinweise): toks = alle Wörter, i = Stelle, anfang = steht am Satzanfang
function pTag(toks, i, anfang = i === 0) {
  const k = String(toks[i]).replace(/[.,!?]/g, ""), lk = k.toLowerCase();
  if (lk === "vor" && i === toks.length - 1) return "VZ";            // liest … vor
  if (!anfang && /^[A-ZÄÖÜ]/.test(k)) return "N";
  if (PROFI_WA_LEX[lk]) return PROFI_WA_LEX[lk];
  return anfang ? "N" : null;                                          // Namen am Satzanfang
}
// Lange Sätze: Lücken und Wortsteine so weit verkleinern, dass alles sichtbar bleibt (kein Wort unter dem Rand)
function pPassend(stage) {
  const run = () => {
    if (!stage.isConnected) return;
    let z = 1; stage.style.setProperty("--pz", 1);
    while (z > 0.55 && stage.scrollHeight > stage.clientHeight + 2) { z -= 0.05; stage.style.setProperty("--pz", z.toFixed(2)); }
  };
  run(); requestAnimationFrame(run);
}
// „Gesucht ist ein Nomen. Ein Nomen ist …“
function pWaSatz(tag) {
  const a = PROFI_WA_INFO[tag]; if (!a) return "";
  return tag === "VZ" ? `Gesucht ist der zweite Teil des Verbs. ${a.erkl}` : `Gesucht ist ${a.ein} ${a.name}. ${a.erkl}`;
}
const pWaName = tag => (PROFI_WA_INFO[tag] || {}).name || "";
// Beispielwörter in Hinweisen: Ist das Beispiel das Wort der Aufgabe, nimmt Emil ein anderes (nie „… wie bei schwimmen“ bei schwimmen)
const P_BSP = [["„Straße“", "„Fuß“"], ["„Wasser“", "„Tasse“"], ["„Biene“", "„Wiese“"], ["„Brücke“", "„Decke“"], ["„Katze“", "„Mütze“"],
  ["„Bäume“ und „Baum“", "„Träume“ und „Traum“"], ["„Äpfel“ und „Apfel“", "„Bälle“ und „Ball“"], ["„fröhlich“", "„freundlich“"], ["„lustig“", "„mutig“"],
  ["„schwimmen“", "„Teller“"], ["„Tiger“ und „Igel“", "„Biber“ und „Bibel“"], ["„Haus“, „Häuser“", "„Baum“, „Bäume“"], ["„Apfel“, „Äpfel“", "„Ball“, „Bälle“"],
  ["„Vogel“, „Vater“ und „viel“", "„Vase“, „Vulkan“ und „vier“"], ["„das Lesen“", "„das Malen“"]];
const pBspAlt = m => P_BSP.reduce((x, [a, b]) => x.split(a).join(b), m);
function pOhneZiel(m, ziel) {
  if (!m) return m;
  const w = new Set(String(ziel).toLowerCase().split(/[\s.,!?]+/).filter(Boolean));
  return P_BSP.some(([a]) => m.includes(a) && a.toLowerCase().replace(/[„“]/g, "").split(/[\s,]+/).some(x => x.length > 3 && w.has(x))) ? pBspAlt(m) : m;
}
// Erklärung mit kurzer Pause vor „Vor ein Nomen passt …“ (wenn Emil davor noch etwas anderes erklärt)
const pSagP = (t, m) => pSagFolge(t, String(m).split(/(?<=[.!?])\s+(?=Vor ein Nomen|Davor passt|Denk an die Satzanfänge)/));
// „Das ist auch ein Nomen, aber hier passt ein anderes Nomen.“
function pWaAnders(tag) {
  const a = PROFI_WA_INFO[tag]; if (!a || tag === "VZ") return "";
  const anders = a.ein === "eine" ? "eine andere" : tag === "ART" ? "ein anderer" : "ein anderes";
  return `Das ist auch ${a.ein} ${a.name}, aber hier passt ${anders} ${a.name}. Lies den Satz noch einmal.`;
}
// Wortart eines Wortsteins (Nomen und Namen stehen groß da)
const pTagWort = w => /^[A-ZÄÖÜ]/.test(w) ? "N" : PROFI_WA_LEX[w.toLowerCase()] || null;

// ---------------------------------------------------------------------
//  1) Lesen und verstehen: echte kleine Geschichten, Fragen zum Text (auch Warum? und Wie fühlt sich …?)
//     Hilfe: nach zwei Fehlern wird der Satz mit der Antwort markiert, erst danach die Antwort
// ---------------------------------------------------------------------
function taskVerstehen(t, used) {
  const c = G.cfg;
  const g = pickFresh(pMitW(pStufe(PROFI_GESCHICHTEN, c.stufe)).map(x => Object.assign(x, { w: x.s[0] })), used);
  const q = pick(g.q);
  const opts = shuffle(q.a.slice());
  const intro = c.stufe === 1 ? q.f : P_MSG.verstehen.intro;
  return choiceTask(t, {
    content: `<div class="pcol"><div class="pstory${g.titel ? " ptexts" : ""}">${g.titel ? `<div class="ptitel">${esc(g.titel)}</div>` : ""}${g.s.map((x, i) => `<span class="psatz" id="psatz${i}">${esc(g.titel ? x : sentText(x))}</span>`).join(g.titel ? "" : " ")}</div>` +
      `<div class="pfrage">${esc(sentText(q.f))}</div></div>`,
    bubble: "Lies genau!", letter: null, nosay: true, hintAt: 4,
    options: opts.map(x => ({ html: esc(pCase(x)), cls: "word ptext", correct: x === q.a[0] })),
    speak: () => say(intro),
    onWrong: (o, n) => {
      if (n < 2) return P_MSG.verstehen.w1;
      const m = $("#psatz" + q.h); if (m) m.classList.add("mark");
      return P_MSG.verstehen.w2;
    },
    onRight: () => say(pick(PRAISE)),
  });
}

// ---------------------------------------------------------------------
//  2) Lückensatz – Stufe 1: Sinn, Stufe 2: richtige Form, Stufe 3: Bindewörter, Fälle, Zeiten
// ---------------------------------------------------------------------
function taskLuecke(t, used) {
  const c = G.cfg;
  const s = pickFresh(pMitW(pStufe(PROFI_LUECKEN, c.stufe)), used);
  const wort = s.l[0];
  let gesetzt = false;
  const satzHTML = s.t.split(" ").map(tok => {
    const kern = tok.replace(/[.,!?]/g, "");
    if (!gesetzt && kern === wort) { gesetzt = true; return `<span class="pgap" id="pgap">&nbsp;?&nbsp;</span>${esc(tok.slice(kern.length))}`; }
    return esc(pCase(tok));
  }).join(" ");
  const opts = shuffle(s.l.slice(0, c.n));
  return choiceTask(t, {
    content: `<div class="prow">${c.pic && s.e ? pPic(s.e) : ""}<div class="sentence">${satzHTML}</div></div>`,
    bubble: "Welches Wort passt in die Lücke?", letter: null, nosay: true, hintAt: 4,
    options: opts.map(x => ({ html: esc(pCase(x)), cls: "word" + (x.length > 7 ? " long" : ""), correct: x === wort })),
    speak: () => say("Welches Wort passt in die Lücke?"),
    onWrong: (o, n) => s.h ? (n >= 2 && s.h2 ? s.h2 : s.h) : n >= 2 ? PROFI_LUECKE_HILFE[c.stufe] : P_MSG.passtNicht,   // erst die Frage, dann (kurz) der Fall   // Stufe 2–3: gezielter Tipp (Wer? Wem? Zeit, Form)
    onRight: async () => { const g = $("#pgap"); if (g) { g.textContent = pCase(wort); g.classList.add("ok"); } await say(`${pick(PRAISE)} ${s.t}`); },
  });
}

// ---------------------------------------------------------------------
//  3) Satz bauen – jede richtige Satzstellung zählt (alt); ab Stufe 2 liest Emil den Satz nicht mehr vor.
//     Unter der nächsten Lücke steht dezent die Wortart, die dort hinpasst; bei Fehlern erklärt Emil sie.
// ---------------------------------------------------------------------
const P_KLEIN = new Set(("der die das ein eine einen einem dem den ich du er sie es wir ihr im am in ins nach mit heute morgen gestern " +
  "jeden gerne gern auf vor unser unsere unserer meine mein meiner seiner seinen ihre ihrem zum zur bei aus von für über unter mir uns gemeinsam").split(" "));
// Symbol zu einem Nomen im Satz (Hund 🐕, Kekse 🍪) – nur Wörter mit Bild; Namen und kleine Wörter bekommen keins
function pSymbol(w, i) {
  if (PROFI_SYMBOLE[w]) return PROFI_SYMBOLE[w];
  if (!/^[A-ZÄÖÜ]/.test(w) || i === 0 && !WORDS.some(x => x.w === w)) return "";
  const pl = Object.entries(PROFI_MEHRZAHL).find(([a, b]) => b === w);
  const kand = [w, pl && pl[0], w.replace(/(en|n|e|s)$/, "")].filter(Boolean);
  for (const k of kand) { const x = WORDS.find(y => y.w === k && y.e) || PROFI_STICKER.find(y => y.w === k); if (x) return x.e; }
  return "";
}
function taskSatzbau(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    const s = pickFresh(pMitW(pStufe(PROFI_SATZBAU, c.stufe)), used);
    const varianten = c.vorlesen ? [s.t] : [s.t].concat(s.alt || []);   // Stufe 1: genau der vorgelesene Satz
    const vTok = varianten.map(v => pTok(v));
    const vKey = vTok.map(ts => ts.map(x => x.toLowerCase()));
    const ende = s.t.slice(-1);
    // Anzeige eines Wortes: Namenwörter und Namen groß, alles andere klein (der Satzanfang wird beim Legen groß)
    const anzeige = w => {
      const k = w.toLowerCase();
      const mitte = vTok.flatMap(ts => ts.slice(1));
      if (mitte.includes(k)) return k;
      if (mitte.some(x => x.toLowerCase() === k)) return mitte.find(x => x.toLowerCase() === k);
      return P_KLEIN.has(k) ? k : w;
    };
    const steine = safeOrder(vTok[0].map(anzeige).concat(s.x ? [s.x] : []), x => x);
    const stage = $("#stage");
    const frage = c.vorlesen ? "Lege den Satz!" : s.x ? "Bilde aus den Wörtern einen richtigen Satz! Ein Wort gehört nicht dazu." : "Bilde aus den Wörtern einen richtigen Satz!";
    stage.innerHTML = promptHTML("", frage) + `<div class="pslots${vTok[0].length > 6 ? " eng" : ""}" id="pslots"></div><div class="ptiles" id="ptiles"></div>`;
    const gelegt = [];                                   // Schlüssel (klein) der gelegten Wörter
    let fehler = 0, busy = false;
    const passt = list => vKey.filter(v => list.every((k, i) => v[i] === k));
    // Wortart an der nächsten Stelle (aus der ersten Satzstellung, die zum bisher Gelegten passt)
    const naechsteArt = () => {
      const v = passt(gelegt.map(x => x.k))[0]; if (!v) return null;
      const vi = vKey.indexOf(v);
      return gelegt.length < v.length ? pTag(vTok[vi], gelegt.length) : null;
    };
    const zeichne = () => {
      const n = vTok[0].length, art = naechsteArt();
      const vz = passt(gelegt.map(x => x.k))[0], vt = vz ? vTok[vKey.indexOf(vz)] : vTok[0];
      const sym = i => c.stufe < 3 ? pSymbol(String(vt[i] || "").replace(/[.,!?]/g, ""), i) : "";
      $("#pslots").innerHTML = Array.from({ length: n }, (_, i) => {
        const bild = sym(i) ? `<span class="psym${/\p{Extended_Pictographic}.*\p{Extended_Pictographic}/u.test(sym(i).replace(/‍\p{Extended_Pictographic}/gu, "")) ? " zwei" : ""}">${sym(i)}</span>` : "";   // Zoo 🦒🦓: zwei Bilder kleiner
        if (i < gelegt.length) { let x = gelegt[i].shown; if (i === 0) x = capFirst(x); if (i === n - 1) x += ende; return `<div class="pslot filled">${esc(pCase(x))}</div>`; }
        return i === gelegt.length ? `<div class="pslot next">${bild}${art ? `<span class="pwahint">${esc(pWaName(art))}</span>` : ""}</div>` : `<div class="pslot">${bild}</div>`;
      }).join("");
      pPassend(stage);
    };
    zeichne();
    const els = steine.map(w => {
      const d = document.createElement("div");
      d.className = "gaze opt pword"; d.dataset.nosay = "1"; d._w = w;
      d.textContent = pCase(w);
      $("#ptiles").appendChild(d);
      return d;
    });
    confirmSetup(); pPassend(stage);
    fitText(stage);
    G.repeat = async () => { await say(c.vorlesen ? P_MSG.satzbau.lege : s.x ? P_MSG.satzbau.bilde3 : P_MSG.satzbau.bilde); if (c.vorlesen && t === G.token) say(s.t); };
    els.forEach(d => onChoose(d, async () => {
      if (busy || t !== G.token || d.classList.contains("used")) return;
      const k = d._w.toLowerCase();
      const ok = passt(gelegt.map(x => x.k).concat(k));
      if (ok.length) {
        d.classList.add("used"); els.forEach(e => e.classList.remove("hint"));
        gelegt.push({ k, shown: d._w }); fehler = 0; zeichne();
        const fertig = ok.find(v => v.length === gelegt.length);
        if (fertig) {
          busy = true; G.repeat = null; SFX.success();
          els.forEach(e => { if (!e.classList.contains("used")) e.classList.add("done"); });
          await say(`${pick(PRAISE)} ${varianten[vKey.indexOf(fertig)]}`);
          if (t === G.token) resolve(true);
        }
      } else {
        fehler++; G.errors++; SFX.wrong();
        d.classList.add("wrong"); setTimeout(() => d.classList.remove("wrong"), 500);
        if (fehler >= 4) {                                // erst beim vierten Fehler: ein passendes Wort zeigen
          const v = passt(gelegt.map(x => x.k))[0], next = v && v[gelegt.length];
          const r = els.find(e => !e.classList.contains("used") && e._w.toLowerCase() === next); if (r) r.classList.add("hint");
          say(P_MSG.satzbau.zeig);
        } else {                                          // was wird gesucht – und was bedeutet das?
          const art = naechsteArt();
          let m = art ? pWaSatz(art) : P_MSG.passtNicht;
          if (art && pTagWort(d._w) === art)              // richtige Wortart, aber ein anderes Wort
            m = s.x && k === s.x.toLowerCase() ? P_MSG.satzbau.extra : (pWaAnders(art) || m);
          pSagP(t, m);
        }
      }
    }));
    G.repeat();
  });
}

// ---------------------------------------------------------------------
//  4) Diktat – Groß- und Kleinschreibung und Satzzeichen zählen; genaue Rückmeldung (ß statt ss, ie, mm, h, tz, ck …)
//     Erst nach vier Fehlern wird die Lösung gezeigt – die eigene Antwort bleibt stehen und kann verbessert werden.
// ---------------------------------------------------------------------
const P_DREGELN = [                                     // [im richtigen Wort, so geschrieben, Hinweis]
  ["ß", "ss", "sz"], ["ß", "s", "sz"], ["ss", "ß", "ss"], ["ss", "s", "ss"], ["ie", "i", "ie"], ["ie", "ih", "ie"], ["i", "ie", "i"],
  ["ck", "k", "ck"], ["ck", "kk", "ck"], ["ck", "c", "ck"], ["k", "ck", "k"], ["tz", "z", "tz"], ["tz", "zz", "tz"], ["z", "tz", "z"],
  ["äu", "eu", "aeu"], ["äu", "oi", "aeu"], ["eu", "äu", "eu"], ["eu", "oi", "eu"], ["ä", "e", "ae"], ["e", "ä", "e"],
  ["ei", "ai", "ei"], ["pf", "f", "pf"], ["sch", "sh", "sch"], ["sch", "sc", "sch"], ["v", "f", "v"], ["v", "w", "v"],
  ["qu", "kw", "qu"], ["lich", "lig", "lich"], ["lich", "lisch", "lich"], ["ig", "ich", "ig"], ["ig", "ik", "ig"], ["ü", "u", "punkte"], ["ö", "o", "punkte"], ["ä", "a", "punkte"],
];
const pEinmal = (s, von, zu) => { const out = []; let i = s.indexOf(von); while (i >= 0) { out.push(s.slice(0, i) + zu + s.slice(i + von.length)); i = s.indexOf(von, i + 1); } return out; };
const P_VOK = "aeiouäöü", P_KONS = "bdfgklmnprstz";
// Was ist an einem einzelnen Wort falsch? (ist = geschrieben, soll = richtig)
function pWortFehler(ist, soll, anfang) {
  if (ist === soll) return null;
  const M = P_MSG.dfehl, a = ist.toLowerCase(), b = soll.toLowerCase();
  if (a === b) {
    if (ist[0] !== soll[0]) return /^[A-ZÄÖÜ]/.test(soll) ? (anfang ? M.anfangGross : M.nomenGross) : M.klein;
    return M.gk;
  }
  for (const [von, zu, m] of P_DREGELN) if (pEinmal(b, von, zu).includes(a)) {
    if (von === "ss" && zu === "ß" && /ß(?=$|[^aeiouäöü])/.test(a)) return M.ssAlt;     // Fluß, muß: alte Rechtschreibung
    return M[m];
  }
  for (let i = 0; i < b.length; i++) {
    const ch = b[i];
    if (P_KONS.includes(ch) && b[i + 1] === ch && b.slice(0, i) + b.slice(i + 1) === a) return M.doppel;
    if (P_KONS.includes(ch) && b.slice(0, i + 1) + ch + b.slice(i + 1) === a) return M.nichtDoppel;
    if (ch === "h" && i > 0 && P_VOK.includes(b[i - 1]) && b.slice(0, i) + b.slice(i + 1) === a) return M.hFehlt;
    if (P_VOK.includes(ch) && b.slice(0, i + 1) + "h" + b.slice(i + 1) === a) return M.hZuviel;
  }
  const end = { d: "t", g: "k", b: "p" }[b.slice(-1)];
  if (end && b.slice(0, -1) + end === a) {
    const pl = pVerl(soll);
    return pl ? `${M[b.slice(-1)].split(". ")[0]}. ${P_MSG.mehrzahl.sprich} die ${pl}. ${P_MSG.mehrzahl.deutlich}` : M[b.slice(-1)];   // mit Mehrzahl: nur ein „Sag dir im Kopf …“
  }
  if (/^sp/.test(b) && a === "sch" + b.slice(1)) return M.sp;
  if (/^st/.test(b) && a === "sch" + b.slice(1)) return M.st;
  if (a.length === b.length - 1 && [...b].some((_, i) => b.slice(0, i) + b.slice(i + 1) === a)) return M.fehlt;
  if (a.length === b.length + 1 && [...a].some((_, i) => a.slice(0, i) + a.slice(i + 1) === b)) return M.zuviel;
  if (a.length === b.length && [...b].some((_, i) => i < b.length - 1 && b.slice(0, i) + b[i + 1] + b[i] + b.slice(i + 2) === a)) return M.vertauscht;
  return M.falsch;
}
// Was ist am ganzen Wort/Satz falsch? -> { m: Hinweis, i: Nummer des Wortes (zum Markieren), hoeren: noch einmal vorsprechen? }
function pDiktatFehler(ist, ziel) {
  const r = pDiktatFehler1(ist, ziel), M = P_MSG.dfehl;
  if (!/\s/.test(ziel.trim())) r.m = ({ [M.fehlt]: M.wfehlt, [M.zuviel]: M.wzuviel, [M.vertauscht]: M.wvertauscht, [M.falsch]: M.wfalsch })[r.m] || r.m;
  r.m = pOhneZiel(r.m, ziel);
  return r;
}
// Sätze: alle Fehler auf einmal -> [{ m, i, hoeren }]
function pDiktatAlle(ist, ziel) {
  const M = P_MSG.dfehl;
  const tk = s => s.replace(/[.,!?]/g, " ").split(/\s+/).filter(Boolean);
  const A = tk(ist), B = tk(ziel);
  if (A.length !== B.length) return [pDiktatFehler(ist, ziel)];
  const out = [];
  for (let i = 0; i < B.length; i++) {
    const m = pWortFehler(A[i], B[i], i === 0 && /[.!?]$/.test(ziel));
    if (m) out.push({ m: pOhneZiel(m, ziel), i, hoeren: A[i].toLowerCase() !== B[i].toLowerCase() });
  }
  const zz = s => s.replace(/[^.,!?]/g, "");
  if (zz(ist) !== zz(ziel)) {
    const m = !/[.!?]$/.test(ziel) ? M.keinZeichen : ist.trim().slice(-1) !== ziel.slice(-1) ? (ziel.endsWith("?") ? M.frage : M.punkt) : M.zeichen;
    out.push({ m });
  }
  return out.length ? out : [pDiktatFehler(ist, ziel)];
}
function pDiktatFehler1(ist, ziel) {
  const M = P_MSG.dfehl;
  const tk = s => s.replace(/[.,!?]/g, " ").split(/\s+/).filter(Boolean);
  const A = tk(ist), B = tk(ziel);
  if (A.length !== B.length) {
    if (A.join("").toLowerCase() === B.join("").toLowerCase()) return { m: M.luecken };
    return { m: A.length < B.length ? M.wortFehlt : M.wortZuviel, hoeren: true };
  }
  for (let i = 0; i < B.length; i++) {
    const m = pWortFehler(A[i], B[i], i === 0 && /[.!?]$/.test(ziel));   // einzelnes Wort: kein Satzanfang
    if (m) return { m, i, hoeren: A[i].toLowerCase() !== B[i].toLowerCase() };
  }
  const zz = s => s.replace(/[^.,!?]/g, "");
  if (zz(ist) !== zz(ziel)) {
    if (!/[.!?]$/.test(ziel)) return { m: M.keinZeichen };
    if (ist.trim().slice(-1) !== ziel.slice(-1)) return { m: ziel.endsWith("?") ? M.frage : M.punkt };
    return { m: M.zeichen };
  }
  return { m: M.falsch };
}
const pOhneZeichen = x => x.replace(/[.,!?]/g, "").replace(/\s+/g, " ").trim();
function taskDiktat(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    // Einstellung "höchstens … Zeichen": die motorische Anforderung wächst nicht automatisch mit der sprachlichen
    let liste = PROFI_DIKTAT[c.stufe];
    if (S.diktatMax > 0) { const k = liste.filter(x => x.length <= S.diktatMax); liste = k.length ? k : liste.slice().sort((a, b) => a.length - b.length).slice(0, 3); }
    const ziel = pickFresh(liste.map(x => ({ w: x })), used).w;
    const istSatz = /\s/.test(ziel);
    const zTok = ziel.replace(/[.,!?]/g, "").split(/\s+/);
    const zArt = istSatz ? zTok.map((_, i) => pTag(zTok, i)) : [];
    let getippt = "", fehler = 0, busy = false, gross = false, marks = new Set(), cur = 0, ausbGesagt = false;
    const stage = $("#stage");
    // Emil, Schreibfeld und Umschalter ABC/QWERTZ in einer Zeile – nichts überlappt; die Tastatur ist in allen Stufen gleich groß
    stage.innerHTML = promptHTML(`<div class="pfield" id="pfield"></div><div class="gaze pkbswitch" id="pwortweg" data-nosay="1">⌫ Wort</div><div class="gaze pkbswitch" id="pkbswitch" data-nosay="1"></div>`, "") +
      `<div class="pinfo2"><span class="ploes" id="ploes"></span><span class="pwahint" id="pwahint"></span></div><div class="pkb" id="pkb"></div>`;
    const feld = () => {
      const f = $("#pfield"); if (!f) return;
      cur = Math.max(0, Math.min(cur, getippt.length));
      f.classList.toggle("plupe", marks.size > 0);
      if (!getippt) { f.innerHTML = `<span class="caret"></span><span class="pph">${esc(istSatz ? P_MSG.diktat.phSatz : P_MSG.diktat.phWort)}</span>`; }
      else {
        // Schreibmarke an der Stelle cur; falsche Wörter (nur bei Sätzen) sind rot und auswählbar: anschauen oder anklicken -> dort ausbessern
        const caret = `<span class="caret"></span>`;
        let html = "", pos = 0, n = -1, gesetzt = false;
        for (const p of getippt.split(/(\s+)/)) {
          if (!p) continue;
          const von = pos, bis = pos + p.length; pos = bis;
          let inner = esc(p);
          if (!gesetzt && cur >= von && cur < bis) { inner = esc(p.slice(0, cur - von)) + caret + esc(p.slice(cur - von)); gesetzt = true; }
          if (/^\s+$/.test(p)) { html += inner; continue; }
          n++;
          html += marks.has(n) ? `<span class="gaze pbad" data-nosay="1" data-bis="${bis}">${inner}</span>` : inner;
        }
        f.innerHTML = html + (gesetzt ? "" : caret);
        f.querySelectorAll(".pbad").forEach(b => onSelect(b, () => { if (busy || t !== G.token) return; cur = +b.dataset.bis; feld(); const e = [...$("#pfield").querySelectorAll(".pbad")].find(x => x.dataset.bis === b.dataset.bis); if (e) e.classList.add("pedit"); }));
      }
      f.style.fontSize = `calc(${Math.min(7, 190 / Math.max(getippt.length + 2, 14)).toFixed(2)} * var(--u))`;
      // dezenter Hinweis: welche Wortart kommt jetzt?
      const h = $("#pwahint");
      if (h) {
        const vor = getippt.slice(0, cur);
        const fertigeW = vor.trim() ? vor.trim().split(/\s+/).length - (/\s$/.test(vor) ? 0 : 1) : 0;
        const art = zArt[fertigeW];
        h.textContent = art ? `Wortart: ${pWaName(art)}` : "";
      }
    };
    // Beim Tippen verschwindet nur die Markierung des Wortes, an dem man gerade schreibt (die anderen Fehler bleiben rot)
    const wortNr = () => { const v = getippt.slice(0, cur); return v.trim() ? v.trim().split(/\s+/).length - (/\s$/.test(v) ? 0 : 1) : 0; };
    const wortZahl = () => getippt.trim() ? getippt.trim().split(/\s+/).length : 0;
    const tippe = fn => { const n0 = wortZahl(); marks.delete(wortNr()); fn(); if (wortZahl() !== n0) marks.clear(); else marks.delete(wortNr()); feld(); };
    const ins = z => { if (getippt.length >= 80) return; getippt = getippt.slice(0, cur) + z + getippt.slice(cur); cur += z.length; };
    const zurueck = () => { if (cur > 0) { getippt = getippt.slice(0, cur - 1) + getippt.slice(cur); cur--; } };
    const wortWeg = () => { const a = getippt.slice(0, cur).replace(/\s+$/, "").replace(/\S+$/, ""); getippt = a + getippt.slice(cur); cur = a.length; };
    const sag = () => say(ziel);
    const taste = (html, cls, fn) => {
      const d = document.createElement("div"); d.className = "gaze pkey " + cls; d.dataset.nosay = "1"; d.innerHTML = html;
      onSelect(d, () => { if (busy || t !== G.token) return; d.classList.remove("hit"); void d.offsetWidth; d.classList.add("hit"); fn(); });
      return d;
    };
    let tasten = [], umsch = null;
    const beschrifte = () => tasten.forEach(d => { d.innerHTML = esc(gross && d._ch !== "ß" ? d._ch.toUpperCase() : d._ch); });
    const baueTastatur = () => {
      const kb = $("#pkb"); kb.innerHTML = ""; tasten = [];
      KB_LAYOUTS[S.talkKb === "qwertz" ? "qwertz" : "abc"].forEach(r => {
        const row = document.createElement("div"); row.className = "pkrow";
        [...r].forEach(ch => {
          const satzz = ",.?".includes(ch), ende = ".?".includes(ch);
          const k = taste("", (KB_VOWELS.includes(ch) ? "vowel" : "") + (satzz ? " punct" : ""), () => tippe(() => {
            const z = satzz || ch === "ß" ? ch : gross ? ch : ch.toLowerCase();
            if (ende && cur < getippt.replace(/\s+$/, "").length) { getippt = getippt.replace(/\s+$/, ""); cur = getippt.length; }   // Punkt/Fragezeichen immer ans Satzende
            ins(z);
            if (gross) { gross = false; umsch.classList.remove("on"); beschrifte(); }
          }));
          k._ch = satzz || ch === "ß" ? ch : ch.toLowerCase();
          if (!satzz) tasten.push(k); else k.innerHTML = esc(ch);
          row.appendChild(k);
        });
        kb.appendChild(row);
      });
      const unten = document.createElement("div"); unten.className = "pkrow";
      umsch = taste("⇧ Groß", "fn" + (gross ? " on" : ""), () => { gross = !gross; umsch.classList.toggle("on", gross); beschrifte(); });
      unten.appendChild(umsch);
      unten.appendChild(taste(`<span class="spacebar"></span>`, "fn wide", () => tippe(() => { if (cur > 0 && getippt[cur - 1] !== " " && getippt[cur] !== " ") ins(" "); })));
      unten.appendChild(taste("⌫", "fn", () => tippe(zurueck)));
      unten.appendChild(taste("🔊", "fn", () => sag()));
      unten.appendChild(taste("✔️ Fertig", "fn ok", pruefen));
      kb.appendChild(unten);
      beschrifte();
      $("#pkbswitch").textContent = S.talkKb === "qwertz" ? "ABC" : "QWERTZ";
      fitText && fitText(stage);
    };
    onSelect($("#pwortweg"), () => { if (busy || t !== G.token) return; tippe(wortWeg); });
    onSelect($("#pkbswitch"), () => { if (busy || t !== G.token) return; S.talkKb = S.talkKb === "qwertz" ? "abc" : "qwertz"; saveS(); baueTastatur(); });
    baueTastatur(); feld();
    G.repeat = async () => { await say(istSatz ? P_MSG.diktat.satz : P_MSG.diktat.wort); if (t === G.token) sag(); };
    async function pruefen() {
      const ist = getippt.replace(/\s+/g, " ").trim();
      if (!ist) { say(P_MSG.diktat.leer); return; }
      if (ist === ziel) {
        busy = true; G.repeat = null; SFX.success(); marks.clear(); feld();
        $("#pfield").classList.add("ok");
        await say(pick(PRAISE));
        if (t === G.token) resolve(true);
        return;
      }
      fehler++; G.errors++; SFX.wrong();
      $("#pfield").classList.add("wrong"); setTimeout(() => $("#pfield") && $("#pfield").classList.remove("wrong"), 500);
      // Sätze: alle Fehler auf einmal zeigen und ansagen; einzelne Wörter: nur der Hinweis, keine Markierung
      const D = P_MSG.dfehl;
      const liste = istSatz ? pDiktatAlle(ist, ziel) : [pDiktatFehler(ist, ziel)];
      marks = new Set(istSatz ? liste.filter(f => f.i != null).map(f => f.i) : []);
      if (liste.some(f => f.m === D.punkt || f.m === D.frage || f.m === D.zeichen)) { getippt = getippt.replace(/\s+$/, ""); cur = getippt.length; }   // Satzzeichen fehlt: Schreibmarke ans Ende
      feld();
      const msgs = liste.length > 1 ? [D.mehrere, ...new Set(liste.map(f => f.m.replace(/^Fast! /, "")))] : [liste[0].m];
      const hoeren = liste.some(f => f.hoeren);
      if (fehler < 4) {
        await pSagFolge(t, msgs);
        if (marks.size && !ausbGesagt && t === G.token) { ausbGesagt = true; await say(marks.size > 1 ? P_MSG.diktat.ausbessernM : P_MSG.diktat.ausbessern); }
        if (hoeren && t === G.token) { await say(P_MSG.diktat.nochmal); if (t === G.token) sag(); }
      } else if (fehler < 7) {
        $("#ploes").textContent = pCase(ziel);              // ab dem vierten Fehler: Lösung zeigen, eigene Antwort bleibt stehen
        await pSagFolge(t, msgs);
        if (fehler === 4 && t === G.token) say(P_MSG.diktat.zeigen);
      } else {
        busy = true; G.repeat = null; marks.clear();
        getippt = ziel; cur = ziel.length; feld();
        await say(`${P_MSG.diktat.loesung} ${ziel}`);
        if (t === G.token) resolve(true);
      }
    }
    G.repeat();
  });
}

// ---------------------------------------------------------------------
//  5) Buchstaben-Detektiv: fehlende Buchstabengruppe einsetzen (Gesch?nk -> sch)
//     Stufe 1 mit Bild, ab Stufe 2 schwierigere Wörter ohne Bild (Emil sagt das Wort – auch nach Fehlern noch einmal)
// ---------------------------------------------------------------------
let P_ECHT = null;
function pEchteWoerter() {
  if (P_ECHT) return P_ECHT;
  P_ECHT = new Set();
  const add = w => String(w).split(/[\s,.!?]+/).forEach(x => x && P_ECHT.add(x.toLowerCase()));
  WORDS.forEach(x => add(x.w)); PROFI_WOERTER.forEach(add); [1, 2, 3].forEach(k => PROFI_DIKTAT[k].forEach(add));
  PROFI_VERBEN.forEach(add); PROFI_ADJEKTIVE.forEach(add); PROFI_ARTIKEL.forEach(x => add(x.w)); PROFI_NOMEN_BEGRIFFE.forEach(add);
  Object.entries(PROFI_MEHRZAHL).forEach(([a, b]) => { add(a); add(b); }); PROFI_MEHRZAHL_SCHWER.forEach(x => { add(x.w); add(x.m); });
  ["beine", "leise", "reise", "weise", "kiste"].forEach(add);
  return P_ECHT;
}
// alle Stellen im Wort, an denen eine Rechtschreib-Gruppe vorkommt (bis zur Stufe)
function pLauteKandidaten(stufe, liste) {
  const out = [];
  const gruppen = PROFI_LAUTE.filter(g => g.stufe <= stufe);
  liste.forEach(w => {
    if (/[- ]/.test(w.w)) return;
    const lw = w.w.toLowerCase();
    gruppen.forEach(g => {
      const m = new RegExp(g.re).exec(lw);
      if (!m) return;
      let richtig = m[0], falsch = g.f;
      if (g.id === "doppel") { const c = richtig[0]; falsch = [c, c + "h"]; }
      if (g.id === "dehnung") { const v = m[1]; falsch = [v, v + v]; }
      // keine falsche Option, die ein anderes echtes Wort ergibt (Biene -> Beine)
      falsch = falsch.filter(f => !pEchteWoerter().has((lw.slice(0, m.index) + f + lw.slice(m.index + richtig.length))));
      if (!falsch.length) return;
      out.push({ w, g, i: m.index, richtig, falsch });
    });
  });
  return out;
}
// Mehrzahl (für die Auslautverhärtung: Hund -> viele Hunde)
const pVerl = w => PROFI_MEHRZAHL[w] || ((PROFI_MEHRZAHL_SCHWER.find(x => x.w === w) || {}).m);
function taskLaute(t, used) {
  const c = G.cfg;
  const liste = c.pool === "bild" ? WORDS : PROFI_WOERTER.map(w => ({ w }));
  let kand = pLauteKandidaten(G.level, liste);
  const neu = kand.filter(k => k.g.stufe === G.level);
  if (neu.length >= 4 && Math.random() < 0.6) kand = neu;
  const k = pickFresh(kand.map(x => ({ w: x.w.w, _k: x })), used)._k;
  const w = k.w, gross = k.i === 0;
  const zeig = x => pCase(gross ? capFirst(x) : x);
  const vor = w.w.slice(0, k.i), nach = w.w.slice(k.i + k.richtig.length);
  const opts = shuffle([k.richtig, ...shuffle(k.falsch).slice(0, c.n - 1)]);
  // Strategie statt nur der Lösung: Mehrzahl bilden (Auslaut), Regel, Merkwort
  const pl = k.g.verl && pVerl(w.w);
  const tipp = pl ? `${P_MSG.mehrzahl.unklar} ${P_MSG.mehrzahl.sprich} die ${pl}. ${P_MSG.mehrzahl.deutlich}` : pOhneZiel(k.g.tipp, w.w);
  return choiceTask(t, {
    content: `<div class="prow">${c.pool === "bild" ? pPic(w.e) : ""}<div class="bigword">${esc(pCase(vor))}<span class="pgap" id="pgap">&nbsp;?&nbsp;</span>${esc(pCase(nach))}</div></div>`,
    bubble: "Welche Buchstaben fehlen?", letter: null, nosay: true, hintAt: 4,
    options: opts.map(x => ({ html: esc(zeig(x)), val: x, cls: "word", correct: x === k.richtig })),
    speak: () => say(`Welche Buchstaben fehlen? ${w.w}.`),
    onWrong: (o, n) => {
      const alt = k.richtig === "ss" && o.val === "ß" && !/^[aeiouäöü]/i.test(nach);   // Fluß: früher richtig
      const m = alt ? P_MSG.alt : n >= 2 ? tipp : P_MSG.passtNicht;
      return `${m} ${P_MSG.hoerNoch} ${w.w}.`;                              // das Wort noch einmal hören
    },
    onRight: async () => { const p = $("#pgap"); if (p) { p.textContent = zeig(k.richtig); p.classList.add("ok"); } await say(`${pick(PRAISE)} ${w.w}.`); },
  });
}

// ---------------------------------------------------------------------
//  6) Richtig geschrieben? – falsche Schreibweisen werden erzeugt, aber nie ein echtes Wort
//     und nie zwei Antworten, die gleich aussehen
// ---------------------------------------------------------------------
const P_FEHLER = [
  w => w.replace("ie", "i"), w => w.replace("ie", "ih"), w => w.replace("ei", "ai"), w => w.replace("eu", "oi"),
  w => w.replace("äu", "eu"), w => w.replace("ck", "k"), w => w.replace("ck", "kk"), w => w.replace("tz", "z"),
  w => w.replace("ß", "s"), w => w.replace("ß", "ss"), w => w.replace("ss", "s"), w => w.replace(/([bdfglmnprt])\1/, "$1"),
  w => w.replace("sch", "sh"), w => w.replace("pf", "f"), w => w.replace("ä", "e"), w => w.replace("ü", "ie"),
  w => w.replace(/d$/, "t"), w => w.replace(/t$/, "d"), w => w.replace(/g$/, "k"), w => w.replace(/b$/, "p"),
  w => w.replace(/h(?=[lmnr])/, ""), w => w.replace("chs", "x"), w => w.replace(/^V/, "F"),
  w => w.replace(/^(.[^aeiouäöü]*[aeiouäöü])([bdfgklmnprt])(?=[aeiouäöü])/i, "$1$2$2"),   // Mitlaut verdoppelt (Hase -> Hasse)
  w => w.replace(/^(.[^aeiouäöü]*[aeiou])(?=[^aeiouäöüh])/i, "$1h"),                       // Dehnungs-h dazu (Brot -> Broht)
];
let P_LEX = null;                                        // alle bekannten Wörter (klein) – eine "falsche" Schreibweise darf keins davon sein
function pLexikon() {
  if (P_LEX) return P_LEX;
  const L = new Set();
  const add = x => String(x).split(/[\s,.!?;:–-]+/).forEach(w => { if (w) L.add(w.toLowerCase()); });
  WORDS.forEach(w => add(w.w));
  if (typeof STICKER_WORDS === "object") Object.values(STICKER_WORDS).forEach(d => add(typeof d === "string" ? d : d.w));
  if (typeof TALK_VOCAB === "string") add(TALK_VOCAB);
  PROFI_WOERTER.forEach(add); PROFI_VERBEN.forEach(add); PROFI_ADJEKTIVE.forEach(add);
  Object.entries(PROFI_MEHRZAHL).forEach(([a, b]) => { add(a); add(b); });
  PROFI_MEHRZAHL_SCHWER.forEach(x => { add(x.w); add(x.m); }); PROFI_ARTIKEL.forEach(x => add(x.w));
  PROFI_LUECKEN.forEach(x => { add(x.t); x.l.forEach(add); }); PROFI_SATZBAU.forEach(x => add(x.t));
  PROFI_GROSS.forEach(x => add(x.t)); PROFI_GESCHICHTEN.forEach(x => x.s.forEach(add));
  Object.values(PROFI_DIKTAT).forEach(l => l.forEach(add));
  return (P_LEX = L);
}
// Richtig geschrieben?: Was ist an der gewählten Schreibweise falsch? (Regel statt Lösung; sonst allgemeiner Tipp)
function pRichtigTipp(ist, soll, n, sagen) {
  const M = P_MSG.dfehl, R = P_MSG.richtig;
  let m = ist ? pWortFehler(ist, soll, false) : null;
  m = ({ [M.fehlt]: M.wfehlt, [M.zuviel]: M.wzuviel, [M.vertauscht]: M.wvertauscht })[m] || m;
  if (!m || m === M.falsch) m = n >= 2 ? R.vergleich : R.w1;
  else m = `${R.nicht} ${pOhneZiel(m, soll)}`;
  return sagen ? `${m} ${P_MSG.hoerNoch} ${soll}.` : m;
}
function taskRichtig(t, used) {
  const c = G.cfg;
  const pool = c.pool === "bild" ? WORDS.filter(w => !/[- ]/.test(w.w) && w.w.length >= 3) : PROFI_WOERTER.map(w => ({ w }));
  const zeig = x => S.letterCase === "upper" ? pUpper(x) : S.letterCase === "lower" ? x.toLowerCase() : x;
  const lex = pLexikon();
  let w, falsch = [];
  for (let n = 0; n < 40; n++) {
    w = pickFresh(pool, used);
    const gesehen = new Set([zeig(w.w)]);
    const v = [];
    const nimm = x => { if (!x || x === w.w || lex.has(x.toLowerCase()) && x.toLowerCase() !== w.w.toLowerCase()) return;
      const z = zeig(x); if (gesehen.has(z)) return; gesehen.add(z); v.push(x); };
    shuffle(P_FEHLER).forEach(f => nimm(f(w.w)));
    if (c.gross && S.letterCase === "mixed") { const k = w.w.toLowerCase(); if (zeig(k) !== zeig(w.w)) v.unshift(k); }   // Stufe 3: Großschreibung
    falsch = v.slice(0, c.n - 1);
    if (falsch.length >= c.n - 1) break;
  }
  const opts = shuffle([w.w, ...falsch]);
  // unterscheiden sich zwei Antworten nur durch ß und ss? Dann erklärt Emil, warum (alte Schreibweise, langer/kurzer Selbstlaut)
  const ssGleich = x => x !== w.w && x.replace(/ß/g, "ss") === w.w.replace(/ß/g, "ss");
  const zwilling = falsch.find(ssGleich);
  const ssErkl = pOhneZiel(!zwilling ? "" : /ß/.test(w.w) ? P_MSG.ssLang : /ß(?=$|[^aeiouäöü])/.test(zwilling) ? P_MSG.ssNeu : P_MSG.ssKurz, w.w);
  return choiceTask(t, {
    content: c.pool === "bild" ? pPic(w.e) : "",
    bubble: "Welches Wort ist richtig geschrieben?", letter: null, nosay: true, hintAt: 4,
    options: opts.map(x => ({ html: esc(zeig(x)), val: x, cls: "word" + (x.length > 7 ? " long" : ""), correct: x === w.w })),
    speak: () => c.sagen ? say(`Welches Wort ist richtig geschrieben? ${w.w}.`) : say("Welches Wort ist richtig geschrieben?"),
    onWrong: (o, n) => o.val && o.val.toLowerCase() === w.w.toLowerCase() ? P_MSG.richtig.gk     // nur Groß/klein falsch
      : o.val && o.val === zwilling ? ssErkl                                                       // nur ß/ss anders
      : pRichtigTipp(o.val, w.w, n, c.sagen),
    onRight: () => say(`${pick(PRAISE)} ${w.w}.${ssErkl ? " " + ssErkl : ""}`),
  });
}

// ---------------------------------------------------------------------
//  7) Groß oder klein – alle Wörter finden, die man großschreibt. Bei Fehlern sagt Emil, warum man das Wort klein schreibt.
//     Stufe 3: zwei Sätze, auch Satzanfänge und Namenwörter aus Tunwörtern (beim Schwimmen)
// ---------------------------------------------------------------------
function taskGross(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    const s = pickFresh(pMitW(pStufe(PROFI_GROSS, c.stufe)), used);
    const toks = s.t.split(" ");
    const anfang = toks.map((x, i) => i === 0 || /[.!?]$/.test(toks[i - 1]));
    const gross = new Set(toks.map((x, i) => /^[A-ZÄÖÜ]/.test(x) && (!anfang[i] || c.stufe === 3 || i > 0) ? i : -1).filter(i => i >= 0));
    const fest = i => i === 0 && c.stufe < 3;            // Stufe 1–2: der Satzanfang steht schon richtig da
    if (c.stufe < 3) gross.delete(0);
    const frage = c.stufe === 3 ? P_MSG.gross.frage3 : "Welche Wörter schreibt man groß?";
    const stage = $("#stage");
    stage.innerHTML = promptHTML("", frage) + `<div class="pchips" id="pchips"></div>`;
    let gefunden = 0, fehler = 0, busy = false;
    const els = toks.map((x, i) => {
      const d = document.createElement("div");
      d.className = fest(i) ? "pchip fix ok" : "gaze opt pchip";
      d.dataset.nosay = "1"; d._i = i;
      d.textContent = fest(i) ? x : x.toLowerCase();
      $("#pchips").appendChild(d);
      if (!fest(i)) onChoose(d, async () => {
        if (busy || t !== G.token || d.classList.contains("ok")) return;
        if (gross.has(i)) {
          d.classList.add("ok"); d.classList.remove("hint"); d.textContent = x; gefunden++;
          if (gefunden >= gross.size) {
            busy = true; G.repeat = null; SFX.success();
            await say(pick(PRAISE));
            if (t === G.token) resolve(true);
          } else SFX.tick ? SFX.tick() : null;
        } else {
          fehler++; G.errors++; SFX.wrong();
          d.classList.add("wrong"); setTimeout(() => d.classList.remove("wrong"), 500);
          // warum klein? – nach der Wortart
          const tag = pTag(toks, i, anfang[i]);
          let m = P_MSG.klein[tag] || P_MSG.klein.X;
          if (tag === "V" && c.stufe === 3) m += " " + P_MSG.klein.verbNomen;
          if (fehler >= 4) { const r = els.find(e => gross.has(e._i) && !e.classList.contains("ok")); if (r) r.classList.add("hint"); m += " " + P_MSG.klein.zeig; }
          else if (fehler >= 2) m += " " + (c.stufe === 3 ? P_MSG.klein.tipp3 : P_MSG.klein.tipp);
          pSagP(t, pOhneZiel(m, s.t));
        }
      });
      return d;
    });
    confirmSetup(); pPassend(stage);
    G.repeat = () => say(frage);
    say(c.stufe === 3 && G.taskNo > 0 ? "Welche Wörter schreibt man groß?" : frage);   // Stufe 3: der Hinweis auf die Satzanfänge beim ersten Satz
  });
}

// ---------------------------------------------------------------------
//  8) der, die, das – Stufe 1 mit Bild, Stufe 2 nur das Wort, Stufe 3 schwierigere Wörter (-ung, -chen …)
// ---------------------------------------------------------------------
// Nomen, deren Mehrzahl gleich aussieht: das Bärchen – die Bärchen, das Kinderzimmer – die Kinderzimmer
const P_GLEICH_ENDE = ["chen", "lein", "zimmer", "fenster", "messer", "koffer", "lehrer", "teller", "löffel", "kuchen", "wagen", "eimer",
  "schlüssel", "computer", "kissen", "becher", "spiegel", "pinsel", "würfel", "zettel", "schüler", "maler", "bäcker", "fahrer"];
function pMzGleich(w) {
  if (w.g === "die") return false;
  const m = PROFI_MEHRZAHL[w.w] || (PROFI_MEHRZAHL_SCHWER.find(x => x.w === w.w) || {}).m;
  if (m) return m === w.w;
  const l = w.w.toLowerCase();
  return P_GLEICH_ENDE.some(e => l.endsWith(e));
}
function taskArtikel(t, used) {
  const c = G.cfg;
  const pool = c.pool === "bild" ? WORDS.filter(x => !x.pl && !/[- ]/.test(x.w) && !PROFI_ARTIKEL_NICHT.includes(x.w)) : PROFI_ARTIKEL;
  const w = pickFresh(pNachArt(pool, x => x.g), used);
  pAntwMerken(w.g);
  // gezielte Hilfe: die Regel, die zum Wort passt
  const AR = P_MSG.artikel;
  const regel = /(ung|heit|keit|schaft)$/.test(w.w) ? AR.regelDie : /(chen|lein)$/.test(w.w) ? AR.regelDas
    : w.teil ? `${AR.teil} ${w.teil}.` : AR.kopf;
  const zwei = pMzGleich(w);                             // das Bärchen – die Bärchen: beides möglich
  return choiceTask(t, {
    content: `<div class="prow">${c.pic ? pPic(w.e) : ""}<div class="bigword"><span class="pgap" id="pgap">&nbsp;?&nbsp;</span> ${esc(pCase(w.w))}</div></div>`,
    bubble: "Welcher Artikel passt?", letter: null, hintAt: 4,
    fest: true, options: ["der", "die", "das"].map(a => ({ html: esc(pCase(a)), say: a, cls: "word pgen-" + a, correct: a === w.g || (zwei && a === "die") })),
    speak: () => say("Welcher Artikel passt?"),
    onWrong: (o, n) => n >= 2 ? regel : P_MSG.passtNicht,
    onRight: async d => {
      const a = d && d._opt ? d._opt.say : w.g, mehr = zwei && a === "die";
      const g = $("#pgap"); if (g) { g.textContent = pCase(a); g.classList.add("ok"); }
      const A = P_MSG.artikel;
      if (mehr) await pSagFolge(t, [`${A.auch} die ${w.w}.`, `${A.einer} ${w.g} ${w.w}.`]);
      else await pSagFolge(t, [`${pick(PRAISE)} ${w.g} ${w.w}.`].concat(zwei ? [`${A.mehrere} die ${w.w}.`] : []));
    },
  });
}

// ---------------------------------------------------------------------
//  9) Einzahl – Mehrzahl – Stufe 1 mit Bild und Ansage, Stufe 2 ohne, Stufe 3 schwierige Formen
// ---------------------------------------------------------------------
function pUmlaut(x) {
  const end = (x.match(/(chen|lein|el|er|en|e)$/) || [""])[0], st = x.slice(0, x.length - end.length);
  const m = st.match(/([aeiouyäöü]+)[^aeiouyäöü]*$/i);
  if (!m) return x;
  const v = m[1], i = m.index, map = { a: "ä", o: "ö", u: "ü", A: "Ä", O: "Ö", U: "Ü", au: "äu", Au: "Äu" };
  if (!map[v]) return x;                                  // eu, ei, ie, oo … bekommen keinen Umlaut
  return st.slice(0, i) + map[v] + st.slice(i + v.length) + end;
}
// Art der Mehrzahlbildung: regel (-n, -en, -e, -s), umlaut (Umlaut oder -er), besonders (gleich bleibend …)
function pMzArt(sg, pl) {
  if (pl === sg) return "besonders";
  if ((/[äöü]/.test(pl) && !/[äöü]/.test(sg)) || (/er$/.test(pl) && !/er$/.test(sg))) return "umlaut";
  if (pl.startsWith(sg) && /^(n|en|e|s)$/.test(pl.slice(sg.length))) return "regel";
  return "besonders";
}
// Falsche Mehrzahl-Formen möglichst verschieden: andere Endungen, mit und ohne Umlaut gemischt
// (nicht „Häuse, Häusen, Häuser“ – höchstens eine weitere Form mit Umlaut, wenn die Lösung einen hat)
const P_MZ_ECHT = ["busen", "ringer", "schlosser", "glaser", "fischer", "bauer", "manner", "kinde", "bucher", "hasen", "rosen"];
function pMzFalsch(b, richtig, n) {
  // Umlaut nur, wenn der Selbstlaut nicht am Wortende steht (nicht „Autö“)
  const umlz = x => (x.match(/[äöüÄÖÜ]/g) || []).length, rU = umlz(richtig) > umlz(b);
  // erfundener Umlaut nur bei kurzen Wörtern (nicht „Elefänten“)
  const silben = (b.match(/[aeiouyäöü]+/gi) || []).length;
  const U = rU || silben <= 2 && /[aou][^aeiouäöü]+$/i.test(b) ? pUmlaut(b) : b, hatU = U !== b;
  const sufs = /e$/.test(b) ? ["n", "s", "r", "", "ns"] : /en$/.test(b) ? ["s", "e", ""] : /(el|er)$/.test(b) ? ["n", "s", "e", "", "en"]
    : /[aiouy]$/.test(b) ? ["s", "n", "en", ""] : ["e", "en", "er", "s", ""];
  const lex0 = pLexikon(), stamm = rU ? U : b;
  // keine echten anderen Wörter (Busen, Ringer, Schlosser …) und kein „Kekss“
  const lex = { has: x => lex0.has(x) || P_MZ_ECHT.includes(x) || /(s|ß|x|z|sch)s$/.test(x) };
  const rSuf = richtig.toLowerCase().startsWith(stamm.toLowerCase()) ? richtig.slice(stamm.length) : null;
  const gut = x => x !== richtig && (x === b || !lex.has(x.toLowerCase()));
  // gleiche Endung wie die Lösung, aber Umlaut anders (Hauser / Hünde) – dann verschiedene Endungen ohne Umlaut
  const plain = [...new Set((rU && rSuf != null ? [b + rSuf] : []).concat(shuffle(sufs).map(x => b + x)))].filter(gut);
  const uml = !hatU ? [] : [...new Set((!rU && rSuf != null ? [U + rSuf] : []).concat(shuffle(sufs).map(x => U + x)))].filter(gut);
  const out = uml.slice(0, 1);                         // höchstens eine (weitere) Form mit Umlaut
  for (const x of plain.concat(uml.slice(1))) { if (out.length >= n) break; if (!out.includes(x)) out.push(x); }
  return shuffle(out);
}
// Tipp: Wie wird die Mehrzahl gebildet? (Endung, Umlaut) – einz: umgekehrt (Einzahl gesucht)
const P_UML = [["äu", "au"], ["ä", "a"], ["ö", "o"], ["ü", "u"]];
const P_SUF = { n: "ein n", e: "ein e", s: "ein s", en: "e und n", er: "e und r" };
const P_UML_NAME = { äu: "ä und u", au: "a und u", ä: "ä", a: "a", ö: "ö", o: "o", ü: "ü", u: "u" };
function pMzBildung(sg, pl) {
  if (sg === pl) return { gleich: true };
  sg = sg.toLowerCase(); pl = pl.toLowerCase();
  const L = sg.slice(-1);                                // Bus – Busse, Lehrerin – Lehrerinnen
  for (const suf of ["en", "e"]) if (pl === sg + L + suf && "sn".includes(L)) return { dop: L, suf };
  for (const suf of ["en", "er", "n", "e", "s", ""]) {
    if (!pl.endsWith(suf)) continue;
    const stamm = pl.slice(0, pl.length - suf.length);
    if (stamm === sg) return { suf };
    for (const [u, v] of P_UML) {
      const i = stamm.lastIndexOf(u);
      if (i >= 0 && stamm.slice(0, i) + v + stamm.slice(i + u.length) === sg) return { suf, u, v };
    }
  }
  return {};
}
function pMzSatz(b, einz) {
  const M = P_MSG.mehrzahl;
  if (b.gleich) return M.gleich;
  if (b.suf == null) return M.merke;
  if (b.dop) return einz ? `Für die Einzahl fällt am Ende ${P_SUF[b.suf]} weg, und aus Doppel-${b.dop} wird ein ${b.dop}.`
    : `Der letzte Buchstabe wird verdoppelt: Doppel-${b.dop}. Dann kommt ${P_SUF[b.suf]} dazu.`;
  const s = b.suf ? P_SUF[b.suf] : "", u = b.u ? P_UML_NAME[b.u] : "", v = b.v ? P_UML_NAME[b.v] : "";
  if (!einz) return b.u ? (s ? `Aus ${v} wird ${u}, und am Ende kommt ${s} dazu.` : `Aus ${v} wird ${u}.`) : `Am Ende kommt ${s} dazu.`;
  return b.u ? (s ? `Für die Einzahl wird aus ${u} wieder ${v}, und am Ende fällt ${s} weg.` : `Für die Einzahl wird aus ${u} wieder ${v}.`)
    : `Für die Einzahl fällt am Ende ${s} weg.`;
}
// alle möglichen Tipps (für die Tondateien)
function pMzAlleTipps() {
  const out = [];
  [false, true].forEach(einz => ["", ...Object.keys(P_SUF)].forEach(suf => [null, ...P_UML].forEach(p => {
    if (!suf && !p) return;
    out.push(pMzSatz(p ? { suf, u: p[0], v: p[1] } : { suf }, einz));
  })));
  ["s", "n"].forEach(dop => ["e", "en"].forEach(suf => [false, true].forEach(einz => out.push(pMzSatz({ dop, suf }, einz)))));
  return out;
}
function taskMehrzahl(t, used) {
  const c = G.cfg;
  const alle = WORDS.filter(x => PROFI_MEHRZAHL[x.w]).map(x => ({ w: x.w, g: x.g, e: x.e, m: PROFI_MEHRZAHL[x.w] }));
  let pool = alle.filter(x => pMzArt(x.w, x.m) === c.art);
  if (c.art !== "regel" && Math.random() < 0.3) pool = alle.filter(x => pMzArt(x.w, x.m) === (c.art === "umlaut" ? "regel" : "umlaut"));   // Abwechslung
  if (c.art === "besonders") pool = pool.concat(PROFI_MEHRZAHL_SCHWER.filter(x => !pool.some(p => p.w === x.w)));
  const mzArt = x => { const b = pMzBildung(x.w, x.m); return b.gleich ? "gleich" : (b.u ? "U" : "") + (b.dop ? "d" : "") + (b.suf == null ? "?" : b.suf); };
  const w = pickFresh(pNachArt(pool, mzArt), used);
  pAntwMerken(mzArt(w));
  const umgekehrt = c.art === "besonders" && Math.random() < 0.4;       // Stufe 3: die Mäuse – eine …?
  const richtig = umgekehrt ? w.w : w.m;
  let falsch;
  if (umgekehrt) {
    const m = w.m, ent = x => x.replace("äu", "au").replace("ä", "a").replace("ö", "o").replace("ü", "u");
    falsch = shuffle([...new Set([m, ent(m), m.replace(/(e|en|er|n|s)$/, ""), ent(m).replace(/(e|en|er|n|s)$/, ""), w.w + (/e$/.test(w.w) ? "n" : "e")])]
      .filter(x => x && x !== w.w)).slice(0, c.n - 1);
  } else falsch = pMzFalsch(w.w, w.m, c.n - 1);
  const opts = shuffle([richtig, ...falsch]);
  const bilder = c.pic ? `<div class="pmz"><span>${w.e}</span><span class="pfeil">➜</span><span class="viele">${w.e}${w.e}${w.e}</span></div>` : "";
  const zeile = umgekehrt ? `${esc(pCase(`die ${w.m}`))} – ${esc(pCase(w.g))} <span class="pgap" id="pgap">&nbsp;?&nbsp;</span>`
    : `${esc(pCase(`${w.g} ${w.w}`))} – ${esc(pCase("die"))} <span class="pgap" id="pgap">&nbsp;?&nbsp;</span>`;
  const frage = umgekehrt ? "Wie heißt die Einzahl?" : "Wie heißt die Mehrzahl?";
  return choiceTask(t, {
    content: `<div class="pcol">${bilder}<div class="sentence">${zeile}</div></div>`,
    bubble: frage, letter: null, nosay: true, hintAt: 4,
    options: opts.map(x => ({ html: esc(pCase(x)), cls: "word" + (x.length > 7 ? " long" : ""), correct: x === richtig })),
    speak: () => {
      const auf = !c.sagen ? [] : [umgekehrt ? "" : w.g === "die" ? `Eine ${w.w}, mehrere …?` : `${capFirst(w.g)} ${w.w}, die …?`].filter(Boolean);
      return pSagFolge(t, (!c.sagen || G.taskNo === 0 ? [frage] : []).concat(auf));
    },
    onWrong: (o, n) => n >= 2 ? pMzSatz(pMzBildung(w.w, w.m), umgekehrt) : (umgekehrt ? P_MSG.mehrzahl.nichtEinz : P_MSG.mehrzahl.nicht),
    onRight: async () => { const g = $("#pgap"); if (g) { g.textContent = pCase(richtig); g.classList.add("ok"); }
      await say(umgekehrt ? `${pick(PRAISE)} ${w.g === "die" ? "Eine" : capFirst(w.g)} ${w.w}.` : `${pick(PRAISE)} ${w.g === "die" ? "Mehrere" : "Die"} ${w.m}.`); },
  });
}

// ---------------------------------------------------------------------
//  10) Wortarten – Stufe 1: einzelnes Wort, Stufe 2: in GROSSBUCHSTABEN (die Großschreibung verrät nichts),
//      Stufe 3: ein Wort im Satz bestimmen (auch das Laufen, das Grün). Antworten mit deutschem und Fachbegriff.
// ---------------------------------------------------------------------
// Stufe 3: Warum ist das ein Nomen? – weil ein Artikel davor steht (das Laufen, beim Lesen = bei dem Lesen)
const pWaWarum = s => !s.vor ? "" : s.vor === "beim" ? `${s.w} ist hier ein Nomen. „Beim“ heißt „bei dem“, und „dem“ ist ein Artikel.`
  : `${s.w} ist hier ein Nomen, weil der Artikel „${s.vor}“ davor steht.`;
// Warum ist die Antwort richtig? (Probe: Artikel davor / Wie ist …? / Was tut …?)
function pWaErkl(artId, wort, s) {
  const M = P_MSG.wortart;
  if (artId === "nomen") {
    if (s && s.vor) return pWaWarum(s);
    const g = PROFI_NOMEN_ARTIKEL[wort] || (WORDS.find(x => x.w === wort) || {}).g;
    return g ? `${M.nomen} ${g} ${wort}.` : "";
  }
  const sv = P_SV[wort.toLowerCase()];
  if (s && sv && wort.toLowerCase() !== sv) return `„${wort}“ ${M.kommtVon[sv]} ${M.sv[sv]}`;   // „sind“ kommt von „sein“ …
  if (sv) return M.sv[sv];
  if (s) return s.f ? `${M.frag} ${s.f}` : "";
  return pWaWortSatz(artId, wort);
}
// sein, werden, bleiben, heißen (auch gebeugt im Satz)
const P_SV = { sein: "sein", bin: "sein", bist: "sein", ist: "sein", sind: "sein", seid: "sein", war: "sein", waren: "sein",
  werden: "werden", werde: "werden", wirst: "werden", wird: "werden", wurde: "werden", bleiben: "bleiben", heißen: "heißen" };
// Das Wort steht in einem ruhigen Satz – allein gesprochen klingt „traurig“ traurig und „müde“ müde
const pWaWortSatz = (artId, w) => artId === "adj" ? `Das Wort „${w}“ sagt, wie jemand oder etwas ist.` : `Das Wort „${w}“ sagt, was jemand tut.`;
const pWaNennen = w => `Das Wort heißt „${w}“.`;
// Abwechslung: Welche Art von Antwort ist diesmal richtig? Nie dreimal hintereinander dieselbe,
// und was in dieser Runde seltener dran war, kommt eher (der/die/das, Wortarten, Mehrzahl-Endungen)
function pAbwechslung(kats) {
  kats = [...new Set(kats)];
  const h = G.pAntw && G.pAntw.game === G.game && G.taskNo > 0 ? G.pAntw.h : [];
  G.pAntw = { game: G.game, h };
  let ok = kats.filter(k => !(h.length >= 2 && h[h.length - 1] === k && h[h.length - 2] === k));
  if (!ok.length) ok = kats;
  const n = k => h.filter(x => x === k).length, min = Math.min(...ok.map(n));
  const gew = ok.map(k => 1 / (1 + 3 * (n(k) - min)) * (h[h.length - 1] === k ? 0.5 : 1));
  let r = Math.random() * gew.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ok.length; i++) { r -= gew[i]; if (r <= 0) return ok[i]; }
  return ok[ok.length - 1];
}
const pAntwMerken = k => { if (G.pAntw) G.pAntw.h.push(k); };
// Pool nach Antwort-Art filtern (leer -> alles)
function pNachArt(pool, artVon) {
  const k = pAbwechslung(pool.map(artVon));
  const f = pool.filter(x => artVon(x) === k);
  return f.length ? f : pool;
}
// mehrere Sätze nacheinander, mit kurzer Pause dazwischen (gut verständlich)
async function pSagFolge(t, teile, pause = 450) {
  for (let i = 0; i < teile.length; i++) {
    if (t !== G.token) return;
    if (i) await sleep(pause);
    if (t !== G.token) return;
    await say(teile[i]);
  }
}
function taskWortart(t, used) {
  const c = G.cfg;
  let wort, artId, inhalt, frage, warum = "", satz = null;
  if (c.satz) {
    const s = pickFresh(pNachArt(pMitW(PROFI_WORTART_SAETZE), x => x.a), used);
    wort = s.w; artId = s.a; warum = pWaWarum(s); satz = s;
    let gesetzt = false;
    inhalt = `<div class="pcol"><div class="sentence">${s.t.split(" ").map(tok => { const k = tok.replace(/[.,!?]/g, "");
      if (!gesetzt && k === s.w) { gesetzt = true; return `<span class="pmark">${esc(k)}</span>${esc(tok.slice(k.length))}`; } return esc(tok); }).join(" ")}</div></div>`;
    frage = "Welche Wortart hat das markierte Wort?";
  } else {
    artId = pAbwechslung(["nomen", "verb", "adj"]);
    const nomen = WORDS.filter(x => !/[- ]/.test(x.w)).map(x => ({ w: x.w })).concat(c.gross ? PROFI_NOMEN_BEGRIFFE.map(x => ({ w: x })) : []);
    wort = artId === "nomen" ? pickFresh(nomen, used).w
      : pickFresh((artId === "verb" ? PROFI_VERBEN : PROFI_ADJEKTIVE).map(x => ({ w: x })), used).w;
    inhalt = `<div class="bigword">${esc(c.gross ? pUpper(wort) : pCase(wort))}</div>`;
    frage = "Ist das ein Namenwort, ein Tunwort oder ein Wiewort?";
  }
  const art_ = PROFI_WORTARTEN.find(a => a.id === artId);
  pAntwMerken(artId);
  return choiceTask(t, {
    content: inhalt,
    bubble: esc(frage), letter: null, hintAt: 4, fest: true,
    options: PROFI_WORTARTEN.map(a => ({ html: `<div class="pico">${a.ico}</div><div>${a.name}</div><div class="pfach">${a.fach}</div><div class="pinfo">${a.info}</div>`,
      say: `${a.name}, ${a.fach}`, cls: "pwa", correct: a === art_ })),
    speak: () => !c.satz && !c.gross ? pSagFolge(t, [artId === "nomen" ? `${capFirst(wort)}.` : pWaNennen(wort), frage]) : say(frage),
    onWrong: (o, n) => n >= 2 ? (warum ? P_MSG.wortart.davor : P_MSG.wortart.tipp) : "Das stimmt nicht. Überleg noch einmal.",
    onRight: async () => { if (warum) { const m = $("#stage .prompt .pcol"); if (m) m.insertAdjacentHTML("beforeend", `<div class="pwarum">${esc(warum)}</div>`); }
      await say(`${pick(PRAISE)} Das ist ein ${art_.name}, also ein ${art_.fach}. ${pWaErkl(artId, wort, satz)}`); },
  });
}

// ---------------------------------------------------------------------
//  11) Sticker-Rätsel – die eigene Sticker-Sammlung des Lese-Profis wird zum Spiel:
//      Emil zeigt ein Rätsel (drei Hinweise), das Kind findet den passenden Sticker.
//      Gefragt wird nach Stickern, die man schon gesammelt hat – je mehr Sticker, desto mehr Rätsel und Stufen
//      (Stufe 1 ab 5, Stufe 2 ab 15, Stufe 3 ab 30 Stickern). Stufe 1: leichte Hinweise, Emil liest vor, Bilder.
//      Stufe 2: schwerere Hinweise, selbst lesen, ähnliche Bilder. Stufe 3: Hinweise zum Nachdenken, ähnliche Wörter.
//      Im Rätsel selbst gibt es keine Sticker.
// ---------------------------------------------------------------------
const pMeineSticker = () => [...new Set(typeof stickersProfi !== "undefined" ? stickersProfi : [])]
  .map(e => PROFI_STICKER.find(s => s.e === e)).filter(Boolean);
// gelöste Rätsel je Stufe: raetselGeloest (app.js, wird gespeichert)
const pGeloest = st => new Set(((typeof raetselGeloest === "object" && raetselGeloest[st]) || []));
function pRaetselStand(st) { const g = pGeloest(st); return { n: PROFI_STICKER.filter(x => g.has(x.e)).length, m: PROFI_STICKER.length }; }
function taskRaetsel(t, used) {
  const c = G.cfg, st = G.level;
  const meine = PROFI_STICKER;                            // jede Stufe hat alle 40 Rätsel
  const g = pGeloest(st), offen = meine.filter(x => !g.has(x.e));
  const s = pickFresh(offen.length ? offen : meine, used);              // zuerst Rätsel, die noch nicht gelöst sind
  // Stufe 1: leichte Hinweise, ganz andere Antworten. Stufe 2: schwerere Hinweise, ähnliche Antworten (gleiche Gruppe).
  // Stufe 3: Hinweise zum Nachdenken („Ich bin keine Katze, aber …“), ähnliche Antworten als Wörter
  const hinweise = st === 1 ? s.r : st === 2 ? s.r2 : s.r3;
  const gleich = shuffle(PROFI_STICKER.filter(x => x !== s && x.k === s.k)), anders = shuffle(PROFI_STICKER.filter(x => x !== s && x.k !== s.k));
  const andere = st === 1 ? anders : gleich.concat(anders);
  const opts = shuffle([s, ...andere.slice(0, c.n - 1)]);
  return choiceTask(t, {
    content: `<div class="pcol"><div class="pstory praetsel">${hinweise.map(x => `<div>${esc(pCase(x))}</div>`).join("")}</div><div class="pfrage">${esc(pCase("Wer bin ich?"))}</div></div>`,
    bubble: "Wer bin ich?", letter: null, nosay: true, hintAt: 4,
    options: opts.map(x => c.woerter ? { html: esc(pCase(`${x.g} ${x.w}`)), cls: "word ptext", correct: x === s }
      : { html: x.e, cls: "pic prpic", correct: x === s }),
    speak: () => c.lesen ? say(`${hinweise.join(" ")} ${P_MSG.raetsel.wer}`) : say(P_MSG.raetsel.frage),
    onWrong: (o, n) => n >= 2 ? P_MSG.raetsel.w2 : P_MSG.raetsel.w1,
    onRight: () => {
      if (typeof raetselGeloest === "object") { const l = raetselGeloest[st] || (raetselGeloest[st] = []); if (!l.includes(s.e)) { l.push(s.e); save("raetsel", raetselGeloest); } }
      return say(`${pick(PRAISE)} Ich bin ${s.g} ${s.w}.`);
    },
  });
}

const PROFI_TASKS = {
  p_verstehen: taskVerstehen, p_luecke: taskLuecke, p_satzbau: taskSatzbau, p_diktat: taskDiktat, p_laute: taskLaute,
  p_richtig: taskRichtig, p_gross: taskGross, p_artikel: taskArtikel, p_mehrzahl: taskMehrzahl, p_wortart: taskWortart,
  p_raetsel: taskRaetsel,
};
