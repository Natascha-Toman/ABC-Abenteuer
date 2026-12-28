"use strict";
// =====================================================================
//  Entdeckungsreise (dritter Spielbereich, für den Anfang) und zwei neue Spiele im ABC-Abenteuer
//  („Laut für Laut“ und „Ja oder Nein?“). Wird VOR app.js geladen; app.js übernimmt
//  R_SPIELE, R_LV, R_TASKS und R_RUN. Funktionen von app.js (say, choiceTask …) erst beim Spielen benutzen.
//  Alle gesprochenen Texte stehen in reiseTexte() – stimmen/sammeln.js erzeugt daraus die Tondateien.
// =====================================================================

// ---- kleine Helfer (ohne app.js, damit auch stimmen/sammeln.html sie benutzen kann) ----
const R_CAP = s => s.charAt(0).toUpperCase() + s.slice(1);
const R_EIN = { der: "ein", die: "eine", das: "ein" };
// wie speechParts in app.js: an Satzzeichen und an einzelnen Großbuchstaben (A, B …) zerlegen
const R_LETTER_RE = /(^|[\s„"(])([A-ZÄÖÜ])(?=$|[\s.,!?:;“")])/g;
function rTeile(t) {
  const out = [];
  for (const sent of String(t).match(/[^.!?:]+[.!?:]*|[.!?:]+/g) || []) {
    let pos = 0, m;
    R_LETTER_RE.lastIndex = 0;
    while ((m = R_LETTER_RE.exec(sent))) { const at = m.index + m[1].length; out.push(sent.slice(pos, at)); pos = at + 1; }
    out.push(sent.slice(pos));
  }
  return out.map(x => x.trim()).filter(x => /[A-Za-zÄÖÜäöüß0-9]/.test(x));
}

// ---- Symbole für die Kacheln ----
const R_ICON_FARBE = `<svg viewBox="0 0 100 100" width="1em" height="1em"><circle cx="32" cy="38" r="22" fill="#e53935"/><circle cx="68" cy="38" r="22" fill="#1e6fd9"/><circle cx="50" cy="70" r="22" fill="#ffd600"/></svg>`;
// Formen zuordnen: das hungrige Monster aus dem Spiel (auf dem Bauch ein Dreieck)
const R_MONSTER_FARBEN = [["#7bc96f", "#4e9a43"], ["#b48ee0", "#7f5bb0"], ["#ffb35c", "#d98420"], ["#6fc3e8", "#3b8fb8"]];
const R_MONSTER = (k, bauch) => `<svg viewBox="0 0 200 230" width="100%" height="100%">
  <path d="M46 40 L34 8 L64 30 Z M154 40 L166 8 L136 30 Z" fill="${k[1]}"/>
  <path d="M30 120 Q22 40 100 32 Q178 40 170 120 L172 196 Q172 214 152 214 L48 214 Q28 214 28 196 Z" fill="${k[0]}" stroke="${k[1]}" stroke-width="5"/>
  <path d="M26 128 Q4 140 12 168 M174 128 Q196 140 188 168" fill="none" stroke="${k[1]}" stroke-width="12" stroke-linecap="round"/>
  <ellipse cx="70" cy="226" rx="20" ry="6" fill="${k[1]}"/><ellipse cx="130" cy="226" rx="20" ry="6" fill="${k[1]}"/>
  <g class="raugen"><circle cx="74" cy="66" r="17" fill="#fff"/><circle cx="126" cy="66" r="17" fill="#fff"/>
  <circle cx="78" cy="70" r="8" fill="#1b1b2f"/><circle cx="122" cy="70" r="8" fill="#1b1b2f"/><circle cx="81" cy="66" r="2.6" fill="#fff"/><circle cx="125" cy="66" r="2.6" fill="#fff"/></g>
  <path class="rmaul" d="M68 96 Q100 126 132 96 Q100 108 68 96 Z" fill="#7a1f2b" stroke="${k[1]}" stroke-width="3"/>
  <path d="M84 100 L88 108 L92 101 M108 101 L112 108 L116 100" fill="#fff"/>
  <circle cx="100" cy="166" r="40" fill="#fff" stroke="${k[1]}" stroke-width="4"/>
  <svg class="rbauch" x="70" y="136" width="60" height="60">${bauch}</svg></svg>`;
const R_ICON_FORM = R_MONSTER(R_MONSTER_FARBEN[0], `<path d="M30 8 L54 50 L6 50 Z" fill="#1b1b2f"/>`)
  .replace('viewBox="0 0 200 230" width="100%" height="100%"', 'viewBox="0 0 200 232" width="0.87em" height="1em"');
// Fisch für das Angel-Spiel (Buchstabe in die Mitte)
const R_FISCH = (col, txt = "") => `<svg viewBox="0 0 150 96" width="100%" height="100%">
  <path d="M38 48 L6 18 Q2 48 6 78 Z" fill="${col}" stroke="rgba(0,0,0,.25)" stroke-width="3" stroke-linejoin="round"/>
  <path d="M70 18 Q86 0 104 14 Z" fill="${col}" stroke="rgba(0,0,0,.25)" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="84" cy="50" rx="58" ry="36" fill="${col}" stroke="rgba(0,0,0,.25)" stroke-width="3"/>
  <ellipse cx="80" cy="66" rx="40" ry="16" fill="rgba(255,255,255,.22)"/>
  <circle cx="122" cy="40" r="8" fill="#fff"/><circle cx="124" cy="40" r="4.5" fill="#1b1b2f"/>
  <path d="M128 60 Q134 64 140 58" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="3" stroke-linecap="round"/>${txt}</svg>`;
const R_ICON_ANGEL = "🎣";
// Buchstabensuppe: Schüssel mit Brühe, Buchstaben-Nudeln und Löffel
const R_ICON_SUPPE = `<svg viewBox="0 0 120 100" width="1.2em" height="1em"><path d="M88 34 L112 6" stroke="#9aa3b5" stroke-width="7" stroke-linecap="round"/><ellipse cx="113" cy="6" rx="7" ry="5" fill="#9aa3b5"/><path d="M4 38 Q60 50 116 38 Q112 92 60 94 Q8 92 4 38 Z" fill="#4d96ff"/><path d="M14 74 Q60 86 106 74" stroke="#fff" stroke-width="4" fill="none" opacity=".55"/><ellipse cx="60" cy="38" rx="56" ry="16" fill="#3b7fe0"/><ellipse cx="60" cy="39" rx="50" ry="12.5" fill="#f2a23c"/>` +
  [["A", 34, 46, -10], ["b", 60, 44, 6], ["c", 84, 47, -4]].map(([b, x, y, r]) => `<text x="${x}" y="${y}" font-size="21" font-weight="700" text-anchor="middle" fill="#fff6d6" stroke="#8a5a14" stroke-width="1.6" paint-order="stroke" transform="rotate(${r} ${x} ${y})" font-family="Andika, sans-serif">${b}</text>`).join("") + `</svg>`;
// Löffel, der rechts neben dem Suppenteller liegt
const R_LOEFFEL = `<svg class="rloeffel" viewBox="0 0 40 160" aria-hidden="true"><defs><linearGradient id="rlg" x1="0" x2="1"><stop offset="0" stop-color="#eef1f6"/><stop offset=".5" stop-color="#c5ccd8"/><stop offset="1" stop-color="#9aa3b5"/></linearGradient></defs>
  <ellipse cx="20" cy="26" rx="17" ry="24" fill="url(#rlg)" stroke="#8a93a6" stroke-width="2"/><ellipse cx="17" cy="22" rx="7" ry="11" fill="#fff" opacity=".55"/>
  <path d="M17 48 Q15 100 14 150 Q14 157 20 157 Q26 157 26 150 Q25 100 23 48 Z" fill="url(#rlg)" stroke="#8a93a6" stroke-width="2"/></svg>`;
// Rabe (eigenes Bild – das Noto-Bild war nicht gut als Rabe zu erkennen)
const R_BILD_RABE = `<svg viewBox="0 4 120 112" width="1.18em" height="1.1em" style="vertical-align:-0.18em">
  <path d="M6 101 Q60 95 114 103" stroke="#8d5524" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M40 72 L6 90 L10 97 L19 93 L16 101 L28 96 L48 84 Z" fill="#1d2130"/>
  <ellipse cx="58" cy="66" rx="31" ry="22" transform="rotate(-20 58 66)" fill="#2c3245"/>
  <path d="M60 40 Q70 30 80 30 L84 52 Q72 54 62 52 Z" fill="#2c3245"/>
  <circle cx="81" cy="38" r="17" fill="#2c3245"/>
  <path d="M33 66 Q44 44 72 52 Q72 74 50 85 Q40 80 33 66 Z" fill="#1b1e2a"/>
  <path d="M42 72 Q54 64 66 58 M47 79 Q57 72 67 66" stroke="#46506a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M70 29 Q78 23 88 25" stroke="#6a7896" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  <path d="M95 31 Q110 33 118 43 Q106 47 95 47 Z" fill="#4d5466"/>
  <path d="M96 40 Q106 41 116 43" stroke="#2c3245" stroke-width="1.6" fill="none"/>
  <circle cx="87" cy="35" r="5.5" fill="#fff"/><circle cx="88.2" cy="35.4" r="3.3" fill="#111"/><circle cx="89.3" cy="34.2" r="1.2" fill="#fff"/>
  <path d="M54 85 L53 99 M65 83 L65 99" stroke="#4d5466" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M47 100 L59 100 M59 99 L71 100" stroke="#4d5466" stroke-width="3.2" stroke-linecap="round"/>
</svg>`;
// Finde Paare: zwei Karten, durch einen Strich verbunden
const R_ICON_PAARE = `<svg viewBox="0 0 120 100" width="1.2em" height="1em"><path d="M42 50 L78 50" stroke="#ff9f43" stroke-width="7" stroke-linecap="round"/>
  <circle cx="42" cy="50" r="6" fill="#ff9f43"/><circle cx="78" cy="50" r="6" fill="#ff9f43"/>
  <rect x="4" y="22" width="38" height="56" rx="8" fill="#fff" stroke="#4d96ff" stroke-width="4"/><rect x="78" y="22" width="38" height="56" rx="8" fill="#fff" stroke="#4d96ff" stroke-width="4"/>
  <text x="23" y="63" font-size="36" font-weight="700" text-anchor="middle" fill="#ef6f6c" font-family="Andika, sans-serif">A</text>
  <text x="97" y="63" font-size="36" font-weight="700" text-anchor="middle" fill="#ef6f6c" font-family="Andika, sans-serif">A</text></svg>`;
// Rennbahn: das Noto-🏎️ sitzt im Bild ganz unten – hier auf die Mitte geschoben (Inhalt reicht von y 67 bis 124)
const R_ICON_RENN = `<svg viewBox="0 31 128 128" width="1em" height="1em"><image href="emoji/1f3ce.svg" x="0" y="0" width="128" height="128"/></svg>`;
// Buchstaben finden: links das gesuchte A, rechts ein Feld mit Buchstaben – die gefundenen A sind grün
const R_ICON_FINDEN = `<svg viewBox="0 0 120 100" width="1.2em" height="1em">
  <rect x="3" y="27" width="38" height="46" rx="8" fill="#fff" stroke="#ff9f43" stroke-width="5"/>
  <text x="22" y="62" font-size="34" font-weight="700" text-anchor="middle" fill="#1b1b2f" font-family="Andika, sans-serif">A</text>
  <path d="M46 50 L56 50 M52 44 L58 50 L52 56" stroke="#9aa3b5" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  [["A", 62, 8, 1], ["M", 91, 8, 0], ["B", 62, 52, 0], ["A", 91, 52, 1]].map(([b, x, y, ok]) =>
    `<rect x="${x}" y="${y}" width="26" height="40" rx="6" fill="${ok ? "#d9f5df" : "#fff"}" stroke="${ok ? "#2e9e44" : "#4d96ff"}" stroke-width="3.5"/>` +
    `<text x="${x + 13}" y="${y + 29}" font-size="24" font-weight="700" text-anchor="middle" fill="#1b1b2f" font-family="Andika, sans-serif">${b}</text>`).join("") + `</svg>`;
// Versteckte Wörter: eine große Lupe vor einer Hand und einem Schuh (Hand + Schuh = Handschuh)
const R_ICON_KOMPO = `<svg viewBox="-2 -2 104 104" width="1em" height="1em">
  <image href="emoji/270b.svg" x="12" y="29" width="29" height="29"/><image href="emoji/1f45f.svg" x="48" y="28" width="31" height="31"/>
  <line x1="75" y1="75" x2="95" y2="96" stroke="#8d6e63" stroke-width="11" stroke-linecap="round"/>
  <circle cx="45" cy="44" r="41" fill="#e3f2ff" fill-opacity=".22" stroke="#5c6f7e" stroke-width="5.5"/>
  <path d="M17 28 Q25 13 41 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/></svg>`;
const R_ICON_JN = `<svg viewBox="0 0 120 100" width="1.2em" height="1em"><text x="30" y="70" font-size="58" text-anchor="middle">👍</text><text x="90" y="70" font-size="58" text-anchor="middle">👎</text></svg>`;

// Spiele der Entdeckungsreise (dazu kommen in app.js „Färb es ein“, „Ballon-Jagd“ und „Mein Zoo“ – siehe unten)
const R_SPIELE = [
  { id: "r_farbe",  ico: R_ICON_FARBE, name: "Farben zuordnen" },
  { id: "r_form",   ico: R_ICON_FORM,  name: "Formen zuordnen" },
  { id: "r_gleich", ico: R_ICON_PAARE, name: "Finde Paare" },
  { id: "r_angeln", ico: R_ICON_ANGEL, name: "Fische angeln" },
  { id: "r_finden", ico: R_ICON_FINDEN, name: "Buchstaben finden" },
  { id: "r_malen",  ico: "🖍️", name: "Buchstaben ausmalen" },
  { id: "r_renn",   ico: R_ICON_RENN, name: "Rennbahn bauen" },
];
// neue Spiele im ABC-Abenteuer
const R_ABC_SPIELE = {
  laut: { id: "laut", ico: R_ICON_SUPPE, name: "Buchstabensuppe", zeige: "Buchstaben&shy;suppe" },
  jn:   { id: "jn", ico: R_ICON_JN, name: "Ja oder Nein?" },          // steht seit 5.2 im Lese-Profi (als erstes Spiel)
  kompo: { id: "kompo", ico: R_ICON_KOMPO, name: "Versteckte Wörter", zeige: "Versteckte Wörter" },
};

const R_LV = {
  // Farben: Stufe 1 zwei Grundfarben, Stufe 2 drei Farben, Stufe 3 vier Farben auf verschiedenen Formen (nur die Farbe zählt)
  r_farbe:  [null, { n: 2 }, { n: 3 }, { n: 4, formen: true }],
  // Formen: Stufe 1 alles gleiche Farbe, Stufe 2 bunt (nur die Form zählt), Stufe 3 Formen, die in Buchstaben stecken
  r_form:   [null, { n: 2, einfarbig: true }, { n: 3 }, { n: 4, buchst: true }],
  // Finde Paare: links und rechts dieselben Sachen – Stufe 1 drei Paare (Buchstaben und Formen), Stufe 2 vier Paare
  // (Buchstaben, Formen und Bilder), Stufe 3 fünf Paare aus Buchstaben, die sich ähnlich sehen (b d p q, M N W …)
  r_gleich: [null, { n: 3, art: "mix" }, { n: 4, art: "bunt" }, { n: 5, art: "aehnlich" }],
  // Fische angeln: Stufe 1 zwei Farben (4 Fische), Stufe 2 Buchstaben, alle Fische gleiche Farbe (6 Fische + Stiefel), Stufe 3 Buchstaben in zwei Farben (8 Fische + Stiefel)
  r_angeln: [null, { n: 4, art: "farbe", farben: 2 }, { n: 6, art: "buchst", farben: 1, stiefel: true }, { n: 8, art: "buchst", farben: 2, stiefel: true, anz: [3, 6] }],
  // Buchstaben finden: im Feld alle gleichen Buchstaben suchen
  r_finden: [null, { n: 6, z: 2 }, { n: 9, z: 3 }, { n: 12, z: 4, gemischt: true }],
  r_malen:  [null, { set: 1 }, { set: 2 }, { set: 3 }],
  // Buchstabensuppe: Emil sagt die Laute einzeln, das Kind findet die Buchstaben – Stufe 1 Buchstabensuppe nur mit den
  // Lauten des Wortes, Stufe 2 Suppe mit falschen Buchstaben, Stufe 3 Tastatur (ABC oder QWERTZ)
  laut:     [null, { art: "suppe" }, { art: "salat" }, { art: "tasten" }],
  // Ja oder Nein?: Stufe 1 Bild + kurzer Satz, Stufe 2 kurze Sätze, Stufe 3 längere Sätze
  jn:       [null, { bild: true }, {}, {}],
  // Rennbahn bauen: Stufe 1 ganze Strecke als Vorlage, 2 Bahnstücke zur Wahl, nur gerade Buchstaben; Stufe 2 Vorlage
  // gestrichelt, 3 Stücke, dazu Kurven; Stufe 3 keine Vorlage, nichts blinkt, Reihenfolge frei, 5 Stücke (auch spiegelverkehrte)
  r_renn:   [null, { n: 2, vorlage: "voll" }, { n: 3, vorlage: "strich" }, { n: 5, vorlage: "keine", frei: true, aehnlich: true }],
  // Versteckte Wörter: Stufe 1 drei Bilder, Stufe 2 vier Bilder (eines passt fast), Stufe 3 vier Wörter zum Lesen
  kompo:    [null, { n: 3, art: "bild" }, { n: 4, art: "bild" }, { n: 4, art: "wort" }],
};

// ---- feste Ansagen ----
const R_MSG = {
  gruss: "Hallo! Ich bin Emil, die Eule. Komm mit auf Entdeckungsreise! Such dir ein Spiel aus.",
  name: "Entdeckungsreise",
  farbe: { frage: "Finde die gleiche Farbe!" },
  form: { frage: "Das Monster hat Hunger! Gib ihm die passende Form.", mjam: "Mjam, lecker!", baeh: "Die passt nicht in den Bauch." },
  gleich: { frage: "Finde die Paare!", erklaer: "Schau auf eine Sache auf der einen Seite und dann auf die gleiche Sache auf der anderen Seite.",
    passtNicht: "Das passt nicht zusammen. Schau noch einmal genau." },
  angeln: { alle: "Du hast alle gesuchten Fische geangelt!", stiefel: "Hoppla, ein alter Stiefel!" },
  finden: { alle: "Du hast alle gefunden!" },
  malen: { farbe: "Such dir eine Farbe aus.", sticker: "Such dir Sticker aus.", tipp: "Schau auf den Buchstaben, dann malst du ihn an.",
    tippSticker: "Schau auf den Buchstaben, dann klebst du Sticker darauf.", voll: "Schön! Wenn du fertig bist, schau auf Fertig." },
  laut: { suppe: "Hol die Buchstaben aus der Suppe!", tasten: "Schreib die Buchstaben, die du hörst.",
    ansage: "Ich sage dir die Buchstaben nacheinander.", hoer: "Hör noch einmal:", brauchen: "Wir brauchen jetzt" },
  jn: { frage: "Stimmt das?", lies: "Lies den Satz. Stimmt das?", nochmal: "Lies den Satz noch einmal genau." },
  renn: { bau: "Bau die Rennbahn!", frage: "Welches Bahnstück passt hier?", erklaer: "Schau, wo es blinkt. Dort kommt das nächste Bahnstück hin.",
    frei: "Welches Stück fehlt noch?", falsch: "Dieses Stück passt hier nicht.", schau: "Schau, wie die Strecke hier weitergeht.", tipp: "Schau, dieses Stück passt.",
    los: "Achtung, fertig, los!", fertig: "Geschafft! Das Auto ist über die ganze Rennbahn gefahren." },
  kompo: { frage: "Welche zwei Wörter hörst du?", erklaer: "In diesem Wort verstecken sich zwei Wörter. Finde beide!", noch: "Ein Wort fehlt noch." },
};

// ---- Farben und Formen ----
const R_FARB_POOL = [null, ["rot", "blau", "gelb", "grün"], ["rot", "blau", "gelb", "grün", "orange", "lila"],
  ["rot", "blau", "gelb", "grün", "orange", "lila", "rosa", "braun"]];
