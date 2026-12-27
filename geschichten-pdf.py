# Erzeugt das PDF der Buchstaben-Geschichten (Texte aus web/buchstaben-geschichten.js, Bildideen hier unten in D).
# Aufruf: python geschichten-pdf.py <Arbeitsordner> "Z:/Programme by Claude/ABC-Abenteuer_Buchstabengeschichten-lustig.pdf"
import html, subprocess, tempfile, sys
S = sys.argv[1]; OUT = sys.argv[2]
D = [
("A","Der Affe übt den Spagat. Er stellt seine Beine ganz weit auseinander: oben eng, unten breit, wie ein spitzes Zelt. Damit seine Knie nicht einknicken, klemmt er einen Stock zwischen die Beine. Geschafft!","Stehender Affe mit gespreizten Beinen und Stock"),
("B","Der Bär hat zwei dicke Honigtöpfe gefunden. Er stapelt sie übereinander und bindet sie an einen langen Stock. Links der Stock, rechts zwei runde Bäuche voller Honig. Mmmh!","Zwei halbrunde Honigtöpfe am Stock"),
("C","Der Clown hat einen riesigen runden Keks gebacken. Er hat so großen Hunger, dass er rechts ein großes Stück abbeißt. Mampf! Jetzt ist der Keks rechts offen.","Clown mit angebissenem Keks"),
("D","Der Delfin springt oben an einem geraden Holzpfahl ab. Er macht rechts einen großen runden Bogen und landet unten wieder am Pfahl. Platsch!","Delfin springt neben einem Holzpfahl, rechts ein halber Schwimmring"),
("E","Das Eichhörnchen baut sich einen Kletterbaum. An einen geraden Stamm steckt es drei Äste: oben, in der Mitte und unten. Alle zeigen nach rechts. Hui, jetzt wird geturnt!","Eichhörnchen auf E-förmigem Baum"),
("F","Der Fuchs zeigt seinen Freunden den Weg. An einen hohen Pfosten nagelt er zwei Schilder: eins ganz oben, eins in der Mitte. Beide zeigen nach rechts. „Da lang!“","Fuchs mit Wegweiser"),
("G","Die Gans watschelt einmal rund um den Teich. Kurz bevor sie wieder am Anfang ist, sieht sie ein Stück Brot. Schnell biegt sie nach innen ab. Schnapp!","Gans auf G-förmigem Weg"),
("H","Der Hase baut eine Brücke. Er stellt zwei hohe Pfosten auf und legt in der Mitte ein Brett dazwischen. Hopp, hopp, hopp, schon hoppelt er drüber!","Hase springt über sein Hindernis aus zwei Pfosten und einer Stange"),
("I","Der Igel will zaubern lernen. Er hält seinen langen Zauberstab ganz gerade nach oben. Simsalabim! Nichts passiert. Aber der Stab steht schön gerade!","Igel mit Zauberstab"),
("J","Der Jaguar geht angeln. Sein Haken hängt gerade nach unten. Am Ende ist er nach links gebogen. Ob ein Fisch anbeißt? Zapp!","Jaguar mit Regenschirm, Stock und Griff bilden das J"),
("K","Das Känguru tanzt. Es steht ganz gerade. Einen Arm streckt es schräg nach rechts oben, ein Bein schräg nach rechts unten. Tadaa!","Känguru bei der Morgengymnastik: Arm und Bein schräg gestreckt"),
("L","Das Lama zieht einen riesigen Gummistiefel an. Der Stiefel geht ganz hoch hinauf. Unten zeigt die Spitze nach rechts. Matsch, matsch, ab in die Pfütze!","Lama mit Gummistiefel"),
("M","Zwei Mäuse falten aus Papier zwei spitze Berge. Zwischen den Bergen ist ein tiefes Tal. Da verstecken sie ihren Käse. Pssst!","Zwei Mäuse vor zwei Schneebergen, der Käse liegt im Tal"),
("N","Das Nashorn baut eine Rutsche zwischen zwei Türmen. Es klettert auf den linken Turm und rutscht schräg hinunter bis ganz unten an den rechten Turm. Wuuusch!","Nashorn auf einer Rutsche"),
("O","Der Otter findet einen großen, runden Schwimmreifen. Er steckt den Kopf durch das Loch in der Mitte. Kuckuck!","Otter im Schwimmreifen"),
("P","Der Pinguin feiert ein Fest. Er bastelt eine runde Fahne und hängt sie ganz oben rechts an eine lange Stange. Party!","Einfarbige Fahne ohne Stern oder Muster"),
("Q","Die Qualle pustet eine riesige runde Seifenblase. Unten rechts guckt ein kleiner Arm aus der Blase heraus. Kitzel, kitzel!","Qualle in Seifenblase mit Fangarm unten rechts"),
("R","Der Roboter hat einen langen, geraden Rücken und oben einen runden Bauch. Jetzt streckt er ein Bein schräg nach rechts unten. Piep, piep, los geht's!","Marschierender Roboter"),
("S","Die Schlange tanzt zu ihrer Lieblingsmusik. Oben biegt sie sich nach links, unten nach rechts. Ssssss!","Tanzende Schlange"),
("T","Der Tiger balanciert ein langes Brett auf dem Kopf. Er macht sich ganz groß und gerade. Bloß nicht wackeln!","Tiger stemmt ein Brett über den Kopf"),
("U","Der Uhu baut sich eine Schaukel. Unten ist sie rund, oben ist sie offen. Hin und her, hin und her!","Uhu in U-förmiger Schaukel"),
("V","Das Vogelbaby hat Hunger. Es reißt seinen Schnabel weit auf und schaut nach oben. Unten spitz, oben weit offen. Futter, bitte!","Geöffneter Vogelschnabel"),
("W","Der Wolf faltet einen langen Papierstreifen: runter, rauf, runter, rauf. So entstehen zwei spitze Täler nebeneinander. Fertig!","Wolf mit gefaltetem Papier"),
("X","Der Pirat hat zwei Schwerter gefunden. Er hält sie so, dass sie sich genau in der Mitte kreuzen. Klirr!","Nixe mit zwei gekreuzten Perlenketten"),
("Y","Der Yeti findet einen lustigen Baum. Der Stamm ist gerade, oben teilt er sich in zwei Äste. Der Yeti setzt sich genau in die Mitte. Gemütlich!","Yeti auf Astgabel"),
("Z","Das Zebra flitzt mit dem Roller los: erst nach rechts, dann schräg nach links unten, dann wieder nach rechts. Zack, zack, zack!","Zebra auf Z-förmiger Straße"),
("Ä","Das Äffchen baut ein spitzes Zelt aus zwei Stangen und einem kleinen Brett. Über dem Zelt fliegen zwei kleine Luftballons. Juhu!","Äffchen mit Zelt und Ballons"),
("Ö","Der Ölkäfer rollt einen großen runden Reifen vor sich her. Über dem Reifen schweben zwei kleine Seifenblasen. Plopp, plopp!","Ölkäfer mit Reifen und Blasen"),
("Ü","Die kleine Fee biegt einen Zauberkessel: unten rund, oben offen. Über dem Kessel leuchten zwei Zauberkugeln. Hokuspokus!","Fee schlüpft aus einem Überraschungsei, darüber zwei Zauberkugeln"),
("a","Die kleine Ameise trägt ein riesiges Jojo auf dem Rücken. Rechts hängt ein kurzes Stück Schnur herunter. Unten ist es ein bisschen nach rechts gebogen. Ganz schön schwer!","Ameise mit sechs Beinen und Jojo mit kurzer Schnur"),
("b","Der Biber hat einen langen Ast gefunden. Unten rechts macht er ein rundes Rad dran. Jetzt kann er den Ast hinter sich herziehen. Rumpel, rumpel!","Biber mit Ast und Holzrad"),
("c","Das Chamäleon kuschelt sich in sein rundes Bett. Rechts lässt es ein Loch frei. So kann es hinausgucken. Guten Morgen!","Chamäleon im offenen runden Bett"),
("d","Der Dachs macht Musik. Links steht seine runde Trommel, rechts ein langer Stock, der hoch hinauf ragt. Bumm, bumm!","Dachs mit Trommel"),
("e","Der kleine Elefant rollt seinen Rüssel zu einer Schnecke zusammen. In der Mitte ist ein gerader Strich, rechts unten bleibt der Rüssel offen. Törööö!","Elefant mit eingerolltem Rüssel"),
("f","Der Flamingo beugt seinen langen Hals nach rechts. Ihm ist kalt! Darum trägt er einen Schal. Ein Ende zeigt nach links, eins nach rechts. Brrr!","Flamingo mit Schal"),
("g","Der Gecko klebt mit seinem runden Bauch an der Wand. Rechts hängt sein langer Schwanz herunter. Unten ringelt er sich nach links. Gut festhalten!","Gecko mit gebogenem Schwanz"),
("h","Der Hund baut sich einen Stuhl. Links ist eine hohe Lehne, rechts ein runder Bogen als Bein. Hinsetzen, wuff, wie gemütlich!","Hund mit Stuhl"),
("i","Ein kleines Insekt balanciert auf einem kurzen Grashalm. Direkt über dem Halm schwebt eine kleine gelbe Kugel. Hatschi!","Insekt balanciert einen Grashalm auf der Nase, darüber eine Pusteblume"),
("j","Der Junge hat einen langen Haken gefunden. Unten ist der Haken nach links gebogen. Genau darüber hängt eine kleine runde Perle. Wie schön sie glitzert!","Junge angelt: Schwimmer = Punkt, Schnur mit Haken = Strich"),
("k","Der Koala klettert an einem geraden Baumstamm hoch. Rechts wachsen zwei schräge Zweige: einer nach oben, einer nach unten. Lecker Blätter!","Koala am Baumstamm"),
("l","Der Löwe saust eine hohe, steile Rutsche hinunter. Ganz unten macht die Rutsche einen kleinen Bogen nach rechts. So landet er ganz weich. Juhuuu!","Löwe hält einen Schöpflöffel senkrecht, die Schale unten zeigt nach rechts"),
("m","Der Maulwurf gräbt zwei runde Tunnel direkt nebeneinander. Links ist eine gerade Wand, und in der Mitte teilen sich die Tunnel eine Wand. Buddel, buddel!","Maulwurf mit zwei Tunnelbögen"),
("n","Das Nilpferd baut sich ein kleines Versteck. Es biegt ein Brett oben schön rund. Links und rechts steht das Brett auf dem Boden. Passt das Nilpferd da hinein?","Nilpferd unter Rundbogen"),
("o","Der Oktopus findet einen leckeren Donut. Neugierig steckt er einen Arm durch das Loch in der Mitte. Mmmh!","Oktopus mit Donut"),
("p","Der Panda hat einen runden Luftballon. Links hängt die lange Schnur gerade nach unten. Den Ballon will er verschenken. Für dich!","Panda mit Luftballon"),
("q","Das Quokka hat eine runde Pfanne gefunden. Die Pfanne ist oben links, der lange Griff zeigt rechts gerade nach unten. Brutzel, brutzel!","Quokka mit Bratpfanne"),
("r","Das Reh findet eine kleine Pflanze. Sie hat einen kurzen geraden Stängel. Oben wächst ein kleines Blatt nach rechts. Mjam!","Reh mit Pflänzchen"),
("s","Die Spinne hat eine lange Nudel gefunden. Sie legt sie in zwei Kurven auf den Teller: oben nach links, unten nach rechts. Schlürf!","Spinne mit geschwungener Nudel"),
("t","Der Taucher findet einen lustigen Anker. Oben hat er zwei kleine Arme. Ganz unten ist er nach rechts gebogen. Blubb, blubb!","Taucher mit einseitigem Anker"),
("u","Der U-Boot-Kapitän biegt ein kleines Rohr unten rund. Rechts lässt er ein kurzes Stück gerade nach unten stehen. Ahoi!","Kapitän mit gebogenem Rohr"),
("v","Der Vampir hat zwei lange Pommes. Unten berühren sie sich, oben gehen sie auseinander. Mampf, das ist ein lieber Vampir!","Freundlicher Vampir mit Pommes"),
("w","Aus dem Ei der Wachtel schlüpft ein Küken. Knacks! Der Rand der Eierschale hat zwei Spitzen, die nach unten zeigen. Piep!","Wachtel mit W-förmigem Schalenrand"),
("x","Der kleine Drache baut eine Windmühle. Er legt zwei Stäbe so übereinander, dass sie sich in der Mitte kreuzen. Er pustet, und die Mühle dreht sich!","Hexe pustet eine Windmühle an"),
("y","Zwei kleine Bäche fließen zusammen. Als ein langer Bach fließen sie schräg nach links unten weiter. Das Yak trinkt daraus. Schlabber!","Yak an Bachgabelung"),
("z","Die Ziege hüpft über einen schmalen Bergweg: erst nach rechts, dann schräg nach links unten, dann wieder nach rechts. Mäh!","Ziege auf Zickzackweg"),
("ä","Ein kleiner Apfel rollt einen Hügel hinunter. Hoppla, sein eigener Stiel bremst ihn! Über ihm tanzen zwei Glühwürmchen.","Mädchen mit a-förmigem Luftballon und zwei kleinen Ballons"),
("ö","Die kleine Eule findet einen runden Knopf. Über dem Knopf schweben zwei kleine Perlen. Huch, wie geht das denn?","Kleiner König mit riesigem Knopf, darüber zwei Perlen"),
("ü","Platsch! Ein kleiner Fisch springt in eine runde Badewanne. Rechts hat sie ein kurzes Füßchen. Zwei Wassertropfen spritzen nach oben.","Fisch in Badewanne"),
("ß","Der kleine Künstler biegt einen langen Draht. Oben macht er einen kleinen Bogen nach rechts, darunter einen großen runden Bauch. Fertig ist das Kunstwerk!","Strauß mit Baskenmütze biegt einen Draht"),
]

