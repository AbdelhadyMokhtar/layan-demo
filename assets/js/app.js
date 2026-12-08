/* Layan Salon & Spa template. Plain JavaScript, no build step.
   Loads content/<lang>.json and renders the shared header/footer and the current page. */
(function () {
  "use strict";
  var C = window.SALON_CONFIG, A = window.SalonArt;
  var page = document.body.getAttribute("data-page");
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);
  var cache = {}, T = null, lang = "ar";
  var CH = (page === "home" || page === "service") ? "h3" : "h2";
  var PRESETS = ["rose", "sage", "lavender", "noir"];

  function store(k, v) { try { if (v == null) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  function fill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? "" : o[k]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function nf() { return new Intl.NumberFormat(T.meta.locale + "-u-nu-" + C.numerals); }
  function money(n) { return nf().format(n) + " " + T.meta.currency; }
  function num(n) { return nf().format(n); }
  function svgIcon(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  var ICON = {
    wa: "M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.3z",
    pin: "M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5z",
    clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.4l4 2.3-.8 1.3L11 13V7z",
    arrow: "M10 6l-1.4 1.4L13.200 12l-4.600 4.600L10 18l6-6z"
  };

  function fetchJSON(l) {
    if (cache[l]) return Promise.resolve(cache[l]);
    return fetch("content/" + l + ".json", { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { cache[l] = j; return j; });
  }

  /* ---------- helpers ---------- */
  function href(p, q) { return p + ".html" + (q ? "?" + q : ""); }
  function serviceById(id) { return T.services.items.filter(function (s) { return s.id === id; })[0]; }
  function catName(id) { var c = T.services.categories.filter(function (x) { return x.id === id; })[0]; return c ? c.name : ""; }
  function catIndexInCat(s) { var same = T.services.items.filter(function (x) { return x.cat === s.cat; }); return same.indexOf(s); }
  function serviceArt(s) { return A.forCategory(s.cat, catIndexInCat(s), ""); }
  function waUrl(text) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text); }
  function fmtHour(h, m) {
    var d = new Date(2000, 0, 1, h, m || 0);
    return new Intl.DateTimeFormat(T.meta.locale + "-u-nu-" + C.numerals, { hour: "numeric", minute: "2-digit" }).format(d);
  }
  function nowInSalon() {
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: C.timezone, weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return { day: days.indexOf(o.weekday), h: parseInt(o.hour, 10) % 24, m: parseInt(o.minute, 10) };
  }
  function openStatus() {
    var n = nowInSalon(), h = C.hours[n.day], mins = n.h * 60 + n.m;
    if (h && mins >= h[0] * 60 && mins < h[1] * 60) return { open: true, text: fill(T.common.closesAt, { t: fmtHour(h[1]) }) };
    if (h && mins < h[0] * 60) return { open: false, text: fill(T.common.opensAt, { t: fmtHour(h[0]) }) };
    for (var i = 1; i <= 7; i++) { var d = (n.day + i) % 7, hh = C.hours[d]; if (hh) return { open: false, text: (i === 1 ? "" : T.contact.weekdays[d] + " ") + fill(T.common.opensAt, { t: fmtHour(hh[0]) }) }; }
    return { open: false, text: "" };
  }

  /* ---------- shared chrome ---------- */
  function renderHeader() {
    var links = ["home", "services", "team", "gallery", "offers", "contact"].map(function (p) {
      var cur = p === page || (p === "services" && page === "service");
      return '<a href="' + href(p === "home" ? "index" : p).replace("index.html", "index.html") + '"' + (cur ? ' aria-current="page"' : "") + ">" + esc(T.nav[p]) + "</a>";
    }).join("");
    $("#site-header").innerHTML = '<div class="container hbar"><a class="brand" href="index.html">' + A.logo() + "<span>" + esc(T.brand.name) + "<small>" + esc(T.brand.tagline) + "</small></span></a>" +
      '<nav class="nav" id="nav" aria-label="' + esc(T.common.menu) + '">' + links + "</nav>" +
      '<div class="hact"><button class="btn ghost sm" id="langBtn" type="button" lang="' + T.meta.switchTo + '">' + esc(T.meta.switchLabel) + '</button><a class="btn sm book-h" href="contact.html#book">' + esc(T.common.bookNow) + "</a>" +
      '<button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="' + esc(T.common.menu) + '"><span></span></button></div></div>';
    $("#langBtn").addEventListener("click", function () { setLang(T.meta.switchTo); });
    $("#burger").addEventListener("click", function (e) { var o = $("#nav").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); });
  }
  function renderFooter() {
    var nav = ["home", "services", "team", "gallery", "offers", "contact"].map(function (p) { return '<li><a href="' + href(p === "home" ? "index" : p) + '">' + esc(T.nav[p]) + "</a></li>"; }).join("");
    var sw = "";
    if (C.showPresetSwitcher) {
      var cur = root.getAttribute("data-preset");
      var cols = { rose: "#a8456b", sage: "#3d6a55", lavender: "#6b4ca3", noir: "#d8b36c" };
      sw = '<div class="presets" role="group" aria-label="' + esc(T.common.theme) + '">' + PRESETS.map(function (p) { return '<button type="button" data-preset="' + p + '" style="background:' + cols[p] + '" aria-pressed="' + (p === cur) + '" aria-label="' + esc(T.common.presetNames[p]) + '"></button>'; }).join("") + "</div>";
    }
    $("#site-footer").innerHTML = '<div class="container"><div class="fcols"><div><div class="brand" style="margin-block-end:.6rem">' + A.logo() + "<span>" + esc(T.brand.name) + "</span></div><p>" + esc(T.footer.about) + '</p></div><div><h3>' + esc(T.footer.explore) + "</h3><ul>" + nav + "</ul></div>" +
      "<div><h3>" + esc(T.footer.follow) + '</h3><ul><li><a href="' + esc(C.social.instagram) + '" rel="noopener">' + esc(T.footer.instagram) + '</a></li><li><a href="' + esc(C.social.facebook) + '" rel="noopener">' + esc(T.footer.facebook) + '</a></li><li><a href="' + esc(C.social.tiktok) + '" rel="noopener">' + esc(T.footer.tiktok) + "</a></li></ul></div></div>" +
      '<div class="copy"><span>© ' + new Date().getFullYear() + " " + esc(T.brand.name) + ". " + esc(T.common.rights) + ". " + esc(T.common.demoNote) + "</span>" + ' <a class="cs-link" href="case-study.html">' + esc(T.footer.caseStudy) + "</a>" + sw + "</div></div>";
    $$(".presets button").forEach(function (b) { b.addEventListener("click", function () { root.setAttribute("data-preset", b.dataset.preset); store("salon-preset", b.dataset.preset); $$(".presets button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); }); });
  }
  function renderFloats() {
    var mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + C.map.lat + "," + C.map.lng;
    var rows = T.contact.hours.map(function (h) { return "<div><b>" + esc(h.days) + "</b>: " + esc(h.time) + "</div>"; }).join("");
    $("#floats").innerHTML = '<div class="pop" id="hoursPop" role="dialog" aria-label="' + esc(T.common.hours) + '" hidden><h3>' + esc(T.common.hours) + "</h3>" + rows + '<p style="margin:.6rem 0 0" id="popStatus"></p></div>' +
      '<button class="fbtn" id="hoursBtn" type="button" aria-expanded="false" aria-controls="hoursPop" aria-label="' + esc(T.common.hours) + '">' + svgIcon(ICON.clock) + "</button>" +
      '<a class="fbtn" href="' + mapsUrl + '" target="_blank" rel="noopener" aria-label="' + esc(T.common.map) + '">' + svgIcon(ICON.pin) + "</a>" +
      '<a class="fbtn wa" href="' + waUrl(T.common.waHello) + '" target="_blank" rel="noopener" aria-label="' + esc(T.common.whatsapp) + '">' + svgIcon(ICON.wa) + "</a>";
    $("#hoursBtn").addEventListener("click", function (e) {
      var p = $("#hoursPop"), show = p.hidden; p.hidden = !show; e.currentTarget.setAttribute("aria-expanded", show);
      var st = openStatus(); $("#popStatus").innerHTML = '<span class="dot' + (st.open ? "" : " off") + '"></span> <b>' + esc(st.open ? T.common.openNow : T.common.closedNow) + "</b> · " + esc(st.text);
    });
  }

  /* ---------- components ---------- */
  function openBadge() { var st = openStatus(); return '<span class="badge-open"><span class="dot' + (st.open ? "" : " off") + '"></span>' + esc(st.open ? T.common.openNow : T.common.closedNow) + (st.text ? " · " + esc(st.text) : "") + "</span>"; }
  function secHead(eyebrow, title, intro) { return '<div class="sec-head">' + (eyebrow ? '<span class="eyebrow">' + esc(eyebrow) + "</span>" : "") + "<h2>" + esc(title) + "</h2>" + (intro ? '<p class="lead">' + esc(intro) + "</p>" : "") + "</div>"; }
  function serviceCard(s) {
    return '<article class="card"><div class="art">' + serviceArt(s) + '</div><div class="body"><' + CH + ' class="ct"><a class="stretch" href="' + href("service", "id=" + s.id) + '">' + esc(s.name) + '</a></' + CH + '><p>' + esc(s.desc) + '</p><div class="meta"><span class="dur">' + num(s.duration) + " " + esc(T.meta.minutes) + '</span><span class="price">' + money(s.price) + "</span></div></div></article>";
  }
  function offerCard(o) {
    var msg = fill(T.booking.offerMessage, { brand: T.brand.name + " " + T.brand.tagline, offer: o.title }).replace(/\n.*\{name\}.*|\n.*(الاسم|Name):\s*$/g, "");
    return '<article class="offer"><span class="tag">' + esc(o.badge) + '</span><' + CH + ' class="ct">' + esc(o.title) + '</' + CH + '><p>' + esc(o.text) + '</p><div class="big">' + money(o.price) + "<s>" + money(o.old) + '</s></div><div class="valid">' + esc(T.offers.validLabel) + ": " + esc(o.valid) + '</div><a class="btn wa" style="margin-block-start:.6rem" target="_blank" rel="noopener" href="' + waUrl(msg) + '">' + esc(T.offers.claim) + "</a></article>";
  }
  function memberCard(m) {
    return '<article class="card member"><div class="art">' + A.avatar(m.avatar, m.name) + '</div><div class="body"><' + CH + ' class="ct">' + esc(m.name) + '</' + CH + '><div class="role">' + esc(m.role) + "</div><p>" + esc(m.bio) + '</p><div class="tags">' + m.skills.map(function (k) { return "<span>" + esc(k) + "</span>"; }).join("") + '</div><div class="meta"><a class="btn ghost sm" href="' + href("contact", "stylist=" + m.id) + '#book">' + esc(fill(T.team.bookWith, { name: m.name })) + "</a></div></div></article>";
  }
  function ctaBand() { return '<section><div class="container"><div class="cta"><h2>' + esc(T.home.cta.title) + "</h2><p>" + esc(T.home.cta.text) + '</p><a class="btn" href="contact.html#book">' + esc(T.common.bookNow) + "</a></div></div></section>"; }
  function pageHero(t, i) { return '<section class="band" style="padding-block:clamp(2.2rem,5vw,3.6rem)"><div class="container"><h1 style="margin-block-end:.3em">' + esc(t) + "</h1>" + (i ? '<p class="lead" style="margin:0">' + esc(i) + "</p>" : "") + "</div></section>"; }

  /* ---------- booking ---------- */
  function booking(pre) {
    pre = pre || {};
    var opts = T.services.categories.map(function (c) {
      return '<optgroup label="' + esc(c.name) + '">' + T.services.items.filter(function (s) { return s.cat === c.id; }).map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + " - " + money(s.price) + "</option>"; }).join("") + "</optgroup>";
    }).join("");
    var today = new Date(), iso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    return '<form class="book" id="bookForm" novalidate aria-labelledby="bookTitle"><h2 id="bookTitle">' + esc(T.booking.title) + '</h2><p class="hint" style="margin-block-end:1rem">' + esc(T.booking.intro) + '</p><div class="fgrid">' +
      '<div class="field full"><label for="f-service">' + esc(T.booking.service) + '</label><select id="f-service" name="service" required><option value="">' + esc(T.booking.servicePick) + "</option>" + opts + '</select><p class="err" id="e-service" aria-live="polite"></p></div>' +
      '<div class="field full"><label for="f-stylist">' + esc(T.booking.stylist) + '</label><select id="f-stylist" name="stylist"></select></div>' +
      '<div class="field"><label for="f-date">' + esc(T.booking.date) + '</label><input id="f-date" name="date" type="date" min="' + iso + '" required><p class="err" id="e-date" aria-live="polite"></p></div>' +
      '<div class="field"><label for="f-time">' + esc(T.booking.time) + '</label><select id="f-time" name="time" required disabled><option value="">' + esc(T.booking.timeFirst) + '</option></select><p class="err" id="e-time" aria-live="polite"></p></div>' +
      '<div class="field full"><label for="f-name">' + esc(T.booking.name) + '</label><input id="f-name" name="name" type="text" autocomplete="name" placeholder="' + esc(T.booking.namePh) + '" required><p class="err" id="e-name" aria-live="polite"></p></div></div>' +
      '<div class="form-actions"><button class="btn wa" type="submit">' + svgIcon(ICON.wa).replace("<svg", '<svg width="22" height="22" fill="currentColor"') + esc(T.booking.submit) + '</button><p class="note">' + esc(T.booking.note) + "</p></div></form>";
  }
  function initBooking(pre) {
    var f = $("#bookForm"); if (!f) return; pre = pre || {};
    var sSel = $("#f-service"), stSel = $("#f-stylist"), dIn = $("#f-date"), tSel = $("#f-time"), nIn = $("#f-name");
    function stylists() {
      var cur = stSel.value, sid = sSel.value;
      var list = T.team.members.filter(function (m) { return !sid || m.services.indexOf(sid) > -1; });
      stSel.innerHTML = '<option value="">' + esc(T.booking.stylistAny) + "</option>" + list.map(function (m) { return '<option value="' + m.id + '">' + esc(m.name + " - " + m.role) + "</option>"; }).join("");
      if (list.some(function (m) { return m.id === cur; })) stSel.value = cur;
    }
    function slots() {
      var v = dIn.value; $("#e-date").textContent = ""; $("#e-time").textContent = "";
      if (!v) { tSel.disabled = true; tSel.innerHTML = '<option value="">' + esc(T.booking.timeFirst) + "</option>"; return; }
      var p = v.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]), hrs = C.hours[d.getDay()];
      if (!hrs) { tSel.disabled = true; tSel.innerHTML = '<option value="">-</option>'; $("#e-date").textContent = T.booking.closed; return; }
      var out = [], now = new Date(), isToday = d.toDateString() === now.toDateString();
      for (var m = hrs[0] * 60; m + C.slotMinutes <= hrs[1] * 60; m += C.slotMinutes) {
        if (isToday && m <= now.getHours() * 60 + now.getMinutes() + 60) continue;
        out.push(m);
      }
      if (!out.length) { tSel.disabled = true; tSel.innerHTML = '<option value="">-</option>'; $("#e-date").textContent = T.booking.noSlots; return; }
      tSel.disabled = false;
      tSel.innerHTML = '<option value="">' + esc(T.booking.timePick) + "</option>" + out.map(function (m) { var l = fmtHour(Math.floor(m / 60), m % 60); return '<option value="' + l + '">' + esc(l) + "</option>"; }).join("");
    }
    sSel.addEventListener("change", function () { stylists(); $("#e-service").textContent = ""; });
    dIn.addEventListener("change", slots);
    stylists();
    if (pre.service && serviceById(pre.service)) { sSel.value = pre.service; stylists(); }
    if (pre.stylist) { stSel.value = pre.stylist; }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = null;
      function chk(el, id, key) { var ok = !!el.value.trim() && !el.disabled; $("#e-" + id).textContent = ok ? "" : T.booking[key]; if (!ok && !bad) bad = el; }
      chk(sSel, "service", "errService"); chk(dIn, "date", "errDate"); chk(tSel, "time", "errTime"); chk(nIn, "name", "errName");
      if ($("#e-date").textContent === T.booking.closed || $("#e-date").textContent === T.booking.noSlots) { bad = bad || dIn; }
      if (bad) { bad.focus(); return; }
      var p = dIn.value.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]);
      var dateTxt = new Intl.DateTimeFormat(T.meta.locale + "-u-nu-" + C.numerals, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);
      var sv = serviceById(sSel.value), st = T.team.members.filter(function (m) { return m.id === stSel.value; })[0];
      var msg = fill(T.booking.message, { brand: T.brand.name + " " + T.brand.tagline, service: sv.name + " (" + money(sv.price) + ")", stylist: st ? st.name : T.booking.stylistAny, date: dateTxt, time: tSel.value, name: nIn.value.trim() });
      window.open(waUrl(msg), "_blank", "noopener");
    });
  }

  /* ---------- pages ---------- */
  var PAGES = {};
  PAGES.home = function () {
    var h = T.home, feat = ["haircut", "keratin", "manicure", "facial", "hammam", "bridal"].map(serviceById).filter(Boolean);
    var why = h.why.map(function (w) { return '<div class="feat"><div class="ic" aria-hidden="true">' + w.icon + "</div><h3>" + esc(w.title) + "</h3><p>" + esc(w.text) + "</p></div>"; }).join("");
    var stats = h.stats.map(function (s) { return '<div><b class="phn">' + esc(s.n) + "</b><span>" + esc(s.t) + "</span></div>"; }).join("");
    var test = h.testimonials.map(function (q) { return '<figure class="quote" style="margin:0"><div class="stars" aria-hidden="true">★★★★★</div><p>“' + esc(q.text) + '”</p><cite>' + esc(q.name) + "</cite></figure>"; }).join("");
    return '<section class="hero"><div class="container"><div>' + openBadge() + '<span class="eyebrow" style="display:block">' + esc(h.hero.eyebrow) + "</span><h1>" + esc(h.hero.title) + '</h1><p class="lead">' + esc(h.hero.text) + '</p><div class="cta-row"><a class="btn" href="contact.html#book">' + esc(h.hero.cta1) + '</a><a class="btn ghost" href="services.html">' + esc(h.hero.cta2) + '</a></div><div class="stats">' + stats + '</div></div><div class="hero-art">' + A.hero(h.hero.artLabel) + "</div></div></section>" +
      '<section class="band"><div class="container">' + secHead("", h.featuredTitle, h.featuredIntro) + '<div class="grid g3">' + feat.map(serviceCard).join("") + '</div><p style="margin-block-start:1.6rem"><a class="btn ghost" href="services.html">' + esc(T.common.viewAll) + "</a></p></div></section>" +
      '<section><div class="container">' + secHead("", h.whyTitle) + '<div class="grid g4">' + why + "</div></div></section>" +
      '<section class="band"><div class="container">' + secHead("", h.offersTitle) + '<div class="grid g2" style="gap:2rem 1.4rem">' + T.offers.items.slice(0, 2).map(offerCard).join("") + "</div></div></section>" +
      '<section><div class="container">' + secHead("", h.teamTitle, h.teamIntro) + '<div class="grid g4">' + T.team.members.slice(0, 4).map(memberCard).join("") + "</div></div></section>" +
      '<section class="band"><div class="container">' + secHead("", h.testimonialsTitle) + '<div class="grid g3">' + test + "</div></div></section>" +
      '<section id="book"><div class="container" style="max-inline-size:760px">' + booking() + "</div></section>";
  };
  PAGES.services = function () {
    var S = T.services, chips = '<div class="chips" role="group" aria-label="' + esc(T.common.all) + '"><button class="chip" type="button" data-cat="all" aria-pressed="true">' + esc(T.common.all) + "</button>" + S.categories.map(function (c) { return '<button class="chip" type="button" data-cat="' + c.id + '" aria-pressed="false">' + esc(c.name) + "</button>"; }).join("") + "</div>";
    var lists = S.categories.map(function (c) {
      return '<div class="plist" data-cat="' + c.id + '"><h2>' + esc(c.name) + "</h2>" + S.items.filter(function (s) { return s.cat === c.id; }).map(function (s) {
        return '<a class="prow" href="' + href("service", "id=" + s.id) + '"><span><span class="pn">' + esc(s.name) + '</span><span class="pd">' + esc(s.desc) + '</span></span><span class="lead-dots" aria-hidden="true"></span><span class="dur">' + num(s.duration) + " " + esc(T.meta.minutes) + '</span><span class="price">' + money(s.price) + "</span></a>";
      }).join("") + "</div>";
    }).join("");
    return pageHero(S.title, S.intro) + '<section><div class="container" style="max-inline-size:900px">' + chips + lists + "</div></section>" + ctaBand();
  };
  PAGES.service = function () {
    var s = serviceById(params.get("id") || ""); if (!s) s = null;
    if (!s) return pageHero(T.common.notFound) + '<section><div class="container"><a class="btn" href="services.html">' + esc(T.common.backServices) + "</a></div></section>";
    var L = T.services.labels, team = T.team.members.filter(function (m) { return m.services.indexOf(s.id) > -1; });
    var rel = T.services.items.filter(function (x) { return x.cat === s.cat && x.id !== s.id; }).concat(T.services.items.filter(function (x) { return x.cat !== s.cat; })).slice(0, 3);
    document.title = s.name + " | " + T.brand.name;
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", s.desc);
    return '<section><div class="container two"><div><div class="s-art">' + A.forCategory(s.cat, catIndexInCat(s), s.name) + '</div><span class="eyebrow">' + esc(catName(s.cat)) + "</span><h1>" + esc(s.name) + '</h1><div class="facts"><span class="fact">' + esc(L.duration) + ": " + num(s.duration) + " " + esc(T.meta.minutes) + '</span><span class="fact">' + esc(L.price) + ": " + money(s.price) + '</span></div><p class="lead">' + esc(s.long) + "</p><h2 style=\"font-size:1.4rem\">" + esc(L.includesTitle) + '</h2><ul class="ticks">' + s.includes.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + '</ul><h2 style="font-size:1.4rem">' + esc(L.stylistsTitle) + '</h2><div class="mini-team">' + team.map(function (m) { return '<a href="' + href("contact", "service=" + s.id + "&stylist=" + m.id) + '#book">' + A.avatar(m.avatar, "") + "<span>" + esc(m.name) + "</span></a>"; }).join("") + '</div><p class="hint">' + esc(L.priceNote) + '</p></div><div id="book">' + booking() + "</div></div></section>" +
      '<section class="band"><div class="container">' + secHead("", L.relatedTitle) + '<div class="grid g3">' + rel.map(serviceCard).join("") + "</div></div></section>";
  };
  PAGES.team = function () { return pageHero(T.team.title, T.team.intro) + '<section><div class="container"><div class="grid g3">' + T.team.members.map(memberCard).join("") + "</div></div></section>" + ctaBand(); };
  PAGES.gallery = function () {
    var G = T.gallery;
    var chips = '<div class="chips" role="group">' + G.filters.map(function (f, i) { return '<button class="chip" type="button" data-cat="' + f.id + '" aria-pressed="' + (i === 0) + '">' + esc(f.name) + "</button>"; }).join("") + "</div>";
    var items = G.items.map(function (g, i) { return '<figure class="' + (g.tall ? "tall" : "") + '" data-cat="' + g.cat + '"><button type="button" data-i="' + i + '" aria-label="' + esc(G.view + ": " + g.title) + '"><div class="ph">' + A.make(g.art, g.v, "") + "</div><figcaption>" + esc(g.title) + "</figcaption></button></figure>"; }).join("");
    return pageHero(G.title, G.intro) + '<section><div class="container">' + chips + '<div class="gal">' + items + '</div></div></section><dialog class="lb" id="lb" aria-label="' + esc(G.title) + '"><div class="ph" id="lbArt"></div><div class="cap"><strong id="lbCap"></strong><button class="btn ghost sm" type="button" id="lbClose">' + esc(T.common.close) + "</button></div></dialog>" + ctaBand();
  };
  PAGES.offers = function () {
    return pageHero(T.offers.title, T.offers.intro) + '<section><div class="container"><div class="grid g2" style="gap:2rem 1.4rem">' + T.offers.items.map(offerCard).join("") + '</div><div class="terms"><strong>' + esc(T.offers.termsTitle) + "</strong><ul>" + T.offers.terms.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div></div></section>" + ctaBand();
  };
  PAGES.contact = function () {
    var K = T.contact, today = nowInSalon().day;
    var rows = K.weekdays.map(function (n, d) { var h = C.hours[d]; return '<tr' + (d === today ? ' class="today"' : "") + "><td>" + esc(n) + "</td><td>" + (h ? esc(fmtHour(h[0]) + " – " + fmtHour(h[1])) : esc(T.common.closedToday)) + "</td></tr>"; }).join("");
    var faq = K.faq.map(function (f) { return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; }).join("");
    return pageHero(K.title, K.intro) + '<section><div class="container two"><div class="info"><div class="box"><h2 class="ct">' + esc(K.address.title) + "</h2><p style=\"margin:0\">" + esc(K.address.text) + '</p></div><div class="box"><h3>' + esc(K.phoneTitle) + '</h3><p style="margin:0 0 .6rem"><a href="tel:' + esc(C.phone.replace(/\s/g, "")) + '" class="phn" dir="ltr">' + esc(C.phone) + '</a></p><a class="btn wa sm" target="_blank" rel="noopener" href="' + waUrl(T.common.waHello) + '">' + esc(T.common.whatsapp) + '</a></div><div class="box"><h3>' + esc(K.emailTitle) + '</h3><p style="margin:0"><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a></p></div><div class="box"><h3>' + esc(K.hoursTitle) + '</h3><table class="hours"><tbody>' + rows + "</tbody></table></div></div><div id=\"book\">" + booking() + "</div></div></section>" +
      '<section class="band"><div class="container two" style="grid-template-columns:1.2fr .8fr"><div><h2>' + esc(K.mapTitle) + '</h2><div class="map" id="map"><div class="ph">' + A.make("arch", 2, "") + '</div><button class="btn" type="button" id="mapBtn">' + esc(K.showMap) + '</button></div><p class="hint" style="margin-block-start:.6rem">' + esc(K.mapNote) + ' <a href="https://www.google.com/maps/search/?api=1&query=' + C.map.lat + "," + C.map.lng + '" target="_blank" rel="noopener">' + esc(K.openMaps) + "</a></p></div><div><h2>" + esc(K.faqTitle) + "</h2>" + faq + "</div></div></section>";
  };

  function wire() {
    initBooking({ service: params.get("service"), stylist: params.get("stylist") });
    $$(".chips").forEach(function (box) {
      box.addEventListener("click", function (e) {
        var b = e.target.closest(".chip"); if (!b) return;
        $$(".chip", box).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        var cat = b.dataset.cat;
        $$("[data-cat]:not(.chip)").forEach(function (el) { el.hidden = !(cat === "all" || el.dataset.cat === cat); });
      });
    });
    var lb = $("#lb");
    if (lb) {
      $$(".gal button").forEach(function (b) { b.addEventListener("click", function () { var g = T.gallery.items[+b.dataset.i]; $("#lbArt").innerHTML = A.make(g.art, g.v, g.title); $("#lbCap").textContent = g.title; if (lb.showModal) lb.showModal(); else lb.setAttribute("open", ""); }); });
      $("#lbClose").addEventListener("click", function () { lb.close(); });
      lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    }
    var mb = $("#mapBtn");
    if (mb) mb.addEventListener("click", function () {
      var f = document.createElement("iframe"); f.loading = "lazy"; f.title = T.contact.mapTitle; f.referrerPolicy = "no-referrer-when-downgrade";
      f.src = "https://maps.google.com/maps?q=" + C.map.lat + "," + C.map.lng + "&z=16&output=embed"; $("#map").innerHTML = ""; $("#map").appendChild(f);
    });
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 50); }
  }

  function render() {
    root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
    var meta = T.pages[page] || T.pages.home; document.title = meta.title;
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", meta.description);
    $(".skip").textContent = T.common.skip;
    renderHeader(); $("#main").innerHTML = (PAGES[page] || PAGES.home)(); renderFooter(); renderFloats(); wire();
  }
  function setLang(l) { lang = l; store("salon-lang", l); fetchJSON(l).then(function (j) { T = j; render(); }); }

  lang = params.get("lang") || store("salon-lang") || C.defaultLang; if (lang !== "en" && lang !== "ar") lang = C.defaultLang;
  if (!store("salon-preset") && PRESETS.indexOf(C.preset) > -1) root.setAttribute("data-preset", C.preset);
  fetchJSON(lang).then(function (j) { T = j; render(); }).catch(function () {
    $("#main").innerHTML = '<p class="container pad">Could not load content. Serve this folder over HTTP (see docs). / تعذر تحميل المحتوى، شغّل المجلد على خادم HTTP.</p>';
  });
})();