const R_FARBE_HEX = { rot: "#e53935", blau: "#1e6fd9", gelb: "#ffd600", grün: "#2e9e44", orange: "#fb8c00", lila: "#8e44ad", rosa: "#f48fb1", braun: "#8d5524" };
const R_BALLON_FARBEN = { rot: "roten", blau: "blauen", gelb: "gelben", grün: "grünen" };
const R_STERN = (() => { let d = ""; for (let i = 0; i < 10; i++) { const r = i % 2 ? 19 : 44, a = Math.PI / 5 * i - Math.PI / 2; d += (i ? "L" : "M") + (50 + r * Math.cos(a)).toFixed(1) + " " + (54 + r * Math.sin(a)).toFixed(1) + " "; } return d + "Z"; })();
const R_FORMEN = [
  { id: "kreis",   n: "ein Kreis",   a: "einen Kreis",   d: `<circle cx="50" cy="50" r="42"/>` },
  { id: "dreieck", n: "ein Dreieck", a: "ein Dreieck",   d: `<path d="M50 6 L94 90 L6 90 Z"/>` },
  { id: "viereck", n: "ein Viereck", a: "ein Viereck",   d: `<rect x="10" y="10" width="80" height="80" rx="3"/>` },
  { id: "stern",   n: "ein Stern",   a: "einen Stern",   d: `<path d="${R_STERN}"/>` },
  { id: "herz",    n: "ein Herz",    a: "ein Herz",      d: `<path d="M50 90 C20 68 5 50 5 32 C5 15 18 7 30 7 C40 7 47 13 50 21 C53 13 60 7 70 7 C82 7 95 15 95 32 C95 50 80 68 50 90 Z"/>` },
];
// Formen, die in Buchstaben stecken (Stufe 3): als dicke Linie gezeichnet
const R_LINIEN = [
  { id: "strich",   n: "ein Strich",   a: "einen Strich",   da: "Den Strich",   L: "I", s: "M50 8 L50 92" },
  { id: "bogen",    n: "ein Bogen",    a: "einen Bogen",    da: "Den Bogen",    L: "C", s: "M78 20 A38 40 0 1 0 78 80" },
  { id: "kreuz",    n: "ein Kreuz",    a: "ein Kreuz",      da: "Das Kreuz",    L: "X", s: "M14 14 L86 86 M86 14 L14 86" },
  { id: "winkel",   n: "ein Winkel",   a: "einen Winkel",   da: "Den Winkel",   L: "L", s: "M26 8 L26 88 L82 88" },
  { id: "zickzack", n: "ein Zickzack", a: "einen Zickzack", da: "Den Zickzack", L: "Z", s: "M16 14 L84 14 L16 86 L84 86" },
  { id: "dach",     n: "ein Dach",     a: "ein Dach",       da: "Das Dach",     L: "A", s: "M10 88 L50 10 L90 88" },
  { id: "ring",     n: "ein Ring",     a: "einen Ring",     da: "Den Ring",     L: "O", s: "M50 8 A36 42 0 1 0 50.1 8" },
];
function rFormSVG(f, col) {
  return f.s ? `<svg viewBox="-6 -6 112 112" width="1em" height="1em"><path d="${f.s}" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    : `<svg viewBox="0 0 100 100" width="1em" height="1em"><g fill="${col}">${f.d}</g></svg>`;
}

// ---- Buchstaben ausmalen: Texte, Bilder und Striche stehen in buchstaben-geschichten.js (gemeinsam mit „Buchstaben entdecken“) ----
const R_MAL_STUFE = [null, [..."AEFHIKLMNTVWXYZ"], [..."BCDGJOPQRSUÄÖÜ"], [..."abcdefghijklmnopqrstuvwxyzäöüß"]];   // ß nur klein (es gibt kein großes ß)
const R_MAL_FARBEN = Object.entries(R_FARBE_HEX);               // Farbtöpfe (dazu „bunt“)
const rMalKlein = k => k !== k.toUpperCase() || k === "ß";
// so wird der Buchstabe genannt (gesprochen: großer Buchstabe -> Buchstaben-Tondatei)
// ß: immer der Buchstabenname „scharfe S“, nie der Laut und ohne „groß/klein“ (es gibt kein großes ß)
const rMalName = (k, sprechen) => k === "ẞ" || k === "ß" ? (sprechen ? "scharfe Es" : "scharfe S")
  : `${rMalKlein(k) ? "kleine" : "große"} ${sprechen ? k.toUpperCase() : k}`;
const rMalAuftrag = (k, sprechen) => `Hier ist das ${rMalName(k, sprechen)}.`;
const R_MAL_STICKER = ["⭐", "❤️", "🌸", "🦋", "🍓", "🐞", "🌈", "🍎"];
const R_MAL_WERKZEUGE = [["pinsel", "🖌️", "Pinsel"], ["buntstift", "🖍️", "Buntstift"], ["acryl", "🎨", "Acrylfarbe"], ["sticker", "🌟", "Sticker"]];
const rMalAufbau = (k, sprechen) => `Schau, so ist das ${rMalName(k, sprechen)} aufgebaut.`;
const rMalTeil = (k, txt, sprechen) => txt.replace(/#/g, sprechen ? k.toUpperCase() : k);

// ---- Buchstabensuppe: Wörter (Wort, Bild). Schwierigkeit wird aus dem Wort bestimmt (rLautKat). ----
const R_LAUT_LISTE = [
  // lautgetreu, ohne Mitlaut-Verbindungen
  ["Oma", "👵"], ["Opa", "👴"], ["Uno", "🃏"], ["Uhu", "🦉"], ["Rad", "🚲"], ["Hut", "👒"], ["Bus", "🚌"], ["rot", "🔴"], ["Tor", "🥅"], ["Ufo", "🛸"], ["Wal", "🐋"],
  ["Kino", "🎬"], ["Note", "🎵"], ["Rabe", R_BILD_RABE], ["Sofa", "🛋️"], ["Hose", "👖"], ["Rose", "🌹"], ["Nase", "👃"], ["Dose", "🥫"],
  ["Lupe", "🔍"], ["Igel", "🦔"], ["Esel", "🫏"], ["Mama", "👩"], ["Papa", "👨"], ["Lama", "🦙"], ["Dino", "🦕"], ["Kanu", "🛶"],
  ["Puma", "🐆"], ["Limo", "🥤"], ["Hase", "🐰"], ["Mofa", "🛵"], ["Säge", "🪚"], ["Löwe", "🦁"],
  ["Gabel", "🍴"], ["Nudel", "🍝"], ["Pudel", "🐩"], ["Kamel", "🐫"], ["Salat", "🥗"], ["Tiger", "🐯"], ["Pilot", "🧑‍✈️"],
  ["Pirat", "🏴‍☠️"], ["Biber", "🦫"], ["Radio", "📻"], ["Koala", "🐨"], ["Paket", "📦"], ["Nebel", "🌫️"], ["Kabel", "🔌"],
  ["Tomate", "🍅"], ["Banane", "🍌"], ["Melone", "🍈"], ["Rakete", "🚀"], ["Kamera", "📷"], ["Ananas", "🍍"], ["Telefon", "☎️"],
  ["Bär", "🐻"], ["Tür", "🚪"], ["Kiwi", "🥝"], ["Kuli", "🖊️"], ["Käse", "🧀"], ["Jojo", "🪀"], ["Besen", "🧹"], ["Regen", "🌧️"],
  ["Komet", "☄️"], ["Käfer", "🪲"], ["Küken", "🐤"], ["Kokos", "🥥"], ["Lineal", "📏"], ["Roboter", "🤖"],
  // au, ei, eu
  ["Eis", "🍦"], ["Maus", "🐭"], ["Haus", "🏠"], ["Baum", "🌳"], ["Auto", "🚗"], ["Auge", "👁️"], ["Eule", "🦉"], ["Bein", "🦵"],
  ["Reis", "🍚"], ["Seife", "🧼"], ["Feuer", "🔥"], ["Raupe", "🐛"], ["Taube", "🕊️"], ["Eimer", "🪣"], ["Leiter", "🪜"], ["Daumen", "👍"],
  ["Seil", "🪢"], ["Geige", "🎻"], ["Bauer", "🧑‍🌾"], ["Ameise", "🐜"], ["Reifen", "🛞"], ["Papagei", "🦜"], ["Polizei", "🚓"],
  // sch, ch, ck
  ["Schaf", "🐑"], ["Fisch", "🐟"], ["Buch", "📖"], ["Koch", "🧑‍🍳"], ["Schal", "🧣"], ["Socke", "🧦"], ["Dusche", "🚿"],
  ["Kuchen", "🎂"], ["Muschel", "🐚"], ["Tasche", "👜"], ["Schere", "✂️"], ["Schule", "🏫"], ["Wecker", "⏰"], ["Rucksack", "🎒"],
  ["Jacke", "🧥"], ["Mücke", "🦟"],
  // Mitlaut-Verbindungen
  ["Brot", "🍞"], ["Gras", "🌿"], ["Glas", "🥛"], ["Kran", "🏗️"], ["Ente", "🦆"], ["Zelt", "⛺"], ["Pilz", "🍄"], ["Blume", "🌷"],
  ["Stern", "⭐"], ["Wolke", "☁️"], ["Kerze", "🕯️"], ["Gurke", "🥒"], ["Krone", "👑"], ["Lampe", "💡"], ["Ampel", "🚦"], ["Apfel", "🍎"],
  ["Zebra", "🦓"], ["Wurst", "🌭"], ["Torte", "🍰"], ["Frosch", "🐸"], ["Brezel", "🥨"], ["Kirsche", "🍒"], ["Flasche", "🍾"],
  ["Krokodil", "🐊"], ["Fenster", "🪟"], ["Prinz", "🤴"], ["Katze", "🐈"],
  ["Wolf", "🐺"], ["Herz", "❤️"], ["Salz", "🧂"], ["Wurm", "🪱"], ["Nest", "🪺"], ["Panda", "🐼"], ["Krake", "🐙"], ["Palme", "🌴"],
  ["Anker", "⚓"], ["Insel", "🏝️"], ["Birne", "🍐"], ["Stift", "✏️"], ["Kaktus", "🌵"], ["Planet", "🪐"], ["Drache", "🐉"], ["Delfin", "🐬"],
  ["Kürbis", "🎃"], ["Pinsel", "🖌️"], ["Würfel", "🎲"], ["Traube", "🍇"], ["Glocke", "🔔"], ["Schwan", "🦢"], ["Hamster", "🐹"],
  ["Elefant", "🐘"], ["Traktor", "🚜"], ["Zitrone", "🍋"], ["Paprika", "🫑"], ["Einhorn", "🦄"],
  // alles (doppelte Buchstaben, ie, Dehnungs-h, d/g/b am Ende …)
  ["Kuh", "🐄"], ["Uhr", "⌚"], ["Zug", "🚂"], ["Fee", "🧚"], ["Ball", "⚽"], ["Bett", "🛏️"], ["Zahn", "🦷"], ["Hund", "🐕"],
  ["Kind", "🧒"], ["Mond", "🌙"], ["Schuh", "👟"], ["Sonne", "☀️"], ["Biene", "🐝"], ["Ziege", "🐐"], ["Vogel", "🐦"], ["Puppe", "🪆"],
  ["Tasse", "☕"], ["Teller", "🍽️"], ["Hammer", "🔨"], ["Brille", "👓"], ["Spinne", "🕷️"], ["Schiff", "🚢"],
  ["Ohr", "👂"], ["Fuß", "🦶"], ["Hand", "✋"], ["Mund", "👄"], ["Ring", "💍"], ["Affe", "🐒"], ["Huhn", "🐔"], ["Taxi", "🚕"],
  ["Pizza", "🍕"], ["Honig", "🍯"], ["Robbe", "🦭"], ["Pferd", "🐎"], ["Tanne", "🌲"], ["Löffel", "🥄"], ["Messer", "🔪"], ["Roller", "🛴"],
  ["Butter", "🧈"], ["Karotte", "🥕"], ["Gorilla", "🦍"], ["Zwiebel", "🧅"],
];
// Lautzeichen aus mehreren Buchstaben (werden als ein Stein gelegt)
const R_GRAPH = ["sch", "äu", "au", "eu", "ei", "ie", "ch", "ck", "qu"];
// Aussprache dieser Laute (Lautschrift) für die Tondateien
const R_GRAPH_IPA = { sch: "ʃː", au: "aʊ̯", eu: "ɔʏ̯", "äu": "ɔʏ̯", ei: "aɪ̯", ie: "iː", ch: "çː", ck: "kə", qu: "kv" };
function rGrapheme(w) {
  const out = [], lw = w.toLowerCase();
  for (let i = 0; i < w.length;) { const g = R_GRAPH.find(x => lw.startsWith(x, i)); const n = g ? g.length : 1; out.push(w.slice(i, i + n)); i += n; }
  return out;
}
// 1 lautgetreu, 2 + au/ei/eu, 3 + sch/ch/ck, 4 + Mitlaut-Verbindungen (br, st …), 5 alles
function rLautKat(w) {
  const lw = w.toLowerCase();
  let k = 1;
  if (/au|äu|eu|ei/.test(lw)) k = 2;
  if (/sch|ch|ck/.test(lw)) k = 3;
  const gs = rGrapheme(lw), kons = g => !/^([aeiouäöüy]|au|äu|eu|ei|ie)$/.test(g);
  for (let i = 0; i + 1 < gs.length; i++) if (kons(gs[i]) && kons(gs[i + 1])) k = Math.max(k, 4);
  const ohne = lw.replace(/sch|ch|ck/g, "#");
  if (/([a-zäöü])\1/.test(ohne) || /ie|ß|v|qu|x|y|c/.test(ohne) || /h(?![aeiouäöü])/.test(ohne) || /[bdg]$/.test(lw)) k = 5;
  return k;
}
// Ausnahmen: diese Wörter gehören trotzdem in Stufe 1 (Wunsch: ganz einfache, bekannte Wörter)
const R_LAUT_STUFE1 = ["Rad"];
const R_LAUT = R_LAUT_LISTE.map(([w, e]) => ({ w, e, k: R_LAUT_STUFE1.includes(w) ? 1 : rLautKat(w), n: w.length }));
const R_LAUT_STUFEN = ["", "nur lautgetreue Wörter (Kino, Note, Tomate)", "dazu au, ei, eu (Maus, Eule)", "dazu sch, ch, ck (Schaf, Buch, Socke)",
  "dazu br, gr, st … (Brot, Stern, Frosch)", "alle Wörter (auch Sonne, Biene, Zahn, Hund)"];

// ---- Ja oder Nein? (Stufe 2: kurze Sätze, Stufe 3: längere Sätze). j = stimmt; k = so ist es richtig ----
const R_JN = [null, null, [
  { t: "Ein Fisch kann schwimmen.", j: true }, { t: "Eine Katze hat vier Beine.", j: true }, { t: "Schnee ist kalt.", j: true },
  { t: "Eine Zitrone ist gelb.", j: true }, { t: "Ein Vogel hat Federn.", j: true }, { t: "Ein Hund kann bellen.", j: true },
  { t: "Eine Kuh gibt Milch.", j: true }, { t: "Ein Ball ist rund.", j: true }, { t: "Gras ist grün.", j: true },
  { t: "Ein Auto hat Räder.", j: true }, { t: "Eine Maus ist klein.", j: true }, { t: "Ein Elefant ist groß.", j: true },
  { t: "Eine Biene kann fliegen.", j: true }, { t: "Nachts ist es dunkel.", j: true }, { t: "Ein Hase hat lange Ohren.", j: true },
  { t: "Feuer ist heiß.", j: true }, { t: "Eine Banane ist gelb.", j: true }, { t: "Ein Baby ist klein.", j: true },
  { t: "Ein Fisch kann fliegen.", j: false, k: "Denn ein Fisch kann schwimmen, aber nicht fliegen." },
  { t: "Eine Kuh kann fliegen.", j: false, k: "Denn eine Kuh hat keine Flügel." },
  { t: "Schnee ist heiß.", j: false, k: "Denn Schnee ist kalt." },
  { t: "Ein Hund kann sprechen.", j: false, k: "Denn ein Hund kann bellen, aber nicht sprechen." },
  { t: "Ein Elefant ist klein.", j: false, k: "Denn ein Elefant ist groß." },
  { t: "Eis ist warm.", j: false, k: "Denn Eis ist kalt." },
  { t: "Eine Banane ist blau.", j: false, k: "Denn eine Banane ist gelb." },
  { t: "Eine Maus ist riesig.", j: false, k: "Denn eine Maus ist klein." },
  { t: "Gras ist rot.", j: false, k: "Denn Gras ist grün." },
  { t: "Ein Ball ist eckig.", j: false, k: "Denn ein Ball ist rund." },
  { t: "Ein Vogel hat ein Fell.", j: false, k: "Denn ein Vogel hat Federn." },
  { t: "Eine Zitrone ist schwarz.", j: false, k: "Denn eine Zitrone ist gelb." },
  { t: "Eine Katze hat zwei Beine.", j: false, k: "Denn eine Katze hat vier Beine." },
  { t: "Ein Baum kann laufen.", j: false, k: "Denn ein Baum hat keine Beine." },
  { t: "Feuer ist kalt.", j: false, k: "Denn Feuer ist heiß." },
  { t: "Nachts ist es hell.", j: false, k: "Denn nachts ist es dunkel." },
  { t: "Ein Hase hat kurze Ohren.", j: false, k: "Denn ein Hase hat lange Ohren." },
  { t: "Ein Auto kann schwimmen.", j: false, k: "Denn ein Auto fährt auf der Straße." },
], [
  { t: "Im Winter ist es kalt, und manchmal schneit es.", j: true },
  { t: "Mit einer Schere kann man Papier schneiden.", j: true },
  { t: "Wenn es regnet, braucht man einen Regenschirm.", j: true },
  { t: "Ein Igel hat Stacheln auf dem Rücken.", j: true },
  { t: "Am Morgen geht die Sonne auf.", j: true },
  { t: "Mit einer Zahnbürste putzt man die Zähne.", j: true },
  { t: "Ein Frosch kann gut springen und schwimmen.", j: true },
  { t: "Eine Woche hat sieben Tage.", j: true },
  { t: "Im Sommer ist es meistens warm.", j: true },
  { t: "Eine Kuh frisst gern Gras auf der Wiese.", j: true },
  { t: "Mit einem Löffel isst man Suppe.", j: true },
  { t: "Wenn man Durst hat, trinkt man etwas.", j: true },
  { t: "Ein Pinguin kann nicht fliegen, aber gut schwimmen.", j: true },
  { t: "In der Nacht leuchten am Himmel die Sterne.", j: true },
  { t: "Mit Handschuhen bleiben die Hände warm.", j: true },
  { t: "Ein Huhn legt Eier.", j: true },
  { t: "Mit einem Löffel schneidet man Brot.", j: false, k: "Denn Brot schneidet man mit einem Messer." },
  { t: "Im Sommer schneit es jeden Tag.", j: false, k: "Denn im Sommer ist es meistens warm." },
  { t: "Ein Fisch wohnt auf einem Baum.", j: false, k: "Denn ein Fisch wohnt im Wasser." },
  { t: "Am Abend geht die Sonne auf.", j: false, k: "Denn am Abend geht die Sonne unter." },
  { t: "Wenn es regnet, bleibt die Straße trocken.", j: false, k: "Denn wenn es regnet, wird die Straße nass." },
  { t: "Eine Woche hat zehn Tage.", j: false, k: "Denn eine Woche hat sieben Tage." },
  { t: "Ein Elefant passt in eine Hosentasche.", j: false, k: "Denn ein Elefant ist viel zu groß dafür." },
  { t: "Eine Kuh legt Eier.", j: false, k: "Denn Eier legt ein Huhn." },
  { t: "In der Nacht scheint immer die Sonne.", j: false, k: "Denn in der Nacht leuchten der Mond und die Sterne." },
  { t: "Mit Handschuhen bleiben die Füße warm.", j: false, k: "Denn Handschuhe zieht man an die Hände." },
  { t: "Ein Pinguin fliegt hoch über die Wolken.", j: false, k: "Denn ein Pinguin kann nicht fliegen." },
  { t: "Mit einer Zahnbürste kämmt man die Haare.", j: false, k: "Denn mit einer Zahnbürste putzt man die Zähne." },
  { t: "Schnee ist warm und grün.", j: false, k: "Denn Schnee ist kalt und weiß." },
  { t: "Ein Igel ist weich wie ein Kissen.", j: false, k: "Denn ein Igel hat Stacheln." },
  { t: "Eine Schnecke ist schneller als ein Auto.", j: false, k: "Denn eine Schnecke ist sehr langsam." },
  { t: "Wenn man Hunger hat, geht man schlafen.", j: false, k: "Denn wenn man Hunger hat, isst man etwas." },
]];
// Lob bei „Ja oder Nein?“ – passt vor „Denn …“
const R_JN_LOB = ["Genau!", "Richtig!"];
// Stufe 1: „Das ist ein Hund.“ – Wörter mit Bild, Einzahl, kurz
const R_JN_BILD = ["Affe", "Apfel", "Ameise", "Ananas", "Auto", "Banane", "Baum", "Bär", "Biene", "Buch", "Blume", "Brot", "Bus", "Ente", "Esel", "Eis",
  "Fisch", "Frosch", "Gabel", "Haus", "Hase", "Hund", "Hut", "Igel", "Katze", "Kuh", "Käse", "Kerze", "Krone", "Löwe", "Mond", "Maus", "Nase", "Pilz",
  "Rakete", "Schaf", "Schuh", "Sonne", "Stern", "Tiger", "Tomate", "Uhr", "Vogel", "Wal", "Zebra", "Zug", "Ball", "Pferd", "Schwein", "Elefant", "Kamel", "Schnecke"];
const rJnWoerter = () => WORDS.filter(w => !w.pl && w.e && R_EIN[w.g] && R_JN_BILD.includes(w.w));

// ---- Zusammengesetzte Hauptwörter (Versteckte Wörter, Wörter-Puzzle) ----
// "Wort Artikel Bild | Teil 1 | Teil 2 | falsch (passt fast) | falsch (passt gar nicht)"
const R_KOMPO = [
  "Handschuh der 🧤 | Hand die ✋ | Schuh der 👞 | Fuß der 🦶 | Mond der 🌙",
  "Schneemann der ☃️ | Schnee der ❄️ | Mann der 👨 | Frau die 👩 | Ball der ⚽",
  "Sonnenblume die 🌻 | Sonne die ☀️ | Blume die 🌷 | Mond der 🌙 | Auto das 🚗",
  "Sonnenbrille die 🕶️ | Sonne die ☀️ | Brille die 👓 | Auge das 👁️ | Fisch der 🐟",
  "Regenbogen der 🌈 | Regen der 🌧️ | Bogen der 🏹 | Wolke die ☁️ | Hund der 🐕",
  "Eisbär der 🐻‍❄️ | Eis das 🧊 | Bär der 🐻 | Hund der 🐕 | Blume die 🌷",
  "Wassermelone die 🍉 | Wasser das 💧 | Melone die 🍈 | Apfel der 🍎 | Schuh der 👞",
  "Autobahn die 🛣️ | Auto das 🚗 | Bahn die 🚆 | Bus der 🚌 | Blume die 🌷",
  "Spiegelei das 🍳 | Spiegel der 🪞 | Ei das 🥚 | Huhn das 🐔 | Auto das 🚗",
  "Erdnuss die 🥜 | Erde die 🌍 | Nuss die 🌰 | Mond der 🌙 | Schuh der 👞",
  "Polizeiauto das 🚓 | Polizei die 👮 | Auto das 🚗 | Bus der 🚌 | Blume die 🌷",
  "Federball der 🏸 | Feder die 🪶 | Ball der ⚽ | Vogel der 🐦 | Hut der 🎩",
  "Wasserhahn der 🚰 | Wasser das 💧 | Hahn der 🐓 | Huhn das 🐔 | Mond der 🌙",
  "Schildkröte die 🐢 | Schild das 🛡️ | Kröte die 🐸 | Schnecke die 🐌 | Auto das 🚗",
  "Seehund der 🦭 | See der 🏞️ | Hund der 🐕 | Katze die 🐈 | Brille die 👓",
  "Spinnennetz das 🕸️ | Spinne die 🕷️ | Netz das 🥅 | Käfer der 🐞 | Hut der 🎩",
  "Fußball der ⚽ | Fuß der 🦶 | Ball der 🏐 | Hand die ✋ | Mond der 🌙",
  "Zahnrad das ⚙️ | Zahn der 🦷 | Rad das 🛞 | Mund der 👄 | Blume die 🌷",
  "Blumentopf der 🪴 | Blume die 🌷 | Topf der 🍲 | Baum der 🌳 | Schuh der 👞",
  "Tannenbaum der 🎄 | Tanne die 🌲 | Baum der 🌳 | Blume die 🌷 | Auto das 🚗",
].map(z => {
  const [k, ...r] = z.split("|").map(x => { const [w, g, e] = x.trim().split(" "); return { w, g, e }; });
  return Object.assign(k, { t: r.slice(0, 2), f: r.slice(2) });
});
// eigenes Bild für die Nuss (das Emoji 🌰 ist eine Kastanie und wird leicht verwechselt): eine Walnuss
const R_NUSS_BILD = `<svg viewBox="0 0 100 100" width="1em" height="1em"><g transform="translate(50 52) scale(1.2) translate(-36 -54)">
  <ellipse cx="36" cy="54" rx="28" ry="32" fill="#d6a064" stroke="#7a4a1f" stroke-width="3"/>
  <path d="M36 22 Q31 54 36 86" stroke="#7a4a1f" stroke-width="3" fill="none"/>
  <path d="M14 42 Q22 46 18 54 Q24 60 16 66 M24 32 Q30 38 26 46 M24 62 Q30 70 24 78 M58 42 Q50 46 54 54 Q48 60 56 66 M48 32 Q42 38 46 46 M48 62 Q42 70 48 78" stroke="#9a6430" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M20 34 Q26 26 32 25" stroke="#f3d3a6" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`;
R_KOMPO.forEach(k => [...k.t, ...k.f].forEach(x => { if (x.w === "Nuss") x.e = R_NUSS_BILD; }));
// wie die Teile im Wort stehen: Tanne + n + baum (Fugen-n), Erd(e) + nuss (e fällt weg)
function rKompoAufbau(k) {
  const a = k.t[0].w, n2 = k.t[1].w.length, stamm = k.w.slice(0, -n2), b = k.w.slice(-n2);
  if (stamm.length > a.length && stamm.toLowerCase().startsWith(a.toLowerCase())) return { a: stamm.slice(0, a.length), fuge: stamm.slice(a.length), b, weg: "" };
  if (a.length > stamm.length && a.toLowerCase().startsWith(stamm.toLowerCase())) return { a: stamm, fuge: "", b, weg: a.slice(stamm.length) };
  return { a: stamm, fuge: "", b, weg: "" };
}
// Auflösung: „Tanne und Baum zusammen ergibt Tannenbaum. Dazwischen kommt noch ein Enn.“ (Buchstaben immer mit Namen)
const rKompoName = b => { const B = b.toUpperCase(); return LETTER_NAMES[B] || B; };
// „Bei Erde fällt das e am Ende weg.“ – klein geschrieben, damit der Satz eine einzige Aufnahme ist (nicht zerstückelt);
// gesprochen wird der Buchstabenname (in stimmen/sammeln.js mit Lautschrift festgelegt)
const rKompoWeg = b => /^[aeiouäöü]$/i.test(b) ? `das ${b.toLowerCase()}` : `ein ${rKompoName(b)}`;
const rKompoErgibt = k => {
  const x = rKompoAufbau(k);
  return `${k.t[0].w} und ${k.t[1].w} zusammen ergibt ${k.w}.` + (x.fuge ? ` Dazwischen kommt noch ein ${rKompoName(x.fuge)}.`
    : x.weg ? ` Bei ${k.t[0].w} fällt ${rKompoWeg(x.weg)} am Ende weg.` : "");
};
// Wörter-Puzzle: die Steine so, wie sie im Wort stehen (Sonnen + Blume, Erd + Nuss) – so spricht Emil sie auch
const rKompoSteine = k => { const n = k.t[1].w.length; return [k.w.slice(0, -n), k.t[1].w]; };
const rKompoGelegt = k => { const [a, b] = rKompoSteine(k); return `${a} und ${b} zusammen ergibt ${k.w}.`; };
const rKompoNicht = (x, k) => `${x.w} hörst du nicht in ${k.w}.`;

// ---- Rennbahn bauen: Buchstaben je Stufe und die Bahnstücke ----
const R_RENN_STUFE = [null, [..."ILTVXHF"], [..."EANKZMWYCOUJDP"], [..."BRSGQ", ..."abcdehnopqru"]];
const R_RENN_FORMEN = {
  senk:  { s: "M50 12 L50 88", n: "Gerade Bahn" },
  waag:  { s: "M12 50 L88 50", n: "Gerade Bahn" },
  schrR: { s: "M22 12 L78 88", n: "Schräge Bahn" },
  schrL: { s: "M78 12 L22 88", n: "Schräge Bahn" },
  bogL:  { s: "M78 16 Q16 16 16 50 Q16 84 78 84", n: "Kurve" },
  bogR:  { s: "M22 16 Q84 16 84 50 Q84 84 22 84", n: "Kurve" },
  bogO:  { s: "M16 80 Q16 18 50 18 Q84 18 84 80", n: "Kurve" },
  bogU:  { s: "M16 20 Q16 82 50 82 Q84 82 84 20", n: "Kurve" },
  kreis: { s: "M50 14 Q14 14 14 50 Q14 86 50 86 Q86 86 86 50 Q86 14 50 14", n: "Runde Bahn" },
  welle: { s: "M78 22 Q70 12 50 12 Q26 12 26 31 Q26 47 50 50 Q74 53 74 69 Q74 88 50 88 Q32 88 24 78", n: "Schlangen-Kurve" },
};
// spiegelverkehrtes Gegenstück (Stufe 3: das schwierige falsche Stück)
const R_RENN_PARTNER = { senk: "waag", waag: "senk", schrR: "schrL", schrL: "schrR", bogL: "bogR", bogR: "bogL", bogO: "bogU", bogU: "bogO", kreis: "welle", welle: "kreis" };
const rRennAuftrag = (k, sprechen) => `Bau eine Rennbahn für das ${rMalName(k, sprechen)}.`;
const rRennFertig = (k, sprechen) => `Das Rennauto ist über das ${rMalName(k, sprechen)} gefahren.`;
const R_RENN_LOB = ["Super!", "Toll gemacht!", "Klasse!", "Prima!"];

// ---------------------------------------------------------------------
//  Alle Ansagen (für stimmen/sammeln.js): { saetze: [...], woerter: [...], laute: { sch: "ʃː", … } }
// ---------------------------------------------------------------------
function reiseTexte() {
  const s = [];
  const alle = o => typeof o === "string" ? s.push(o) : Object.values(o).forEach(alle);
  alle(R_MSG);
  R_SPIELE.forEach(g => s.push(g.name));
  Object.values(R_ABC_SPIELE).forEach(g => s.push(g.name));
  s.push("ABC-Abenteuer", "Lese-Profi");
  // Farben
  Object.keys(R_FARBE_HEX).forEach(f => { s.push(`Das ist ${f}.`, `Wir suchen ${f}.`, R_CAP(f)); });
  Object.entries(R_BALLON_FARBEN).forEach(([f, a]) => { s.push(`Angle alle ${a} Fische!`, `Der ist ${f}.`, `Wir suchen die ${a}.`); });
  // Formen
  R_FORMEN.concat(R_LINIEN).forEach(f => { s.push(`Das ist ${f.n}.`, `Wir suchen ${f.a}.`, R_CAP(f.n.split(" ")[1])); if (f.L) s.push(`${f.da} findest du im Buchstaben ${f.L}.`); });
  // Buchstaben (Teile um den Buchstaben herum)
  s.push("Das ist der Buchstabe A.", "Wir suchen den Buchstaben A.", "Finde alle A!", "Finde alle A, große und kleine!",
    "Angle alle Fische mit dem Buchstaben A!", "Großes A und kleines A.");
  // Buchstaben ausmalen (Farbtöpfe, Auftrag, Aufbau und die Beschreibung in ihren Teilen)
  s.push("Bunt", "Fertig", ...R_MAL_WERKZEUGE.map(w => w[2]));
  Object.entries(R_MAL).forEach(([k, def]) => { s.push(rMalAuftrag(k, true), rMalAufbau(k, true), ...def.d.filter(z => !z[2]).map(([x]) => rMalTeil(k, x, true))); });
  // Finde Paare (Bilder): „Das ist der Hund!“ gibt es schon für alle Wörter
  // Laut für Laut
  R_LAUT.forEach(x => s.push(`Hör genau: ${x.w}.`));
  // Ja oder Nein?
  [2, 3].forEach(l => R_JN[l].forEach(x => { s.push(x.t); if (x.k) s.push(x.k); }));
  if (typeof WORDS !== "undefined") rJnWoerter().forEach(w => s.push(`Das ist ${R_EIN[w.g]} ${w.w}.`, `Denn das ist ${R_EIN[w.g]} ${w.w}.`));
  s.push(...R_JN_LOB);
  // Rennbahn bauen
  R_RENN_STUFE.slice(1).flat().forEach(k => s.push(rRennAuftrag(k, true), rRennFertig(k, true)));
  [...new Set(Object.values(R_RENN_FORMEN).map(f => f.n))].forEach(n => s.push(n));
  s.push(...R_RENN_LOB);
  // Versteckte Wörter und Wörter-Puzzle
  const kw = [];
  R_KOMPO.forEach(k => {
    s.push(`Was hörst du in ${k.w}?`, rKompoErgibt(k), rKompoGelegt(k), ...rKompoSteine(k), `Das ist ${k.g} ${k.w}!`, `Lege das Wort ${k.w}.`);
    k.f.forEach(x => s.push(rKompoNicht(x, k)));
    kw.push(k.w, ...k.t.map(x => x.w), ...k.f.map(x => x.w));
  });
  s.push("Silben", "Zusammengesetzte Wörter", "Wörter-Puzzle", "Möchtest du ein Wort aus Silben legen oder aus zwei Wörtern?");
  s.push(...zooTexte());
  return { saetze: s, woerter: [...new Set(R_LAUT.map(x => x.w).concat(kw))], laute: R_GRAPH_IPA };
}

// =====================================================================
//  Spiele (benutzen app.js – erst beim Spielen aufgerufen)
// =====================================================================
const rCol = f => R_FARBE_HEX[f] || "#999";
// Laut oder Lautzeichen (sch, au …) als Tondatei sprechen
// (immer als Laut, auch wenn „Buchstaben sprechen als Name“ eingestellt ist – hier geht es ums Hören der Laute)
function rLautTeil(g) {
  if (g === "ß" || g === "ẞ") return szName();          // ß: immer der Name „scharfes S“, nie der Laut
  const k = slugW(g);
  return AU_SET.laut.has(k) ? { clip: lautPath(k), text: g } : { tts: g };
}
// Buchstabe so, wie er eingestellt ist (groß / klein)
const rZeig = L => S.letterCase === "lower" ? L.toLowerCase() : L.toUpperCase();
const rSagTeile = parts => say("…", "talk", 1, { parts });
// Buchstabe aus der Suppe holen: ein „Blubb“ wie aus dem Wasser gezogen, danach tropft es ab
function rPlatsch() {
  if (!S.sfx || S.muted) return;
  const c = audio(); if (!c) return;
  const t0 = c.currentTime, v = vol01();
  const blubb = (t, f1, f2, dur, vol) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(f1, t0 + t); o.frequency.exponentialRampToValueAtTime(f2, t0 + t + dur);
    g.gain.setValueAtTime(0.0001, t0 + t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * v), t0 + t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + dur);
    o.connect(g); g.connect(c.destination); o.start(t0 + t); o.stop(t0 + t + dur + 0.05);
  };
  blubb(0, 240, 900, 0.14, 0.22);
  // leises Plätschern (gedämpftes Rauschen)
  const len = Math.floor(c.sampleRate * 0.35), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
  const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  f.type = "lowpass"; f.frequency.value = 900; g.gain.value = 0.10 * v;
  src.buffer = buf; src.connect(f); f.connect(g); g.connect(c.destination); src.start(t0 + 0.04);
  // zwei kleine Tropfen
  blubb(0.24, 700, 1500, 0.07, 0.08);
  blubb(0.36, 850, 1800, 0.06, 0.06);
}