# Geschichten-Texte immer aktuell aus dem Programm (buchstaben-geschichten.js) übernehmen
import re as _re, json as _json
_js = open(r"Z:/Programme by Claude/ABC-Quellcode/web/buchstaben-geschichten.js", encoding="utf-8").read().split("const BUCHSTABEN_GESCHICHTEN")[1].split("\n};")[0]
_G = {}; _k = None
for _l in _js.splitlines():
    _m = _re.match(r'\s+"?([A-Za-zÄÖÜäöüß])"?: \{ bild', _l)
    if _m: _k = _m.group(1); _G[_k] = []; continue
    _m = _re.match(r'\s+(\[.*\]),\s*$', _l)
    if _m and _k:
        _t = _json.loads(_m.group(1))[0].replace("#", _k.upper())
        if _t: _G[_k].append(_t)
D = [(b, " ".join(_G[b]) if b in _G else g, i) for b, g, i in D]

F = "file:///Z:/Programme%20by%20Claude/ABC-Quellcode/web/fonts/"
seiten = [("Großbuchstaben · A bis J", D[0:10]), ("Großbuchstaben · K bis T", D[10:20]), ("Großbuchstaben · U bis Ü", D[20:29]),
          ("Kleinbuchstaben · a bis j", D[29:39]), ("Kleinbuchstaben · k bis t", D[39:49]), ("Kleinbuchstaben · u bis ß", D[49:59])]
