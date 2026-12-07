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
const R_ICON_FORM = `<svg viewBox="0 0 100 100" width="1em" height="1em"><circle cx="28" cy="30" r="20" fill="#3cb371"/><path d="M72 8 L94 48 L50 48 Z" fill="#ff9f43"/><rect x="34" y="58" width="34" height="34" rx="3" fill="#9b72cf"/></svg>`;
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
const R_ICON_JN = `<svg viewBox="0 0 120 100" width="1.2em" height="1em"><text x="30" y="70" font-size="58" text-anchor="middle">👍</text><text x="90" y="70" font-size="58" text-anchor="middle">👎</text></svg>`;

// Spiele der Entdeckungsreise (dazu kommen in app.js „Buchstaben entdecken“, „Farben malen“ und „Meine Sticker“)
const R_SPIELE = [
  { id: "r_farbe",  ico: R_ICON_FARBE, name: "Farben zuordnen" },
  { id: "r_form",   ico: R_ICON_FORM,  name: "Formen zuordnen" },
  { id: "r_gleich", ico: "🔍", name: "Finde das Gleiche" },
  { id: "r_angeln", ico: R_ICON_ANGEL, name: "Fische angeln" },
  { id: "r_finden", ico: "🔤", name: "Buchstaben finden" },
  { id: "r_malen",  ico: "🖍️", name: "Buchstaben ausmalen" },
];
// neue Spiele im ABC-Abenteuer
const R_ABC_SPIELE = {
  laut: { id: "laut", ico: R_ICON_SUPPE, name: "Buchstabensuppe", zeige: "Buchstaben&shy;suppe" },
  jn:   { id: "jn", ico: R_ICON_JN, name: "Ja oder Nein?" },
};

const R_LV = {
  // Farben: Stufe 1 zwei Grundfarben, Stufe 2 drei Farben, Stufe 3 vier Farben auf verschiedenen Formen (nur die Farbe zählt)
  r_farbe:  [null, { n: 2 }, { n: 3 }, { n: 4, formen: true }],
  // Formen: Stufe 1 alles gleiche Farbe, Stufe 2 bunt (nur die Form zählt), Stufe 3 Formen, die in Buchstaben stecken
  r_form:   [null, { n: 2, einfarbig: true }, { n: 3 }, { n: 4, buchst: true }],
  // Finde das Gleiche (offenes Memory): links eine Karte, rechts die passende finden
  r_gleich: [null, { n: 2, art: "bild" }, { n: 3, art: "gleich" }, { n: 3, art: "klein" }],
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
};