// ---- 1) Farben zuordnen ----
function taskRFarbe(t, used) {
  const c = G.cfg;
  const pool = R_FARB_POOL[G.level];
  const ziel = pickFresh(pool.map(w => ({ w })), used).w;
  const andere = shuffle(pool.filter(x => x !== ziel)).slice(0, c.n - 1);
  const formen = shuffle(R_FORMEN.slice());
  const zielForm = c.formen ? formen[0] : R_FORMEN[0];
  const opts = shuffle([ziel, ...andere]).map((f, i) => ({ f, form: c.formen ? formen[(i + 1) % formen.length] : R_FORMEN[0] }));
  return choiceTask(t, {
    content: `<div class="rziel">${rFormSVG(zielForm, rCol(ziel))}</div>`,
    bubble: R_MSG.farbe.frage, letter: null,
    options: opts.map(o => ({ html: `<div class="rform">${rFormSVG(o.form, rCol(o.f))}</div>`, cls: "rformopt", say: R_CAP(o.f), correct: o.f === ziel, f: o.f })),
    speak: () => say(R_MSG.farbe.frage),
    onWrong: o => `Das ist ${o.f}. Wir suchen ${ziel}.`,
    onRight: () => say(`${pick(PRAISE)} Das ist ${ziel}.`),
  });
}

// ---- 2) Formen: das Monster hat Hunger – auf seinem Bauch steht (schwarz) die Form, die es essen möchte ----
// (R_MONSTER steht oben bei den Symbolen, weil auch die Kachel das Monster zeigt)
function taskRForm(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    const pool = c.buchst ? R_LINIEN : R_FORMEN;
    const ziel = pickFresh(pool.map(f => ({ w: f.id, f })), used).f;
    const andere = shuffle(pool.filter(x => x !== ziel)).slice(0, c.n - 1);
    const farben = shuffle(Object.keys(R_FARBE_HEX).slice(0, 6));
    const einf = c.einfarbig ? "#4d96ff" : null;
    const opts = shuffle([ziel, ...andere]).map((f, i) => ({ f, col: einf || rCol(farben[i % farben.length]) }));
    const farbe = pick(R_MONSTER_FARBEN);
    const stage = $("#stage");
    stage.innerHTML = promptHTML("", esc(R_MSG.form.frage)) +
      `<div class="rmonsterspiel"><div class="rmonster" id="rmon">${R_MONSTER(farbe, rFormSVG(ziel, "#1b1b2f").replace('width="1em" height="1em"', 'width="100%" height="100%"'))}</div>
       <div class="rfutter n${opts.length}" id="rfu"></div></div>`;
    let busy = false, errs = 0;
    const els = opts.map(o => {
      const d = document.createElement("div");
      d.className = "gaze rfutterstk";
      d.dataset.say = R_CAP(o.f.n.split(" ")[1]);
      d.innerHTML = `<div class="rform">${rFormSVG(o.f, o.col)}</div>`;
      onSelect(d, async () => {
        if (busy || t !== G.token || d.classList.contains("done")) return;
        const mon = $("#rmon");
        if (o.f === ziel) {
          busy = true; d.classList.remove("hint");
          // die Form fliegt dem Monster in den Mund
          const a = d.getBoundingClientRect(), m = mon.querySelector(".rmaul").getBoundingClientRect();
          d.style.setProperty("--fx", `${m.left + m.width / 2 - (a.left + a.width / 2)}px`);
          d.style.setProperty("--fy", `${m.top + m.height / 2 - (a.top + a.height / 2)}px`);
          d.classList.add("done", "gefuttert");
          await sleep(650);
          if (t !== G.token) return;
          mon.classList.add("mjam"); SFX.success();
          // die schwarze Form auf dem Bauch bekommt die Farbe der gefressenen Form
          mon.querySelectorAll(".rbauch [fill='#1b1b2f']").forEach(x => x.style.fill = o.col);
          mon.querySelectorAll(".rbauch [stroke='#1b1b2f']").forEach(x => x.style.stroke = o.col);
          await say(`${R_MSG.form.mjam} ${pick(PRAISE)} Das ist ${ziel.n}.`);
          if (ziel.L && t === G.token) await say(`${ziel.da} findest du im Buchstaben ${ziel.L}.`, "talk", 1, { noName: true });
          if (t === G.token) resolve(true);
        } else {
          errs++; G.errors++; SFX.wrong();
          d.classList.add("wrong"); mon.classList.remove("nein"); void mon.offsetWidth; mon.classList.add("nein");
          setTimeout(() => d.classList.remove("wrong"), 500);
          if (errs >= 2) els.find(e => e._f === ziel).classList.add("hint");
          say(`${R_MSG.form.baeh} Das ist ${o.f.n}. Wir suchen ${ziel.a}.`);
        }
      });
      d._f = o.f;
      $("#rfu").appendChild(d); return d;
    });
    fitText(stage);
    G.repeat = () => say(R_MSG.form.frage);
    G.repeat();
  });
}