css = f"""@font-face{{font-family:Andika;src:url({F}andika-400.woff2)}}@font-face{{font-family:Andika;font-weight:700;src:url({F}andika-700.woff2)}}
@page{{size:A4;margin:16mm 14mm 14mm}} body{{font-family:Andika,sans-serif;color:#22303f;margin:0}}
.seite{{page-break-after:always;position:relative;height:265mm}} .seite:last-child{{page-break-after:auto}}
h1{{font-size:24pt;margin:0 0 1mm}} .unter{{font-size:11pt;color:#556;margin-bottom:5mm}}
table{{width:100%;border-collapse:collapse;font-size:11.5pt;line-height:1.35}}
th{{background:#156e74;color:#fff;text-align:left;padding:3mm 3mm;font-size:11pt}}
td{{padding:2.6mm 3mm;vertical-align:middle}} tr:nth-child(even) td{{background:#eef5f5}}
td.b{{font-size:24pt;font-weight:700;color:#156e74;text-align:center;width:13mm}} td.bild{{width:48mm;color:#333;font-size:10.5pt}}
.fuss{{position:absolute;bottom:0;left:0;right:0;font-size:9pt;color:#778;display:flex;justify-content:space-between}}"""
h = [f"<!DOCTYPE html><html lang='de'><head><meta charset='utf-8'><style>{css}</style></head><body>"]
for n, (titel, rows) in enumerate(seiten, 1):
    h.append(f"<div class='seite'><h1>ABC-Abenteuer</h1><div class='unter'>{titel} | Buchstaben-Geschichten und Bildideen</div>"
             "<table><tr><th>ABC</th><th>Geschichte zum Vorlesen</th><th>Bildidee</th></tr>")
    for b, g, i in rows: h.append(f"<tr><td class='b'>{html.escape(b)}</td><td>{html.escape(g)}</td><td class='bild'>{html.escape(i)}</td></tr>")
    h.append(f"</table><div class='fuss'><span>ABC-Abenteuer | Ausmalspiel – lustige Fassung</span><span>{n}</span></div></div>")
h.append("</body></html>")
src = S + "/geschichten.html"; open(src, "w", encoding="utf-8").write("".join(h))
edge = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
subprocess.run([edge, "--headless", "--disable-gpu", "--allow-file-access-from-files", "--user-data-dir=" + tempfile.mkdtemp(prefix="pdf-"),
                "--no-pdf-header-footer", "--print-to-pdf=" + OUT, "file:///" + src.replace("\\", "/")], timeout=120)
print("ok", len(D))
