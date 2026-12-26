// =====================================================================================
//  Buchstaben-Geschichten: Texte und Bilder zu jedem Buchstaben
//  Gemeinsam für die Entdeckungsreise („Buchstaben ausmalen“) und das ABC-Abenteuer
//  („Buchstaben entdecken“: Knöpfe „So ist er gebaut“ und „Ausmalen“).
// =====================================================================================
//
//  SO ÄNDERN SIE TEXTE UND BILDER (nur im ersten Teil, BUCHSTABEN_GESCHICHTEN):
//
//    A: { bild: "gross-A.webp", text: [
//      ["Der Affe übt den Spagat.", "alles"],
//      ["Damit seine Knie nicht einknicken, klemmt er einen Stock zwischen die Beine.", "2"],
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
//          3. (freiwillig) ein Geräusch statt Sprache, z. B. ["Törööö!", "alles", "elefant"]: Der Text steht in der
//             Sprechblase, Emil spricht ihn aber nicht – es spielt  web\audio\geraeusche\elefant.mp3.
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
  A: { bild: "gross-A.webp", text: [   // leuchten kann: Striche 1–2
    ["Der Affe übt den Spagat.", "alles"],
    ["Er stellt seine Beine ganz weit auseinander: oben eng, unten breit, wie ein spitzes Zelt.", "1"],
    ["Damit seine Knie nicht einknicken, klemmt er einen Stock zwischen die Beine.", "2"],
    ["Geschafft!", "alles"],
  ] },
  B: { bild: "gross-B.webp", text: [   // leuchten kann: Striche 1–3
    ["Der Bär hat zwei dicke Honigtöpfe gefunden.", "2 3"],
    ["Er stapelt sie übereinander und bindet sie an einen langen Stock.", "1"],
    ["Links der Stock,", "1"],
    ["rechts zwei runde Bäuche voller Honig.", "2 3"],
    ["Mmmh!", "alles"],
  ] },
  C: { bild: "gross-C.webp", text: [   // leuchten kann: Strich 1, gestrichelt: biss
    ["Der Clown hat einen riesigen runden Keks gebacken.", "alles"],
    ["Er hat so großen Hunger, dass er rechts ein großes Stück abbeißt.", "biss"],
    ["Mampf!", "biss", "mampf"],
    ["Jetzt ist der Keks rechts offen.", "biss"],
  ] },
  D: { bild: "gross-D.webp", text: [   // leuchten kann: Striche 1–2
    ["Der Delfin springt oben an einem geraden Holzpfahl ab.", "1"],
    ["Er macht rechts einen großen runden Bogen und landet unten wieder am Pfahl.", "2"],
    ["Platsch!", "alles", "platsch"],
  ] },
  E: { bild: "gross-E.webp", text: [   // leuchten kann: Striche 1–4
    ["Das Eichhörnchen baut sich einen Kletterbaum.", "alles"],
    ["An einen geraden Stamm", "1"],
    ["steckt es drei Äste: oben, in der Mitte und unten.", "2 3 4"],
    ["Alle zeigen nach rechts.", "2 3 4"],
    ["Hui, jetzt wird geturnt!", "alles"],
  ] },
  F: { bild: "gross-F.webp", text: [   // leuchten kann: Striche 1–3
    ["Der Fuchs zeigt seinen Freunden den Weg.", "alles"],
    ["An einen hohen Pfosten", "1"],
    ["nagelt er zwei Schilder: eins ganz oben, eins in der Mitte.", "2 3"],
    ["Beide zeigen nach rechts.", "2 3"],
    ["Da lang!", "alles"],
  ] },
  G: { bild: "gross-G.webp", text: [   // leuchten kann: Striche 1–2, gestrichelt: offen
    ["Die Gans watschelt einmal rund um den Teich.", "1"],
    ["Kurz bevor sie wieder am Anfang ist, sieht sie ein Stück Brot.", "offen"],
    ["Schnell biegt sie nach innen ab.", "2"],
    ["Schnapp!", "alles"],
  ] },
  H: { bild: "gross-H.webp", text: [   // leuchten kann: Striche 1–3
    ["Der Hase baut eine Brücke.", "alles"],
    ["Er stellt zwei hohe Pfosten auf", "1 2"],
    ["und legt in der Mitte ein Brett dazwischen.", "3"],
    ["Hopp, hopp, hopp, schon hoppelt er drüber!", "alles"],
  ] },
  I: { bild: "gross-I.webp", text: [   // leuchten kann: Strich 1
    ["Der Igel will zaubern lernen.", "nichts"],
    ["Er hält seinen langen Zauberstab ganz gerade nach oben.", "1"],
    ["Simsalabim!", "alles"],
    ["Nichts passiert.", "nichts"],
    ["Aber der Stab steht schön gerade!", "1"],
  ] },
  J: { bild: "gross-J.webp", text: [   // leuchten kann: Strich 1, Teile: oben, unten
    ["Der Jaguar geht angeln.", "alles"],
    ["Sein Haken hängt gerade nach unten.", "oben"],
    ["Am Ende ist er nach links gebogen.", "unten"],
    ["Ob ein Fisch anbeißt?", "nichts"],
    ["Zapp!", "alles"],
  ] },
  K: { bild: "gross-K.webp", text: [   // leuchten kann: Striche 1–3
    ["Das Känguru tanzt.", "alles"],
    ["Es steht ganz gerade.", "1"],
    ["Einen Arm streckt es schräg nach rechts oben,", "2"],
    ["ein Bein schräg nach rechts unten.", "3"],
    ["Tadaa!", "alles"],
  ] },
  L: { bild: "gross-L.webp", text: [   // leuchten kann: Strich 1, Teile: schaft, spitze
    ["Das Lama zieht einen riesigen Gummistiefel an.", "alles"],
    ["Der Stiefel geht ganz hoch hinauf.", "schaft"],
    ["Unten zeigt die Spitze nach rechts.", "spitze"],
    ["Matsch, matsch, ab in die Pfütze!", "alles"],
  ] },
  M: { bild: "gross-M.webp", text: [   // leuchten kann: Strich 1, Teile: gipfel, tal
    ["Zwei Mäuse falten aus Papier zwei spitze Berge.", "gipfel"],
    ["Zwischen den Bergen ist ein tiefes Tal.", "tal"],
    ["Da verstecken sie ihren Käse.", "tal"],
    ["Pssst!", "alles"],
  ] },
  N: { bild: "gross-N.webp", text: [   // leuchten kann: Strich 1, Teile: tuerme, rutsche
    ["Das Nashorn baut eine Rutsche zwischen zwei Türmen.", "tuerme"],
    ["Es klettert auf den linken Turm und rutscht schräg hinunter bis ganz unten an den rechten Turm.", "rutsche"],
    ["Wuuusch!", "alles", "wusch"],
  ] },
  O: { bild: "gross-O.webp", text: [   // leuchten kann: Strich 1, gestrichelt: loch
    ["Der Otter findet einen großen, runden Schwimmreifen.", "alles"],
    ["Er steckt den Kopf durch das Loch in der Mitte.", "loch"],
    ["Kuckuck!", "alles"],
  ] },
  P: { bild: "gross-P.webp", text: [   // leuchten kann: Striche 1–2
    ["Der Pinguin feiert ein Fest.", "nichts"],
    ["Er bastelt eine runde Fahne", "2"],
    ["und hängt sie ganz oben rechts an eine lange Stange.", "1"],
    ["Party!", "alles"],
  ] },
  Q: { bild: "gross-Q.webp", text: [   // leuchten kann: Striche 1–2
    ["Die Qualle pustet eine riesige runde Seifenblase.", "1"],
    ["Unten rechts guckt ein kleiner Arm aus der Blase heraus.", "2"],
    ["Kitzel, kitzel!", "alles"],
  ] },
  R: { bild: "gross-R.webp", text: [   // leuchten kann: Striche 1–3
    ["Der Roboter hat einen langen, geraden Rücken", "1"],
    ["und oben einen runden Bauch.", "2"],
    ["Jetzt streckt er ein Bein schräg nach rechts unten.", "3"],
    ["Piep, piep, los geht's!", "alles"],
  ] },
  S: { bild: "gross-S.webp", text: [   // leuchten kann: Strich 1, Teile: kopf, schwanz, obenbogen, untenbogen
    ["Die Schlange tanzt zu ihrer Lieblingsmusik.", "alles"],
    ["Oben biegt sie sich nach links,", "obenbogen"],
    ["unten nach rechts.", "untenbogen"],
    ["Ssssss!", "alles", "zischen"],
  ] },
  T: { bild: "gross-T.webp", text: [   // leuchten kann: Striche 1–2
    ["Der Tiger balanciert ein langes Brett auf dem Kopf.", "1"],
    ["Er macht sich ganz groß und gerade.", "2"],
    ["Bloß nicht wackeln!", "alles"],
  ] },
  U: { bild: "gross-U.webp", text: [   // leuchten kann: Strich 1, Teile: unten, gestrichelt: offen
    ["Der Uhu baut sich eine Schaukel.", "alles"],
    ["Unten ist sie rund,", "unten"],
    ["oben ist sie offen.", "offen"],
    ["Hin und her, hin und her!", "alles"],
  ] },
  V: { bild: "gross-V.webp", text: [   // leuchten kann: Strich 1, Teile: spitze, gestrichelt: oben
    ["Das Vogelbaby hat Hunger.", "nichts"],
    ["Es reißt seinen Schnabel weit auf und schaut nach oben.", "alles"],
    ["Unten spitz,", "spitze"],
    ["oben weit offen.", "oben"],
    ["Futter, bitte!", "alles"],
  ] },
  W: { bild: "gross-W.webp", text: [   // leuchten kann: Strich 1, Teile: tief, hoch
    ["Der Wolf faltet einen langen Papierstreifen: runter, rauf, runter, rauf.", "alles"],
    ["So entstehen zwei spitze Täler nebeneinander.", "tief"],
    ["Fertig!", "alles"],
  ] },
  X: { bild: "gross-X.webp", text: [   // leuchten kann: Striche 1–2, Teile: mitte
    ["Der Pirat hat zwei Schwerter gefunden.", "1 2"],
    ["Er hält sie so, dass sie sich genau in der Mitte kreuzen.", "mitte"],
    ["Klirr!", "alles", "klirr"],
  ] },
  Y: { bild: "gross-Y.webp", text: [   // leuchten kann: Striche 1–2, Teile: stamm, aeste
    ["Der Yeti findet einen lustigen Baum.", "alles"],
    ["Der Stamm ist gerade,", "stamm"],
    ["oben teilt er sich in zwei Äste.", "aeste"],
    ["Der Yeti setzt sich genau in die Mitte.", "alles"],
    ["Gemütlich!", "alles"],
  ] },
  Z: { bild: "gross-Z.webp", text: [   // leuchten kann: Strich 1, Teile: o, schraeg, u
    ["Das Zebra flitzt mit dem Roller los:", "alles"],
    ["erst nach rechts,", "o"],
    ["dann schräg nach links unten,", "schraeg"],
    ["dann wieder nach rechts.", "u"],
    ["Zack, zack, zack!", "alles"],
  ] },
  "Ä": { bild: "gross-AE.webp", text: [   // leuchten kann: Striche 1–4
    ["Das Äffchen baut ein spitzes Zelt aus zwei Stangen", "1"],
    ["und einem kleinen Brett.", "2"],
    ["Über dem Zelt fliegen zwei kleine Luftballons.", "3 4"],
    ["Juhu!", "alles"],
  ] },
  "Ö": { bild: "gross-OE.webp", text: [   // leuchten kann: Striche 1–3
    ["Der Ölkäfer rollt einen großen runden Reifen vor sich her.", "1"],
    ["Über dem Reifen schweben zwei kleine Seifenblasen.", "2 3"],
    ["Plopp, plopp!", "2 3", "plopp"],
  ] },
  "Ü": { bild: "gross-UE.webp", text: [   // leuchten kann: Striche 1–3
    ["Die kleine Fee biegt einen Zauberkessel: unten rund, oben offen.", "1"],
    ["Über dem Kessel leuchten zwei Zauberkugeln.", "2 3"],
    ["Hokuspokus!", "alles"],
  ] },

  // ---------------- kleine Buchstaben ----------------
  a: { bild: "klein-a.webp", text: [   // leuchten kann: Striche 1–2
    ["Die kleine Ameise trägt ein riesiges Jojo auf dem Rücken.", "1"],
    ["Rechts hängt ein kurzes Stück Schnur herunter.", "2"],
    ["Unten ist es ein bisschen nach rechts gebogen.", "2"],
    ["Ganz schön schwer!", "alles"],
  ] },
  b: { bild: "klein-b.webp", text: [   // leuchten kann: Striche 1–2
    ["Der Biber hat einen langen Ast gefunden.", "1"],
    ["Unten rechts macht er ein rundes Rad dran.", "2"],
    ["Jetzt kann er den Ast hinter sich herziehen.", "alles"],
    ["Rumpel, rumpel!", "alles"],
  ] },
  c: { bild: "klein-c.webp", text: [   // leuchten kann: Strich 1, gestrichelt: offen
    ["Das Chamäleon kuschelt sich in sein rundes Bett.", "alles"],
    ["Rechts lässt es ein Loch frei.", "offen"],
    ["So kann es hinausgucken.", "offen"],
    ["Guten Morgen!", "alles"],
  ] },
  d: { bild: "klein-d.webp", text: [   // leuchten kann: Striche 1–2
    ["Der Dachs macht Musik.", "nichts"],
    ["Links steht seine runde Trommel,", "1"],
    ["rechts ein langer Stock, der hoch hinauf ragt.", "2"],
    ["Bumm, bumm!", "alles", "trommel"],
  ] },
  e: { bild: "klein-e.webp", text: [   // leuchten kann: Strich 1, Teile: innen
    ["Der kleine Elefant rollt seinen Rüssel zu einer Schnecke zusammen.", "alles"],
    ["In der Mitte ist ein gerader Strich,", "innen"],
    ["rechts unten bleibt der Rüssel offen.", "alles"],
    ["Törööö!", "alles", "elefant"],
  ] },
  f: { bild: "klein-f.webp", text: [   // leuchten kann: Striche 1–2, Teile: bogen
    ["Der Flamingo beugt seinen langen Hals nach rechts.", "bogen"],
    ["Ihm ist kalt!", "nichts"],
    ["Darum trägt er einen Schal.", "2"],
    ["Ein Ende zeigt nach links, eins nach rechts.", "2"],
    ["Brrr!", "alles", "zaehneklappern"],
  ] },
  g: { bild: "klein-g.webp", text: [   // leuchten kann: Striche 1–2, Teile: schwanz, kringel
    ["Der Gecko klebt mit seinem runden Bauch an der Wand.", "1"],
    ["Rechts hängt sein langer Schwanz herunter.", "schwanz"],
    ["Unten ringelt er sich nach links.", "kringel"],
    ["Gut festhalten!", "alles"],
  ] },
  h: { bild: "klein-h.webp", text: [   // leuchten kann: Striche 1–2
    ["Der Hund baut sich einen Stuhl.", "alles"],
    ["Links ist eine hohe Lehne,", "1"],
    ["rechts ein runder Bogen als Bein.", "2"],
    ["Hinsetzen, wuff, wie gemütlich!", "alles"],
  ] },
  i: { bild: "klein-i.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein kleines Insekt balanciert auf einem kurzen Grashalm.", "1"],
    ["Direkt über dem Halm schwebt eine kleine gelbe Kugel.", "2"],
    ["Hatschi!", "alles", "hatschi"],
  ] },
  j: { bild: "klein-j.webp", text: [   // leuchten kann: Striche 1–2
    ["Der Junge hat einen langen Haken gefunden.", "1"],
    ["Unten ist der Haken nach links gebogen.", "1"],
    ["Genau darüber hängt eine kleine runde Perle.", "2"],
    ["Wie schön sie glitzert!", "2"],
  ] },
  k: { bild: "klein-k.webp", text: [   // leuchten kann: Striche 1–3
    ["Der Koala klettert an einem geraden Baumstamm hoch.", "1"],
    ["Rechts wachsen zwei schräge Zweige:", "2 3"],
    ["einer nach oben,", "2"],
    ["einer nach unten.", "3"],
    ["Lecker Blätter!", "alles"],
  ] },
  l: { bild: "klein-l.webp", text: [   // leuchten kann: Strich 1, Teile: unten
    ["Der Löwe saust eine hohe, steile Rutsche hinunter.", "alles"],
    ["Ganz unten macht die Rutsche einen kleinen Bogen nach rechts.", "unten"],
    ["So landet er ganz weich.", "unten"],
    ["Juhuuu!", "alles"],
  ] },
  m: { bild: "klein-m.webp", text: [   // leuchten kann: Striche 1–3, Teile: hoecker, beine, wand
    ["Der Maulwurf gräbt zwei runde Tunnel direkt nebeneinander.", "hoecker"],
    ["Links ist eine gerade Wand,", "1"],
    ["und in der Mitte teilen sich die Tunnel eine Wand.", "wand"],
    ["Buddel, buddel!", "alles"],
  ] },
  n: { bild: "klein-n.webp", text: [   // leuchten kann: Striche 1–2, Teile: bogen, beine
    ["Das Nilpferd baut sich ein kleines Versteck.", "alles"],
    ["Es biegt ein Brett oben schön rund.", "bogen"],
    ["Links und rechts steht das Brett auf dem Boden.", "beine"],
    ["Passt das Nilpferd da hinein?", "alles"],
  ] },
  o: { bild: "klein-o.webp", text: [   // leuchten kann: Strich 1, gestrichelt: loch
    ["Der Oktopus findet einen leckeren Donut.", "alles"],
    ["Neugierig steckt er einen Arm durch das Loch in der Mitte.", "loch"],
    ["Mmmh!", "alles"],
  ] },
  p: { bild: "klein-p.webp", text: [   // leuchten kann: Striche 1–2
    ["Der Panda hat einen runden Luftballon.", "2"],
    ["Links hängt die lange Schnur gerade nach unten.", "1"],
    ["Den Ballon will er verschenken.", "alles"],
    ["Für dich!", "alles"],
  ] },
  q: { bild: "klein-q.webp", text: [   // leuchten kann: Striche 1–2
    ["Das Quokka hat eine runde Pfanne gefunden.", "1"],
    ["Die Pfanne ist oben links,", "1"],
    ["der lange Griff zeigt rechts gerade nach unten.", "2"],
    ["Brutzel, brutzel!", "alles", "brutzel"],
  ] },
  r: { bild: "klein-r.webp", text: [   // leuchten kann: Striche 1–2
    ["Das Reh findet eine kleine Pflanze.", "alles"],
    ["Sie hat einen kurzen geraden Stängel.", "1"],
    ["Oben wächst ein kleines Blatt nach rechts.", "2"],
    ["Mjam!", "alles"],
  ] },
  s: { bild: "klein-s.webp", text: [   // leuchten kann: Strich 1, Teile: oben, unten
    ["Die Spinne hat eine lange Nudel gefunden.", "alles"],
    ["Sie legt sie in zwei Kurven auf den Teller:", "alles"],
    ["oben nach links,", "oben"],
    ["unten nach rechts.", "unten"],
    ["Schlürf!", "alles", "schluerf"],
  ] },
  t: { bild: "klein-t.webp", text: [   // leuchten kann: Striche 1–2, Teile: stange, fuss
    ["Der Taucher findet einen lustigen Anker.", "alles"],
    ["Oben hat er zwei kleine Arme.", "2"],
    ["Ganz unten ist er nach rechts gebogen.", "fuss"],
    ["Blubb, blubb!", "alles", "blubb"],
  ] },
  u: { bild: "klein-u.webp", text: [   // leuchten kann: Striche 1–2, Teile: fuss
    ["Der U-Boot-Kapitän biegt ein kleines Rohr unten rund.", "1"],
    ["Rechts lässt er ein kurzes Stück gerade nach unten stehen.", "fuss"],
    ["Ahoi!", "alles"],
  ] },
  v: { bild: "klein-v.webp", text: [   // leuchten kann: Strich 1, Teile: spitzen, unten
    ["Der Vampir hat zwei lange Pommes.", "alles"],
    ["Unten berühren sie sich,", "unten"],
    ["oben gehen sie auseinander.", "spitzen"],
    ["Mampf, das ist ein lieber Vampir!", "alles"],
  ] },
  w: { bild: "klein-w.webp", text: [   // leuchten kann: Strich 1, Teile: spitzen
    ["Aus dem Ei der Wachtel schlüpft ein Küken.", "nichts"],
    ["Knacks!", "alles", "knacks"],
    ["Der Rand der Eierschale hat zwei Spitzen, die nach unten zeigen.", "spitzen"],
    ["Piep!", "alles", "piep"],
  ] },
  x: { bild: "klein-x.webp", text: [   // leuchten kann: Striche 1–2, Teile: mitte
    ["Der kleine Drache baut eine Windmühle.", "nichts"],
    ["Er legt zwei Stäbe so übereinander,", "1 2"],
    ["dass sie sich in der Mitte kreuzen.", "mitte"],
    ["Er pustet, und die Mühle dreht sich!", "alles"],
  ] },
  y: { bild: "klein-y.webp", text: [   // leuchten kann: Striche 1–2, Teile: arme, schwanz
    ["Zwei kleine Bäche fließen zusammen.", "arme"],
    ["Als ein langer Bach fließen sie schräg nach links unten weiter.", "schwanz"],
    ["Das Yak trinkt daraus.", "alles"],
    ["Schlabber!", "alles", "schlabber"],
  ] },
  z: { bild: "klein-z.webp", text: [   // leuchten kann: Strich 1, Teile: kurven, o, schraeg, u
    ["Die Ziege hüpft über einen schmalen Bergweg:", "alles"],
    ["erst nach rechts,", "o"],
    ["dann schräg nach links unten,", "schraeg"],
    ["dann wieder nach rechts.", "u"],
    ["Mäh!", "alles", "maeh"],
  ] },
  "ä": { bild: "klein-ae.webp", text: [   // leuchten kann: Striche 1–4
    ["Ein kleiner Apfel rollt einen Hügel hinunter.", "2"],
    ["Hoppla, sein eigener Stiel bremst ihn!", "1"],
    ["Über ihm tanzen zwei Glühwürmchen.", "3 4"],
  ] },
  "ö": { bild: "klein-oe.webp", text: [   // leuchten kann: Striche 1–3
    ["Die kleine Eule findet einen runden Knopf.", "1"],
    ["Über dem Knopf schweben zwei kleine Perlen.", "2 3"],
    ["Huch, wie geht das denn?", "alles"],
  ] },
  "ü": { bild: "klein-ue.webp", text: [   // leuchten kann: Striche 1–4, Teile: fuss
    ["Platsch!", "nichts", "platsch"],
    ["Ein kleiner Fisch springt in eine runde Badewanne.", "1"],
    ["Rechts hat sie ein kurzes Füßchen.", "fuss"],
    ["Zwei Wassertropfen spritzen nach oben.", "3 4"],
  ] },
  "ß": { bild: "klein-ss.webp", text: [   // leuchten kann: Strich 1, Teile: hals, bauch
    ["Der kleine Künstler biegt einen langen Draht.", "alles"],
    ["Oben macht er einen kleinen Bogen nach rechts,", "hals"],
    ["darunter einen großen runden Bauch.", "bauch"],
    ["Fertig ist das Kunstwerk!", "alles"],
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
  // Hier können eigene Zeichnungen ergänzt werden (Name: rSvg(`…`)). Die Bilder der Geschichten sind Bilddateien im Ordner buchstaben-bilder.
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
  return [k, { ...BUCHSTABEN_STRICHE[k], p: g.bild, dreh: g.dreh, d: (g.text || []).map(([t, r, ton]) => [t, rMalRefs(r), ton]) }];
}));
// Bild als HTML: eigene Zeichnung, Bilddatei oder Emoji
function rMalBildHTML(def) {
  const p = String(def.p || "");
  if (BUCHSTABEN_BILDER[p]) return BUCHSTABEN_BILDER[p];
  if (/\.(png|jpe?g|svg|webp|gif)$/i.test(p)) return `<img class="rmdatei" src="buchstaben-bilder/${encodeURIComponent(p)}" alt="">`;
  return `<span class="dreh" style="--dreh:${def.dreh || 0}deg">${p}</span>`;
}
