// =====================================================================
//  Lese-Profi – der zweite Modus für komplexere Lese- und Schreibübungen.
//  Wird VOR app.js geladen: hier stehen nur Spiele, Stufen und Menüeinträge;
//  app.js übernimmt sie (PROFI_GAMES, PROFI_LV, PROFI_TASKS) und stellt alles Übrige bereit
//  (Auswahl-Aufgaben, Sprachausgabe, Sterne, Sticker, Mitteil-Tafel, Lupe …).
//  Inhalte (Sätze, Mehrzahl, Wortarten, Laute) stehen in profi-daten.js.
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
  p_verstehen: [null, { n: 2, saetze: 1, vorlesen: true }, { n: 3, saetze: 2 }, { n: 4, saetze: 3 }],
  p_luecke:    [null, { n: 2, pic: true }, { n: 3, pic: true }, { n: 4, pic: false }],
  p_satzbau:   [null, { min: 3, max: 3, extra: 0 }, { min: 4, max: 5, extra: 0 }, { min: 5, max: 7, extra: 1 }],
  p_diktat:    [null, { art: "kurz", pic: true }, { art: "lang", pic: false }, { art: "satz", pic: false }],
  p_laute:     [null, { n: 2 }, { n: 3 }, { n: 4 }],
  p_richtig:   [null, { n: 2 }, { n: 3 }, { n: 4, gross: true }],
  p_gross:     [null, { nomen: 1, erstes: false }, { nomen: 2, erstes: false }, { nomen: 1, erstes: true }],
  p_artikel:   [null, { pic: true, vorlesen: true }, { pic: true, vorlesen: false }, { pic: false, vorlesen: false }],
  p_mehrzahl:  [null, { n: 2, pic: true }, { n: 3, pic: true }, { n: 4, pic: false }],
  p_wortart:   [null, { arten: 2, vorlesen: true }, { arten: 3, vorlesen: false }, { arten: 3, vorlesen: false, gross: true }],
};

// ---------------------------------------------------------------------
//  Hilfen
// ---------------------------------------------------------------------
// Schreibweise nach Einstellung (GROSS / Groß und klein / klein) – ß bleibt ß
const pCase = x => S.letterCase === "upper" ? [...x].map(c => c === "ß" ? c : c.toUpperCase()).join("") : S.letterCase === "lower" ? x.toLowerCase() : x;
const P_SAETZE = () => PROFI_SAETZE.map(s => Object.assign({ w: s.t }, s));
const pWoerter = s => s.t.replace(/[.!?]$/, "").split(" ");
const pKern = x => x.replace(/[.,!?]/g, "");
const P_EIN = { der: "Ein", die: "Eine", das: "Ein" };
// Bild + Inhalt nebeneinander
const pPic = e => `<div class="bigpic" style="font-size:${u(17)}">${e}</div>`;

// ---------------------------------------------------------------------
//  1) Lesen und verstehen: kleine Geschichte lesen, dann eine Frage beantworten
// ---------------------------------------------------------------------
function taskVerstehen(t, used) {
  const c = G.cfg;
  const tiere = shuffle(SENT_ANIMALS).slice(0, c.saetze), dinge = shuffle(SENT_THINGS).slice(0, c.saetze);
  const paare = tiere.map((a, i) => ({ a, d: dinge[i], s: `${capFirst(a.g)} ${a.w} hat ${INDEF[dinge[i].g]} ${dinge[i].w}.` }));
  const ziel = pick(paare);
  const wer = c.saetze > 1 && Math.random() < 0.5;          // "Wer hat …?" (Tier) oder "Was hat …?" (Ding)
  const frage = wer ? `Wer hat ${ACC[ziel.d.g]} ${ziel.d.w}?` : `Was hat ${ziel.a.g} ${ziel.a.w}?`;
  const richtig = wer ? ziel.a : ziel.d;
  const liste = wer ? SENT_ANIMALS : SENT_THINGS;
  const imText = paare.map(p => wer ? p.a : p.d).filter(x => x !== richtig);
  const rest = shuffle(liste.filter(x => x !== richtig && !imText.includes(x)));
  const opts = shuffle([richtig, ...imText.concat(rest).slice(0, c.n - 1)]);
  const text = paare.map(p => p.s);
  return choiceTask(t, {
    content: `<div class="pstory">${text.map(s => `<div>${esc(sentText(s))}</div>`).join("")}</div>`,
    bubble: esc(frage), letter: null, nosay: true,
    options: opts.map(o => ({ html: o.e, cls: "pic", correct: o === richtig })),
    speak: () => c.vorlesen ? say(`${text.join(" ")} ${frage}`) : say(`Lies die Geschichte. ${frage}`),
    onWrong: (o, n) => n >= 2 ? `Hör zu: ${ziel.s}` : "Lies noch einmal genau.",
    onRight: () => say(`${pick(PRAISE)} ${ziel.s}`),
  });
}

