/* Knobelwerk – Countdown bis zur Veröffentlichung.
   Termine und Play-Store-Links NUR HIER ändern. Zeit = Schweizer Zeit (MEZ, +01:00).
   Ein abgelaufener Countdown mit pending bleibt bis zur Store-Bestätigung unverlinkt. */
(function () {
  var APPS = {
    "color-sort-lab": { name: "Color Sort Lab",          released: true, store: "https://play.google.com/store/apps/details?id=ch.colorsortlab.game" },
    "zehntausend":    { name: "10000 – Punktezettel",    released: true, store: "https://play.google.com/store/apps/details?id=ch.zehntausend.punktetafel" },
    "blattwerk": { name: "Blattwerk", release: "2027-01-03T00:00:00+01:00", pending: true },
    "wuerfelspiel":   { name: "10000 – Das Würfelspiel", release: "2026-12-23T00:00:00+01:00", pending: true, pendingText: true }
  };

  // Texte je nach Sprache der Seite (<html lang="…">)
  var TXT = {
    de: ["Jetzt bei Google Play →", "Jetzt erhältlich", "Bei Google Play laden →"],
    en: ["Now on Google Play →", "Available now", "Get it on Google Play →"],
    fr: ["Disponible sur Google Play →", "Disponible maintenant", "Télécharger sur Google Play →"],
    it: ["Ora su Google Play →", "Disponibile ora", "Scarica da Google Play →"],
    es: ["Ya en Google Play →", "Ya disponible", "Descargar en Google Play →"]
  };
  var lang = (document.documentElement.lang || "de").slice(0, 2);
  var T = TXT[lang] || TXT.de;
  var PENDING = {"de":"Demnächst","en":"Coming soon","fr":"Bientôt disponible","it":"Prossimamente","es":"Próximamente"};
  var PENDING_STORE = {"de":"Demnächst bei Google Play","en":"Coming soon on Google Play","fr":"Bientôt sur Google Play","it":"Prossimamente su Google Play","es":"Próximamente en Google Play"};
  function storeUrl(app) { return lang === "de" ? app.store : app.store + "&hl=" + lang; }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function render() {
    var now = Date.now();
    document.querySelectorAll("[data-countdown]").forEach(function (el) {
      var app = APPS[el.getAttribute("data-countdown")];
      if (!app) return;
      var left = app.released ? 0 : new Date(app.release).getTime() - now;
      if (left <= 0 && app.pending) {
        if (!el.classList.contains("is-pending")) {
          el.classList.add("is-pending");
          el.innerHTML = '<span class="cd-label">' + (app.pendingText ? (PENDING_STORE[lang] || PENDING_STORE.de) : (PENDING[lang] || PENDING.de)) + '</span>';
        }
        return;
      }
      if (left <= 0) {
        if (!el.classList.contains("is-live")) {
          el.classList.add("is-live");
          el.innerHTML = el.classList.contains("sm")
            ? '<a class="cd-live" href="' + storeUrl(app) + '">' + T[0] + '</a>'
            : '<span class="cd-live">' + T[1] + '</span>';
        }
        return;
      }
      var label = el.querySelector("[data-countdown-label]");
      if (label) label.textContent = label.getAttribute("data-countdown-label");
      var s = Math.floor(left / 1000);
      var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
      var set = function (k, v) { var n = el.querySelector("[data-" + k + "]"); if (n) n.textContent = v; };
      set("d", d); set("h", pad(h)); set("m", pad(m)); set("s", pad(sec));
    });
    document.querySelectorAll("[data-store-button]").forEach(function (btn) {
      var app = APPS[btn.getAttribute("data-store-button")];
      if (!app || !app.store || (!app.released && new Date(app.release).getTime() > now) || btn.hasAttribute("href")) return;
      btn.setAttribute("href", storeUrl(app));
      btn.removeAttribute("aria-disabled");
      btn.textContent = T[2];
    });
  }
  render();
  setInterval(render, 1000);
})();

/* Sprachauswahl: schliesst bei Klick daneben oder mit Escape */
document.addEventListener("click", function (e) {
  document.querySelectorAll("details.lang[open]").forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute("open"); });
});
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  document.querySelectorAll("details.lang[open]").forEach(function (d) { d.removeAttribute("open"); d.querySelector("summary").focus(); });
});
