// Bildschirmfotos für die Anleitung: Zustand nach location.hash herstellen
(async () => {
  const w = ms => new Promise(r => setTimeout(r, ms));
  const q = s => document.querySelector(s);
  const n = decodeURIComponent(location.hash.slice(1));
  const richtig = () => { const d = [...document.querySelectorAll("#stage .opt")].find(e => e._opt && e._opt.correct); if (d) d._onSelect(d); };
  const set = o => { Object.assign(S, o); saveS && saveS(); applyS(); };
  const st = document.createElement("style"); st.textContent = "*,*::before,*::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important}"; document.head.appendChild(st);
  await w(1200);
  document.documentElement.classList.add("native"); Native.eye = true; set({ dwell: true });
  stickers = STICKERS.slice(0, 14); stickersProfi = STICKERS.slice(10, 24);
  const modus = n.startsWith("p-") || n.startsWith("profi") ? "profi" : n.startsWith("r-") || n === "menu-reise" ? "reise" : "abc";
  if (!["start", "profiles"].includes(n)) setMode(modus, false);
  const spiel = async (id, lv = 1, ms = 7000) => { startGame(id, lv); await w(ms); };
  const einst = async (sel) => { $("#btnSettings").onclick(); await w(400); const h = [...document.querySelectorAll("#settings h3")].find(x => x.textContent.includes(sel)); if (h) { h.scrollIntoView({ block: "start" }); let p = h.parentElement; while (p && p.scrollHeight <= p.clientHeight + 2) p = p.parentElement; if (p) p.scrollTop -= 90; } };
  const S1 = {
    "start": async () => {},
    "profiles": async () => { PROFILES.list.length = 0; PROFILES.list.push({ id: "default", name: "Jonas", emoji: "🐼" }, { id: "lena", name: "Lena", emoji: "🦊" }, { id: "tom", name: "Tom", emoji: "🐻" }, { id: "mia", name: "Mia", emoji: "🐰" }); PROFILES.on = true; renderStartProfiles(); },
    "menu-reise": async () => goMenu(false), "menu": async () => goMenu(false), "profi-menu": async () => goMenu(false),
    "bereich": async () => { set({ modeBtn: true }); goMenu(false); await w(300); bereichPop(true); },
    "dwell": async () => { goMenu(false); await w(500); const t = document.querySelectorAll("#menuGrid .tile")[3]; t.classList.add("looking"); t.style.setProperty("--dwell", .62); },
    "pause": async () => { goMenu(false); await w(500); togglePause(); },
    "quit": async () => { goMenu(false); await w(300); $("#btnQuit").dispatchEvent(new MouseEvent("dblclick", { bubbles: true })); },
    "levels": async () => { set({ allLevels: true }); goMenu(false); await w(200); showLevelSelect("read"); },
    "next": async () => { set({ manualNext: true }); startGame("read", 1); await w(6000); richtig(); },
    "reward": async () => { startGame("read", 1); await w(3000); finishRound(G.token); },
    "album": async () => { goMenu(false); openAlbum(); },
    "sticker": async () => { goMenu(false); openAlbum(); await w(500); openSticker("🐢"); },
    "talk": async () => { goMenu(false); openTalk(); },
    "talk-keys": async () => { goMenu(false); openTalk(); await w(800); const b = [...document.querySelectorAll("#talk .gaze")].find(e => /Tastatur/.test(e.textContent)); if (b) b._onSelect(b); },
    // Entdeckungsreise
    "r-farbe": () => spiel("r_farbe"), "r-form": () => spiel("r_form", 2), "r-malen": () => spiel("r_malen", 1, 9000),
    "r-malen-story": async () => { startGame("r_malen", 1); await w(3000); const f = q("#rmfertig"); f.classList.add("zeig"); f._onSelect(f); await w(14000); },
    "r-renn": () => spiel("r_renn", 1), "r-gleich": () => spiel("r_gleich", 2), "r-finden": () => spiel("r_finden", 1),
    "r-zoo": async () => {
      const alle = ZOO_TIERE.map(t => t.e), z = zooStand();
      z.tiere = alle.filter((e, i) => i % 3 !== 2).slice(0, 30); z.neu = [alle[2], alle[11], alle[26]]; zooSave();
      goMenu(false); await w(500); openZoo(); await w(4000);
    },
    "r-zoo-menu": async () => { const z = zooStand(); z.neu = ZOO_TIERE.slice(0, 3).map(t => t.e); zooSave(); goMenu(false); },
    "r-angeln": () => spiel("r_angeln", 2, 8000), "r-balloon": async () => { set({ balloonMove: "kreis" }); await spiel("balloon", 1, 9000); }, "r-color": () => spiel("color", 1),
    // ABC-Abenteuer
    "explore": () => spiel("explore", 1, 3000), "explore2": async () => { startGame("explore"); await w(800); openExplore("M"); },
    "explore-story": async () => { startGame("explore"); await w(800); openExplore("D"); await w(500); exMal(true, "D"); await w(16000); },
    "explore-laute": async () => { set({ laute: ["au", "ei", "sch", "st"] }); startGame("explore"); await w(800); runExploreLaute(G.token); await w(800); },
    "explore-laut": async () => { startGame("explore"); await w(800); openExplore(null, LAUTE.find(l => l.k === "sch")); await w(3000); },
    "anlaut": () => spiel("anlaut", 1), "hear": () => spiel("hear", 1), "read1": () => spiel("read", 1), "sent2": () => spiel("sent", 2),
    "syll": () => spiel("syll", 1), "puzzle-wahl": async () => { goMenu(false); showPuzzleWahl(); }, "puzzle1": () => spiel("puzzle", 1),
    "kompo": () => spiel("kompo", 1), "laut": () => spiel("laut", 2, 9000), "write": () => spiel("write", 1), "memory": async () => { await spiel("memory", 1); const k = document.querySelector("#stage .gaze"); if (k && k._onSelect) k._onSelect(k); },
    // Lese-Profi
    "p-jn": () => spiel("jn", 1), "p-laute": () => spiel("p_laute", 1), "p-artikel": () => spiel("p_artikel", 1), "p-wortart": () => spiel("p_wortart", 1),
    "p-mehrzahl": () => spiel("p_mehrzahl", 1), "p-gross": () => spiel("p_gross", 1), "p-richtig": () => spiel("p_richtig", 1),
    "p-diktat": () => spiel("p_diktat", 1), "p-satzbau": () => spiel("p_satzbau", 1), "p-luecke": () => spiel("p_luecke", 1),
    "p-verstehen": () => spiel("p_verstehen", 1), "p-raetsel": () => spiel("p_raetsel", 1),
    // Einstellungen
    "set-oben": () => einst("Spielbereich"), "set-auge": () => einst("Augensteuerung"), "set-ton": () => einst("Ton"),
    "set-darst": () => einst("Darstellung"), "set-aufg": () => einst("Aufgaben"), "set-spiele": () => einst("Einzelne Spiele"),
    "set-buchst": () => einst("Buchstaben, die"), "set-tafel": () => einst("Mitteil-Tafel"), "set-sichern": () => einst("Sichern"),
  };
  try { if (S1[n]) await S1[n](); else document.title = "UNBEKANNT " + n; } catch (e) { document.title = "FEHLER " + e.message; }
})();
