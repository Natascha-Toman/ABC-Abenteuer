// =====================================================================================
//  Buchstaben-Geschichten: Texte und Bilder zu jedem Buchstaben
//  Gemeinsam für die Entdeckungsreise („Buchstaben ausmalen“) und das ABC-Abenteuer
//  („Buchstaben entdecken“: Knöpfe „So ist er gebaut“ und „Ausmalen“).
// =====================================================================================
//
//  SO ÄNDERN SIE TEXTE UND BILDER (nur im ersten Teil, BUCHSTABEN_GESCHICHTEN):
//
//    A: { bild: "⛺", text: [
//      ["Das große # sieht aus wie ein spitzes Zelt.", "1"],
//      ["In der Mitte hat es eine kleine Stange, die das Zelt zusammenhält.", "2"],
//    ] },
//
//  text  – Emil spricht die Zeilen nacheinander. Jede Zeile hat zwei Teile in Anführungszeichen:
//          1. den Satz (oder Satzteil). # steht für den Buchstaben selbst („Das große # …“ → „Das große A …“).
//             Beim scharfen S bitte „scharfe S“ ausschreiben (ohne #).
//          2. was dabei orange leuchtet:
//             "alles"  = der ganze Buchstabe        "nichts" = nichts leuchtet
//             "1", "2" … = Strich 1, Strich 2 …   (die Nummern, die Emil beim Aufbau zeigt)
//             "2 3"    = Strich 2 und 3 zusammen
//             Namen wie "oben" oder "biss"      = ein Teilstück bzw. eine gestrichelte Hilfslinie
//          Welche Nummern und Namen es gibt, steht rechts neben jedem Buchstaben („leuchten kann: …“).
//          Zeilen dürfen hinzugefügt oder gelöscht werden; jede Zeile endet mit einem Komma.
//
//  bild  – entweder ein Emoji, z. B. "⛺" oder "🐻",
//          oder der Name einer eigenen Zeichnung aus BUCHSTABEN_BILDER (weiter unten), z. B. "keks",
//          oder eine eigene Bilddatei: die Datei in den Ordner  web\buchstaben-bilder\  legen
//          und den Dateinamen eintragen, z. B. "zelt.png" (auch .jpg, .svg, .webp).
//  dreh  – (freiwillig) dreht das Emoji, z. B. dreh: 180 = auf den Kopf, dreh: -90 = eine Vierteldrehung nach links.
//
//  Danach: neue Sprachaufnahmen mit  python stimmen-erzeugen.py --los  und das Programm mit
//  erstellen.ps1 -OhneZip  neu bauen. Die Striche (ganz unten) bitte nicht ändern.
// =====================================================================================

