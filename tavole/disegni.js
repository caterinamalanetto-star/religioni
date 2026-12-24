/* Piatti disegnati in SVG per "Due Natali, la stessa tavola".
   Ogni funzione restituisce un gruppo su un riquadro 220 x 150, piatto centrato in (110, 96). */
window.Piatti = (function () {
  "use strict";
  var seed = 1;
  function S(n) { seed = n; }
  function r() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function n(v) { return Math.round(v * 10) / 10; }
  function el(cx, cy, rx, ry, f, x) { return '<ellipse cx="' + n(cx) + '" cy="' + n(cy) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + f + '"' + (x ? " " + x : "") + "/>"; }
  function pa(d, f, x) { return '<path d="' + d + '" fill="' + (f || "none") + '"' + (x ? " " + x : "") + "/>"; }
  function st(c, w, x) { return 'stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x ? " " + x : ""); }
  function g(x, y, a, k, s) { return '<g transform="translate(' + n(x) + " " + n(y) + ") rotate(" + n(a) + ") scale(" + k + ')">' + s + "</g>"; }
  function plate() { return el(112, 108, 98, 34, "#000", 'opacity=".12"') + el(110, 101, 98, 38, "#c9ccd3") + el(110, 97, 98, 38, "#fdfaf3") + el(110, 97, 91, 34, "none", st("#3b5590", 2)) + el(110, 99, 68, 23, "#efe9dc"); }
  function herb(x, y, a, k) { return g(x, y, a, k, pa("M0 0Q6 -8 14 -10", null, st("#3f7434", 1.4)) + el(6, -9, 4, 2.4, "#4f8a3f", 'transform="rotate(-50 6 -9)"') + el(12, -5, 4, 2.4, "#3f7434", 'transform="rotate(10 12 -5)"') + el(16, -11, 4.2, 2.6, "#62a04e", 'transform="rotate(-25 16 -11)"')); }

  function ciotola(ru) {                       // kutia / sochivo
    S(ru ? 23 : 9);
    var c = ru ? ["#b5452f", "#8c3020", "#d9694d"] : ["#2f5fae", "#234a8a", "#5e8bd0"], o = el(112, 132, 62, 9, "#000", 'opacity=".14"');
    o += pa("M36 68H184Q180 118 138 131H82Q40 118 36 68Z", c[0]) + pa("M150 68H184Q180 118 138 131H118Q152 112 150 68Z", c[1]) + pa("M46 78Q50 104 70 118", null, st(c[2], 5, 'opacity=".8"'));
    var z = "M41 90"; for (var i = 1; i <= 24; i++) z += "L" + n(41 + i * 5.75) + " " + (90 + (i % 2 ? 9 : 0)); o += pa(z, null, st("#fdf6e6", 2.4)) ;
    o += el(110, 68, 74, 22, c[1]) + el(110, 67, 70, 19.5, "#e9c987") + el(110, 62, 58, 16, "#efd397");
    for (i = 0; i < 150; i++) { var a = r() * 6.283, q = Math.sqrt(r()), x = 110 + Math.cos(a) * q * 64, y = 65 - (1 - q) * 9 + Math.sin(a) * q * 15; o += el(x, y, 3.7, 2.1, ["#d9a955", "#f5dfae", "#e6bf74", "#c8923f"][i % 4], 'transform="rotate(' + n(r() * 180) + " " + n(x) + " " + n(y) + ')"'); }
    for (i = 0; i < (ru ? 9 : 60); i++) { a = r() * 6.283; q = Math.sqrt(r()); x = 110 + Math.cos(a) * q * 58; y = 63 - (1 - q) * 9 + Math.sin(a) * q * 13; o += ru ? el(x, y, 4.6, 3.2, i % 2 ? "#a3222f" : "#4a2316") + el(x - 1.3, y - 1, 1.3, .8, "#fff", 'opacity=".55"') : el(x, y, 1.2, 1, "#22252e"); }
    o += pa("M70 60Q90 46 108 58T150 54", null, st("#d98a1c", 3.4, 'opacity=".85"')) + pa("M72 59Q90 46 106 56", null, st("#ffd98a", 1.1));
    if (!ru) [[92, 52, 10], [126, 58, -20], [112, 47, 40]].forEach(function (w) { o += g(w[0], w[1], w[2], 1, el(0, 0, 8, 5.6, "#9a6433") + pa("M-6 0Q-3 -4 0 0T6 0M0 -5V5", null, st("#6e4220", 1.3))); });
    return o;
  }
  function caraffa() {                         // uzvar / vzvar: bevanda di frutta secca
    S(5);
    var o = el(108, 138, 74, 8, "#000", 'opacity=".13"');
    o += pa("M126 44Q168 40 164 80Q160 106 128 106", null, st("#b9d3dd", 9)) + pa("M126 44Q168 40 164 80Q160 106 128 106", null, st("#e6f2f6", 3.5));
    o += pa("M62 26H130L128 46Q142 62 142 92Q142 126 124 137H66Q48 126 48 92Q48 62 64 46Z", "#dcecf1") + pa("M58 58H132Q139 72 139 92Q139 124 122 134H68Q51 124 51 92Q51 72 58 58Z", "#b4581c") + pa("M112 58H132Q139 72 139 92Q139 124 122 134H104Q124 116 112 58Z", "#8f3f12");
    o += el(95, 58, 37, 6.5, "#d27a31") + el(96, 26, 34, 6, "#c4dbe3") + el(96, 26, 29, 4.4, "#eef6f8");
    [[70, 122, 12, 9, "#6b2a15"], [118, 121, 11, 8, "#53200f"], [94, 126, 12, 8, "#7d3417"], [82, 112, 8, 6, "#4a1a10"], [108, 110, 9, 6, "#c9741f"]].forEach(function (f) { o += el(f[0], f[1], f[2], f[3], f[4]); });
    [[78, 74, 13], [112, 82, -20], [90, 96, 30]].forEach(function (f) { o += g(f[0], f[1], f[2], 1, el(0, 0, 12, 9, "#d9973f") + el(0, 0, 9.5, 7, "#f2c778") + pa("M-3 0L3 0M0 -2.500V2.500", null, st("#7a3b14", 1.6))); });
    o += pa("M59 66Q53 92 63 118", null, st("#fff", 4, 'opacity=".5"')) + pa("M62 26L54 22", null, st("#c4dbe3", 5));
    return o + pa("M168 100H206L202 134Q187 140 172 134Z", "#dcecf1") + pa("M170 110H204L201.500 132Q187 137 172.500 132Z", "#b4581c") + el(187, 110, 17, 3.6, "#d27a31") + el(187, 100, 19, 4, "none", st("#b9d3dd", 1.8)) + pa("M174 116L176 129", null, st("#fff", 2.4, 'opacity=".55"'));
  }
  function borsch() {
    S(31);
    var o = el(112, 128, 78, 11, "#000", 'opacity=".13"') + pa("M20 80H200Q194 118 146 129H74Q26 118 20 80Z", "#fdfaf3") + pa("M160 80H200Q194 118 146 129H120Q166 114 160 80Z", "#dcd8ce") + pa("M27 98Q34 112 60 121Q110 132 160 121Q186 112 193 98", null, st("#3b5590", 2.2)), i, x, y, a, q;
    o += el(110, 80, 90, 28, "#e9e5da") + el(110, 80, 90, 28, "none", st("#3b5590", 2)) + el(110, 82, 78, 22, "#8e1228") + el(106, 79, 70, 18, "#ad1a33");
    for (i = 0; i < 26; i++) { a = r() * 6.283; q = Math.sqrt(r()); x = 110 + Math.cos(a) * q * 62; y = 80 + Math.sin(a) * q * 15; o += g(x, y, r() * 180, 1, '<rect x="-8" y="-1.600" width="16" height="3.200" rx="1.500" fill="' + ["#d43a55", "#f0a23b", "#e8c9a0", "#c92644"][i % 4] + '"/>'); }
    for (i = 0; i < 9; i++) { a = r() * 6.283; q = .3 + r() * .6; o += el(110 + Math.cos(a) * q * 62, 80 + Math.sin(a) * q * 14, 4.4, 2.2, "#f08aa0", 'opacity=".55"'); }
    [[84, 76, -10], [122, 71, 15], [138, 86, -5], [102, 90, 8]].forEach(function (v) { o += g(v[0], v[1], v[2], 1, pa("M-13 4Q-12 -9 0 -10Q12 -9 13 4Q0 9 -13 4Z", "#f2dcae") + pa("M0 -10Q12 -9 13 4Q6 7 2 6.500Q9 -2 0 -10Z", "#d9b97c") + pa("M-6 -4Q0 -8 6 -4", null, st("#fff5dc", 1.5))); });
    return o + herb(108, 82, 0, .9) + herb(66, 86, -30, .8) + herb(152, 76, 20, .8);
  }
  function varenyky() {
    S(14); var o = plate();
    function v(x, y, a, k) { var p = "", i; for (i = 0; i <= 8; i++) { var t = Math.PI - i / 8 * Math.PI; p += pa("M" + n(Math.cos(t) * 22) + " " + n(-Math.sin(t) * 17) + "L" + n(Math.cos(t) * 26) + " " + n(-Math.sin(t) * 21), null, st("#cfa765", 1.8)); }
      return g(x, y, a, k, pa("M-27 3Q-26 -22 0 -23Q26 -22 27 3Q0 13 -27 3Z", "#e9cf9a") + p + pa("M-22 3Q-20 -16 0 -17Q20 -16 22 3Q0 11 -22 3Z", "#f7e6bd") + pa("M2 -17Q20 -16 22 3Q12 7 4 7.500Q17 -4 2 -17Z", "#e2c388") + pa("M-15 -2Q-12 -11 -2 -12", null, st("#fffaf0", 3))); }
    [[62, 92, -8, 1], [106, 86, 6, 1], [150, 91, 12, 1], [82, 108, 4, 1], [128, 109, -6, 1], [86, 78, -12, .96], [128, 78, 10, .96], [107, 97, 2, 1], [108, 66, -4, .94]].sort(function (a, b) { return a[1] - b[1]; }).forEach(function (q) { o += v.apply(null, q); });
    for (var i = 0; i < 34; i++) { var x = 58 + r() * 104, y = 60 + r() * 52; o += g(x, y, r() * 180, 1, '<rect x="-3.500" y="-1.200" width="7" height="2.400" rx="1.200" fill="' + ["#c9822c", "#a9601a", "#e0a04a"][i % 3] + '"/>'); }
    return o + herb(100, 72, 10, .9) + herb(142, 98, -20, .8);
  }
  function holubtsi() {
    S(3); var o = plate() + el(110, 101, 74, 22, "#d8542f") + el(104, 97, 62, 16, "#e8703f");
    function h(x, y, a) { return g(x, y, a, 1, el(2, 13, 31, 7, "#8c2f18", 'opacity=".45"') + pa("M-31 -2Q-32 -14 -20 -15H20Q32 -14 31 -1Q31 13 18 14H-18Q-31 13 -31 -2Z", "#8fae4c") + pa("M-31 -2Q-30 13 -18 14H18Q31 13 31 -1Q20 8 0 7T-31 -2Z", "#66873a") + pa("M-26 -7Q0 -14 26 -8M-14 -14Q-10 -4 -16 9M6 -14Q12 -4 8 12M20 -13Q24 -4 20 10", null, st("#c9dc8b", 1.6)) + el(30, -1, 5, 10, "#a9c566") + el(30, -1, 3, 6.5, "#e8d3a8") + pa("M-22 -11Q-8 -14 8 -13", null, st("#e6f0bd", 2.4, 'opacity=".9"'))); }
    o += h(76, 82, -9) + h(138, 80, 8) + h(58, 101, -4) + h(112, 100, 3) + h(160, 102, 7) + h(107, 68, 0);
    o += pa("M78 62Q96 54 116 60Q134 66 128 74Q118 70 112 78Q106 70 94 74Q80 74 78 62Z", "#e05a30") + pa("M86 63Q98 58 110 62", null, st("#ffad82", 2.2));
    return o + herb(104, 66, -5, .9) + herb(150, 92, 15, .8);
  }
  function kolach() {
    var o = plate(), i, seg = [], N = 18;
    for (i = 0; i < N; i++) { var a = i / N * Math.PI * 2; seg.push([110 + Math.cos(a) * 58, 90 + Math.sin(a) * 24, a, i]); }
    function layer(k, dy, c) { var s = ""; seg.slice().sort(function (a, b) { return a[1] - b[1]; }).forEach(function (q) { var x = 110 + (q[0] - 110) * k, y = 90 + dy + (q[1] - 90) * k, t = Math.atan2(Math.cos(q[2]) * 24, -Math.sin(q[2]) * 58) * 180 / Math.PI + (q[3] % 2 ? 28 : -28); s += g(x, y, t, 1, el(0, 3, 17, 10, c[0]) + el(0, 0, 16, 9.4, c[1]) + el(-2, -2.5, 11, 4.6, c[2]) + pa("M-9 -4Q-2 -7 6 -5", null, st("#ffe2a6", 1.8))); }); return s; }
    o += layer(1, 4, ["#7f4415", "#b9702a", "#d08a3a"]) + layer(.78, -11, ["#8f4d18", "#c67d30", "#e0a04b"]);
    for (i = 0; i < 30; i++) { S(100 + i * 7); r(); var b = r() * 6.283; o += el(110 + Math.cos(b) * (40 + r() * 16), 78 + Math.sin(b) * 19, 1.1, .9, "#23262e"); }
    return o + el(110, 82, 17, 6, "#5f3210") + pa("M103 34H117V82Q110 86 103 82Z", "#fdf6e6") + pa("M112 34H117V82Q115 84 112 84.500Z", "#e2d3b2") + el(110, 34, 7, 2.4, "#fffdf6") + pa("M110 33V27", null, st("#4a3a22", 1.6)) + '<g class="fiamma" style="transform-origin:110px 28px">' + pa("M110 28C102 22 105 13 110 4C115 13 118 22 110 28Z", "#f59a23") + pa("M110 27C106 23 107 18 110 12C113 18 114 23 110 27Z", "#ffe27a") + "</g>";
  }
  function oca() {
    S(8); var o = plate(), i;
    [[38, 92, "#c8392c"], [182, 92, "#c8392c"], [56, 114, "#d9a62e"], [166, 114, "#c8392c"]].forEach(function (m) { o += el(m[0], m[1] + 12, 15, 5, "#000", 'opacity=".12"') + el(m[0], m[1], 15, 14, m[2]) + pa("M" + (m[0] + 2) + " " + (m[1] - 13) + "Q" + (m[0] + 20) + " " + (m[1] - 8) + " " + (m[0] + 11) + " " + (m[1] + 10) + "Q" + (m[0] + 14) + " " + (m[1] - 4) + " " + (m[0] + 2) + " " + (m[1] - 13) + "Z", "#000", 'opacity=".16"') + el(m[0] - 5, m[1] - 5, 4, 3, "#fff", 'opacity=".5"') + pa("M" + m[0] + " " + (m[1] - 12) + "q0 -5 4 -8", null, st("#5b3a24", 1.8)); });
    for (i = 0; i < 7; i++) o += herb(46 + i * 21, 118 + Math.sin(i) * 4, r() * 60 - 40, 1.05);
    o += pa("M46 92C42 62 72 44 108 44C146 44 178 62 176 92C174 114 142 122 110 121C78 121 48 114 46 92Z", "#a4571c") + pa("M52 86C52 62 78 48 108 48C140 48 166 62 168 84C160 104 134 108 108 108C82 108 56 104 52 86Z", "#c6752a") + pa("M66 76C72 60 92 53 112 54C132 55 148 62 152 74C138 86 118 82 104 86C88 90 72 88 66 76Z", "#dd9440") + pa("M78 68Q92 58 114 59", null, st("#f8cd86", 5));
    o += pa("M110 50Q114 76 108 106", null, st("#8a4513", 2.2, 'opacity=".6"'));
    o += g(62, 96, -18, 1, pa("M-22 -6Q-10 -24 12 -16Q26 -8 18 6Q4 18 -14 8Q-24 4 -22 -6Z", "#b5651f") + pa("M-14 -8Q-4 -18 10 -12", null, st("#eab063", 4)) + pa("M-22 0L-38 8", null, st("#f1e2c4", 6)) + el(-39, 6, 4, 3.4, "#fbf3df") + el(-37, 11, 4, 3.4, "#fbf3df"));
    o += g(160, 96, 18, 1, pa("M22 -6Q10 -24 -12 -16Q-26 -8 -18 6Q-4 18 14 8Q24 4 22 -6Z", "#8f4a14") + pa("M-10 -13Q2 -18 12 -10", null, st("#d08f47", 3.4)) + pa("M22 0L38 8", null, st("#e8d7b5", 6)) + el(39, 6, 4, 3.4, "#fbf3df") + el(37, 11, 4, 3.4, "#fbf3df"));
    for (i = 0; i < 26; i++) o += el(70 + r() * 80, 58 + r() * 40, 1.2, 1, i % 2 ? "#8a4513" : "#f3c983", 'opacity=".8"');
    return o + herb(104, 52, 0, 1);
  }
  function vinegret() {
    S(77); var o = plate(), i, p = [];
    for (i = 0; i < 150; i++) { var a = r() * 6.283, q = Math.sqrt(r()); p.push([110 + Math.cos(a) * q * 66, 98 + Math.sin(a) * q * 20 - (1 - q * q) * 40, r()]); }
    for (i = 0; i < 80; i++) { a = r() * 2 - 1; q = r(); p.push([110 + a * 52, 66 + a * a * 22 + q * (46 - a * a * 22), r()]); }
    o += pa("M42 100Q60 58 110 54Q160 58 178 100Q150 122 110 122Q70 122 42 100Z", "#8e1646");
    p.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (c, j) {
      var k = [["#a81c55", "#7a1039", "#d04a80"], ["#a81c55", "#7a1039", "#d04a80"], ["#f3dfa6", "#d3b56e", "#fff3cf"], ["#ee8a2c", "#bf6214", "#ffb566"], ["#c32a63", "#8a1544", "#e46f9a"], ["#8fae4c", "#66873a", "#bcd47c"]][j % 6], s = 5 + c[2] * 1.6;
      o += j % 11 === 3 ? el(c[0], c[1], 4, 3.8, "#6fa23c") + el(c[0] - 1.2, c[1] - 1.3, 1.2, 1, "#d5ecab") : g(c[0], c[1], c[2] * 30 - 15, 1, pa("M" + -s + " -2L0 " + n(-s * .8) + "L" + s + " -2L0 3Z", k[2]) + pa("M" + -s + " -2L0 3V" + n(s + 3) + "L" + -s + " " + n(s - 2) + "Z", k[0]) + pa("M" + s + " -2L0 3V" + n(s + 3) + "L" + s + " " + n(s - 2) + "Z", k[1]));
    });
    return o + herb(102, 60, 0, 1.1) + herb(68, 92, -30, .8) + herb(146, 90, 25, .8);
  }
  function pryaniki() {
    S(41); var o = plate();
    function star(R, q) { var d = "", i; for (i = 0; i < 10; i++) { var k = i % 2 ? R * q : R, t = -Math.PI / 2 + i * Math.PI / 5; d += (i ? "L" : "M") + n(Math.cos(t) * k) + " " + n(Math.sin(t) * k); } return d + "Z"; }
    var heart = "M0 20C-34 0 -24 -22 -9 -20Q-2 -19 0 -11Q2 -19 9 -20C24 -22 34 0 0 20Z", tree = "M0 -27L13 -9H7L18 6H10L22 21H5V27H-5V21H-22L-10 6H-18L-7 -9H-13Z";
    function b(x, y, a, k, d, deco) { return g(x, y, a, k, '<g transform="translate(1.500 5)">' + pa(d, "#5f2f10", st("#5f2f10", 5)) + "</g>" + pa(d, "#b06a2c", st("#b06a2c", 5)) + pa(d, "none", st("#fffaf0", 1.7)) + deco); }
    var dots = function (L) { return L.map(function (p) { return el(p[0], p[1], 1.7, 1.7, p[2] || "#fffaf0"); }).join(""); };
    function tondo(x, y) { return el(x + 1, y + 5, 25, 14, "#5f2f10") + el(x, y, 25, 14, "#c17a35") + el(x, y, 20, 10.5, "none", st("#fffaf0", 1.6)) + el(x, y, 9, 4.6, "#d1452f") + el(x - 2.5, y - 1.2, 3, 1.4, "#fff", 'opacity=".45"'); }
    o += tondo(56, 100) + tondo(164, 101) + tondo(110, 112);
    o += b(70, 76, -14, .98, heart, dots([[-9, -8, "#d1452f"], [9, -8, "#d1452f"], [0, 4]]) + pa("M-8 2Q0 12 8 2", null, st("#fffaf0", 1.5)));
    o += b(152, 74, 12, .95, tree, pa("M-7 -7Q0 -2 7 -8M-11 8Q0 14 11 7M-14 20Q0 24 14 20", null, st("#fffaf0", 1.6)) + dots([[0, -14, "#d1452f"], [-3, 2, "#d1452f"], [6, 15, "#d1452f"]]));
    return o + b(111, 74, 0, 1.12, star(27, .52), pa("M0 -14V10M-12 -4L10 8M12 -4L-10 8", null, st("#fffaf0", 1.4)) + el(0, 0, 4.2, 4.2, "#d1452f"));
  }
  function stella() {
    S(19); var o = '<circle cx="110" cy="76" r="66" fill="#1b2f5c"/><circle cx="110" cy="76" r="66" fill="none" stroke="#3b5590" stroke-width="2.500"/>', i;
    for (i = 0; i < 38; i++) { var a = r() * 6.283, q = Math.sqrt(r()) * 60; o += el(110 + Math.cos(a) * q, 70 + Math.sin(a) * q * .85, .7 + r(), .7 + r(), "#dfe9ff", 'opacity=".8"'); }
    o += pa("M46 92Q76 78 104 94T174 90A66 66 0 0 1 48 98Z", "#dbe8f4") + pa("M46 100Q90 92 120 106T172 100A66 66 0 0 1 50 104Z", "#f6fafd");
    o += pa("M74 98V86L86 77L98 86V98Z", "#7a4a28") + pa("M70 88L86 75L102 88", null, st("#f6fafd", 5)) + '<rect x="81" y="88" width="9" height="8" fill="#ffd27a"/>';
    return o + '<g class="stella" style="transform-origin:122px 52px">' + '<circle cx="122" cy="52" r="24" fill="#ffd45e" opacity=".18"/><circle cx="122" cy="52" r="15" fill="#ffd45e" opacity=".25"/>' + pa("M122 22L126.500 47.500L152 52L126.500 56.500L122 82L117.500 56.500L92 52L117.500 47.500Z", "#ffd45e") + pa("M122 22L126.500 47.500L152 52L122 52ZM122 82L117.500 56.500L92 52L122 52Z", "#f0b22f") + pa("M109 39L122 47L135 39L127 52L135 65L122 57L109 65L117 52Z", "#ffe9a6") + "</g>";
  }
  return { kutia: function () { return ciotola(0); }, sochivo: function () { return ciotola(1); }, caraffa: caraffa, borsch: borsch, varenyky: varenyky, holubtsi: holubtsi, kolach: kolach, oca: oca, vinegret: vinegret, pryaniki: pryaniki, stella: stella };
})();
