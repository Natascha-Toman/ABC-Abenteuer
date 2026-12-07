// Läuft als Allererstes (direkt nach <body>): dunklen Hintergrund sofort setzen,
// damit beim Start nicht kurz der helle Hintergrund aufleuchtet.
(function () {
  try {
    const get = k => { const v = localStorage.getItem("abc_" + k); return v ? JSON.parse(v) : null; };
    const profiles = get("profiles");
    let id = get("profile");
    if (typeof id !== "string" || !(profiles && Array.isArray(profiles.list) && profiles.list.some(p => p && p.id === id)))
      id = profiles && Array.isArray(profiles.list) && profiles.list[0] && profiles.list[0].id || "default";
    const s = get(id === "default" ? "settings" : "p_" + id + "_settings");
    if (s && s.dark) { document.body.classList.add("dark"); document.documentElement.classList.add("dark"); }
  } catch (e) { }
})();
