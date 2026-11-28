// =====================================================================
//  Lese-Profi – der zweite Modus für komplexere Lese- und Schreibübungen.
//  Wird VOR app.js geladen: hier stehen nur Spiele, Stufen und Menüeinträge;
//  app.js übernimmt sie (PROFI_GAMES, PROFI_LV, PROFI_TASKS) und stellt alles Übrige bereit
//  (Auswahl-Aufgaben, Sprachausgabe, Sterne, Sticker, Mitteil-Tafel, Lupe …).
//  Inhalte (Geschichten, Sätze, Wörter) stehen in profi-daten.js.
//
//  Grundsätze: Hilfen (Bild, Vorlesen) werden von Stufe zu Stufe weniger; die Stufen stellen andere
//  Anforderungen (nicht nur mehr Antworten); nach Fehlern gibt es gezielte Hinweise, die Lösung erst spät.
// =====================================================================

// Menü-Symbole aus Text (gut lesbar, passend zum ABC-Symbol)
const pIcoText = (t, col = "#4d96ff") => `<svg viewBox="0 0 100 100" width="1em" height="1em" style="vertical-align:-0.12em"><text x="50" y="66" font-size="${t.length > 2 ? 30 : 46}" font-weight="700" text-anchor="middle" fill="${col}" font-family="Andika, sans-serif">${t}</text></svg>`;