// ---- 3) Finde Paare: links und rechts stehen dieselben Sachen (rechts in anderer Reihenfolge). Wie beim Memory
//      zwei zusammengehörige Sachen anschauen – ein gefundenes Paar wird mit einem Strich verbunden ----
const R_PAARE_AEHNLICH = {
  gross: [["E", "F"], ["M", "N", "W"], ["O", "Q", "C", "G"], ["P", "R", "B"], ["I", "L", "T"], ["V", "Y", "X"], ["U", "J"]],
  klein: [["b", "d", "p", "q"], ["n", "m", "h", "u"], ["i", "l", "j"], ["a", "o", "e"], ["f", "t"], ["v", "w", "y"]],
};
const R_PAAR_FARBEN = ["#ff9f43", "#4d96ff", "#2e9e44", "#e53935", "#8e44ad", "#00a3a3"];
function rPaareSachen(c, used) {
  const out = [], keys = new Set();
  const add = x => { if (keys.has(x.key)) return false; keys.add(x.key); out.push(x); return true; };
  const buchst = n => { for (let k = 0; k < 40 && n > 0; k++) { const L = nextLetter(used); if (add({ key: "L" + L, L, html: cgHTML(rZeig(L)), cls: "buch", sag: `Das ist der Buchstabe ${L}.` })) n--; } };
  const formen = n => { const fa = shuffle(Object.keys(R_FARBE_HEX).filter(f => f !== "gelb"));
    shuffle(R_FORMEN.slice()).slice(0, n).forEach((f, i) => add({ key: "F" + f.id, html: rFormSVG(f, rCol(fa[i])), cls: "form", sag: `Das ist ${f.n}.` })); };
  const bilder = n => { const pool = WORDS.filter(w => w.e && !/[- ]/.test(w.w));
    for (let k = 0; k < 60 && n > 0; k++) { const w = pickFresh(pool, used); if (add({ key: "W" + w.e, html: w.e, cls: "pic", sag: `Das ist ${art(w)}!` })) n--; } };
  if (c.art === "aehnlich") {
    // ganze Gruppen nehmen, damit die ähnlichen Buchstaben wirklich zusammen vorkommen
    const klein = S.letterCase === "lower" || (S.letterCase === "mixed" && Math.random() < .5);
    for (const g of shuffle(R_PAARE_AEHNLICH[klein ? "klein" : "gross"].slice())) {
      for (const L of shuffle(g.slice())) if (out.length < c.n) add({ key: "L" + L, L: L.toUpperCase(), html: cgHTML(L), cls: "buch", sag: `Das ist der Buchstabe ${L.toUpperCase()}.` });
      if (out.length >= c.n) break;
    }
  } else if (c.art === "bunt") { buchst(2); formen(1); bilder(c.n - 3); }
  else { const nb = Math.random() < .5 ? 1 : 2; buchst(nb); formen(c.n - nb); }
  return shuffle(out);
}
function taskRGleich(t, used) {
  return new Promise(resolve => {
    const c = G.cfg, sachen = rPaareSachen(c, used);
    let rechtsOrd = shuffle(sachen.slice());
    for (let k = 0; k < 9 && rechtsOrd.every((x, i) => x === sachen[i]); k++) rechtsOrd = shuffle(sachen.slice());
    const stage = $("#stage");
    stage.innerHTML = promptHTML("", esc(R_MSG.gleich.frage)) +
      `<div class="rpaare n${sachen.length}" id="rpa"><svg class="rplinien" id="rplin"></svg><div class="rpspalte" id="rpL"></div><div class="rpspalte" id="rpR"></div></div>`;
    let wahl = null, busy = false, fertig = 0, errs = 0;
    const linien = [];                                    // [linke Karte, rechte Karte, Farbe]
    // Striche zwischen den Paaren (neu: wird gezogen; nach Größenänderung alle ohne Animation neu)
    const linie = ([a, b, col], neu) => {
      // Lage im Spielfeld ohne Animationen (offsetLeft/-Top beziehen sich auf #rpa)
      const pos = e => { let x = 0, y = 0; for (let n = e; n && n.id !== "rpa"; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return { x, y }; };
      const p1 = pos(a), p2 = pos(b);
      const x1 = p1.x + a.offsetWidth, y1 = p1.y + a.offsetHeight / 2, x2 = p2.x, y2 = p2.y + b.offsetHeight / 2, w = a.offsetHeight * .09;
      return `<g class="rplinie${neu ? " neu" : ""}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" pathLength="1"/>
        <circle cx="${x1}" cy="${y1}" r="${w * 1.1}" fill="${col}"/><circle cx="${x2}" cy="${y2}" r="${w * 1.1}" fill="${col}"/></g>`;
    };
    // Kartengröße so, dass alle Karten einer Spalte in das Spielfeld passen
    const passe = () => {
      const feld = $("#rpa"), u = window.innerHeight / 100, n = sachen.length, gap = (n > 4 ? 2.8 : n > 3 ? 3.5 : 4.5) * u;
      const k = Math.max(7 * u, Math.min((n > 4 ? 13 : n > 3 ? 16 : 19) * u, (feld.clientHeight - (n - 1) * gap) / n));
      feld.style.setProperty("--k", k + "px"); feld.style.setProperty("--g", gap + "px");
    };
    const alleLinien = () => {
      const svg = $("#rplin"); if (!svg || t !== G.token) { window.removeEventListener("resize", alleLinien); return; }
      passe(); svg.innerHTML = linien.map(l => linie(l, false)).join("");
    };
    window.addEventListener("resize", alleLinien);
    const karte = (x, seite) => {
      const d = document.createElement("div");
      d.className = `gaze rpkarte ${x.cls}`; d.innerHTML = x.html; d._x = x; d._seite = seite; d.dataset.nosay = "1";
      onSelect(d, () => waehle(d));
      $(seite === "l" ? "#rpL" : "#rpR").appendChild(d); return d;
    };
    const waehle = async d => {
      if (busy || t !== G.token || d.classList.contains("done")) return;
      // erste Karte (oder andere Karte auf derselben Seite): nur merken – angesagt wird erst das gefundene Paar
      if (!wahl || wahl._seite === d._seite) {
        if (wahl === d) { d.classList.remove("gewaehlt"); wahl = null; return; }
        if (wahl) wahl.classList.remove("gewaehlt");
        wahl = d; d.classList.add("gewaehlt"); SFX.select();
        return;
      }
      const a = wahl; wahl = null; a.classList.remove("gewaehlt");
      if (a._x === d._x) {
        busy = true; errs = 0;
        const l = a._seite === "l" ? a : d, r = l === a ? d : a, col = R_PAAR_FARBEN[fertig % R_PAAR_FARBEN.length];
        [l, r].forEach(x => { x.classList.remove("hint"); x.classList.add("done"); });   // nicht einfärben – der Strich zeigt das Paar
        linien.push([l, r, col]);
        $("#rplin").insertAdjacentHTML("beforeend", linie(linien[linien.length - 1], true));
        SFX.success(); if (a._x.L) stat(a._x.L, true);
        fertig++;
        await say(`${pick(PRAISE)} ${a._x.sag}`, "talk", 1, { noName: true });
        if (t !== G.token) return;
        if (fertig >= sachen.length) { await sleep(700); if (t === G.token) resolve(true); return; }
        busy = false;
      } else {
        errs++; G.errors++; SFX.wrong();
        [a, d].forEach(x => { x.classList.add("wrong"); setTimeout(() => x.classList.remove("wrong"), 500); });
        // nach zwei Fehlversuchen leuchtet das Paar zur zuerst gewählten Sache
        if (errs >= 2) [...stage.querySelectorAll(".rpkarte")].filter(x => x._x === a._x && !x.classList.contains("done")).forEach(x => x.classList.add("hint"));
        say(R_MSG.gleich.passtNicht, "talk", 1, { noName: true });
      }
    };
    sachen.forEach(x => karte(x, "l"));
    rechtsOrd.forEach(x => karte(x, "r"));
    passe();
    G.repeat = () => say(`${R_MSG.gleich.frage} ${R_MSG.gleich.erklaer}`);
    if (G.taskNo === 0) G.repeat(); else say(R_MSG.gleich.frage);
  });
}

// ---- 4) Fische angeln: Fische schaukeln leicht im Teich; der richtige zappelt am Haken und landet im Eimer ----
// Eimer in zwei Ebenen: hinten (Öffnung innen), vorne (Wand, Rand, Henkel) – die Fische liegen dazwischen
const R_EIMER_HINTEN = `<svg viewBox="0 0 100 100" width="100%" height="100%"><ellipse cx="50" cy="24" rx="38" ry="10" fill="#0d47a1" stroke="#64b5f6" stroke-width="3"/></svg>`;
const R_EIMER_VORNE = `<svg viewBox="0 0 100 100" width="100%" height="100%">
  <path d="M12 24 Q50 44 88 24 L79 90 Q50 99 21 90 Z" fill="#2196f3" stroke="#1565c0" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M27 40 L32 86" stroke="#90caf9" stroke-width="5" stroke-linecap="round" opacity=".7"/>
  <path d="M12 24 Q50 44 88 24" fill="none" stroke="#64b5f6" stroke-width="4" stroke-linecap="round"/>
  <path d="M15 38 Q50 78 85 38" fill="none" stroke="#9e9e9e" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="15" cy="38" r="3" fill="#757575"/><circle cx="85" cy="38" r="3" fill="#757575"/></svg>`;
// alter Gummistiefel (Überraschung beim Angeln) – tropft, mit etwas Seegras
const R_STIEFEL = `<svg viewBox="0 0 150 96" width="100%" height="100%">
  <path d="M50 4 Q46 4 46 9 L44 66 Q44 74 52 76 L112 80 Q128 82 132 72 Q134 60 118 56 L92 50 L94 9 Q94 4 89 4 Z" fill="#f4b400" stroke="#b07e00" stroke-width="3" stroke-linejoin="round"/>
  <path d="M44 72 Q44 86 58 86 L120 88 Q136 88 136 78 L136 72 Q130 82 112 80 L52 76 Q44 74 44 66 Z" fill="#5d4037" stroke="#3e2723" stroke-width="3" stroke-linejoin="round"/>
  <path d="M46 14 L93 14" stroke="#b07e00" stroke-width="5" stroke-linecap="round"/>
  <path d="M56 22 Q54 44 56 62" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".55"/>
  <path d="M60 84 L60 88 M76 85 L76 88 M92 86 L92 88 M108 86 L108 88" stroke="#3e2723" stroke-width="3"/>
  <path d="M88 6 Q100 -2 104 12 Q98 20 104 30" fill="none" stroke="#2e8b57" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M70 90 q3 6 0 8 q-3 -2 0 -8 Z M122 90 q3 5 0 7 q-3 -2 0 -7 Z" fill="#8fd3f4"/>
</svg>`;
// Deko im Teich: Seesterne (nur zum Anschauen)
const R_SEESTERN = `<svg viewBox="0 0 100 100"><path d="M50 4 Q56 30 62 36 Q88 34 96 38 Q78 52 72 60 Q82 86 80 94 Q62 78 50 74 Q38 78 20 94 Q18 86 28 60 Q22 52 4 38 Q12 34 38 36 Q44 30 50 4 Z" fill="#ff8a65" stroke="#e5603a" stroke-width="3" stroke-linejoin="round"/>
  <g fill="#ffd2c2"><circle cx="50" cy="24" r="3"/><circle cx="50" cy="52" r="4"/><circle cx="76" cy="44" r="3"/><circle cx="24" cy="44" r="3"/><circle cx="66" cy="74" r="3"/><circle cx="34" cy="74" r="3"/></g></svg>`;
function taskRAngeln(t, used) {
  return new Promise(resolve => {
    const c = G.cfg, n = c.n;
    const alleF = Object.keys(R_BALLON_FARBEN);
    let zielF = null, L = null, ansage, farben;
    if (c.art === "farbe") {
      zielF = pickFresh(alleF.map(w => ({ w })), used).w;
      farben = [zielF, ...shuffle(alleF.filter(x => x !== zielF)).slice(0, c.farben - 1)];
      ansage = `Angle alle ${R_BALLON_FARBEN[zielF]} Fische!`;
    } else {
      L = nextLetter(used); ansage = `Angle alle Fische mit dem Buchstaben ${L}!`;
      farben = shuffle(alleF.slice()).slice(0, c.farben || 2);      // Stufe 2: alle Fische gleich, Stufe 3: zwei Farben – nur der Buchstabe zählt
    }
    // Anzahl der gesuchten Fische wechselt jedes Mal (Stufe 1: 1–3, Stufe 2: 1–4, Stufe 3: 3–6; nie zweimal gleich hintereinander)
    // alter Stiefel nur ab und zu (unregelmäßig): nach einem Stiefel seltener, sonst etwa jedes zweite Mal
    const stiefel = !!c.stiefel && Math.random() < (G.angelStiefel ? 0.25 : 0.5); G.angelStiefel = stiefel;
    const platz = n - (stiefel ? 1 : 0);
    const [vonA, bisA] = c.anz || [1, n > 4 ? 4 : 3];
    const moeglich = [1, 2, 3, 4, 5, 6].filter(x => x >= vonA && x <= Math.min(platz - 1, bisA) && x !== G.angelZuletzt);
    const nZiel = pick(moeglich); G.angelZuletzt = nZiel;
    const andereL = L ? distractLetters(L, 3) : [];
    const fische = Array.from({ length: n }, (_, i) => {
      const ziel = i < nZiel;
      const f = c.art === "farbe" ? (ziel ? zielF : pick(farben.filter(x => x !== zielF))) : pick(farben);
      const ch = c.art === "buchst" ? (ziel ? L : pick(andereL)) : null;
      return { ziel, f, ch };
    });
    if (stiefel) fische[n - 1] = { stiefel: true };              // Überraschung: ein alter Stiefel im Teich
    const vorlage = L ? `<div class="rkarte rbuch aktiv">${cgHTML(rZeig(L))}</div>` : `<div class="rfischvorlage">${R_FISCH(rCol(zielF))}</div>`;
    const stage = $("#stage");
    const pflanzen = [8, 30, 62, 88].map((x, k) => `<path d="M${x} 100 Q${x - 4} 80 ${x + 2} 64 Q${x + 8} 48 ${x + 1} ${30 + k * 5}" fill="none" stroke="#2e8b57" stroke-width="2.4" stroke-linecap="round"/>`).join("");
    stage.innerHTML = promptHTML(vorlage, esc(ansage)) +
      `<div class="rangelplatz"><div class="rteich" id="rteich"><svg class="rpflanzen" viewBox="0 0 100 100" preserveAspectRatio="none">${pflanzen}</svg>
        <div class="rblasen"><i></i><i></i><i></i><i></i></div>
        <div class="rdeko stern">${R_SEESTERN}</div><div class="rdeko stern2">${R_SEESTERN}</div>
        <div class="rteichinnen${n > 6 ? " vier" : ""}" id="rt" style="grid-template-columns:repeat(${n > 6 ? 4 : n > 4 ? 3 : 2},1fr)"></div></div>
       <div class="reimer" id="reimer"><div class="reimerfische" id="reimerf"></div><div class="reimerbild"><div class="reimerhinten">${R_EIMER_HINTEN}</div><div class="reimervorne">${R_EIMER_VORNE}</div></div><div class="reimerzahl" id="reimerz">0 / ${nZiel}</div></div></div>`;
    let rest = nZiel, gefangen = 0, busy = false;
    const inDenEimer = async d => {
      // Schnur bis zum oberen Teichrand, Fisch zappelt kurz am Haken, dann fliegt er in den Eimer
      const teich = $("#rteich").getBoundingClientRect(), r = d.getBoundingClientRect();
      d.style.setProperty("--schnur", `${r.top - teich.top + r.height * 0.4}px`);
      d.classList.add("done", "haken");
      await sleep(900);
      if (t !== G.token) return false;
      rPlatsch();
      const e = $("#reimer").getBoundingClientRect(), r2 = d.getBoundingClientRect();
      d.style.setProperty("--fx", `${e.left + e.width / 2 - (r2.left + r2.width / 2)}px`);
      d.style.setProperty("--fy", `${e.top + e.height * 0.3 - (r2.top + r2.height / 2)}px`);
      d.classList.add("fliegt");
      await sleep(750);
      return t === G.token;
    };
    shuffle(fische).forEach(b => {
      const d = document.createElement("div");
      d.className = "gaze rfisch" + (Math.random() < 0.5 ? " links" : "");
      d.dataset.nosay = "1";
      d.style.animationDelay = `${(-Math.random() * 4).toFixed(2)}s`;
      const txt = b.ch ? `<text x="78" y="66" font-size="44" font-weight="700" text-anchor="middle" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width="2" paint-order="stroke" font-family="Andika, sans-serif">${esc(rZeig(b.ch))}</text>` : "";
      d.innerHTML = `<div class="rschnur"></div><div class="rkoerper">${b.stiefel ? R_STIEFEL : R_FISCH(rCol(b.f), txt)}</div>`;
      if (d.classList.contains("links") && b.ch) d.querySelector("text").setAttribute("transform", "translate(156 0) scale(-1 1)");
      onSelect(d, async () => {
        if (busy || t !== G.token || d.classList.contains("done")) return;
        if (b.stiefel) {                                          // kein Fehler – nur ein Spaß
          busy = true;
          const ok = await inDenEimer(d);
          busy = false; if (!ok) return;
          d.style.visibility = "hidden";
          say(R_MSG.angeln.stiefel);
        } else if (b.ziel) {
          busy = true;
          if (b.ch) stat(L, true);
          const ok = await inDenEimer(d);
          if (!ok) return;
          d.style.visibility = "hidden";
          gefangen++; rest--;
          const mini = document.createElement("div"); mini.className = "rmini"; mini.innerHTML = R_FISCH(rCol(b.f));
          mini.style.setProperty("--r", `${(Math.random() * 40 - 20).toFixed(0)}deg`);
          $("#reimerf").appendChild(mini);
          // alle gesuchten gefangen: die Fische fallen in den Eimer – nur die Köpfe schauen heraus
          if (gefangen >= nZiel) {
            const ef = $("#reimerf");
            ef.style.setProperty("--step", `${Math.min(2.6, 9 / Math.max(1, gefangen - 1)).toFixed(2)}`);
            ef.style.setProperty("--mh", gefangen > 4 ? "4.4" : "5");
            await sleep(350);
            ef.classList.add("voll");
          }
          $("#reimerz").textContent = `${gefangen} / ${nZiel}`;
          const eimer = $("#reimer"); eimer.classList.remove("hops"); void eimer.offsetWidth; eimer.classList.add("hops");
          SFX.select();
          if (rest <= 0) {
            await sleep(800);
            if (t !== G.token) return;
            SFX.success();
            await say(`${pick(PRAISE)} ${R_MSG.angeln.alle}`);
            if (t === G.token) resolve(true);
          } else busy = false;
        } else {
          G.errors++; SFX.wrong();
          d.classList.add("wrong"); setTimeout(() => d.classList.remove("wrong"), 500);
          say(c.art === "farbe" ? `Der ist ${b.f}. Wir suchen die ${R_BALLON_FARBEN[zielF]}.`
            : `Das ist der Buchstabe ${b.ch}. Wir suchen den Buchstaben ${L}.`, "talk", 1, { noName: true });
        }
      });
      $("#rt").appendChild(d);
    });
    G.repeat = () => say(ansage, "talk", 1, { noName: true });
    G.repeat();
  });
}

// ---- 5) Buchstaben finden: links der Buchstabe, rechts im Feld alle gleichen finden ----
function taskRFinden(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    const L = nextLetter(used);
    const andere = distractLetters(L, 5, { similar: !!c.gemischt });
    const zeig = (x, klein) => cgHTML(klein ? x.toLowerCase() : S.letterCase === "lower" ? x.toLowerCase() : x);
    const zellen = Array.from({ length: c.n }, (_, i) => {
      const ziel = i < c.z, ch = ziel ? L : andere[i % andere.length];
      return { ziel, ch, klein: c.gemischt ? Math.random() < 0.5 : false };
    });
    if (c.gemischt) { zellen[0].klein = false; zellen[1].klein = true; }   // Stufe 3: große UND kleine
    const ansage = c.gemischt ? `Finde alle ${L}, große und kleine!` : `Finde alle ${L}!`;
    const stage = $("#stage");
    stage.innerHTML = promptHTML("", esc(c.gemischt ? `Finde alle ${L} und ${L.toLowerCase()}!` : `Finde alle ${S.letterCase === "lower" ? L.toLowerCase() : L}!`)) +
      `<div class="rgleich"><div class="rlinks"><div class="rkarte rbuch aktiv${c.gemischt ? " zwei" : ""}">${c.gemischt ? zeig(L) + zeig(L, true) : zeig(L)}</div></div><div class="rpfeil">➜</div>
       <div class="rfeld" id="rf" style="grid-template-columns:repeat(${c.n > 9 ? 4 : 3},1fr)"></div></div>`;
    let rest = c.z, busy = false, fehler = 0;
    shuffle(zellen).forEach(z => {
      const d = document.createElement("div");
      d.className = "gaze rkarte rbuch klein";
      d.dataset.nosay = "1";
      d.innerHTML = zeig(z.ch, z.klein);
      onSelect(d, async () => {
        if (busy || t !== G.token || d.classList.contains("done")) return;
        if (z.ziel) {
          d.classList.add("done", "correct"); SFX.success();
          rest--;
          if (rest <= 0) {
            busy = true; stat(L, fehler === 0);
            await say(`${pick(PRAISE)} ${R_MSG.finden.alle}`);
            if (t === G.token) resolve(true);
          } else say(L, "talk", 1, { noName: true });
        } else {
          fehler++; G.errors++; SFX.wrong();
          d.classList.add("wrong"); setTimeout(() => d.classList.remove("wrong"), 500);
          say(`Das ist der Buchstabe ${z.ch}. Wir suchen den Buchstaben ${L}.`, "talk", 1, { noName: true });
        }
      });
      $("#rf").appendChild(d);
    });
    fitText(stage);
    G.repeat = () => say(ansage, "talk", 1, { noName: true });
    G.repeat();
  });
}