// ---------------------------------------------------------------------
//  2) Lückensatz: das passende Wort in die Lücke
// ---------------------------------------------------------------------
function taskLuecke(t, used) {
  const c = G.cfg;
  const s = pickFresh(P_SAETZE(), used);
  const wort = s.l[0];
  let gesetzt = false;
  const satzHTML = s.t.split(" ").map(tok => {
    if (!gesetzt && pKern(tok) === wort) { gesetzt = true; return `<span class="pgap" id="pgap">&nbsp;?&nbsp;</span>${esc(tok.slice(wort.length))}`; }
    return esc(pCase(tok));
  }).join(" ");
  const opts = shuffle(s.l.slice(0, c.n));
  return choiceTask(t, {
    content: `<div class="prow">${c.pic ? pPic(s.e) : ""}<div class="sentence">${satzHTML}</div></div>`,
    bubble: "Welches Wort passt in die Lücke?", letter: null, nosay: true,
    options: opts.map(x => ({ html: esc(pCase(x)), cls: "word" + (x.length > 7 ? " long" : ""), correct: x === wort })),
    speak: () => say("Welches Wort passt in die Lücke?"),
    onWrong: () => "Das passt nicht. Lies den Satz noch einmal genau.",
    onRight: async () => { const g = $("#pgap"); if (g) { g.textContent = pCase(wort); g.classList.add("ok"); } await say(`${pick(PRAISE)} ${s.t}`); },
  });
}

// ---------------------------------------------------------------------
//  3) Satz bauen: Wörter in die richtige Reihenfolge bringen
// ---------------------------------------------------------------------
function taskSatzbau(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    let pool = P_SAETZE().filter(s => { const n = pWoerter(s).length; return n >= c.min && n <= c.max; });
    if (pool.length < 3) pool = P_SAETZE();
    const s = pickFresh(pool, used);
    const woerter = pWoerter(s);
    const ende = s.t.slice(-1);
    const extra = c.extra ? shuffle(s.l.slice(1)).slice(0, c.extra) : [];
    const steine = safeOrder(woerter.concat(extra), x => x);
    const stage = $("#stage");
    stage.innerHTML = promptHTML(pPic(s.e), "Lege den Satz!") +
      `<div class="pslots" id="pslots"></div><div class="ptiles" id="ptiles"></div>`;
    let pos = 0, fehler = 0, busy = false;
    const zeichne = () => {
      $("#pslots").innerHTML = woerter.map((w, i) => `<div class="pslot${i < pos ? " filled" : i === pos ? " next" : ""}">${i < pos ? esc(pCase(w) + (i === woerter.length - 1 ? ende : "")) : ""}</div>`).join("");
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
    G.repeat = async () => { await say("Lege den Satz."); if (t === G.token) say(s.t); };
    els.forEach(d => onSelect(d, async () => {
      if (busy || t !== G.token || d.classList.contains("used")) return;
      if (d._w === woerter[pos]) {
        d.classList.add("used"); els.forEach(e => e.classList.remove("hint"));
        pos++; fehler = 0; zeichne();
        if (pos >= woerter.length) {
          busy = true; G.repeat = null; SFX.success();
          els.forEach(e => { if (!e.classList.contains("used")) e.classList.add("done"); });
          await say(`${pick(PRAISE)} ${s.t}`);
          if (t === G.token) resolve(true);
        }
      } else {
        fehler++; G.errors++; SFX.wrong();
        d.classList.add("wrong"); setTimeout(() => d.classList.remove("wrong"), 500);
        if (fehler >= 2) { const r = els.find(e => !e.classList.contains("used") && e._w === woerter[pos]); if (r) r.classList.add("hint"); }
        say(fehler >= 2 ? "Schau, dieses Wort kommt jetzt." : "Welches Wort kommt jetzt?");
      }
    }));
    G.repeat();
  });
}