const PROFI_GAMES = [
  { id: "p_verstehen", ico: "🧐", name: "Lesen und verstehen" },
  { id: "p_luecke", ico: "📝", name: "Lückensatz" },
  { id: "p_satzbau", ico: "🧱", name: "Satz bauen" },
  { id: "p_diktat", ico: "🎧", name: "Diktat" },
  { id: "p_laute", ico: pIcoText("ie", "#ef6f6c"), name: "Schwierige Laute" },
  { id: "p_richtig", ico: "✅", name: "Richtig geschrieben?" },
  { id: "p_gross", ico: pIcoText("Aa", "#3cb371"), name: "Groß oder klein" },
  { id: "p_artikel", ico: pIcoText("der", "#9b72cf"), name: "der, die, das" },
  { id: "p_mehrzahl", ico: "🍎", name: "Einzahl – Mehrzahl" },
  { id: "p_wortart", ico: "🏷️", name: "Wortarten" },
  { id: "album", ico: "🏆", name: "Meine Sticker" },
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
  p_mehrzahl:  [null, { n: 3, pic: true, sagen: true }, { n: 4 }, { n: 4, schwer: true }],
  p_wortart:   [null, { }, { gross: true }, { satz: true }],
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

// ---------------------------------------------------------------------
//  1) Lesen und verstehen: echte kleine Geschichten, Fragen zum Text (auch Warum? und Wie fühlt sich …?)
//     Hilfe: nach zwei Fehlern wird der Satz mit der Antwort markiert, erst danach die Antwort
// ---------------------------------------------------------------------
function taskVerstehen(t, used) {
  const c = G.cfg;
  const g = pickFresh(pMitW(pStufe(PROFI_GESCHICHTEN, c.stufe)).map(x => Object.assign(x, { w: x.s[0] })), used);
  const q = pick(g.q);
  const opts = shuffle(q.a.slice());
  const intro = c.stufe === 1 ? q.f : "Lies die Geschichte und beantworte die Frage.";
  return choiceTask(t, {
    content: `<div class="pcol"><div class="pstory">${g.s.map((x, i) => `<span class="psatz" id="psatz${i}">${esc(sentText(x))}</span>`).join(" ")}</div>` +
      `<div class="pfrage">${esc(sentText(q.f))}</div></div>`,
    bubble: "Lies genau!", letter: null, nosay: true, hintAt: 3,
    options: opts.map(x => ({ html: esc(pCase(x)), cls: "word ptext", correct: x === q.a[0] })),
    speak: () => say(intro),
    onWrong: (o, n) => {
      if (n < 2) return "Lies noch einmal genau.";
      const m = $("#psatz" + q.h); if (m) m.classList.add("mark");
      return "Schau dir den markierten Satz noch einmal an.";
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
    bubble: "Welches Wort passt in die Lücke?", letter: null, nosay: true, hintAt: 3,
    options: opts.map(x => ({ html: esc(pCase(x)), cls: "word" + (x.length > 7 ? " long" : ""), correct: x === wort })),
    speak: () => say("Welches Wort passt in die Lücke?"),
    onWrong: (o, n) => n >= 2 ? PROFI_LUECKE_HILFE[c.stufe] : "Das passt nicht.",
    onRight: async () => { const g = $("#pgap"); if (g) { g.textContent = pCase(wort); g.classList.add("ok"); } await say(`${pick(PRAISE)} ${s.t}`); },
  });
}

// ---------------------------------------------------------------------
//  3) Satz bauen – jede richtige Satzstellung zählt (alt); ab Stufe 2 liest Emil den Satz nicht mehr vor
// ---------------------------------------------------------------------
const P_KLEIN = new Set(("der die das ein eine einen einem dem den ich du er sie es wir ihr im am in ins nach mit heute morgen gestern " +
  "jeden gerne gern auf vor unser unsere meine mein meiner seiner zum zur bei aus von für über unter mir uns gemeinsam").split(" "));
function taskSatzbau(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    const s = pickFresh(pMitW(pStufe(PROFI_SATZBAU, c.stufe)), used);
    const varianten = [s.t].concat(s.alt || []);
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
    const frage = c.vorlesen ? "Lege den Satz!" : "Bilde aus den Wörtern einen richtigen Satz!";
    stage.innerHTML = promptHTML("", frage) + `<div class="pslots${vTok[0].length > 6 ? " eng" : ""}" id="pslots"></div><div class="ptiles" id="ptiles"></div>`;
    const gelegt = [];                                   // Schlüssel (klein) der gelegten Wörter
    let fehler = 0, busy = false;
    const passt = list => vKey.filter(v => list.every((k, i) => v[i] === k));
    const zeichne = () => {
      const n = vTok[0].length;
      $("#pslots").innerHTML = Array.from({ length: n }, (_, i) => {
        if (i < gelegt.length) { let x = gelegt[i].shown; if (i === 0) x = capFirst(x); if (i === n - 1) x += ende; return `<div class="pslot filled">${esc(pCase(x))}</div>`; }
        return `<div class="pslot${i === gelegt.length ? " next" : ""}"></div>`;
      }).join("");
    };
    zeichne();
    const els = steine.map(w => {
      const d = document.createElement("div");
      d.className = "gaze opt pword"; d.dataset.nosay = "1"; d._w = w;
      d.textContent = pCase(w);
      $("#ptiles").appendChild(d);
      return d;
    });
    fitText(stage);
    G.repeat = async () => { await say(c.vorlesen ? "Lege den Satz." : "Bilde aus den Wörtern einen richtigen Satz."); if (c.vorlesen && t === G.token) say(s.t); };
    els.forEach(d => onSelect(d, async () => {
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
        if (fehler >= 3) {                                // erst beim dritten Fehler: ein passendes Wort zeigen
          const v = passt(gelegt.map(x => x.k))[0], next = v && v[gelegt.length];
          const r = els.find(e => !e.classList.contains("used") && e._w.toLowerCase() === next); if (r) r.classList.add("hint");
          say("Schau, dieses Wort passt jetzt.");
        } else say(fehler === 2 ? "Überleg: Wer tut etwas? Was passiert? Wo und wann?" : "Das passt hier noch nicht.");
      }
    }));
    G.repeat();
  });
}

