/* Knobelwerk – Countdown bis zur Veröffentlichung.
   Termine und Play-Store-Links NUR HIER ändern. Zeit = Schweizer Zeit (MEZ, +01:00).
   Ist der Termin erreicht, wird aus dem Countdown automatisch "Jetzt erhältlich"
   und die Knöpfe "Ab … bei Google Play" werden zu Links in den Play Store. */
(function () {
  var APPS = {
    "color-sort-lab": { name: "Color Sort Lab",          release: "2026-12-13T00:00:00+01:00", store: "https://play.google.com/store/apps/details?id=ch.colorsortlab.game" },
    "zehntausend":    { name: "10000 – Punktezettel",    release: "2026-12-20T00:00:00+01:00", store: "https://play.google.com/store/apps/details?id=ch.zehntausend.punktetafel" },
    "wuerfelspiel":   { name: "10000 – Das Würfelspiel", release: "2026-12-23T00:00:00+01:00", store: "https://play.google.com/store/apps/details?id=ch.knobelwerk.zehntausend" }
  };

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function render() {
    var now = Date.now();
    document.querySelectorAll("[data-countdown]").forEach(function (el) {
      var app = APPS[el.getAttribute("data-countdown")];
      if (!app) return;
      var left = new Date(app.release).getTime() - now;
      if (left <= 0) {
        if (!el.classList.contains("is-live")) {
          el.classList.add("is-live");
          el.innerHTML = el.classList.contains("sm")
            ? '<a class="cd-live" href="' + app.store + '">Jetzt bei Google Play →</a>'
            : '<span class="cd-live">Jetzt erhältlich</span>';
        }
        return;
      }
      var s = Math.floor(left / 1000);
      var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
      var set = function (k, v) { var n = el.querySelector("[data-" + k + "]"); if (n) n.textContent = v; };
      set("d", d); set("h", pad(h)); set("m", pad(m)); set("s", pad(sec));
    });
    document.querySelectorAll("[data-store-button]").forEach(function (btn) {
      var app = APPS[btn.getAttribute("data-store-button")];
      if (!app || new Date(app.release).getTime() > now || btn.hasAttribute("href")) return;
      btn.setAttribute("href", app.store);
      btn.removeAttribute("aria-disabled");
      btn.textContent = "Bei Google Play laden →";
    });
  }
  render();
  setInterval(render, 1000);
})();
