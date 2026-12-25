// =====================================================================================
//  Buchstaben-Geschichten: Texte und Bilder zu jedem Buchstaben
//  Gemeinsam für die Entdeckungsreise („Buchstaben ausmalen“) und das ABC-Abenteuer
//  („Buchstaben entdecken“: Knöpfe „So ist er gebaut“ und „Ausmalen“).
// =====================================================================================
//
//  SO ÄNDERN SIE TEXTE UND BILDER (nur im ersten Teil, BUCHSTABEN_GESCHICHTEN):
//
//    A: { bild: "gross-A.webp", text: [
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
  A: { bild: "gross-A.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein Affe versucht, einen Spagat zu machen.", "1"],
    ["Damit seine Knie nicht einknicken, klemmt er sich einen Stock zwischen die Knie.", "2"],
  ] },
  B: { bild: "gross-B.webp", text: [   // leuchten kann: Striche 1–3
    ["Ein Bär hat zwei riesige Honigtöpfe gefunden.", "2 3"],
    ["Er stapelt sie übereinander und bindet sie links an einen langen Stock.", "1"],
  ] },
  C: { bild: "gross-C.webp", text: [   // leuchten kann: Strich 1, gestrichelt: biss
    ["Ein Clown hat einen riesigen runden Keks gebacken.", "alles"],
    ["Weil er so hungrig ist, beißt er auf der rechten Seite ein großes Stück heraus.", "biss"],
  ] },
  D: { bild: "gross-D.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein Delfin springt in einem großen Bogen aus dem Wasser und taucht wieder ein.", "2"],
    ["Links neben ihm ragt ein gerader Holzpfahl aus dem Wasser.", "1"],
  ] },
  E: { bild: "gross-E.webp", text: [   // leuchten kann: Striche 1–4
    ["Ein Eichhörnchen baut ein Klettergerüst", "alles"],
    ["aus einem Baumstamm", "1"],
    ["und drei Ästen.", "2 3 4"],
    ["Alle drei Äste zeigen nach rechts.", "2 3 4"],
  ] },
  F: { bild: "gross-F.webp", text: [   // leuchten kann: Striche 1–3
    ["Ein Fuchs möchte seinen Freunden den Weg zeigen.", "alles"],
    ["Er befestigt zwei Schilder", "2 3"],
    ["an einem hohen Pfosten,", "1"],
    ["die beide nach rechts zeigen.", "2 3"],
  ] },
  G: { bild: "gross-G.webp", text: [   // leuchten kann: Striche 1–2, gestrichelt: offen
    ["Eine Gans möchte einen Teich umrunden.", "1"],
    ["Kurz bevor sie wieder am Anfang ankommt,", "offen"],
    ["biegt sie nach innen ab, um ein Stück Brot zu holen.", "2"],
  ] },
  H: { bild: "gross-H.webp", text: [   // leuchten kann: Striche 1–3
    ["Ein Hase hoppelt fröhlich über eine kleine Holzbrücke.", "alles"],
    ["Zwei hohe Holzpfosten", "1 2"],
    ["sind in der Mitte durch ein Brett verbunden.", "3"],
  ] },
  I: { bild: "gross-I.webp", text: [   // leuchten kann: Strich 1
    ["Ein Igel möchte zaubern lernen.", "alles"],
    ["Stolz hält er seinen langen Zauberstab ganz gerade in die Luft.", "1"],
  ] },
  J: { bild: "gross-J.webp", text: [   // leuchten kann: Strich 1, Teile: oben, unten
    ["Ein Jaguar angelt mit einem riesigen Angelhaken.", "alles"],
    ["Der Haken hängt gerade nach unten", "oben"],
    ["und biegt sich am Ende nach links.", "unten"],
  ] },
  K: { bild: "gross-K.webp", text: [   // leuchten kann: Striche 1–3
    ["Ein Känguru übt einen lustigen Tanz.", "alles"],
    ["Es macht seinen Rücken ganz gerade", "1"],
    ["und streckt einen Arm nach rechts oben", "2"],
    ["und ein Bein nach rechts unten.", "3"],
  ] },
  L: { bild: "gross-L.webp", text: [   // leuchten kann: Strich 1, Teile: schaft, spitze
    ["Ein Lama zieht einen riesigen Gummistiefel an.", "alles"],
    ["Der Stiefel reicht weit nach oben", "schaft"],
    ["und seine Spitze zeigt nach rechts.", "spitze"],
  ] },
  M: { bild: "gross-M.webp", text: [   // leuchten kann: Strich 1, Teile: gipfel, tal
    ["Zwei Mäuse bauen aus Papier zwei spitze Berge.", "gipfel"],
    ["Zwischen den Bergen entsteht ein tiefes Tal, in dem sie ihren Käse verstecken.", "tal"],
  ] },
  N: { bild: "gross-N.webp", text: [   // leuchten kann: Strich 1, Teile: tuerme, rutsche
    ["Ein Nashorn baut eine Rutsche zwischen zwei hohen Türmen.", "tuerme"],
    ["Vom linken Turm rutscht es bis zum Fuß des rechten Turms hinunter.", "rutsche"],
  ] },
  O: { bild: "gross-O.webp", text: [   // leuchten kann: Strich 1, gestrichelt: loch
    ["Ein Otter hat einen riesigen Schwimmreifen gefunden.", "alles"],
    ["Er steckt seinen Kopf durch das runde Loch in der Mitte.", "loch"],
  ] },
  P: { bild: "gross-P.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein Pinguin veranstaltet ein Fest und bastelt eine runde Fahne.", "2"],
    ["Er befestigt sie ganz oben rechts an einer langen Stange.", "1"],
  ] },
  Q: { bild: "gross-Q.webp", text: [   // leuchten kann: Striche 1–2
    ["Eine Qualle pustet eine riesige Seifenblase.", "1"],
    ["Unten rechts schaut ein kurzer Fangarm aus der Blase heraus.", "2"],
  ] },
  R: { bild: "gross-R.webp", text: [   // leuchten kann: Striche 1–3
    ["Ein Roboter hat einen langen geraden Rücken", "1"],
    ["und einen runden Bauch ganz oben.", "2"],
    ["Jetzt streckt er ein Bein schräg nach rechts unten aus, um loszumarschieren.", "3"],
  ] },
  S: { bild: "gross-S.webp", text: [   // leuchten kann: Strich 1, Teile: kopf, schwanz, obenbogen, untenbogen
    ["Eine Schlange tanzt zu ihrer Lieblingsmusik.", "alles"],
    ["Dabei biegt sie ihren Körper oben nach links", "obenbogen"],
    ["und unten nach rechts.", "untenbogen"],
  ] },
  T: { bild: "gross-T.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein Tiger balanciert ein langes Brett auf seinem Kopf.", "1"],
    ["Dabei macht er sich ganz groß und gerade, damit das Brett nicht herunterfällt.", "2"],
  ] },
  U: { bild: "gross-U.webp", text: [   // leuchten kann: Strich 1, Teile: unten, gestrichelt: offen
    ["Ein Uhu baut sich eine gemütliche Schaukel.", "alles"],
    ["Dafür biegt er ein langes Stück Holz unten rund", "unten"],
    ["und lässt es oben offen.", "offen"],
  ] },
  V: { bild: "gross-V.webp", text: [   // leuchten kann: Strich 1, Teile: spitze, gestrichelt: oben
    ["Ein Vogelbaby öffnet seinen Schnabel ganz weit und schaut nach oben.", "alles"],
    ["Es wartet darauf, gefüttert zu werden.", "oben"],
  ] },
  W: { bild: "gross-W.webp", text: [   // leuchten kann: Strich 1, Teile: tief, hoch
    ["Ein Wolf faltet einen langen Papierstreifen.", "alles"],
    ["Er faltet ihn so, dass zwei spitze Täler nebeneinander entstehen.", "tief"],
  ] },
  X: { bild: "gross-X.webp", text: [   // leuchten kann: Striche 1–2, Teile: mitte
    ["Ein Pirat hat zwei Schwerter gefunden.", "1 2"],
    ["Er hält sie so vor sich, dass sie sich genau in der Mitte kreuzen.", "mitte"],
  ] },
  Y: { bild: "gross-Y.webp", text: [   // leuchten kann: Striche 1–2, Teile: stamm, aeste
    ["Ein Yeti findet einen besonderen Baum.", "alles"],
    ["Sein Stamm", "stamm"],
    ["teilt sich oben in zwei große Äste, auf die sich der Yeti setzen kann.", "aeste"],
  ] },
  Z: { bild: "gross-Z.webp", text: [   // leuchten kann: Strich 1, Teile: o, schraeg, u
    ["Ein Zebra rast mit seinem Roller über eine Straße.", "alles"],
    ["Es fährt erst nach rechts,", "o"],
    ["dann schräg nach links unten", "schraeg"],
    ["und wieder nach rechts.", "u"],
  ] },
  "Ä": { bild: "gross-AE.webp", text: [   // leuchten kann: Striche 1–4
    ["Ein Äffchen baut aus zwei Stangen", "1"],
    ["und einem kleinen Brett ein spitzes Zelt.", "2"],
    ["Über dem Zelt schweben zwei kleine Luftballons.", "3 4"],
  ] },
  "Ö": { bild: "gross-OE.webp", text: [   // leuchten kann: Striche 1–3
    ["Ein Ölkäfer rollt in unserer Fantasie einen großen runden Reifen vor sich her.", "1"],
    ["Über dem Reifen schweben zwei kleine Seifenblasen.", "2 3"],
  ] },
  "Ü": { bild: "gross-UE.webp", text: [   // leuchten kann: Striche 1–3
    ["Eine kleine Fee hat einen Zauberkessel gebogen, der oben offen und unten rund ist.", "1"],
    ["Über ihm schweben zwei leuchtende Zauberkugeln.", "2 3"],
  ] },

  // ---------------- kleine Buchstaben ----------------
  a: { bild: "klein-a.webp", text: [   // leuchten kann: Striche 1–2
    ["Eine kleine Ameise schleppt ein riesiges Jojo auf ihrem Rücken.", "1"],
    ["Die Schnur hängt rechts ein kleines Stück herunter und biegt sich am Ende leicht nach rechts.", "2"],
  ] },
  b: { bild: "klein-b.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein Biber hat einen langen Ast gefunden.", "1"],
    ["Unten rechts befestigt er ein rundes Holzrad, damit er den Ast leichter transportieren kann.", "2"],
  ] },
  c: { bild: "klein-c.webp", text: [   // leuchten kann: Strich 1, gestrichelt: offen
    ["Ein Chamäleon kuschelt sich in sein rundes Bett.", "alles"],
    ["Auf der rechten Seite lässt es eine Öffnung frei, damit es hinausschauen kann.", "offen"],
  ] },
  d: { bild: "klein-d.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein Dachs möchte Musik machen.", "alles"],
    ["Er stellt seine runde Trommel links neben einen langen Trommelstock,", "1"],
    ["der gerade nach oben ragt.", "2"],
  ] },
  e: { bild: "klein-e.webp", text: [   // leuchten kann: Strich 1, Teile: innen
    ["Ein kleiner Elefant sitzt fröhlich auf der Wiese.", "nichts"],
    ["Er streckt seinen Rüssel aus und rollt ihn zu einer Schnecke zusammen.", "alles"],
    ["In der Mitte macht der Rüssel einen geraden Strich,", "innen"],
    ["und rechts unten bleibt die Rundung offen.", "alles"],
  ] },
  f: { bild: "klein-f.webp", text: [   // leuchten kann: Striche 1–2, Teile: bogen
    ["Ein Flamingo beugt seinen langen Hals nach rechts.", "bogen"],
    ["Weil ihm kalt ist, trägt er einen Schal, dessen Enden links und rechts abstehen.", "2"],
  ] },
  g: { bild: "klein-g.webp", text: [   // leuchten kann: Striche 1–2, Teile: schwanz, kringel
    ["Ein Gecko hält sich mit seinem runden Körper an einer Wand fest.", "1"],
    ["Sein langer Schwanz hängt rechts herunter", "schwanz"],
    ["und kringelt sich unten nach links.", "kringel"],
  ] },
  h: { bild: "klein-h.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein Hund baut sich einen gemütlichen Stuhl.", "alles"],
    ["Links bekommt der Stuhl eine hohe Rückenlehne", "1"],
    ["und rechts ein rund gebogenes Bein.", "2"],
  ] },
  i: { bild: "klein-i.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein kleines Insekt balanciert auf einem kurzen Grashalm.", "1"],
    ["Direkt über dem Halm schwebt eine runde Pollenkugel.", "2"],
  ] },
  j: { bild: "klein-j.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein kleiner Junge hat einen langen Haken gefunden.", "1"],
    ["Unten ist der Haken nach links gebogen, und dort hält der Junge ihn gut fest.", "1"],
    ["Über dem Haken schwebt eine kleine runde Perle.", "2"],
  ] },
  k: { bild: "klein-k.webp", text: [   // leuchten kann: Striche 1–3
    ["Ein Koala klettert an einem geraden Baumstamm hinauf.", "1"],
    ["Rechts wachsen zwei schräge Zweige,", "2 3"],
    ["einer nach oben", "2"],
    ["und einer nach unten.", "3"],
  ] },
  l: { bild: "klein-l.webp", text: [   // leuchten kann: Strich 1, Teile: unten
    ["Ein Löwe saust eine steile Rutschbahn hinunter.", "alles"],
    ["Ganz unten macht die Rutsche einen kleinen Bogen nach rechts, damit er sanft landen kann.", "unten"],
  ] },
  m: { bild: "klein-m.webp", text: [   // leuchten kann: Striche 1–3, Teile: hoecker, beine, wand
    ["Ein Maulwurf baut zwei runde Tunnel direkt nebeneinander.", "hoecker"],
    ["Die beiden Tunnel teilen sich in der Mitte eine Wand.", "wand"],
  ] },
  n: { bild: "klein-n.webp", text: [   // leuchten kann: Striche 1–2, Teile: bogen, beine
    ["Ein Nilpferd baut sich aus einem gebogenen Brett ein kleines Versteck.", "alles"],
    ["Das Brett steht links und rechts auf dem Boden", "beine"],
    ["und ist oben schön rund.", "bogen"],
  ] },
  o: { bild: "klein-o.webp", text: [   // leuchten kann: Strich 1, gestrichelt: loch
    ["Ein Oktopus hat einen leckeren Donut gefunden.", "alles"],
    ["Er steckt neugierig einen seiner Arme durch das Loch in der Mitte.", "loch"],
  ] },
  p: { bild: "klein-p.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein Panda möchte einen Luftballon verschenken.", "2"],
    ["Er bindet die lange Schnur links an den runden Ballon und lässt sie gerade nach unten hängen.", "1"],
  ] },
  q: { bild: "klein-q.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein Quokka findet eine runde Bratpfanne.", "alles"],
    ["Es hält sie so, dass die Pfanne oben links sitzt", "1"],
    ["und ihr langer Griff rechts nach unten zeigt.", "2"],
  ] },
  r: { bild: "klein-r.webp", text: [   // leuchten kann: Striche 1–2
    ["Ein Reh entdeckt eine kleine Pflanze.", "alles"],
    ["Aus ihrem kurzen geraden Stängel", "1"],
    ["wächst oben ein kleines, nach rechts gebogenes Blatt.", "2"],
  ] },
  s: { bild: "klein-s.webp", text: [   // leuchten kann: Strich 1, Teile: oben, unten
    ["Eine Spinne hat eine lange Nudel gefunden.", "alles"],
    ["Sie legt die Nudel in zwei lustige Kurven,", "oben"],
    ["damit sie besser auf ihren Teller passt.", "unten"],
  ] },
  t: { bild: "klein-t.webp", text: [   // leuchten kann: Striche 1–2, Teile: stange, fuss
    ["Ein Taucher hat einen besonderen Anker gefunden.", "alles"],
    ["Er hat zwei kleine Arme weiter oben", "2"],
    ["und biegt sich ganz unten nach rechts.", "fuss"],
  ] },
  u: { bild: "klein-u.webp", text: [   // leuchten kann: Striche 1–2, Teile: fuss
    ["Ein U-Boot-Kapitän biegt ein kleines Rohr zu einem runden Bogen.", "1"],
    ["Rechts lässt er ein kurzes Stück gerade nach unten stehen.", "fuss"],
  ] },
  v: { bild: "klein-v.webp", text: [   // leuchten kann: Strich 1, Teile: spitzen, unten
    ["Ein Vampir hat zwei lange Pommes auf seinem Teller.", "alles"],
    ["Er legt sie so zusammen, dass sie sich unten berühren", "unten"],
    ["und oben auseinanderstehen.", "spitzen"],
  ] },
  w: { bild: "klein-w.webp", text: [   // leuchten kann: Strich 1, Teile: spitzen
    ["Eine Wachtel hat ein Ei ausgebrütet, aus dem gerade ein Küken schlüpft.", "alles"],
    ["Der gezackte Rand der leeren Eierschale hat zwei Spitzen, die nach unten zeigen.", "spitzen"],
  ] },
  x: { bild: "klein-x.webp", text: [   // leuchten kann: Striche 1–2, Teile: mitte
    ["Ein kleiner Drache baut eine Windmühle.", "alles"],
    ["Er legt zwei Holzstäbchen übereinander,", "1 2"],
    ["sodass sie sich genau in der Mitte kreuzen.", "mitte"],
  ] },
  y: { bild: "klein-y.webp", text: [   // leuchten kann: Striche 1–2, Teile: arme, schwanz
    ["Ein Yak lässt zwei kleine Bäche zusammenfließen.", "arme"],
    ["Gemeinsam fließen sie als ein langer Bach schräg nach links unten weiter.", "schwanz"],
  ] },
  z: { bild: "klein-z.webp", text: [   // leuchten kann: Strich 1, Teile: kurven, o, schraeg, u
    ["Eine Ziege hüpft über einen schmalen Bergweg.", "alles"],
    ["Der Weg führt erst nach rechts,", "o"],
    ["dann schräg nach links unten", "schraeg"],
    ["und wieder nach rechts.", "u"],
  ] },
  "ä": { bild: "klein-ae.webp", text: [   // leuchten kann: Striche 1–4
    ["Ein kleiner Apfel rollt einen Hang hinunter", "2"],
    ["und wird schließlich von seinem eigenen Stiel gestoppt.", "1"],
    ["Über ihm tanzen zwei kleine Glühwürmchen.", "3 4"],
  ] },
  "ö": { bild: "klein-oe.webp", text: [   // leuchten kann: Striche 1–3
    ["Eine kleine Eule findet einen runden Knopf.", "1"],
    ["In unserer Zauberwelt lässt sie zwei kleine Perlen genau darüber schweben.", "2 3"],
  ] },
  "ü": { bild: "klein-ue.webp", text: [   // leuchten kann: Striche 1–4, Teile: fuss
    ["Ein kleiner Fisch springt in eine gebogene Badewanne", "1"],
    ["mit einem kurzen Füßchen rechts.", "fuss"],
    ["Dabei spritzen zwei runde Wassertropfen nach oben.", "3 4"],
  ] },
  "ß": { bild: "klein-ss.webp", text: [   // leuchten kann: Strich 1, Teile: hals, bauch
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
  return [k, { ...BUCHSTABEN_STRICHE[k], p: g.bild, dreh: g.dreh, d: (g.text || []).map(([t, r]) => [t, rMalRefs(r)]) }];
}));
// Bild als HTML: eigene Zeichnung, Bilddatei oder Emoji
function rMalBildHTML(def) {
  const p = String(def.p || "");
  if (BUCHSTABEN_BILDER[p]) return BUCHSTABEN_BILDER[p];
  if (/\.(png|jpe?g|svg|webp|gif)$/i.test(p)) return `<img class="rmdatei" src="buchstaben-bilder/${encodeURIComponent(p)}" alt="">`;
  return `<span class="dreh" style="--dreh:${def.dreh || 0}deg">${p}</span>`;
}