// ---------------------------------------------------------------------
//  4) Diktat – Groß- und Kleinschreibung und Satzzeichen zählen; gezielte Rückmeldung
// ---------------------------------------------------------------------
const pOhneZeichen = x => x.replace(/[.,!?]/g, "").replace(/\s+/g, " ").trim();
function taskDiktat(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    const ziel = pickFresh(PROFI_DIKTAT[c.stufe].map(x => ({ w: x })), used).w;
    const mitLeer = c.stufe > 1;
    let getippt = "", fehler = 0, busy = false, gross = false;
    const stage = $("#stage");
    stage.innerHTML = promptHTML("", c.stufe === 1 ? "Schreib das Wort, das Emil sagt." : "Schreib den Satz, den Emil sagt.") +
      `<div class="pfield" id="pfield"></div><div class="ploes" id="ploes"></div><div class="pkb" id="pkb"></div>`;
    const feld = () => { $("#pfield").innerHTML = `${esc(getippt)}<span class="caret"></span>`; };
    feld();
    const sag = () => say(ziel);
    const tasten = [];
    const beschrifte = () => tasten.forEach(d => { d.innerHTML = esc(gross && d._ch !== "ß" ? d._ch.toUpperCase() : d._ch); });
    const taste = (html, cls, fn) => {
      const d = document.createElement("div"); d.className = "gaze pkey " + cls; d.dataset.nosay = "1"; d.innerHTML = html;
      onSelect(d, () => { if (busy || t !== G.token) return; d.classList.remove("hit"); void d.offsetWidth; d.classList.add("hit"); fn(); });
      return d;
    };
    KB_LAYOUTS[S.talkKb === "qwertz" ? "qwertz" : "abc"].forEach(r => {
      const row = document.createElement("div"); row.className = "pkrow";
      [...r].forEach(ch => {
        const satzz = ",.?".includes(ch);
        if (satzz && !mitLeer) return;                    // Wörter brauchen keine Satzzeichen
        const k = taste("", (KB_VOWELS.includes(ch) ? "vowel" : "") + (satzz ? " punct" : ""), () => {
          const z = satzz || ch === "ß" ? ch : gross ? ch : ch.toLowerCase();
          getippt = (getippt + z).slice(0, 80); feld();
          if (gross) { gross = false; umsch.classList.remove("on"); beschrifte(); }
        });
        k._ch = satzz || ch === "ß" ? ch : ch.toLowerCase();
        if (!satzz) tasten.push(k);
        else k.innerHTML = esc(ch);
        row.appendChild(k);
      });
      $("#pkb").appendChild(row);
    });
    beschrifte();
    const unten = document.createElement("div"); unten.className = "pkrow";
    const umsch = taste("⇧ Groß", "fn", () => { gross = !gross; umsch.classList.toggle("on", gross); beschrifte(); });
    unten.appendChild(umsch);
    if (mitLeer) unten.appendChild(taste(`<span class="spacebar"></span>`, "fn wide", () => { if (getippt && !getippt.endsWith(" ")) { getippt += " "; feld(); } }));
    unten.appendChild(taste("⌫", "fn", () => { getippt = getippt.slice(0, -1); feld(); }));
    unten.appendChild(taste("🔊", "fn", () => sag()));
    unten.appendChild(taste("✔️ Fertig", "fn ok", pruefen));
    $("#pkb").appendChild(unten);
    G.repeat = async () => { await say(c.stufe === 1 ? "Schreib das Wort, das ich sage." : "Schreib den Satz, den ich sage."); if (t === G.token) sag(); };
    async function pruefen() {
      const ist = getippt.replace(/\s+/g, " ").trim();
      if (!ist) { say("Schreib zuerst etwas."); return; }
      if (ist === ziel) {
        busy = true; G.repeat = null; SFX.success();
        $("#pfield").classList.add("ok");
        await say(pick(PRAISE));
        if (t === G.token) resolve(true);
        return;
      }
      fehler++; G.errors++; SFX.wrong();
      $("#pfield").classList.add("wrong"); setTimeout(() => $("#pfield") && $("#pfield").classList.remove("wrong"), 500);
      // gezielter Hinweis: nur Groß/klein falsch? nur das Satzzeichen?
      let hinweis = "Das stimmt noch nicht ganz.";
      if (pOhneZeichen(ist).toLowerCase() === pOhneZeichen(ziel).toLowerCase()) {
        if (pOhneZeichen(ist) !== pOhneZeichen(ziel)) hinweis = "Fast! Achte auf die Groß- und Kleinschreibung.";
        else hinweis = "Fast! Achte auf das Satzzeichen.";
      }
      if (fehler <= 2) {
        await say(hinweis);
        if (fehler === 2) { $("#ploes").textContent = ziel; if (t === G.token) say("Schau, so schreibt man das. Schreib es noch einmal."); getippt = ""; feld(); }
        else if (!/^Fast/.test(hinweis) && t === G.token) { await say("Hör noch einmal."); if (t === G.token) sag(); }
      } else {
        busy = true; G.repeat = null;
        getippt = ziel; feld();
        await say(`So schreibt man das: ${ziel}`);
        if (t === G.token) resolve(true);
      }
    }
    G.repeat();
  });
}