// ---- feste Ansagen ----
const R_MSG = {
  gruss: "Hallo! Ich bin Emil, die Eule. Komm mit auf Entdeckungsreise! Such dir ein Spiel aus.",
  name: "Entdeckungsreise",
  farbe: { frage: "Finde die gleiche Farbe!" },
  form: { frage: "Das Monster hat Hunger! Gib ihm die passende Form.", mjam: "Mjam, lecker!", baeh: "Die passt nicht in den Bauch." },
  gleich: { bild: "Finde das gleiche Bild!", gleich: "Finde den gleichen Buchstaben!", klein: "Finde den kleinen Buchstaben!",
    nochmal: "Schau noch einmal genau." },
  angeln: { alle: "Du hast alle gesuchten Fische geangelt!", stiefel: "Hoppla, ein alter Stiefel!" },
  finden: { alle: "Du hast alle gefunden!" },
  malen: { farbe: "Such dir eine Farbe aus.", sticker: "Such dir Sticker aus.", tipp: "Schau auf den Buchstaben, dann malst du ihn an.",
    tippSticker: "Schau auf den Buchstaben, dann klebst du Sticker darauf.", voll: "Schön! Wenn du fertig bist, schau auf Fertig." },
  laut: { suppe: "Hol die Buchstaben aus der Suppe!", tasten: "Schreib die Buchstaben, die du hörst.",
    ansage: "Ich sage dir die Buchstaben nacheinander.", hoer: "Hör noch einmal:", brauchen: "Wir brauchen jetzt" },
  jn: { frage: "Stimmt das?", lies: "Lies den Satz. Stimmt das?", nochmal: "Lies den Satz noch einmal genau." },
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

// ---- Buchstaben ausmalen: Striche (Großbuchstaben von y 10 bis 110, kleine: Oberlänge 10, Mittelband 50–110, Unterlänge bis 148) ----
// st = Striche in Schreibreihenfolge, h = Teilstücke zum Markieren, g = gestrichelte Hilfslinien (z. B. die offene Seite),
// d = Beschreibung in Teilen [Text, was dabei leuchtet: null = ganzer Buchstabe, Zahl = Strich, Name = h/g], p = Bild
// (# = der Buchstabe; Texte und Bilder nach den Vorgaben der Nutzerin)
const rSvg = inner => `<svg viewBox="0 0 100 100" width="100%" height="100%">${inner}</svg>`;
const rStern = (cx, cy, r, f) => {
  let p = "";
  for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; p += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1); }
  return `<path d="${p}Z" fill="${f}"/>`;
};
const rAugen = (x1, x2, y) => `<circle cx="${x1}" cy="${y}" r="6" fill="#fff"/><circle cx="${x2}" cy="${y}" r="6" fill="#fff"/><circle cx="${x1 + 1}" cy="${y + 1}" r="3" fill="#222"/><circle cx="${x2 + 1}" cy="${y + 1}" r="3" fill="#222"/>`;
const R_MAL_BILD = {
  bwesen: rSvg(`<rect x="20" y="12" width="12" height="76" rx="6" fill="#7d55c7"/>
    <path d="M30 14 L52 14 Q70 14 70 32 Q70 50 52 50 L30 50 Z" fill="#c9b3ec" stroke="#7d55c7" stroke-width="5" stroke-linejoin="round"/>
    <path d="M30 50 L56 50 Q78 50 78 68 Q78 86 56 86 L30 86 Z" fill="#b39ddb" stroke="#7d55c7" stroke-width="5" stroke-linejoin="round"/>
    ${rAugen(45, 58, 28)}<path d="M45 40 Q52 45 59 40" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="55" cy="68" r="2.5" fill="#7d55c7"/>
    <ellipse cx="28" cy="93" rx="10" ry="4.5" fill="#5e3ea8"/><ellipse cx="58" cy="93" rx="10" ry="4.5" fill="#5e3ea8"/>`),
  rwesen: rSvg(`<rect x="20" y="12" width="12" height="76" rx="6" fill="#2e8b57"/>
    <path d="M42 52 L72 88" stroke="#2e8b57" stroke-width="11" stroke-linecap="round"/>
    <path d="M30 14 L52 14 Q72 14 72 33 Q72 52 52 52 L30 52 Z" fill="#a8e6b8" stroke="#2e8b57" stroke-width="5" stroke-linejoin="round"/>
    ${rAugen(45, 58, 29)}<path d="M45 41 Q52 46 59 41" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="80" cy="92" rx="10" ry="4.5" fill="#1f6b41"/><ellipse cx="24" cy="92" rx="10" ry="4.5" fill="#1f6b41"/>`),
  keks: rSvg(`<path d="M78 24 A40 40 0 1 0 78 76 Q70 72 72 63 Q63 60 67 51 Q61 45 69 38 Q64 30 78 24 Z" fill="#e0a85e" stroke="#b97a2e" stroke-width="3" stroke-linejoin="round"/>
    <g fill="#5d3a1a"><circle cx="34" cy="38" r="4"/><circle cx="50" cy="28" r="3.5"/><circle cx="28" cy="60" r="4"/><circle cx="46" cy="56" r="3.5"/><circle cx="40" cy="76" r="4"/><circle cx="58" cy="72" r="3"/></g>`),
  melone: rSvg(`<path d="M30 8 A42 42 0 0 1 30 92 Z" fill="#3cb371"/><path d="M30 14 A36 36 0 0 1 30 86 Z" fill="#e9f5d0"/>
    <path d="M30 18 A32 32 0 0 1 30 82 Z" fill="#ef4f5b"/>
    <g fill="#2d2d2d"><ellipse cx="44" cy="30" rx="2.2" ry="3.6"/><ellipse cx="40" cy="50" rx="2.2" ry="3.6"/><ellipse cx="56" cy="50" rx="2.2" ry="3.6"/><ellipse cx="44" cy="70" rx="2.2" ry="3.6"/></g>`),
  kamm: rSvg(`<rect x="16" y="8" width="18" height="84" rx="6" fill="#ff9f43"/>
    <g fill="#ffb86b"><rect x="28" y="10" width="58" height="13" rx="6.5"/><rect x="28" y="43.5" width="52" height="13" rx="6.5"/><rect x="28" y="77" width="58" height="13" rx="6.5"/></g>
    <g fill="#e07f1f"><circle cx="25" cy="32" r="3"/><circle cx="25" cy="66" r="3"/></g>`),
  wegweiser: rSvg(`<ellipse cx="25" cy="95" rx="20" ry="4" fill="#3cb371"/><rect x="20" y="8" width="9" height="86" rx="3" fill="#8b5a2b"/>
    <path d="M27 12 L74 12 L88 24 L74 36 L27 36 Z" fill="#ffd43b" stroke="#c99a00" stroke-width="3" stroke-linejoin="round"/>
    <path d="M27 46 L60 46 L72 56 L60 66 L27 66 Z" fill="#4d96ff" stroke="#2f6fd0" stroke-width="3" stroke-linejoin="round"/>`),
  leiter: rSvg(`<g fill="#a0522d"><rect x="18" y="6" width="9" height="88" rx="3"/><rect x="73" y="6" width="9" height="88" rx="3"/></g>
    <g fill="#c87941"><rect x="25" y="46" width="50" height="8" rx="3"/><rect x="27" y="21" width="6" height="6"/><rect x="67" y="21" width="6" height="6"/><rect x="27" y="73" width="6" height="6"/><rect x="67" y="73" width="6" height="6"/></g>`),
  kueken: rSvg(`<path d="M52 47 L80 32 L78 72 L52 63 Z" fill="#c0392b"/><path d="M56 56 Q65 53 71 57 Q63 60 56 59 Z" fill="#ff8a8a"/>
    <path d="M46 40 L86 29 L54 54 Z M50 60 L84 76 L46 70 Z" fill="#ff9f43" stroke="#e07f1f" stroke-width="2" stroke-linejoin="round"/>
    <path d="M28 94 L28 88 M24 96 L32 96 M42 94 L42 88 M38 96 L46 96" stroke="#ff9f43" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="34" cy="54" rx="22" ry="36" fill="#ffd43b"/><path d="M28 20 Q30 8 35 18 Q38 6 42 19" fill="none" stroke="#f2b705" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 58 Q10 72 24 80" fill="none" stroke="#f2b705" stroke-width="4" stroke-linecap="round"/>
    <circle cx="40" cy="36" r="5.5" fill="#fff"/><circle cx="41" cy="36" r="3" fill="#222"/><ellipse cx="30" cy="46" rx="4" ry="2.5" fill="#ff9f9f" opacity=".7"/>`),
  berge: rSvg(`<path d="M2 92 L30 18 L50 58 L70 18 L98 92 Z" fill="#7d8ba6"/>
    <path d="M30 18 L42 42 L36 38 L31 44 L26 39 L21 42 Z M70 18 L79 42 L74 38 L69 44 L64 39 L58 42 Z" fill="#fff"/>
    <path d="M2 92 Q50 78 98 92 Z" fill="#3cb371"/>`),
  fahne: rSvg(`<ellipse cx="26" cy="95" rx="20" ry="4" fill="#3cb371"/><rect x="22" y="8" width="7" height="86" rx="3" fill="#8d99ae"/><circle cx="25.5" cy="7" r="5" fill="#ffd43b"/>
    <path d="M29 12 L52 12 Q76 12 76 34 Q76 56 52 56 L29 56 Z" fill="#ef4f5b"/>${rStern(52, 34, 11, "#fff")}`),
  hufeisen: rSvg(`<path d="M24 12 L24 54 Q24 88 50 88 Q76 88 76 54 L76 12" fill="none" stroke="#6f7a8e" stroke-width="18"/>
    <path d="M24 12 L24 54 Q24 88 50 88 Q76 88 76 54 L76 12" fill="none" stroke="#b8c1cf" stroke-width="11"/>
    <g fill="#5c6577"><circle cx="24" cy="24" r="2.4"/><circle cx="24" cy="44" r="2.4"/><circle cx="31" cy="70" r="2.4"/><circle cx="76" cy="24" r="2.4"/><circle cx="76" cy="44" r="2.4"/><circle cx="69" cy="70" r="2.4"/></g>`),
  eistuete: rSvg(`<clipPath id="rmClipV"><path d="M16 16 L84 16 L50 94 Z"/></clipPath>
    <path d="M16 16 L84 16 L50 94 Z" fill="#e8a95b" stroke="#b97a2e" stroke-width="3" stroke-linejoin="round"/>
    <g clip-path="url(#rmClipV)" stroke="#c98a3f" stroke-width="2.5"><path d="M10 30 L70 100 M10 50 L60 105 M30 10 L90 80 M50 10 L100 70 M90 30 L30 100 M90 50 L40 105 M70 10 L10 80 M50 10 L0 70"/></g>
    <ellipse cx="50" cy="16" rx="34" ry="6" fill="#b97a2e"/>`),
  baum: rSvg(`<ellipse cx="50" cy="95" rx="30" ry="4" fill="#3cb371"/><path d="M50 94 L50 56" stroke="#8b5a2b" stroke-width="14" stroke-linecap="round"/>
    <path d="M50 60 L22 14 M50 60 L78 14" stroke="#8b5a2b" stroke-width="10" stroke-linecap="round" fill="none"/>
    <path d="M34 34 L22 34 M66 34 L80 30 M28 24 L20 18 M72 24 L82 22" stroke="#8b5a2b" stroke-width="4" stroke-linecap="round"/>`),
  dach: rSvg(`<path d="M10 94 L50 30 L90 94" fill="none" stroke="#c0392b" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M28 68 L72 68" stroke="#8b5a2b" stroke-width="7" stroke-linecap="round"/>${rStern(34, 12, 10, "#ffd43b")}${rStern(66, 12, 10, "#ffd43b")}`),
  korb: rSvg(`<path d="M18 44 L26 90 Q50 97 74 90 L82 44 Z" fill="#c68642" stroke="#8b5a2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M22 60 L78 60 M24 75 L76 75 M36 46 L38 92 M50 46 L50 94 M64 46 L62 92" stroke="#8b5a2b" stroke-width="2"/>
    <rect x="14" y="40" width="72" height="8" rx="4" fill="#a0652d"/>
    <circle cx="36" cy="18" r="10" fill="#ef4f5b"/><path d="M26 18 Q36 25 46 18" stroke="#fff" stroke-width="2.5" fill="none"/>
    <circle cx="64" cy="18" r="10" fill="#4d96ff"/><path d="M64 8 Q58 18 64 28" stroke="#fff" stroke-width="2.5" fill="none"/>`),
  wichtel: rSvg(`<ellipse cx="44" cy="94" rx="8" ry="3.5" fill="#8b5a2b"/><ellipse cx="68" cy="94" rx="8" ry="3.5" fill="#8b5a2b"/>
    <rect x="34" y="50" width="14" height="40" rx="6" fill="#3b7fe0"/><ellipse cx="58" cy="74" rx="22" ry="18" fill="#4d96ff"/>
    <circle cx="46" cy="44" r="12" fill="#f6c9a0"/><path d="M34 46 Q36 66 46 68 Q56 66 58 46 Q46 54 34 46 Z" fill="#fff"/>
    <circle cx="46" cy="47" r="3" fill="#e89a7a"/><circle cx="41" cy="41" r="1.6" fill="#222"/><circle cx="51" cy="41" r="1.6" fill="#222"/>
    <path d="M33 38 Q35 18 47 6 Q53 2 60 8 Q56 16 59 38 Z" fill="#ef4f5b"/><rect x="31" y="34" width="30" height="7" rx="3.5" fill="#c0392b"/>`),
  amuetze: rSvg(`<circle cx="46" cy="70" r="24" fill="#ffcf99" stroke="#e0a56a" stroke-width="3"/>
    <circle cx="40" cy="64" r="2.6" fill="#333"/><circle cx="52" cy="64" r="2.6" fill="#333"/><path d="M40 74 Q46 79 52 74" stroke="#333" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M26 40 Q30 18 50 18 Q74 18 74 42 L74 92" fill="none" stroke="#4d96ff" stroke-width="12" stroke-linecap="round"/><circle cx="24" cy="42" r="7" fill="#fff" stroke="#4d96ff" stroke-width="2"/>`),
  golf: rSvg(`<ellipse cx="55" cy="96" rx="40" ry="3.5" fill="#3cb371"/><path d="M30 6 L30 78" stroke="#9aa3b5" stroke-width="6" stroke-linecap="round"/>
    <rect x="25" y="4" width="10" height="22" rx="4" fill="#333"/>
    <path d="M27 74 L58 74 Q70 74 70 84 Q70 94 58 94 L32 94 Q26 94 26 86 Z" fill="#555"/><circle cx="84" cy="89" r="6" fill="#fff" stroke="#bbb" stroke-width="1.5"/>`),
  kirsche: rSvg(`<path d="M66 6 Q70 40 54 54" stroke="#3a7d2c" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M67 8 Q84 2 92 14 Q78 19 67 8 Z" fill="#3cb371"/>
    <circle cx="44" cy="70" r="22" fill="#d62839"/><ellipse cx="36" cy="62" rx="5" ry="7" fill="#fff" opacity=".45"/>`),
  schlauch: rSvg(`<path d="M26 54 L74 54 Q74 24 50 24 Q24 24 24 54 Q24 86 52 86 Q68 86 76 76" fill="none" stroke="#3cb371" stroke-width="10" stroke-linecap="round"/>
    <path d="M73 79 L84 67 L90 73 L79 85 Z" fill="#ffd43b"/><g fill="#4d96ff"><circle cx="92" cy="62" r="2.5"/><circle cx="96" cy="55" r="2"/><circle cx="90" cy="54" r="1.8"/></g>`),
  laterne: rSvg(`<circle cx="76" cy="34" r="15" fill="#ffd43b" opacity=".3"/>
    <path d="M40 96 L40 30 Q40 8 60 8 Q72 8 76 16" fill="none" stroke="#4a5068" stroke-width="7" stroke-linecap="round"/>
    <path d="M26 50 L54 50" stroke="#4a5068" stroke-width="6" stroke-linecap="round"/>
    <path d="M67 16 L85 16 L80 28 L72 28 Z" fill="#4a5068"/><circle cx="76" cy="32" r="5" fill="#ffd43b"/><rect x="30" y="92" width="20" height="6" rx="2" fill="#4a5068"/>`),
  haken: rSvg(`<path d="M56 0 L56 34" stroke="#888" stroke-width="1.5"/>
    <circle cx="56" cy="16" r="10" fill="#ef4f5b"/><path d="M46 16 A10 10 0 0 0 66 16 Z" fill="#fff"/>
    <path d="M56 34 L56 76 Q56 94 40 94 Q24 94 22 78 L30 72" fill="none" stroke="#8d99ae" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="56" cy="34" r="3.5" fill="none" stroke="#8d99ae" stroke-width="2.5"/>`),
  krokodil: rSvg(`<path d="M40 54 L86 24 L86 88 L40 64 Z" fill="#c0392b"/>
    <g fill="#fff"><path d="M52 46 L55 52 L58 43 Z M64 39 L67 45 L70 35 Z M76 31 L79 37 L82 28 Z M52 66 L55 60 L58 69 Z M64 72 L67 66 L70 76 Z M76 79 L79 73 L82 84 Z"/></g>
    <path d="M36 44 L86 18 Q91 22 88 27 L40 56 Z M40 60 L86 86 Q86 93 80 92 L36 70 Z" fill="#3cb371"/>
    <rect x="18" y="8" width="22" height="84" rx="11" fill="#3cb371"/>
    <path d="M18 24 L11 28 L18 32 Z M18 42 L11 46 L18 50 Z M18 60 L11 64 L18 68 Z M18 78 L11 82 L18 86 Z" fill="#2e8b57"/>
    <circle cx="33" cy="36" r="6" fill="#fff"/><circle cx="34" cy="36" r="3" fill="#222"/>`),
  tunnel: rSvg(`<path d="M8 94 L8 52 Q8 12 50 12 Q92 12 92 52 L92 94 Z" fill="#a3a9b8"/>
    <path d="M28 94 L28 56 Q28 34 50 34 Q72 34 72 56 L72 94 Z" fill="#3a3f4b"/>
    <path d="M8 62 L28 62 M72 62 L92 62 M12 36 L29 45 M88 36 L71 45 M50 12 L50 34" stroke="#888fa0" stroke-width="2"/>
    <rect x="2" y="92" width="96" height="6" fill="#5a5f6e"/>
    <path d="M42 80 L46 72 L57 72 L61 80 Z" fill="#ef4f5b"/><rect x="37" y="78" width="28" height="10" rx="4" fill="#ef4f5b"/><circle cx="44" cy="89" r="4" fill="#222"/><circle cx="58" cy="89" r="4" fill="#222"/>`),
  ballon: rSvg(`<path d="M60 66 Q40 72 36 84 Q32 92 38 100" stroke="#666" stroke-width="2" fill="none"/>
    <ellipse cx="60" cy="34" rx="24" ry="28" fill="#ef4f5b"/><ellipse cx="51" cy="23" rx="6" ry="9" fill="#fff" opacity=".35"/><path d="M56 61 L64 61 L60 67 Z" fill="#c0392b"/>`),
  hahn: rSvg(`<rect x="22" y="92" width="24" height="6" rx="2" fill="#6f7a8e"/>
    <path d="M34 96 L34 52" stroke="#9aa3b5" stroke-width="14" stroke-linecap="round"/>
    <path d="M34 56 Q34 32 56 32 L70 32 L70 42" stroke="#9aa3b5" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M34 30 L34 18" stroke="#6f7a8e" stroke-width="4"/><rect x="24" y="12" width="20" height="7" rx="3.5" fill="#ef4f5b"/>
    <path d="M70 52 Q65 60 70 63 Q75 60 70 52 Z" fill="#4d96ff"/>`),
  seepferdchen: rSvg(`<path d="M38 46 L25 40 L27 48 L23 55 L38 55 Z" fill="#ffc46b"/>
    <path d="M58 26 Q38 28 38 44 Q38 58 54 62 Q70 66 68 80" stroke="#ff9f43" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M68 80 Q66 94 52 94 Q42 92 44 84 Q46 78 54 80" stroke="#ff9f43" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M61 65 Q67 71 64 78" stroke="#ffd08a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M40 38 L46 40 M39 46 L45 47 M41 54 L47 53" stroke="#e07f1f" stroke-width="2" stroke-linecap="round"/>
    <path d="M54 15 L55 6 L60 11 L63 4 L66 13 Z" fill="#ff9f43"/>
    <ellipse cx="62" cy="22" rx="11" ry="10" fill="#ff9f43"/><path d="M68 17 L88 19 Q91 23 88 27 L68 28 Z" fill="#ff9f43"/>
    <circle cx="63" cy="20" r="3.5" fill="#fff"/><circle cx="64" cy="20" r="1.8" fill="#222"/>`),
  windmuehle: rSvg(`<path d="M40 96 L44 50 L56 50 L60 96 Z" fill="#e8d5b5" stroke="#b08d5e" stroke-width="2"/>
    <path d="M46 96 L46 84 Q50 79 54 84 L54 96 Z" fill="#8b5a2b"/>
    ${[45, 135, 225, 315].map(a => `<g transform="rotate(${a} 50 44)"><rect x="47.5" y="6" width="5" height="38" fill="#8b5a2b"/><rect x="52.5" y="9" width="12" height="28" fill="#fff" stroke="#b08d5e" stroke-width="1.5"/></g>`).join("")}
    <circle cx="50" cy="44" r="5" fill="#5c3a1a"/>`),
  strasse: rSvg(`<rect x="2" y="2" width="96" height="96" rx="12" fill="#a8e6b8"/>
    <path d="M14 22 L86 22 L14 80 L86 80" fill="none" stroke="#5a5f6e" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M14 22 L86 22 L14 80 L86 80" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/>
    <g transform="translate(20 15)"><rect width="18" height="8" rx="3" fill="#ef4f5b"/><circle cx="4.5" cy="9" r="2.6" fill="#222"/><circle cx="13.5" cy="9" r="2.6" fill="#222"/></g>`),
  haeuschen: rSvg(`<circle cx="50" cy="70" r="24" fill="#ffcf99" stroke="#e0a56a" stroke-width="3"/>
    <path d="M44 94 L44 79 Q50 73 56 79 L56 94 Z" fill="#8b5a2b"/><g fill="#8cc4ff" stroke="#8b5a2b" stroke-width="1.5"><rect x="31" y="62" width="9" height="9"/><rect x="60" y="62" width="9" height="9"/></g><rect x="60" y="34" width="7" height="12" fill="#a0522d"/>
    <path d="M28 48 Q32 30 50 30 Q72 30 74 50" stroke="#ef4f5b" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${[[34, 12], [66, 10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#ffd43b" opacity=".35"/><ellipse cx="${x - 3}" cy="${y - 4}" rx="3" ry="2" fill="#dfe6f0"/><ellipse cx="${x + 3}" cy="${y - 4}" rx="3" ry="2" fill="#dfe6f0"/><circle cx="${x}" cy="${y}" r="3.5" fill="#ffd43b"/>`).join("")}`),
  mond: rSvg(`<path d="M70 14 A40 40 0 1 0 70 86 A36 36 0 1 1 70 14 Z" fill="#ffd43b" stroke="#e0a800" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="30" cy="40" r="3" fill="#e0a800" opacity=".5"/><circle cx="26" cy="58" r="2.2" fill="#e0a800" opacity=".5"/>`),
  bowling: rSvg(`<circle cx="50" cy="66" r="28" fill="#2b3a67"/><ellipse cx="38" cy="54" rx="7" ry="4" fill="#fff" opacity=".2"/>
    <g fill="#111a33"><circle cx="46" cy="58" r="3.5"/><circle cx="56" cy="56" r="3.5"/><circle cx="52" cy="66" r="3.5"/></g>
    <circle cx="34" cy="16" r="9" fill="#3cb371"/><circle cx="66" cy="16" r="9" fill="#ff9f43"/>
    <circle cx="31" cy="13" r="2.5" fill="#fff" opacity=".7"/><circle cx="63" cy="13" r="2.5" fill="#fff" opacity=".7"/>`),
  badewanne: rSvg(`<path d="M36 4 Q29 15 36 20 Q43 15 36 4 Z M64 4 Q57 15 64 20 Q71 15 64 4 Z" fill="#4d96ff"/>
    <g fill="#fff" stroke="#8cc4ff" stroke-width="1.5"><circle cx="30" cy="40" r="6"/><circle cx="41" cy="37" r="5"/><circle cx="62" cy="39" r="5.5"/></g>
    <path d="M70 82 L77 94" stroke="#8d99ae" stroke-width="5" stroke-linecap="round"/>
    <path d="M12 46 L88 46 L82 76 Q80 84 70 84 L30 84 Q20 84 18 76 Z" fill="#fff" stroke="#8d99ae" stroke-width="3" stroke-linejoin="round"/>
    <rect x="8" y="42" width="84" height="7" rx="3.5" fill="#dfe6f0" stroke="#8d99ae" stroke-width="2"/>`),
};
const P_O = "M50 10 Q14 10 14 60 Q14 110 50 110 Q86 110 86 60 Q86 10 50 10";
const P_U = "M22 10 L22 72 Q22 110 50 110 Q78 110 78 72 L78 10";
const P_o = "M50 50 Q22 50 22 80 Q22 110 50 110 Q78 110 78 80 Q78 50 50 50";
const P_a1 = "M30 60 Q36 50 50 50 Q74 50 74 70 L74 110", P_a2 = "M74 80 L52 80 Q26 80 26 96 Q26 111 48 110 Q66 109 74 98";
const P_u1 = "M28 50 L28 86 Q28 110 50 110 Q72 110 72 86", P_u2 = "M72 50 L72 110";
const rPunkte = (x1, x2, y) => [`M${x1} ${y} L${x1} ${y + .1}`, `M${x2} ${y} L${x2} ${y + .1}`];
const R_MAL = {
  A: { st: ["M14 110 L50 10 L86 110", "M30 70 L70 70"], p: "⛺",
    d: [["Das große # sieht aus wie ein spitzes Zelt.", [0]], ["In der Mitte hat es eine kleine Stange, die das Zelt zusammenhält.", [1]]] },
  B: { st: ["M26 10 L26 110", "M26 10 L52 10 Q76 10 76 34 Q76 58 52 58 L26 58", "M26 58 L56 58 Q82 58 82 84 Q82 110 56 110 L26 110"], p: "bwesen",
    d: [["Das große # hat einen langen, geraden Rücken", [0]], ["und zwei dicke Bäuche.", [1, 2]], ["Ein Bauch sitzt auf dem anderen.", [1, 2]]] },
  C: { st: ["M84 28 Q72 10 50 10 Q14 10 14 60 Q14 110 50 110 Q72 110 84 92"], g: { biss: "M84 30 Q96 44 96 60 Q96 76 84 90" }, p: "keks",
    d: [["Das große # sieht aus wie ein runder Keks,", null], ["aus dem jemand auf der rechten Seite ein riesiges Stück herausgebissen hat.", ["biss"]]] },
  D: { st: ["M24 10 L24 110", "M24 10 L44 10 Q86 10 86 60 Q86 110 44 110 L24 110"], p: "melone",
    d: [["Das große # sieht aus wie eine halbe Wassermelone.", null], ["Ihre gerade Seite ist links", [0]], ["und ihr dicker Bauch zeigt nach rechts.", [1]]] },
  E: { st: ["M28 10 L28 110", "M28 10 L78 10", "M28 60 L70 60", "M28 110 L78 110"], p: "kamm",
    d: [["Das große # sieht aus wie ein Kamm mit drei langen Zinken.", null], ["Alle Zinken zeigen nach rechts.", [1, 2, 3]]] },
  F: { st: ["M28 10 L28 110", "M28 10 L78 10", "M28 58 L68 58"], p: "wegweiser",
    d: [["Das große # sieht aus wie ein Wegweiser mit zwei Schildern.", null], ["Beide zeigen nach rechts,", [1, 2]], ["das obere ist etwas länger.", [1]]] },
  G: { st: ["M84 28 Q72 10 50 10 Q14 10 14 60 Q14 110 50 110 Q84 110 84 76 L84 62", "M84 62 L58 62"], g: { offen: "M86 32 L86 54" }, p: "🐌",
    d: [["Das große # sieht aus wie ein Schneckenhaus,", null], ["das sich nach innen einrollt,", [1]], ["aber noch ein kleines Stück offen ist.", ["offen"]]] },
  H: { st: ["M22 10 L22 110", "M78 10 L78 110", "M22 60 L78 60"], p: "leiter",
    d: [["Das große # sieht aus wie eine Leiter,", [0, 1]], ["bei der nur noch die mittlere Sprosse übrig ist.", [2]]] },
  I: { st: ["M50 10 L50 110"], p: "🪄",
    d: [["Das große # sieht aus wie ein Zauberstab, den du ganz gerade in die Luft hältst.", null]] },
  J: { st: ["M64 10 L64 80 Q64 110 40 110 Q22 110 18 90"], h: { oben: "M64 10 L64 80", unten: "M64 80 Q64 110 40 110 Q22 110 18 90" }, p: "☂️",
    d: [["Das große # sieht aus wie der Griff eines Regenschirms.", null], ["Oben ist er lang und gerade,", ["oben"]], ["unten biegt er sich nach links.", ["unten"]]] },
  K: { st: ["M28 10 L28 110", "M80 10 L28 66", "M44 50 L82 110"], p: "kueken",
    d: [["Das große # sieht aus wie ein kleines Küken mit einem geraden Rücken.", [0]], ["Es macht seinen Schnabel nach rechts ganz weit auf.", [1, 2]]] },
  L: { st: ["M30 10 L30 110 L78 110"], h: { schaft: "M30 10 L30 110", spitze: "M30 110 L78 110" }, p: "👢",
    d: [["Das große # sieht aus wie ein hoher Stiefel.", null], ["Sein langer Schaft zeigt nach oben", ["schaft"]], ["und seine Schuhspitze nach rechts.", ["spitze"]]] },
  M: { st: ["M14 110 L14 10 L50 74 L86 10 L86 110"], h: { gipfel: "M14 30 L14 10 L26 32 M74 32 L86 10 L86 30", tal: "M34 45 L50 74 L66 45" }, p: "berge",
    d: [["Das große # sieht aus wie zwei hohe Berggipfel.", ["gipfel"]], ["Zwischen den beiden Gipfeln liegt ein tiefes Tal.", ["tal"]]] },
  N: { st: ["M20 110 L20 10 L80 110 L80 10"], h: { tuerme: "M20 110 L20 10 M80 110 L80 10", rutsche: "M20 10 L80 110" }, p: "🛝",
    d: [["Das große # sieht aus wie eine Rutsche zwischen zwei hohen Türmen.", ["tuerme"]], ["Vom linken Turm kannst du zum rechten hinunterrutschen.", ["rutsche"]]] },
  O: { st: [P_O], g: { loch: "M50 38 Q34 38 34 60 Q34 82 50 82 Q66 82 66 60 Q66 38 50 38" }, p: "🛟",
    d: [["Das große # sieht aus wie ein Schwimmreifen.", null], ["Es ist rundherum geschlossen", null], ["und hat in der Mitte ein großes Loch.", ["loch"]]] },
  P: { st: ["M28 110 L28 10", "M28 10 L54 10 Q80 10 80 36 Q80 62 54 62 L28 62"], p: "fahne",
    d: [["Das große # sieht aus wie eine runde Fahne an einem langen Fahnenmast.", [0]], ["Die Fahne hängt ganz oben auf der rechten Seite.", [1]]] },
  Q: { st: [P_O, "M62 86 L90 114"], p: "🔎",
    d: [["Das große # sieht aus wie eine Lupe", [0]], ["mit einem ganz kurzen Griff, der unten rechts herausschaut.", [1]]] },
  R: { st: ["M26 110 L26 10", "M26 10 L52 10 Q78 10 78 35 Q78 60 52 60 L26 60", "M48 60 L80 110"], p: "rwesen",
    d: [["Das große # hat einen geraden Rücken", [0]], ["und einen dicken Bauch ganz oben.", [1]], ["Darunter streckt es ein Bein nach rechts, als wollte es losmarschieren.", [2]]] },
  S: { st: ["M80 24 Q70 10 50 10 Q20 10 20 35 Q20 56 50 60 Q80 64 80 86 Q80 110 50 110 Q28 110 18 94"],
    h: { kopf: "M80 24 Q70 10 50 10", schwanz: "M50 110 Q28 110 18 94" }, p: "🐍",
    d: [["Das große # sieht aus wie eine Schlange, die sich hin und her schlängelt.", null], ["Ihr Kopf zeigt nach rechts", ["kopf"]], ["und ihr Schwanz nach links.", ["schwanz"]]] },
  T: { st: ["M14 10 L86 10", "M50 10 L50 110"], p: "🔨",
    d: [["Das große # sieht aus wie ein Hammer.", null], ["Auf seinem langen Stiel", [1]], ["sitzt oben ein breiter Hammerkopf.", [0]]] },
  U: { st: [P_U], h: { unten: "M22 72 Q22 110 50 110 Q78 110 78 72" }, g: { offen: "M34 10 L66 10" }, p: "hufeisen",
    d: [["Das große # sieht aus wie ein Hufeisen.", null], ["Unten ist es schön rund", ["unten"]], ["und oben ist es offen.", ["offen"]]] },
  V: { st: ["M14 10 L50 110 L86 10"], h: { spitze: "M39 80 L50 110 L61 80" }, g: { oben: "M28 10 L72 10" }, p: "eistuete",
    d: [["Das große # sieht aus wie eine leere Eistüte.", null], ["Oben ist viel Platz für das Eis", ["oben"]], ["und unten läuft sie ganz spitz zusammen.", ["spitze"]]] },
  W: { st: ["M8 10 L28 110 L50 30 L72 110 L92 10"], h: { tief: "M20 70 L28 110 L36 80 M64 80 L72 110 L80 70", hoch: "M41 62 L50 30 L59 62" }, p: "🎃",
    d: [["Das große # sieht aus wie ein gezackter Mund eines Halloween-Kürbisses.", null], ["Es hat zwei tiefe Spitzen", ["tief"]], ["und dazwischen eine hohe Spitze.", ["hoch"]]] },
  X: { st: ["M18 10 L82 110", "M82 10 L18 110"], h: { mitte: "M41 46 L59 74 M59 46 L41 74" }, p: "⚔️",
    d: [["Das große # sieht aus wie zwei Schwerter,", null], ["die sich genau in der Mitte kreuzen.", ["mitte"]]] },
  Y: { st: ["M16 10 L50 60", "M84 10 L50 60 L50 110"], h: { stamm: "M50 60 L50 110", aeste: "M16 10 L50 60 L84 10" }, p: "baum",
    d: [["Das große # sieht aus wie ein Baum ohne Blätter.", null], ["Aus seinem Stamm", ["stamm"]], ["wachsen oben zwei große Äste auseinander.", ["aeste"]]] },
  Z: { st: ["M18 10 L82 10 L18 110 L82 110"], h: { o: "M18 10 L82 10", schraeg: "M82 10 L18 110", u: "M18 110 L82 110" }, p: "⚡",
    d: [["Das große # sieht aus wie ein eckiger Blitz.", null], ["Es saust erst nach rechts,", ["o"]], ["dann schräg nach links unten", ["schraeg"]], ["und wieder nach rechts.", ["u"]]] },
  Ä: { st: ["M14 110 L50 10 L86 110", "M30 70 L70 70", ...rPunkte(36, 64, -16)], p: "dach",
    d: [["Das große # sieht aus wie ein spitzes Hausdach", [0]], ["mit einer kleinen Stange darunter.", [1]], ["Über dem Dach leuchten zwei Sterne nebeneinander.", [2, 3]]] },
  Ö: { st: [P_O, ...rPunkte(36, 64, -16)], p: "🐻",
    d: [["Das große # sieht aus wie ein runder Bärenkopf.", [0]], ["Oben sitzen zwei kleine, runde Ohren.", [1, 2]]] },
  Ü: { st: [P_U, ...rPunkte(34, 66, -16)], p: "korb",
    d: [["Das große # sieht aus wie ein Korb,", [0]], ["über dem zwei kleine Bälle in der Luft schweben.", [1, 2]]] },
  ẞ: { st: ["M24 110 L24 36 Q24 10 52 10 L80 10 L54 50 Q84 52 84 80 Q84 110 56 110 L46 110"],
    h: { ruecken: "M24 110 L24 36", haube: "M24 36 Q24 10 52 10 L80 10 L54 50", bauch: "M54 50 Q84 52 84 80 Q84 110 56 110 L46 110" }, p: "wichtel",
    d: [["Das große scharfe S hat einen langen Rücken,", ["ruecken"]], ["eine kleine Haube auf dem Kopf", ["haube"]], ["und einen dicken, runden Bauch auf der rechten Seite.", ["bauch"]]] },
  // kleine Buchstaben
  a: { st: [P_a1, P_a2], p: "amuetze",
    d: [["Das kleine # sieht aus wie ein runder Bauch mit einer Mütze auf dem Kopf.", null], ["Die Mütze reicht auf der rechten Seite bis zum Bauch hinunter.", [0]]] },
  b: { st: ["M28 10 L28 110", "M28 80 Q28 50 54 50 Q78 50 78 80 Q78 110 54 110 Q28 110 28 80"], p: "golf",
    d: [["Das kleine # sieht aus wie ein Golfschläger.", null], ["Sein langer Griff zeigt nach oben", [0]], ["und sein runder Kopf sitzt unten rechts.", [1]]] },
  c: { st: ["M76 60 Q66 50 52 50 Q24 50 24 80 Q24 110 52 110 Q66 110 76 100"], g: { offen: "M80 66 L80 94" }, p: "mond",
    d: [["Das kleine # sieht aus wie ein schmaler Mond,", null], ["der sich nach rechts öffnet.", ["offen"]]] },
  d: { st: ["M74 80 Q74 50 48 50 Q22 50 22 80 Q22 110 48 110 Q74 110 74 80", "M74 10 L74 110"], p: "kirsche",
    d: [["Das kleine # sieht aus wie eine Kirsche mit einem besonders langen Stiel.", null], ["Die Kirsche hängt links neben dem Stiel.", [0]]] },
  e: { st: ["M24 80 L76 80 Q76 50 50 50 Q24 50 24 80 Q24 110 52 110 Q68 110 76 100"], h: { innen: "M24 80 L76 80" }, p: "schlauch",
    d: [["Das kleine # sieht aus wie ein aufgerollter Gartenschlauch.", null], ["Sein inneres Ende liegt gerade in der Mitte.", ["innen"]]] },
  f: { st: ["M74 18 Q66 10 56 10 Q40 10 40 30 L40 110", "M24 52 L64 52"], h: { bogen: "M40 30 Q40 10 56 10 Q66 10 74 18" }, p: "laterne",
    d: [["Das kleine # sieht aus wie eine hohe Straßenlaterne,", null], ["die sich oben nach rechts biegt", ["bogen"]], ["und in der Mitte zwei kleine Arme ausstreckt.", [1]]] },
  g: { st: ["M74 80 Q74 50 48 50 Q22 50 22 80 Q22 110 48 110 Q74 110 74 80", "M74 50 L74 124 Q74 148 48 148 Q32 148 24 138"],
    h: { schwanz: "M74 50 L74 124", kringel: "M74 124 Q74 148 48 148 Q32 148 24 138" }, p: "🐒",
    d: [["Das kleine # sieht aus wie ein kleiner Affe mit einem runden Körper.", [0]], ["Sein langer Schwanz hängt rechts herunter", ["schwanz"]], ["und kringelt sich nach links.", ["kringel"]]] },
  h: { st: ["M28 10 L28 110", "M28 74 Q28 50 52 50 Q74 50 74 72 L74 110"], p: "🪑",
    d: [["Das kleine # sieht aus wie ein Stuhl", null], ["mit einer besonders hohen Rückenlehne auf der linken Seite.", [0]]] },
  i: { st: ["M50 50 L50 110", "M50 22 L50 22.1"], p: "🕯️",
    d: [["Das kleine # sieht aus wie eine kleine Kerze.", [0]], ["Über ihr schwebt eine winzige Flamme.", [1]]] },
  j: { st: ["M58 50 L58 124 Q58 148 36 148 Q24 148 18 140", "M58 22 L58 22.1"], p: "haken",
    d: [["Das kleine # sieht aus wie ein Angelhaken.", [0]], ["Über ihm schwebt ein kleiner, runder Schwimmer.", [1]]] },
  k: { st: ["M30 10 L30 110", "M72 50 L30 86", "M46 72 L74 110"], p: "krokodil",
    d: [["Das kleine # sieht aus wie ein Krokodil, das auf seinem Schwanz steht.", [0]], ["Sein Maul ist nach rechts weit geöffnet.", [1, 2]]] },
  l: { st: ["M54 10 L54 96 Q54 110 40 110"], h: { unten: "M54 94 Q54 110 40 110" }, p: "🏑",
    d: [["Das kleine # sieht aus wie ein langer Hockeyschläger.", null], ["Ganz unten biegt er sich ein kleines Stück nach links.", ["unten"]]] },
  m: { st: ["M16 50 L16 110", "M16 72 Q16 50 33 50 Q50 50 50 70 L50 110", "M50 72 Q50 50 67 50 Q84 50 84 70 L84 110"],
    h: { hoecker: "M16 72 Q16 50 33 50 Q50 50 50 70 M50 72 Q50 50 67 50 Q84 50 84 70", beine: "M16 72 L16 110 M50 72 L50 110 M84 72 L84 110" }, p: "🐫",
    d: [["Das kleine # sieht aus wie ein Kamel", null], ["mit zwei runden Höckern", ["hoecker"]], ["und drei sichtbaren Beinen.", ["beine"]]] },
  n: { st: ["M28 50 L28 110", "M28 74 Q28 50 50 50 Q72 50 72 72 L72 110"], h: { bogen: "M28 74 Q28 50 50 50 Q72 50 72 72" }, p: "tunnel",
    d: [["Das kleine # sieht aus wie ein kleiner Tunnel, durch den ein Spielzeugauto fahren könnte.", null], ["Oben ist er schön rund.", ["bogen"]]] },
  o: { st: [P_o], g: { loch: "M50 66 Q38 66 38 80 Q38 94 50 94 Q62 94 62 80 Q62 66 50 66" }, p: "🍩",
    d: [["Das kleine # sieht aus wie ein Donut.", null], ["Es ist rund und hat in der Mitte ein Loch.", ["loch"]]] },
  p: { st: ["M28 50 L28 148", "M28 80 Q28 50 54 50 Q78 50 78 80 Q78 110 54 110 Q28 110 28 80"], p: "ballon",
    d: [["Das kleine # sieht aus wie ein Luftballon,", [1]], ["dessen lange Schnur an der linken Seite herunterhängt.", [0]]] },
  q: { st: ["M72 80 Q72 50 46 50 Q22 50 22 80 Q22 110 46 110 Q72 110 72 80", "M72 50 L72 148"], p: "🍳",
    d: [["Das kleine # sieht aus wie eine Bratpfanne,", [0]], ["deren langer Griff auf der rechten Seite nach unten zeigt.", [1]]] },
  r: { st: ["M34 50 L34 110", "M34 76 Q34 50 58 50 Q68 50 74 56"], p: "hahn",
    d: [["Das kleine # sieht aus wie ein Wasserhahn.", null], ["Oben biegt sich sein kurzer Hals nach rechts.", [1]]] },
  s: { st: ["M70 58 Q62 50 50 50 Q30 50 30 65 Q30 78 50 80 Q70 82 70 96 Q70 110 50 110 Q36 110 28 102"],
    h: { oben: "M70 58 Q62 50 50 50 Q30 50 30 65 Q30 78 50 80", unten: "M50 80 Q70 82 70 96 Q70 110 50 110 Q36 110 28 102" }, p: "seepferdchen",
    d: [["Das kleine # sieht aus wie ein Seepferdchen.", null], ["Sein Körper ist oben", ["oben"]], ["und unten gebogen.", ["unten"]]] },
  t: { st: ["M44 18 L44 98 Q44 110 58 110 Q66 110 72 104", "M26 50 L68 50"], h: { stange: "M44 18 L44 96", fuss: "M44 96 Q44 110 58 110 Q66 110 72 104" }, p: "🛴",
    d: [["Das kleine # sieht aus wie ein Roller, den man von der Seite betrachtet.", null], ["Es hat eine lange Lenkstange", ["stange", 1]], ["und unten einen kleinen Fuß, der nach rechts zeigt.", ["fuss"]]] },
  u: { st: [P_u1, P_u2], h: { fuss: "M72 92 L72 110" }, p: "🧲", dreh: -90,
    d: [["Das kleine # sieht aus wie ein kleiner Magnet, dessen Öffnung nach oben zeigt.", [0]], ["Rechts hat er noch ein kleines Füßchen.", ["fuss"]]] },
  v: { st: ["M24 50 L50 110 L76 50"], h: { spitzen: "M24 50 L32 68 M76 50 L68 68", unten: "M41 89 L50 110 L59 89" }, p: "✂️",
    d: [["Das kleine # sieht aus wie eine geöffnete Schere, die mit ihren Spitzen nach oben zeigt.", ["spitzen"]], ["Unten treffen sich die beiden Schneiden.", ["unten"]]] },
  w: { st: ["M10 50 L28 110 L50 62 L72 110 L90 50"], h: { spitzen: "M22 90 L28 110 L35 95 M65 95 L72 110 L78 90" }, p: "👑", dreh: 180,
    d: [["Das kleine # sieht aus wie eine Krone, die auf dem Kopf steht.", null], ["Zwei ihrer Spitzen zeigen nach unten.", ["spitzen"]]] },
  x: { st: ["M26 50 L74 110", "M74 50 L26 110"], h: { mitte: "M42 70 L58 90 M58 70 L42 90" }, p: "windmuehle",
    d: [["Das kleine # sieht aus wie die vier Flügel einer Windmühle,", null], ["die sich in der Mitte treffen.", ["mitte"]]] },
  y: { st: ["M24 50 L54 100", "M76 50 L34 148"], h: { arme: "M24 50 L54 100 M76 50 L54 100", schwanz: "M54 100 L34 148" }, p: "🪁",
    d: [["Das kleine # sieht aus wie ein kleiner Flugdrachen mit zwei schrägen Armen.", ["arme"]], ["Sein langer Schwanz hängt schräg nach links unten.", ["schwanz"]]] },
  z: { st: ["M26 50 L74 50 L26 110 L74 110"], h: { kurven: "M60 50 L74 50 L66 62 M34 98 L26 110 L40 110" }, p: "strasse",
    d: [["Das kleine # sieht aus wie eine kleine Straße mit zwei scharfen Kurven.", ["kurven"]], ["Ein Spielzeugauto müsste hier ganz schön aufpassen!", null]] },
  ä: { st: [P_a1, P_a2, ...rPunkte(38, 62, 26)], p: "haeuschen",
    d: [["Das kleine # hat einen runden Bauch", [1]], ["mit einem kleinen Dach darüber.", [0]], ["Über dem Dach tanzen zwei kleine Glühwürmchen.", [2, 3]]] },
  ö: { st: [P_o, ...rPunkte(38, 62, 26)], p: "bowling",
    d: [["Das kleine # sieht aus wie eine runde Bowlingkugel,", [0]], ["über der zwei kleine Murmeln schweben.", [1, 2]]] },
  ü: { st: [P_u1, P_u2, ...rPunkte(38, 62, 26)], h: { fuss: "M72 92 L72 110" }, p: "badewanne",
    d: [["Das kleine # sieht aus wie eine kleine Badewanne.", [0, 1]], ["Über ihr schweben zwei Wassertropfen", [2, 3]], ["und rechts hat sie ein kleines Füßchen.", ["fuss"]]] },
  ß: { st: ["M28 110 L28 36 Q28 10 52 10 Q74 10 74 30 Q74 50 54 54 Q80 58 80 82 Q80 110 54 110 L46 110"],
    h: { hals: "M28 110 L28 36 Q28 10 52 10 Q74 10 74 30 Q74 50 54 54", bauch: "M54 54 Q80 58 80 82 Q80 110 54 110 L46 110" }, p: "🦢",
    d: [["Das kleine scharfe S sieht aus wie ein Schwan", null], ["mit einem langen Hals", ["hals"]], ["und einem runden Bauch auf der rechten Seite.", ["bauch"]]] },
};
const R_MAL_STUFE = [null, [..."AEFHIKLMNTVWXYZ"], [..."BCDGJOPQRSUÄÖÜẞ"], [..."abcdefghijklmnopqrstuvwxyzäöüß"]];
const R_MAL_FARBEN = Object.entries(R_FARBE_HEX);               // Farbtöpfe (dazu „bunt“)
const rMalKlein = k => k !== k.toUpperCase() || k === "ß";
// so wird der Buchstabe genannt (gesprochen: großer Buchstabe -> Buchstaben-Tondatei; ß = „scharfe S“)
const rMalName = (k, sprechen) => k === "ẞ" ? "große scharfe S" : k === "ß" ? "kleine scharfe S"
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
  Object.entries(R_MAL).forEach(([k, def]) => { s.push(rMalAuftrag(k, true), rMalAufbau(k, true), ...def.d.map(([x]) => rMalTeil(k, x, true))); });
  // Finde das Gleiche (Bilder): „Das ist der Hund!“ gibt es schon für alle Wörter
  // Laut für Laut
  R_LAUT.forEach(x => s.push(`Hör genau: ${x.w}.`));
  // Ja oder Nein?
  [2, 3].forEach(l => R_JN[l].forEach(x => { s.push(x.t); if (x.k) s.push(x.k); }));
  if (typeof WORDS !== "undefined") rJnWoerter().forEach(w => s.push(`Das ist ${R_EIN[w.g]} ${w.w}.`, `Denn das ist ${R_EIN[w.g]} ${w.w}.`));
  s.push(...R_JN_LOB);
  return { saetze: s, woerter: R_LAUT.map(x => x.w), laute: R_GRAPH_IPA };
}

// =====================================================================
//  Spiele (benutzen app.js – erst beim Spielen aufgerufen)
// =====================================================================
const rCol = f => R_FARBE_HEX[f] || "#999";
// Laut oder Lautzeichen (sch, au …) als Tondatei sprechen
// (immer als Laut, auch wenn „Buchstaben sprechen als Name“ eingestellt ist – hier geht es ums Hören der Laute)
function rLautTeil(g) {
  const k = slugW(g === "ß" ? "s" : g);                 // ß klingt wie s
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

// ---- 3) Finde das Gleiche (offenes Memory): links ist eine Karte markiert, rechts die passende finden ----
function taskRGleich(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    let paare = [];
    if (c.art === "bild") {
      const pool = WORDS.filter(w => w.e && !/[- ]/.test(w.w));
      while (paare.length < c.n) {
        const w = pickFresh(pool, used);
        if (!paare.some(p => p.w.e === w.e)) paare.push({ key: w.w, w, l: w.e, r: w.e, cls: "pic" });
      }
    } else {
      const Ls = [];
      for (let k = 0; k < c.n * 4 && Ls.length < c.n; k++) { const L = nextLetter(used); if (!Ls.includes(L)) Ls.push(L); }
      shuffle(ALPHABET.slice()).forEach(L => { if (Ls.length < c.n && !Ls.includes(L)) Ls.push(L); });
      // Stufe 3: links groß, rechts klein (bei Großbuchstaben-Einstellung trotzdem – es geht ja um Groß und Klein)
      paare = Ls.map(L => ({ key: L, L, l: cgHTML(c.art === "klein" ? L : rZeig(L)), r: cgHTML(c.art === "klein" ? L.toLowerCase() : rZeig(L)) }));
    }
    const frage = R_MSG.gleich[c.art];
    const stage = $("#stage");
    stage.innerHTML = promptHTML("", frage) + `<div class="rgleich"><div class="rlinks" id="rl"></div><div class="rpfeil">➜</div><div class="rrechts" id="rr"></div></div>`;
    const links = paare.map(p => { const d = document.createElement("div"); d.className = "rkarte " + (p.cls || "rbuch"); d.innerHTML = p.l; $("#rl").appendChild(d); return d; });
    const rechts = shuffle(paare).map(p => {
      const d = document.createElement("div"); d.className = "gaze rkarte " + (p.cls || "rbuch"); d.innerHTML = p.r; d._p = p;
      if (p.w) d.dataset.say = art(p.w); else d.dataset.nosay = "1";
      $("#rr").appendChild(d); return d;
    });
    let i = 0, errs = 0, busy = false;
    const markiere = () => links.forEach((d, k) => { d.classList.toggle("aktiv", k === i); d.classList.toggle("fertig", k < i); });
    markiere();
    fitText(stage);
    G.repeat = () => say(frage);
    rechts.forEach(d => onSelect(d, async () => {
      if (busy || t !== G.token || d.classList.contains("done")) return;
      const p = paare[i];
      if (d._p.key === p.key) {
        busy = true; errs = 0;
        d.classList.remove("hint"); d.classList.add("correct", "done"); links[i].classList.add("ok");
        SFX.success();
        if (p.L) stat(p.L, true);
        await say(p.w ? `${pick(PRAISE)} Das ist ${art(p.w)}!` : c.art === "klein" ? `${pick(PRAISE)} Großes ${p.L} und kleines ${p.L}.`
          : `${pick(PRAISE)} Das ist der Buchstabe ${p.L}.`, "talk", 1, { noName: true });
        if (t !== G.token) return;
        i++;
        if (i >= paare.length) { resolve(true); return; }
        markiere(); busy = false;
      } else {
        errs++; G.errors++;
        d.classList.add("wrong"); SFX.wrong();
        setTimeout(() => d.classList.remove("wrong"), 500);
        if (errs >= 2) rechts.find(e => e._p.key === p.key).classList.add("hint");
        say(p.w ? `Das ist ${art(d._p.w)}. ${R_MSG.gleich.nochmal}` : `Das ist der Buchstabe ${d._p.L}. Wir suchen den Buchstaben ${p.L}.`, "talk", 1, { noName: true });
      }
    }));
    G.repeat();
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
  const ziel = 3, used = new Set();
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
function rMalBuchstabe(t, k) {
  return new Promise(resolve => {
    const def = R_MAL[k], NS = "http://www.w3.org/2000/svg";
    const W = rMalKlein(k) ? 17 : 19;                        // Strichbreite: dick, damit viel Platz zum Ausmalen ist
    // Werkzeug aus den Einstellungen – bei „alle“ wählt das Kind im Spiel (bleibt für die Runde gemerkt)
    const alle = S.malArt === "alle", toepfeAn = S.malFarben !== false, rechts = S.malSeite === "rechts";
    let art = alle ? (G.malWerkzeug || "pinsel") : (S.malArt || "pinsel");
    const istSticker = () => art === "sticker";
    const pfade = (st, extra = "") => st.map(d => `<path d="${d}"${extra}/>`).join("");
    const lin = `fill="none" stroke-linecap="round" stroke-linejoin="round"`;
    const stage = $("#stage");
    const werkzeugHTML = alle ? R_MAL_WERKZEUGE.map(([id, e, n]) => `<div class="gaze rmwerkzeug${id === art ? " an" : ""}" data-w="${id}" data-say="${n}"><i>${e}</i></div>`).join("")
      + (toepfeAn ? `<div class="rmtrenn"></div>` : "") : "";
    // Farbe bzw. Sticker: mit Farbtöpfen wählt das Kind, sonst wechselt die Farbe bei jedem Buchstaben
    let farbe = toepfeAn ? R_MAL_FARBEN[0][1] : pick(R_MAL_FARBEN)[1], stick = toepfeAn ? R_MAL_STICKER[0] : "bunt";
    const toepfeHTML = () => {
      const st = istSticker(), akt = st ? stick : farbe;
      return (st ? R_MAL_STICKER.map(e => `<div class="gaze rmtopf st${e === akt ? " an" : ""}" data-f="${e}"><i>${e}</i></div>`)
        : R_MAL_FARBEN.map(([n, c]) => `<div class="gaze rmtopf${c === akt ? " an" : ""}" data-f="${c}" data-say="Das ist ${n}."><i style="background:${c}"></i></div>`)).join("")
        + `<div class="gaze rmtopf${st ? " st" : ""}${akt === "bunt" ? " an" : ""}" data-f="bunt" data-say="Bunt"><i class="bunt">${st ? "⭐❤️" : ""}</i></div>`;
    };
    const vb0 = `x="0" y="0" width="1" height="1"`;           // Filterbereich wird unten auf den Bildausschnitt gesetzt
    stage.innerHTML = promptHTML("", esc(rMalAuftrag(k, false))) +
      `<div class="rmal${toepfeAn || alle ? "" : " ohnetoepfe"}${rechts ? " rechts" : ""}" id="rmal">
        <div class="rmalpalette${alle ? " alle" : ""}">${werkzeugHTML}<div class="rmtoepfe" id="rmtoepfe">${toepfeAn ? toepfeHTML() : ""}</div></div>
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
          <g id="rmsticker"></g></svg></div>
        <div class="rmalrechts"><div class="gaze rmfertig" id="rmfertig" data-say="Fertig"><span>✔ Fertig</span></div></div>
        <div class="rmalerkl"><div class="rmegross"><svg id="rmesvg"></svg></div><div class="rmebild" id="rmbild"></div></div>
      </div>`;
    const svgEl = $("#rmsvg"), innen = [...$("#rminnen").children];
    // Bildausschnitt genau um den Buchstaben – so wird er so groß wie möglich
    const bb = $("#rminnen").getBBox(), pad = W / 2 + 4;
    const vb = { x: bb.x - pad, y: bb.y - pad, w: bb.width + 2 * pad, h: bb.height + 2 * pad };
    const vbStr = `${vb.x} ${vb.y} ${vb.w} ${vb.h}`;
    svgEl.setAttribute("viewBox", vbStr);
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
    const toepfeBinden = () => stage.querySelectorAll(".rmtopf").forEach(el => onSelect(el, () => {
      if (istSticker()) stick = el.dataset.f; else farbe = el.dataset.f;
      SFX.select();
      stage.querySelectorAll(".rmtopf").forEach(x => x.classList.toggle("an", x === el));
    }));
    toepfeBinden();
    stage.querySelectorAll(".rmwerkzeug").forEach(el => onSelect(el, () => {
      if (art === el.dataset.w) return;
      art = G.malWerkzeug = el.dataset.w; SFX.select();
      stage.querySelectorAll(".rmwerkzeug").forEach(x => x.classList.toggle("an", x === el));
      if (toepfeAn) { $("#rmtoepfe").innerHTML = toepfeHTML(); toepfeBinden(); }
      neueEbene();
    }));
    // Pinselgröße je nach Werkzeug (Buntstift dünner, Acryl dicker, Sticker etwa so breit wie der Strich)
    const pinselR = () => W * (art === "buntstift" ? .5 : art === "acryl" ? .85 : art === "sticker" ? .62 : .8);
    let fertig = false, letzt = performance.now(), getippt = false, gesagtVoll = false, tupfer = 0, gemalt = 0, lx = -1e9, ly = -1e9, lf = "";
    const imStrich = pt => innen.some(p => { try { return p.isPointInStroke(pt); } catch (e) { return true; } });
    const male = (x, y) => {
      if (x < vb.x || y < vb.y || x > vb.x + vb.w || y > vb.y + vb.h) return false;
      const R = pinselR(), sticker = istSticker(), wahl = `${art}|${sticker ? stick : farbe}`;
      if (Math.hypot(x - lx, y - ly) < (sticker ? R * 1.15 : R * .3) && lf === wahl) return false;
      if (sticker) {
        if (!imStrich(new DOMPoint(x, y))) return false;      // Sticker nur auf den Buchstaben kleben
        const e = stick === "bunt" ? pick(R_MAL_STICKER) : stick, gr = W * 1.15;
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
    // ---- fertig: Aufbau zeigen und beschreiben ----
    const abschluss = async () => {
      fertig = true; clearInterval(takt);
      SFX.success();
      $("#rmal").classList.add("erklaer");
      const gross = $("#rmesvg");
      gross.setAttribute("viewBox", vbStr);
      const B = W * .62, ghost = def.g || {}, hl = def.h || {};
      gross.innerHTML = `<g id="rmegeist" ${lin} stroke-width="3" stroke-dasharray="5 4">${Object.entries(ghost).map(([n, d]) => `<path data-n="${n}" d="${d}"/>`).join("")}</g>
        <g id="rmebase" stroke-width="${B}" ${lin}>${pfade(def.st)}</g>
        <g id="rmeh" stroke-width="${B}" ${lin}>${Object.entries(hl).map(([n, d]) => `<path data-n="${n}" d="${d}"/>`).join("")}</g><g id="rmenr"></g>`;
      const basis = [...$("#rmebase").children];
      basis.forEach(p => { const l = p.getTotalLength() + 1; p.style.strokeDasharray = `${l} ${l}`; p.style.strokeDashoffset = l; });
      const bub = $("#stage .bubble");
      await say(pick(PRAISE));
      if (t !== G.token) return;
      // 1) Aufbau: die Striche entstehen nacheinander, mit Nummer am Anfang
      if (bub) bub.textContent = rMalAufbau(k, false);
      const ansage = say(rMalAufbau(k, true), "talk", 1, { noName: true });
      await sleep(600);
      for (let i = 0; i < basis.length; i++) {
        if (t !== G.token) return;
        const p = basis[i], s0 = p.getPointAtLength(0), g = document.createElementNS(NS, "g");
        g.innerHTML = `<circle cx="${s0.x}" cy="${s0.y}" r="${W * .42}" fill="${i ? "#ff9f43" : "#3cb371"}" stroke="#fff" stroke-width="1.5"/>
          <text x="${s0.x}" y="${s0.y + W * .2}" font-size="${W * .55}" font-weight="700" text-anchor="middle" fill="#fff" font-family="Andika, sans-serif">${i + 1}</text>`;
        $("#rmenr").appendChild(g);
        p.style.transition = "stroke-dashoffset .9s ease-in-out"; p.style.strokeDashoffset = 0;
        await sleep(p.getTotalLength() < 5 ? 450 : 1050);
      }
      await ansage;
      if (t !== G.token) return;
      await sleep(400);
      $("#rmenr").classList.add("weg");
      // 2) Beschreibung: das Bild erscheint, der beschriebene Teil leuchtet
      const bild = $("#rmbild");
      bild.innerHTML = R_MAL_BILD[def.p] || `<span class="dreh" style="--dreh:${def.dreh || 0}deg">${def.p}</span>`;
      bild.classList.add("da");
      const box = $(".rmegross");
      const zeige = (refs, txt) => {
        box.classList.toggle("hl", refs !== undefined);
        basis.forEach((p, i) => p.classList.toggle("an", refs === null || (!!refs && refs.includes(i))));
        box.querySelectorAll("#rmeh path, #rmegeist path").forEach(p => p.classList.toggle("an", !!refs && refs.includes(p.dataset.n)));
        if (bub && txt) bub.textContent = txt;
      };
      const parts = [];
      def.d.forEach(([txt, refs]) => parts.push({ fn: () => zeige(refs, rMalTeil(k, txt, false)) }, ...speechParts(rMalTeil(k, txt, true), true), { pause: 250 }));
      parts.push({ fn: () => zeige(undefined) });
      const ganz = def.d.map(([x]) => rMalTeil(k, x, true)).join(" ");
      G.repeat = () => say(ganz, "talk", 1, { parts, noName: true });
      await G.repeat();
      if (t !== G.token) return;
      await sleep(900);
      if (t === G.token) resolve(true);
    };
    // ---- Malen: 25-mal pro Sekunde nachsehen, wohin das Kind schaut ----
    const loop = () => {
      const now = performance.now();
      if (t !== G.token || fertig) { clearInterval(takt); return; }
      if (!$("#talk").classList.contains("show") && !(typeof Native !== "undefined" && Native.paused)) {
        const pt = dwellOn() ? smoothPos() : { x: Gaze.x, y: Gaze.y };
        const m = pt.x >= 0 && svgEl.getScreenCTM();          // Bildschirm -> Buchstaben-Koordinaten
        if (m) {
          const q = new DOMPoint(pt.x, pt.y).matrixTransform(m.inverse());
          if (male(q.x, q.y)) letzt = now;
          if (tupfer >= 6 && !fertigKnopf.classList.contains("zeig")) fertigKnopf.classList.add("zeig");
          if (!gesagtVoll && gemalt >= punkte.length * .9 && !Speech.kind) { gesagtVoll = true; say(R_MSG.malen.voll); }
        }
        // lange nichts gemalt: Emil hilft einmal
        if (!getippt && !tupfer && now - letzt > 15000 && !Speech.kind) { getippt = true; say(istSticker() ? R_MSG.malen.tippSticker : R_MSG.malen.tipp); }
      } else letzt = now;
    };
    G.repeat = () => say(`${rMalAuftrag(k, true)}${toepfeAn ? " " + (istSticker() ? R_MSG.malen.sticker : R_MSG.malen.farbe) : ""}`, "talk", 1, { noName: true });
    G.repeat();
    const takt = setInterval(loop, 40);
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

const R_TASKS = { r_farbe: taskRFarbe, r_form: taskRForm, r_gleich: taskRGleich, r_angeln: taskRAngeln, r_finden: taskRFinden, laut: taskLaut, jn: taskJN };
const R_RUN = { r_malen: runRMalen };