// ---- 6) Buchstaben ausmalen: Farbe wählen, den großen Buchstaben mit den Augen (oder der Maus) ausmalen,
//         selbst „Fertig“ sagen – danach zeigt Emil, wie der Buchstabe aufgebaut ist und wie er aussieht ----
async function runRMalen(t) {
  const set = R_MAL_STUFE[G.level] || R_MAL_STUFE[1];
  const ziel = S.round || 3, used = new Set();          // „Aufgaben pro Runde“ aus den Einstellungen
  setProgress(0, ziel);
  for (let i = 0; i < ziel; i++) {
    await waitTalkClosed(t);
    if (t !== G.token) return;
    G.taskNo = i;
    const k = pickFresh(set.map(w => ({ w })), used).w;
    await rMalBuchstabe(t, k);
    if (t !== G.token) return;
    setProgress(i + 1, ziel);
    if (S.manualNext) await nextButton(t, i + 1 >= ziel); else await sleep(700);
    if (t !== G.token) return;
  }
  finishRound(t);
}
// opts.ziel: wohin (Standard #stage), opts.ctl: { stop } zum Abbrechen (Zurück-Knopf),
// opts.nurErklaeren: gleich Aufbau und Geschichte zeigen (ohne Ausmalen), opts.nurMalen: nur ausmalen (ohne „Fertig“) – für „Buchstaben entdecken“
function rMalBuchstabe(t, k, opts = {}) {
  return new Promise(resolve => {
    const ctl = opts.ctl || {}, aus = () => t !== G.token || !!ctl.stop, nurErkl = !!opts.nurErklaeren, nurMalen = !!opts.nurMalen;
    const def = R_MAL[k], NS = "http://www.w3.org/2000/svg";
    const W = rMalKlein(k) ? 17 : 19;                        // Strichbreite: dick, damit viel Platz zum Ausmalen ist
    // Werkzeug aus den Einstellungen – bei „alle“ wählt das Kind im Spiel (bleibt für die Runde gemerkt)
    const alle = S.malArt === "alle", toepfeAn = S.malFarben !== false, rechts = S.malSeite === "rechts";
    // zuletzt gewählte Farbe, Sticker und Werkzeug (aufgabenübergreifend, je Profil gemerkt)
    const gem = load("malWahl", {}) || {};
    const werkzeugOk = w => R_MAL_WERKZEUGE.some(x => x[0] === w), farbeOk = c => c === "bunt" || R_MAL_FARBEN.some(x => x[1] === c);
    let art = alle ? (werkzeugOk(gem.art) ? gem.art : "pinsel") : (S.malArt || "pinsel");
    const merken = () => save("malWahl", { art: alle ? art : (gem.art || art), farbe, stick });
    const istSticker = () => art === "sticker";
    const pfade = (st, extra = "") => st.map(d => `<path d="${d}"${extra}/>`).join("");
    const lin = `fill="none" stroke-linecap="round" stroke-linejoin="round"`;
    const stage = opts.ziel || $("#stage");
    const werkzeugHTML = alle ? R_MAL_WERKZEUGE.map(([id, e, n]) => `<div class="gaze rmwerkzeug${id === art ? " an" : ""}" data-w="${id}" data-say="${n}"><i>${e}</i></div>`).join("")
      + (toepfeAn ? `<div class="rmtrenn"></div>` : "") : "";
    // Farbe bzw. Sticker: mit Farbtöpfen wählt das Kind, sonst wechselt die Farbe bei jedem Buchstaben
    let farbe = toepfeAn ? (farbeOk(gem.farbe) ? gem.farbe : R_MAL_FARBEN[0][1]) : pick(R_MAL_FARBEN)[1];
    let stick = toepfeAn ? (gem.stick === "bunt" || R_MAL_STICKER.includes(gem.stick) ? gem.stick : R_MAL_STICKER[0]) : "bunt";
    const toepfeHTML = () => {
      const st = istSticker(), akt = st ? stick : farbe;
      return (st ? R_MAL_STICKER.map(e => `<div class="gaze rmtopf st${e === akt ? " an" : ""}" data-f="${e}"><i>${e}</i></div>`)
        : R_MAL_FARBEN.map(([n, c]) => `<div class="gaze rmtopf${c === akt ? " an" : ""}" data-f="${c}" data-say="Das ist ${n}."><i style="background:${c}"></i></div>`)).join("")
        + `<div class="gaze rmtopf${st ? " st" : ""}${akt === "bunt" ? " an" : ""}" data-f="bunt" data-say="Bunt"><i class="bunt">${st ? "⭐❤️" : ""}</i></div>`;
    };
    const vb0 = `x="0" y="0" width="1" height="1"`;           // Filterbereich wird unten auf den Bildausschnitt gesetzt
    stage.innerHTML = promptHTML("", esc(rMalAuftrag(k, false))) +
      `<div class="rmal${toepfeAn || alle ? "" : " ohnetoepfe"}${rechts ? " rechts" : ""}" id="rmal">
        <div class="rmalpalette${alle ? " alle" : ""}"><div class="rmjetzt" id="rmjetzt"></div>${werkzeugHTML}<div class="rmtoepfe" id="rmtoepfe">${toepfeAn ? toepfeHTML() : ""}</div></div>
        <div class="rmalfeld"><svg id="rmsvg">
          <defs><mask id="rmMaske" maskUnits="userSpaceOnUse"><g stroke="#fff" stroke-width="${W}" ${lin}>${pfade(def.st)}</g></mask>
            <filter id="rmKorn" filterUnits="userSpaceOnUse" ${vb0}><feTurbulence type="fractalNoise" baseFrequency="1.6 .45" numOctaves="2" seed="7" result="n"/>
              <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.35" result="a"/><feComposite in="SourceGraphic" in2="a" operator="in"/></filter>
            <filter id="rmAcryl" filterUnits="userSpaceOnUse" ${vb0}><feTurbulence type="fractalNoise" baseFrequency=".38 .11" numOctaves="3" seed="3" result="t"/>
              <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="b"/><feComposite in="t" in2="b" operator="arithmetic" k2=".7" k3=".45" result="h"/>
              <feSpecularLighting in="h" surfaceScale="6" specularConstant=".8" specularExponent="16" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="28"/></feSpecularLighting>
              <feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k2="1" k3=".7"/></filter></defs>
          <g stroke="#3a4060" stroke-width="${W + 3.5}" ${lin}>${pfade(def.st)}</g>
          <g id="rminnen" stroke="#fff" stroke-width="${W}" ${lin}>${pfade(def.st)}</g>
          <g mask="url(#rmMaske)" id="rmfarbe"></g>
          <g id="rmsticker" mask="url(#rmMaske)"></g></svg></div>
        <div class="rmalrechts"><div class="gaze rmfertig" id="rmfertig" data-say="Fertig"><span>✔ Fertig</span></div></div>
        <div class="rmalerkl"><div class="rmegross"><svg id="rmesvg"></svg></div><div class="rmebild" id="rmbild"></div></div>
      </div>`;
    const svgEl = $("#rmsvg"), innen = [...$("#rminnen").children];
    // Bildausschnitt genau um den Buchstaben – so wird er so groß wie möglich
    const bb = $("#rminnen").getBBox(), pad = W / 2 + 4;
    const vb = { x: bb.x - pad, y: bb.y - pad, w: bb.width + 2 * pad, h: bb.height + 2 * pad };
    const vbStr = `${vb.x} ${vb.y} ${vb.w} ${vb.h}`;
    svgEl.setAttribute("viewBox", vbStr);
    if (nurErkl) $("#rmal").classList.add("nurerkl");      // erst messen, dann das (leere) Malfeld ausblenden
    svgEl.querySelectorAll("mask, filter").forEach(m => [["x", vb.x], ["y", vb.y], ["width", vb.w], ["height", vb.h]].forEach(([a, v]) => m.setAttribute(a, v)));
    // Messpunkte entlang der Striche: daran sieht man, wie viel schon angemalt ist
    const punkte = [];
    innen.forEach(p => {
      const len = p.getTotalLength(), n = Math.max(1, Math.round(len / 3));
      for (let j = 0; j <= n; j++) { const q = p.getPointAtLength(len * j / n); punkte.push({ x: q.x, y: q.y, ok: false }); }
    });
    let farbton = rnd(360), ebene = null;
    // jede Werkzeug-Wahl bekommt eine eigene Ebene (Buntstift = Körnung, Acryl = dicke, glänzende Farbe)
    const neueEbene = () => {
      ebene = document.createElementNS(NS, "g");
      if (art === "buntstift") ebene.setAttribute("filter", "url(#rmKorn)");
      if (art === "acryl") ebene.setAttribute("filter", "url(#rmAcryl)");
      $("#rmfarbe").appendChild(ebene);
    };
    neueEbene();
    // Anzeige oben in der Leiste: womit und in welcher Farbe gerade gemalt wird
    const jetztZeigen = () => {
      const w = R_MAL_WERKZEUGE.find(x => x[0] === art) || R_MAL_WERKZEUGE[0], st = istSticker();
      const muster = st ? (stick === "bunt" ? `<b class="bunt st">⭐❤️</b>` : `<b class="st">${stick}</b>`)
        : `<b class="${farbe === "bunt" ? "bunt" : ""}"${farbe === "bunt" ? "" : ` style="background:${farbe}"`}></b>`;
      $("#rmjetzt").innerHTML = `<i>${w[1]}</i>${muster}`;
      if (typeof emojify === "function") emojify($("#rmjetzt"));
    };
    jetztZeigen();
    const toepfeBinden = () => stage.querySelectorAll(".rmtopf").forEach(el => onSelect(el, () => {
      if (istSticker()) stick = el.dataset.f; else farbe = el.dataset.f;
      SFX.select(); merken(); jetztZeigen();
      stage.querySelectorAll(".rmtopf").forEach(x => x.classList.toggle("an", x === el));
    }));
    toepfeBinden();
    stage.querySelectorAll(".rmwerkzeug").forEach(el => onSelect(el, () => {
      if (art === el.dataset.w) return;
      art = el.dataset.w; SFX.select(); merken(); jetztZeigen();
      stage.querySelectorAll(".rmwerkzeug").forEach(x => x.classList.toggle("an", x === el));
      if (toepfeAn) { $("#rmtoepfe").innerHTML = toepfeHTML(); toepfeBinden(); }
      neueEbene();
    }));
    // Pinselgröße je nach Werkzeug (Buntstift dünner, Acryl dicker, Sticker etwa so breit wie der Strich)
    const pinselR = () => W * (art === "buntstift" ? .5 : art === "acryl" ? .85 : art === "sticker" ? .62 : .8);
    let takt = null, fertig = false, letzt = performance.now(), getippt = false, gesagtVoll = false, tupfer = 0, gemalt = 0, lx = -1e9, ly = -1e9, lf = "";
    const imStrich = pt => innen.some(p => { try { return p.isPointInStroke(pt); } catch (e) { return true; } });
    const male = (x, y) => {
      if (x < vb.x || y < vb.y || x > vb.x + vb.w || y > vb.y + vb.h) return false;
      const R = pinselR(), sticker = istSticker(), wahl = `${art}|${sticker ? stick : farbe}`;
      if (Math.hypot(x - lx, y - ly) < (sticker ? R * 1.15 : R * .3) && lf === wahl) return false;
      if (sticker) {
        if (!imStrich(new DOMPoint(x, y))) return false;      // Sticker nur auf den Buchstaben kleben
        // auf die Mitte des Strichs rücken, damit der Sticker nicht über den Rand ragt (Rest schneidet die Maske ab)
        let best = null, bd = 1e9;
        punkte.forEach(p => { const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < bd) { bd = d; best = p; } });
        if (best) { x = best.x; y = best.y; }
        const e = stick === "bunt" ? pick(R_MAL_STICKER) : stick, gr = W * .95;
        const img = document.createElementNS(NS, "image");
        img.setAttribute("href", `emoji/${emoKey(e)}.svg`);
        img.setAttribute("x", (x - gr / 2).toFixed(1)); img.setAttribute("y", (y - gr / 2).toFixed(1));
        img.setAttribute("width", gr); img.setAttribute("height", gr);
        img.setAttribute("transform", `rotate(${rnd(50) - 25} ${x.toFixed(1)} ${y.toFixed(1)})`);
        $("#rmsticker").appendChild(img);
      } else {
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1)); c.setAttribute("r", R);
        c.setAttribute("fill", farbe === "bunt" ? `hsl(${(farbton += 9) % 360} 85% 58%)` : farbe);
        if (art === "buntstift") c.setAttribute("opacity", ".8");
        ebene.appendChild(c);
      }
      lx = x; ly = y; lf = wahl;
      let neu = 0;
      punkte.forEach(p => { if (!p.ok && Math.hypot(p.x - x, p.y - y) <= R) { p.ok = true; neu++; } });
      gemalt += neu; tupfer++;
      return true;
    };
    const fertigKnopf = $("#rmfertig");
    onSelect(fertigKnopf, () => { if (!fertig && fertigKnopf.classList.contains("zeig")) abschluss(); });
    // „Fertig“ zeigen bzw. „Schön!“ sagen, sobald genug gemalt ist (Blick, Maus oder Finger)
    const pruefe = () => {
      if (nurMalen || fertig) return;
      if (tupfer >= 6 && !fertigKnopf.classList.contains("zeig")) fertigKnopf.classList.add("zeig");
      if (!gesagtVoll && gemalt >= punkte.length * .9 && !Speech.kind) { gesagtVoll = true; say(R_MSG.malen.voll); }
    };
    // ---- Maus (mit gedrückter Taste) und Finger: direkt malen – auch zusätzlich zur Augensteuerung ----
    let zp = null;
    const zeiger = e => {
      if (aus() || fertig || !(e.buttons & 1)) { zp = null; return; }
      const m = svgEl.getScreenCTM(); if (!m) return;
      e.preventDefault();
      const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
      if (zp) {             // schnelle Bewegung: Zwischenpunkte, damit keine Lücken bleiben
        const n = Math.min(60, Math.ceil(Math.hypot(q.x - zp.x, q.y - zp.y) / (pinselR() * .5)));
        for (let i = 1; i < n; i++) male(zp.x + (q.x - zp.x) * i / n, zp.y + (q.y - zp.y) * i / n);
      }
      male(q.x, q.y); zp = { x: q.x, y: q.y }; letzt = performance.now();
      pruefe();
    };
    svgEl.addEventListener("pointerdown", e => { zp = null; try { svgEl.setPointerCapture(e.pointerId); } catch (x) { } zeiger(e); });
    svgEl.addEventListener("pointermove", zeiger);
    ["pointerup", "pointercancel"].forEach(n => svgEl.addEventListener(n, () => { zp = null; }));
    // ---- fertig: Aufbau zeigen und beschreiben ----
    const abschluss = async () => {
      fertig = true; clearInterval(takt);
      if (!nurErkl) SFX.success();
      $("#rmal").classList.add("erklaer");
      const gross = $("#rmesvg");
      gross.setAttribute("viewBox", vbStr);
      const B = W * .62, ghost = def.g || {}, hl = def.h || {};
      gross.innerHTML = `<g id="rmegeist" ${lin} stroke-width="3" stroke-dasharray="5 4">${Object.entries(ghost).map(([n, d]) => `<path data-n="${n}" d="${d}"/>`).join("")}</g>
        <g id="rmebase" stroke-width="${B}" ${lin}>${pfade(def.st)}</g>
        <g id="rmeh" stroke-width="${B}" ${lin}>${Object.entries(hl).map(([n, d]) => `<path data-n="${n}" d="${d}"/>`).join("")}</g><g id="rmenr"></g>`;
      const basis = [...$("#rmebase").children];
      basis.forEach(p => { const l = p.getTotalLength() + 1; p.style.strokeDasharray = `${l} ${l}`; p.style.strokeDashoffset = l; });
      const bub = stage.querySelector(".bubble");
      if (!nurErkl) await say(pick(PRAISE.filter(p => !/^(Richtig|Genau)!$/.test(p))));   // beim Ausmalen gibt es kein „richtig“
      if (aus()) return;
      // 1) Aufbau: die Striche entstehen nacheinander, mit Nummer am Anfang
      if (bub) bub.textContent = rMalAufbau(k, false);
      const ansage = say(rMalAufbau(k, true), "talk", 1, { noName: true });
      await sleep(600);
      for (let i = 0; i < basis.length; i++) {
        if (aus()) return;
        const p = basis[i], s0 = p.getPointAtLength(0), g = document.createElementNS(NS, "g");
        g.innerHTML = `<circle cx="${s0.x}" cy="${s0.y}" r="${W * .42}" fill="${i ? "#ff9f43" : "#3cb371"}" stroke="#fff" stroke-width="1.5"/>
          <text x="${s0.x}" y="${s0.y + W * .2}" font-size="${W * .55}" font-weight="700" text-anchor="middle" fill="#fff" font-family="Andika, sans-serif">${i + 1}</text>`;
        $("#rmenr").appendChild(g);
        p.style.transition = "stroke-dashoffset .9s ease-in-out"; p.style.strokeDashoffset = 0;
        await sleep(p.getTotalLength() < 5 ? 450 : 1050);
      }
      await ansage;
      if (aus()) return;
      await sleep(400);
      if (aus()) return;                                   // inzwischen verlassen oder zum anderen Buchstaben gewechselt
      $("#rmenr").classList.add("weg");
      // 2) Beschreibung: das Bild erscheint, der beschriebene Teil leuchtet
      const bild = $("#rmbild");
      bild.innerHTML = rMalBildHTML(def);
      bild.classList.add("da");
      const box = stage.querySelector(".rmegross");
      const zeige = (refs, txt) => {
        box.classList.toggle("hl", refs !== undefined);
        basis.forEach((p, i) => p.classList.toggle("an", refs === null || (!!refs && refs.includes(i))));
        box.querySelectorAll("#rmeh path, #rmegeist path").forEach(p => p.classList.toggle("an", !!refs && refs.includes(p.dataset.n)));
        if (bub && txt) bub.textContent = txt;
      };
      const parts = [];
      // Zeile mit Geräusch (3. Feld): Text in der Sprechblase, statt Emil spielt das Geräusch
      def.d.forEach(([txt, refs, ton]) => parts.push({ fn: () => zeige(refs, rMalTeil(k, txt, false)) },
        ...(ton ? [{ clip: `audio/geraeusche/${ton}.mp3`, text: "" }] : speechParts(rMalTeil(k, txt, true), true)), { pause: 250 }));
      parts.push({ fn: () => zeige(undefined) });
      const ganz = def.d.filter(z => !z[2]).map(([x]) => rMalTeil(k, x, true)).join(" ");
      G.repeat = () => say(ganz, "talk", 1, { parts, noName: true });
      await G.repeat();
      if (aus()) return;
      await sleep(900);
      if (!aus()) resolve(true);
    };
    // ---- Malen: 25-mal pro Sekunde nachsehen, wohin das Kind schaut ----
    const loop = () => {
      const now = performance.now();
      if (aus() || fertig) { clearInterval(takt); return; }
      if (!$("#talk").classList.contains("show") && !(typeof Native !== "undefined" && Native.paused)) {
        const pt = dwellOn() ? smoothPos() : { x: Gaze.x, y: Gaze.y };
        const m = pt.x >= 0 && svgEl.getScreenCTM();          // Bildschirm -> Buchstaben-Koordinaten
        if (m) {
          const q = new DOMPoint(pt.x, pt.y).matrixTransform(m.inverse());
          if (male(q.x, q.y)) letzt = now;
        }
        pruefe();
        // lange nichts gemalt: Emil hilft einmal
        if (!getippt && !tupfer && now - letzt > 15000 && !Speech.kind) { getippt = true; say(istSticker() ? R_MSG.malen.tippSticker : R_MSG.malen.tipp); }
      } else letzt = now;
    };
    G.repeat = () => say(`${rMalAuftrag(k, true)}${toepfeAn ? " " + (istSticker() ? R_MSG.malen.sticker : R_MSG.malen.farbe) : ""}`, "talk", 1, { noName: true });
    // nur Aufbau + Geschichte: bis die Geschichte beginnt, wiederholt der Emil-Knopf den Aufbau (nicht den Mal-Auftrag)
    if (nurErkl) { G.repeat = () => say(rMalAufbau(k, true), "talk", 1, { noName: true }); abschluss(); return; }
    G.repeat();
    takt = setInterval(loop, 40);
  });
}

// ---- 7) Buchstabensuppe (ABC-Abenteuer): ein gehörtes Wort in seine Laute zerlegen ----
function rLautLaenge() {
  const st = S.lautLaenge || "auto";
  if (st !== "auto") return +st;
  const s = load("lautStand", { len: 3, ok: 0 });
  return Math.min(7, Math.max(3, +s.len || 3));
}
function rLautMerken(fehlerfrei) {
  if ((S.lautLaenge || "auto") !== "auto") return;
  const s = load("lautStand", { len: 3, ok: 0 });
  s.len = Math.min(7, Math.max(3, +s.len || 3)); s.ok = +s.ok || 0;
  if (fehlerfrei) { s.ok++; if (s.ok >= 5 && s.len < 7) { s.len++; s.ok = 0; } }
  else s.ok = Math.max(0, s.ok - 1);
  save("lautStand", s);
}
function rLautPool() {
  const stufe = +S.lautStufe || 1, len = rLautLaenge();
  const erlaubt = R_LAUT.filter(x => x.k <= stufe);
  const lenOk = x => len >= 7 ? x.n >= 7 : x.n === len;
  let pool = erlaubt.filter(lenOk);
  // genug Abwechslung (mind. 20 Wörter): zu wenige Wörter dieser Länge -> auch etwas kürzere und längere dazu (z. B. bei 3 Buchstaben)
  for (let d = 1; pool.length < 20 && d < 4; d++) pool = erlaubt.filter(x => x.n >= len - d && Math.min(x.n, 7) <= len + (d > 1 ? 1 : 0) || lenOk(x));
  if (pool.length < 20) pool = erlaubt.filter(x => Math.abs(Math.min(x.n, 7) - len) <= 2);
  // die neuen Laute der eingestellten Stufe öfter üben (nur wenn es davon genug gibt)
  const neu = pool.filter(x => x.k === stufe);
  if (neu.length >= 10 && Math.random() < 0.5) pool = neu;
  return pool.length ? pool : R_LAUT.filter(x => x.k === 1);
}
function taskLaut(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    const w = pickFresh(rLautPool(), used);
    const wort = fw(w.w), buchst = [...wort];
    const teile = rGrapheme(wort);                       // Laute: „sch“, „au“ … zählen als ein Laut
    const start = []; teile.reduce((p, g) => (start.push(p), p + g.length), 0);
    const tasten = c.art === "tasten";
    const zeig = g => S.letterCase === "upper" ? g.toUpperCase() : g.toLowerCase();
    const gleich = (a, b) => a.toLowerCase() === b.toLowerCase();
    const auftrag = tasten ? R_MSG.laut.tasten : R_MSG.laut.suppe;
    const PAUSE_WEITER = 1100;                           // nach einem richtigen Buchstaben: kurz durchatmen, dann der nächste Laut
    const stage = $("#stage");
    stage.innerHTML = promptHTML(`<div class="bigpic" style="font-size:${u(14)}">${w.e}</div><div class="slots" id="slots"></div>` +
      (tasten ? `<div class="gaze pkbswitch" id="rkbsw" data-nosay="1"></div>` : ""), esc(auftrag)) +
      (tasten ? `<div class="rtasten" id="rtasten"></div>` : `<div class="rsuppe"><div class="rsuppeinnen" id="rsuppe"></div>${R_LOEFFEL}</div>`);
    let step = 0, pos = 0, errs = 0, busy = false, firstTry = true;
    const draw = () => { $("#slots").innerHTML = buchst.map((b, i) => `<div class="slot ${i < pos ? "filled" : ""} ${i === pos ? "next" : ""}">${i < pos ? esc(b) : ""}</div>`).join(""); };
    draw();
    // gesprochen: immer der Laut (auch „sch“, „au“), nie die einzelnen Buchstaben davon
    const sagLaut = (vorher = []) => rSagTeile([...vorher, rLautTeil(teile[step])]);
    // Die Erklärung nur beim ersten Wort der Runde, danach gleich das Wort und der erste Laut
    const erklaeren = !G.taskNo;
    const auftragSagen = () => sagLaut([...(erklaeren ? [...speechParts(auftrag), { pause: 250 }, ...speechParts(R_MSG.laut.ansage), { pause: 500 }] : []),
      ...speechParts(`Hör genau: ${w.w}.`), { pause: 500 }]);
    G.repeat = () => sagLaut([...speechParts(`Hör genau: ${w.w}.`), { pause: 450 }]);
    let els = [];
    const richtig = async d => {
      els.forEach(e => e.classList.remove("hint"));
      d.classList.remove("hit"); void d.offsetWidth; d.classList.add("hit");
      errs = 0;
      const neuerLaut = pos >= start[step] + teile[step].length;
      if (neuerLaut) step++;
      if (tasten) SFX.select(); else rPlatsch();
      draw();
      if (step >= teile.length) {
        busy = true; G.repeat = null;
        SFX.success();
        // erst loben, dann die Lösung: alle Laute nacheinander und das ganze Wort („r – o – t … rot“)
        // dabei leuchten die Buchstaben auf, die Emil gerade sagt
        const slots = [...document.querySelectorAll("#slots .slot")];
        const zeige = (a, b) => ({ fn: () => slots.forEach((el, i) => el.classList.toggle("zeig", i >= a && i < b)) });
        await sleep(400);
        const parts = [...speechParts(pick(PRAISE)), { pause: 450 }];
        teile.forEach((g, i) => { if (i) parts.push({ pause: 350 }); parts.push(zeige(start[i], start[i] + g.length), rLautTeil(g)); });
        parts.push({ pause: 300 }, zeige(-1, -1), { pause: 250 }, zeige(0, buchst.length), ...speechParts(`${w.w}.`), { pause: 400 });
        await rSagTeile(parts);
        slots.forEach(el => el.classList.remove("zeig"));
        rLautMerken(firstTry);
        if (t === G.token) resolve(true);
      } else if (neuerLaut) {
        // kurze Pause, dann leuchtet das nächste Kästchen auf und Emil sagt den nächsten Laut
        busy = true; stopSpeech();
        await sleep(PAUSE_WEITER);
        if (t !== G.token) return;
        busy = false;
        const n = document.querySelector("#slots .slot.next");
        if (n) { n.classList.remove("kommt"); void n.offsetWidth; n.classList.add("kommt"); }
        sagLaut();
      }
    };
    const falsch = d => {
      errs++; firstTry = false; G.errors++;
      d.classList.add("wrong"); SFX.wrong();
      setTimeout(() => d.classList.remove("wrong"), 500);
      const need = tasten ? buchst[pos] : teile[step];
      if (errs >= 3) {
        const h = els.find(e => gleich(e._g, need)); if (h) h.classList.add("hint");
        sagLaut([...speechParts(R_MSG.laut.brauchen), { pause: 200 }]);
      } else sagLaut([...speechParts(R_MSG.laut.hoer), { pause: 250 }]);
    };
    const waehle = d => {
      if (busy || t !== G.token) return;
      if (tasten) {                                       // Tastatur: Buchstabe für Buchstabe (bei „sch“ also s, c, h)
        if (gleich(d._g, buchst[pos])) { pos++; richtig(d); } else falsch(d);
      } else if (gleich(d._g, teile[step])) { pos += teile[step].length; richtig(d); }
      else falsch(d);
    };
    if (tasten) {
      const baue = () => {
        const kb = $("#rtasten"); kb.innerHTML = "";
        els = [];
        KB_LAYOUTS[S.talkKb === "qwertz" ? "qwertz" : "abc"].forEach(r => {
          const row = document.createElement("div"); row.className = "rkrow";
          [...r.replace(/[,.?]/g, "")].forEach(ch => {
            const d = document.createElement("div"); d.className = "gaze opt rtaste"; d.dataset.nosay = "1";
            d._g = ch === "ß" ? ch : ch.toLowerCase(); d.textContent = ch === "ß" ? ch : zeig(ch);
            onSelect(d, () => waehle(d)); row.appendChild(d); els.push(d);
          });
          kb.appendChild(row);
        });
        $("#rkbsw").textContent = S.talkKb === "qwertz" ? "ABC" : "QWERTZ";
      };
      onSelect($("#rkbsw"), () => { if (busy || t !== G.token) return; S.talkKb = S.talkKb === "qwertz" ? "abc" : "qwertz"; saveS(); baue(); });
      baue();
    } else {
      // Buchstabensuppe: jeder Laut des Wortes schwimmt einmal darin – er bleibt drin und darf wieder gewählt werden
      const inSuppe = [...new Set(teile.map(g => g.toLowerCase()))];
      if (c.art === "salat") {
        const nEx = inSuppe.length <= 4 ? 3 : 4;
        const ex = shuffle("aeioulmnrstbdgkpfhw".split("")).filter(x => !inSuppe.includes(x)).slice(0, nEx);
        if (inSuppe.some(g => g.length > 1)) ex.push(pick(["sch", "au", "ei", "eu", "ch", "ie"].filter(x => !inSuppe.includes(x))));
        inSuppe.push(...ex);
      }
      els = shuffle(inSuppe).map(g => {
        const d = document.createElement("div");
        d.className = "gaze rnudel" + (g.length > 1 ? " breit" : "");
        d.dataset.nosay = "1"; d._g = g; d.textContent = zeig(g);
        d.style.setProperty("--y", `calc(${(Math.random() * 4 - 2).toFixed(1)} * var(--u))`);
        d.style.setProperty("--r", `${(Math.random() * 12 - 6).toFixed(0)}deg`);
        onSelect(d, () => waehle(d));
        $("#rsuppe").appendChild(d); return d;
      });
    }
    fitText(stage);
    auftragSagen();
  });
}

// ---- 8) Ja oder Nein? (ABC-Abenteuer): einen Satz lesen und entscheiden, ob er stimmt ----
function taskJN(t, used) {
  const c = G.cfg;
  let satz, wahr, bild = null, korrektur;
  // nicht dreimal hintereinander dieselbe Antwort
  const h = G.jnHist && G.taskNo > 0 ? G.jnHist : (G.jnHist = []);
  const sollWahr = h.length >= 2 && h[h.length - 1] === h[h.length - 2] ? !h[h.length - 1] : Math.random() < 0.5;
  if (c.bild) {
    const pool = rJnWoerter();
    const w = pickFresh(pool, used);
    wahr = sollWahr;
    const b = wahr ? w : pick(pool.filter(x => x.e !== w.e && x.w !== w.w));
    satz = `Das ist ${R_EIN[w.g]} ${w.w}.`; bild = b.e;
    korrektur = wahr ? satz : `Denn das ist ${R_EIN[b.g]} ${b.w}.`;   // immer mit „ein / eine“
  } else {
    const liste = R_JN[G.level].filter(x => x.j === sollWahr);
    const s = pickFresh(liste.map(x => Object.assign({ w: x.t }, x)), used);
    satz = s.t; wahr = s.j; korrektur = s.j ? s.t : s.k;
  }
  h.push(wahr);
  return choiceTask(t, {
    content: `<div class="pcol">${bild ? `<div class="bigpic" style="font-size:${u(16)}">${bild}</div>` : ""}<div class="sentence rjnsatz">${esc(sentText(satz))}</div></div>`,
    bubble: R_MSG.jn.frage, letter: null, fest: true, bleibt: true,   // falsche Antwort nicht ausgrauen
    options: [{ html: `<span class="ico">👍</span>Ja`, say: "Ja", cls: "rjn ja", correct: wahr }, { html: `<span class="ico">👎</span>Nein`, say: "Nein", cls: "rjn nein", correct: !wahr }],
    speak: () => say(R_MSG.jn.lies),
    onWrong: () => R_MSG.jn.nochmal,
    onRight: () => say(`${pick(R_JN_LOB)} ${korrektur}`),      // „Genau! Denn ein Elefant ist groß.“
  });
}

