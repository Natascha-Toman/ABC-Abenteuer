// =====================================================================
//  Sammelt alle Texte, die als fertige Tondatei gesprochen werden sollen.
//  Wird von stimmen-erzeugen.py über Edge (ohne Fenster) aufgerufen; nutzt ../web/data.js.
//
//  WICHTIG: Die Satzmuster hier entsprechen den Sätzen in web/app.js. Wird dort ein
//  Satz geändert oder ein neues Spiel ergänzt, hier das Muster ebenfalls anpassen.
//  Das Programm zerlegt jeden Satz an Satzzeichen und an einzelnen Buchstaben
//  ("… mit dem Buchstaben | M | an.") – deshalb stehen hier oft nur Satzteile.
// =====================================================================
(function () {
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const art = w => `${w.g} ${w.w}`;
  const verb = (w, sg, pl) => w.pl ? pl : sg;
  const NUMS = ["", "eine Silbe", "zwei Silben", "drei Silben", "vier Silben"];
  const INDEF = { der: "einen", die: "eine", das: "ein" };
  const ACC = { der: "den", die: "die", das: "das" };
  const slug = s => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z]/g, "");

  // Aussprache genau vorgeben (Lautschrift IPA) – sonst spricht die Stimme z. B. "l" als "el",
  // "ma" als "Maria" oder "se" als "see". <phoneme> versteht das Modell "Eleven v4".
  const ph = (ipa, t) => `<phoneme alphabet="ipa" ph="${ipa}">${t}</phoneme>.`;
  // Laute zum Lesenlernen: kurz, nicht als Buchstabenname. Mitlaute brauchen ein Dehnungszeichen (lː)
  // oder ein ganz kurzes Murmel-e (bə) – ein einzelner Mitlaut allein bringt die Stimme durcheinander.
  // Lässt sich in stimmen/texte-anpassen.txt für jeden Buchstaben ändern.
  const LAUT_IPA = {
    A: "aː", B: "bə", C: "kə", D: "dː", E: "eː", F: "fː", G: "ɡə", H: "hə", I: "iː", J: "jə",
    K: "kə", L: "lə", M: "mː", N: "nː", O: "oː", P: "pə", Q: "kv", R: "ʁə", S: "sː", T: "tə",
    U: "uː", V: "fə", W: "vː", X: "ks", Y: "iː", Z: "tsə", "Ä": "ɛː", "Ö": "øː", "Ü": "yː",
  };
  // alle als Laut (Wunsch der Nutzerin 20.11.2026): C wie k, V wie f, Y wie i
  const LAUT = {};
  Object.keys(LAUT_IPA).forEach(L => { LAUT[L] = ph(LAUT_IPA[L], L.toLowerCase()); });

  // Wörter, die die Stimme sonst englisch spricht (gilt auch in Sätzen)
  const WORD_IPA = { Rose: "ˈʁoːzə", Angel: "ˈaŋl̩" };   // Angel klang englisch (27.12.2026, mit ˈaŋəl noch englisch im Satz „wie in Angel.“)
  // „Orange“ als Obst (nicht die Farbe) – nur in den Sätzen zum Wort Orange
  const FRUIT_ORANGE = '<phoneme alphabet="ipa" ph="oˈʁɑ̃ːʒə">Orange</phoneme>';
  const wordPh = t => t.replace(new RegExp(`\\b(${Object.keys(WORD_IPA).join("|")})\\b`, "g"), w => `<phoneme alphabet="ipa" ph="${WORD_IPA[w]}">${w}</phoneme>`);
  // nur in Sätzen (Wörter und Silben haben schon ausgewählte Aufnahmen): Kamel und Roller klangen falsch (27.11.2026)
  const SATZ_IPA = { Kamel: "kaˈmeːl", Roller: "ˈʁɔlɐ", Quark: "kvaʁk", geturnt: "ɡəˈtʊʁnt" };   // geturnt klang englisch (26.12.2026)
  const satzPh = t => wordPh(t).replace(/\b(Kamel|Roller|Quark|geturnt)\b/g, w => `<phoneme alphabet="ipa" ph="${SATZ_IPA[w]}">${w}</phoneme>`)
    // Versteckte Wörter: „Bei Erde fällt das e am Ende weg.“ – der Buchstabe e mit seinem Namen (langes e)
    .replace(/\bfällt das ([aeiouäöü]) am Ende\b/g, (m, b) => `fällt das <phoneme alphabet="ipa" ph="${({ a: "aː", e: "eː", i: "iː", o: "oː", u: "uː", "ä": "ɛː", "ö": "øː", "ü": "yː" })[b]}">${b}</phoneme> am Ende`);

  const out = { laut: {}, name: {}, wort: {}, silben: {}, satz: [] };
  const seen = new Set();
  const key = t => String(t).toLowerCase().replace(/[^a-zäöüß0-9]+/g, " ").trim();
  // gruppe = Reihenfolge beim Erzeugen (wichtige zuerst, falls das Guthaben nicht reicht)
  // wie im Programm: Texte werden an Satzzeichen zerlegt, jedes Stück ist eine eigene Tondatei
  const add = (gruppe, t, obst = false) => (String(t).match(/[^.!?:]+[.!?:]*/g) || []).forEach(x => {
    x = x.trim(); const k = key(x); if (!k || seen.has(k)) return; seen.add(k);
    let say = satzPh(x);
    if (obst) say = say.replace(/\bOrange\b/g, FRUIT_ORANGE);   // "say" = so gesprochen (mit Lautschrift), "text" = Schlüssel im Programm
    out.satz.push(say === x ? { gruppe, text: x } : { gruppe, text: x, say });
  });
  const addS = add;

  // ---- Buchstaben: Laut und Name ----
  // Namen, die die Stimme sonst falsch liest (I = "1.", J = "tschai", X = "ex", Y = "i")
  const NAME_IPA = { I: "iː", J: "jɔt", O: "oː", X: "ɪks", Y: "ˈʏpsilɔn" };
  Object.keys(LAUT).forEach(L => { out.laut[slug(L)] = LAUT[L]; out.name[slug(L)] = NAME_IPA[L] ? ph(NAME_IPA[L], L) : L + "."; });

  // ---- Wörter (Lernwörter, Stickerwörter, Artikel) und Silben ----
  const ALL = WORDS.slice();
  Object.entries(STICKER_WORDS).forEach(([e, d]) => { if (typeof d !== "string") ALL.push(Object.assign({ e }, d)); });
  ["der", "die", "das"].forEach(a => { out.wort[a] = a; });
  ALL.forEach(w => {
    out.wort[slug(w.w)] = WORD_IPA[w.w] ? `<phoneme alphabet="ipa" ph="${WORD_IPA[w.w]}">${w.w}</phoneme>.` : w.w + ".";
    // Silben: die Stimme sagt erst das ganze Wort, dann langsam die Silben ("Hase. Ha – se.") –
    // so klingen sie deutsch. stimmen-erzeugen.py schneidet die Silben an den Pausen heraus.
    const syl = w.s.split("-");
    out.silben[slug(w.w)] = { text: `${wordPh(w.w)}. ${syl.join(" – ")}.`, n: syl.length };
  });
  COLORS.forEach(c => { out.wort[slug(c.w)] = cap(c.w) + "."; });
  MIX_POTS.forEach(c => { if (!out.wort[slug(c.w)]) out.wort[slug(c.w)] = cap(c.w) + "."; });   // Farbtöpfe beim Mischen (weiß)

  // ---- feste Sätze: Begrüßung, Menü, Anweisungen, Mitteil-Tafel ----
  [
    "Hallo! Ich bin Emil, die Eule.", "Lass uns zusammen lesen und schreiben lernen!", "Such dir ein Spiel aus.",
"Was möchtest du spielen?", "Wohin möchtest du?", "Spielbereich wechseln", "Schließen", "Such dir ein Bild aus.", "Der Ton ist wieder an.",
    "Welche Stufe möchtest du spielen?", "Diese Stufe ist noch gesperrt.", "Schaffe erst die Stufe davor.",
    "Pause.", "Schau auf den Knopf, wenn es weitergehen soll.", "Weiter geht's!",
    "Möchtest du das ABC-Abenteuer beenden?", "Möchtest du für heute aufhören?", "Ja oder nein?", "Möchtest du aufhören?", "Dann schau noch einmal auf die Tür.", "Ich sage die Silben vor und klatsche mit.", "Ich sage die Silben nicht mehr vor.", "Manchmal wird dieser Buchstabe aber auch so ausgesprochen:",
    "Tschüss!", "Bis bald!", "Schön, dann spielen wir weiter!",
    "Womit fängt das Wort an?", "Was fängt mit diesem Buchstaben an?", "Welcher Buchstabe fehlt am Ende?",
    "Hör genau!", "Hör mal.", "Hör zu:", "Hör genau:", "Hör noch einmal genau und klatsch mit.",
    "Wo ist der Buchstabe?", "Wo ist der Buchstabe", "Hör gut zu!", "Der Buchstabe macht so:", "Und er heißt:",
"Das ist der Buchstabe", "Wir suchen den Buchstaben",
    "Wir brauchen jetzt den Buchstaben", "Was fängt mit dem Buchstaben", "Lass alle Ballons mit dem Buchstaben", "platzen!",
    "an.", "an?", "auf.", "Was kommt jetzt?", "Lies genau.", "Lies das Wort.", "Welches Bild passt?", "Lies den Satz.",
    "Lies die beiden Wörter.", "Welches Wort passt zum Bild?", "Welches Bild hat diese Farbe?", "Lies die Wörter genau.",
    "Lies das Wort. Welches Bild hat diese Farbe?", "Das passt noch nicht.", "Lies beide Wörter noch einmal genau.",
    "Lies den Satz noch einmal genau.", "Der gehört nicht zu diesem Wort.", "Der kommt erst später.", "Welcher passt jetzt?",
    "Schau, dieser Stein passt jetzt.", "Lege das Wort aus den Steinen!", "Welcher Stein kommt zuerst?",
    "Welcher Stein kommt als Nächstes?", "Wie viele Silben hörst du?", "Klatsch mit!",
    "Finde immer einen Buchstaben und das passende Bild.", "Finde immer ein Wort und das passende Bild.",
    "Schau einen Buchstaben an.", "Ich zeige dir ein Bild dazu.", "Schau auf Weiter, dann kommt die nächste Aufgabe.",
    "Schau auf Fertig.", "Super gemacht!", "Du hast einen neuen Sticker bekommen!", "Möchtest du nochmal spielen?",
    "Ein neuer Sticker für dich!", "Wow!", "Du hast einen Sticker bekommen und eine neue Stufe freigeschaltet!",
    "Du hast noch keine Sticker.", "Spiel eine Runde!", "Du hast schon einen Sticker!",
    "Schau ihn an, dann erzähle ich dir etwas dazu.", "Toll!", "Schau einen an, dann erzähle ich dir etwas dazu.",
    "Was für ein schöner Sticker!", "Versuch es noch einmal.", "Wir brauchen",
    "Was möchtest du sagen?", "Schreib, was du sagen möchtest.", "Schreib zuerst etwas.", "Da steht noch nichts.",
    "Alles gelöscht.", "Alles löschen?", "Dann wähl den Mülleimer noch einmal.", "Möchtest du noch etwas sagen?", "Komma", "Punkt", "Fragezeichen", "scharfes S", "A B C Tastatur", "Quertz Tastatur",
    "Lies noch einmal genau.", "Lies noch einmal.", "eine Silbe", "zwei Silben", "drei Silben", "vier Silben", "So laut spreche ich jetzt.", "Tastatur", "Bilder", "Zurück", "Vorlesen", "Groß anzeigen",
    // Felder, die beim Anschauen vorgelesen werden (data-say in index.html und app.js)
    "Anfangsbuchstabe", "Fertig", "Weiter", "Ich möchte etwas sagen", "Ja", "Nein", "Noch ein Bild", "So ist der Buchstabe gebaut", "Ausmalen", "Zum großen Buchstaben", "Zum kleinen Buchstaben", "Nochmal spielen",
    "Nächste Stufe", "Silben", "Tastatur umschalten", "Ton", "Ton ausschalten", "Wort", "Zum Menü", "Zurück zum Menü",
    "Zurück zum Album", "nach oben", "nach unten", "Sticker",
    "Buchstaben entdecken", "Anfang und Ende", "Wörter lesen", "Sätze lesen", "Wörter schreiben", "Silben klatschen",
    "Wörter-Puzzle", "Memory", "Ballon-Jagd", "Färb es ein", "Meine Sticker",
    "Stufe 1, leicht", "Stufe 2, mittel", "Stufe 3, schwer", "Stufe 2 ist noch gesperrt", "Stufe 3 ist noch gesperrt",
  ].forEach(t => add(1, t));
  for (let n = 2; n <= 500; n++) add(1, `Du hast schon ${n} Sticker gesammelt!`);
  PRAISE.forEach(t => add(1, t));
  ENCOURAGE.forEach(t => t.split(/(?<=[.!?])\s+/).forEach(x => add(1, x)));
  // Mitteil-Tafel: keine Tondateien – dort spricht immer die Windows-Stimme (Wunsch der Nutzerin)

  // ---- Sätze lesen ----
  SENT_ANIMALS.forEach(an => SENT_THINGS.forEach(th => {
    add(3, `${cap(an.g)} ${an.w} hat ${INDEF[th.g]} ${th.w}.`);
    add(3, `${an.w} und ${th.w}`);
  }));
  COLOR_PICS.forEach(p => COLORS.slice(0, 6).forEach(c => add(3, `${cap(p.g)} ${p.n} ist ${c.w}.`)));

  // ---- Färb es ein (früher „Farben malen“) ----
  COLOR_PICS.forEach(p => {
    add(5, `Welche Farbe hat ${p.g} ${p.n}?`);
    COLORS.forEach(c => { add(5, `${cap(p.g)} ${p.n} ist ${c.w}.`); add(5, `${cap(p.g)} ${p.n} ist jetzt ${c.w}.`); });
    MIX_TARGETS.forEach(m => add(5, `Welche zwei Farben brauchst du, damit ${p.g} ${p.n} ${m.w} wird?`));
  });
  COLORS.forEach(c => { add(5, `Hier steht ${c.w}.`); add(5, `Welches Bild ist ${c.w}?`); add(5, `Da steht ${c.w}.`); add(5, `Das ist ${c.w}.`); });
  COLOR_PICS.forEach(p => {
    add(5, `Mit welcher Farbe malst du ${ACC[p.g]} ${p.n} an?`);
    COLORS.forEach(c => add(5, `Mal ${ACC[p.g]} ${p.n} ${c.w} an!`));
  });
  add(1, "Schau noch einmal.");
  MIX_TARGETS.forEach(m => { add(5, `Mische ${m.w}!`); add(5, `Wir brauchen ${cap(m.w)}.`); });
  Object.entries(MIXES).forEach(([k, [res]]) => { const [a, b] = k.split("+"); add(5, `${cap(a)} und ${cap(b)} zusammen ergibt ${cap(res)}.`); add(5, `${cap(b)} und ${cap(a)} zusammen ergibt ${cap(res)}.`); });

  // ---- Wortbezogene Anweisungen (für jedes Wort) ----
  WORDS.forEach(w => add(4, `Das Bild ist ${art(w)}.`, w.w === "Orange"));   // Wörter lesen: falsches Bild
  ALL.forEach(w => {
    const add = (g, t) => addS(g, t, w.w === "Orange");
    const fv = verb(w, "fängt", "fangen"), hv = verb(w, "hört", "hören"), n = (w.s || "").split("-").length;
    add(2, art(w));
    add(2, `Womit ${fv} ${art(w)} an?`);
    add(2, `${cap(art(w))} ${fv} mit dem Buchstaben`);
    add(2, `wie ${w.w}.`);
    add(2, w.w === "Orange" ? "Da steht die Orange." : `Da steht ${w.w}.`);   // wie daSteht() in app.js
    add(4, `Wo steht ${w.w}?`);
    add(4, `Wie viele Silben hat ${art(w)}?`);
    if (NUMS[n]) add(4, `${cap(art(w))} hat ${NUMS[n]}.`);
    add(4, `Das ist ${art(w)}!`);
    add(4, `Lege das Wort ${w.w}.`);
    add(5, `Schreib das Wort ${w.w}.`);
    add(5, `Du hast ${w.w} geschrieben!`);
    add(5, `Womit ${hv} ${art(w)} auf?`);
    add(5, `${cap(art(w))} ${hv} mit dem Buchstaben`);
    add(5, `${w.w} fängt mit`);
    add(5, n === 1 ? `${w.w} hat eine Silbe.` : `${w.w} hat ${n} Silben.`);
  });

  // ---- Lese-Profi (zweiter Modus, web/profi.js + profi-daten.js) ----
  if (typeof PROFI_GESCHICHTEN !== "undefined") {
    [
      "Hallo! Ich bin Emil, die Eule. Willkommen beim Lese-Profi! Such dir eine Übung aus.",
      "Was möchtest du üben?", "Was möchtest du üben? Such dir ein Bild aus.", "ABC-Abenteuer", "Lese-Profi",
      "Lesen und verstehen", "Lückensatz", "Satz bauen", "Diktat", "Schwierige Laute", "Richtig geschrieben?",
      "Groß oder klein", "der, die, das", "Einzahl – Mehrzahl", "Wortarten",
      "Lies die Geschichte und beantworte die Frage.", "Lies noch einmal genau.", "Schau dir den markierten Satz noch einmal an.",
      "Welches Wort passt in die Lücke?", "Das passt nicht.", "Lege den Satz.", "Bilde aus den Wörtern einen richtigen Satz.",
      "Das passt hier noch nicht.", "Überleg: Wer tut etwas? Was passiert? Wo und wann?", "Schau, dieses Wort passt jetzt.",
      "Schreib das Wort, das ich sage.", "Schreib den Satz, den ich sage.", "Schreib zuerst etwas.", "Das stimmt noch nicht ganz.",
      "Fast! Achte auf die Groß- und Kleinschreibung.", "Fast! Achte auf das Satzzeichen.", "Hör noch einmal.",
      "Schau, so schreibt man das. Schreib es noch einmal.", "So schreibt man das:",
      "Welche Buchstaben fehlen?", "Sprich das Wort langsam:", "Welches Wort ist richtig geschrieben?", "Schau noch einmal genau.",
      "Vergleiche die Wörter Buchstabe für Buchstabe.", "Welche Wörter schreibt man groß?", "Dieses Wort schreibt man klein.",
      "Vor ein Namenwort passt der, die oder das.", "Denk an die Satzanfänge und an die Namenwörter. Vor ein Namenwort passt der, die oder das.",
      "Schau, dieses Wort schreibt man groß.", "Welcher Artikel passt?", "Achte auf die Endung des Wortes.",
      "Sprich laut: der, die oder das? Was klingt richtig?", "Wie heißt die Mehrzahl?", "Das ist nicht die Mehrzahl.",
      "Sprich die Mehrzahl laut. Was klingt richtig?", "Ist das ein Namenwort, ein Tunwort oder ein Wiewort?",
      "Welche Wortart hat das markierte Wort?", "Namenwort", "Tunwort", "Wiewort", "Das ist ein Namenwort.", "Das ist ein Tunwort.",
      "Das ist ein Wiewort.", "Das stimmt nicht. Überleg noch einmal.",
      "Tipp: Vor ein Namenwort passt der, die oder das. Ein Tunwort sagt, was man tut. Ein Wiewort sagt, wie etwas ist.",
    ].concat(PROFI_LUECKE_HILFE.filter(Boolean)).forEach(t => add(1, t));
    PROFI_GESCHICHTEN.forEach(g => g.q.forEach(q => add(3, q.f)));
    PROFI_LUECKEN.forEach(x => add(3, x.t));
    PROFI_SATZBAU.forEach(x => [x.t].concat(x.alt || []).forEach(v => add(3, v)));
    PROFI_DIKTAT[3].forEach(x => add(3, x));
    const EIN = { der: "Ein", die: "Eine", das: "Ein" };
    WORDS.forEach(w => { const mz = PROFI_MEHRZAHL[w.w]; if (!mz) return; add(4, `${cap(w.g)} ${w.w}, die …?`); add(4, `Viele ${mz}.`); add(4, `Die ${mz}.`); });
    PROFI_MEHRZAHL_SCHWER.forEach(x => { add(4, `Viele ${x.m}.`); add(4, `Die ${x.m}.`); });
    PROFI_ARTIKEL.forEach(x => { add(4, `${x.g} ${x.w}`); if (x.teil) add(4, x.teil); });
    [ "Buchstaben-Detektiv", "Wie heißt die Einzahl?", "Das ist nicht die Einzahl.",
      "Sprich laut: ein …, viele … Was klingt richtig?", "Wörter auf ung, heit, keit und schaft haben immer den Artikel die.",
      "Wörter auf chen und lein haben immer den Artikel das.", "Bei zusammengesetzten Wörtern bestimmt das letzte Wort den Artikel:",
    ].concat(PROFI_LAUTE.map(g => g.tipp)).forEach(t => add(1, t));
    Object.entries(PROFI_MEHRZAHL).forEach(([w, m]) => add(4, `Viele ${m}.`));
    WORDS.filter(w => PROFI_MEHRZAHL[w.w]).concat(PROFI_MEHRZAHL_SCHWER).forEach(w => add(4, `${cap(w.g)} ${w.w}.`));
    PROFI_DIKTAT[1].concat(PROFI_DIKTAT[2], PROFI_WOERTER, PROFI_VERBEN, PROFI_ADJEKTIVE, PROFI_NOMEN_BEGRIFFE, PROFI_ARTIKEL.map(x => x.w))
      .forEach(x => { if (!out.wort[slug(x)]) out.wort[slug(x)] = cap(x) + "."; });
    // Rückmeldung 28.11.: alle festen Ansagen aus profi.js (P_MSG), Wortart-Hinweise, Sticker-Rätsel
    if (typeof P_MSG !== "undefined") {
      const alle = o => typeof o === "string" ? add(1, o) : Object.values(o).forEach(alle);
      alle(P_MSG);
      PROFI_GAMES.forEach(g => add(1, g.name));
      Object.keys(PROFI_WA_INFO).forEach(k => add(1, pWaSatz(k)));
      PROFI_WORTARTEN.forEach(a => { add(1, `${a.name}, ${a.fach}`); add(1, `Das ist ein ${a.name}, also ein ${a.fach}.`); });
      PROFI_STICKER.forEach(x => { x.r.forEach(r => add(3, r)); add(4, `Ich bin ${x.g} ${x.w}.`); });
      // Rückmeldung 2 (28.11.): Wortarten Stufe 3 – warum ist das Wort ein Nomen?
      PROFI_WORTART_SAETZE.forEach(s => { const w = pWaWarum(s); if (w) add(1, w); if (s.f) add(1, s.f); });
      // Rückmeldung 29.11.: Mehrzahl-Tipps, Lückensatz-Tipps, schwerere Rätsel, der/die/das mit gleicher Mehrzahl, Wortart-Begründungen
      pMzAlleTipps().forEach(x => add(1, x));
      // 04.12.: Hinweise mit anderem Beispielwort (wenn das Beispiel das Aufgabenwort wäre)
      { const alle2 = o => typeof o === "string" ? (pBspAlt(o) !== o && add(1, pBspAlt(o))) : Object.values(o).forEach(alle2); alle2(P_MSG);
        PROFI_LAUTE.forEach(g => { if (pBspAlt(g.tipp) !== g.tipp) add(1, pBspAlt(g.tipp)); }); }
      // 29.11. (2): weibliche Nomen – „Eine Biene, mehrere …?“ / „Mehrere Bienen.“ / „Eine Maus.“; Stufe 1 Wortarten: das Wort allein
      WORDS.filter(x => PROFI_MEHRZAHL[x.w]).map(x => ({ w: x.w, g: x.g, m: PROFI_MEHRZAHL[x.w] })).concat(PROFI_MEHRZAHL_SCHWER).filter(x => x.g === "die")
        .forEach(x => { add(4, `Eine ${x.w}, mehrere …?`); add(4, `Mehrere ${x.m}.`); add(4, `Eine ${x.w}.`); });
      WORDS.filter(x => !x.pl && !/[- ]/.test(x.w)).concat(PROFI_ARTIKEL).forEach(x => add(4, `${x.g} ${x.w}.`));
      PROFI_LUECKEN.forEach(x => { if (x.h) add(3, x.h); if (x.h2) add(3, x.h2); });
      // 04.12. (3): Wortarten – Wörter in ruhigen Sätzen, Erklärungen zu sein/werden
      PROFI_VERBEN.forEach(w => { add(1, pWaNennen(w)); add(1, pWaErkl("verb", w, null)); });
      PROFI_ADJEKTIVE.forEach(w => { add(1, pWaNennen(w)); add(1, pWaErkl("adj", w, null)); });
      PROFI_WORTART_SAETZE.forEach(s => { const e = pWaErkl(s.a, s.w, s); if (e) add(1, e); });
      // 04.12. (2): Mehrzahl als Hilfe mit Artikel („die Hunde“)
      Object.values(PROFI_MEHRZAHL).concat(PROFI_MEHRZAHL_SCHWER.map(x => x.m)).forEach(m => add(4, `die ${m}.`));
      PROFI_STICKER.forEach(x => (x.r2 || []).concat(x.r3 || []).forEach(r => add(3, r)));
      Object.keys(PROFI_WA_INFO).forEach(k => { const a = pWaAnders(k); if (a) add(1, a); });
      WORDS.filter(x => !x.pl && !/[- ]/.test(x.w)).concat(PROFI_ARTIKEL).filter(pMzGleich)
        .forEach(x => { add(4, `die ${x.w}.`); add(4, `Für eins sagt man ${x.g} ${x.w}.`); add(4, `${x.g} ${x.w}.`); });
      Object.entries(PROFI_NOMEN_ARTIKEL).forEach(([w, g]) => add(4, `${g} ${w}.`));
      PROFI_VERBEN.concat(PROFI_ADJEKTIVE).forEach(x => { if (!out.wort[slug(x)]) out.wort[slug(x)] = cap(x) + "."; });
    }
  }

  // ---- Entdeckungsreise, Laut für Laut, Ja oder Nein? (web/reise.js) ----
  // reiseTexte() liefert die ganzen Sätze; zerlegt wird wie im Programm (Satzzeichen UND einzelne Großbuchstaben)
  if (typeof reiseTexte === "function") {
    const r = reiseTexte();
    r.woerter.forEach(w => { if (!out.wort[slug(w)]) out.wort[slug(w)] = (WORD_IPA[w] ? `<phoneme alphabet="ipa" ph="${WORD_IPA[w]}">${w}</phoneme>` : w) + "."; });
    // einzelne Wörter („Rabe.“) spielt das Programm als Wort-Tondatei – nicht doppelt erzeugen
    const einWort = x => { const w = x.replace(/[.!?:,]+$/, ""); return /^[A-Za-zÄÖÜäöüß-]+$/.test(w) && !!out.wort[slug(w)]; };
    r.saetze.forEach(t => rTeile(t).forEach(x => { if (!einWort(x)) add(2, x); }));
    Object.entries(r.laute).forEach(([g, ipa]) => { if (!out.laut[slug(g)]) out.laut[slug(g)] = ph(ipa, g); });
  }

  // ---- Besondere Laute (Buchstaben entdecken, zweite Seite; LAUTE in data.js) ----
  if (typeof LAUTE !== "undefined") {
    ["Besondere Laute", "Zu den Buchstaben", "Schau einen Laut an.", "Laute", "Buchstaben", "Welcher Laut fehlt?", "Wo hörst du diesen Laut?", "Wo ist der Laut?", "Das ist der Laut", "Wir suchen den Laut", "Hör genau:"].forEach(t => add(1, t));
    LAUTE.forEach(l => {
      if (!out.laut[slug(l.k)]) out.laut[slug(l.k)] = ph(l.ipa, l.k);
      l.w.forEach(([w]) => { if (!out.wort[slug(w)]) out.wort[slug(w)] = WORD_IPA[w] ? `<phoneme alphabet="ipa" ph="${WORD_IPA[w]}">${w}</phoneme>.` : w + "."; add(2, lautWie(l, w)); });
    });
    // Merk-Geschichten: warm vorgelesen wie die Buchstaben-Geschichten
    const merk = new Set();
    Object.values(LAUT_GESCHICHTEN).forEach(g => g.text.forEach(t => { add(2, t); (t.match(/[^.!?:]+[.!?:]*/g) || []).forEach(x => merk.add(key(x.trim()))); }));
    out.satz.forEach(x => { if (merk.has(key(x.text))) x.lebhaft = true; });
    add(1, "Merk-Geschichte");
  }

  // Buchstaben-Geschichten: Emil liest sie lebhaft vor (eigene Stimm-Einstellung in stimmen-erzeugen.py)
  if (typeof R_MAL !== "undefined" && typeof rMalTeil === "function" && typeof rTeile === "function") {
    const leb = new Set();
    Object.entries(R_MAL).forEach(([k, def]) => def.d.forEach(([x]) => rTeile(rMalTeil(k, x, true)).forEach(t => leb.add(key(t)))));
    ["fertig", "geschafft"].forEach(t => leb.delete(t));   // kommen auch anderswo im Programm vor – bleiben wie bisher
    ["unten berühren sie sich", "so landet er ganz weich"].forEach(t => leb.delete(t));  // Wunsch der Nutzerin: ohne Vorlese-Anweisung (klang zu gefühlvoll)
    out.satz.forEach(x => { if (leb.has(key(x.text))) x.lebhaft = true; });
  }

  document.getElementById("out").textContent = "SAMMLUNG:" + JSON.stringify(out);
})();