const BUCHSTABEN_GESCHICHTEN = {
  // ---------------- große Buchstaben ----------------
  A: { bild: "⛺", text: [   // leuchten kann: Striche 1–2
    ["Das große # sieht aus wie ein spitzes Zelt.", "1"],
    ["In der Mitte hat es eine kleine Stange, die das Zelt zusammenhält.", "2"],
  ] },
  B: { bild: "bwesen", text: [   // leuchten kann: Striche 1–3
    ["Das große # hat einen langen, geraden Rücken", "1"],
    ["und zwei dicke Bäuche.", "2 3"],
    ["Ein Bauch sitzt auf dem anderen.", "2 3"],
  ] },
  C: { bild: "keks", text: [   // leuchten kann: Strich 1, gestrichelt: biss
    ["Das große # sieht aus wie ein runder Keks,", "alles"],
    ["aus dem jemand auf der rechten Seite ein riesiges Stück herausgebissen hat.", "biss"],
  ] },
  D: { bild: "melone", text: [   // leuchten kann: Striche 1–2
    ["Das große # sieht aus wie eine halbe Wassermelone.", "alles"],
    ["Ihre gerade Seite ist links", "1"],
    ["und ihr dicker Bauch zeigt nach rechts.", "2"],
  ] },
  E: { bild: "kamm", text: [   // leuchten kann: Striche 1–4
    ["Das große # sieht aus wie ein Kamm mit drei langen Zinken.", "alles"],
    ["Alle Zinken zeigen nach rechts.", "2 3 4"],
  ] },
  F: { bild: "wegweiser", text: [   // leuchten kann: Striche 1–3
    ["Das große # sieht aus wie ein Wegweiser mit zwei Schildern.", "alles"],
    ["Beide zeigen nach rechts,", "2 3"],
    ["das obere ist etwas länger.", "2"],
  ] },
  G: { bild: "🐌", text: [   // leuchten kann: Striche 1–2, gestrichelt: offen
    ["Das große # sieht aus wie ein Schneckenhaus,", "alles"],
    ["das sich nach innen einrollt,", "2"],
    ["aber noch ein kleines Stück offen ist.", "offen"],
  ] },
  H: { bild: "leiter", text: [   // leuchten kann: Striche 1–3
    ["Das große # sieht aus wie eine Leiter,", "1 2"],
    ["bei der nur noch die mittlere Sprosse übrig ist.", "3"],
  ] },
  I: { bild: "🪄", text: [   // leuchten kann: Strich 1
    ["Das große # sieht aus wie ein Zauberstab, den du ganz gerade in die Luft hältst.", "alles"],
  ] },
  J: { bild: "☂️", text: [   // leuchten kann: Strich 1, Teile: oben, unten
    ["Das große # sieht aus wie der Griff eines Regenschirms.", "alles"],
    ["Oben ist er lang und gerade,", "oben"],
    ["unten biegt er sich nach links.", "unten"],
  ] },
  K: { bild: "kueken", text: [   // leuchten kann: Striche 1–3
    ["Das große # sieht aus wie ein kleines Küken mit einem geraden Rücken.", "1"],
    ["Es macht seinen Schnabel nach rechts ganz weit auf.", "2 3"],
  ] },
  L: { bild: "👢", text: [   // leuchten kann: Strich 1, Teile: schaft, spitze
    ["Das große # sieht aus wie ein hoher Stiefel.", "alles"],
    ["Sein langer Schaft zeigt nach oben", "schaft"],
    ["und seine Schuhspitze nach rechts.", "spitze"],
  ] },
  M: { bild: "berge", text: [   // leuchten kann: Strich 1, Teile: gipfel, tal
    ["Das große # sieht aus wie zwei hohe Berggipfel.", "gipfel"],
    ["Zwischen den beiden Gipfeln liegt ein tiefes Tal.", "tal"],
  ] },
  N: { bild: "🛝", text: [   // leuchten kann: Strich 1, Teile: tuerme, rutsche
    ["Das große # sieht aus wie eine Rutsche zwischen zwei hohen Türmen.", "tuerme"],
    ["Vom linken Turm kannst du zum rechten hinunterrutschen.", "rutsche"],
  ] },
  O: { bild: "🛟", text: [   // leuchten kann: Strich 1, gestrichelt: loch
    ["Das große # sieht aus wie ein Schwimmreifen.", "alles"],
    ["Es ist rundherum geschlossen", "alles"],
    ["und hat in der Mitte ein großes Loch.", "loch"],
  ] },
  P: { bild: "fahne", text: [   // leuchten kann: Striche 1–2
    ["Das große # sieht aus wie eine runde Fahne an einem langen Fahnenmast.", "1"],
    ["Die Fahne hängt ganz oben auf der rechten Seite.", "2"],
  ] },
  Q: { bild: "🔎", text: [   // leuchten kann: Striche 1–2
    ["Das große # sieht aus wie eine Lupe", "1"],
    ["mit einem ganz kurzen Griff, der unten rechts herausschaut.", "2"],
  ] },
  R: { bild: "rwesen", text: [   // leuchten kann: Striche 1–3
    ["Das große # hat einen geraden Rücken", "1"],
    ["und einen dicken Bauch ganz oben.", "2"],
    ["Darunter streckt es ein Bein nach rechts, als wollte es losmarschieren.", "3"],
  ] },
  S: { bild: "🐍", text: [   // leuchten kann: Strich 1, Teile: kopf, schwanz
    ["Das große # sieht aus wie eine Schlange, die sich hin und her schlängelt.", "alles"],
    ["Ihr Kopf zeigt nach rechts", "kopf"],
    ["und ihr Schwanz nach links.", "schwanz"],
  ] },
  T: { bild: "🔨", text: [   // leuchten kann: Striche 1–2
    ["Das große # sieht aus wie ein Hammer.", "alles"],
    ["Auf seinem langen Stiel", "2"],
    ["sitzt oben ein breiter Hammerkopf.", "1"],
  ] },
  U: { bild: "hufeisen", text: [   // leuchten kann: Strich 1, Teile: unten, gestrichelt: offen
    ["Das große # sieht aus wie ein Hufeisen.", "alles"],
    ["Unten ist es schön rund", "unten"],
    ["und oben ist es offen.", "offen"],
  ] },
  V: { bild: "eistuete", text: [   // leuchten kann: Strich 1, Teile: spitze, gestrichelt: oben
    ["Das große # sieht aus wie eine leere Eistüte.", "alles"],
    ["Oben ist viel Platz für das Eis", "oben"],
    ["und unten läuft sie ganz spitz zusammen.", "spitze"],
  ] },
  W: { bild: "🎃", text: [   // leuchten kann: Strich 1, Teile: tief, hoch
    ["Das große # sieht aus wie ein gezackter Mund eines Halloween-Kürbisses.", "alles"],
    ["Es hat zwei tiefe Spitzen", "tief"],
    ["und dazwischen eine hohe Spitze.", "hoch"],
  ] },
  X: { bild: "⚔️", text: [   // leuchten kann: Striche 1–2, Teile: mitte
    ["Das große # sieht aus wie zwei Schwerter,", "alles"],
    ["die sich genau in der Mitte kreuzen.", "mitte"],
  ] },
  Y: { bild: "baum", text: [   // leuchten kann: Striche 1–2, Teile: stamm, aeste
    ["Das große # sieht aus wie ein Baum ohne Blätter.", "alles"],
    ["Aus seinem Stamm", "stamm"],
    ["wachsen oben zwei große Äste auseinander.", "aeste"],
  ] },
  Z: { bild: "⚡", text: [   // leuchten kann: Strich 1, Teile: o, schraeg, u
    ["Das große # sieht aus wie ein eckiger Blitz.", "alles"],
    ["Es saust erst nach rechts,", "o"],
    ["dann schräg nach links unten", "schraeg"],
    ["und wieder nach rechts.", "u"],
  ] },
  "Ä": { bild: "dach", text: [   // leuchten kann: Striche 1–4
    ["Das große # sieht aus wie ein spitzes Hausdach", "1"],
    ["mit einer kleinen Stange darunter.", "2"],
    ["Über dem Dach leuchten zwei Sterne nebeneinander.", "3 4"],
  ] },
  "Ö": { bild: "🐻", text: [   // leuchten kann: Striche 1–3
    ["Das große # sieht aus wie ein runder Bärenkopf.", "1"],
    ["Oben sitzen zwei kleine, runde Ohren.", "2 3"],
  ] },
  "Ü": { bild: "korb", text: [   // leuchten kann: Striche 1–3
    ["Das große # sieht aus wie ein Korb,", "1"],
    ["über dem zwei kleine Bälle in der Luft schweben.", "2 3"],
  ] },
  "ẞ": { bild: "wichtel", text: [   // leuchten kann: Strich 1, Teile: ruecken, haube, bauch
    ["Das große scharfe S hat einen langen Rücken,", "ruecken"],
    ["eine kleine Haube auf dem Kopf", "haube"],
    ["und einen dicken, runden Bauch auf der rechten Seite.", "bauch"],
  ] },

  // ---------------- kleine Buchstaben ----------------
  a: { bild: "ballwand", text: [   // leuchten kann: Striche 1–2
    ["Das kleine # sieht aus wie ein runder Ball,", "1"],
    ["der rechts an einer kleinen Wand lehnt.", "2"],
  ] },
  b: { bild: "golf", text: [   // leuchten kann: Striche 1–2
    ["Das kleine # sieht aus wie ein Golfschläger.", "alles"],
    ["Sein langer Griff zeigt nach oben", "1"],
    ["und sein runder Kopf sitzt unten rechts.", "2"],
  ] },
  c: { bild: "mond", text: [   // leuchten kann: Strich 1, gestrichelt: offen
    ["Das kleine # sieht aus wie ein schmaler Mond,", "alles"],
    ["der sich nach rechts öffnet.", "offen"],
  ] },
  d: { bild: "kirsche", text: [   // leuchten kann: Striche 1–2
    ["Das kleine # sieht aus wie eine Kirsche mit einem besonders langen Stiel.", "alles"],
    ["Die Kirsche hängt links neben dem Stiel.", "1"],
  ] },
  e: { bild: "schlauch", text: [   // leuchten kann: Strich 1, Teile: innen
    ["Das kleine # sieht aus wie ein aufgerollter Gartenschlauch.", "alles"],
    ["Sein inneres Ende liegt gerade in der Mitte.", "innen"],
  ] },
  f: { bild: "laterne", text: [   // leuchten kann: Striche 1–2, Teile: bogen
    ["Das kleine # sieht aus wie eine hohe Straßenlaterne,", "alles"],
    ["die sich oben nach rechts biegt", "bogen"],
    ["und in der Mitte zwei kleine Arme ausstreckt.", "2"],
  ] },
  g: { bild: "🐒", text: [   // leuchten kann: Striche 1–2, Teile: schwanz, kringel
    ["Das kleine # sieht aus wie ein kleiner Affe mit einem runden Körper.", "1"],
    ["Sein langer Schwanz hängt rechts herunter", "schwanz"],
    ["und kringelt sich nach links.", "kringel"],
  ] },
  h: { bild: "🪑", text: [   // leuchten kann: Striche 1–2
    ["Das kleine # sieht aus wie ein Stuhl", "alles"],
    ["mit einer besonders hohen Rückenlehne auf der linken Seite.", "1"],
  ] },
  i: { bild: "🕯️", text: [   // leuchten kann: Striche 1–2
    ["Das kleine # sieht aus wie eine kleine Kerze.", "1"],
    ["Über ihr schwebt eine winzige Flamme.", "2"],
  ] },
  j: { bild: "haken", text: [   // leuchten kann: Striche 1–2
    ["Das kleine # sieht aus wie ein Angelhaken.", "1"],
    ["Über ihm schwebt ein kleiner, runder Schwimmer.", "2"],
  ] },
  k: { bild: "krokodil", text: [   // leuchten kann: Striche 1–3
    ["Das kleine # sieht aus wie ein Krokodil, das auf seinem Schwanz steht.", "1"],
    ["Sein Maul ist nach rechts weit geöffnet.", "2 3"],
  ] },
  l: { bild: "🏑", text: [   // leuchten kann: Strich 1, Teile: unten
    ["Das kleine # sieht aus wie ein langer Hockeyschläger.", "alles"],
    ["Ganz unten biegt er sich ein kleines Stück nach links.", "unten"],
  ] },
  m: { bild: "🐫", text: [   // leuchten kann: Striche 1–3, Teile: hoecker, beine
    ["Das kleine # sieht aus wie ein Kamel", "alles"],
    ["mit zwei runden Höckern", "hoecker"],
    ["und drei sichtbaren Beinen.", "beine"],
  ] },
  n: { bild: "tunnel", text: [   // leuchten kann: Striche 1–2, Teile: bogen
    ["Das kleine # sieht aus wie ein kleiner Tunnel, durch den ein Spielzeugauto fahren könnte.", "alles"],
    ["Oben ist er schön rund.", "bogen"],
  ] },
  o: { bild: "🍩", text: [   // leuchten kann: Strich 1, gestrichelt: loch
    ["Das kleine # sieht aus wie ein Donut.", "alles"],
    ["Es ist rund und hat in der Mitte ein Loch.", "loch"],
  ] },
  p: { bild: "ballon", text: [   // leuchten kann: Striche 1–2
    ["Das kleine # sieht aus wie ein Luftballon,", "2"],
    ["dessen lange Schnur an der linken Seite herunterhängt.", "1"],
  ] },
  q: { bild: "🍳", text: [   // leuchten kann: Striche 1–2
    ["Das kleine # sieht aus wie eine Bratpfanne,", "1"],
    ["deren langer Griff auf der rechten Seite nach unten zeigt.", "2"],
  ] },
  r: { bild: "hahn", text: [   // leuchten kann: Striche 1–2
    ["Das kleine # sieht aus wie ein Wasserhahn.", "alles"],
    ["Oben biegt sich sein kurzer Hals nach rechts.", "2"],
  ] },
  s: { bild: "seepferdchen", text: [   // leuchten kann: Strich 1, Teile: oben, unten
    ["Das kleine # sieht aus wie ein Seepferdchen.", "alles"],
    ["Sein Körper ist oben", "oben"],
    ["und unten gebogen.", "unten"],
  ] },
  t: { bild: "🛴", text: [   // leuchten kann: Striche 1–2, Teile: stange, fuss
    ["Das kleine # sieht aus wie ein Roller, den man von der Seite betrachtet.", "alles"],
    ["Es hat eine lange Lenkstange", "stange 2"],
    ["und unten einen kleinen Fuß, der nach rechts zeigt.", "fuss"],
  ] },
  u: { bild: "🧲", dreh: -90, text: [   // leuchten kann: Striche 1–2, Teile: fuss
    ["Das kleine # sieht aus wie ein kleiner Magnet, dessen Öffnung nach oben zeigt.", "1"],
    ["Rechts hat er noch ein kleines Füßchen.", "fuss"],
  ] },
  v: { bild: "✂️", text: [   // leuchten kann: Strich 1, Teile: spitzen, unten
    ["Das kleine # sieht aus wie eine geöffnete Schere, die mit ihren Spitzen nach oben zeigt.", "spitzen"],
    ["Unten treffen sich die beiden Schneiden.", "unten"],
  ] },
  w: { bild: "👑", dreh: 180, text: [   // leuchten kann: Strich 1, Teile: spitzen
    ["Das kleine # sieht aus wie eine Krone, die auf dem Kopf steht.", "alles"],
    ["Zwei ihrer Spitzen zeigen nach unten.", "spitzen"],
  ] },
  x: { bild: "windmuehle", text: [   // leuchten kann: Striche 1–2, Teile: mitte
    ["Das kleine # sieht aus wie die vier Flügel einer Windmühle,", "alles"],
    ["die sich in der Mitte treffen.", "mitte"],
  ] },
  y: { bild: "🪁", text: [   // leuchten kann: Striche 1–2, Teile: arme, schwanz
    ["Das kleine # sieht aus wie ein kleiner Flugdrachen mit zwei schrägen Armen.", "arme"],
    ["Sein langer Schwanz hängt schräg nach links unten.", "schwanz"],
  ] },
  z: { bild: "strasse", text: [   // leuchten kann: Strich 1, Teile: kurven
    ["Das kleine # sieht aus wie eine kleine Straße mit zwei scharfen Kurven.", "kurven"],
    ["Ein Spielzeugauto müsste hier ganz schön aufpassen!", "alles"],
  ] },
  "ä": { bild: "haeuschen", text: [   // leuchten kann: Striche 1–4
    ["Das kleine # hat einen runden Bauch", "2"],
    ["mit einem kleinen Dach darüber.", "1"],
    ["Über dem Dach tanzen zwei kleine Glühwürmchen.", "3 4"],
  ] },
  "ö": { bild: "bowling", text: [   // leuchten kann: Striche 1–3
    ["Das kleine # sieht aus wie eine runde Bowlingkugel,", "1"],
    ["über der zwei kleine Murmeln schweben.", "2 3"],
  ] },
  "ü": { bild: "badewanne", text: [   // leuchten kann: Striche 1–4, Teile: fuss
    ["Das kleine # sieht aus wie eine kleine Badewanne.", "1 2"],
    ["Über ihr schweben zwei Wassertropfen", "3 4"],
    ["und rechts hat sie ein kleines Füßchen.", "fuss"],
  ] },
  "ß": { bild: "🦢", text: [   // leuchten kann: Strich 1, Teile: hals, bauch
    ["Das kleine scharfe S sieht aus wie ein Schwan", "alles"],
    ["mit einem langen Hals", "hals"],
    ["und einem runden Bauch auf der rechten Seite.", "bauch"],
  ] },
};