// ---- 9) Rennbahn bauen (Entdeckungsreise): Bahnstück für Bahnstück einen Buchstaben legen, dann fährt ein Auto darüber ----
// Die Striche des Buchstabens (BUCHSTABEN_STRICHE) werden in Bahnstücke zerlegt: jede Gerade ist ein Stück,
// zusammenhängende Bögen sind ein Stück (kurze Geraden unter 34 am Bogen gehören dazu).
// b, d, p, q: bei der Rennbahn nur ein Halbkreis am Stamm (kein ganzer Kreis) – Wunsch der Nutzerin
const R_RENN_EIGEN = {
  b: ["M28 10 L28 110", "M28 50 L52 50 Q78 50 78 80 Q78 110 52 110 L28 110"],
  p: ["M28 50 L28 148", "M28 50 L52 50 Q78 50 78 80 Q78 110 52 110 L28 110"],
  d: ["M74 10 L74 110", "M74 50 L48 50 Q22 50 22 80 Q22 110 48 110 L74 110"],
  q: ["M72 50 L72 148", "M72 50 L46 50 Q22 50 22 80 Q22 110 46 110 L72 110"],
};
const R_RENN_RUND_ZUERST = ["a"];
function rRennTeile(k) {
  const out = [];
  const lang = s => Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]);
  (R_RENN_EIGEN[k] || BUCHSTABEN_STRICHE[k].st).forEach((d, strich) => {
    const tok = d.match(/[MLQ]|-?[\d.]+/g), segs = [];
    let i = 0, cur = null;
    const p = () => [+tok[i++], +tok[i++]];
    while (i < tok.length) {
      const c = tok[i++];
      if (c === "M") cur = p();
      else if (c === "L") { const b = p(); segs.push({ t: "L", a: cur, b }); cur = b; }
      else if (c === "Q") { const q = p(), b = p(); segs.push({ t: "Q", a: cur, c: q, b }); cur = b; }
    }
    const gr = [];
    segs.forEach(s => { const l = gr[gr.length - 1]; if (s.t === "Q" && l && l.kurve) l.segs.push(s); else gr.push({ kurve: s.t === "Q", segs: [s] }); });
    for (let j = 0; j < gr.length; j++) {
      const g = gr[j]; if (g.kurve || lang(g.segs[0]) >= 34) continue;
      const vor = gr[j - 1] && gr[j - 1].kurve ? gr[j - 1] : null, nach = gr[j + 1] && gr[j + 1].kurve ? gr[j + 1] : null;
      if (vor) vor.segs.push(...g.segs); else if (nach) nach.segs.unshift(...g.segs); else continue;
      gr.splice(j, 1); j--;
    }
    gr.forEach(g => out.push({ strich, d: `M${g.segs[0].a.join(" ")} ` + g.segs.map(s => s.t === "L" ? `L${s.b.join(" ")}` : `Q${s.c.join(" ")} ${s.b.join(" ")}`).join(" "), art: rRennArt(g), pts: rRennPunkte(g.segs) }));
  });
  // kleine Buchstaben mit senkrechtem Stamm (a, d, q …): der Stamm (längster senkrechter Strich) kommt immer zuerst
  // (große in der Reihenfolge von BUCHSTABEN_STRICHE – beim T der senkrechte Strich zuerst; beim kleinen a zuerst die Rundung – Wunsch der Nutzerin)
  if (out.length > 1 && out[0].art !== "senk" && k !== k.toUpperCase() && !R_RENN_RUND_ZUERST.includes(k)) {
    const lg = p => Math.hypot(p.pts[p.pts.length - 1][0] - p.pts[0][0], p.pts[p.pts.length - 1][1] - p.pts[0][1]);
    const st = out.filter(p => p.art === "senk").sort((x, y) => lg(y) - lg(x))[0];
    if (st) { out.splice(out.indexOf(st), 1); out.unshift(st); }
  }
  // „erst“: Stück, das in Stufe 1–2 zuerst blinkt (Stamm, beim a die Rundung); in Stufe 3 ist die Reihenfolge frei
  out.forEach(p => { p.stamm = false; p.erst = false; });
  if (out.length > 1 && out[0].art === "senk") out[0].stamm = out[0].erst = true;
  if (out.length > 1 && R_RENN_RUND_ZUERST.includes(k)) out[0].erst = true;
  return out;
}
function rRennPunkte(segs) {
  const pts = [];
  segs.forEach(s => { for (let i = 0; i <= 10; i++) { const t = i / 10, u1 = 1 - t;
    pts.push(s.t === "L" ? [s.a[0] + (s.b[0] - s.a[0]) * t, s.a[1] + (s.b[1] - s.a[1]) * t]
      : [u1 * u1 * s.a[0] + 2 * u1 * t * s.c[0] + t * t * s.b[0], u1 * u1 * s.a[1] + 2 * u1 * t * s.c[1] + t * t * s.b[1]]); } });
  return pts;
}
// welche Art Bahnstück: gerade (senkrecht, waagerecht, schräg) oder Bogen (nach links, rechts, oben, unten), Kreis, Schlange
function rRennArt(g) {
  if (!g.kurve) {
    const s = g.segs[0], dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1];
    return Math.abs(dx) < .15 * Math.abs(dy) ? "senk" : Math.abs(dy) < .15 * Math.abs(dx) ? "waag" : dx * dy > 0 ? "schrR" : "schrL";
  }
  const P = rRennPunkte(g.segs), A = P[0], E = P[P.length - 1];
  if (Math.hypot(E[0] - A[0], E[1] - A[1]) < 12) return "kreis";
  let plus = 0, minus = 0;
  for (let i = 1; i < P.length - 1; i++) {
    const v1 = [P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]], v2 = [P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]];
    const x = v1[0] * v2[1] - v1[1] * v2[0]; if (x > 0) plus += x; else minus -= x;
  }
  if (Math.min(plus, minus) > .3 * Math.max(plus, minus)) return "welle";
  const m = [(A[0] + E[0]) / 2, (A[1] + E[1]) / 2], ch = [E[0] - A[0], E[1] - A[1]], cl = Math.hypot(...ch) || 1;
  let best = null, bd = -1;
  P.forEach(q => { const dd = Math.abs((q[0] - A[0]) * ch[1] - (q[1] - A[1]) * ch[0]) / cl; if (dd > bd) { bd = dd; best = q; } });
  const v = [best[0] - m[0], best[1] - m[1]];
  return Math.abs(v[0]) > Math.abs(v[1]) ? (v[0] < 0 ? "bogL" : "bogR") : (v[1] < 0 ? "bogO" : "bogU");
}
// ein Stück Rennbahn: rot-weißer Rand, Asphalt, weiße Mittellinie
const rRennBahn = (d, w, cls = "") => `<g class="rbbahn ${cls}"><path d="${d}" class="rbrand" style="stroke-width:${w + 5}"/><path d="${d}" class="rbrot" style="stroke-width:${w + 5}"/>` +
  `<path d="${d}" class="rbasph" style="stroke-width:${w}"/><path d="${d}" class="rbmitte"/></g>`;
// Formel-1-Rennwagen von oben (fährt nach rechts), Farben wie das 🏎️ im Menü: Heckflügel, freistehende Räder,
// schmale Nase mit Frontflügel, Cockpit mit gelbem Helm
// verkleinert (scale .55), damit der Wagen nirgends aus der Fahrbahn ragt – auch nicht an den runden Enden
const R_AUTO = `<g class="rbautoform" transform="scale(.55)">
  <path d="M3 -1.8 L6.8 -5.2 M3 1.8 L6.8 5.2 M-6 -3.5 L-7.6 -5.2 M-6 3.5 L-7.6 5.2" stroke="#636866" stroke-width=".8"/>
  <rect x="-10.8" y="-7.6" width="6.2" height="3.6" rx="1.3" fill="#2b2b2b"/><rect x="-10.8" y="4" width="6.2" height="3.6" rx="1.3" fill="#2b2b2b"/>
  <rect x="4.4" y="-7" width="4.8" height="3.1" rx="1.1" fill="#2b2b2b"/><rect x="4.4" y="3.9" width="4.8" height="3.1" rx="1.1" fill="#2b2b2b"/>
  <path d="M-11.5 -2.4 L-8.5 -4.2 L1 -4.2 Q3.2 -4 4.2 -1.8 L13 -1.1 Q14.6 0 13 1.1 L4.2 1.8 Q3.2 4 1 4.2 L-8.5 4.2 L-11.5 2.4 Z" fill="#FF2A23" stroke="#8C1D0B" stroke-width=".6"/>
  <path d="M-10.5 -1.6 L-3 -2.1 L-3 2.1 L-10.5 1.6 Z" fill="#CF1A35"/>
  <ellipse cx="-.4" cy="0" rx="3.1" ry="2" fill="#4C4038"/><circle cx="-.9" cy="0" r="1.5" fill="#F8A128"/>
  <rect x="12.4" y="-6.6" width="2.7" height="13.2" rx=".9" fill="#B50D22"/>
  <rect x="-14.6" y="-6.4" width="3.2" height="12.8" rx=".9" fill="#8C1D0B"/></g>`;
