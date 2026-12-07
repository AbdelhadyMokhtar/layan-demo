/* Original vector artwork, generated in code. Colours come from the active preset (classes f1-f4 / s1-s4),
   so every illustration recolours with the theme. No photos, no third-party assets. */
(function () {
  function c(n, v) { return "f" + (((n - 1 + (v || 0)) % 4) + 1); }
  function s(n, v) { return "s" + (((n - 1 + (v || 0)) % 4) + 1); }
  function rot(n, cx, cy, step, fn) { var o = ""; for (var i = 0; i < n; i++) o += '<g transform="rotate(' + (i * step) + " " + cx + " " + cy + ')">' + fn(i) + "</g>"; return o; }
  function wrap(vb, inner, label) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + (label || "") + '"' + (label ? "" : ' aria-hidden="true"') + ">" + inner + "</svg>";
  }
  var K = {};
  K.arch = function (v) {
    return '<rect class="' + c(2, v) + '" width="400" height="300"/><circle class="' + c(3, v) + '" cx="92" cy="78" r="38" opacity=".55"/>' +
      '<path class="' + c(4, v) + '" d="M110 300V150a90 90 0 0 1 180 0v150z"/><path class="' + c(1, v) + '" d="M140 300V158a60 60 0 0 1 120 0v142z" opacity=".9"/>' +
      '<ellipse class="' + c(3, v) + '" cx="318" cy="238" rx="12" ry="38" transform="rotate(25 318 238)"/><ellipse class="' + c(1, v) + '" cx="344" cy="250" rx="10" ry="32" transform="rotate(50 344 250)"/>' +
      '<ellipse class="' + c(3, v) + '" cx="60" cy="250" rx="12" ry="34" transform="rotate(-30 60 250)"/><rect class="' + c(3, v) + '" y="276" width="400" height="24"/>';
  };
  K.bloom = function (v) {
    return '<rect class="' + c(4, v) + '" width="400" height="300"/>' +
      rot(8, 200, 150, 45, function () { return '<ellipse class="' + c(1, v) + '" cx="200" cy="92" rx="26" ry="58" opacity=".78"/>'; }) +
      rot(8, 200, 150, 45, function () { return '<ellipse class="' + c(3, v) + '" cx="200" cy="112" rx="11" ry="34" opacity=".6" transform="rotate(22.5 200 150)"/>'; }) +
      '<circle class="' + c(2, v) + '" cx="200" cy="150" r="22"/><circle class="' + c(3, v) + '" cx="200" cy="150" r="9"/>' +
      '<circle class="' + c(3, v) + '" cx="46" cy="52" r="7"/><circle class="' + c(1, v) + '" cx="356" cy="238" r="10"/><circle class="' + c(3, v) + '" cx="340" cy="60" r="5"/><circle class="' + c(1, v) + '" cx="64" cy="244" r="6"/>';
  };
  K.bottles = function (v) {
    return '<rect class="' + c(2, v) + '" width="400" height="300"/><rect class="' + c(3, v) + '" x="40" y="236" width="320" height="10" rx="5"/>' +
      '<rect class="' + c(1, v) + '" x="86" y="128" width="64" height="108" rx="14"/><rect class="' + c(3, v) + '" x="104" y="104" width="28" height="26" rx="6"/><rect class="' + c(4, v) + '" x="98" y="152" width="40" height="46" rx="8" opacity=".85"/>' +
      '<rect class="' + c(3, v) + '" x="172" y="84" width="56" height="152" rx="12"/><rect class="' + c(1, v) + '" x="188" y="58" width="24" height="28" rx="6"/><rect class="' + c(4, v) + '" x="182" y="120" width="36" height="60" rx="8" opacity=".85"/>' +
      '<rect class="' + c(4, v) + '" x="252" y="152" width="62" height="84" rx="31"/><rect class="' + c(1, v) + '" x="270" y="128" width="26" height="26" rx="6"/><circle class="' + c(2, v) + '" cx="283" cy="196" r="14"/>' +
      '<ellipse class="' + c(1, v) + '" cx="344" cy="214" rx="9" ry="26" transform="rotate(20 344 214)"/>';
  };
  K.stones = function (v) {
    return '<rect class="' + c(4, v) + '" width="400" height="300"/><path class="' + s(1, v) + '" fill="none" stroke-width="3" d="M0 250q50-18 100 0t100 0 100 0 100 0" opacity=".6"/><path class="' + s(3, v) + '" fill="none" stroke-width="3" d="M0 272q50-18 100 0t100 0 100 0 100 0" opacity=".5"/>' +
      '<ellipse class="' + c(3, v) + '" cx="200" cy="226" rx="86" ry="26"/><ellipse class="' + c(1, v) + '" cx="204" cy="188" rx="64" ry="22"/><ellipse class="' + c(2, v) + '" cx="198" cy="156" rx="44" ry="17"/><ellipse class="' + c(3, v) + '" cx="201" cy="130" rx="26" ry="12"/>' +
      '<ellipse class="' + c(1, v) + '" cx="76" cy="236" rx="30" ry="14"/><ellipse class="' + c(3, v) + '" cx="326" cy="238" rx="24" ry="11"/>' +
      '<ellipse class="' + c(1, v) + '" cx="330" cy="130" rx="8" ry="22" transform="rotate(25 330 130)"/><ellipse class="' + c(3, v) + '" cx="350" cy="146" rx="7" ry="20" transform="rotate(55 350 146)"/>';
  };
  K.leaves = function (v) {
    var o = '<rect class="' + c(3, v) + '" width="400" height="300" opacity=".95"/><path class="' + s(2, v) + '" fill="none" stroke-width="5" stroke-linecap="round" d="M-10 270C110 230 180 160 300 40"/>';
    var pts = [[40, 258, -55], [90, 238, 35], [130, 208, -60], [172, 178, 30], [212, 140, -62], [250, 104, 28], [286, 64, -60]];
    pts.forEach(function (p, i) { o += '<ellipse class="' + c(i % 2 ? 2 : 4, v) + '" cx="' + p[0] + '" cy="' + p[1] + '" rx="16" ry="44" transform="rotate(' + p[2] + " " + p[0] + " " + p[1] + ')" opacity=".92"/>'; });
    return o + '<circle class="' + c(1, v) + '" cx="338" cy="236" r="46" opacity=".55"/><circle class="' + c(2, v) + '" cx="338" cy="236" r="20"/>';
  };
  K.mirror = function (v) {
    return '<rect class="' + c(2, v) + '" width="400" height="300"/><ellipse class="' + c(3, v) + '" cx="200" cy="146" rx="96" ry="124"/><ellipse class="' + c(4, v) + '" cx="200" cy="146" rx="80" ry="108"/>' +
      '<path class="' + c(2, v) + '" d="M150 90q50-24 100 0" fill="none" stroke-width="6" stroke-linecap="round" stroke="currentColor" opacity=".0"/><path class="' + s(2, v) + '" fill="none" stroke-width="7" stroke-linecap="round" opacity=".8" d="M142 112q14-34 46-46"/>' +
      '<rect class="' + c(3, v) + '" x="188" y="268" width="24" height="32" rx="6"/><path class="' + c(1, v) + '" d="M320 60l8 20 20 8-20 8-8 20-8-20-20-8 20-8z"/><path class="' + c(1, v) + '" d="M70 200l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/>';
  };
  K.waves = function (v) {
    return '<rect class="' + c(2, v) + '" width="400" height="300"/><circle class="' + c(1, v) + '" cx="290" cy="98" r="52" opacity=".85"/>' +
      '<path class="' + c(4, v) + '" d="M0 170q50-36 100 0t100 0 100 0 100 0V300H0z"/><path class="' + c(1, v) + '" d="M0 206q50-36 100 0t100 0 100 0 100 0V300H0z" opacity=".9"/><path class="' + c(3, v) + '" d="M0 244q50-36 100 0t100 0 100 0 100 0V300H0z"/>';
  };
  K.candle = function (v) {
    return '<rect class="' + c(3, v) + '" width="400" height="300"/><circle class="' + c(1, v) + '" cx="200" cy="112" r="92" opacity=".35"/><circle class="' + c(1, v) + '" cx="200" cy="112" r="56" opacity=".4"/>' +
      '<rect class="' + c(4, v) + '" x="168" y="140" width="64" height="118" rx="10"/><rect class="' + c(2, v) + '" x="168" y="140" width="64" height="16" rx="8"/><rect class="' + s(3, v) + '" x="198" y="120" width="4" height="22" rx="2" fill="#3b2a2a"/>' +
      '<path class="' + c(1, v) + '" d="M200 66c26 26 20 48 0 56-20-8-26-30 0-56z"/><path class="' + c(2, v) + '" d="M200 90c10 10 8 22 0 26-8-4-10-16 0-26z"/>' +
      '<ellipse class="' + c(4, v) + '" cx="96" cy="262" rx="34" ry="12"/><ellipse class="' + c(2, v) + '" cx="98" cy="246" rx="22" ry="9"/><ellipse class="' + c(4, v) + '" cx="318" cy="264" rx="28" ry="10"/><rect class="' + c(2, v) + '" y="270" width="400" height="30" opacity=".5"/>';
  };
  K.scissors = function (v) {
    return '<rect class="' + c(4, v) + '" width="400" height="300"/><g transform="translate(200 150)"><g transform="rotate(-24)"><rect class="' + c(3, v) + '" x="-6" y="-120" width="12" height="130" rx="6"/><circle class="' + s(1, v) + '" cx="0" cy="48" r="30" fill="none" stroke-width="12"/></g><g transform="rotate(24)"><rect class="' + c(1, v) + '" x="-6" y="-120" width="12" height="130" rx="6"/><circle class="' + s(3, v) + '" cx="0" cy="48" r="30" fill="none" stroke-width="12"/></g><circle class="' + c(2, v) + '" r="9"/></g>' +
      '<path class="' + s(1, v) + '" fill="none" stroke-width="4" stroke-linecap="round" opacity=".6" d="M40 70q40-30 80 0M300 250q40-30 70 0"/>';
  };
  K.lotus = function (v) {
    var o = '<rect class="' + c(2, v) + '" width="400" height="300"/><ellipse class="' + c(4, v) + '" cx="200" cy="244" rx="150" ry="30"/>';
    [[-70, 4], [70, 4], [-38, 2], [38, 2]].forEach(function (a) { o += '<path class="' + c(a[1] === 4 ? 3 : 1, v) + '" transform="rotate(' + a[0] + " 200 238)" + '" d="M200 238C150 190 170 120 200 96c30 24 50 94 0 142z" opacity=".88"/>'; });
    return o + '<path class="' + c(1, v) + '" d="M200 238C160 196 176 128 200 96c24 32 40 100 0 142z"/><path class="' + c(2, v) + '" d="M200 238C184 206 188 160 200 140c12 20 16 66 0 98z" opacity=".8"/><circle class="' + c(3, v) + '" cx="330" cy="70" r="26" opacity=".6"/>';
  };
  K.hero = function (v) {
    return '<rect class="' + c(2, v) + '" width="500" height="560" rx="250" ry="250" opacity="0"/>' +
      '<path class="' + c(4, v) + '" d="M20 560V230a230 230 0 0 1 460 0v330z"/><path class="' + c(2, v) + '" d="M62 560V236a188 188 0 0 1 376 0v324z"/>' +
      '<circle class="' + c(1, v) + '" cx="250" cy="226" r="92" opacity=".9"/><circle class="' + c(3, v) + '" cx="250" cy="226" r="60" opacity=".55"/>' +
      rot(8, 250, 400, 45, function () { return '<ellipse class="' + c(1, v) + '" cx="250" cy="352" rx="22" ry="46" opacity=".0"/>'; }) +
      '<g transform="translate(250 456)">' + rot(7, 0, 0, 25.7, function (i) { return '<ellipse class="' + c(i % 2 ? 3 : 1, v) + '" cx="0" cy="-60" rx="26" ry="64" transform="rotate(-77 0 0)" opacity=".92"/>'; }) + '<ellipse class="' + c(4, v) + '" cy="-8" rx="24" ry="12"/></g>' +
      '<ellipse class="' + c(3, v) + '" cx="96" cy="470" rx="16" ry="64" transform="rotate(-18 96 470)"/><ellipse class="' + c(1, v) + '" cx="132" cy="494" rx="13" ry="48" transform="rotate(26 132 494)"/>' +
      '<ellipse class="' + c(3, v) + '" cx="404" cy="470" rx="16" ry="64" transform="rotate(18 404 470)"/><ellipse class="' + c(1, v) + '" cx="368" cy="494" rx="13" ry="48" transform="rotate(-26 368 494)"/>' +
      '<rect class="' + c(3, v) + '" y="524" width="500" height="36"/>' +
      '<path class="' + c(1, v) + '" d="M392 96l9 22 22 9-22 9-9 22-9-22-22-9 22-9z"/><path class="' + c(3, v) + '" d="M104 130l6 15 15 6-15 6-6 15-6-15-15-6 15-6z"/>';
  };
  var order = ["arch", "bloom", "bottles", "stones", "leaves", "mirror", "waves", "candle", "scissors", "lotus"];
  var BYCAT = { hair: ["scissors", "mirror", "waves", "leaves"], nails: ["bottles", "bloom"], skin: ["lotus", "bloom", "mirror"], spa: ["stones", "candle", "lotus"], makeup: ["mirror", "arch", "bottles"] };

  var SKIN = ["#f1c4a0", "#e3ad86", "#c98e68", "#f6d6bd", "#b87a57"];
  var HAIR = ["#2b1d1a", "#4a2f24", "#7a4a31", "#1f1816", "#5c3b2b"];
  function avatar(o) {
    o = o || {}; var sk = SKIN[(o.skin || 0) % SKIN.length], hr = HAIR[(o.hair || 0) % HAIR.length], st = o.style || "long", v = o.v || 0;
    var back = "", front = "";
    if (st === "long") { back = '<path d="M52 126c-8-60 8-92 48-92s56 32 48 92c-4 22-12 40-12 60H64c0-20-8-38-12-60z" fill="' + hr + '"/>'; front = '<path d="M64 92c10-22 24-30 40-26 14 4 28 12 32 30-18-6-46-14-72-4z" fill="' + hr + '"/>'; }
    if (st === "bob") { back = '<path d="M54 120c-6-56 6-84 46-84s52 28 46 84c-2 14-8 22-16 22H70c-8 0-14-8-16-22z" fill="' + hr + '"/>'; front = '<path d="M62 90c8-20 22-30 40-28 18 2 30 12 34 30-26-14-50-8-74-2z" fill="' + hr + '"/>'; }
    if (st === "bun") { back = '<circle cx="100" cy="30" r="20" fill="' + hr + '"/>'; front = '<path d="M62 96c0-30 16-46 38-46s38 16 38 46c-14-14-26-22-38-22S74 82 62 96z" fill="' + hr + '"/>'; }
    if (st === "short") { front = '<path d="M62 98c-4-34 12-52 38-52s42 18 38 52c-8-16-18-26-38-26s-30 10-38 26z" fill="' + hr + '"/>'; }
    var hijab = st === "hijab";
    var head = hijab
      ? '<path class="' + c(3, v) + '" d="M48 140c-10-60 8-102 52-102s62 42 52 102c-4 24-14 40-14 56H62c0-16-10-32-14-56z"/><ellipse cx="100" cy="102" rx="34" ry="42" fill="' + sk + '"/><path class="' + c(3, v) + '" d="M64 90c8-28 24-38 36-38s28 10 36 38c-14-12-26-18-36-18s-22 6-36 18z"/>'
      : '<ellipse cx="100" cy="102" rx="36" ry="42" fill="' + sk + '"/>';
    var face = '<path d="M84 104q4 4 8 0M108 104q4 4 8 0" stroke="#3a2a2a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M92 124q8 7 16 0" stroke="#a24b55" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="82" cy="116" r="6" fill="#e48f8f" opacity=".35"/><circle cx="118" cy="116" r="6" fill="#e48f8f" opacity=".35"/>';
    return '<circle class="' + c(2, v) + '" cx="100" cy="100" r="100"/>' + back + '<path class="' + c(1, v) + '" d="M20 200c0-34 30-52 80-52s80 18 80 52z"/><rect x="88" y="132" width="24" height="26" rx="10" fill="' + sk + '"/>' + head + (hijab ? "" : "") + front + face;
  }
  var SVG = {
    make: function (kind, v, label) { return wrap("0 0 400 300", (K[kind] || K.bloom)(v || 0), label); },
    hero: function (label) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 560" role="img" aria-label="' + (label || "") + '">' + K.hero(0) + "</svg>"; },
    forCategory: function (cat, i, label) { var l = BYCAT[cat] || order; return SVG.make(l[(i || 0) % l.length], (i || 0), label); },
    avatar: function (o, label) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="' + (label || "") + '">' + avatar(o) + "</svg>"; },
    logo: function () { return '<svg viewBox="0 0 64 64" aria-hidden="true" class="logo-mark"><rect width="64" height="64" rx="18" class="f1"/><g class="f2">' + rot(3, 32, 32, 60, function () { return '<ellipse cx="32" cy="19" rx="7" ry="13"/>'; }) + '</g><circle cx="32" cy="32" r="5" class="f1"/></svg>'; },
    kinds: order
  };
  window.SalonArt = SVG;
})();