// ---------------------------------------------------------------------
//  5) Schwierige Laute: fehlende Buchstabengruppe einsetzen (Gesch?nk -> sch)
//     Stufe 1 mit Bild, ab Stufe 2 schwierigere Wörter ohne Bild (Emil sagt das Wort)
// ---------------------------------------------------------------------
function pLauteKandidaten(stufe, liste) {
  const gruppen = PROFI_LAUTE.filter(g => g.stufe <= stufe).sort((a, b) => b.g.length - a.g.length);
  const out = [];
  liste.forEach(w => {
    if (/[- ]/.test(w.w)) return;
    const lw = w.w.toLowerCase();
    for (const g of gruppen) {
      const i = lw.indexOf(g.g);
      if (i < 0) continue;
      if (g.g === "ch" && i > 0 && lw[i - 1] === "s") continue;          // "sch" ist eine eigene Gruppe
      if (g.g === "ss" && lw.includes("ß")) continue;
      if (g.g === "ü" && /üh/.test(lw)) continue;                      // Dehnungs-h würde die Wahl mehrdeutig machen
      out.push({ w, g, i }); return;
    }
  });
  return out;
}
function taskLaute(t, used) {
  const c = G.cfg;
  const liste = c.pool === "bild" ? WORDS : PROFI_WOERTER.map(w => ({ w }));
  let kand = pLauteKandidaten(G.level, liste);
  const neu = kand.filter(k => k.g.stufe === G.level);
  if (neu.length >= 4 && Math.random() < 0.6) kand = neu;
  const k = pickFresh(kand.map(x => ({ w: x.w.w, _k: x })), used)._k;
  const w = k.w, g = k.g, gross = k.i === 0;
  const zeig = x => pCase(gross ? capFirst(x) : x);
  const vor = w.w.slice(0, k.i), nach = w.w.slice(k.i + g.g.length);
  const opts = shuffle([g.g, ...shuffle(g.f).slice(0, c.n - 1)]);
  return choiceTask(t, {
    content: `<div class="prow">${c.pool === "bild" ? pPic(w.e) : ""}<div class="bigword">${esc(pCase(vor))}<span class="pgap" id="pgap">&nbsp;?&nbsp;</span>${esc(pCase(nach))}</div></div>`,
    bubble: "Welche Buchstaben fehlen?", letter: null, nosay: true, hintAt: 3,
    options: opts.map(x => ({ html: esc(zeig(x)), cls: "word", correct: x === g.g })),
    speak: () => c.pool === "bild" ? say("Welche Buchstaben fehlen?") : say(`Welche Buchstaben fehlen? ${w.w}.`),
    onWrong: (o, n) => n >= 2 ? `Sprich das Wort langsam: ${w.w}.` : "Das passt nicht.",
    onRight: async () => { const p = $("#pgap"); if (p) { p.textContent = zeig(g.g); p.classList.add("ok"); } await say(`${pick(PRAISE)} ${w.w}.`); },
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
  return choiceTask(t, {
    content: c.pool === "bild" ? pPic(w.e) : "",
    bubble: "Welches Wort ist richtig geschrieben?", letter: null, nosay: true, hintAt: 3,
    options: opts.map(x => ({ html: esc(zeig(x)), cls: "word" + (x.length > 7 ? " long" : ""), correct: x === w.w })),
    speak: () => c.sagen ? say(`Welches Wort ist richtig geschrieben? ${w.w}.`) : say("Welches Wort ist richtig geschrieben?"),
    onWrong: (o, n) => n >= 2 ? "Vergleiche die Wörter Buchstabe für Buchstabe." : "Schau noch einmal genau.",
    onRight: () => say(`${pick(PRAISE)} ${w.w}.`),
  });
}

// ---------------------------------------------------------------------
//  7) Groß oder klein – alle Wörter finden, die man großschreibt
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
    const frage = "Welche Wörter schreibt man groß?";
    const stage = $("#stage");
    stage.innerHTML = promptHTML("", frage) + `<div class="pchips" id="pchips"></div>`;
    let gefunden = 0, fehler = 0, busy = false;
    const els = toks.map((x, i) => {
      const d = document.createElement("div");
      d.className = fest(i) ? "pchip fix ok" : "gaze opt pchip";
      d.dataset.nosay = "1"; d._i = i;
      d.textContent = fest(i) ? x : x.toLowerCase();
      $("#pchips").appendChild(d);
      if (!fest(i)) onSelect(d, async () => {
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
          if (fehler === 1) say("Dieses Wort schreibt man klein.");
          else if (fehler === 2) say(c.stufe === 3 ? "Denk an die Satzanfänge und an die Namenwörter. Vor ein Namenwort passt der, die oder das."
            : "Vor ein Namenwort passt der, die oder das.");
          else { const r = els.find(e => gross.has(e._i) && !e.classList.contains("ok")); if (r) r.classList.add("hint"); say("Schau, dieses Wort schreibt man groß."); }
        }
      });
      return d;
    });
    G.repeat = () => say(frage);
    G.repeat();
  });
}