// =====================================================================================
//  Eigene Zeichnungen (Name → Bild). Neue Zeichnungen können hier ergänzt werden.
// =====================================================================================
const rSvg = inner => `<svg viewBox="0 0 100 100" width="100%" height="100%">${inner}</svg>`;
const rStern = (cx, cy, r, f) => {
  let p = "";
  for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; p += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1); }
  return `<path d="${p}Z" fill="${f}"/>`;
};
const rAugen = (x1, x2, y) => `<circle cx="${x1}" cy="${y}" r="6" fill="#fff"/><circle cx="${x2}" cy="${y}" r="6" fill="#fff"/><circle cx="${x1 + 1}" cy="${y + 1}" r="3" fill="#222"/><circle cx="${x2 + 1}" cy="${y + 1}" r="3" fill="#222"/>`;
const BUCHSTABEN_BILDER = {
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
  ballwand: rSvg(`<ellipse cx="50" cy="96" rx="44" ry="3.5" fill="#3cb371"/>
    <rect x="70" y="38" width="22" height="58" fill="#c8693f"/>
    <g stroke="#f3e3d3" stroke-width="2"><path d="M70 52 H92 M70 67 H92 M70 82 H92"/><path d="M81 38 V52 M75 52 V67 M87 52 V67 M81 67 V82 M75 82 V96 M87 82 V96"/></g>
    <circle cx="44" cy="70" r="25" fill="#ef4f5b"/>
    <path d="M44 45 Q30 70 44 95 Q58 70 44 45 Z" fill="#fff"/><path d="M19 70 Q44 60 69 70 Q44 80 19 70 Z" fill="#ffd93d" opacity=".9"/>
    <ellipse cx="34" cy="58" rx="6" ry="4" fill="#fff" opacity=".5" transform="rotate(-35 34 58)"/>`),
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

// =====================================================================================
//  Striche der Buchstaben – technisch, bitte nicht ändern.
//  Koordinaten: große Buchstaben von y 10 bis 110; kleine: Oberlänge 10, Mittelband 50–110, Unterlänge bis 148.
//  st = Striche in Schreibreihenfolge (Strich 1, 2, …), h = Teilstücke zum Leuchten, g = gestrichelte Hilfslinien.
// =====================================================================================
const BUCHSTABEN_STRICHE = {
  A: {"st": ["M14 110 L50 10 L86 110", "M30 70 L70 70"]},
  B: {"st": ["M26 10 L26 110", "M26 10 L52 10 Q76 10 76 34 Q76 58 52 58 L26 58", "M26 58 L56 58 Q82 58 82 84 Q82 110 56 110 L26 110"]},
  C: {"st": ["M84 28 Q72 10 50 10 Q14 10 14 60 Q14 110 50 110 Q72 110 84 92"], "g": {"biss": "M84 30 Q96 44 96 60 Q96 76 84 90"}},
  D: {"st": ["M24 10 L24 110", "M24 10 L44 10 Q86 10 86 60 Q86 110 44 110 L24 110"]},
  E: {"st": ["M28 10 L28 110", "M28 10 L78 10", "M28 60 L70 60", "M28 110 L78 110"]},
  F: {"st": ["M28 10 L28 110", "M28 10 L78 10", "M28 58 L68 58"]},
  G: {"st": ["M84 28 Q72 10 50 10 Q14 10 14 60 Q14 110 50 110 Q84 110 84 76 L84 62", "M84 62 L58 62"], "g": {"offen": "M86 32 L86 54"}},
  H: {"st": ["M22 10 L22 110", "M78 10 L78 110", "M22 60 L78 60"]},
  I: {"st": ["M50 10 L50 110"]},
  J: {"st": ["M64 10 L64 80 Q64 110 40 110 Q22 110 18 90"], "h": {"oben": "M64 10 L64 80", "unten": "M64 80 Q64 110 40 110 Q22 110 18 90"}},
  K: {"st": ["M28 10 L28 110", "M80 10 L28 66", "M44 50 L82 110"]},
  L: {"st": ["M30 10 L30 110 L78 110"], "h": {"schaft": "M30 10 L30 110", "spitze": "M30 110 L78 110"}},
  M: {"st": ["M14 110 L14 10 L50 74 L86 10 L86 110"], "h": {"gipfel": "M14 30 L14 10 L26 32 M74 32 L86 10 L86 30", "tal": "M34 45 L50 74 L66 45"}},
  N: {"st": ["M20 110 L20 10 L80 110 L80 10"], "h": {"tuerme": "M20 110 L20 10 M80 110 L80 10", "rutsche": "M20 10 L80 110"}},
  O: {"st": ["M50 10 Q14 10 14 60 Q14 110 50 110 Q86 110 86 60 Q86 10 50 10"], "g": {"loch": "M50 38 Q34 38 34 60 Q34 82 50 82 Q66 82 66 60 Q66 38 50 38"}},
  P: {"st": ["M28 110 L28 10", "M28 10 L54 10 Q80 10 80 36 Q80 62 54 62 L28 62"]},
  Q: {"st": ["M50 10 Q14 10 14 60 Q14 110 50 110 Q86 110 86 60 Q86 10 50 10", "M62 86 L90 114"]},
  R: {"st": ["M26 110 L26 10", "M26 10 L52 10 Q78 10 78 35 Q78 60 52 60 L26 60", "M48 60 L80 110"]},
  S: {"st": ["M80 24 Q70 10 50 10 Q20 10 20 35 Q20 56 50 60 Q80 64 80 86 Q80 110 50 110 Q28 110 18 94"], "h": {"kopf": "M80 24 Q70 10 50 10", "schwanz": "M50 110 Q28 110 18 94"}},
  T: {"st": ["M14 10 L86 10", "M50 10 L50 110"]},
  U: {"st": ["M22 10 L22 72 Q22 110 50 110 Q78 110 78 72 L78 10"], "h": {"unten": "M22 72 Q22 110 50 110 Q78 110 78 72"}, "g": {"offen": "M34 10 L66 10"}},
  V: {"st": ["M14 10 L50 110 L86 10"], "h": {"spitze": "M39 80 L50 110 L61 80"}, "g": {"oben": "M28 10 L72 10"}},
  W: {"st": ["M8 10 L28 110 L50 30 L72 110 L92 10"], "h": {"tief": "M20 70 L28 110 L36 80 M64 80 L72 110 L80 70", "hoch": "M41 62 L50 30 L59 62"}},
  X: {"st": ["M18 10 L82 110", "M82 10 L18 110"], "h": {"mitte": "M41 46 L59 74 M59 46 L41 74"}},
  Y: {"st": ["M16 10 L50 60", "M84 10 L50 60 L50 110"], "h": {"stamm": "M50 60 L50 110", "aeste": "M16 10 L50 60 L84 10"}},
  Z: {"st": ["M18 10 L82 10 L18 110 L82 110"], "h": {"o": "M18 10 L82 10", "schraeg": "M82 10 L18 110", "u": "M18 110 L82 110"}},
  "Ä": {"st": ["M14 110 L50 10 L86 110", "M30 70 L70 70", "M36 -16 L36 -15.9", "M64 -16 L64 -15.9"]},
  "Ö": {"st": ["M50 10 Q14 10 14 60 Q14 110 50 110 Q86 110 86 60 Q86 10 50 10", "M36 -16 L36 -15.9", "M64 -16 L64 -15.9"]},
  "Ü": {"st": ["M22 10 L22 72 Q22 110 50 110 Q78 110 78 72 L78 10", "M34 -16 L34 -15.9", "M66 -16 L66 -15.9"]},
  "ẞ": {"st": ["M24 110 L24 36 Q24 10 52 10 L80 10 L54 50 Q84 52 84 80 Q84 110 56 110 L46 110"], "h": {"ruecken": "M24 110 L24 36", "haube": "M24 36 Q24 10 52 10 L80 10 L54 50", "bauch": "M54 50 Q84 52 84 80 Q84 110 56 110 L46 110"}},
  a: {"st": ["M74 80 Q74 50 48 50 Q22 50 22 80 Q22 110 48 110 Q74 110 74 80", "M74 50 L74 110"]},
  b: {"st": ["M28 10 L28 110", "M28 80 Q28 50 54 50 Q78 50 78 80 Q78 110 54 110 Q28 110 28 80"]},
  c: {"st": ["M76 60 Q66 50 52 50 Q24 50 24 80 Q24 110 52 110 Q66 110 76 100"], "g": {"offen": "M80 66 L80 94"}},
  d: {"st": ["M74 80 Q74 50 48 50 Q22 50 22 80 Q22 110 48 110 Q74 110 74 80", "M74 10 L74 110"]},
  e: {"st": ["M24 80 L76 80 Q76 50 50 50 Q24 50 24 80 Q24 110 52 110 Q68 110 76 100"], "h": {"innen": "M24 80 L76 80"}},
  f: {"st": ["M74 18 Q66 10 56 10 Q40 10 40 30 L40 110", "M24 52 L64 52"], "h": {"bogen": "M40 30 Q40 10 56 10 Q66 10 74 18"}},
  g: {"st": ["M74 80 Q74 50 48 50 Q22 50 22 80 Q22 110 48 110 Q74 110 74 80", "M74 50 L74 124 Q74 148 48 148 Q32 148 24 138"], "h": {"schwanz": "M74 50 L74 124", "kringel": "M74 124 Q74 148 48 148 Q32 148 24 138"}},
  h: {"st": ["M28 10 L28 110", "M28 74 Q28 50 52 50 Q74 50 74 72 L74 110"]},
  i: {"st": ["M50 50 L50 110", "M50 22 L50 22.1"]},
  j: {"st": ["M58 50 L58 124 Q58 148 36 148 Q24 148 18 140", "M58 22 L58 22.1"]},
  k: {"st": ["M30 10 L30 110", "M72 50 L30 86", "M46 72 L74 110"]},
  l: {"st": ["M54 10 L54 96 Q54 110 40 110"], "h": {"unten": "M54 94 Q54 110 40 110"}},
  m: {"st": ["M16 50 L16 110", "M16 72 Q16 50 33 50 Q50 50 50 70 L50 110", "M50 72 Q50 50 67 50 Q84 50 84 70 L84 110"], "h": {"hoecker": "M16 72 Q16 50 33 50 Q50 50 50 70 M50 72 Q50 50 67 50 Q84 50 84 70", "beine": "M16 72 L16 110 M50 72 L50 110 M84 72 L84 110"}},
  n: {"st": ["M28 50 L28 110", "M28 74 Q28 50 50 50 Q72 50 72 72 L72 110"], "h": {"bogen": "M28 74 Q28 50 50 50 Q72 50 72 72"}},
  o: {"st": ["M50 50 Q22 50 22 80 Q22 110 50 110 Q78 110 78 80 Q78 50 50 50"], "g": {"loch": "M50 66 Q38 66 38 80 Q38 94 50 94 Q62 94 62 80 Q62 66 50 66"}},
  p: {"st": ["M28 50 L28 148", "M28 80 Q28 50 54 50 Q78 50 78 80 Q78 110 54 110 Q28 110 28 80"]},
  q: {"st": ["M72 80 Q72 50 46 50 Q22 50 22 80 Q22 110 46 110 Q72 110 72 80", "M72 50 L72 148"]},
  r: {"st": ["M34 50 L34 110", "M34 76 Q34 50 58 50 Q68 50 74 56"]},
  s: {"st": ["M70 58 Q62 50 50 50 Q30 50 30 65 Q30 78 50 80 Q70 82 70 96 Q70 110 50 110 Q36 110 28 102"], "h": {"oben": "M70 58 Q62 50 50 50 Q30 50 30 65 Q30 78 50 80", "unten": "M50 80 Q70 82 70 96 Q70 110 50 110 Q36 110 28 102"}},
  t: {"st": ["M44 18 L44 98 Q44 110 58 110 Q66 110 72 104", "M26 50 L68 50"], "h": {"stange": "M44 18 L44 96", "fuss": "M44 96 Q44 110 58 110 Q66 110 72 104"}},
  u: {"st": ["M28 50 L28 86 Q28 110 50 110 Q72 110 72 86", "M72 50 L72 110"], "h": {"fuss": "M72 92 L72 110"}},
  v: {"st": ["M24 50 L50 110 L76 50"], "h": {"spitzen": "M24 50 L32 68 M76 50 L68 68", "unten": "M41 89 L50 110 L59 89"}},
  w: {"st": ["M10 50 L28 110 L50 62 L72 110 L90 50"], "h": {"spitzen": "M22 90 L28 110 L35 95 M65 95 L72 110 L78 90"}},
  x: {"st": ["M26 50 L74 110", "M74 50 L26 110"], "h": {"mitte": "M42 70 L58 90 M58 70 L42 90"}},
  y: {"st": ["M24 50 L54 100", "M76 50 L34 148"], "h": {"arme": "M24 50 L54 100 M76 50 L54 100", "schwanz": "M54 100 L34 148"}},
  z: {"st": ["M26 50 L74 50 L26 110 L74 110"], "h": {"kurven": "M60 50 L74 50 L66 62 M34 98 L26 110 L40 110"}},
  "ä": {"st": ["M30 60 Q36 50 50 50 Q74 50 74 70 L74 110", "M74 80 L52 80 Q26 80 26 96 Q26 111 48 110 Q66 109 74 98", "M38 26 L38 26.1", "M62 26 L62 26.1"]},
  "ö": {"st": ["M50 50 Q22 50 22 80 Q22 110 50 110 Q78 110 78 80 Q78 50 50 50", "M38 26 L38 26.1", "M62 26 L62 26.1"]},
  "ü": {"st": ["M28 50 L28 86 Q28 110 50 110 Q72 110 72 86", "M72 50 L72 110", "M38 26 L38 26.1", "M62 26 L62 26.1"], "h": {"fuss": "M72 92 L72 110"}},
  "ß": {"st": ["M28 110 L28 36 Q28 10 52 10 Q74 10 74 30 Q74 50 54 54 Q80 58 80 82 Q80 110 54 110 L46 110"], "h": {"hals": "M28 110 L28 36 Q28 10 52 10 Q74 10 74 30 Q74 50 54 54", "bauch": "M54 54 Q80 58 80 82 Q80 110 54 110 L46 110"}},
};

// ---- daraus wird die Liste, die die Spiele benutzen ----
const rMalRefs = r => {
  if (r == null || r === "alles") return null;
  if (r === "" || r === "nichts") return undefined;
  return String(r).split(/[\s,+]+/).filter(Boolean).map(x => /^\d+$/.test(x) ? +x - 1 : x);
};
const R_MAL = Object.fromEntries(Object.keys(BUCHSTABEN_STRICHE).filter(k => BUCHSTABEN_GESCHICHTEN[k]).map(k => {
  const g = BUCHSTABEN_GESCHICHTEN[k];
  return [k, { ...BUCHSTABEN_STRICHE[k], p: g.bild, dreh: g.dreh, d: (g.text || []).map(([t, r]) => [t, rMalRefs(r)]) }];
}));
// Bild als HTML: eigene Zeichnung, Bilddatei oder Emoji
function rMalBildHTML(def) {
  const p = String(def.p || "");
  if (BUCHSTABEN_BILDER[p]) return BUCHSTABEN_BILDER[p];
  if (/\.(png|jpe?g|svg|webp|gif)$/i.test(p)) return `<img class="rmdatei" src="buchstaben-bilder/${encodeURIComponent(p)}" alt="">`;
  return `<span class="dreh" style="--dreh:${def.dreh || 0}deg">${p}</span>`;
}