// ---------------------------------------------------------------------
//  4) Diktat: Emil sagt ein Wort (oder einen kurzen Satz), das Kind schreibt es mit der Tastatur
// ---------------------------------------------------------------------
const pNorm = x => x.toLowerCase().replace(/[.,!?]/g, "").replace(/\s+/g, " ").trim();
function taskDiktat(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    let ziel, bild = null;
    if (c.art === "satz") { ziel = pickFresh(P_SAETZE().filter(s => pWoerter(s).length <= 4), used).t; }
    else {
      const pool = WORDS.filter(w => !/[- ]/.test(w.w) && (c.art === "kurz" ? w.w.length <= 4 : w.w.length >= 5 && w.w.length <= 8));
      const w = pickFresh(pool, used); ziel = w.w; bild = w.e;
    }
    let getippt = "", fehler = 0, busy = false;
    const stage = $("#stage");
    stage.innerHTML = promptHTML(c.pic && bild ? pPic(bild) : "", "Schreib, was Emil sagt.") +
      `<div class="pfield" id="pfield"></div><div class="ploes" id="ploes"></div><div class="pkb" id="pkb"></div>`;
    const feld = () => { $("#pfield").innerHTML = `${esc(pCase(getippt))}<span class="caret"></span>`; };
    feld();
    const sag = () => say(ziel);
    const reihen = KB_LAYOUTS[S.talkKb === "qwertz" ? "qwertz" : "abc"].map(r => [...r].filter(ch => !",.?".includes(ch)));
    const taste = (html, cls, fn) => {
      const d = document.createElement("div"); d.className = "gaze pkey " + cls; d.dataset.nosay = "1"; d.innerHTML = html;
      onSelect(d, () => { if (busy || t !== G.token) return; d.classList.remove("hit"); void d.offsetWidth; d.classList.add("hit"); fn(); });
      return d;
    };
    reihen.forEach(r => {
      const row = document.createElement("div"); row.className = "pkrow";
      r.forEach(ch => row.appendChild(taste(esc(ch === "ß" ? ch : pCase(ch.toLowerCase())), KB_VOWELS.includes(ch) ? "vowel" : "", () => { getippt = (getippt + ch.toLowerCase()).slice(0, 60); feld(); })));
      $("#pkb").appendChild(row);
    });
    const unten = document.createElement("div"); unten.className = "pkrow";
    if (c.art === "satz") unten.appendChild(taste(`<span class="spacebar"></span>`, "fn wide", () => { if (getippt && !getippt.endsWith(" ")) { getippt += " "; feld(); } }));
    unten.appendChild(taste("⌫", "fn", () => { getippt = getippt.slice(0, -1); feld(); }));
    unten.appendChild(taste("🔊", "fn", () => sag()));
    unten.appendChild(taste("✔️ Fertig", "fn ok", pruefen));
    $("#pkb").appendChild(unten);
    G.repeat = async () => { await say("Schreib, was ich sage."); if (t === G.token) sag(); };
    async function pruefen() {
      if (!getippt.trim()) { say("Schreib zuerst etwas."); return; }
      if (pNorm(getippt) === pNorm(ziel)) {
        busy = true; G.repeat = null; SFX.success();
        getippt = ziel; feld(); $("#pfield").classList.add("ok");
        await say(`${pick(PRAISE)} ${ziel}`);
        if (t === G.token) resolve(true);
        return;
      }
      fehler++; G.errors++; SFX.wrong();
      $("#pfield").classList.add("wrong"); setTimeout(() => $("#pfield") && $("#pfield").classList.remove("wrong"), 500);
      if (fehler === 1) { await say("Das stimmt noch nicht ganz. Hör noch einmal."); if (t === G.token) sag(); }
      else if (fehler === 2) { $("#ploes").textContent = pCase(ziel); say("Schau, so schreibt man das. Schreib es noch einmal."); getippt = ""; feld(); }
      else {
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
//  5) Schwierige Laute: fehlende Buchstabengruppe einsetzen (Br?f -> ie)
// ---------------------------------------------------------------------
function pLauteKandidaten(stufe) {
  const gruppen = PROFI_LAUTE.filter(g => g.stufe <= stufe);
  const out = [];
  WORDS.forEach(w => {
    if (/[- ]/.test(w.w)) return;
    const lw = w.w.toLowerCase();
    for (const g of gruppen.slice().sort((a, b) => b.g.length - a.g.length)) {
      let i = lw.indexOf(g.g);
      if (i < 0) continue;
      if (g.g === "ch" && i > 0 && lw[i - 1] === "s") continue;          // "sch" ist eine eigene Gruppe
      if (g.g === "au" && i > 0 && lw[i - 1] === "ä") continue;
      if (g.g === "ss" && lw.includes("ß")) continue;
      out.push({ w, g, i }); return;
    }
  });
  return out;
}
function taskLaute(t, used) {
  const c = G.cfg;
  let kand = pLauteKandidaten(G.level);
  const neu = kand.filter(k => k.g.stufe === G.level);                // bevorzugt die Laute der eigenen Stufe
  if (neu.length >= 4 && Math.random() < 0.6) kand = neu;
  const k = pickFresh(kand.map(x => Object.assign({ w: x.w.w, _k: x })), used)._k;
  const w = k.w, g = k.g, gross = k.i === 0;
  const zeig = x => pCase(gross ? capFirst(x) : x);
  const wort = w.w;
  const vor = wort.slice(0, k.i), nach = wort.slice(k.i + g.g.length);
  const opts = shuffle([g.g, ...shuffle(g.f).slice(0, c.n - 1)]);
  return choiceTask(t, {
    content: `<div class="prow">${pPic(w.e)}<div class="bigword">${esc(pCase(vor))}<span class="pgap" id="pgap">&nbsp;?&nbsp;</span>${esc(pCase(nach))}</div></div>`,
    bubble: "Welche Buchstaben fehlen?", letter: null, nosay: true,
    options: opts.map(x => ({ html: esc(zeig(x)), cls: "word", correct: x === g.g })),
    speak: () => say(`Welche Buchstaben fehlen? ${art(w)}.`),
    onWrong: () => `Hör genau: ${wort}.`,
    onRight: async () => { const p = $("#pgap"); if (p) { p.textContent = zeig(g.g); p.classList.add("ok"); } await say(`${pick(PRAISE)} ${wort}.`); },
  });
}

// ---------------------------------------------------------------------
//  6) Richtig geschrieben? – die richtige Schreibweise finden
// ---------------------------------------------------------------------
const P_FEHLER = [
  w => w.replace("ie", "i"), w => w.replace("ie", "ih"), w => w.replace("ei", "ai"), w => w.replace("eu", "oi"),
  w => w.replace("äu", "eu"), w => w.replace("ck", "k"), w => w.replace("ck", "kk"), w => w.replace("tz", "z"),
  w => w.replace("ß", "s"), w => w.replace("ss", "s"), w => w.replace(/([bdfglmnprt])\1/, "$1"), w => w.replace("sch", "sh"),
  w => w.replace("pf", "f"), w => w.replace("ä", "e"), w => w.replace(/^V/, "F"), w => w.replace(/d$/, "t"), w => w.replace(/t$/, "d"),
  w => w.replace(/g$/, "k"), w => w.replace(/b$/, "p"), w => w.replace(/h(?=[lmnr])/, ""), w => w.replace("ch", "sch"),
  w => w.replace(/^(.[^aeiouäöü]*[aeiouäöü])([bdfgklmnprt])(?=[aeiouäöü])/i, "$1$2$2"),   // Mitlaut verdoppelt (Hase -> Hasse)
  w => w.replace(/^(.[^aeiouäöü]*[aeiou])(?=[^aeiouäöüh])/i, "$1h"),                       // Dehnungs-h dazu (Brot -> Broht)
];
function taskRichtig(t, used) {
  const c = G.cfg;
  const pool = WORDS.filter(w => !/[- ]/.test(w.w) && w.w.length >= 3);
  let w, falsch = [];
  for (let n = 0; n < 40; n++) {
    w = pickFresh(pool, used);
    const v = new Set(P_FEHLER.map(f => f(w.w)).filter(x => x && x !== w.w));
    if (c.gross && S.letterCase === "mixed") v.add(w.w.toLowerCase());          // Stufe 3: auch die Großschreibung
    falsch = shuffle([...v]).slice(0, c.n - 1);
    if (falsch.length >= c.n - 1) break;
  }
  const opts = shuffle([w.w, ...falsch]);
  const zeig = x => S.letterCase === "upper" ? pCase(x) : S.letterCase === "lower" ? x.toLowerCase() : x;
  return choiceTask(t, {
    content: pPic(w.e),
    bubble: "Welches Wort ist richtig geschrieben?", letter: null, nosay: true,
    options: opts.map(x => ({ html: esc(zeig(x)), cls: "word" + (x.length > 7 ? " long" : ""), correct: x === w.w })),
    speak: () => say(`Welches Wort ist richtig geschrieben? ${w.w}.`),
    onWrong: () => "Schau noch einmal genau.",
    onRight: () => say(`${pick(PRAISE)} ${w.w}.`),
  });
}

// ---------------------------------------------------------------------
//  7) Groß oder klein: die Wörter finden, die man großschreibt
// ---------------------------------------------------------------------
function taskGross(t, used) {
  return new Promise(resolve => {
    const c = G.cfg;
    const nomen = s => pWoerter(s).map((x, i) => i > 0 && /^[A-ZÄÖÜ]/.test(x) ? i : -1).filter(i => i >= 0);
    let pool = P_SAETZE().filter(s => c.nomen === 1 ? nomen(s).length === 1 : nomen(s).length >= c.nomen);
    if (pool.length < 3) pool = P_SAETZE();
    const s = pickFresh(pool, used);
    const woerter = pWoerter(s), ende = s.t.slice(-1);
    const gross = new Set(nomen(s)); if (c.erstes) gross.add(0);
    const mehrere = gross.size > 1;
    const stage = $("#stage");
    const frage = mehrere ? "Welche Wörter schreibt man groß?" : "Welches Wort schreibt man groß?";
    stage.innerHTML = promptHTML("", frage) + `<div class="pchips" id="pchips"></div>`;
    let gefunden = 0, fehler = 0, busy = false;
    const els = woerter.map((x, i) => {
      const d = document.createElement("div");
      const fest = i === 0 && !c.erstes;                                   // Satzanfang steht schon richtig da
      d.className = (fest ? "pchip fix" : "gaze opt pchip") + (fest ? " ok" : "");
      d.dataset.nosay = "1";
      d.textContent = (fest ? x : x.toLowerCase()) + (i === woerter.length - 1 ? ende : "");
      d._i = i; d._w = x;
      $("#pchips").appendChild(d);
      if (!fest) onSelect(d, async () => {
        if (busy || t !== G.token || d.classList.contains("ok")) return;
        if (gross.has(i)) {
          d.classList.add("ok"); d.textContent = x + (i === woerter.length - 1 ? ende : ""); gefunden++;
          if (gefunden >= gross.size) {
            busy = true; G.repeat = null; SFX.success();
            await say(`${pick(PRAISE)} ${s.t}`);
            if (t === G.token) resolve(true);
          } else say(pick(["Richtig!", "Super!", "Prima!"]));
        } else {
          fehler++; G.errors++; SFX.wrong();
          d.classList.add("wrong"); setTimeout(() => d.classList.remove("wrong"), 500);
          say("Dieses Wort schreibt man klein.");
          if (fehler >= 2) els.forEach(e => { if (gross.has(e._i) && !e.classList.contains("ok")) e.classList.add("hint"); });
        }
      });
      return d;
    });
    G.repeat = () => say(frage);
    G.repeat();
  });
}

// ---------------------------------------------------------------------
//  8) der, die, das
// ---------------------------------------------------------------------
function taskArtikel(t, used) {
  const c = G.cfg;
  const w = pickFresh(WORDS.filter(x => !x.pl && !/[- ]/.test(x.w)), used);
  return choiceTask(t, {
    content: `<div class="prow">${c.pic ? pPic(w.e) : ""}<div class="bigword"><span class="pgap" id="pgap">&nbsp;?&nbsp;</span> ${esc(pCase(w.w))}</div></div>`,
    bubble: "Welcher Artikel passt?", letter: null,
    options: ["der", "die", "das"].map(a => ({ html: esc(pCase(a)), say: a, cls: "word", correct: a === w.g })),
    speak: () => c.vorlesen ? say(`Welcher Artikel passt? ${w.w}.`) : say("Welcher Artikel passt?"),
    onWrong: () => pick(ENCOURAGE),
    onRight: async () => { const g = $("#pgap"); if (g) { g.textContent = pCase(w.g); g.classList.add("ok"); } await say(`${pick(PRAISE)} ${art(w)}.`); },
  });
}

// ---------------------------------------------------------------------
//  9) Einzahl – Mehrzahl
// ---------------------------------------------------------------------
function pUmlaut(x) {
  if (/au/.test(x)) return x.replace(/au(?=[^au]*$)/, "äu");
  return x.replace(/([aou])(?=[^aou]*$)/, m => ({ a: "ä", o: "ö", u: "ü" }[m]));
}
function taskMehrzahl(t, used) {
  const c = G.cfg;
  const w = pickFresh(WORDS.filter(x => PROFI_MEHRZAHL[x.w]), used);
  const mz = PROFI_MEHRZAHL[w.w], b = w.w;
  // glaubwürdige falsche Formen – je nach Wortende
  const kand = /e$/.test(b) ? [b + "s", b + "r", b, pUmlaut(b) + "n", b + "ns"]
    : /(el|er|en)$/.test(b) ? [b + "n", b + "s", b + "e", pUmlaut(b), b + "en"]
    : [b + "e", b + "en", b + "n", b + "s", b + "er", pUmlaut(b) + "e", pUmlaut(b) + "er", b];
  const falsch = shuffle([...new Set(kand)].filter(x => x !== mz)).slice(0, c.n - 1);
  const opts = shuffle([mz, ...falsch]);
  const bilder = c.pic ? `<div class="pmz"><span>${w.e}</span><span class="pfeil">➜</span><span class="viele">${w.e}${w.e}${w.e}</span></div>` : "";
  return choiceTask(t, {
    content: `<div class="pcol">${bilder}<div class="sentence">${esc(pCase(`${w.g} ${w.w}`))} – ${esc(pCase("die"))} <span class="pgap" id="pgap">&nbsp;?&nbsp;</span></div></div>`,
    bubble: "Wie heißt die Mehrzahl?", letter: null, nosay: true,
    options: opts.map(x => ({ html: esc(pCase(x)), cls: "word" + (x.length > 7 ? " long" : ""), correct: x === mz })),
    speak: () => say(`${P_EIN[w.g]} ${w.w}, viele …?`),
    onWrong: () => "Das ist nicht die Mehrzahl. Probier es noch einmal.",
    onRight: async () => { const g = $("#pgap"); if (g) { g.textContent = pCase(mz); g.classList.add("ok"); } await say(`${pick(PRAISE)} Viele ${mz}.`); },
  });
}

// ---------------------------------------------------------------------
//  10) Wortarten: Namenwort, Tunwort oder Wiewort?
// ---------------------------------------------------------------------
function taskWortart(t, used) {
  const c = G.cfg;
  const arten = PROFI_WORTARTEN.slice(0, c.arten);
  const art_ = pick(arten);
  let wort;
  if (art_.id === "nomen") wort = pickFresh(WORDS.filter(x => !/[- ]/.test(x.w)), used).w;
  else wort = pickFresh((art_.id === "verb" ? PROFI_VERBEN : PROFI_ADJEKTIVE).map(x => ({ w: x })), used).w;
  const zeig = c.gross ? [...wort].map(ch => ch === "ß" ? ch : ch.toUpperCase()).join("") : pCase(wort);
  const frage = c.arten === 2 ? "Ist das ein Namenwort oder ein Tunwort?" : "Ist das ein Namenwort, ein Tunwort oder ein Wiewort?";
  return choiceTask(t, {
    content: `<div class="bigword">${esc(zeig)}</div>`,
    bubble: esc(frage), letter: null,
    options: arten.map(a => ({ html: `<div class="pico">${a.ico}</div><div>${a.name}</div><div class="pinfo">${a.info}</div>`, say: a.name, cls: "pwa", correct: a === art_ })),
    speak: () => c.vorlesen ? say(`${capFirst(wort)}. ${frage}`) : say(frage),
    onWrong: () => "Das stimmt nicht. Überleg noch einmal.",
    onRight: () => say(`${pick(PRAISE)} ${capFirst(wort)}. Das ist ein ${art_.name}.`),
  });
}

const PROFI_TASKS = {
  p_verstehen: taskVerstehen, p_luecke: taskLuecke, p_satzbau: taskSatzbau, p_diktat: taskDiktat, p_laute: taskLaute,
  p_richtig: taskRichtig, p_gross: taskGross, p_artikel: taskArtikel, p_mehrzahl: taskMehrzahl, p_wortart: taskWortart,
};