// ---------------------------------------------------------------------
//  8) der, die, das – Stufe 1 mit Bild, Stufe 2 nur das Wort, Stufe 3 schwierigere Wörter (-ung, -chen …)
// ---------------------------------------------------------------------
function taskArtikel(t, used) {
  const c = G.cfg;
  const pool = c.pool === "bild" ? WORDS.filter(x => !x.pl && !/[- ]/.test(x.w)) : PROFI_ARTIKEL;
  const w = pickFresh(pool, used);
  return choiceTask(t, {
    content: `<div class="prow">${c.pic ? pPic(w.e) : ""}<div class="bigword"><span class="pgap" id="pgap">&nbsp;?&nbsp;</span> ${esc(pCase(w.w))}</div></div>`,
    bubble: "Welcher Artikel passt?", letter: null, hintAt: 3,
    options: ["der", "die", "das"].map(a => ({ html: esc(pCase(a)), say: a, cls: "word", correct: a === w.g })),
    speak: () => say("Welcher Artikel passt?"),
    onWrong: (o, n) => n >= 2 ? (/(ung|heit|keit|schaft|ei)$/.test(w.w) ? "Achte auf die Endung des Wortes." : /(chen|lein)$/.test(w.w) ? "Achte auf die Endung des Wortes."
      : "Sprich laut: der, die oder das? Was klingt richtig?") : "Das passt nicht.",
    onRight: async () => { const g = $("#pgap"); if (g) { g.textContent = pCase(w.g); g.classList.add("ok"); } await say(`${pick(PRAISE)} ${w.g} ${w.w}.`); },
  });
}

