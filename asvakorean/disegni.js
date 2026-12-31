/* asvakorean., illustrazioni dei luoghi e timbri, disegnati in SVG. © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
window.DISEGNI = (function () {
  'use strict';
  var CIELI = {
    giorno: ['#8fc6e4', '#eef6f9', '#f7d98f'],
    alba: ['#f3bd9f', '#fbead4', '#f6d27a'],
    oro: ['#f3d59c', '#fbf0d6', '#f3bf5f'],
    verde: ['#b3d9cf', '#f2f1de', '#f6dc9a'],
    rosa: ['#cbc1e2', '#f8dcd6', '#f7d7a8'],
    mare: ['#8fc6e4', '#e8f4f7', '#f7d98f'],
    grigio: ['#b4c3cd', '#e6ecee', '#f0e3c0'],
    sera: ['#7f93bb', '#efcdb5', '#f6c27c']
  };
  /* per scena: monte lontano, monte vicino, acqua, dettaglio */
  var TERRA = {
    citta: ['#a3bac9', '#7190a4', '#3d6b84', '#f4f7f9'],
    hanok: ['#c4b6a1', '#93806b', '#9aa7a0', '#4b433c'],
    monti: ['#adc5d2', '#6a8da1', '#6fa0b8', '#3f6b57'],
    mare: ['#a6c4d1', '#7197a8', '#2f7fa6', '#ffffff'],
    porto: ['#a6c4d1', '#7197a8', '#2f7fa6', '#dfe9ef'],
    lago: ['#adc6ba', '#668d7e', '#4f8fa8', '#3f6b57'],
    isola: ['#abc3b3', '#5c8d78', '#2f86a8', '#f4f1e6']
  };
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rettangoli(x0, y0, n, passo, w, h, fill) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<rect x="' + (x0 + i * passo) + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="' + fill + '"/>';
    return s;
  }
  function pino(x, y, h, col) {
    var l = h * 0.42;
    return '<path d="M' + x + ' ' + (y - h) + ' L' + (x + l) + ' ' + (y - h * 0.42) + ' L' + (x - l) + ' ' + (y - h * 0.42) + 'Z" fill="' + col + '"/>' +
      '<path d="M' + x + ' ' + (y - h * 0.72) + ' L' + (x + l * 1.25) + ' ' + (y - h * 0.1) + ' L' + (x - l * 1.25) + ' ' + (y - h * 0.1) + 'Z" fill="' + col + '"/>' +
      '<rect x="' + (x - 1.5) + '" y="' + (y - 6) + '" width="3" height="7" fill="#5b4636"/>';
  }
  function ondata(x, y) { return '<path d="M' + x + ' ' + y + ' q6 -5 12 0 t12 0" fill="none" stroke="#ffffff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>'; }
  function paesaggio(l) {
    var ci = CIELI[l.cielo] || CIELI.giorno, te = TERRA[l.scena] || TERRA.citta, s = l.scena, g = [];
    g.push('<rect width="320" height="200" fill="' + ci[0] + '"/>');
    g.push('<rect y="76" width="320" height="124" fill="' + ci[1] + '"/>');
    g.push('<circle cx="' + (s === 'citta' || s === 'porto' ? 256 : 84) + '" cy="54" r="19" fill="' + ci[2] + '"/>');
    g.push('<g fill="#ffffff" opacity=".55"><rect x="30" y="38" width="46" height="9" rx="4.5"/><rect x="44" y="29" width="26" height="9" rx="4.5"/><rect x="184" y="56" width="38" height="8" rx="4"/><rect x="196" y="49" width="20" height="8" rx="4"/></g>');
    if (s === 'mare' || s === 'porto' || s === 'isola') {
      g.push('<path d="M224 70 q6 -6 12 0 M240 76 q5 -5 10 0" fill="none" stroke="' + ci[0] + '" stroke-width="1.6" stroke-linecap="round"/>');
    }
    /* montagne lontane, tranne dove c'è solo mare */
    if (s === 'citta') {
      g.push('<path d="M0 150 L50 108 L96 142 L150 100 L204 140 L250 112 L320 134 L320 200 L0 200Z" fill="' + te[0] + '"/>');
      var ed = [[14, 68], [48, 86], [86, 58], [116, 104], [160, 74], [192, 92], [230, 62], [262, 80], [294, 56]];
      var toni = [te[1], '#8aa7b8', '#5f8096', te[0]];
      ed.forEach(function (b, i) {
        var y = 188 - b[1], fill = toni[i % toni.length];
        g.push('<rect x="' + b[0] + '" y="' + y + '" width="30" height="' + b[1] + '" fill="' + fill + '"/>');
        for (var r = 0; r < Math.floor(b[1] / 14) - 1; r++) {
          g.push('<rect x="' + (b[0] + 5) + '" y="' + (y + 7 + r * 14) + '" width="6" height="7" fill="' + te[3] + '" opacity=".75"/><rect x="' + (b[0] + 18) + '" y="' + (y + 7 + r * 14) + '" width="6" height="7" fill="' + te[3] + '" opacity=".75"/>');
        }
      });
      g.push('<rect x="116" y="60" width="3" height="24" fill="#5f8096"/><rect y="188" width="320" height="12" fill="' + te[2] + '"/>');
    } else if (s === 'hanok') {
      g.push('<path d="M0 146 L56 104 L104 136 L160 98 L220 134 L272 110 L320 130 L320 200 L0 200Z" fill="' + te[0] + '"/>');
      g.push('<rect y="176" width="320" height="24" fill="#b9c3a8"/>');
      g.push('<g><rect x="52" y="140" width="104" height="38" fill="#f3ead8"/><path d="M40 142 Q104 102 168 142 L156 149 L52 149Z" fill="' + te[3] + '"/><rect x="84" y="150" width="14" height="28" fill="#b9986f"/><rect x="112" y="150" width="14" height="28" fill="#b9986f"/><rect x="66" y="154" width="20" height="14" fill="#d9c7a6"/><rect x="124" y="154" width="20" height="14" fill="#d9c7a6"/></g>');
      g.push('<g><rect x="190" y="152" width="84" height="26" fill="#f3ead8"/><path d="M180 154 Q232 124 284 154 L274 160 L190 160Z" fill="' + te[3] + '"/><rect x="214" y="160" width="11" height="18" fill="#b9986f"/><rect x="240" y="160" width="11" height="18" fill="#b9986f"/></g>');
      g.push('<rect x="0" y="174" width="46" height="14" fill="#d8cdb8"/><rect x="284" y="170" width="36" height="18" fill="#d8cdb8"/>');
      g.push('<circle cx="300" cy="148" r="20" fill="' + te[1] + '"/><rect x="298" y="164" width="4" height="16" fill="#5b4636"/>');
    } else if (s === 'monti') {
      g.push('<path d="M0 140 L46 86 L92 128 L140 74 L190 124 L238 92 L284 126 L320 100 L320 200 L0 200Z" fill="' + te[0] + '"/>');
      g.push('<path d="M0 158 L58 118 L104 150 L162 112 L214 148 L268 122 L320 150 L320 200 L0 200Z" fill="' + te[1] + '"/>');
      g.push('<path d="M0 182 Q80 160 150 180 T320 176 L320 200 L0 200Z" fill="#8fb59b"/>');
      g.push(pino(36, 188, 46, te[3]) + pino(62, 192, 34, te[3]) + pino(94, 190, 28, te[3]) + pino(252, 190, 38, te[3]) + pino(280, 192, 30, te[3]) + pino(300, 190, 24, te[3]));
    } else if (s === 'mare') {
      g.push('<path d="M0 128 L60 116 L120 126 L190 114 L250 126 L320 118 L320 132 L0 132Z" fill="' + te[0] + '" opacity=".8"/>');
      g.push('<rect y="130" width="320" height="70" fill="' + te[2] + '"/>');
      g.push('<g fill="' + ci[2] + '" opacity=".55"><rect x="66" y="138" width="36" height="3" rx="1.5"/><rect x="58" y="146" width="52" height="3" rx="1.5"/><rect x="70" y="154" width="28" height="3" rx="1.5"/></g>');
      g.push(ondata(20, 172) + ondata(120, 186) + ondata(240, 170) + ondata(270, 190));
      g.push('<rect x="212" y="116" width="2.5" height="34" fill="#4b5a66"/><path d="M214 118 L244 146 L214 146Z" fill="#ffffff"/><path d="M211 122 L186 146 L211 146Z" fill="#f4f1e6"/><path d="M182 148 L248 148 L236 164 L196 164Z" fill="#3f5364"/>');
    } else if (s === 'porto') {
      g.push('<path d="M0 126 L70 118 L140 126 L210 118 L280 126 L320 122 L320 134 L0 134Z" fill="' + te[0] + '" opacity=".8"/>');
      g.push('<rect y="132" width="320" height="68" fill="' + te[2] + '"/>');
      g.push(ondata(16, 178) + ondata(250, 186) + ondata(120, 190));
      g.push('<g stroke="' + te[3] + '" stroke-width="3" fill="none" stroke-linecap="round"><path d="M292 196 L292 84 L252 52"/><path d="M292 92 L312 92"/><path d="M270 67 L270 96"/></g><rect x="264" y="96" width="12" height="10" fill="' + te[3] + '"/>');
      g.push('<path d="M132 154 L264 154 L254 174 L142 174Z" fill="#33485a"/><rect x="146" y="138" width="26" height="14" fill="#d9694f"/><rect x="174" y="138" width="26" height="14" fill="#e3b04b"/><rect x="202" y="140" width="22" height="12" fill="#6b9c7a"/><rect x="226" y="134" width="22" height="18" fill="#dfe9ef"/><rect x="240" y="112" width="4" height="22" fill="#33485a"/><rect x="248" y="118" width="12" height="14" fill="#dfe9ef"/>');
    } else if (s === 'lago') {
      g.push('<path d="M0 140 L50 92 L98 130 L146 78 L196 126 L240 98 L286 130 L320 106 L320 200 L0 200Z" fill="' + te[0] + '"/>');
      g.push('<path d="M0 156 L64 126 L120 150 L180 122 L236 148 L286 128 L320 146 L320 200 L0 200Z" fill="' + te[1] + '"/>');
      g.push('<rect y="152" width="320" height="48" fill="' + te[2] + '"/>');
      g.push('<path d="M0 200 L0 170 Q60 158 130 176 L150 200Z" fill="#8fb59b"/><path d="M320 200 L320 172 Q262 160 196 178 L180 200Z" fill="#8fb59b"/>');
      g.push(ondata(120, 170) + ondata(180, 184) + ondata(70, 190));
      g.push(pino(28, 182, 40, te[3]) + pino(52, 190, 30, te[3]) + pino(288, 186, 38, te[3]));
      g.push('<path d="M132 180 q26 10 52 0 q-8 8 -26 8 q-18 0 -26 -8z" fill="#8a6a4d"/>');
    } else { /* isola */
      g.push('<rect y="128" width="320" height="72" fill="' + te[2] + '"/>');
      g.push('<path d="M56 148 Q150 52 244 148Z" fill="' + te[1] + '"/><path d="M124 86 Q150 70 176 86 Q150 78 124 86Z" fill="' + te[3] + '"/>');
      g.push('<path d="M232 150 Q276 108 312 150Z" fill="' + te[0] + '"/>');
      g.push(ondata(22, 166) + ondata(120, 176) + ondata(230, 168) + ondata(60, 188) + ondata(180, 190));
    }
    if (s !== 'citta') g.push('<path d="M30 66 q5 -5 10 0 M46 70 q4 -4 8 0" fill="none" stroke="' + (l.cielo === 'sera' ? '#f4e9df' : '#ffffff') + '" stroke-opacity=".8" stroke-width="1.5" stroke-linecap="round"/>');
    return '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + g.join('') + '</svg>';
  }
  function timbro(luogo, n) {
    return '<svg class="timbro" viewBox="0 0 88 88" aria-hidden="true" focusable="false">' +
      '<circle cx="44" cy="44" r="40" fill="none" stroke="currentColor" stroke-width="3"/>' +
      '<circle cx="44" cy="44" r="33" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<text x="44" y="46" text-anchor="middle" font-size="21" class="timbro-ko">' + e(luogo.ko) + '</text>' +
      '<text x="44" y="62" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="1.2">TAPPA ' + n + '</text></svg>';
  }
  /* ---------- scena in fondo alla pagina del luogo: colline, ferrovia sulla riva, casa e treno ---------- */
  function r0(v) { return Math.round(v * 10) / 10; }
  function rnd(n) { return function () { n = n * 16807 % 2147483647; return (n - 1) / 2147483646; }; }
  function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  function mix(a, b, t) {
    var x = hex(a), y = hex(b), o = '#';
    for (var i = 0; i < 3; i++) { var v = Math.round(x[i] + (y[i] - x[i]) * t); o += (v < 16 ? '0' : '') + v.toString(16); }
    return o;
  }
  function collina(y, a, W, H, r, f) {
    var d = 'M-10 ' + H + 'V' + r0(y), n = Math.max(3, Math.round(W / 190)), s = (W + 20) / n, px = -10, py = y;
    for (var i = 1; i <= n; i++) {
      var nx = -10 + s * i, ny = y + (r() - .5) * a;
      d += 'C' + r0(px + s * .45) + ' ' + r0(py) + ' ' + r0(nx - s * .45) + ' ' + r0(ny) + ' ' + r0(nx) + ' ' + r0(ny);
      px = nx; py = ny;
    }
    return '<path d="' + d + 'L' + r0(W + 10) + ' ' + H + 'Z" fill="' + f + '"/>';
  }
  function colline(W, H, pal) {
    var r = rnd(91), g = '';
    pal.forEach(function (c, i) { g += collina(34 + i * 38, 46, W, H, r, c); });
    return g;
  }
  function sfondo(l, W, H, o, n) {
    var ci0 = CIELI[l.cielo] || CIELI.giorno, ci = n ? ci0.map(function (c, i) { return mix(c, '#0f1b28', .62 - i * .05); }) : ci0;
    var cos = /mare|porto|isola/.test(l.scena);
    var pal0 = cos ? ['#e9e4d6', '#d8dac6', '#bccbb3', '#9fb8a2', '#82a192'] : ['#d7e8c4', '#b9d8ab', '#9bc594', '#7dac87', '#6a9c7c'];
    var pal = n ? pal0.map(function (c, i) { return mix(c, '#0f1b28', .56 + i * .03); }) : pal0;
    var acq = n ? ['#254c70', '#16334b', '#132a40'] : ['#7fb4d2', '#4a86ab', '#3c769c'];
    var b = o.yb || H * .6, yt = o.yt || H - 60, occ = o.occ || [], r = rnd((l.x || 0) * 31 + (l.y || 0) * 17 + 7);
    var px = o.px == null ? W / 2 : o.px, L = 62, gy = b + 48, wl = b + L;
    var g = [], i, k;
    var tocca = function (r) { return occ.some(function (q) { return !(r[2] < q[0] || r[0] > q[2] || r[3] < q[1] || r[1] > q[3]); }); };
    g.push('<defs><linearGradient id="cielo" x2="0" y2="1"><stop stop-color="' + ci[0] + '"/><stop offset=".46" stop-color="' + ci[1] + '"/><stop offset="1" stop-color="' + ci[1] + '"/></linearGradient><linearGradient id="mare" x2="0" y2="1"><stop stop-color="' + acq[2] + '"/><stop offset=".22" stop-color="' + acq[0] + '"/><stop offset="1" stop-color="' + acq[1] + '"/></linearGradient></defs>');
    g.push('<rect width="' + W + '" height="' + H + '" fill="url(#cielo)"/>');
    var sox = r0(W * (/sera|alba|oro/.test(l.cielo || '') ? .2 : .82)), soy = r0(Math.min(b * .32, 128));
    g.push('<circle cx="' + sox + '" cy="' + soy + '" r="44" fill="' + ci[2] + '" opacity=".16"/><circle cx="' + sox + '" cy="' + soy + '" r="24" fill="' + ci[2] + '"/>');
    var cl = '';
    for (i = 0; i < 5; i++) {
      var cx = r0(W * (.09 + i * .21) + (r() - .5) * 24), cy = r0(Math.min(b * .3, 120) * (.22 + r() * .9)), cw = r0(42 + r() * 34), ch = 11;
      cl += '<rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" rx="' + ch / 2 + '"/><rect x="' + r0(cx + cw * .22) + '" y="' + r0(cy - 8) + '" width="' + r0(cw * .5) + '" height="' + ch + '" rx="' + ch / 2 + '"/><rect x="' + r0(cx + cw * .52) + '" y="' + r0(cy + 4) + '" width="' + r0(cw * .36) + '" height="' + (ch - 2) + '" rx="' + (ch - 2) / 2 + '"/>';
    }
    g.push('<g fill="#fff" opacity="' + (n ? .14 : .55) + '">' + cl + '</g>');
    g.push(collina(b * .44, 46, W, wl, r, pal[0]));
    g.push(collina(b * .62, 52, W, wl, r, pal[1]));
    g.push(collina(b * .8, 44, W, wl, r, pal[2]));
    /* pini sulle colline, lontani dalle scritte e dalla riva */
    var albero = n ? '#2c5a49' : '#4d7f62', num = Math.max(5, Math.round(W / 92)), tp = '', fatti = [];
    for (i = 0; i < num; i++) {
      var x = 26 + r() * (W - 52), y = b * (.66 + r() * .24);
      if (y > b - 34 || tocca([x - 26, y - 62, x + 26, y + 4])) continue;
      if (fatti.some(function (q) { return Math.abs(q[0] - x) < 30 && Math.abs(q[1] - y) < 24; })) continue;
      fatti.push([x, y]);
      tp += pino(r0(x), r0(y), r0(26 + r() * 24), albero);
    }
    g.push(tp);
    if (!/citta/.test(l.scena)) g.push('<path d="M30 68 q5 -5 10 0 q5 -5 10 0 M58 58 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="' + (l.cielo === 'sera' ? '#f4e9df' : '#ffffff') + '" stroke-opacity=".8" stroke-width="1.5" stroke-linecap="round"/>');
    /* terraferma: prato e riva */
    g.push(collina(b + 5, 12, W, wl, r, pal[3]));
    g.push(collina(b + 11, 12, W, wl, r, pal[4]));
    g.push('<rect x="0" y="' + r0(wl - 7) + '" width="' + W + '" height="7" fill="' + (n ? '#465866' : '#c7d3c4') + '"/>');
    /* il cartello della fermata: la linea del percorso arriva qui */
    var nome = l.it || '', an = 20 + Math.round(nome.length * 9.4), sx = Math.max(14 + an / 2, Math.min(W - 14 - an / 2, px)), bx = r0(sx - an / 2), by = r0(b + 1);
    var ostacolo = [bx - 8, b, bx + an + 8, wl];
    /* il treno prende la parte più larga accanto al cartello, la casa l'altra */
    var TW = 114, hk = 1.05, hw2 = Math.round(92 * hk), hx = -1, tx = -1;
    var spL = bx - 28, spR = W - 28 - (bx + an), dxT = spR >= spL;
    var posto = function (dx, w) { var w0 = dx ? spR : spL; return w0 < w ? -1 : Math.round((dx ? bx + an + 14 : 14) + (w0 - w) / 2); };
    var casaOk = function (x) { return x >= 0 && !tocca([x - 16, b - 44, x + hw2 + 18, b + L]) && !(x < bx + an + 18 && x + hw2 > bx - 18); };
    tx = posto(dxT, TW); hx = posto(!dxT, hw2);
    if (!casaOk(hx)) { var hx2 = posto(dxT, hw2); if (casaOk(hx2)) { hx = hx2; tx = posto(!dxT, TW); } }
    if (hx < 0 || !casaOk(hx)) hx = -1;
    if (tx < 0) tx = Math.round(Math.max(14, Math.min(W - 128, dxT ? W * .68 : W * .12)));
    g.push(hanok(hx >= 0 ? hx : Math.round(Math.max(10, Math.min(W - 10 - hw2, dxT ? 12 : W - 12 - hw2))), r0(b + 42), hk, n));
    /* dove passa il treno: massicciata, traversine e rotaia. Altrove, la strada */
    var fer = o.m !== 'c' && o.m !== 'a';
    if (!fer) {
      g.push('<rect x="0" y="' + r0(gy - 9) + '" width="' + W + '" height="18" fill="' + (n ? '#2f3a43' : '#6f7c86') + '"/><rect x="0" y="' + r0(gy - 9) + '" width="' + W + '" height="1.6" fill="' + (n ? '#55636e' : '#cfd6d8') + '"/><rect x="0" y="' + r0(gy + 7.4) + '" width="' + W + '" height="1.6" fill="' + (n ? '#55636e' : '#cfd6d8') + '"/><path d="M4 ' + r0(gy + 1.5) + 'H' + W + '" stroke="#fff" stroke-opacity="' + (n ? .45 : .8) + '" stroke-width="1.6" stroke-dasharray="13 11"/>');
    } else {
    g.push('<rect x="0" y="' + r0(gy - 9) + '" width="' + W + '" height="18" fill="' + (n ? '#39434b' : '#c3b8a2') + '"/><rect x="0" y="' + r0(gy - 9) + '" width="' + W + '" height="1.4" fill="' + (n ? '#4a565f' : '#d6ccb8') + '"/><rect x="0" y="' + r0(gy + 7.6) + '" width="' + W + '" height="1.4" fill="' + (n ? '#2c363e' : '#ab9f89') + '"/>');
    for (i = 0; i < Math.round(W / 22); i++) g.push('<circle cx="' + r0(r() * W) + '" cy="' + r0(gy - 6 + r() * 12) + '" r="' + r0(.8 + r() * .9) + '" fill="' + (n ? '#5a666f' : '#a99d87') + '"/>');
    for (k = 6; k < W; k += 17) g.push('<rect x="' + r0(k) + '" y="' + r0(gy + 3.4) + '" width="9.5" height="3.6" rx="1" fill="' + (n ? '#5c4630' : '#8a6a4d') + '"/>');
    g.push('<rect x="0" y="' + r0(gy + .6) + '" width="' + W + '" height="2.6" fill="' + (n ? '#7f93a1' : '#6f7f8a') + '"/><rect x="0" y="' + r0(gy + .6) + '" width="' + W + '" height="1" fill="#ffffff" opacity="' + (n ? .18 : .35) + '"/>');
    }
    /* pali e cartello */
    g.push('<rect x="' + r0(bx + an * .26 - 2) + '" y="' + r0(by + 28) + '" width="4" height="' + r0(gy + 4 - by - 28) + '" rx="1.4" fill="' + (n ? '#72838f' : '#7f909b') + '"/><rect x="' + r0(bx + an * .74 - 2) + '" y="' + r0(by + 28) + '" width="4" height="' + r0(gy + 4 - by - 28) + '" rx="1.4" fill="' + (n ? '#72838f' : '#7f909b') + '"/>');
    g.push('<rect x="' + bx + '" y="' + by + '" width="' + an + '" height="30" rx="8" fill="' + (n ? '#1b5580' : '#1d5c88') + '"/><rect x="' + r0(bx + 1.5) + '" y="' + r0(by + 1.5) + '" width="' + (an - 3) + '" height="3" rx="1.5" fill="#ffffff" opacity=".16"/><text x="' + r0(sx) + '" y="' + r0(by + 20.5) + '" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff" font-family="Nunito,system-ui,sans-serif">' + e(nome) + '</text>');
    /* il treno o la corriera, con la sua ombra */
    if (fer) g.push('<ellipse cx="' + r0(tx + 48) + '" cy="' + r0(gy + 2) + '" rx="54" ry="2.8" fill="#0e2a42" opacity=".2"/><g transform="translate(' + tx + ' ' + r0(gy - 1) + ')"><rect x="-10" y="-31" width="106" height="27" rx="8" fill="' + (n ? '#dbe6ee' : '#f8fbfd') + '"/><rect x="-10" y="-15" width="106" height="6" fill="#1d5c88"/><rect x="-10" y="-31" width="106" height="3" rx="1.5" fill="#ffffff" opacity=".5"/><rect x="0" y="-26" width="15" height="10" rx="2" fill="#33485a"/><rect x="20" y="-26" width="15" height="10" rx="2" fill="#33485a"/><rect x="40" y="-26" width="15" height="10" rx="2" fill="#33485a"/><rect x="60" y="-26" width="15" height="10" rx="2" fill="#33485a"/><rect x="79" y="-27" width="11" height="18" rx="2.5" fill="#eaa53c"/><circle cx="8" cy="-4" r="5" fill="#17293a"/><circle cx="34" cy="-4" r="5" fill="#17293a"/><circle cx="62" cy="-4" r="5" fill="#17293a"/><circle cx="86" cy="-4" r="5" fill="#17293a"/><circle cx="8" cy="-4" r="1.8" fill="#d8e2e9"/><circle cx="34" cy="-4" r="1.8" fill="#d8e2e9"/><circle cx="62" cy="-4" r="1.8" fill="#d8e2e9"/><circle cx="86" cy="-4" r="1.8" fill="#d8e2e9"/><circle cx="94.5" cy="-20" r="1.7" fill="#ffe9a8"/></g>');
    else g.push('<ellipse cx="' + r0(tx + 42) + '" cy="' + r0(gy + 2) + '" rx="48" ry="2.8" fill="#0e2a42" opacity=".22"/><g transform="translate(' + tx + ' ' + r0(gy - 1) + ')"><path d="M-4 -4V-28q0-7 7-7H76q8 0 10 8l3 13V-4z" fill="#1d5c88"/><path d="M-4 -13H88.500L89 -8.500H-4z" fill="#eaa53c"/><path d="M3 -30h13v11H3zM20 -30h13v11H20zM37 -30h13v11H37zM54 -30h13v11H54zM72 -30h5q4 0 5 4l1.800 9.500H72z" fill="' + (n ? '#ffe9a8' : '#dcebf5') + '"/><path d="M8 -37.500H40V-35H8z" fill="#17486c"/><circle cx="14" cy="-4" r="6" fill="#17293a"/><circle cx="68" cy="-4" r="6" fill="#17293a"/><circle cx="14" cy="-4" r="2.200" fill="#d8e2e9"/><circle cx="68" cy="-4" r="2.200" fill="#d8e2e9"/><circle cx="86.500" cy="-10.500" r="1.700" fill="#ffe9a8"/></g>');
    /* acqua, schiuma e onde */
    g.push('<rect x="0" y="' + r0(wl) + '" width="' + W + '" height="' + r0(H - wl) + '" fill="url(#mare)"/><rect x="0" y="' + r0(wl - 1) + '" width="' + W + '" height="3" fill="#ffffff" opacity="' + (n ? .14 : .4) + '"/>');
    var on = '', passo = Math.max(14, yt - wl - 30);
    for (k = 0; k < W / 19; k++) { var ox = r() * W, oy = wl + 12 + r() * passo, lw = 7 + r() * 13; on += 'M' + r0(ox) + ' ' + r0(oy) + 'q' + r0(lw / 2) + ' -3.6 ' + r0(lw) + ' 0t' + r0(lw) + ' 0'; }
    g.push('<path d="' + on + '" fill="none" stroke="#ffffff" stroke-opacity="' + (n ? .22 : .42) + '" stroke-width="2.2" stroke-linecap="round"/>');
    /* l'ultima onda, del colore della pagina */
    var bo = collina(yt, 30, W, H + 20, rnd(12 + (l.x || 0)), 'var(--bg)');
    g.push('<g transform="translate(0 -6)" opacity=".4">' + bo + '</g>' + bo);
    return '<svg id="pae" viewBox="0 0 ' + r0(W) + ' ' + r0(H) + '" aria-hidden="true">' + g.join('') + '</svg>';
  }
  /* casa coreana: muri chiari, tetto di tegole con le punte in su, porta di legno e luci calde */
  function hanok(x, y, k, n) {
    var teg = n ? '#3d5266' : '#4a5c6b', teg2 = n ? '#293a4a' : '#344555', muro = n ? '#c9d2d0' : '#f6f0e2', leg = n ? '#8a6a4a' : '#b98b5c', leg2 = n ? '#6a4f36' : '#8a643e';
    return '<g transform="translate(' + r0(x) + ' ' + r0(y) + ') scale(' + k + ')">' +
      '<rect x="-4" y="-3" width="100" height="5" rx="1.5" fill="' + teg2 + '" opacity=".45"/>' +
      '<rect x="0" y="-44" width="92" height="42" fill="' + muro + '"/>' +
      '<path d="M-14 -45 C-18 -48 -18 -53 -13 -56 C6 -65 26 -71 46 -72 C66 -71 86 -65 105 -56 C110 -53 110 -48 106 -45 L97 -42 H-5 Z" fill="' + teg + '"/>' +
      '<path d="M-5 -43 H97" stroke="' + teg2 + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M0 -50 L-2 -55 M10 -55 L9 -60 M20 -60 L20 -65 M30 -64 L31 -68 M46 -69 V-72 M62 -64 L61 -68 M72 -60 L72 -65 M82 -55 L83 -60 M92 -50 L94 -55" stroke="' + teg2 + '" stroke-width="1.4" stroke-linecap="round" opacity=".5" fill="none"/>' +
      '<rect x="36" y="-38" width="20" height="36" fill="' + leg + '"/><path d="M46 -38 V-2" stroke="' + leg2 + '" stroke-width="1.4"/><circle cx="42.5" cy="-20" r="1.6" fill="' + teg2 + '"/><circle cx="49.5" cy="-20" r="1.6" fill="' + teg2 + '"/>' +
      '<rect x="8" y="-35" width="19" height="16" fill="' + (n ? '#ffc861' : '#ffe3a3') + '"/><path d="M17.5 -35 V-19 M8 -27 H27" stroke="' + leg + '" stroke-width="1.6"/>' +
      '<rect x="65" y="-35" width="19" height="16" fill="' + (n ? '#ffc861' : '#ffe3a3') + '"/><path d="M74.5 -35 V-19 M65 -27 H84" stroke="' + leg + '" stroke-width="1.6"/>' +
      '<rect x="34" y="-3" width="24" height="4" rx="1" fill="' + teg2 + '" opacity=".7"/>' +
      '</g>';
  }
  return { paesaggio: paesaggio, timbro: timbro, sfondo: sfondo, colline: colline };
})();