/* ================= PRO layer: reveal, count-up, treatment calculator ================= */
(function () {
  "use strict";
  var C = window.CONFIG || window.SALON_CONFIG || {};
  var RM = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var STAG = ".card,.svc-card,.gcard,.calc-opts button";
  var CNT = ".stat b,.count b";

  function toNum(v) {
    return parseFloat(String(v).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[^0-9.]/g, "")) || 0;
  }
  function animNum(el, to) {
    if (!el) return; to = Math.round(to);
    if (RM) { el.textContent = to.toLocaleString("en-US"); return; }
    var from = toNum(el.textContent);
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    if (from === to) { el.textContent = to.toLocaleString("en-US"); return; }
    var t0 = performance.now(), D = 540;
    function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e).toLocaleString("en-US");
      if (k < 1) requestAnimationFrame(step); else el.textContent = to.toLocaleString("en-US");
    }
    requestAnimationFrame(step);
  }
  function countUp(el) {
    if (el.__c) return; el.__c = 1;
    var raw = el.textContent.trim();
    var m = raw.match(/^([^0-9٠-٩]*)([0-9٠-٩][0-9٠-٩,.]*)([^0-9]*)$/);
    if (!m) return;
    var pre = m[1], digits = m[2], suf = m[3], target = toNum(digits);
    if (!isFinite(target) || target <= 0) return;
    if (RM) { el.textContent = raw; return; }
    var dec = (digits.split(".")[1] || "").length, t0 = performance.now(), D = 900;
    function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3), v = target * e;
      el.textContent = pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US")) + suf;
      if (k < 1) requestAnimationFrame(step); else el.textContent = raw;
    }
    el.textContent = pre + (dec ? (0).toFixed(dec) : "0") + suf;
    requestAnimationFrame(step);
  }

  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      if (en.target.hasAttribute("data-cnt")) countUp(en.target);
      else en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }) : null;
  function watch(el) {
    if (!io) { el.classList.add("in"); if (el.hasAttribute("data-cnt")) countUp(el); return; }
    io.observe(el);
  }
  var busy = false;
  function enhance() {
    if (busy) return; busy = true;
    var root = document.getElementById("main") || document.body;
    if (root) {
      Array.prototype.forEach.call(root.querySelectorAll("section,.band,.strip,.calc"), function (s) {
        if (s.classList.contains("reveal") || s.closest(".hero") || s.id === "calc") return;
        s.classList.add("reveal"); watch(s);
      });
      Array.prototype.forEach.call(root.querySelectorAll(STAG), function (el) {
        if (el.classList.contains("reveal")) return;
        var sibs = el.parentNode ? el.parentNode.children : [], idx = Array.prototype.indexOf.call(sibs, el);
        el.classList.add("reveal");
        el.style.setProperty("--d", Math.min(idx, 6) * 70 + "ms");
        watch(el);
      });
      Array.prototype.forEach.call(root.querySelectorAll(CNT), function (el) {
        if (el.hasAttribute("data-cnt")) return;
        el.setAttribute("data-cnt", "1"); watch(el);
      });
    }
    busy = false;
  }

  /* ---- treatment calculator ---- */
  function waLink(x) { return "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(x); }
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  function isHome() {
    var p = location.pathname;
    return /\/$/.test(p) || /index\.html$/.test(p);
  }
  var DATA = null;
  function loadData() {
    if (DATA) return Promise.resolve(DATA);
    return fetch("content/" + lang() + ".json", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) { DATA = d; return d; });
  }
  function esc2(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function build(d) {
    var items = ((d.services && d.services.items) || []).filter(function (x) { return x.price; }).slice(0, 6);
    if (!items.length) return "";
    var c = d.calc || {};
    return '<section class="calc" id="calc" data-msg-hdr="' + esc2(c.msgHdr) + '" data-unit="' + esc2(c.unit) + '"' +
      ' data-pick-l="' + esc2(c.pickL) + '" data-total-l="' + esc2(c.totalL) + '"><div class="container"><div class="calc-in">' +
      '<div class="calc-hd"><span class="kicker">' + esc2(c.kicker) + "</span><h2>" + esc2(c.h) + "</h2><p>" + esc2(c.p) + "</p></div>" +
      '<div class="calc-bd">' +
      '<div class="calc-f"><span class="calc-l">' + esc2(c.pickL) + '<b id="lyCount">0</b></span><div class="calc-opts" id="lyPick">' +
      items.map(function (x) {
        return '<button type="button" data-price="' + x.price + '" data-name="' + esc2(x.name) + '" aria-pressed="false"><i>+</i>' + esc2(x.name) + "<small>" + x.price + "</small></button>";
      }).join("") + "</div></div>" +
      '<div class="calc-out"><span>' + esc2(c.totalL) + '</span><b id="lyTotal">0</b><small>' + esc2(c.unit) + "</small></div>" +
      '<a class="btn wa calc-cta" id="lyCta" href="#" target="_blank" rel="noopener">' + esc2(c.cta) + "</a>" +
      '<p class="calc-note">' + esc2(c.note) + "</p>" +
      "</div></div></div></section>";
  }
  function calc() {
    if (document.getElementById("calc")) return;
    if (!isHome()) return;
    var host = document.getElementById("main");
    if (!host || !host.children.length) return;
    loadData().then(function (d) {
      if (document.getElementById("calc") || !isHome()) return;
      var html = build(d);
      if (!html) return;
      host.insertAdjacentHTML("beforeend", html);
      wire();
    }).catch(function () {});
  }
  function wire() {
    var box = document.getElementById("calc");
    if (!box || box.__w) return;
    box.__w = 1;
    var tot = document.getElementById("lyTotal"), cnt = document.getElementById("lyCount");
    var cta = document.getElementById("lyCta");
    var unit = box.getAttribute("data-unit") || "";
    function chosen() {
      var out = [];
      Array.prototype.forEach.call(box.querySelectorAll("#lyPick button.on"), function (b) {
        out.push({ price: parseFloat(b.getAttribute("data-price")) || 0, name: b.getAttribute("data-name") });
      });
      return out;
    }
    function render() {
      var list = chosen(), total = 0;
      list.forEach(function (x) { total += x.price; });
      animNum(tot, total);
      if (cnt) cnt.textContent = list.length;
      var msg = box.getAttribute("data-msg-hdr") + "\n" +
        list.map(function (x) { return "• " + x.name + " — " + x.price + " " + unit; }).join("\n") +
        (list.length ? "\n" + box.getAttribute("data-total-l") + ": " + total + " " + unit : "");
      if (cta) {
        cta.href = list.length ? waLink(msg) : "#";
        cta.classList.toggle("off", !list.length);
        cta.style.opacity = list.length ? "" : ".5";
      }
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("#lyPick button");
      if (!b) return;
      var on = b.classList.toggle("on");
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.querySelector("i").textContent = on ? "✓" : "+";
      render();
    });
    render();
    enhance();
  }

  function boot() {
    var host = document.getElementById("main");
    if (host && !host.__mo) {
      host.__mo = 1;
      new MutationObserver(function () { setTimeout(function () { enhance(); calc(); }, 60); }).observe(host, { childList: true });
    }
    enhance(); calc();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  var iv = setInterval(function () {
    var host = document.getElementById("main");
    if (host && host.children.length) { clearInterval(iv); boot(); }
  }, 80);
})();