// ---------------------------------------------------------------------
//  9) Einzahl – Mehrzahl – Stufe 1 mit Bild und Ansage, Stufe 2 ohne, Stufe 3 schwierige Formen
// ---------------------------------------------------------------------
function pUmlaut(x) {
  if (/au/.test(x)) return x.replace(/au(?=[^au]*$)/, "äu");
  return x.replace(/([aou])(?=[^aou]*$)/, m => ({ a: "ä", o: "ö", u: "ü" }[m]));
}
function taskMehrzahl(t, used) {
  const c = G.cfg;
  const w = c.schwer ? pickFresh(PROFI_MEHRZAHL_SCHWER, used) : pickFresh(WORDS.filter(x => PROFI_MEHRZAHL[x.w]), used);
  const mz = c.schwer ? w.m : PROFI_MEHRZAHL[w.w], b = w.w;
  const kand = /e$/.test(b) ? [b + "s", b + "r", b, pUmlaut(b) + "n", b + "ns"]
    : /(el|er|en)$/.test(b) ? [b + "n", b + "s", b + "e", pUmlaut(b), b + "en"]
    : [b + "e", b + "en", b + "n", b + "s", b + "er", pUmlaut(b) + "e", pUmlaut(b) + "er", b];
  const falsch = shuffle([...new Set(kand)].filter(x => x !== mz)).slice(0, c.n - 1);
  const opts = shuffle([mz, ...falsch]);
  const bilder = c.pic ? `<div class="pmz"><span>${w.e}</span><span class="pfeil">➜</span><span class="viele">${w.e}${w.e}${w.e}</span></div>` : "";
  return choiceTask(t, {
    content: `<div class="pcol">${bilder}<div class="sentence">${esc(pCase(`${w.g} ${w.w}`))} – ${esc(pCase("die"))} <span class="pgap" id="pgap">&nbsp;?&nbsp;</span></div></div>`,
    bubble: "Wie heißt die Mehrzahl?", letter: null, nosay: true, hintAt: 3,
    options: opts.map(x => ({ html: esc(pCase(x)), cls: "word" + (x.length > 7 ? " long" : ""), correct: x === mz })),
    speak: () => c.sagen ? say(`${P_EIN[w.g]} ${w.w}, viele …?`) : say("Wie heißt die Mehrzahl?"),
    onWrong: (o, n) => n >= 2 ? "Sprich die Mehrzahl laut. Was klingt richtig?" : "Das ist nicht die Mehrzahl.",
    onRight: async () => { const g = $("#pgap"); if (g) { g.textContent = pCase(mz); g.classList.add("ok"); } await say(`${pick(PRAISE)} Viele ${mz}.`); },
  });
}

// ---------------------------------------------------------------------
//  10) Wortarten – Stufe 1: einzelnes Wort, Stufe 2: in GROSSBUCHSTABEN (die Großschreibung verrät nichts),
//      Stufe 3: ein Wort im Satz bestimmen (auch das Laufen, das Grün)
// ---------------------------------------------------------------------
function taskWortart(t, used) {
  const c = G.cfg;
  let wort, artId, inhalt, frage;
  if (c.satz) {
    const s = pickFresh(pMitW(PROFI_WORTART_SAETZE), used);
    wort = s.w; artId = s.a;
    let gesetzt = false;
    inhalt = `<div class="sentence">${s.t.split(" ").map(tok => { const k = tok.replace(/[.,!?]/g, "");
      if (!gesetzt && k === s.w) { gesetzt = true; return `<span class="pmark">${esc(k)}</span>${esc(tok.slice(k.length))}`; } return esc(tok); }).join(" ")}</div>`;
    frage = "Welche Wortart hat das markierte Wort?";
  } else {
    artId = pick(["nomen", "verb", "adj"]);
    wort = artId === "nomen" ? pickFresh(WORDS.filter(x => !/[- ]/.test(x.w)), used).w
      : pickFresh((artId === "verb" ? PROFI_VERBEN : PROFI_ADJEKTIVE).map(x => ({ w: x })), used).w;
    inhalt = `<div class="bigword">${esc(c.gross ? pUpper(wort) : pCase(wort))}</div>`;
    frage = "Ist das ein Namenwort, ein Tunwort oder ein Wiewort?";
  }
  const art_ = PROFI_WORTARTEN.find(a => a.id === artId);
  return choiceTask(t, {
    content: inhalt,
    bubble: esc(frage), letter: null, hintAt: 3,
    options: PROFI_WORTARTEN.map(a => ({ html: `<div class="pico">${a.ico}</div><div>${a.name}</div><div class="pinfo">${a.info}</div>`, say: a.name, cls: "pwa", correct: a === art_ })),
    speak: () => say(frage),
    onWrong: (o, n) => n >= 2 ? "Tipp: Vor ein Namenwort passt der, die oder das. Ein Tunwort sagt, was man tut. Ein Wiewort sagt, wie etwas ist."
      : "Das stimmt nicht. Überleg noch einmal.",
    onRight: () => say(`${pick(PRAISE)} Das ist ein ${art_.name}.`),
  });
}

const PROFI_TASKS = {
  p_verstehen: taskVerstehen, p_luecke: taskLuecke, p_satzbau: taskSatzbau, p_diktat: taskDiktat, p_laute: taskLaute,
  p_richtig: taskRichtig, p_gross: taskGross, p_artikel: taskArtikel, p_mehrzahl: taskMehrzahl, p_wortart: taskWortart,
};
