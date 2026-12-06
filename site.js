/* ariagaming.fr — recherche du site + compteur de vues discret
   À inclure sur chaque page :  <script src="/site.js" defer></script> */
(function () {
  "use strict";

  /* ===================== RÉGLAGES ===================== */
  // Clé API YouTube Data v3. Laissée vide : aucun compteur de vues n'est affiché.
  var YT_API_KEY = "";

  /* ================= INDEX DE RECHERCHE =================
     t = titre, u = adresse, d = description, k = mots-clés, type = pastille
     ext: true = ouvre dans un nouvel onglet.
     À compléter à chaque nouvel article. */
  var INDEX = [
    { type: "Actu", u: "/prospera.html", t: "Prospera : bâtir la ville victorienne de vos rêves", d: "City-builder à l'époque victorienne (XIXe siècle) à la première personne.", k: "city-builder victorien trailer" },
    { type: "Actu", u: "/neosis-echoes.html", t: "Neosis Echoes : jeu d'action et de survie SF français", d: "Cyberpunk sur la planète hostile Varos, développé à Strasbourg par Vectaris Interactive.", k: "survie science-fiction indé cyberpunk" },
    { type: "Actu", u: "/blind-descent.html", t: "Blind Descent : accès anticipé le 2 décembre 2026", d: "Jeu d'aventure et de survie de science-fiction indé.", k: "accès anticipé early access" },
    { type: "Test", u: "/test-gta6-sans-spoil.html", t: "GTA 6 : peut-on aimer le jeu sans être fan de la licence ?", d: "Premières impressions : Leonida, Jason et Lucia, sans spoil.", k: "grand theft auto gta vi premières impressions rockstar" },
    { type: "Test", u: "/silver-pines.html", t: "Silver Pines : test", d: "Survival horror metroidvania entre Twin Peaks et Silent Hill, en rotoscopie.", k: "horreur indé pépite coup de coeur detective red walker" },
    { type: "Test", u: "/aether-iron.html", t: "Aether & Iron : test", d: "RPG tactique décopunk avec des combats en voitures.", k: "rpg tactique pépite coup de coeur" },
    { type: "Guide", u: "/manor-lords-agriculture.html", t: "L'agriculture dans Manor Lords : entre gameplay et réalité historique", d: "Assolement triennal, fertilité, céréales, labourage, fumier et battage.", k: "champs rotation récoltes bœufs moyen âge" },
    { type: "Guide", u: "/manor-lords-apiculture.html", t: "L'apiculture dans Manor Lords : entre gameplay et réalité historique", d: "Ruchers, apiculture forestière (Zeidlerei), pollinisation, miel et hydromel.", k: "abeilles ruches censive moyen âge" },
    { type: "Guide", u: "/guide-manor-lords.html", t: "Guide Manor Lords", d: "Tous les guides Manor Lords.", k: "city-builder médiéval gestion" },
    { type: "Guide", u: "/guide-foundation.html", t: "Guide Foundation", d: "Tous les guides Foundation, dont le DLC Harvest Festival.", k: "city-builder médiéval gestion dlc" },
    { type: "Guide", u: "/guide-going-medieval.html", t: "Guide Going Medieval", d: "Tous les guides Going Medieval.", k: "colonie médiéval survie gestion" },
    { type: "Page", u: "/guides.html", t: "Tous les guides", d: "Index de tous les guides par jeu.", k: "dossiers" },
    { type: "Page", u: "/apropos.html", t: "À propos", d: "Qui est derrière ariagaming.fr.", k: "contact éditeur" },
    { type: "Vidéo", ext: true, u: "https://youtu.be/PAhh4cdVVPQ", t: "Manor Lords : l'apiculture (vidéo)", d: "Vidéo dédiée à l'apiculture dans Manor Lords.", k: "youtube abeilles miel" },
    { type: "Vidéo", ext: true, u: "https://youtu.be/240KL1T93CY", t: "Manor Lords : Guide Nouvelle Mise à Jour (Avoine, Vaches...)", d: "Cultures d'avoine, bétail en hiver, nouvelles constructions et logistique.", k: "youtube mise à jour" },
    { type: "Vidéo", ext: true, u: "https://youtu.be/Up3GbzcEDlk", t: "Foundation : Débuter sa ville & Poulaillers", d: "Guide 1 du DLC Harvest Festival.", k: "youtube dlc harvest festival" },
    { type: "Vidéo", ext: true, u: "https://youtu.be/QkIjJhmOPrs", t: "Foundation : Réussir les Fêtes des Récoltes", d: "Guide 2 du DLC Harvest Festival.", k: "youtube dlc harvest festival" },
    { type: "Vidéo", ext: true, u: "https://youtu.be/h16zUg-WrBw", t: "Permafrost : vidéo découverte", d: "Survie post-apocalyptique glacée en accès anticipé.", k: "youtube survie spacerocket toplitz" },
    { type: "Vidéo", ext: true, u: "https://youtu.be/1e4DRMy1o7A", t: "Silver Pines : Survival Horror entre Twin Peaks et Silent Hill", d: "Découverte du jeu développé par Wych Elm et édité par Team17.", k: "youtube horreur metroidvania" },
    { type: "Vidéo", ext: true, u: "https://youtu.be/lHpOUpbc36w", t: "The Blood of Dawnwalker : Guide du Système de Combat", d: "Parades directionnelles, esquive, alternance jour/nuit, compétences vampiriques.", k: "youtube guide combat" },
    { type: "Vidéo", ext: true, u: "https://youtu.be/vT4rJHYzLBs", t: "Resonance: A Plague Tale Legacy | Guide Complet Combat", d: "Parades de Sofia, grappin et ambiance horrifique.", k: "youtube guide combat plague tale" },
    { type: "Vidéo", ext: true, u: "https://youtu.be/2HwAAdiRI8o", t: "Servant of the Lake FR (Rusty Lake) - Jour 1 (Walkthrough)", d: "Solution complète du Jour 1 : bougies, thé et grenier.", k: "youtube solution énigmes rusty lake" },
    { type: "Vidéo", ext: true, u: "https://youtu.be/2CEcLqLKQ50", t: "The Witcher 3 Remastered : Mise à jour gratuite & extension", d: "Preview de la mise à jour gratuite et du nouveau contenu.", k: "youtube preview" }
  ];

  /* ===================== RECHERCHE ===================== */
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD")
      .replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }

  var prepared = INDEX.map(function (e) {
    return { e: e, title: norm(e.t), all: norm([e.t, e.d, e.k, e.type].join(" ")) };
  });

  function search(q) {
    var tokens = norm(q).split(" ").filter(Boolean);
    if (!tokens.length) return [];
    var out = [];
    prepared.forEach(function (p, i) {
      var score = 0;
      for (var j = 0; j < tokens.length; j++) {
        var tok = tokens[j];
        if (p.all.indexOf(tok) === -1) return;
        if ((" " + p.title).indexOf(" " + tok) !== -1) score += 3;
        else if (p.title.indexOf(tok) !== -1) score += 2;
        else score += 1;
      }
      out.push({ e: p.e, score: score, i: i });
    });
    out.sort(function (a, b) { return b.score - a.score || a.i - b.i; });
    return out.slice(0, 8).map(function (r) { return r.e; });
  }

  function injectCss() {
    var css = ""
      + ".nav-search{position:relative}"
      + ".search-results{position:absolute;top:100%;right:0;width:380px;max-width:92vw;background:var(--box-bg);color:var(--text);border:1px solid var(--line);border-radius:4px;box-shadow:0 8px 24px rgba(0,0,0,.2);z-index:200;overflow:hidden}"
      + ".search-results[hidden]{display:none}"
      + ".search-item{display:flex;align-items:baseline;gap:.6rem;padding:.6rem .8rem;text-decoration:none;color:var(--text);border-bottom:1px solid var(--line);font-size:.85rem;line-height:1.35}"
      + ".search-item:last-child{border-bottom:none}"
      + ".search-item:hover,.search-item.is-active{background:var(--bg);color:var(--accent)}"
      + ".search-type{flex:none;font-size:.65rem;font-weight:700;text-transform:uppercase;letter-spacing:.3px;color:var(--muted);min-width:3.2rem}"
      + ".search-empty{padding:.8rem;font-size:.85rem;color:var(--muted)}"
      + ".views{margin-left:.35rem;font-weight:400;opacity:.85;white-space:nowrap}"
      + "@media (max-width:1020px){.search-results{left:0;right:auto;width:100%}}";
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
  }

  function initSearch() {
    var form = document.getElementById("siteSearchForm");
    var input = document.getElementById("siteSearchInput");
    if (!form || !input) return;
    injectCss();

    var box = document.createElement("div");
    box.className = "search-results";
    box.id = "siteSearchResults";
    box.setAttribute("role", "listbox");
    box.hidden = true;
    form.appendChild(box);

    input.setAttribute("autocomplete", "off");
    input.setAttribute("aria-label", "Rechercher sur le site");
    input.setAttribute("aria-controls", "siteSearchResults");

    var items = [];
    var active = -1;

    function close() { box.hidden = true; active = -1; items = []; }
    function setActive(i) {
      items.forEach(function (a, j) { a.classList.toggle("is-active", j === i); });
      active = i;
    }
    function render() {
      var q = input.value;
      box.textContent = "";
      items = [];
      active = -1;
      if (norm(q).length < 2) { box.hidden = true; return; }
      var res = search(q);
      if (!res.length) {
        var p = document.createElement("p");
        p.className = "search-empty";
        p.textContent = "Aucun résultat pour « " + q.trim() + " ».";
        box.appendChild(p);
        box.hidden = false;
        return;
      }
      res.forEach(function (r) {
        var a = document.createElement("a");
        a.className = "search-item";
        a.href = r.u;
        a.setAttribute("role", "option");
        if (r.ext) { a.target = "_blank"; a.rel = "noopener"; }
        var ty = document.createElement("span");
        ty.className = "search-type";
        ty.textContent = r.type;
        var ti = document.createElement("span");
        ti.className = "search-title";
        ti.textContent = r.t;
        a.appendChild(ty);
        a.appendChild(ti);
        box.appendChild(a);
        items.push(a);
      });
      box.hidden = false;
    }

    input.addEventListener("input", render);
    input.addEventListener("focus", render);
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" && items.length) {
        e.preventDefault();
        setActive(active + 1 >= items.length ? 0 : active + 1);
      } else if (e.key === "ArrowUp" && items.length) {
        e.preventDefault();
        setActive(active <= 0 ? items.length - 1 : active - 1);
      } else if (e.key === "Escape") {
        close();
        input.blur();
      }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!items.length) render();
      var target = items[active >= 0 ? active : 0];
      if (target) target.click();
    });
    document.addEventListener("click", function (e) {
      if (!form.contains(e.target)) close();
    });
  }

  /* ================= COMPTEUR DE VUES ================= */
  function fmt(n) {
    if (n < 1000) return String(n);
    try {
      return new Intl.NumberFormat("fr-FR", { notation: "compact", maximumFractionDigits: 1 }).format(n);
    } catch (e) {
      return String(Math.round(n / 100) / 10).replace(".", ",") + " k";
    }
  }

  function applyViews(views) {
    var cards = document.querySelectorAll("[data-yt]");
    Array.prototype.forEach.call(cards, function (card) {
      if (card.querySelector(".views")) return;
      var total = 0, known = false;
      card.getAttribute("data-yt").split(",").forEach(function (id) {
        id = id.trim();
        if (id && typeof views[id] === "number") { total += views[id]; known = true; }
      });
      if (!known) return;
      var host = card.querySelector(".news-date") || card.querySelector(".video-meta span:last-child");
      if (!host) return;
      var s = document.createElement("span");
      s.className = "views";
      s.textContent = "· " + fmt(total) + (total > 1 ? " vues" : " vue");
      s.title = total.toLocaleString("fr-FR") + (total > 1 ? " vues" : " vue") + " sur YouTube";
      host.appendChild(s);
    });
  }

  function initViews() {
    if (!YT_API_KEY) return;
    var cards = document.querySelectorAll("[data-yt]");
    if (!cards.length) return;
    var ids = [];
    Array.prototype.forEach.call(cards, function (c) {
      c.getAttribute("data-yt").split(",").forEach(function (id) {
        id = id.trim();
        if (id && ids.indexOf(id) === -1) ids.push(id);
      });
    });
    ids = ids.slice(0, 50);

    var KEY = "ag_yt_views_v1";
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || "null");
      if (c && Date.now() - c.t < 3600000 && ids.every(function (id) { return id in c.v; })) {
        applyViews(c.v);
        return;
      }
    } catch (e) { /* stockage indisponible : on interroge l'API */ }

    fetch("https://www.googleapis.com/youtube/v3/videos?part=statistics&id=" + ids.join(",") + "&key=" + encodeURIComponent(YT_API_KEY))
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (d) {
        var v = {};
        (d.items || []).forEach(function (i) { v[i.id] = parseInt(i.statistics && i.statistics.viewCount, 10) || 0; });
        ids.forEach(function (id) { if (!(id in v)) v[id] = null; });
        try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), v: v })); } catch (e) { /* ignoré */ }
        applyViews(v);
      })
      .catch(function () { /* en cas d'erreur, aucun compteur n'est affiché */ });
  }

  if (typeof document !== "undefined") {
    initSearch();
    initViews();
  }
  if (typeof module !== "undefined") module.exports = { search: search, fmt: fmt, norm: norm };
})();
