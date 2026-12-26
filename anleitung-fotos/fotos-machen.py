import subprocess, sys, os, tempfile, shutil
from PIL import Image
S = os.path.dirname(os.path.abspath(__file__)); W = r"Z:/Programme by Claude/ABC-Quellcode/web"
edge = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
names = sys.argv[1].split(","); budget = sys.argv[2] if len(sys.argv) > 2 else "25000"
shutil.copy(os.path.join(S, "_doc.js"), os.path.join(W, "_doc.js"))
s = open(os.path.join(W, "index.html"), encoding="utf-8").read().replace('<script src="app.js"></script>', '<script src="app.js"></script><script src="_doc.js"></script>')
open(os.path.join(W, "_p.html"), "w", encoding="utf-8").write(s)
try:
    for n in names:
        png = os.path.join(S, "anl_neu", n + ".png")
        subprocess.run([edge, "--headless", "--disable-gpu", "--hide-scrollbars", "--autoplay-policy=no-user-gesture-required", "--user-data-dir=" + tempfile.mkdtemp(prefix="doc-"),
                        "--allow-file-access-from-files", "--window-size=" + ("1600,1300" if n.startswith("set-") else "1600,936"), "--virtual-time-budget=" + budget,
                        "--screenshot=" + png, "file:///Z:/Programme%20by%20Claude/ABC-Quellcode/web/_p.html#" + n], timeout=180, capture_output=True)
        print(n, os.path.exists(png), flush=True)
finally:
    os.remove(os.path.join(W, "_p.html")); os.remove(os.path.join(W, "_doc.js"))
