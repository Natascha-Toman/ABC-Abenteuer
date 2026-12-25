// =====================================================================================
//  Buchstaben-Geschichten: Texte und Bilder zu jedem Buchstaben
//  Gemeinsam für die Entdeckungsreise („Buchstaben ausmalen“) und das ABC-Abenteuer
//  („Buchstaben entdecken“: Knöpfe „So ist er gebaut“ und „Ausmalen“).
// =====================================================================================
//
//  SO ÄNDERN SIE TEXTE UND BILDER (nur im ersten Teil, BUCHSTABEN_GESCHICHTEN):
//
//    A: { bild: "affe", text: [
//      ["Ein Affe versucht, einen Spagat zu machen.", "1"],
//      ["Damit seine Knie nicht einknicken, klemmt er sich einen Stock zwischen die Knie.", "2"],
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
  A: { bild: "affe", text: [   // leuchten kann: Striche 1–2
    ["Ein Affe versucht, einen Spagat zu machen.", "1"],
    ["Damit seine Knie nicht einknicken, klemmt er sich einen Stock zwischen die Knie.", "2"],
  ] },
  B: { bild: "baer", text: [   // leuchten kann: Striche 1–3
    ["Ein Bär hat zwei riesige Honigtöpfe gefunden.", "2 3"],
    ["Er stapelt sie übereinander und bindet sie rechts an einen langen Stock.", "1"],
  ] },
  C: { bild: "clown", text: [   // leuchten kann: Strich 1, gestrichelt: biss
    ["Ein Clown hat einen riesigen runden Keks gebacken.", "alles"],
    ["Weil er so hungrig ist, beißt er auf der rechten Seite ein großes Stück heraus.", "biss"],
  ] },
  D: { bild: "delfin", text: [   // leuchten kann: Striche 1–2
    ["Ein Delfin springt in einem großen Bogen aus dem Wasser und taucht wieder ein.", "2"],
    ["Links neben ihm ragt ein gerader Holzpfahl aus dem Wasser.", "1"],
  ] },
  E: { bild: "eichhoernchen", text: [   // leuchten kann: Striche 1–4
    ["Ein Eichhörnchen baut ein Klettergerüst", "alles"],
    ["aus einem Baumstamm", "1"],
    ["und drei Ästen.", "2 3 4"],
    ["Alle drei Äste zeigen nach rechts.", "2 3 4"],
  ] },
  F: { bild: "fuchs", text: [   // leuchten kann: Striche 1–3
    ["Ein Fuchs möchte seinen Freunden den Weg zeigen.", "alles"],
    ["Er befestigt zwei Schilder", "2 3"],
    ["an einem hohen Pfosten,", "1"],
    ["die beide nach rechts zeigen.", "2 3"],
  ] },
  G: { bild: "gans", text: [   // leuchten kann: Striche 1–2, gestrichelt: offen
    ["Eine Gans möchte einen Teich umrunden.", "1"],
    ["Kurz bevor sie wieder am Anfang ankommt,", "offen"],
    ["biegt sie nach innen ab, um ein Stück Brot zu holen.", "2"],
  ] },
  H: { bild: "hase", text: [   // leuchten kann: Striche 1–3
    ["Ein Hase hoppelt fröhlich über eine kleine Holzbrücke.", "alles"],
    ["Zwei hohe Holzpfosten", "1 2"],
    ["sind in der Mitte durch ein Brett verbunden.", "3"],
  ] },
  I: { bild: "igel", text: [   // leuchten kann: Strich 1
    ["Ein Igel möchte zaubern lernen.", "alles"],
    ["Stolz hält er seinen langen Zauberstab ganz gerade in die Luft.", "1"],
  ] },
  J: { bild: "jaguar", text: [   // leuchten kann: Strich 1, Teile: oben, unten
    ["Ein Jaguar angelt mit einem riesigen Angelhaken.", "alles"],
    ["Der Haken hängt gerade nach unten", "oben"],
    ["und biegt sich am Ende nach links.", "unten"],
  ] },
  K: { bild: "kaenguru", text: [   // leuchten kann: Striche 1–3
    ["Ein Känguru übt einen lustigen Tanz.", "alles"],
    ["Es macht seinen Rücken ganz gerade", "1"],
    ["und streckt einen Arm nach rechts oben", "2"],
    ["und ein Bein nach rechts unten.", "3"],
  ] },
  L: { bild: "lama", text: [   // leuchten kann: Strich 1, Teile: schaft, spitze
    ["Ein Lama zieht einen riesigen Gummistiefel an.", "alles"],
    ["Der Stiefel reicht weit nach oben", "schaft"],
    ["und seine Spitze zeigt nach rechts.", "spitze"],
  ] },
  M: { bild: "maeuse", text: [   // leuchten kann: Strich 1, Teile: gipfel, tal
    ["Zwei Mäuse bauen aus Papier zwei spitze Berge.", "gipfel"],
    ["Zwischen den Bergen entsteht ein tiefes Tal, in dem sie ihren Käse verstecken.", "tal"],
  ] },
  N: { bild: "nashorn", text: [   // leuchten kann: Strich 1, Teile: tuerme, rutsche
    ["Ein Nashorn baut eine Rutsche zwischen zwei hohen Türmen.", "tuerme"],
    ["Vom linken Turm rutscht es bis zum Fuß des rechten Turms hinunter.", "rutsche"],
  ] },
  O: { bild: "otter", text: [   // leuchten kann: Strich 1, gestrichelt: loch
    ["Ein Otter hat einen riesigen Schwimmreifen gefunden.", "alles"],
    ["Er steckt seinen Kopf durch das runde Loch in der Mitte.", "loch"],
  ] },
  P: { bild: "pinguin", text: [   // leuchten kann: Striche 1–2
    ["Ein Pinguin veranstaltet ein Fest und bastelt eine runde Fahne.", "2"],
    ["Er befestigt sie ganz oben rechts an einer langen Stange.", "1"],
  ] },
  Q: { bild: "qualle", text: [   // leuchten kann: Striche 1–2
    ["Eine Qualle pustet eine riesige Seifenblase.", "1"],
    ["Unten rechts schaut ein kurzer Fangarm aus der Blase heraus.", "2"],
  ] },
  R: { bild: "roboter", text: [   // leuchten kann: Striche 1–3
    ["Ein Roboter hat einen langen geraden Rücken", "1"],
    ["und einen runden Bauch ganz oben.", "2"],
    ["Jetzt streckt er ein Bein schräg nach rechts unten aus, um loszumarschieren.", "3"],
  ] },
  S: { bild: "schlange", text: [   // leuchten kann: Strich 1, Teile: kopf, schwanz, obenbogen, untenbogen
    ["Eine Schlange tanzt zu ihrer Lieblingsmusik.", "alles"],
    ["Dabei biegt sie ihren Körper oben nach links", "obenbogen"],
    ["und unten nach rechts.", "untenbogen"],
  ] },
  T: { bild: "tiger", text: [   // leuchten kann: Striche 1–2
    ["Ein Tiger balanciert ein langes Brett auf seinem Kopf.", "1"],
    ["Dabei macht er sich ganz groß und gerade, damit das Brett nicht herunterfällt.", "2"],
  ] },
  U: { bild: "uhu", text: [   // leuchten kann: Strich 1, Teile: unten, gestrichelt: offen
    ["Ein Uhu baut sich eine gemütliche Schaukel.", "alles"],
    ["Dafür biegt er ein langes Stück Holz unten rund", "unten"],
    ["und lässt es oben offen.", "offen"],
  ] },
  V: { bild: "vogelbaby", text: [   // leuchten kann: Strich 1, Teile: spitze, gestrichelt: oben
    ["Ein Vogelbaby öffnet seinen Schnabel ganz weit und schaut nach oben.", "alles"],
    ["Es wartet darauf, gefüttert zu werden.", "oben"],
  ] },
  W: { bild: "wolf", text: [   // leuchten kann: Strich 1, Teile: tief, hoch
    ["Ein Wolf faltet einen langen Papierstreifen.", "alles"],
    ["Er faltet ihn so, dass zwei spitze Täler nebeneinander entstehen.", "tief"],
  ] },
  X: { bild: "pirat", text: [   // leuchten kann: Striche 1–2, Teile: mitte
    ["Ein Pirat hat zwei Schwerter gefunden.", "1 2"],
    ["Er hält sie so vor sich, dass sie sich genau in der Mitte kreuzen.", "mitte"],
  ] },
  Y: { bild: "yeti", text: [   // leuchten kann: Striche 1–2, Teile: stamm, aeste
    ["Ein Yeti findet einen besonderen Baum.", "alles"],
    ["Sein Stamm", "stamm"],
    ["teilt sich oben in zwei große Äste, auf die sich der Yeti setzen kann.", "aeste"],
  ] },
  Z: { bild: "zebra", text: [   // leuchten kann: Strich 1, Teile: o, schraeg, u
    ["Ein Zebra rast mit seinem Roller über eine Straße.", "alles"],
    ["Es fährt erst nach rechts,", "o"],
    ["dann schräg nach links unten", "schraeg"],
    ["und wieder nach rechts.", "u"],
  ] },
  "Ä": { bild: "aeffchen", text: [   // leuchten kann: Striche 1–4
    ["Ein Äffchen baut aus zwei Stangen", "1"],
    ["und einem kleinen Brett ein spitzes Zelt.", "2"],
    ["Über dem Zelt schweben zwei kleine Luftballons.", "3 4"],
  ] },
  "Ö": { bild: "oelkaefer", text: [   // leuchten kann: Striche 1–3
    ["Ein Ölkäfer rollt in unserer Fantasie einen großen runden Reifen vor sich her.", "1"],
    ["Über dem Reifen schweben zwei kleine Seifenblasen.", "2 3"],
  ] },
  "Ü": { bild: "fee", text: [   // leuchten kann: Striche 1–3
    ["Eine kleine Fee hat einen Zauberkessel gebogen, der oben offen und unten rund ist.", "1"],
    ["Über ihm schweben zwei leuchtende Zauberkugeln.", "2 3"],
  ] },
  "ẞ": { bild: "zauberer", text: [   // leuchten kann: Strich 1, Teile: ruecken, haube, bauch
    ["Ein Zauberer biegt einen langen Draht.", "alles"],
    ["Oben formt er eine kleine Haube mit einem Knick", "haube"],
    ["und darunter einen großen runden Bauch.", "bauch"],
  ] },

  // ---------------- kleine Buchstaben ----------------
  a: { bild: "ameise", text: [   // leuchten kann: Striche 1–2
    ["Eine kleine Ameise schleppt ein riesiges Jojo auf ihrem Rücken.", "1"],
    ["Die Schnur hängt rechts ein kleines Stück herunter und biegt sich am Ende leicht nach rechts.", "2"],
  ] },
  b: { bild: "biber", text: [   // leuchten kann: Striche 1–2
    ["Ein Biber hat einen langen Ast gefunden.", "1"],
    ["Unten rechts befestigt er ein rundes Holzrad, damit er den Ast leichter transportieren kann.", "2"],
  ] },
  c: { bild: "chamaeleon", text: [   // leuchten kann: Strich 1, gestrichelt: offen
    ["Ein Chamäleon kuschelt sich in sein rundes Bett.", "alles"],
    ["Auf der rechten Seite lässt es eine Öffnung frei, damit es hinausschauen kann.", "offen"],
  ] },
  d: { bild: "dachs", text: [   // leuchten kann: Striche 1–2
    ["Ein Dachs möchte Musik machen.", "alles"],
    ["Er stellt seine runde Trommel links neben einen langen Trommelstock,", "1"],
    ["der gerade nach oben ragt.", "2"],
  ] },
  e: { bild: "elefant", text: [   // leuchten kann: Strich 1, Teile: innen
    ["Ein Elefant rollt seinen Rüssel zu einer kleinen Schnecke zusammen.", "alles"],
    ["Die Spitze seines Rüssels liegt gerade in der Mitte,", "innen"],
    ["während die Rundung rechts offen bleibt.", "alles"],
  ] },
  f: { bild: "flamingo", text: [   // leuchten kann: Striche 1–2, Teile: bogen
    ["Ein Flamingo beugt seinen langen Hals nach rechts.", "bogen"],
    ["Weil ihm kalt ist, trägt er einen Schal, dessen Enden links und rechts abstehen.", "2"],
  ] },
  g: { bild: "gecko", text: [   // leuchten kann: Striche 1–2, Teile: schwanz, kringel
    ["Ein Gecko hält sich mit seinem runden Körper an einer Wand fest.", "1"],
    ["Sein langer Schwanz hängt rechts herunter", "schwanz"],
    ["und kringelt sich unten nach links.", "kringel"],
  ] },
  h: { bild: "hund", text: [   // leuchten kann: Striche 1–2
    ["Ein Hund baut sich einen gemütlichen Stuhl.", "alles"],
    ["Links bekommt der Stuhl eine hohe Rückenlehne", "1"],
    ["und rechts ein rund gebogenes Bein.", "2"],
  ] },
  i: { bild: "insekt", text: [   // leuchten kann: Striche 1–2
    ["Ein kleines Insekt balanciert auf einem kurzen Grashalm.", "1"],
    ["Direkt über dem Halm schwebt eine runde Pollenkugel.", "2"],
  ] },
  j: { bild: "junge", text: [   // leuchten kann: Striche 1–2
    ["Ein kleiner Junge hängt einen langen gebogenen Haken auf.", "1"],
    ["Genau darüber befestigt er eine kleine runde Perle.", "2"],
  ] },
  k: { bild: "koala", text: [   // leuchten kann: Striche 1–3
    ["Ein Koala klettert an einem geraden Baumstamm hinauf.", "1"],
    ["Rechts wachsen zwei schräge Zweige,", "2 3"],
    ["einer nach oben", "2"],
    ["und einer nach unten.", "3"],
  ] },
  l: { bild: "loewe", text: [   // leuchten kann: Strich 1, Teile: unten
    ["Ein Löwe saust eine steile Rutschbahn hinunter.", "alles"],
    ["Ganz unten macht die Rutsche einen kleinen Bogen nach rechts, damit er sanft landen kann.", "unten"],
  ] },
  m: { bild: "maulwurf", text: [   // leuchten kann: Striche 1–3, Teile: hoecker, beine, wand
    ["Ein Maulwurf baut zwei runde Tunnel direkt nebeneinander.", "hoecker"],
    ["Die beiden Tunnel teilen sich in der Mitte eine Wand.", "wand"],
  ] },
  n: { bild: "nilpferd", text: [   // leuchten kann: Striche 1–2, Teile: bogen, beine
    ["Ein Nilpferd baut sich aus einem gebogenen Brett ein kleines Versteck.", "alles"],
    ["Das Brett steht links und rechts auf dem Boden", "beine"],
    ["und ist oben schön rund.", "bogen"],
  ] },
  o: { bild: "oktopus", text: [   // leuchten kann: Strich 1, gestrichelt: loch
    ["Ein Oktopus hat einen leckeren Donut gefunden.", "alles"],
    ["Er steckt neugierig einen seiner Arme durch das Loch in der Mitte.", "loch"],
  ] },
  p: { bild: "panda", text: [   // leuchten kann: Striche 1–2
    ["Ein Panda möchte einen Luftballon verschenken.", "2"],
    ["Er bindet die lange Schnur links an den runden Ballon und lässt sie gerade nach unten hängen.", "1"],
  ] },
  q: { bild: "quokka", text: [   // leuchten kann: Striche 1–2
    ["Ein Quokka findet eine runde Bratpfanne.", "alles"],
    ["Es hält sie so, dass die Pfanne oben links sitzt", "1"],
    ["und ihr langer Griff rechts nach unten zeigt.", "2"],
  ] },
  r: { bild: "reh", text: [   // leuchten kann: Striche 1–2
    ["Ein Reh entdeckt eine kleine Pflanze.", "alles"],
    ["Aus ihrem kurzen geraden Stängel", "1"],
    ["wächst oben ein kleines, nach rechts gebogenes Blatt.", "2"],
  ] },
  s: { bild: "spinne", text: [   // leuchten kann: Strich 1, Teile: oben, unten
    ["Eine Spinne hat eine lange Nudel gefunden.", "alles"],
    ["Sie legt die Nudel in zwei lustige Kurven,", "oben"],
    ["damit sie besser auf ihren Teller passt.", "unten"],
  ] },
  t: { bild: "taucher", text: [   // leuchten kann: Striche 1–2, Teile: stange, fuss
    ["Ein Taucher hat einen besonderen Anker gefunden.", "alles"],
    ["Er hat zwei kleine Arme weiter oben", "2"],
    ["und biegt sich ganz unten nach rechts.", "fuss"],
  ] },
  u: { bild: "kapitaen", text: [   // leuchten kann: Striche 1–2, Teile: fuss
    ["Ein U-Boot-Kapitän biegt ein kleines Rohr zu einem runden Bogen.", "1"],
    ["Rechts lässt er ein kurzes Stück gerade nach unten stehen.", "fuss"],
  ] },
  v: { bild: "vampir", text: [   // leuchten kann: Strich 1, Teile: spitzen, unten
    ["Ein Vampir hat zwei lange Pommes auf seinem Teller.", "alles"],
    ["Er legt sie so zusammen, dass sie sich unten berühren", "unten"],
    ["und oben auseinanderstehen.", "spitzen"],
  ] },
  w: { bild: "wachtel", text: [   // leuchten kann: Strich 1, Teile: spitzen
    ["Eine Wachtel hat ein Ei ausgebrütet, aus dem gerade ein Küken schlüpft.", "alles"],
    ["Der gezackte Rand der leeren Eierschale hat zwei Spitzen, die nach unten zeigen.", "spitzen"],
  ] },
  x: { bild: "drache", text: [   // leuchten kann: Striche 1–2, Teile: mitte
    ["Ein kleiner Drache baut eine Windmühle.", "alles"],
    ["Er legt zwei Holzstäbchen übereinander,", "1 2"],
    ["sodass sie sich genau in der Mitte kreuzen.", "mitte"],
  ] },
  y: { bild: "yak", text: [   // leuchten kann: Striche 1–2, Teile: arme, schwanz
    ["Ein Yak lässt zwei kleine Bäche zusammenfließen.", "arme"],
    ["Gemeinsam fließen sie als ein langer Bach schräg nach links unten weiter.", "schwanz"],
  ] },
  z: { bild: "ziege", text: [   // leuchten kann: Strich 1, Teile: kurven, o, schraeg, u
    ["Eine Ziege hüpft über einen schmalen Bergweg.", "alles"],
    ["Der Weg führt erst nach rechts,", "o"],
    ["dann schräg nach links unten", "schraeg"],
    ["und wieder nach rechts.", "u"],
  ] },
  "ä": { bild: "apfel", text: [   // leuchten kann: Striche 1–4
    ["Ein kleiner Apfel", "2"],
    ["rollt neben einen kurzen Stiel und bleibt dort liegen.", "1"],
    ["Über ihm tanzen zwei kleine Glühwürmchen.", "3 4"],
  ] },
  "ö": { bild: "eule", text: [   // leuchten kann: Striche 1–3
    ["Eine kleine Eule findet einen runden Knopf.", "1"],
    ["In unserer Zauberwelt lässt sie zwei kleine Perlen genau darüber schweben.", "2 3"],
  ] },
  "ü": { bild: "fisch", text: [   // leuchten kann: Striche 1–4, Teile: fuss
    ["Ein kleiner Fisch springt in eine gebogene Badewanne", "1"],
    ["mit einem kurzen Füßchen rechts.", "fuss"],
    ["Dabei spritzen zwei runde Wassertropfen nach oben.", "3 4"],
  ] },
  "ß": { bild: "kuenstler", text: [   // leuchten kann: Strich 1, Teile: hals, bauch
    ["Ein kleiner Künstler biegt einen langen Pfeifenputzer.", "alles"],
    ["Oben macht er einen kleinen Bogen nach rechts", "hals"],
    ["und darunter einen großen runden Bauch.", "bauch"],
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
// kleine Bausteine: Augen (mit Glanzpunkt), Lächeln, Bäckchen, Wiese, Wasser
const rAug = (x, y, r = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#222"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;
const rAug2 = (x1, x2, y, r) => rAug(x1, y, r) + rAug(x2, y, r);
const rMund = (x, y, w = 4, f = "#222") => `<path d="M${x - w} ${y} Q${x} ${y + w * .8} ${x + w} ${y}" stroke="${f}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
const rBacke = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.6" fill="#ff8a8a" opacity=".6"/>`;
const rWiese = (cx = 50, rx = 46) => `<ellipse cx="${cx}" cy="96" rx="${rx}" ry="3.5" fill="#3cb371"/>`;
const rWasser = y => `<rect x="0" y="${y}" width="100" height="${100 - y}" fill="#8cc4ff"/><path d="M0 ${y} Q8 ${y - 3} 16 ${y} T33 ${y} T50 ${y} T67 ${y} T84 ${y} T100 ${y}" stroke="#4d96ff" stroke-width="2.5" fill="none"/>`;
const rHolz = "#a0652d", rHolzD = "#7a4a1e";
const BUCHSTABEN_BILDER = {
  // ---------------- große Buchstaben ----------------
  affe: rSvg(`${rWiese()}
    <path d="M58 40 Q76 44 72 58 Q68 66 76 68" stroke="#7a4a1e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M50 42 L20 90 M50 42 L80 90" stroke="#8b5a2b" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="17" cy="92" rx="7" ry="3.5" fill="#6b4220"/><ellipse cx="83" cy="92" rx="7" ry="3.5" fill="#6b4220"/>
    <rect x="25" y="65" width="50" height="6" rx="3" fill="#e0a85e" stroke="#b97a2e" stroke-width="1.5"/>
    <ellipse cx="50" cy="37" rx="11" ry="12" fill="#8b5a2b"/><ellipse cx="50" cy="40" rx="6" ry="7" fill="#d9a066"/>
    <path d="M41 32 L27 22 M59 32 L73 22" stroke="#8b5a2b" stroke-width="6" stroke-linecap="round"/>
    <circle cx="26" cy="21" r="3.5" fill="#6b4220"/><circle cx="74" cy="21" r="3.5" fill="#6b4220"/>
    <circle cx="38" cy="15" r="5" fill="#8b5a2b"/><circle cx="62" cy="15" r="5" fill="#8b5a2b"/><circle cx="38" cy="15" r="2.8" fill="#d9a066"/><circle cx="62" cy="15" r="2.8" fill="#d9a066"/>
    <circle cx="50" cy="16" r="11" fill="#8b5a2b"/><ellipse cx="50" cy="19" rx="8" ry="7" fill="#f1c28d"/>${rAug2(46, 54, 16, 1.9)}${rMund(50, 22, 3)}`),
  baer: rSvg(`${rWiese()}
    <rect x="18" y="6" width="8" height="88" rx="3" fill="${rHolz}"/>
    <path d="M26 12 L48 12 Q66 12 66 30 Q66 48 48 48 L26 48 Z" fill="#ffb703" stroke="#c98a00" stroke-width="3" stroke-linejoin="round"/>
    <path d="M26 50 L52 50 Q72 50 72 70 Q72 90 52 90 L26 90 Z" fill="#ffc933" stroke="#c98a00" stroke-width="3" stroke-linejoin="round"/>
    <path d="M40 12 Q40 20 44 22 Q48 20 47 12 M44 50 Q44 58 48 60 Q52 58 51 50" fill="#e89a00"/>
    <path d="M16 28 L30 30 M16 34 L30 32 M16 68 L30 70 M16 74 L30 72" stroke="#c0392b" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="86" cy="80" rx="10" ry="13" fill="#9c6b3d"/><ellipse cx="86" cy="83" rx="6" ry="8" fill="#d9a066"/>
    <circle cx="79" cy="53" r="4" fill="#9c6b3d"/><circle cx="93" cy="53" r="4" fill="#9c6b3d"/>
    <circle cx="86" cy="60" r="10" fill="#9c6b3d"/><ellipse cx="86" cy="64" rx="5" ry="3.5" fill="#d9a066"/><circle cx="86" cy="62.5" r="1.6" fill="#222"/>${rAug2(82, 90, 58, 1.6)}`),
  clown: rSvg(`<path d="M62 37 A30 30 0 1 0 62 79 Q55 75 57 68 Q50 64 54 58 Q48 52 55 47 Q51 41 62 37 Z" fill="#e0a85e" stroke="#b97a2e" stroke-width="3" stroke-linejoin="round"/>
    <g fill="#5d3a1a"><circle cx="28" cy="46" r="3.5"/><circle cx="42" cy="38" r="3"/><circle cx="22" cy="64" r="3.5"/><circle cx="38" cy="60" r="3"/><circle cx="32" cy="78" r="3.5"/><circle cx="48" cy="76" r="2.8"/></g>
    <g fill="#e0a85e"><circle cx="66" cy="56" r="1.5"/><circle cx="70" cy="64" r="1.2"/></g>
    <g transform="translate(0 8)"><circle cx="70" cy="22" r="7" fill="#3cb371"/><circle cx="92" cy="22" r="7" fill="#3cb371"/>
    <path d="M73 12 L81 -2 L89 12 Z" fill="#ffd43b" stroke="#e0a800" stroke-width="1.5" stroke-linejoin="round"/><circle cx="81" cy="-1" r="2.5" fill="#ef4f5b"/>
    <circle cx="81" cy="22" r="11" fill="#fde3cf"/>${rAug2(77, 85, 19, 1.8)}<circle cx="81" cy="24" r="3" fill="#ef4f5b"/>
    <path d="M75 27 Q81 33 87 27" stroke="#c0392b" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M72 36 L81 40 L90 36 L90 44 L81 40 L72 44 Z" fill="#4d96ff"/></g>`),
  delfin: rSvg(`<rect x="0" y="0" width="100" height="100" fill="#e3f2ff" opacity=".6"/>${rWasser(84)}
    <rect x="16" y="8" width="9" height="84" rx="3" fill="${rHolz}"/><path d="M16 30 L25 30 M16 56 L25 56" stroke="${rHolzD}" stroke-width="1.5"/>
    <path d="M30 84 Q30 14 58 14 Q86 14 86 50 Q86 76 64 86" stroke="#4d96ff" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
    <g transform="translate(76 36) rotate(62)"><path d="M-17 0 L-25 -7 L-23 0 L-25 7 Z" fill="#3d8fd6"/>
      <ellipse cx="0" cy="0" rx="17" ry="7.5" fill="#5aa9e6"/><ellipse cx="2" cy="3" rx="12" ry="3.5" fill="#cfe8ff"/>
      <path d="M-3 -6 L3 -14 L6 -6 Z" fill="#3d8fd6"/><ellipse cx="18" cy="1" rx="5" ry="2.6" fill="#5aa9e6"/>${rAug(9, -2, 1.6)}</g>
    <g fill="#fff"><circle cx="62" cy="80" r="2"/><circle cx="68" cy="78" r="1.6"/><circle cx="58" cy="77" r="1.3"/></g>`),
  eichhoernchen: rSvg(`${rWiese(30, 26)}
    <rect x="14" y="6" width="13" height="88" rx="4" fill="#8b5a2b"/><path d="M18 20 L18 34 M22 60 L22 72" stroke="#6b4220" stroke-width="1.5"/>
    <g fill="#9c6b3d"><rect x="24" y="8" width="58" height="8" rx="4"/><rect x="24" y="46" width="48" height="8" rx="4"/><rect x="24" y="84" width="58" height="8" rx="4"/></g>
    <g fill="#3cb371"><ellipse cx="85" cy="12" rx="6" ry="4"/><ellipse cx="75" cy="50" rx="6" ry="4"/><ellipse cx="85" cy="88" rx="6" ry="4"/></g>
    <path d="M52 44 Q38 38 42 24 Q46 12 56 20 Q50 24 52 32 Q54 38 58 42 Z" fill="#e07f1f"/>
    <ellipse cx="60" cy="38" rx="7" ry="8" fill="#ff9f43"/><ellipse cx="62" cy="40" rx="3.5" ry="5" fill="#ffe0b8"/>
    <path d="M63 24 L64 17 L68 23 Z" fill="#ff9f43"/><circle cx="66" cy="28" r="6" fill="#ff9f43"/>${rAug(68, 27, 1.5)}<circle cx="72" cy="29.5" r="1.2" fill="#222"/>`),
  fuchs: rSvg(`<ellipse cx="25" cy="95" rx="20" ry="4" fill="#3cb371"/><rect x="20" y="8" width="9" height="86" rx="3" fill="#8b5a2b"/>
    <path d="M27 12 L72 12 L84 24 L72 36 L27 36 Z" fill="#ffd43b" stroke="#c99a00" stroke-width="3" stroke-linejoin="round"/>
    <path d="M27 46 L58 46 L68 56 L58 66 L27 66 Z" fill="#4d96ff" stroke="#2f6fd0" stroke-width="3" stroke-linejoin="round"/>
    <path d="M86 90 Q100 82 94 68 Q90 76 84 80 Z" fill="#ff8c32"/><path d="M94 68 Q97 72 96 76 Q93 74 92 71 Z" fill="#fff"/>
    <ellipse cx="78" cy="86" rx="11" ry="8" fill="#ff8c32"/><ellipse cx="76" cy="89" rx="5" ry="4" fill="#fff"/>
    <path d="M68 70 L69 59 L75 66 Z M79 66 L85 59 L86 70 Z" fill="#e06a10"/>
    <circle cx="77" cy="72" r="9" fill="#ff8c32"/><path d="M68 74 Q77 84 86 74 Q77 78 68 74 Z" fill="#fff"/>${rAug2(73, 81, 70, 1.6)}<circle cx="77" cy="78" r="1.5" fill="#222"/>`),
  gans: rSvg(`<rect x="2" y="2" width="96" height="96" rx="12" fill="#a8e6b8"/>
    <ellipse cx="44" cy="54" rx="17" ry="22" fill="#8cc4ff"/><path d="M34 50 Q38 47 42 50 M46 62 Q50 59 54 62" stroke="#4d96ff" stroke-width="1.5" fill="none"/>
    <path d="M80 30 Q70 16 50 16 Q18 16 18 54 Q18 90 50 90 Q82 90 82 66 L82 58 L62 58" fill="none" stroke="#e8c48a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M56 54 Q56 50 61 50 Q66 50 66 54 L66 60 L56 60 Z" fill="#e0a85e" stroke="#b97a2e" stroke-width="1.2"/>
    <path d="M28 82 L23 92 M33 83 L32 92" stroke="#ff9f43" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="32" cy="78" rx="10" ry="6.5" fill="#fff" stroke="#bbb" stroke-width="1.2"/><path d="M38 76 Q42 68 40 62" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <circle cx="40" cy="61" r="4" fill="#fff" stroke="#bbb" stroke-width="1"/><path d="M43 60 L49 61.5 L43 63 Z" fill="#ff9f43"/>${rAug(40, 60, 1.1)}`),
  hase: rSvg(`${rWasser(80)}
    <g fill="${rHolz}"><rect x="16" y="14" width="9" height="82" rx="3"/><rect x="75" y="14" width="9" height="82" rx="3"/></g>
    <g fill="${rHolzD}"><rect x="14" y="10" width="13" height="5" rx="2"/><rect x="73" y="10" width="13" height="5" rx="2"/></g>
    <rect x="22" y="54" width="56" height="8" rx="2" fill="#c87941"/><path d="M36 54 L36 62 M50 54 L50 62 M64 54 L64 62" stroke="${rHolzD}" stroke-width="1"/>
    <circle cx="38" cy="46" r="3.5" fill="#fff"/><ellipse cx="46" cy="46" rx="9" ry="7.5" fill="#e9e4dc"/>
    <ellipse cx="51" cy="20" rx="2.8" ry="10" fill="#e9e4dc" transform="rotate(-12 51 30)"/><ellipse cx="59" cy="21" rx="2.8" ry="10" fill="#e9e4dc" transform="rotate(14 59 31)"/>
    <ellipse cx="51" cy="20" rx="1.2" ry="7" fill="#ffb3c1" transform="rotate(-12 51 30)"/><ellipse cx="59" cy="21" rx="1.2" ry="7" fill="#ffb3c1" transform="rotate(14 59 31)"/>
    <circle cx="55" cy="37" r="7.5" fill="#e9e4dc"/>${rAug(57, 35, 1.5)}<circle cx="61.5" cy="38" r="1.3" fill="#ff8fa3"/>
    <ellipse cx="42" cy="53" rx="3" ry="1.6" fill="#d6cfc4"/><ellipse cx="52" cy="53" rx="3" ry="1.6" fill="#d6cfc4"/>`),
  igel: rSvg(`${rWiese()}
    <g fill="#ffd43b">${rStern(38, 12, 5, "#ffd43b")}${rStern(64, 8, 4, "#ffd43b")}${rStern(62, 24, 3, "#ffd43b")}</g>
    <rect x="46" y="8" width="8" height="66" rx="2" fill="#333"/><rect x="46" y="8" width="8" height="9" rx="2" fill="#fff" stroke="#333" stroke-width="1"/>
    <path d="M22 94 L18 84 L24 82 L20 72 L28 72 L26 62 L34 66 L36 56 L42 62 L48 54 L52 62 L58 58 L60 66 L66 64 L66 72 Q78 74 82 86 Q82 94 72 94 Z" fill="#7a4a1e"/>
    <path d="M60 70 Q80 70 84 86 Q84 94 70 94 L56 94 Z" fill="#f1c28d"/>${rAug(70, 80, 1.8)}<circle cx="84" cy="86" r="2.2" fill="#222"/>
    <ellipse cx="54" cy="72" rx="5" ry="4" fill="#f1c28d"/>`),
  jaguar: rSvg(`${rWasser(56)}
    <path d="M26 48 L60 4" stroke="${rHolzD}" stroke-width="3.5" stroke-linecap="round"/><path d="M60 4 L64 4 L64 10" stroke="#666" stroke-width="1.2" fill="none"/>
    <path d="M64 12 L64 70 Q64 92 44 92 Q30 92 26 80 L33 76" fill="none" stroke="#8d99ae" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="64" cy="12" r="3.5" fill="none" stroke="#8d99ae" stroke-width="2.5"/>
    <g transform="translate(80 74)"><ellipse cx="0" cy="0" rx="8" ry="4.5" fill="#ff9f43"/><path d="M8 0 L14 -4 L14 4 Z" fill="#ff9f43"/>${rAug(-4, -1, 1.1)}</g>
    <circle cx="12" cy="34" r="4" fill="#f4b942"/><circle cx="32" cy="34" r="4" fill="#f4b942"/>
    <circle cx="22" cy="44" r="12" fill="#f4b942"/><g fill="#7a4a1e"><circle cx="15" cy="38" r="1.5"/><circle cx="29" cy="38" r="1.5"/><circle cx="13" cy="47" r="1.3"/><circle cx="31" cy="48" r="1.3"/></g>
    <ellipse cx="22" cy="49" rx="6" ry="4.5" fill="#fff3d6"/>${rAug2(18, 26, 42, 1.8)}<path d="M20 47 L24 47 L22 49.5 Z" fill="#7a4a1e"/>`),
  kaenguru: rSvg(`${rWiese()}
    <path d="M28 82 Q14 86 8 96" stroke="#c98a4b" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M40 74 L76 92" stroke="#c98a4b" stroke-width="9" stroke-linecap="round"/><ellipse cx="80" cy="93" rx="8" ry="3.5" fill="#a86f33"/>
    <ellipse cx="28" cy="93" rx="9" ry="3.5" fill="#a86f33"/>
    <rect x="24" y="30" width="20" height="58" rx="10" fill="#d9a066"/><path d="M30 66 Q36 74 42 66" stroke="#b97a2e" stroke-width="2" fill="none"/>
    <path d="M40 46 L72 18" stroke="#d9a066" stroke-width="6" stroke-linecap="round"/><circle cx="73" cy="17" r="3.5" fill="#c98a4b"/>
    <ellipse cx="29" cy="9" rx="3" ry="8" fill="#c98a4b" transform="rotate(-10 29 15)"/><ellipse cx="38" cy="9" rx="3" ry="8" fill="#c98a4b" transform="rotate(12 38 15)"/>
    <circle cx="35" cy="22" r="10" fill="#d9a066"/><ellipse cx="41" cy="26" rx="5" ry="3.5" fill="#f1c28d"/>${rAug(37, 19, 1.7)}<circle cx="45" cy="25" r="1.4" fill="#222"/>
    <path d="M78 36 L78 26 L84 24 L84 34" stroke="#7d55c7" stroke-width="1.8" fill="none"/><circle cx="76" cy="36" r="2.5" fill="#7d55c7"/><circle cx="82" cy="34" r="2.5" fill="#7d55c7"/>
    <path d="M88 52 L88 44" stroke="#4d96ff" stroke-width="1.8"/><circle cx="86" cy="52" r="2.5" fill="#4d96ff"/>`),
  lama: rSvg(`<ellipse cx="55" cy="96" rx="42" ry="3.5" fill="#3cb371"/>
    <path d="M70 56 L70 72 M78 56 L78 72" stroke="#e8dcc4" stroke-width="5" stroke-linecap="round"/>
    <path d="M58 54 Q46 44 36 36" stroke="#e8dcc4" stroke-width="6" stroke-linecap="round"/>
    <path d="M20 34 L44 34 L44 72 L78 72 Q92 74 90 86 L90 94 L20 94 Z" fill="#ffd43b" stroke="#c99a00" stroke-width="3" stroke-linejoin="round"/>
    <rect x="20" y="88" width="70" height="6" fill="#c99a00"/><ellipse cx="32" cy="35" rx="11" ry="3" fill="#c99a00"/>
    <ellipse cx="72" cy="50" rx="15" ry="10" fill="#f3e6cf" stroke="#d8c6a2" stroke-width="1.5"/>
    <path d="M80 48 L84 22" stroke="#f3e6cf" stroke-width="9" stroke-linecap="round"/>
    <path d="M80 14 L79 6 L84 12 Z M88 14 L90 6 L91 13 Z" fill="#e8dcc4"/>
    <ellipse cx="86" cy="18" rx="7" ry="5.5" fill="#f3e6cf"/><ellipse cx="91" cy="20" rx="3" ry="2.4" fill="#e8dcc4"/>${rAug(85, 16, 1.4)}`),
  maeuse: rSvg(`<path d="M2 92 Q50 80 98 92 L98 100 L2 100 Z" fill="#3cb371"/>
    <path d="M6 92 L30 18 L50 58 L70 18 L94 92 Z" fill="#fff" stroke="#9aa3b5" stroke-width="2" stroke-linejoin="round"/>
    <path d="M30 18 L30 92 M70 18 L70 92" stroke="#dfe6f0" stroke-width="1.5"/>
    <path d="M42 62 L58 62 L58 70 L42 70 Z" fill="#ffd43b"/><path d="M42 62 L50 54 L58 62 Z" fill="#ffe680"/><g fill="#e0b800"><circle cx="46" cy="66" r="1.4"/><circle cx="53" cy="65" r="1.2"/></g>
    ${[[16, 70, 1], [84, 70, -1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s} 1)"><path d="M-7 3 Q-14 6 -12 12" stroke="#9aa3b5" stroke-width="1.3" fill="none"/>
      <ellipse cx="0" cy="0" rx="8" ry="5.5" fill="#b8c1cf"/><circle cx="5" cy="-5" r="3" fill="#b8c1cf"/><circle cx="5" cy="-5" r="1.6" fill="#ffb3c1"/>
      <circle cx="8" cy="-1" r="1.2" fill="#222"/><circle cx="11" cy="0.5" r="1.1" fill="#ff8fa3"/></g>`).join("")}`),
  nashorn: rSvg(`${rWiese()}
    <g fill="#c8693f"><rect x="10" y="14" width="18" height="80"/><rect x="72" y="14" width="18" height="80"/></g>
    <g fill="#c8693f"><rect x="8" y="8" width="5" height="8"/><rect x="16.5" y="8" width="5" height="8"/><rect x="25" y="8" width="5" height="8"/><rect x="70" y="8" width="5" height="8"/><rect x="78.5" y="8" width="5" height="8"/><rect x="87" y="8" width="5" height="8"/></g>
    <g stroke="#f3e3d3" stroke-width="1.2"><path d="M10 34 H28 M10 54 H28 M10 74 H28 M72 34 H90 M72 54 H90 M72 74 H90"/></g>
    <path d="M28 16 L72 90" stroke="#4d96ff" stroke-width="9" stroke-linecap="round"/><path d="M28 16 L72 90" stroke="#8cc4ff" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(48 46) rotate(59)"><ellipse cx="0" cy="-8" rx="12" ry="7" fill="#9aa3b5"/><circle cx="11" cy="-10" r="5.5" fill="#9aa3b5"/>
      <path d="M15 -13 L21 -20 L17 -10 Z" fill="#f3e6cf"/><circle cx="8" cy="-14" r="2" fill="#9aa3b5"/>${rAug(12, -11, 1.1)}</g>`),
  otter: rSvg(`${rWasser(58)}
    <circle cx="50" cy="56" r="13" fill="#8b5a2b"/><circle cx="39" cy="46" r="3.5" fill="#8b5a2b"/><circle cx="61" cy="46" r="3.5" fill="#8b5a2b"/>
    <ellipse cx="50" cy="61" rx="7" ry="5" fill="#d9a066"/><ellipse cx="50" cy="58.5" rx="2.6" ry="1.8" fill="#222"/>${rAug2(45, 55, 53, 1.8)}
    <path d="M42 61 L33 59 M42 63 L33 64 M58 61 L67 59 M58 63 L67 64" stroke="#5d3a1a" stroke-width=".8"/>
    <circle cx="50" cy="58" r="29" fill="none" stroke="#ef4f5b" stroke-width="15"/>
    <circle cx="50" cy="58" r="29" fill="none" stroke="#fff" stroke-width="15" stroke-dasharray="15.2 30.4" transform="rotate(-20 50 58)"/>
    <ellipse cx="38" cy="38" rx="5" ry="2.5" fill="#fff" opacity=".45" transform="rotate(-35 38 38)"/>`),
  pinguin: rSvg(`<ellipse cx="50" cy="96" rx="46" ry="3.5" fill="#dfe6f0"/>
    <rect x="22" y="8" width="7" height="86" rx="3" fill="#8d99ae"/><circle cx="25.5" cy="7" r="5" fill="#ffd43b"/>
    <path d="M29 12 L50 12 Q72 12 72 34 Q72 56 50 56 L29 56 Z" fill="#4d96ff"/>
    <g><rect x="80" y="14" width="3" height="5" fill="#ef4f5b" transform="rotate(20 81 16)"/><rect x="90" y="30" width="3" height="5" fill="#ffd43b" transform="rotate(-25 91 32)"/><rect x="84" y="44" width="3" height="5" fill="#3cb371" transform="rotate(40 85 46)"/><circle cx="40" cy="66" r="1.6" fill="#ef4f5b"/></g>
    <ellipse cx="62" cy="95" rx="5" ry="2.5" fill="#ff9f43"/><ellipse cx="76" cy="95" rx="5" ry="2.5" fill="#ff9f43"/>
    <ellipse cx="69" cy="78" rx="13" ry="17" fill="#2b2f3a"/><ellipse cx="69" cy="82" rx="8.5" ry="12" fill="#fff"/>
    <path d="M57 76 Q52 82 56 88" stroke="#2b2f3a" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${rAug2(65, 73, 68, 1.6)}<path d="M66 72 L72 72 L69 76 Z" fill="#ff9f43"/><path d="M63 62 L69 50 L75 62 Z" fill="#ef4f5b"/><circle cx="69" cy="50" r="2" fill="#ffd43b"/>`),
  qualle: rSvg(`<circle cx="46" cy="48" r="38" fill="#cfe8ff" opacity=".45" stroke="#8cc4ff" stroke-width="3"/>
    <path d="M22 30 Q26 18 38 13" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M34 50 Q32 58 36 64 Q40 70 36 76 M42 52 Q40 60 44 66 Q48 72 44 78 M50 52 Q52 60 48 66 Q44 72 48 78" stroke="#ff8fc7" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M56 50 Q60 60 68 70 Q74 76 78 84 Q82 92 88 92" stroke="#ff6fb0" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M26 50 Q26 26 46 26 Q66 26 66 50 Q56 54 46 50 Q36 54 26 50 Z" fill="#ff9fd0"/>${rAug2(40, 52, 40, 1.9)}${rMund(46, 45, 3)}${rBacke(36, 45)}${rBacke(56, 45)}`),
  roboter: rSvg(`${rWiese()}
    <path d="M44 60 L76 90" stroke="#6f7a8e" stroke-width="10" stroke-linecap="round"/><rect x="70" y="88" width="18" height="7" rx="3" fill="#4a5068"/>
    <rect x="16" y="88" width="20" height="7" rx="3" fill="#4a5068"/>
    <path d="M26 6 L26 0" stroke="#6f7a8e" stroke-width="2"/><circle cx="26" cy="3" r="3" fill="#ef4f5b"/>
    <rect x="20" y="8" width="12" height="84" rx="4" fill="#8d99ae"/><g fill="#6f7a8e"><circle cx="26" cy="64" r="2"/><circle cx="26" cy="76" r="2"/></g>
    <path d="M32 10 L52 10 Q74 10 74 33 Q74 56 52 56 L32 56 Z" fill="#b8c1cf" stroke="#6f7a8e" stroke-width="3" stroke-linejoin="round"/>
    <rect x="40" y="20" width="24" height="15" rx="4" fill="#2b3a67"/><circle cx="47" cy="27.5" r="2.6" fill="#7ef0ff"/><circle cx="57" cy="27.5" r="2.6" fill="#7ef0ff"/>
    <g fill="#ffd43b"><circle cx="44" cy="45" r="2.5"/></g><circle cx="52" cy="45" r="2.5" fill="#3cb371"/><circle cx="60" cy="45" r="2.5" fill="#ef4f5b"/>`),
  schlange: rSvg(`<rect x="2" y="2" width="96" height="96" rx="12" fill="#fff6d8"/>
    <path d="M74 22 Q64 10 50 10 Q24 10 24 32 Q24 50 50 54 Q76 58 76 76 Q76 92 50 92 Q32 92 22 82" stroke="#3cb371" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M74 22 Q64 10 50 10 Q24 10 24 32 Q24 50 50 54 Q76 58 76 76 Q76 92 50 92 Q32 92 22 82" stroke="#ffd43b" stroke-width="3" stroke-dasharray="3 9" fill="none" stroke-linecap="round"/>
    <ellipse cx="78" cy="24" rx="9" ry="7" fill="#3cb371"/>${rAug(80, 21, 1.8)}<path d="M86 27 L92 30 M92 30 L95 28 M92 30 L95 33" stroke="#ef4f5b" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M88 52 L88 42 L94 40 L94 50" stroke="#7d55c7" stroke-width="1.8" fill="none"/><circle cx="86" cy="52" r="2.5" fill="#7d55c7"/><circle cx="92" cy="50" r="2.5" fill="#7d55c7"/>
    <path d="M8 60 L8 52" stroke="#4d96ff" stroke-width="1.8"/><circle cx="6" cy="60" r="2.5" fill="#4d96ff"/>`),
  tiger: rSvg(`${rWiese()}
    <rect x="6" y="6" width="88" height="9" rx="3" fill="#c87941"/><path d="M20 6 L20 15 M50 6 L50 15 M80 6 L80 15" stroke="${rHolzD}" stroke-width="1"/>
    <path d="M42 34 L36 18 M58 34 L64 18" stroke="#ff9f43" stroke-width="5" stroke-linecap="round"/>
    <rect x="40" y="34" width="20" height="54" rx="9" fill="#ff9f43"/><ellipse cx="50" cy="56" rx="6" ry="14" fill="#fff3d6"/>
    <path d="M40 44 L46 46 M40 58 L46 60 M40 72 L46 74 M60 44 L54 46 M60 58 L54 60 M60 72 L54 74" stroke="#2b2f3a" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="43" cy="93" rx="6" ry="3" fill="#e07f1f"/><ellipse cx="57" cy="93" rx="6" ry="3" fill="#e07f1f"/>
    <circle cx="41" cy="20" r="3.5" fill="#ff9f43"/><circle cx="59" cy="20" r="3.5" fill="#ff9f43"/>
    <circle cx="50" cy="26" r="9.5" fill="#ff9f43"/><ellipse cx="50" cy="30" rx="5" ry="3.5" fill="#fff3d6"/><path d="M46 18 L48 21 M54 18 L52 21" stroke="#2b2f3a" stroke-width="1.5"/>
    ${rAug2(46, 54, 24, 1.6)}<circle cx="50" cy="28.5" r="1.3" fill="#222"/>`),
  uhu: rSvg(`<g fill="#3cb371"><ellipse cx="22" cy="8" rx="7" ry="4"/><ellipse cx="78" cy="8" rx="7" ry="4"/></g>
    <path d="M22 8 L22 60 Q22 92 50 92 Q78 92 78 60 L78 8" fill="none" stroke="${rHolz}" stroke-width="9" stroke-linecap="round"/>
    <path d="M22 8 L22 60 Q22 92 50 92 Q78 92 78 60 L78 8" fill="none" stroke="#c87941" stroke-width="3" stroke-linecap="round"/>
    <path d="M40 52 L37 42 L45 49 Z M60 52 L63 42 L55 49 Z" fill="#7a4a1e"/>
    <ellipse cx="50" cy="70" rx="13" ry="16" fill="#a0703c"/><ellipse cx="50" cy="75" rx="8" ry="10" fill="#e8c48a"/>
    <path d="M45 72 L47 74 L49 72 M51 76 L53 78 L55 76 M46 79 L48 81 L50 79" stroke="#a0703c" stroke-width="1" fill="none"/>
    <circle cx="44" cy="60" r="5.5" fill="#fff"/><circle cx="56" cy="60" r="5.5" fill="#fff"/>${rAug2(44, 56, 60, 2.8)}<path d="M48 64 L52 64 L50 68 Z" fill="#ff9f43"/>`),
  vogelbaby: rSvg(`<path d="M14 82 Q50 104 86 82 L84 96 Q50 106 16 96 Z" fill="#a0652d"/>
    <path d="M18 86 L32 80 M40 92 L54 86 M62 90 L78 84 M24 94 L38 90" stroke="#7a4a1e" stroke-width="1.5"/>
    <circle cx="50" cy="74" r="21" fill="#b8c1cf"/><path d="M40 54 Q42 46 47 53 Q50 44 53 53 Q58 46 60 54" fill="#b8c1cf"/>
    <ellipse cx="50" cy="82" rx="12" ry="9" fill="#dfe6f0"/>
    <path d="M34 16 L50 58 L66 16 Z" fill="#ef4f5b"/>
    <path d="M43 64 L20 12 Q26 8 34 14 L50 56 Z" fill="#ffb703" stroke="#e09000" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M57 64 L80 12 Q74 8 66 14 L50 56 Z" fill="#ffc933" stroke="#e09000" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="38" cy="74" r="4.5" fill="#fff"/><circle cx="62" cy="74" r="4.5" fill="#fff"/>${rAug2(38, 62, 74, 2.6)}`),
  wolf: rSvg(`<rect x="2" y="2" width="96" height="96" rx="12" fill="#eef3fa"/>
    <path d="M8 22 L28 88 L50 38 L72 88 L92 22" fill="none" stroke="#9aa3b5" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M8 22 L28 88 L50 38 L72 88 L92 22" fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M42 14 L43 3 L48 10 Z M58 14 L57 3 L52 10 Z" fill="#6f7a8e"/>
    <circle cx="50" cy="17" r="9" fill="#8d99ae"/><path d="M44 20 Q50 30 56 20 Q50 23 44 20 Z" fill="#dfe6f0"/>${rAug2(46, 54, 15, 1.5)}<circle cx="50" cy="22" r="1.5" fill="#222"/>`),
  pirat: rSvg(`<path d="M34 34 Q50 30 66 34 L70 52 L30 52 Z" fill="#fff"/><path d="M33 38 L67 38 M32 44 L68 44 M31 50 L69 50" stroke="#ef4f5b" stroke-width="3"/>
    <circle cx="50" cy="20" r="11" fill="#f6c9a0"/>
    <path d="M38 17 Q40 6 50 6 Q60 6 62 17 Z" fill="#ef4f5b"/><g fill="#fff"><circle cx="45" cy="11" r="1.3"/><circle cx="55" cy="11" r="1.3"/></g><path d="M62 14 L68 18 L66 11 Z" fill="#ef4f5b"/>
    ${rAug(46, 21, 1.6)}<circle cx="55" cy="21" r="3" fill="#222"/><path d="M40 18 L58 22" stroke="#222" stroke-width="1"/>${rMund(50, 26, 3)}
    <g stroke-linecap="round"><path d="M28 90 L80 22" stroke="#b8c1cf" stroke-width="6"/><path d="M72 90 L20 22" stroke="#dfe6f0" stroke-width="6"/></g>
    <g stroke="#e0a800" stroke-width="5" stroke-linecap="round"><path d="M22 80 L36 90"/><path d="M64 90 L78 80"/></g>
    <circle cx="27" cy="92" r="4" fill="#f6c9a0"/><circle cx="73" cy="92" r="4" fill="#f6c9a0"/>`),
  yeti: rSvg(`<ellipse cx="50" cy="95" rx="30" ry="4" fill="#dfe6f0"/>
    <path d="M50 94 L50 56" stroke="#8b5a2b" stroke-width="14" stroke-linecap="round"/>
    <path d="M50 60 L20 12 M50 60 L80 12" stroke="#8b5a2b" stroke-width="10" stroke-linecap="round" fill="none"/>
    <g fill="#3cb371"><circle cx="18" cy="10" r="6"/><circle cx="82" cy="10" r="6"/><circle cx="26" cy="16" r="4"/><circle cx="74" cy="16" r="4"/></g>
    <path d="M38 44 L28 34 M62 44 L72 34" stroke="#f3f6fb" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="50" cy="44" rx="13" ry="14" fill="#f3f6fb" stroke="#c9d3e3" stroke-width="1.5"/>
    <ellipse cx="50" cy="40" rx="7.5" ry="6.5" fill="#9fb4d6"/>${rAug2(47, 53, 38, 1.4)}${rMund(50, 42, 2.5)}
    <path d="M40 30 L42 26 L45 30 L48 25 L51 30 L54 25 L57 30 L60 26" stroke="#f3f6fb" stroke-width="2" fill="none"/>`),
  zebra: rSvg(`<rect x="2" y="2" width="96" height="96" rx="12" fill="#a8e6b8"/>
    <path d="M14 34 L86 34 L14 86 L86 86" fill="none" stroke="#5a5f6e" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M14 34 L86 34 L14 86 L86 86" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/>
    <g transform="translate(34 0)"><path d="M-8 27 L12 27 L14 12" stroke="#ef4f5b" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M10 12 L18 12" stroke="#333" stroke-width="2" stroke-linecap="round"/>
      <circle cx="-8" cy="28" r="2.6" fill="#222"/><circle cx="12" cy="28" r="2.6" fill="#222"/>
      <path d="M-4 20 L-4 26 M4 20 L4 26" stroke="#fff" stroke-width="2.5"/><ellipse cx="0" cy="18" rx="8" ry="5" fill="#fff" stroke="#222" stroke-width="1"/>
      <path d="M-4 13.5 L-3 22.5 M0 13 L0 23 M4 13.5 L3 22.5" stroke="#222" stroke-width="1.5"/>
      <path d="M6 15 L12 13 L13 17" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="13" cy="10" r="4" fill="#fff" stroke="#222" stroke-width="1"/><path d="M11 6 L13 2 L14 6" fill="#fff" stroke="#222" stroke-width="1"/>
      <circle cx="14" cy="9.5" r="1" fill="#222"/><path d="M-8 16 Q-12 18 -11 22" stroke="#222" stroke-width="1.5" fill="none"/></g>
    <path d="M56 12 L66 12 M58 18 L70 18 M54 24 L62 24" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`),
  aeffchen: rSvg(`${rWiese()}
    <path d="M14 94 L50 32 L86 94 Z" fill="#ffcf99"/>
    <path d="M14 94 L50 32 L86 94" fill="none" stroke="${rHolz}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M30 68 L70 68" stroke="${rHolzD}" stroke-width="6" stroke-linecap="round"/>
    <path d="M42 94 L50 74 L58 94 Z" fill="#e0a56a"/>
    <circle cx="44" cy="80" r="3" fill="#8b5a2b"/><circle cx="56" cy="80" r="3" fill="#8b5a2b"/><circle cx="50" cy="84" r="7" fill="#8b5a2b"/><ellipse cx="50" cy="86" rx="5" ry="4" fill="#f1c28d"/>${rAug2(47.5, 52.5, 83, 1.2)}
    <path d="M34 22 Q32 30 36 34 M66 22 Q68 30 64 34" stroke="#888" stroke-width="1" fill="none"/>
    <ellipse cx="34" cy="13" rx="8" ry="9.5" fill="#ef4f5b"/><ellipse cx="66" cy="13" rx="8" ry="9.5" fill="#4d96ff"/>
    <ellipse cx="31" cy="9" rx="2" ry="3" fill="#fff" opacity=".5"/><ellipse cx="63" cy="9" rx="2" ry="3" fill="#fff" opacity=".5"/>`),
  oelkaefer: rSvg(`${rWiese()}
    <circle cx="56" cy="64" r="27" fill="none" stroke="#3a3f4b" stroke-width="10"/><circle cx="56" cy="64" r="20" fill="none" stroke="#6f7a8e" stroke-width="2"/>
    <path d="M56 37 L56 44 M56 84 L56 91 M29 64 L36 64 M76 64 L83 64" stroke="#5a5f6e" stroke-width="2"/>
    <g transform="translate(16 84)"><path d="M-8 6 L-12 10 M-2 7 L-3 12 M4 7 L6 12 M8 4 L12 -2 M9 0 L14 -6" stroke="#2b3a67" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="0" cy="0" rx="10" ry="7" fill="#2b3a67"/><ellipse cx="-3" cy="-3" rx="4" ry="2" fill="#7e9cd8" opacity=".6"/>
      <circle cx="9" cy="-3" r="4" fill="#2b3a67"/><path d="M11 -6 Q14 -12 18 -12 M9 -7 Q10 -14 13 -15" stroke="#2b3a67" stroke-width="1.2" fill="none"/>${rAug(10, -4, 1)}</g>
    ${[[38, 14], [66, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#cfe8ff" opacity=".6" stroke="#8cc4ff" stroke-width="1.5"/><circle cx="${x - 3}" cy="${y - 3}" r="2" fill="#fff"/>`).join("")}`),
  fee: rSvg(`<path d="M18 38 L82 38 L82 62 Q82 92 50 92 Q18 92 18 62 Z" fill="#4a5068"/><ellipse cx="50" cy="38" rx="33" ry="6" fill="#6f7a8e"/>
    <ellipse cx="50" cy="38" rx="27" ry="3.5" fill="#7ee08a"/><g fill="#b8f5c0"><circle cx="40" cy="36" r="2"/><circle cx="58" cy="35" r="1.6"/></g>
    <path d="M30 92 L26 98 M70 92 L74 98" stroke="#4a5068" stroke-width="4" stroke-linecap="round"/>
    ${[[34, 14], [66, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#ffd43b" opacity=".3"/><circle cx="${x}" cy="${y}" r="6" fill="#ffd43b"/><circle cx="${x - 2}" cy="${y - 2}" r="1.8" fill="#fff"/>`).join("")}
    <g transform="translate(88 60)"><ellipse cx="-5" cy="-4" rx="5" ry="8" fill="#cfe8ff" opacity=".8"/><ellipse cx="5" cy="-4" rx="5" ry="8" fill="#cfe8ff" opacity=".8"/>
      <path d="M-5 10 L0 -2 L5 10 Z" fill="#ff8fc7"/><circle cx="0" cy="-6" r="4.5" fill="#fde3cf"/><path d="M-4.5 -7 Q0 -13 4.5 -7" fill="#ffd43b"/>${rAug(0, -6, .9)}</g>`),
  zauberer: rSvg(`<path d="M24 92 L24 36 Q24 14 46 14 L70 14 L48 46 Q74 48 74 72 Q74 92 50 92 L42 92" transform="translate(0 0)" fill="none" stroke="#b87333" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 92 L24 36 Q24 14 46 14 L70 14 L48 46 Q74 48 74 72 Q74 92 50 92 L42 92" fill="none" stroke="#f0b27a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M78 66 Q88 62 98 66 L98 100 L78 100 Z" fill="#7d55c7"/>
    <circle cx="88" cy="52" r="7" fill="#fde3cf"/><path d="M81 54 Q82 68 88 70 Q94 68 95 54 Q88 58 81 54 Z" fill="#fff"/>${rAug2(85.5, 90.5, 50, 1.1)}
    <path d="M79 46 L88 22 L97 46 Z" fill="#7d55c7"/>${rStern(88, 36, 3, "#ffd43b")}<ellipse cx="88" cy="46" rx="11" ry="2.5" fill="#5e3ea8"/>`),

  // ---------------- kleine Buchstaben ----------------
  ameise: rSvg(`${rWiese()}
    <path d="M66 46 L66 82 Q66 88 70 90" stroke="#555" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="44" cy="54" r="22" fill="#ef4f5b"/><circle cx="44" cy="54" r="22" fill="none" stroke="#c0392b" stroke-width="2"/>
    <circle cx="44" cy="54" r="11" fill="#ff8a8a"/><circle cx="44" cy="54" r="3.5" fill="#c0392b"/><ellipse cx="36" cy="44" rx="4" ry="3" fill="#fff" opacity=".5"/>
    <path d="M26 82 L20 92 M30 83 L28 93 M38 83 L38 93 M44 83 L46 93 M52 82 L56 92 M56 80 L62 90" stroke="#5d3a1a" stroke-width="1.6" stroke-linecap="round"/>
    <ellipse cx="26" cy="82" rx="7" ry="5.5" fill="#7a4a1e"/><ellipse cx="40" cy="80" rx="6" ry="4.5" fill="#7a4a1e"/><circle cx="54" cy="79" r="5" fill="#7a4a1e"/>
    <path d="M57 75 Q60 68 64 68 M55 74 Q56 67 60 66" stroke="#5d3a1a" stroke-width="1.3" fill="none"/>${rAug(56, 78, 1.2)}`),
  biber: rSvg(`${rWiese()}
    <path d="M26 6 L26 90" stroke="#8b5a2b" stroke-width="8" stroke-linecap="round"/><path d="M26 22 L16 14" stroke="#8b5a2b" stroke-width="3" stroke-linecap="round"/><ellipse cx="14" cy="12" rx="4" ry="2.5" fill="#3cb371"/>
    <circle cx="50" cy="72" r="20" fill="#c87941" stroke="${rHolzD}" stroke-width="4"/>
    <path d="M50 52 L50 92 M30 72 L70 72 M36 58 L64 86 M64 58 L36 86" stroke="${rHolzD}" stroke-width="2"/><circle cx="50" cy="72" r="4" fill="${rHolzD}"/>
    <path d="M30 72 L26 72" stroke="#555" stroke-width="3"/>
    <ellipse cx="88" cy="46" rx="6" ry="12" fill="#6b4220" transform="rotate(20 88 46)"/>
    <ellipse cx="76" cy="38" rx="10" ry="12" fill="#8b5a2b"/><circle cx="72" cy="22" r="9" fill="#8b5a2b"/><circle cx="67" cy="15" r="2.5" fill="#6b4220"/><circle cx="78" cy="15" r="2.5" fill="#6b4220"/>
    ${rAug2(69, 76, 20, 1.4)}<ellipse cx="72" cy="26" rx="4" ry="2.5" fill="#d9a066"/><rect x="70.5" y="27" width="3" height="3.5" fill="#fff" stroke="#ccc" stroke-width=".5"/>`),
  chamaeleon: rSvg(`<path d="M76 30 Q64 16 46 16 Q16 16 16 54 Q16 90 46 90 Q64 90 76 78" fill="#fff6d8" stroke="#4d96ff" stroke-width="12" stroke-linecap="round"/>
    <path d="M76 30 Q64 16 46 16 Q16 16 16 54 Q16 90 46 90 Q64 90 76 78" fill="none" stroke="#8cc4ff" stroke-width="3" stroke-linecap="round"/>
    <path d="M30 70 Q24 58 32 54 Q40 52 40 60 Q40 64 36 64" stroke="#3cb371" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="48" cy="62" rx="14" ry="10" fill="#3cb371"/><path d="M38 56 Q48 50 58 56" stroke="#2e8b57" stroke-width="1.5" fill="none"/>
    <path d="M58 54 L72 52 Q78 56 72 62 L58 64 Z" fill="#5fd38a"/><circle cx="64" cy="55" r="4.5" fill="#5fd38a" stroke="#2e8b57" stroke-width="1"/>${rAug(65, 55, 1.8)}
    <path d="M70 60 Q74 62 77 60" stroke="#2e8b57" stroke-width="1" fill="none"/>
`),
  dachs: rSvg(`${rWiese()}
    <path d="M62 10 L62 92" stroke="#c87941" stroke-width="6" stroke-linecap="round"/><circle cx="62" cy="10" r="5" fill="#ef4f5b"/>
    <rect x="18" y="50" width="38" height="40" rx="5" fill="#ef4f5b"/><ellipse cx="37" cy="50" rx="19" ry="6" fill="#fff6d8" stroke="#c0392b" stroke-width="2"/>
    <path d="M18 56 L28 86 L37 56 L46 86 L56 56" stroke="#ffd43b" stroke-width="2" fill="none"/><path d="M18 86 L56 86" stroke="#c0392b" stroke-width="3"/>
    <ellipse cx="84" cy="80" rx="11" ry="12" fill="#8d99ae"/>
    <circle cx="82" cy="60" r="10" fill="#fff"/><path d="M78 51 Q80 62 76 68 L72 62 Q73 54 78 51 Z M86 51 Q84 62 88 68 L92 62 Q91 54 86 51 Z" fill="#2b2f3a"/>
    ${rAug2(78, 86, 59, 1.2)}<circle cx="82" cy="66" r="1.8" fill="#222"/><path d="M72 76 L66 70" stroke="#8d99ae" stroke-width="4" stroke-linecap="round"/>`),
  elefant: rSvg(`${rWiese()}
    <ellipse cx="88" cy="40" rx="10" ry="16" fill="#8d99ae"/>
    <path d="M24 66 L58 66 Q58 44 40 44 Q22 44 22 66 Q22 88 42 88 Q54 88 60 80 Q68 70 70 56" stroke="#9aa3b5" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M34 62 L34 70 M46 62 L46 70 M30 48 L33 54 M48 82 L45 88" stroke="#7d8696" stroke-width="1.2"/>
    <circle cx="74" cy="40" r="17" fill="#9aa3b5"/>${rAug(70, 36, 2)}<path d="M62 50 Q58 56 62 58" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${rBacke(78, 46)}`),
  flamingo: rSvg(`${rWiese()}
    <path d="M44 88 L44 96 M50 88 L56 80 L50 74" stroke="#e05a8a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <ellipse cx="44" cy="82" rx="18" ry="9" fill="#ff8fb3"/><path d="M30 80 Q40 74 52 80" stroke="#e05a8a" stroke-width="1.5" fill="none"/>
    <path d="M40 78 L40 30 Q40 12 56 12 Q66 12 70 20" stroke="#ff8fb3" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="72" cy="22" r="6.5" fill="#ff8fb3"/>${rAug(73, 20, 1.4)}<path d="M77 22 Q84 24 80 32 L76 26 Z" fill="#2b2f3a"/><path d="M77 22 Q82 23 80 28" fill="#fff6d8"/>
    <rect x="24" y="47" width="34" height="9" rx="4" fill="#ef4f5b"/><path d="M30 47 L30 56 M38 47 L38 56 M46 47 L46 56 M54 47 L54 56" stroke="#fff" stroke-width="2.5"/>
    <path d="M24 49 L18 52 L24 54 M58 49 L64 52 L58 54" stroke="#ef4f5b" stroke-width="2" fill="none"/>`),
  gecko: rSvg(`<rect x="2" y="2" width="96" height="96" rx="12" fill="#f0e2c8"/>
    <g stroke="#e0ccaa" stroke-width="1.5"><path d="M2 26 H98 M2 52 H98 M2 78 H98 M30 2 V26 M70 2 V26 M50 26 V52 M14 52 V78 M86 52 V78 M40 78 V98"/></g>
    <path d="M58 52 L60 76 Q60 92 44 92 Q32 92 30 84" stroke="#3cb371" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M30 40 L18 32 M30 56 L18 64 M58 40 L68 30 M58 56 L66 64" stroke="#3cb371" stroke-width="5" stroke-linecap="round"/>
    <g fill="#5fd38a"><circle cx="16" cy="31" r="3"/><circle cx="16" cy="65" r="3"/><circle cx="70" cy="29" r="3"/><circle cx="68" cy="65" r="3"/></g>
    <circle cx="44" cy="48" r="16" fill="#3cb371"/><g fill="#ffd43b"><circle cx="38" cy="50" r="2.2"/><circle cx="48" cy="56" r="2"/><circle cx="50" cy="44" r="1.8"/></g>
    <ellipse cx="44" cy="26" rx="9" ry="8" fill="#3cb371"/><circle cx="39" cy="22" r="3.8" fill="#fff"/><circle cx="49" cy="22" r="3.8" fill="#fff"/>${rAug2(39, 49, 22, 2)}${rMund(44, 28, 3)}`),
  hund: rSvg(`${rWiese()}
    <path d="M24 8 L24 94" stroke="${rHolz}" stroke-width="7" stroke-linecap="round"/>
    <path d="M24 64 Q24 48 44 48 Q66 48 66 66 L66 94" stroke="${rHolz}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="22" y="44" width="40" height="6" rx="3" fill="#ef4f5b"/><path d="M24 18 L24 36" stroke="#c87941" stroke-width="3"/>
    <path d="M32 36 Q26 30 28 26" stroke="#e0b47c" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="42" cy="36" rx="11" ry="9" fill="#f1c28d"/><ellipse cx="46" cy="42" rx="3.5" ry="2" fill="#e0b47c"/>
    <circle cx="52" cy="22" r="9" fill="#f1c28d"/><ellipse cx="44" cy="22" rx="3.5" ry="7" fill="#a0652d" transform="rotate(15 44 22)"/><ellipse cx="60" cy="22" rx="3.5" ry="7" fill="#a0652d" transform="rotate(-15 60 22)"/>
    ${rAug2(49, 55, 20, 1.5)}<circle cx="52" cy="25" r="1.8" fill="#222"/>${rMund(52, 27, 2)}`),
  insekt: rSvg(`${rWiese()}
    <path d="M47 94 Q49 74 50 56 Q51 74 53 94 Z" fill="#3cb371"/><path d="M40 94 Q38 86 34 82 M60 94 Q62 84 68 80" stroke="#3cb371" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="18" r="11" fill="#ffd43b" opacity=".35"/><circle cx="50" cy="18" r="7" fill="#ffc933"/><g fill="#e0a800"><circle cx="47" cy="16" r="1.2"/><circle cx="52" cy="20" r="1.2"/><circle cx="53" cy="15" r="1"/></g>
    <ellipse cx="44" cy="44" rx="5" ry="7" fill="#fff" opacity=".8" transform="rotate(-25 44 44)"/><ellipse cx="56" cy="44" rx="5" ry="7" fill="#fff" opacity=".8" transform="rotate(25 56 44)"/>
    <ellipse cx="50" cy="51" rx="8" ry="5.5" fill="#ffd43b"/><path d="M47 46 L47 56 M52 46 L52 56" stroke="#2b2f3a" stroke-width="2"/>
    <circle cx="59" cy="49" r="3.5" fill="#2b2f3a"/><circle cx="60" cy="48" r="1" fill="#fff"/>
    <path d="M60 46 Q62 40 66 40 M58 46 Q58 40 61 38" stroke="#2b2f3a" stroke-width="1" fill="none"/>`),
  junge: rSvg(`<rect x="2" y="2" width="96" height="96" rx="12" fill="#eef3fa"/>
    <circle cx="62" cy="14" r="6.5" fill="#fff" stroke="#ffb3c1" stroke-width="2"/><circle cx="60" cy="12" r="2" fill="#fff" opacity=".9"/><path d="M62 4 L62 7.5" stroke="#888" stroke-width="1"/>
    <rect x="56" y="30" width="12" height="5" rx="2" fill="#8d99ae"/>
    <path d="M62 34 L62 74 Q62 92 44 92 Q32 92 28 84" fill="none" stroke="#8d99ae" stroke-width="6" stroke-linecap="round"/>
    <path d="M10 100 L10 74 Q20 66 30 74 L30 100 Z" fill="#4d96ff"/>
    <path d="M28 76 L54 40" stroke="#4d96ff" stroke-width="6" stroke-linecap="round"/><circle cx="56" cy="37" r="4" fill="#f6c9a0"/>
    <circle cx="20" cy="58" r="11" fill="#f6c9a0"/><path d="M9 56 Q10 44 20 44 Q31 44 31 54 Q26 50 20 51 Q14 50 9 56 Z" fill="#8b5a2b"/>
    ${rAug2(16.5, 24, 58, 1.5)}${rMund(20, 63, 3)}${rBacke(14, 62)}${rBacke(26, 62)}`),
  koala: rSvg(`${rWiese()}
    <path d="M30 6 L30 94" stroke="#8b5a2b" stroke-width="9" stroke-linecap="round"/>
    <path d="M32 64 L76 32 M40 70 L78 94" stroke="#8b5a2b" stroke-width="5" stroke-linecap="round"/>
    <g fill="#3cb371"><ellipse cx="78" cy="30" rx="6" ry="3.5" transform="rotate(-30 78 30)"/><ellipse cx="60" cy="40" rx="5" ry="3" transform="rotate(30 60 40)"/><ellipse cx="62" cy="88" rx="5" ry="3" transform="rotate(-30 62 88)"/></g>
    <ellipse cx="34" cy="38" rx="11" ry="13" fill="#9aa3b5"/><path d="M26 32 L36 34 M26 46 L36 44" stroke="#7d8696" stroke-width="4" stroke-linecap="round"/>
    <circle cx="27" cy="12" r="7" fill="#9aa3b5"/><circle cx="47" cy="12" r="7" fill="#9aa3b5"/><circle cx="27" cy="12" r="4" fill="#dfe6f0"/><circle cx="47" cy="12" r="4" fill="#dfe6f0"/>
    <circle cx="37" cy="20" r="11" fill="#9aa3b5"/><ellipse cx="38" cy="22" rx="3.5" ry="4.5" fill="#2b2f3a"/>${rAug2(32, 44, 18, 1.5)}`),
  loewe: rSvg(`${rWiese()}
    <path d="M30 6 L30 96 M30 20 L46 20 M30 36 L46 36 M30 52 L46 52 M30 68 L46 68" stroke="#8d99ae" stroke-width="2.5"/>
    <path d="M50 6 L50 78 Q50 94 70 94" stroke="#4d96ff" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M50 6 L50 78 Q50 94 70 94" stroke="#8cc4ff" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M66 30 L76 30 M68 38 L80 38 M66 46 L74 46" stroke="#ffb703" stroke-width="2" stroke-linecap="round"/>
    <circle cx="52" cy="38" r="13" fill="#e0861f"/><circle cx="52" cy="38" r="8.5" fill="#ffc94d"/>
    ${rAug2(49, 55, 36, 1.4)}<path d="M50 40 L54 40 L52 42 Z" fill="#7a4a1e"/>${rMund(52, 43, 2)}`),
  maulwurf: rSvg(`<rect x="0" y="0" width="100" height="30" fill="#e3f2ff" opacity=".7"/><rect x="0" y="30" width="100" height="70" fill="#a0703c"/>
    <rect x="0" y="27" width="100" height="6" fill="#3cb371"/>
    <path d="M8 98 L8 66 Q8 44 28 44 Q48 44 48 66 L48 98 Z M52 98 L52 66 Q52 44 72 44 Q92 44 92 66 L92 98 Z" fill="#5c3a1a"/>
    <g fill="#8b5a2b"><circle cx="50" cy="40" r="2"/><circle cx="20" cy="38" r="1.6"/><circle cx="84" cy="38" r="1.6"/></g>
    <ellipse cx="26" cy="86" rx="12" ry="9" fill="#2b2f3a"/><circle cx="34" cy="80" r="7" fill="#2b2f3a"/>
    <ellipse cx="40" cy="81" rx="3" ry="2" fill="#ff9fb3"/><path d="M32 88 L36 92 M28 90 L30 94" stroke="#ffb3c1" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="34" cy="77" r="1" fill="#888"/>`),
  nilpferd: rSvg(`${rWiese()}
    <path d="M20 94 L20 64 Q20 32 50 32 Q80 32 80 64 L80 94" stroke="${rHolz}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M20 94 L20 64 Q20 32 50 32 Q80 32 80 64 L80 94" stroke="#c87941" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M34 86 L34 94 M54 86 L54 94" stroke="#9b8fc7" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="44" cy="78" rx="17" ry="11" fill="#9b8fc7"/>
    <circle cx="58" cy="62" r="3" fill="#9b8fc7"/><circle cx="68" cy="62" r="3" fill="#9b8fc7"/>
    <ellipse cx="63" cy="74" rx="11" ry="9" fill="#9b8fc7"/><ellipse cx="66" cy="78" rx="8" ry="6" fill="#b5aad8"/>
    <circle cx="64" cy="77" r="1.2" fill="#5e3ea8"/><circle cx="69" cy="77" r="1.2" fill="#5e3ea8"/>${rAug2(59, 66, 68, 1.4)}`),
  oktopus: rSvg(`<rect x="0" y="0" width="100" height="100" fill="#e3f2ff" opacity=".6"/>
    <circle cx="38" cy="58" r="25" fill="#e0a85e"/><path d="M14 54 Q16 34 38 33 Q60 34 62 54 Q58 64 52 58 Q46 66 38 60 Q30 66 24 58 Q18 64 14 54 Z" fill="#ff8fc7"/>
    <g stroke-width="2.4" stroke-linecap="round"><path d="M26 42 L29 44" stroke="#fff"/><path d="M44 40 L47 38" stroke="#ffd43b"/><path d="M36 48 L38 51" stroke="#4d96ff"/><path d="M50 50 L53 49" stroke="#3cb371"/></g>
    <circle cx="38" cy="58" r="7.5" fill="#eaf4ff"/>
    <path d="M72 50 Q60 52 52 58 Q44 60 40 58" stroke="#a07de0" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M72 58 Q70 72 76 80 M78 60 Q80 74 86 82 M84 56 Q92 66 94 76" stroke="#a07de0" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="80" cy="40" rx="15" ry="16" fill="#a07de0"/>${rAug2(75, 85, 40, 2)}${rMund(80, 47, 3)}`),
  panda: rSvg(`${rWiese()}
    <path d="M38 64 L38 90" stroke="#666" stroke-width="2"/>
    <circle cx="58" cy="62" r="20" fill="#ef4f5b"/><ellipse cx="51" cy="54" rx="5" ry="7" fill="#fff" opacity=".35"/><path d="M38 62 L36 60 L36 64 Z" fill="#c0392b"/>
    <ellipse cx="20" cy="84" rx="11" ry="10" fill="#fff" stroke="#ddd" stroke-width="1"/><path d="M28 80 L36 86" stroke="#2b2f3a" stroke-width="5" stroke-linecap="round"/>
    <circle cx="12" cy="58" r="4" fill="#2b2f3a"/><circle cx="28" cy="58" r="4" fill="#2b2f3a"/>
    <circle cx="20" cy="66" r="10" fill="#fff" stroke="#ddd" stroke-width="1"/><ellipse cx="16" cy="65" rx="3" ry="3.6" fill="#2b2f3a"/><ellipse cx="24" cy="65" rx="3" ry="3.6" fill="#2b2f3a"/>
    <circle cx="16.5" cy="64.5" r="1" fill="#fff"/><circle cx="24.5" cy="64.5" r="1" fill="#fff"/><circle cx="20" cy="70" r="1.5" fill="#2b2f3a"/>`),
  quokka: rSvg(`${rWiese()}
    <path d="M62 40 L62 94" stroke="#6b4220" stroke-width="7" stroke-linecap="round"/>
    <circle cx="40" cy="40" r="22" fill="#4a5068"/><circle cx="40" cy="40" r="17" fill="#2b2f3a"/>
    <ellipse cx="40" cy="40" rx="10" ry="8" fill="#fff"/><circle cx="42" cy="41" r="4.5" fill="#ffc933"/>
    <ellipse cx="82" cy="80" rx="11" ry="13" fill="#b07a48"/><ellipse cx="82" cy="83" rx="6" ry="8" fill="#d9a066"/>
    <path d="M72 74 L65 70" stroke="#b07a48" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="74" cy="52" r="4" fill="#b07a48"/><circle cx="90" cy="52" r="4" fill="#b07a48"/>
    <circle cx="82" cy="60" r="10" fill="#b07a48"/><ellipse cx="82" cy="64" rx="5" ry="3.5" fill="#d9a066"/>${rAug2(78, 86, 58, 1.5)}<circle cx="82" cy="62.5" r="1.4" fill="#222"/>${rMund(82, 65, 3)}`),
  reh: rSvg(`${rWiese()}
    <path d="M34 94 L34 58" stroke="#2e8b57" stroke-width="4" stroke-linecap="round"/>
    <path d="M34 66 Q34 46 54 46 Q64 46 70 52 Q60 60 48 58 Q38 60 34 66 Z" fill="#3cb371"/><path d="M36 62 Q50 50 66 52" stroke="#2e8b57" stroke-width="1.2" fill="none"/>
    <path d="M70 80 L70 94 M86 80 L86 94" stroke="#a86f33" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="78" cy="76" rx="13" ry="8" fill="#c98a4b"/><g fill="#fff"><circle cx="74" cy="73" r="1.4"/><circle cx="80" cy="71" r="1.2"/><circle cx="84" cy="75" r="1.2"/></g>
    <path d="M68 72 L64 60" stroke="#c98a4b" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="58" cy="50" rx="3" ry="6" fill="#c98a4b" transform="rotate(-40 58 50)"/><ellipse cx="70" cy="50" rx="3" ry="6" fill="#c98a4b" transform="rotate(40 70 50)"/>
    <ellipse cx="62" cy="58" rx="7" ry="6" fill="#c98a4b"/><ellipse cx="57" cy="61" rx="3.5" ry="2.6" fill="#e8c48a"/><circle cx="55" cy="60.5" r="1.3" fill="#222"/>${rAug(62, 56, 1.4)}`),
  spinne: rSvg(`<path d="M84 0 L84 10" stroke="#888" stroke-width="1"/>
    <g stroke="#2b2f3a" stroke-width="1.5" fill="none" stroke-linecap="round"><path d="M80 14 L72 8 M80 17 L71 17 M80 20 L72 26 M81 22 L76 30 M88 14 L96 8 M88 17 L97 17 M88 20 L96 26 M87 22 L92 30"/></g>
    <circle cx="84" cy="18" r="6.5" fill="#2b2f3a"/>${rAug2(82, 86.5, 17, 1.3)}
    <ellipse cx="48" cy="84" rx="44" ry="12" fill="#fff" stroke="#c9d3e3" stroke-width="2"/><ellipse cx="48" cy="82" rx="32" ry="7" fill="#eef3fa"/>
    <path d="M66 26 Q58 16 46 16 Q28 16 28 32 Q28 46 48 48 Q68 50 68 66 Q68 82 48 82 Q34 82 26 74" stroke="#ffc933" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M66 26 Q58 16 46 16 Q28 16 28 32 Q28 46 48 48 Q68 50 68 66 Q68 82 48 82 Q34 82 26 74" stroke="#ffe680" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  taucher: rSvg(`<rect x="0" y="0" width="100" height="100" fill="#8cc4ff"/><rect x="0" y="88" width="100" height="12" fill="#e8d5b5"/>
    <g fill="#fff" opacity=".8"><circle cx="76" cy="14" r="2.5"/><circle cx="80" cy="8" r="1.8"/><circle cx="74" cy="4" r="1.3"/></g>
    <circle cx="44" cy="12" r="5" fill="none" stroke="#5a5f6e" stroke-width="3"/>
    <path d="M44 17 L44 76 Q44 90 60 90 Q68 90 72 84" stroke="#5a5f6e" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M28 34 L60 34" stroke="#5a5f6e" stroke-width="6" stroke-linecap="round"/>
    <path d="M70 100 L70 70 Q80 60 92 70 L92 100 Z" fill="#2b2f3a"/>
    <circle cx="81" cy="48" r="10" fill="#f6c9a0"/><path d="M71 46 Q72 36 81 36 Q90 36 91 46 Z" fill="#2b2f3a"/>
    <rect x="73" y="43" width="16" height="9" rx="4" fill="#bde3ff" stroke="#ffd43b" stroke-width="2"/>${rAug2(78, 84, 47.5, 1.3)}
    <path d="M92 44 L94 30" stroke="#ff9f43" stroke-width="3" stroke-linecap="round"/>`),
  kapitaen: rSvg(`<rect x="0" y="0" width="100" height="100" fill="#e3f2ff" opacity=".6"/>${rWasser(82)}
    <path d="M24 34 L24 62 Q24 86 46 86 Q68 86 68 62" stroke="#8d99ae" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M68 34 L68 94" stroke="#8d99ae" stroke-width="8" stroke-linecap="round"/>
    <path d="M24 34 L24 62 Q24 86 46 86 Q68 86 68 62 M68 34 L68 94" stroke="#dfe6f0" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M70 34 L96 34" stroke="#f6c9a0" stroke-width="5" stroke-linecap="round"/>
    <path d="M74 52 L74 46 Q84 40 94 46 L94 52 Z" fill="#2b3a67"/>
    <circle cx="84" cy="24" r="9" fill="#f6c9a0"/><path d="M76 28 Q84 38 92 28 Q84 31 76 28 Z" fill="#fff"/>
    <path d="M74 18 Q84 6 94 18 Z" fill="#fff" stroke="#ccc" stroke-width="1"/><rect x="73" y="17" width="22" height="4" rx="2" fill="#2b2f3a"/><circle cx="84" cy="13" r="1.8" fill="#ffd43b"/>
    ${rAug2(81, 87, 23, 1.3)}`),
  vampir: rSvg(`<ellipse cx="50" cy="92" rx="40" ry="6" fill="#fff" stroke="#c9d3e3" stroke-width="2"/>
    <path d="M24 34 L47 88 M76 34 L53 88" stroke="#e0a800" stroke-width="10" stroke-linecap="round"/>
    <path d="M24 34 L47 88 M76 34 L53 88" stroke="#ffd43b" stroke-width="7" stroke-linecap="round"/>
    <path d="M34 34 L50 26 L66 34 L62 40 L50 36 L38 40 Z" fill="#c0392b"/>
    <circle cx="50" cy="18" r="11" fill="#e6f5e0"/><path d="M39 16 Q40 6 50 6 Q60 6 61 16 L56 12 L50 18 L44 12 Z" fill="#2b2f3a"/>
    ${rAug2(46, 54, 18, 1.5)}<path d="M45 23 Q50 28 55 23" stroke="#222" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M47 24 L48 26.5 L49 24.5 M51 24.5 L52 26.5 L53 24" fill="#fff" stroke="#fff" stroke-width=".8"/>
    ${rBacke(42, 22)}${rBacke(58, 22)}`),
  wachtel: rSvg(`<ellipse cx="50" cy="95" rx="40" ry="4" fill="#e8c48a"/>
    <path d="M44 40 L44 34 M56 40 L56 34" stroke="#ffd43b" stroke-width="0"/>
    <circle cx="50" cy="48" r="14" fill="#ffd43b"/><path d="M48 33 Q50 28 52 33" stroke="#ffd43b" stroke-width="2" fill="none"/>${rAug2(45, 55, 46, 1.6)}<path d="M48 51 L52 51 L50 54 Z" fill="#ff9f43"/>
    <path d="M16 50 L30 80 L50 58 L70 80 L84 50 Q86 96 50 96 Q14 96 16 50 Z" fill="#fff6e6" stroke="#d8c6a2" stroke-width="2" stroke-linejoin="round"/>
    <g fill="#c9a77a"><circle cx="30" cy="88" r="1.8"/><circle cx="50" cy="86" r="1.5"/><circle cx="70" cy="89" r="1.8"/><circle cx="40" cy="78" r="1.3"/><circle cx="62" cy="78" r="1.3"/></g>
    <g transform="translate(16 18)"><ellipse cx="0" cy="0" rx="10" ry="8" fill="#a0703c"/><g fill="#e8c48a"><circle cx="-4" cy="-1" r="1.2"/><circle cx="2" cy="2" r="1.2"/><circle cx="-1" cy="4" r="1"/></g>
      <circle cx="8" cy="-6" r="5" fill="#a0703c"/><path d="M8 -11 Q9 -17 13 -16" stroke="#5c3a1a" stroke-width="1.5" fill="none"/>${rAug(9, -7, 1)}<path d="M13 -6 L16 -5 L13 -4 Z" fill="#5c3a1a"/></g>`),
  drache: rSvg(`${rWiese()}
    <path d="M58 94 L58 50" stroke="${rHolzD}" stroke-width="5" stroke-linecap="round"/>
    <g stroke-linecap="round"><path d="M34 18 L82 78" stroke="${rHolz}" stroke-width="6"/><path d="M82 18 L34 78" stroke="#c87941" stroke-width="6"/></g>
    <g fill="#fff" stroke="#c9d3e3" stroke-width="1"><path d="M38 23 L50 14 L54 28 Z"/><path d="M78 23 L86 36 L72 36 Z"/><path d="M78 73 L66 82 L62 68 Z"/><path d="M38 73 L30 60 L44 60 Z"/></g>
    <circle cx="58" cy="48" r="4" fill="#ef4f5b"/>
    <path d="M10 76 Q4 66 12 62 Q14 70 18 72 Z" fill="#7ee08a"/><path d="M20 70 Q26 60 30 66 Q26 70 24 76 Z" fill="#5fd38a"/>
    <ellipse cx="18" cy="84" rx="11" ry="9" fill="#3cb371"/><ellipse cx="18" cy="87" rx="6" ry="5" fill="#c8f0d2"/>
    <path d="M14 66 L12 60 L17 64 M22 66 L24 60 L19 64" fill="#ffd43b" stroke="#ffd43b" stroke-width="1"/>
    <circle cx="18" cy="70" r="7" fill="#3cb371"/>${rAug2(15.5, 21, 69, 1.3)}${rMund(18, 73, 2)}
    <path d="M28 88 Q36 92 34 84" stroke="#3cb371" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  yak: rSvg(`<rect x="2" y="2" width="96" height="96" rx="12" fill="#a8e6b8"/>
    <path d="M22 10 L52 58 M80 10 L52 58 L30 96" stroke="#4d96ff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22 10 L52 58 M80 10 L52 58 L30 96" stroke="#8cc4ff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M70 92 L70 84 M86 92 L86 84" stroke="#5c3a1a" stroke-width="4" stroke-linecap="round"/>
    <path d="M64 86 Q62 70 76 68 Q92 68 92 80 Q92 90 88 88 L64 88 Z" fill="#7a4a1e"/>
    <path d="M62 66 Q56 60 58 56 M74 66 Q80 60 78 56" stroke="#f3e6cf" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M60 66 Q68 62 76 66 L74 80 Q68 84 62 80 Z" fill="#8b5a2b"/><ellipse cx="68" cy="78" rx="5" ry="3" fill="#a0703c"/>${rAug2(64.5, 71.5, 72, 1.3)}`),
  ziege: rSvg(`<path d="M0 100 L0 60 L30 30 L50 50 L72 22 L100 56 L100 100 Z" fill="#b8c1cf"/><path d="M72 22 L80 32 L72 30 L66 30 Z" fill="#fff"/>
    <path d="M22 40 L78 40 L22 86 L78 86" stroke="#e8c48a" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M30 34 L30 26 M42 34 L42 26" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path d="M30 34 L31 39 M42 34 L43 39" stroke="#d6d6d6" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="36" cy="24" rx="11" ry="7" fill="#fff" stroke="#d6d6d6" stroke-width="1"/>
    <path d="M47 16 Q44 8 49 5 M51 15 Q50 7 55 5" stroke="#a0703c" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="50" cy="18" rx="5.5" ry="6.5" fill="#fff" stroke="#d6d6d6" stroke-width="1"/><path d="M50 24 L49 30 L52 25" fill="#fff" stroke="#d6d6d6" stroke-width="1"/>${rAug(51, 16, 1.2)}
    <path d="M26 20 L22 16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
  apfel: rSvg(`${rWiese()}
    <path d="M72 50 L72 94" stroke="#8b5a2b" stroke-width="6" stroke-linecap="round"/>
    <path d="M40 60 Q40 56 44 54" stroke="#6b4220" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M43 55 Q52 48 56 54 Q48 58 43 55 Z" fill="#3cb371"/>
    <path d="M40 62 Q30 56 24 64 Q16 74 24 86 Q30 96 40 92 Q50 96 56 86 Q64 74 56 64 Q50 56 40 62 Z" fill="#ef4f5b"/><ellipse cx="30" cy="70" rx="3.5" ry="5" fill="#fff" opacity=".45"/>
    ${[[38, 22], [62, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#ffd43b" opacity=".35"/><ellipse cx="${x - 3}" cy="${y - 4}" rx="3" ry="2" fill="#dfe6f0"/><ellipse cx="${x + 3}" cy="${y - 4}" rx="3" ry="2" fill="#dfe6f0"/><circle cx="${x}" cy="${y}" r="3.5" fill="#ffd43b"/>`).join("")}`),
  eule: rSvg(`${rWiese()}
    <circle cx="54" cy="66" r="24" fill="#4d96ff" stroke="#2f6fd0" stroke-width="3"/><circle cx="54" cy="66" r="17" fill="none" stroke="#2f6fd0" stroke-width="1.5"/>
    <g fill="#2f6fd0"><circle cx="49" cy="61" r="3"/><circle cx="59" cy="61" r="3"/><circle cx="49" cy="71" r="3"/><circle cx="59" cy="71" r="3"/></g>
    ${[[40, 22], [66, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#f3d9ff" stroke="#c9a0e0" stroke-width="1.5"/><circle cx="${x + 1.5}" cy="${y + 1.5}" r="2.5" fill="#e2b8f5"/><circle cx="${x - 2}" cy="${y - 2}" r="1.8" fill="#fff"/>`).join("")}
    <g fill="#ffd43b" opacity=".8"><circle cx="34" cy="12" r="1.2"/><circle cx="72" cy="12" r="1.2"/><circle cx="53" cy="16" r="1"/></g>
    <path d="M8 76 L10 68 L14 74 M24 76 L22 68 L18 74" fill="#a0703c"/>
    <ellipse cx="16" cy="84" rx="10" ry="12" fill="#a0703c"/><ellipse cx="16" cy="88" rx="6" ry="7" fill="#e8c48a"/>
    <circle cx="12" cy="78" r="4" fill="#fff"/><circle cx="20" cy="78" r="4" fill="#fff"/>${rAug2(12, 20, 78, 2)}<path d="M14.5 82 L17.5 82 L16 85 Z" fill="#ff9f43"/>`),
  fisch: rSvg(`<g fill="#4d96ff"><path d="M36 4 Q29 15 36 20 Q43 15 36 4 Z"/><path d="M64 4 Q57 15 64 20 Q71 15 64 4 Z"/></g>
    <path d="M70 82 L74 94" stroke="#8d99ae" stroke-width="5" stroke-linecap="round"/>
    <path d="M12 46 L88 46 L82 76 Q80 84 70 84 L30 84 Q20 84 18 76 Z" fill="#fff" stroke="#8d99ae" stroke-width="3" stroke-linejoin="round"/>
    <rect x="8" y="42" width="84" height="7" rx="3.5" fill="#dfe6f0" stroke="#8d99ae" stroke-width="2"/>
    <rect x="16" y="50" width="68" height="8" fill="#8cc4ff" opacity=".7"/>
    <g transform="translate(52 36) rotate(60)"><path d="M-10 0 L-17 -6 L-17 6 Z" fill="#ff9f43"/><ellipse cx="0" cy="0" rx="11" ry="6" fill="#ff9f43"/>
      <path d="M-2 -6 L3 -10 L5 -5 Z" fill="#ff7f11"/>${rAug(5, -1.5, 1.3)}</g>
    <g fill="#fff" stroke="#8cc4ff" stroke-width="1"><circle cx="40" cy="44" r="3"/><circle cx="62" cy="43" r="2.5"/></g>`),
  kuenstler: rSvg(`<rect x="2" y="2" width="96" height="96" rx="12" fill="#fff6d8"/>
    <path d="M22 92 L22 32 Q22 12 42 12 Q60 12 60 28 Q60 44 44 47 Q66 50 66 70 Q66 92 44 92 L37 92" stroke="#ff5fa2" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22 92 L22 32 Q22 12 42 12 Q60 12 60 28 Q60 44 44 47 Q66 50 66 70 Q66 92 44 92 L37 92" stroke="#ffd0e6" stroke-width="2" stroke-dasharray="1.5 2.5" fill="none" stroke-linecap="round"/>
    <path d="M74 100 L74 82 Q84 74 94 82 L94 100 Z" fill="#3cb371"/><path d="M82 80 L84 88 L86 80" fill="#fff"/>
    <path d="M76 86 L66 72" stroke="#3cb371" stroke-width="5" stroke-linecap="round"/><circle cx="65" cy="71" r="3.5" fill="#f6c9a0"/>
    <circle cx="84" cy="64" r="9" fill="#f6c9a0"/><ellipse cx="82" cy="55" rx="11" ry="4" fill="#ef4f5b"/><circle cx="84" cy="51" r="1.8" fill="#ef4f5b"/>
    ${rAug2(81, 87, 64, 1.3)}${rMund(84, 68, 2.5)}`),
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
  S: {"st": ["M80 24 Q70 10 50 10 Q20 10 20 35 Q20 56 50 60 Q80 64 80 86 Q80 110 50 110 Q28 110 18 94"], "h": {"kopf": "M80 24 Q70 10 50 10", "schwanz": "M50 110 Q28 110 18 94", "obenbogen": "M80 24 Q70 10 50 10 Q20 10 20 35 Q20 56 50 60", "untenbogen": "M50 60 Q80 64 80 86 Q80 110 50 110 Q28 110 18 94"}},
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
  l: {"st": ["M46 10 L46 96 Q46 110 60 110"], "h": {"unten": "M46 94 Q46 110 60 110"}},
  m: {"st": ["M16 50 L16 110", "M16 72 Q16 50 33 50 Q50 50 50 70 L50 110", "M50 72 Q50 50 67 50 Q84 50 84 70 L84 110"], "h": {"hoecker": "M16 72 Q16 50 33 50 Q50 50 50 70 M50 72 Q50 50 67 50 Q84 50 84 70", "beine": "M16 72 L16 110 M50 72 L50 110 M84 72 L84 110", "wand": "M50 70 L50 110"}},
  n: {"st": ["M28 50 L28 110", "M28 74 Q28 50 50 50 Q72 50 72 72 L72 110"], "h": {"bogen": "M28 74 Q28 50 50 50 Q72 50 72 72", "beine": "M28 74 L28 110 M72 72 L72 110"}},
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
  z: {"st": ["M26 50 L74 50 L26 110 L74 110"], "h": {"kurven": "M60 50 L74 50 L66 62 M34 98 L26 110 L40 110", "o": "M26 50 L74 50", "schraeg": "M74 50 L26 110", "u": "M26 110 L74 110"}},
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