// Geräusche der Rennbahn: echte Aufnahmen (audio/geraeusche, mit ElevenLabs-Geräuscherzeugung gemacht) statt künstlicher Töne
const R_GERAEUSCH = {};
function rGeraeusch(name) {
  const c = audio(); if (!c) return Promise.resolve(null);
  if (!R_GERAEUSCH[name]) R_GERAEUSCH[name] = fetch(`audio/geraeusche/${name}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject())
    .then(b => new Promise((ok, no) => c.decodeAudioData(b, ok, no))).catch(() => null);
  return R_GERAEUSCH[name];
}
// dezentes Motorgeräusch beim Fahren (Schleife), in Kurven etwas tiefer/langsamer;
// beim Rückwärtsfahren (motor.rueck(true/false)) tritt der Motor zurück und R_RENN_RUECK (audio/geraeusche) läuft als
// Schleife – ausgesucht auf der Anhörseite stimmen/rueckwaerts-auswahl.html. Mit null klingt nur derselbe Motor tiefer.
const R_RENN_RUECK = "rueckwaerts";   // Auswahl B der Nutzerin: tiefer Motor mit leisem Getriebe-Surren
const R_RENN_LAUT = { motor: .14, rueck: .2, quietschen: .12 };   // Lautstärken der Rennbahn-Geräusche (Nutzerin: leise)
function rMotor() {
  const nichts = { tempo() { }, rueck() { }, aus() { } };
  if (!S.sfx || S.muted) return nichts;
  const c = audio(); if (!c) return nichts;
  let an = true, rate = 1, rueckAn = false;
  const schleife = (name, start) => {
    const s = { src: null, g: null };
    s.fertig = rGeraeusch(name).then(buf => {
      if (!buf || !an) return;
      const t0 = c.currentTime;
      s.src = c.createBufferSource(); s.src.buffer = buf; s.src.loop = true;
      s.src.loopStart = .08; s.src.loopEnd = Math.max(.2, buf.duration - .08);   // Ränder der mp3 auslassen (sonst klickt die Schleife)
      s.g = c.createGain(); s.g.gain.setValueAtTime(.0001, t0);
      if (start) s.g.gain.exponentialRampToValueAtTime(start + .0002, t0 + .4);
      s.src.connect(s.g); s.g.connect(c.destination); s.src.start(t0, .08);
    });
    s.auf = (ziel, zeit = .25) => { if (!s.g) return; const n = c.currentTime; s.g.gain.cancelScheduledValues(n); s.g.gain.setValueAtTime(Math.max(.0001, s.g.gain.value), n); s.g.gain.exponentialRampToValueAtTime(ziel + .0001, n + zeit); };
    return s;
  };
  const v = vol01(), m = schleife("motor", R_RENN_LAUT.motor * v), r = R_RENN_RUECK ? schleife(R_RENN_RUECK, 0) : { auf() { } };
  m.fertig.then(() => { if (m.src) m.src.playbackRate.value = rate; });
  return {
    tempo(x) { rate = .82 + .18 * x; if (m.src && !rueckAn) m.src.playbackRate.setTargetAtTime(rate, c.currentTime, .2); },
    rueck(ja) {
      if (!an || ja === rueckAn) return; rueckAn = ja;
      if (R_RENN_RUECK) { m.auf(R_RENN_LAUT.motor * v * (ja ? .35 : 1)); r.auf(ja ? R_RENN_LAUT.rueck * v : 0); return; }
      if (m.src) m.src.playbackRate.setTargetAtTime(ja ? .7 : rate, c.currentTime, .15);   // tiefer, langsamer Motor
      m.auf(R_RENN_LAUT.motor * v * (ja ? .8 : 1));
    },
    aus() {
      if (!an) return; an = false;
      const n = c.currentTime;
      [m, r].forEach(s => { if (!s.src) return; s.auf(0, .6); s.src.stop(n + .7); });
    },
  };
}
// leises Quietschen der Reifen in einer Kurve
function rQuietsch(dauer = .45) {
  if (!S.sfx || S.muted) return;
  const c = audio(); if (!c) return;
  rGeraeusch("quietschen").then(buf => {
    if (!buf) return;
    const t0 = c.currentTime, d = Math.min(buf.duration, dauer + .7);   // Bremsen + Runterschalten + kurzes Quietschen
    const src = c.createBufferSource(), g = c.createGain(); src.buffer = buf;
    g.gain.setValueAtTime(R_RENN_LAUT.quietschen * vol01() + .0002, t0); g.gain.setValueAtTime(R_RENN_LAUT.quietschen * vol01() + .0002, t0 + d - .15); g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
    src.connect(g); g.connect(c.destination); src.start(t0); src.stop(t0 + d + .02);
  });
}
const rKlack = () => { noise(0, .05, .35); tone(180, 0, .07, "square", .05, 90); };

function taskRRenn(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    const k = pickFresh(R_RENN_STUFE[G.level].map(w => ({ w })), used).w;
    const teile = rRennTeile(k);
    rGeraeusch("motor"); if (R_RENN_RUECK) rGeraeusch(R_RENN_RUECK); rGeraeusch("quietschen");        // Geräusche schon vorladen
    // Bildausschnitt: alle Punkte des Buchstabens mit Rand
    const xs = teile.flatMap(p => p.pts.map(q => q[0])), ys = teile.flatMap(p => p.pts.map(q => q[1]));
    const R = 16, x0 = Math.min(...xs) - R, y0 = Math.min(...ys) - R, bw = Math.max(...xs) - x0 + R, bh = Math.max(...ys) - y0 + R;
    const W = 13;                                         // Breite der Fahrbahn
    const stage = $("#stage");
    stage.innerHTML = promptHTML(`<div class="rrenn"><div class="rrennschild">${esc(k)}</div>
        <svg class="rrennbrett" id="rbb" viewBox="${x0} ${y0} ${bw} ${bh}" preserveAspectRatio="xMidYMid meet">
          <g id="rbvor"></g><g id="rbgelegt"></g><g id="rbnext"></g><g id="rbpfeile"></g><g id="rbauto" style="opacity:0">${R_AUTO}</g></svg></div>`, esc(R_MSG.renn.bau))
      + `<div class="options rrennwahl"></div>`;
    const box = stage.querySelector(".options");
    // Vorlage: Stufe 1 die ganze Strecke grau, Stufe 2 gestrichelt, Stufe 3 keine
    if (c.vorlage === "voll") $("#rbvor").innerHTML = teile.map(p => `<path d="${p.d}" class="rbvorlage" style="stroke-width:${W + 5}"/>`).join("");
    if (c.vorlage === "strich") $("#rbvor").innerHTML = teile.map(p => `<path d="${p.d}" class="rbvorlage strich"/>`).join("");
    // Stufe 3 (frei): keine Vorlage, nichts blinkt – das Kind sucht selbst, welches Stück noch fehlt (Reihenfolge egal)
    let pos = 0, errs = 0, busy = false, fehlerfrei = true;
    const gelegt = new Set();
    const offen = () => teile.map((p, i) => i).filter(i => !gelegt.has(i));   // Stufe 3: jedes passende Stück ist recht, egal in welcher Reihenfolge
    const zeigeNaechstes = (i = c.frei ? -1 : pos) => {
      $("#rbnext").innerHTML = i >= 0 && i < teile.length ? `<path d="${teile[i].d}" class="rbnaechstes" style="stroke-width:${W + 5}"/>` : "";
    };
    let ziel = null;                                     // Art des Stücks, das unter den Auswahl-Stücken richtig ist
    // Auswahl: das richtige Stück und falsche anderer Art (Stufe 3 zuerst das spiegelverkehrte)
    const wahl = () => {
      const fehlt = new Set(offen().map(i => teile[i].art));
      const art = ziel = c.frei ? pick([...fehlt]) : teile[pos].art;
      const alle = Object.keys(R_RENN_FORMEN).filter(a => a !== art);   // Stufe 3: auch andere fehlende Stücke dürfen dabei sein – sie zählen ebenfalls als richtig
      let falsch;
      if (c.aehnlich) { const pa = R_RENN_PARTNER[art]; falsch = (alle.includes(pa) ? [pa] : []).concat(shuffle(alle.filter(a => a !== pa))); }
      else if (c.n === 2) {                               // Stufe 1: deutlich anders (gerade <-> Bogen)
        const gerade = a => ["senk", "waag", "schrR", "schrL"].includes(a);
        falsch = shuffle(alle.filter(a => gerade(a) !== gerade(art)));
      } else falsch = shuffle(alle.filter(a => a !== R_RENN_PARTNER[art])).concat(R_RENN_PARTNER[art]);
      const opts = shuffle([art, ...falsch.slice(0, c.n - 1)]);
      box.innerHTML = "";
      opts.forEach(a => {
        const d = document.createElement("div");
        d.className = "gaze opt rrennstk";
        d.dataset.say = R_RENN_FORMEN[a].n;
        d.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%">${rRennBahn(R_RENN_FORMEN[a].s, 15)}</svg>`;
        d._art = a;
        onSelect(d, () => waehle(d));
        box.appendChild(d);
      });
    };
    async function waehle(d) {
      if (busy || t !== G.token || pos >= teile.length) return;
      const idx = c.frei ? offen().find(i => teile[i].art === d._art) : (d._art === teile[pos].art ? pos : undefined);
      if (idx !== undefined) {
        busy = true; errs = 0;
        d.classList.add("correct"); rKlack();
        $("#rbgelegt").insertAdjacentHTML("beforeend", rRennBahn(teile[idx].d, W, "neu"));
        gelegt.add(idx); pos++; zeigeNaechstes();
        await sleep(450);
        if (t !== G.token) return;
        if (pos < teile.length) { wahl(); busy = false; return; }
        // fertig gebaut: Rennpfeile zeigen die Richtung, dann fährt das Auto
        box.innerHTML = "";
        G.repeat = null;
        await rRennFahren(t, teile, k);
        if (t !== G.token) return;
        resolve(fehlerfrei);
      } else {
        errs++; G.errors++; fehlerfrei = false;
        SFX.wrong(); d.classList.add("wrong"); setTimeout(() => d.classList.remove("wrong"), 500);
        if (errs >= 2) {
          const r = [...box.children].find(e => e._art === ziel); if (r) r.classList.add("hint");
          if (c.frei) zeigeNaechstes(offen().find(i => teile[i].art === ziel));   // Stufe 3: jetzt doch zeigen, wo es hinkommt
          say(R_MSG.renn.tipp);
        }
        else say(c.frei ? `${R_MSG.renn.falsch} ${R_MSG.renn.frei}` : `${R_MSG.renn.falsch} ${R_MSG.renn.schau}`);
      }
    }
    zeigeNaechstes(); wahl();
    fitText(stage);
    G.repeat = () => say(pos === 0 ? rRennAuftrag(k, true) : c.frei ? R_MSG.renn.frei : R_MSG.renn.frage);
    (async () => {
      await say(rRennAuftrag(k, true));
      if (t === G.token && G.taskNo === 0 && G.level === 1 && pos === 0) await say(R_MSG.renn.erklaer);
      if (t === G.token && G.taskNo === 0 && c.frei && pos === 0) await say(R_MSG.renn.frei);
    })();
  });
}
// Rennpfeile entlang der Strecke, dann fährt das Auto Stück für Stück (zwischen zwei Strichen springt es)
async function rRennFahren(t, teile, k) {
  const svg = $("#rbb"); if (!svg) return;
  const ns = "http://www.w3.org/2000/svg";
  const pfade = teile.map(p => { const e = document.createElementNS(ns, "path"); e.setAttribute("d", p.d); e.setAttribute("fill", "none"); e.style.visibility = "hidden"; svg.appendChild(e); return e; });
  // Pfeile: alle 13 Einheiten ein Winkel in Fahrtrichtung, nacheinander aufleuchtend
  let html = "", n = 0;
  pfade.forEach(e => {
    const L = e.getTotalLength();
    for (let l = 7; l < L - 3; l += 13) {
      const a = e.getPointAtLength(l), b = e.getPointAtLength(Math.min(L, l + 1));
      const w = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      html += `<path d="M-2.6 -3.4 L1.8 0 L-2.6 3.4" class="rbpfeil" transform="translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${w.toFixed(0)})" style="animation-delay:${(n++ * .05).toFixed(2)}s"/>`;
    }
  });
  $("#rbpfeile").innerHTML = html;
  await say(R_MSG.renn.los);
  if (t !== G.token) return;
  const motor = rMotor();
  const auto = $("#rbauto");
  let ax = 0, ay = 0, aw = 0;                             // wo das Auto steht und wohin es schaut (Grad)
  const stelle = (x, y, w) => { ax = x; ay = y; aw = w; auto.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${w.toFixed(1)})`); };
  const setze = (e, l) => {
    const L = e.getTotalLength(), a = e.getPointAtLength(Math.max(0, Math.min(L, l))), b = e.getPointAtLength(Math.min(L, l + 1)), a0 = l + 1 > L ? e.getPointAtLength(Math.max(0, L - 1)) : a;
    stelle(a.x, a.y, Math.atan2(b.y - a0.y, b.x - a0.x) * 180 / Math.PI);
  };
  // eine Bewegung über die Zeit: f(0..1) setzt das Auto
  const animiere = (dauer, f) => new Promise(done => {
    const start = performance.now();
    const schritt = now => {
      if (t !== G.token) return done();
      const x = Math.min(1, (now - start) / dauer); f(x * x * (3 - 2 * x));
      if (x >= 1) done(); else requestAnimationFrame(schritt);
    };
    requestAnimationFrame(schritt);
  });
  const winkelDiff = (von, nach) => ((nach - von) % 360 + 540) % 360 - 180;
  const drehe = async w => { const w0 = aw, d = winkelDiff(w0, w); if (Math.abs(d) > 3) await animiere(160 + Math.abs(d) * 3, x => stelle(ax, ay, w0 + d * x)); };
  // zum Anfang des nächsten Strichs: Rückwärts nur, wenn es Sinn ergibt – der neue Anfang liegt auf der gerade
  // gefahrenen Strecke (b, d, T, E …) oder gerade hinter dem Auto in einer Linie (Punkt vom i).
  // Sonst (X, H, a …) wird das Auto wie beim Start neu aufgesetzt (kurz ausblenden, am Anfang wieder einblenden).
  const umsetzen = async (letzt, ziel) => {
    const L = letzt.getTotalLength(), S = ziel.getPointAtLength(0), ab = l => { const p = letzt.getPointAtLength(l); return Math.hypot(p.x - S.x, p.y - S.y); };
    const wNeu = (() => { const b = ziel.getPointAtLength(1); return Math.atan2(b.y - S.y, b.x - S.x) * 180 / Math.PI; })();
    let lr = L; while (lr > 0 && ab(Math.max(0, lr - 1)) < ab(lr) - .01) lr = Math.max(0, lr - 1);
    const Q = letzt.getPointAtLength(lr), b1 = letzt.getPointAtLength(Math.min(L, lr + 1)), b0 = letzt.getPointAtLength(Math.max(0, lr - 1));
    const wQ = Math.atan2(b1.y - b0.y, b1.x - b0.x) * 180 / Math.PI;        // Blickrichtung des Autos dort
    const rest = Math.hypot(S.x - Q.x, S.y - Q.y), wRest = Math.atan2(S.y - Q.y, S.x - Q.x) * 180 / Math.PI;
    const aufStrecke = rest <= 3;
    const inLinie = rest > 3 && rest < 40 && Math.abs(winkelDiff(wQ + 180, wRest)) < 20 && Math.abs(winkelDiff(wQ, wNeu)) < 20;
    if (!aufStrecke && !inLinie) {                        // neu aufsetzen
      auto.style.opacity = 0; motor.tempo(.3); await sleep(300); if (t !== G.token) return;
      stelle(S.x, S.y, wNeu); auto.style.opacity = 1; await sleep(250); return;
    }
    motor.tempo(.4); motor.rueck(true);
    if (L - lr > 3) await animiere((L - lr) / 55 * 1000, x => setze(letzt, L - (L - lr) * x));
    if (t !== G.token) return;
    if (rest > 2) { const P = { x: ax, y: ay }, dx = S.x - P.x, dy = S.y - P.y; await animiere(rest / 55 * 1000, x => stelle(P.x + dx * x, P.y + dy * x, aw)); }
    motor.rueck(false);
    if (t !== G.token) return;
    await drehe(wNeu);
  };
  const tempo = 100;                                      // Einheiten pro Sekunde (in Kurven langsamer)
  const kurve = p => /^bog|kreis|welle/.test(p.art);
  // Richtung am Anfang und Ende eines Stücks (für scharfe Ecken wie bei V, M, Z)
  const richtung = (e, l) => { const L = e.getTotalLength(), a = e.getPointAtLength(Math.max(0, Math.min(L - 1, l))), b = e.getPointAtLength(Math.max(1, Math.min(L, l + 1))); return Math.atan2(b.y - a.y, b.x - a.x); };
  try {
    for (let i = 0; i < pfade.length; i++) {
      const e = pfade[i], L = e.getTotalLength();
      const neuStart = i === 0 || (() => { const v = pfade[i - 1], a = v.getPointAtLength(v.getTotalLength()), b = e.getPointAtLength(0); return Math.hypot(a.x - b.x, a.y - b.y) > 2; })();
      if (i === 0) { setze(e, 0); auto.style.opacity = 1; await sleep(250); }
      else if (neuStart) { await umsetzen(pfade[i - 1], e); await sleep(120); }   // nicht springen: zurücksetzen und hinfahren
      if (t !== G.token) return;
      // in eine Kurve oder um eine scharfe Ecke: bremsen und leise quietschen
      let ecke = false;
      if (!neuStart) { let d = Math.abs(richtung(e, 0) - richtung(pfade[i - 1], pfade[i - 1].getTotalLength() - 1)); if (d > Math.PI) d = 2 * Math.PI - d; ecke = d > 1; }
      const langsam = kurve(teile[i]) || ecke;
      if (langsam) rQuietsch(kurve(teile[i]) ? .55 : .35);
      const v = langsam ? tempo * .7 : tempo; motor.tempo(langsam ? .3 : 1);
      const start = performance.now();
      await new Promise(done => {
        const schritt = now => {
          if (t !== G.token) return done();
          const l = (now - start) / 1000 * v;
          setze(e, l);
          if (l >= L) done(); else requestAnimationFrame(schritt);
        };
        requestAnimationFrame(schritt);
      });
      if (t !== G.token) return;
    }
  } finally { motor.aus(); }
  SFX.success();
  svg.classList.add("rbziel");
  await sleep(500);
  if (t !== G.token) return;
  // „Super! Das Rennauto ist über das große T gefahren.“ – ohne „Manchmal wird dieser Buchstabe aber auch so ausgesprochen“
  await say(`${pick(R_RENN_LOB)} ${rRennFertig(k, true)}`, "talk", 1, { noName: true });
}

// ---- 10) Versteckte Wörter (ABC-Abenteuer): Welche zwei Wörter hörst du in „Handschuh“? ----
function taskKompo(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    const k = pickFresh(R_KOMPO, used);
    const falsch = c.n === 3 ? [k.f[1]] : k.f.slice();
    const wort = c.art === "wort";
    const opts = shuffle(k.t.map(x => Object.assign({ ok: true }, x)).concat(falsch.map(x => Object.assign({ ok: false }, x))));
    const stage = $("#stage");
    stage.innerHTML = promptHTML(`<div class="pcol rkompo"><div class="bigpic" style="font-size:${u(15)}">${k.e}</div><div class="bigword rkwort">${esc(fw(k.w))}</div>
        <div class="rkteile"><div class="rkteil" id="rk0"></div><div class="rkplus">+</div><div class="rkteil" id="rk1"></div></div></div>`, esc(R_MSG.kompo.frage))
      + `<div class="options"></div>`;
    const box = stage.querySelector(".options");
    let gefunden = 0, errs = 0, busy = false, fehlerfrei = true;
    const els = opts.map(x => {
      const d = document.createElement("div");
      d.className = "gaze opt " + (wort ? "word" : "pic");
      d.innerHTML = wort ? esc(fw(x.w)) : x.e;
      if (wort) d.dataset.nosay = "1"; else d.dataset.say = x.w;
      d._x = x;
      onSelect(d, async () => {
        if (busy || t !== G.token || d.classList.contains("correct")) return;
        if (x.ok) {
          busy = true; errs = 0;
          d.classList.remove("hint"); d.classList.add("correct"); SFX.select();
          const i = k.t.indexOf(k.t.find(y => y.w === x.w));
          const slot = $("#rk" + i); slot.innerHTML = `<span class="rkbild">${x.e}</span><span>${esc(fw(x.w))}</span>`; slot.classList.add("voll");
          gefunden++;
          await say(x.w);
          if (t !== G.token) return;
          if (gefunden >= 2) {
            SFX.success(); G.repeat = null;
            els.forEach(e => { if (!e.classList.contains("correct")) e.classList.add("done"); });
            stage.querySelector(".rkteile").classList.add("fertig");
            if (fehlerfrei) stat(k.w[0], true);
            // Auflösung: im Wort leuchten die beiden Teile in ihren Farben, ein Fugen-n orange (Tanne + n + baum),
            // ein weggefallener Buchstabe wird im Feld durchgestrichen (Erd(e) + nuss)
            const x = rKompoAufbau(k);
            stage.querySelector(".rkwort").innerHTML = `<span class="rka">${esc(fw(x.a))}</span>${x.fuge ? `<span class="rkfuge">${esc(fw(x.fuge))}</span>` : ""}<span class="rkb">${esc(fw(x.b))}</span>`;
            if (x.weg) $("#rk0 span:last-child").innerHTML = `${esc(fw(x.a))}<s class="rkweg">${esc(fw(x.weg))}</s>`;
            await say(rKompoErgibt(k), "talk", 1, { noName: true });
            if (t !== G.token) return;
            await say(pick(PRAISE));
            if (t === G.token) resolve(true);
            return;
          }
          busy = false;
        } else {
          errs++; G.errors++; fehlerfrei = false;
          SFX.wrong(); d.classList.add("wrong"); setTimeout(() => d.classList.remove("wrong"), 500);
          if (errs >= 2) { const r = els.find(e => e._x.ok && !e.classList.contains("correct")); if (r) r.classList.add("hint"); }
          say(`${rKompoNicht(x, k)} Hör noch einmal: ${k.w}.`);
        }
      });
      box.appendChild(d);
      return d;
    });
    fitText(stage);
    G.repeat = () => say(gefunden ? `${R_MSG.kompo.noch} ${k.w}.` : `Was hörst du in ${k.w}?`);
    (async () => {
      if (G.taskNo === 0) await say(R_MSG.kompo.erklaer);
      if (t === G.token) await say(`Was hörst du in ${k.w}?`);
    })();
  });
}

const R_TASKS = { r_farbe: taskRFarbe, r_form: taskRForm, r_gleich: taskRGleich, r_angeln: taskRAngeln, r_finden: taskRFinden, laut: taskLaut, jn: taskJN, r_renn: taskRRenn, kompo: taskKompo };
const R_RUN = { r_malen: runRMalen };

// =====================================================================
//  Mein Zoo (Entdeckungsreise, seit 27.12.2026) – ersetzt dort das Sticker-Album.
//  Eigene Sammlung (Speicher „zoo“), zählt NICHT beim ABC-Abenteuer mit; keine Stufen, Sterne oder Wertung.
//  Nach jeder Runde gibt es ein neues Tier. Spiel 1 „Wo wohnt …?“: das Kind bringt es in das passende Gehege.
//  Spiel 2 „Wo ist …?“ (Lupe): Emil nennt ein Tier, das Kind sucht es im eigenen Zoo.
// =====================================================================
// 6 Gehege mit 50 Tieren (28.12.2026: nur Tiere, die eindeutig an einem Ort leben – z. B. keine Schildkröte, kein Flamingo, kein Pinguin)
const ZOO_ORTE = [
  { k: "dschungel", n: "der Dschungel", im: "im Dschungel", wort: "Dschungel" },
  { k: "savanne",   n: "die Savanne",   im: "in der Savanne", wort: "Savanne" },
  { k: "wald",      n: "der Wald",      im: "im Wald", wort: "Wald" },
  { k: "meer",      n: "das Meer",      im: "im Meer", wort: "Meer" },
  { k: "hof",       n: "der Bauernhof", im: "auf dem Bauernhof", wort: "Bauernhof" },
  { k: "wiese",     n: "die Wiese",     im: "auf der Wiese", wort: "Wiese" },
];
// 1–2 Sätze zu jedem Tier: Emil sagt sie beim Tiere-Suchen nach „Da ist …“ (Wunsch 28.12.2026)
const ZOO_INFO = {
  "Affe": "Der Affe klettert flink von Ast zu Ast. Am liebsten frisst er Früchte.",
  "Papagei": "Der Papagei hat bunte Federn. Manche Papageien können sogar Wörter nachsprechen.",
  "Tiger": "Der Tiger hat ein gestreiftes Fell. So kann er sich im Dschungel gut verstecken.",
  "Schlange": "Die Schlange hat keine Beine. Sie schlängelt sich über den Boden und durch die Bäume.",
  "Faultier": "Das Faultier hängt kopfüber am Ast. Es bewegt sich ganz langsam und schläft sehr viel.",
  "Gorilla": "Der Gorilla ist der größte Affe. Er frisst Blätter und Früchte.",
  "Orang-Utan": "Der Orang-Utan hat ein rotbraunes Fell und sehr lange Arme. Jeden Abend baut er sich ein Nest aus Blättern.",
  "Chamäleon": "Das Chamäleon kann seine Farbe wechseln. Mit seiner langen Zunge fängt es Insekten.",
  "Löwe": "Der Löwe ist der König der Tiere. Sein lautes Brüllen hört man von weit her.",
  "Giraffe": "Die Giraffe hat einen sehr langen Hals. Damit frisst sie Blätter ganz oben in den Bäumen.",
  "Zebra": "Das Zebra hat schwarze und weiße Streifen. Kein Zebra hat genau die gleichen Streifen wie ein anderes.",
  "Elefant": "Der Elefant ist das größte Tier an Land. Mit seinem Rüssel kann er trinken und greifen.",
  "Nashorn": "Das Nashorn hat ein großes Horn auf der Nase. Seine Haut ist dick wie ein Panzer.",
  "Gepard": "Der Gepard ist das schnellste Tier an Land. Er rennt so schnell wie ein Auto.",
  "Igel": "Der Igel hat viele Stacheln auf dem Rücken. Wenn er Angst hat, rollt er sich zu einer Kugel.",
  "Eichhörnchen": "Das Eichhörnchen hat einen buschigen Schwanz. Im Herbst versteckt es Nüsse für den Winter.",
  "Eule": "Die Eule schläft am Tag. In der Nacht fliegt sie ganz leise und jagt Mäuse.",
  "Hirsch": "Der Hirsch hat ein großes Geweih auf dem Kopf. Er lebt mit seiner Familie im Wald.",
  "Wildschwein": "Das Wildschwein wühlt mit seiner Schnauze im Waldboden. Dort findet es Wurzeln und Eicheln.",
  "Dachs": "Der Dachs hat ein schwarz-weißes Gesicht. Er gräbt sich tiefe Höhlen unter der Erde.",
  "Fuchs": "Der Fuchs hat ein rotes Fell und einen buschigen Schwanz. Er wohnt in einer Höhle, dem Fuchsbau.",
  "Bär": "Der Bär ist groß und stark. Im Winter hält er in seiner Höhle einen langen Winterschlaf.",
  "Wolf": "Der Wolf lebt mit seiner Familie in einem Rudel. Nachts heult er manchmal laut.",
  "Fisch": "Der Fisch atmet unter Wasser mit seinen Kiemen. Mit den Flossen schwimmt er schnell.",
  "Krake": "Der Krake hat acht lange Arme. Er kann sich in ganz kleinen Spalten verstecken.",
  "Delfin": "Der Delfin ist sehr klug und verspielt. Er springt gern hoch aus dem Wasser.",
  "Hai": "Der Hai hat viele scharfe Zähne. Er schwimmt sehr schnell durch das Meer.",
  "Wal": "Der Wal ist das größte Tier der Welt. Zum Atmen kommt er nach oben an die Wasseroberfläche.",
  "Qualle": "Die Qualle ist fast durchsichtig. Sie schwebt langsam durch das Meer.",
  "Kugelfisch": "Der Kugelfisch kann sich aufblasen wie ein Ballon. So erschreckt er seine Feinde.",
  "Tintenfisch": "Der Tintenfisch kann eine dunkle Wolke aus Tinte spritzen. Dann schwimmt er schnell davon.",
  "Hummer": "Der Hummer hat zwei große Scheren. Er krabbelt über den Meeresboden.",
  "Kuh": "Die Kuh frisst Gras und gibt uns Milch. Sie macht Muh.",
  "Schwein": "Das Schwein suhlt sich gern im Schlamm. Es hat eine rosa Schnauze.",
  "Schaf": "Das Schaf hat ein dickes, weiches Fell aus Wolle. Daraus macht man warme Pullover.",
  "Ziege": "Die Ziege klettert gern auf Steine und Felsen. Sie meckert laut.",
  "Huhn": "Das Huhn legt Eier. Mit den Füßen scharrt es im Boden nach Körnern.",
  "Pferd": "Das Pferd kann schnell galoppieren. Es frisst gern Heu und Möhren.",
  "Esel": "Der Esel kann sehr stur sein. Wenn er nicht will, bleibt er einfach stehen.",
  "Gans": "Die Gans hat weiße Federn und schnattert laut. Sie kann auch gut schwimmen.",
  "Truthahn": "Der Truthahn ist ein großer Vogel. Er kann seine Schwanzfedern wie ein Rad aufstellen.",
  "Biene": "Die Biene fliegt von Blume zu Blume. Sie sammelt Nektar und macht daraus Honig.",
  "Schmetterling": "Der Schmetterling hat bunte Flügel. Früher war er eine kleine Raupe.",
  "Marienkäfer": "Der Marienkäfer ist rot mit schwarzen Punkten. Er frisst kleine Blattläuse.",
  "Raupe": "Die Raupe frisst ganz viele Blätter. Später wird aus ihr ein Schmetterling.",
  "Schnecke": "Die Schnecke trägt ihr Haus auf dem Rücken. Sie kriecht ganz langsam.",
  "Ameise": "Die Ameise ist klein, aber sehr stark. Sie lebt mit vielen anderen Ameisen in einem Ameisenhaufen.",
  "Heuschrecke": "Die Heuschrecke kann sehr weit springen. Sie zirpt im hohen Gras.",
  "Hase": "Der Hase hat lange Ohren und hoppelt schnell. Er frisst gern Gras und Kräuter.",
  "Maus": "Die Maus ist klein und flink. Sie piepst leise und knabbert gern an Körnern.",
};
// Tiere, die es als Noto-Bild nur als Kopf gibt: Noto-Kopf + gezeichneter Körper – sitzend und von vorne,
// passend zu den Köpfen, die nach vorne schauen (28.12.2026; vorher stehend von der Seite, sah komisch aus)
function zooKoerper(kopf, fell, dunkel, hell, schwanz = "", kopfGr = 58) {
  const kx = 50 - kopfGr / 2;
  return `<svg viewBox="0 0 100 100" width="1em" height="1em" style="vertical-align:-0.12em">${schwanz}
    <ellipse cx="29" cy="83" rx="14" ry="12" fill="${dunkel}"/><ellipse cx="71" cy="83" rx="14" ry="12" fill="${dunkel}"/>
    <path d="M33 46 Q22 66 27 90 Q50 99 73 90 Q78 66 67 46 Z" fill="${fell}"/>
    <ellipse cx="50" cy="72" rx="11" ry="15" fill="${hell}"/>
    <path d="M40 66 V92 M60 66 V92" stroke="${fell}" stroke-width="9" stroke-linecap="round"/>
    <path d="M40 72 V92 M60 72 V92" stroke="${dunkel}" stroke-width="1.5" stroke-linecap="round" opacity=".35"/>
    <ellipse cx="39.5" cy="94" rx="6.5" ry="3.5" fill="${hell}"/><ellipse cx="60.5" cy="94" rx="6.5" ry="3.5" fill="${hell}"/>
    <image href="emoji/${kopf}.svg" x="${kx}" y="0" width="${kopfGr}" height="${kopfGr}"/></svg>`;
}
const ZOO_KOERPER = {
  "🦁": zooKoerper("1f981", "#FEC000", "#F2A900", "#FFE08A", `<path d="M76 90 Q96 92 94 72" fill="none" stroke="#FEC000" stroke-width="5" stroke-linecap="round"/><circle cx="94" cy="69" r="6" fill="#865C50"/>`, 62),
  "🦊": zooKoerper("1f98a", "#FF9411", "#F07C00", "#FFFFFF", `<path d="M70 92 Q100 96 96 64 Q92 56 86 60 Q92 80 70 84 Z" fill="#FF9411"/><path d="M96 64 Q92 56 86 60 Q90 64 91 70 Z" fill="#FFFFFF"/>`),
  "🐻": zooKoerper("1f43b", "#855B52", "#6F4A43", "#B99277"),
  "🐺": zooKoerper("1f43a", "#B0B0B0", "#9A9A9A", "#E0E0E0", `<path d="M70 92 Q100 96 95 66 Q90 60 85 64 Q90 82 70 84 Z" fill="#A0A0A0"/>`),
  // Wildschwein und Huhn: Kopf schaut zur Seite – Körper von der Seite, kräftig und mit kurzen Beinen
  "🐗": `<svg viewBox="0 0 100 100" width="1em" height="1em" style="vertical-align:-0.12em">
    <path d="M90 52 Q99 50 96 60" fill="none" stroke="#543731" stroke-width="3" stroke-linecap="round"/>
    <path d="M74 70 L76 88 M86 68 L87 86" stroke="#47302D" stroke-width="9" stroke-linecap="round"/>
    <path d="M26 46 Q40 30 64 32 Q92 34 94 56 Q94 76 70 78 L40 78 Q24 76 24 60 Z" fill="#543731"/>
    <path d="M36 36 L40 28 L44 35 L49 27 L53 34 L58 26 L62 33 L67 27 L70 35" fill="#47302D"/>
    <path d="M42 70 L42 88 M56 72 L57 88" stroke="#543731" stroke-width="9" stroke-linecap="round"/>
    <g fill="#2E1F1C"><rect x="37.5" y="86" width="9" height="5" rx="2"/><rect x="52.5" y="86" width="9" height="5" rx="2"/><rect x="71.5" y="86" width="9" height="5" rx="2"/><rect x="82.5" y="84" width="9" height="5" rx="2"/></g>
    <image href="emoji/1f417.svg" x="-2" y="18" width="54" height="54"/></svg>`,
  "🐔": `<svg viewBox="0 0 100 100" width="1em" height="1em" style="vertical-align:-0.12em">
    <path d="M70 58 Q80 30 96 34 Q90 44 94 52 Q88 54 92 64 Q84 70 74 70 Z" fill="#E0E0E0" stroke="#C8C8C8" stroke-width="1.5"/>
    <ellipse cx="58" cy="66" rx="32" ry="22" fill="#FFFFFF" stroke="#D5D5D5" stroke-width="1.5"/>
    <path d="M46 62 Q62 54 78 64 Q68 78 50 74 Z" fill="#EEEEEE" stroke="#D5D5D5" stroke-width="1.2"/>
    <path d="M50 86 V96 M45 96 H55 M66 86 V96 M61 96 H71" stroke="#FBBB02" stroke-width="3.5" stroke-linecap="round"/>
    <image href="emoji/1f414.svg" x="0" y="4" width="54" height="54"/></svg>`,
};
const ZOO_TIERE = [
  ["dschungel", "🐒", "der", "Affe"], ["dschungel", "🦜", "der", "Papagei"], ["dschungel", "🐅", "der", "Tiger"],
  ["dschungel", "🐍", "die", "Schlange"], ["dschungel", "🦥", "das", "Faultier"], ["dschungel", "🦍", "der", "Gorilla"],
  ["dschungel", "🦧", "der", "Orang-Utan"], ["dschungel", "🦎", "das", "Chamäleon"],
  ["savanne", "🦁", "der", "Löwe"], ["savanne", "🦒", "die", "Giraffe"], ["savanne", "🦓", "das", "Zebra"],
  ["savanne", "🐘", "der", "Elefant"], ["savanne", "🦏", "das", "Nashorn"], ["savanne", "🐆", "der", "Gepard"],
  ["wald", "🦔", "der", "Igel"], ["wald", "🐿️", "das", "Eichhörnchen"], ["wald", "🦉", "die", "Eule"],
  ["wald", "🦌", "der", "Hirsch"], ["wald", "🐗", "das", "Wildschwein"], ["wald", "🦡", "der", "Dachs"],
  ["wald", "🦊", "der", "Fuchs"], ["wald", "🐻", "der", "Bär"], ["wald", "🐺", "der", "Wolf"],
  ["meer", "🐟", "der", "Fisch"], ["meer", "🐙", "der", "Krake"], ["meer", "🐬", "der", "Delfin"],
  ["meer", "🦈", "der", "Hai"], ["meer", "🐳", "der", "Wal"], ["meer", "🪼", "die", "Qualle"],
  ["meer", "🐡", "der", "Kugelfisch"], ["meer", "🦑", "der", "Tintenfisch"], ["meer", "🦞", "der", "Hummer"],
  ["hof", "🐄", "die", "Kuh"], ["hof", "🐖", "das", "Schwein"], ["hof", "🐑", "das", "Schaf"],
  ["hof", "🐐", "die", "Ziege"], ["hof", "🐔", "das", "Huhn"], ["hof", "🐎", "das", "Pferd"],
  ["hof", "🫏", "der", "Esel"], ["hof", "🪿", "die", "Gans"], ["hof", "🦃", "der", "Truthahn"],
  ["wiese", "🐝", "die", "Biene"], ["wiese", "🦋", "der", "Schmetterling"], ["wiese", "🐞", "der", "Marienkäfer"],
  ["wiese", "🐛", "die", "Raupe"], ["wiese", "🐌", "die", "Schnecke"], ["wiese", "🐜", "die", "Ameise"],
  ["wiese", "🦗", "die", "Heuschrecke"], ["wiese", "🐇", "der", "Hase"], ["wiese", "🐁", "die", "Maus"],
].map(([o, e, g, w]) => ({ o, e, g, w, a: `${g} ${w}`, info: ZOO_INFO[w] || "", bild: ZOO_KOERPER[e] || null }));
const zooPic = t => (t && (t.bild || t.e)) || "";
const zooTier = e => ZOO_TIERE.find(t => t.e === e);
const zooOrt = k => ZOO_ORTE.find(o => o.k === k);
const zooCap = s => s.charAt(0).toUpperCase() + s.slice(1);
const R_ZOO_MSG = {
  titel: "Mein Zoo",
  leer: "Dein Zoo ist noch leer. Spiel eine Runde, dann bekommst du dein erstes Tier!",
  neu: "Du hast ein neues Tier!",
  fertig: "Schau dir deinen Zoo an!",
  suchenTipp: "Möchtest du ein Tier suchen? Schau auf die Lupe.",
  suchen: "Tiere suchen", mehr: "Sammle erst noch mehr Tiere.",
  alle: "Alle Tiere sind in deinem Zoo!",
  belohnung: "Ein neues Tier für deinen Zoo!",
  belohnungSag: "Super gemacht! Du hast ein neues Tier für deinen Zoo bekommen! Möchtest du nochmal spielen?",
  vollSag: "Super gemacht! Alle Tiere sind schon in deinem Zoo! Möchtest du nochmal spielen?",
  zumZoo: "Zum Zoo",
};
// alle Sätze des Zoos (für stimmen/sammeln.js über reiseTexte)
function zooTexte() {
  const s = Object.values(R_ZOO_MSG).slice();
  ZOO_ORTE.forEach(o => s.push(zooCap(o.n), `Das ist ${o.n}.`));
  ZOO_TIERE.forEach(t => { const o = zooOrt(t.o); s.push(`Wo lebt ${t.a}?`, `${zooCap(t.a)} lebt ${o.im}.`, `Wo ist ${t.a}?`, `Da ist ${t.a}.`, `Das ist ${t.a}.`, t.info); });
  s.push("Du hast schon ein Tier in deinem Zoo!");
  for (let n = 2; n <= ZOO_TIERE.length; n++) s.push(`Du hast schon ${n} Tiere in deinem Zoo!`);
  return s;
}
// Speicher: tiere = schon im Gehege, neu = noch zu verteilen
let ZOO = null;
function zooStand() {
  if (ZOO) return ZOO;
  const d = load("zoo", {}) || {}, ok = a => [...new Set((Array.isArray(a) ? a : []).filter(e => zooTier(e)))];
  ZOO = { tiere: ok(d.tiere), neu: ok(d.neu).filter(e => !ok(d.tiere).includes(e)) };
  return ZOO;
}
const zooSave = () => save("zoo", zooStand());
function zooReset() { ZOO = { tiere: [], neu: [] }; zooSave(); }
// Belohnung nach einer Runde der Entdeckungsreise: ein Tier, das noch fehlt (null = alle schon da)
function zooBelohnung() {
  const z = zooStand(), fehlt = ZOO_TIERE.filter(t => !z.tiere.includes(t.e) && !z.neu.includes(t.e));
  if (!fehlt.length) return null;
  const t = pick(fehlt); z.neu.push(t.e); zooSave();
  return t.e;
}
// Landschaften der Gehege (Noto-Stil, flach)
const ZOO_BILD = {
  dschungel: `<rect width="400" height="300" fill="#66BB6A"/><rect y="200" width="400" height="100" fill="#388E3C"/>
    <path d="M0 0 H400 V40 Q340 70 300 30 Q250 80 200 30 Q150 75 110 30 Q60 80 0 40 Z" fill="#2E7D32"/>
    <path d="M60 300 V120" stroke="#795548" stroke-width="16"/><path d="M340 300 V110" stroke="#795548" stroke-width="16"/>
    <g fill="#43A047"><path d="M60 120 Q10 90 -10 130 Q30 110 60 120 Z M60 120 Q110 80 140 120 Q100 105 60 120 Z M60 120 Q40 70 70 50 Q60 90 60 120 Z"/>
    <path d="M340 110 Q290 80 270 120 Q310 100 340 110 Z M340 110 Q390 70 420 110 Q380 95 340 110 Z M340 110 Q320 60 350 40 Q340 80 340 110 Z"/></g>
    <path d="M150 0 Q160 70 140 130 M250 0 Q240 60 262 110" fill="none" stroke="#8BC34A" stroke-width="6" stroke-linecap="round"/>
    <g fill="#EC407A"><circle cx="140" cy="130" r="9"/><circle cx="262" cy="110" r="9"/><circle cx="30" cy="260" r="8"/><circle cx="380" cy="250" r="8"/></g>
    <g fill="#2E7D32"><path d="M0 300 Q20 230 50 300 Z M90 300 Q120 240 140 300 Z M260 300 Q290 235 310 300 Z M360 300 Q385 240 400 300 Z"/></g>`,
  savanne: `<rect width="400" height="300" fill="#FFE0B2"/><circle cx="310" cy="50" r="28" fill="#FFB74D"/>
    <path d="M0 150 Q100 130 200 150 T400 145 V300 H0 Z" fill="#E6C36A"/><path d="M0 220 Q120 205 240 222 T400 215 V300 H0 Z" fill="#D9B456"/>
    <g transform="translate(40 0)"><path d="M90 160 V90 M90 105 L60 80 M90 100 L125 75" stroke="#6D4C41" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="90" cy="72" rx="62" ry="16" fill="#7CB342"/><ellipse cx="96" cy="64" rx="42" ry="11" fill="#8BC34A"/></g>
    <g stroke="#B08A2E" stroke-width="3" stroke-linecap="round"><path d="M30 250 L26 236 M36 250 L36 234 M42 250 L46 237 M300 270 L296 256 M306 270 L306 254 M312 270 L316 257 M200 190 L197 180 M205 190 L205 178 M210 190 L213 180"/></g>`,
  wald: `<rect width="400" height="300" fill="#C8E6C9"/><path d="M0 140 Q200 120 400 140 V300 H0 Z" fill="#9CCC65"/>
    <g fill="#2E7D32"><path d="M40 150 L80 40 L120 150 Z"/><path d="M290 140 L335 20 L380 140 Z"/><path d="M160 120 L190 50 L220 120 Z" fill="#388E3C"/></g>
    <g fill="#6D4C41"><rect x="74" y="150" width="12" height="25"/><rect x="329" y="140" width="12" height="25"/><rect x="185" y="120" width="10" height="16"/></g>
    <g><path d="M240 250 Q250 232 262 250 Z" fill="#E53935"/><rect x="248" y="250" width="6" height="10" fill="#FFF8E1"/><circle cx="248" cy="244" r="2" fill="#fff"/><circle cx="256" cy="246" r="2" fill="#fff"/>
    <path d="M30 270 Q38 256 48 270 Z" fill="#E53935"/><rect x="36" y="270" width="5" height="8" fill="#FFF8E1"/></g>
    <g fill="#7CB342"><circle cx="140" cy="280" r="14"/><circle cx="156" cy="284" r="11"/><circle cx="370" cy="260" r="14"/></g>`,
  meer: `<rect width="400" height="300" fill="#B3E5FC"/><path d="M0 110 Q100 100 200 110 T400 108 V300 H0 Z" fill="#4FC3F7"/>
    <path d="M0 190 Q100 180 200 192 T400 186 V300 H0 Z" fill="#29B6F6"/>
    <g fill="none" stroke="#E1F5FE" stroke-width="3" stroke-linecap="round"><path d="M120 205 q8 -6 16 0 t16 0"/><path d="M270 215 q8 -6 16 0 t16 0"/></g>
    <g fill="#FF8A65"><path d="M330 300 V262 M330 276 L316 262 M330 270 L344 256" stroke="#FF7043" stroke-width="7" stroke-linecap="round"/></g>
    <ellipse cx="60" cy="112" rx="50" ry="12" fill="#BDBDBD"/><ellipse cx="50" cy="106" rx="30" ry="9" fill="#E0E0E0"/>
    <g fill="#26A69A"><path d="M20 300 Q14 260 26 230 Q24 265 32 300 Z M380 300 Q388 262 376 236 Q384 268 372 300 Z"/></g>`,
  wiese: `<rect width="400" height="300" fill="#E1F5FE"/><path d="M0 120 Q200 100 400 122 V300 H0 Z" fill="#9CCC65"/><path d="M0 210 Q200 196 400 212 V300 H0 Z" fill="#8BC34A"/>
    <g fill="#FFFFFF"><circle cx="250" cy="50" r="14"/><circle cx="268" cy="44" r="18"/><circle cx="288" cy="52" r="12"/></g>
    <g><circle cx="60" cy="150" r="6" fill="#F06292"/><circle cx="60" cy="150" r="2.5" fill="#FFEB3B"/><circle cx="170" cy="140" r="6" fill="#FFFFFF"/><circle cx="170" cy="140" r="2.5" fill="#FFC107"/>
    <circle cx="330" cy="150" r="6" fill="#BA68C8"/><circle cx="330" cy="150" r="2.5" fill="#FFEB3B"/><circle cx="110" cy="250" r="6" fill="#FFEB3B"/><circle cx="250" cy="260" r="6" fill="#F06292"/>
    <circle cx="370" cy="240" r="6" fill="#FFFFFF"/><circle cx="370" cy="240" r="2.5" fill="#FFC107"/><circle cx="20" cy="270" r="6" fill="#BA68C8"/></g>
    <g stroke="#689F38" stroke-width="3" stroke-linecap="round"><path d="M140 190 L136 176 M146 190 L146 174 M152 190 L156 177 M290 200 L286 186 M296 200 L296 184 M302 200 L306 187"/></g>`,
  hof: `<rect width="400" height="300" fill="#B3E5FC"/><g fill="#FFFFFF"><circle cx="190" cy="80" r="14"/><circle cx="206" cy="74" r="18"/><circle cx="224" cy="82" r="12"/></g>
    <path d="M0 130 Q200 110 400 130 V300 H0 Z" fill="#8BC34A"/>
    <g transform="translate(-28 0)"><path d="M260 130 V70 L310 40 L360 70 V130 Z" fill="#E53935"/><path d="M252 74 L310 36 L368 74" fill="none" stroke="#B71C1C" stroke-width="8" stroke-linejoin="round"/>
    <rect x="292" y="90" width="36" height="40" fill="#FFF3E0"/><path d="M292 90 L328 130 M328 90 L292 130" stroke="#E53935" stroke-width="4"/></g>
    <g fill="#FFFFFF"><rect x="0" y="150" width="240" height="7"/><rect x="0" y="170" width="240" height="7"/>
    <rect x="10" y="140" width="8" height="45"/><rect x="70" y="140" width="8" height="45"/><rect x="130" y="140" width="8" height="45"/><rect x="190" y="140" width="8" height="45"/></g>
    <g transform="translate(-60 0)"><ellipse cx="370" cy="150" rx="22" ry="15" fill="#FBC02D"/><path d="M352 147 H388 M354 156 H386" stroke="#F9A825" stroke-width="3"/></g>`,
};
// feste Plätze je Gehege (Mitte in %), Platz i = i-tes Tier dieses Geheges (3 × 3)
const ZOO_PLATZ = [[18, 42], [50, 38], [82, 42], [18, 63], [50, 62], [82, 63], [18, 84], [50, 85], [82, 84]];
const R_ICON_ZOO = `<svg viewBox="0 0 100 100" width="1em" height="1em" style="vertical-align:-0.12em">
  <path d="M0 78 Q50 66 100 78 V100 H0 Z" fill="#8BC34A"/>
  <rect x="8" y="30" width="12" height="62" rx="3" fill="#8D6E63"/><rect x="80" y="30" width="12" height="62" rx="3" fill="#8D6E63"/>
  <path d="M4 34 Q50 4 96 34" fill="none" stroke="#6D4C41" stroke-width="9" stroke-linecap="round"/>
  <rect x="30" y="12" width="40" height="18" rx="5" fill="#FFCA28"/><text x="50" y="26.5" font-size="14" font-weight="700" text-anchor="middle" fill="#6D4C41" font-family="Andika, sans-serif">ZOO</text>
  <image href="emoji/1f992.svg" x="54" y="34" width="34" height="56"/><image href="emoji/1f981.svg" x="16" y="52" width="40" height="40"/></svg>`;

// ---- Bildschirm „Mein Zoo“ ----
const ZV = { modus: "frei", ziel: null, fehler: 0, token: 0, letztes: null };
function zooSay(t, ...rest) { return say(t, "talk", 1, { noName: true, ...(rest[0] || {}) }); }
function openZoo() {
  G.token++; G.game = null; stopSpeech();
  ZV.modus = "frei"; ZV.ziel = null; ZV.token++;
  show("zoo");
  zooZeichnen();
  const z = zooStand();
  if (z.neu.length) zooNeuesTier(); else zooBegruessen();
}
function zooBegruessen() {
  const n = zooStand().tiere.length;
  G.repeat = zooBegruessen;
  zooSay(n === 0 ? R_ZOO_MSG.leer : n === 1 ? "Du hast schon ein Tier in deinem Zoo!" : `Du hast schon ${n} Tiere in deinem Zoo!`);
}
function zooZeichnen() {
  const z = zooStand(), park = $("#zooPark");
  park.innerHTML = ZOO_ORTE.map(o => {
    const tiere = ZOO_TIERE.filter(t => t.o === o.k);
    const drin = tiere.map((t, i) => z.tiere.includes(t.e)
      ? `<div class="ztier" data-e="${t.e}" style="left:${ZOO_PLATZ[i][0]}%;top:${ZOO_PLATZ[i][1]}%">${zooPic(t)}</div>` : "").join("");
    return `<div class="zgehege z-${o.k}" data-o="${o.k}"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${ZOO_BILD[o.k]}</svg>
      <div class="zschild">${esc(o.wort)}</div>${drin}</div>`;
  }).join("");
  zooModusSetzen();
  zooSeite();
}
// je nach Spiel: Gehege oder Tiere sind anschaubar
function zooModusSetzen() {
  const park = $("#zooPark");
  park.querySelectorAll(".zgehege").forEach(g => {
    const o = zooOrt(g.dataset.o), an = ZV.modus !== "suchen";
    g.classList.toggle("gaze", an);
    if (an) { g.dataset.say = zooCap(o.n); onSelect(g, () => zooGehegeGewaehlt(g)); } else { delete g.dataset.say; g._onSelect = null; }
    g.classList.remove("hint");
  });
  park.querySelectorAll(".ztier").forEach(d => {
    const t = zooTier(d.dataset.e), an = ZV.modus !== "neu";
    d.classList.toggle("gaze", an);
    d.dataset.nosay = "1";                                   // Tiere werden beim Anschauen nicht vorgelesen (Wunsch 28.12.2026)
    if (an) onSelect(d, () => zooTierGewaehlt(d)); else d._onSelect = null;
    d.classList.remove("hint");
  });
}
// linke Spalte: neues Tier, Lupe oder Hinweis
function zooSeite() {
  const z = zooStand(), side = $("#zooSide");
  side.classList.toggle("voll", ZV.modus === "neu" && z.tiere.length >= 2);
  const zahl = `<div class="zzahl">${z.tiere.length} / ${ZOO_TIERE.length} <span>🐾</span></div>`;
  if (ZV.modus === "neu") {
    // die anderen Tiere, die noch ihren Platz suchen (klein darunter)
    const warten = z.neu.slice(1), zeig = warten.slice(0, 5).map(e => zooPic(zooTier(e))).join("") + (warten.length > 5 ? `<b>+${warten.length - 5}</b>` : "");
    // Tiere suchen geht auch, solange noch Tiere warten (Wunsch 28.12.2026)
    const such = z.tiere.length >= 2 ? `<div class="gaze zknopf zklein" id="zooSuchen" data-say="${R_ZOO_MSG.suchen}"><span>🔍</span>${R_ZOO_MSG.suchen}</div>` : "";
    side.innerHTML = `<div class="zneu"><div class="zneubild">${zooPic(ZV.ziel)}</div></div>
      ${warten.length ? `<div class="zwarten"><div class="zwtext">warten noch:</div><div class="zwtiere">${zeig}</div></div>` : ""}${such}${zahl}`;
    if (such) onSelect($("#zooSuchen"), () => zooSuchenStart());
  } else if (ZV.modus === "suchen") {
    side.innerHTML = `<div class="zneu zfrage"><div class="zneubild">❓</div></div>
      <div class="gaze zknopf" id="zooFertig" data-say="Fertig"><span>✅</span>Fertig</div>${zahl}`;
    onSelect($("#zooFertig"), () => zooSuchenEnde());
  } else {
    side.innerHTML = `<div class="gaze zknopf zlupe${z.tiere.length < 2 ? " zaus" : ""}" id="zooSuchen" data-say="${R_ZOO_MSG.suchen}"><span>🔍</span>${R_ZOO_MSG.suchen}</div>${zahl}`;
    onSelect($("#zooSuchen"), () => z.tiere.length < 2 ? zooSay(R_ZOO_MSG.mehr) : zooSuchenStart());
  }
}
// Spiel 1: Wo wohnt das neue Tier?
function zooNeuesTier() {
  const z = zooStand();
  if (!z.neu.length) { ZV.modus = "frei"; zooZeichnen(); return; }
  ZV.modus = "neu"; ZV.ziel = zooTier(z.neu[0]); ZV.fehler = 0;
  zooModusSetzen(); zooSeite();
  const frage = () => zooSay(`${R_ZOO_MSG.neu} Wo lebt ${ZV.ziel.a}?`);   // mit Namen (Wunsch 28.12.2026)
  G.repeat = () => zooSay(`Wo lebt ${ZV.ziel.a}?`);
  frage();
}
let zooBusy = false;
async function zooGehegeGewaehlt(g) {
  const o = zooOrt(g.dataset.o);
  if (ZV.modus !== "neu") { zooSay(`Das ist ${o.n}.`); return; }
  if (zooBusy) return;
  const t = ZV.ziel, my = ZV.token;
  if (t.o === o.k) {
    zooBusy = true;
    SFX.success();
    const z = zooStand(); z.neu = z.neu.filter(e => e !== t.e); if (!z.tiere.includes(t.e)) z.tiere.push(t.e); zooSave();
    ZV.modus = "frei"; zooZeichnen();
    const d = $(`#zooPark .ztier[data-e="${t.e}"]`); if (d) d.classList.add("zhopp");
    await zooSay(`${pick(PRAISE)} ${zooCap(t.a)} lebt ${zooOrt(t.o).im}.`);
    zooBusy = false;
    if (my !== ZV.token || !$("#zoo").classList.contains("active")) return;
    if (z.neu.length) { zooNeuesTier(); return; }
    G.repeat = zooBegruessen;
    if (z.tiere.length === ZOO_TIERE.length) await zooSay(R_ZOO_MSG.alle);
    else await zooSay(z.tiere.length >= 2 ? R_ZOO_MSG.suchenTipp : R_ZOO_MSG.fertig);
  } else {
    ZV.fehler++; SFX.wrong();
    g.classList.add("zfalsch"); setTimeout(() => g.classList.remove("zfalsch"), 500);
    if (ZV.fehler >= 2) { const r = $(`#zooPark .zgehege[data-o="${t.o}"]`); if (r) r.classList.add("hint"); }
    zooSay(ZV.fehler >= 2 ? `${zooCap(t.a)} lebt ${zooOrt(t.o).im}.` : `Das ist ${o.n}. Wo lebt ${t.a}?`);
  }
}
// Spiel 2: Wo ist …?
function zooSuchenStart() { ZV.modus = "suchen"; ZV.reihe = []; zooModusSetzen(); zooSeite(); zooFrage(); }
// Reihenfolge: alle Tiere im Zoo gemischt der Reihe nach – erst wenn jedes einmal gesucht wurde, wird neu gemischt
// (und das zuletzt gesuchte Tier kommt nicht gleich wieder als erstes)
function zooFrage() {
  const z = zooStand();
  ZV.reihe = (ZV.reihe || []).filter(e => z.tiere.includes(e));
  if (!ZV.reihe.length) {
    ZV.reihe = shuffle(z.tiere.slice());
    if (ZV.reihe.length > 1 && ZV.reihe[0] === ZV.letztes) ZV.reihe.push(ZV.reihe.shift());
  }
  ZV.ziel = zooTier(ZV.reihe.shift()); ZV.letztes = ZV.ziel.e; ZV.fehler = 0;
  $("#zooPark").querySelectorAll(".ztier.hint").forEach(d => d.classList.remove("hint"));
  G.repeat = () => zooSay(`Wo ist ${ZV.ziel.a}?`);
  zooSay(`Wo ist ${ZV.ziel.a}?`);
}
function zooSuchenEnde() {
  ZV.token++;
  if (zooStand().neu.length) { zooNeuesTier(); return; }   // warten noch Tiere: weiter mit „Wo lebt …?“
  ZV.modus = "frei"; zooModusSetzen(); zooSeite(); G.repeat = zooBegruessen; zooSay(R_ZOO_MSG.fertig);
}
async function zooTierGewaehlt(d) {
  const t = zooTier(d.dataset.e);
  d.classList.remove("zhopp"); void d.offsetWidth; d.classList.add("zhopp");
  if (ZV.modus !== "suchen") return;                        // frei schauen: das Tier hüpft nur
  if (zooBusy) return;
  const my = ZV.token;
  if (t.e === ZV.ziel.e) {
    zooBusy = true; SFX.success();
    await zooSay(`${pick(PRAISE)} Da ist ${t.a}. ${t.info}`);   // ruhig gesprochen (Punkt statt Ausrufezeichen, 28.12.2026)
    await sleep(1500);                                           // kurze Pause vor der nächsten Frage
    zooBusy = false;
    if (my === ZV.token && ZV.modus === "suchen" && $("#zoo").classList.contains("active")) zooFrage();
  } else {
    ZV.fehler++; SFX.wrong();
    if (ZV.fehler >= 2) { const r = $(`#zooPark .ztier[data-e="${ZV.ziel.e}"]`); if (r) r.classList.add("hint"); }
    zooSay(`Das ist ${t.a}. Wo ist ${ZV.ziel.a}?`);
  }
}
