# Nimmt die Fotos aus anl_neu (von fotos-machen.py), schneidet die Einstellungs-Fotos zu
# und speichert alle Bilder, die Anleitung-Vorlage.html verwendet, als JPG in ..\anleitung-bilder.
import os, re
import numpy as np
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); Q = os.path.dirname(H); D = os.path.join(Q, "anleitung-bilder")
s = open(os.path.join(Q, "Anleitung-Vorlage.html"), encoding="utf-8").read()
for u in sorted(set(re.findall(r'anleitung-bilder/([^"]+)', s))):
    if not u.endswith(".jpg"): continue
    n = u[:-4]; src = os.path.join(H, "anl_neu", n + ".png")
    if not os.path.exists(src): print("fehlt:", n); continue
    im = Image.open(src).convert("RGB")
    if n.startswith("set-"):            # nur das weiße Einstellungsfenster
        a = np.array(im).astype(int); w = (a > 250).all(2)
        cols = np.where(w.sum(0) > a.shape[0] * .5)[0]; rows = np.where(w.sum(1) > a.shape[1] * .3)[0]
        im = im.crop((cols[0], rows[0] - 4, cols[-1] + 1, rows[-1] + 1))
    W = 1100 if n.startswith("set-") else 1200
    if im.width > W: im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
    im.save(os.path.join(D, u), "JPEG", quality=84, optimize=True, progressive=True)
print("fertig")
