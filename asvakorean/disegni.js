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
  /* mappa della Corea del Sud: carta fisica stilizzata (fiumi, monti, confine, scala) */
  function mappa() {
    return "<svg viewBox=\"0 0 420 580\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\" focusable=\"false\"><g stroke=\"var(--m-griglia)\" stroke-opacity=\".2\" stroke-width=\"1\" fill=\"none\"><path d=\"M144 0V580\"/><path d=\"M239 0V580\"/><path d=\"M334 0V580\"/><path d=\"M0 93H420\"/><path d=\"M0 198H420\"/><path d=\"M0 303H420\"/><path d=\"M0 409H420\"/><path d=\"M0 514H420\"/></g><path d=\"M101 114C91.3 118.8 84.0 119.7 82 124C80.0 128.3 84.0 135.3 89 140C94.0 144.7 108.2 146.7 112 152C115.8 157.3 111.2 165.2 112 172C112.8 178.8 120.0 188.3 117 193C114.0 197.7 100.7 196.5 94 200C87.3 203.5 79.0 207.3 77 214C75.0 220.7 78.0 233.8 82 240C86.0 246.2 99.8 246.5 101 251C102.2 255.5 87.8 260.0 89 267C90.2 274.0 107.2 286.5 108 293C108.8 299.5 97.5 300.7 94 306C90.5 311.3 89.8 318.3 87 325C84.2 331.7 76.7 338.2 77 346C77.3 353.8 88.7 363.3 89 372C89.3 380.7 81.0 391.0 79 398C77.0 405.0 77.3 408.7 77 414C76.7 419.3 74.5 424.2 77 430C79.5 435.8 84.8 445.5 92 449C99.2 452.5 111.3 452.8 120 451C128.7 449.2 135.3 440.2 144 438C152.7 435.8 163.3 440.7 172 438C180.7 435.3 188.3 422.0 196 422C203.7 422.0 210.0 437.0 218 438C226.0 439.0 234.5 429.0 244 428C253.5 427.0 266.0 432.0 275 432C284.0 432.0 290.0 432.3 298 428C306.0 423.7 316.2 410.5 323 406C329.8 401.5 334.0 404.3 339 401C344.0 397.7 346.7 394.3 353 386C359.3 377.7 371.8 363.0 377 351C382.2 339.0 382.8 325.5 384 314C385.2 302.5 385.2 291.7 384 282C382.8 272.3 379.0 265.7 377 256C375.0 246.3 373.5 234.5 372 224C370.5 213.5 371.2 203.5 368 193C364.8 182.5 358.7 171.5 353 161C347.3 150.5 339.5 139.7 334 130C328.5 120.3 325.0 112.0 320 103C315.0 94.0 308.8 84.8 304 76C299.2 67.2 293.8 57.8 291 50C288.2 42.2 293.8 30.7 287 29C280.2 27.3 262.0 35.8 250 40C238.0 44.2 226.7 48.3 215 54C203.3 59.7 192.5 67.2 180 74C167.5 80.8 153.2 88.3 140 95C126.8 101.7 110.7 109.2 101 114Z\" fill=\"var(--m-terra)\" stroke=\"var(--m-costa)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M39 548C39.7 544.0 45.2 540.3 52 538C58.8 535.7 70.0 534.3 80 534C90.0 533.7 102.0 534.3 112 536C122.0 537.7 133.8 541.0 140 544C146.2 547.0 149.8 550.5 149 554C148.2 557.5 142.3 562.2 135 565C127.7 567.8 115.8 570.0 105 571C94.2 572.0 79.5 572.5 70 571C60.5 569.5 53.2 565.8 48 562C42.8 558.2 38.3 552.0 39 548Z\" fill=\"var(--m-terra)\" stroke=\"var(--m-costa)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><g fill=\"none\" stroke=\"var(--m-fiume)\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M262 92C258.3 94.0 248.2 100.7 240 104C231.8 107.3 222.7 108.7 213 112C203.3 115.3 191.7 120.3 182 124C172.3 127.7 161.7 131.3 155 134C148.3 136.7 146.8 138.7 142 140C137.2 141.3 130.7 143.0 126 142C121.3 141.0 117.8 137.2 114 134C110.2 130.8 104.8 124.8 103 123\"/><path d=\"M288 208C290.0 211.3 296.0 222.0 300 228C304.0 234.0 311.0 237.0 312 244C313.0 251.0 308.3 261.5 306 270C303.7 278.5 300.0 288.3 298 295C296.0 301.7 293.7 302.8 294 310C294.3 317.2 296.3 329.3 300 338C303.7 346.7 310.0 355.3 316 362C322.0 368.7 330.0 373.7 336 378C342.0 382.3 349.3 386.3 352 388\"/><path d=\"M238 238C235.0 238.7 225.7 240.7 220 242C214.3 243.3 210.7 244.0 204 246C197.3 248.0 187.7 250.7 180 254C172.3 257.3 164.7 261.7 158 266C151.3 270.3 145.3 275.7 140 280C134.7 284.3 130.7 289.2 126 292C121.3 294.8 114.3 296.2 112 297\"/><path d=\"M170 340C167.0 342.7 157.3 351.0 152 356C146.7 361.0 142.5 365.2 138 370C133.5 374.8 130.0 380.0 125 385C120.0 390.0 113.5 395.2 108 400C102.5 404.8 96.3 410.7 92 414C87.7 417.3 83.7 419.0 82 420\"/><path d=\"M258 318C254.7 321.7 244.3 333.0 238 340C231.7 347.0 225.3 353.0 220 360C214.7 367.0 209.7 375.7 206 382C202.3 388.3 199.3 395.3 198 398\"/></g><g fill=\"none\" stroke=\"var(--m-monte)\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M277.5 89.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M289.5 114.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M301.5 147.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M313.5 174.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M325.5 207.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M335.5 234.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M343.5 265.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M349.5 288.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M319.5 229.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M303.5 248.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M285.5 273.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M265.5 294.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M245.5 323.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M229.5 344.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M215.5 369.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M205.5 386.5 l 6.5 -8.5 l 6.5 8.5\"/><path d=\"M86 552 l 8 -11 l 8 11\"/><path d=\"M100 555 l 6 -8 l 6 8\"/></g><path d=\"M287 29L250 40L215 54L180 74L140 95L101 114\" fill=\"none\" stroke=\"var(--m-confine)\" stroke-width=\"1.8\" stroke-dasharray=\"5 5\" stroke-linecap=\"round\"/><g class=\"mp-scala\" stroke=\"var(--m-confine)\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M246 538H294M246 533v10M294 533v10\"/></g><text class=\"mp-scala-t\" x=\"270\" y=\"529\" text-anchor=\"middle\">50 km</text></svg>";
  }
  /* ---------- paesaggio della pagina del viaggio: cielo, colline, la casa e il treno in fondo ---------- */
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
    var gr = W >= 900;
    var g = [];
    g.push('<defs><linearGradient id="cielo" x2="0" y2="1"><stop stop-color="' + ci[0] + '"/><stop offset=".42" stop-color="' + ci[1] + '"/><stop offset="1" stop-color="' + ci[1] + '"/></linearGradient><linearGradient id="mare" x2="0" y2="1"><stop stop-color="' + acq[0] + '"/><stop offset="1" stop-color="' + acq[1] + '"/></linearGradient></defs>');
    g.push('<rect width="' + W + '" height="' + H + '" fill="url(#cielo)"/>');
    g.push('<circle cx="' + r0(W * (/sera|alba|oro/.test(l.cielo || '') ? .2 : .82)) + '" cy="' + r0(Math.min(b * .34, 150)) + '" r="26" fill="' + ci[2] + '" opacity=".95"/>');
    var cl = '';
    for (var i = 0; i < 5; i++) { var cx = r0(W * (.1 + i * .2) + (r() - .5) * 30), cy = r0(Math.min(b * .3, 130) * (.3 + r() * .9)); cl += '<rect x="' + cx + '" y="' + cy + '" width="' + r0(46 + r() * 34) + '" height="11" rx="5.5"/><rect x="' + r0(cx + 14) + '" y="' + r0(cy - 8) + '" width="' + r0(24 + r() * 16) + '" height="11" rx="5.5"/>'; }
    g.push('<g fill="#fff" opacity="' + (n ? .16 : .55) + '">' + cl + '</g>');
    g.push(collina(b * .44, 46, W, b, r, pal[0]));
    g.push(collina(b * .62, 52, W, b, r, pal[1]));
    g.push(collina(b * .8, 44, W, b, r, pal[2]));
    /* pini sulle colline, lontani dal sentiero e dalla casa */
    var albero = n ? '#2c5a49' : '#4d7f62';
    var libero = function (x, y, w) { return occ.every(function (q) { return x + w < q[0] || x - w > q[2] || y < q[1] || y - 60 > q[3]; }); };
    var num = Math.max(6, Math.round(W / 84)), tp = '', fatti = [];
    for (var t = 0; t < num; t++) {
      var x = 24 + r() * (W - 48), y = b * (.66 + r() * .26);
      if (!libero(x, y, 22)) continue;
      if (y > b - 70 && x < 230) continue;
      if (fatti.some(function (q) { return Math.abs(q[0] - x) < 26 && Math.abs(q[1] - y) < 22; })) continue;
      fatti.push([x, y]);
      tp += pino(r0(x), r0(y), r0(26 + r() * 26), albero);
    }
    g.push(tp);
    /* acqua sotto la riva e ultima collina del colore della pagina */
    g.push('<rect y="' + r0(b) + '" width="' + W + '" height="' + r0(H - b) + '" fill="url(#mare)"/>');
    var on = '';
    for (var k = 0; k < W / 17; k++) { var ox = r() * W, oy = b + 24 + r() * Math.max(20, yt - b - 26), lw = 9 + r() * 15; on += 'M' + r0(ox) + ' ' + r0(oy) + 'q' + r0(lw / 2) + ' -4 ' + r0(lw) + ' 0t' + r0(lw) + ' 0'; }
    g.push('<path d="' + on + '" fill="none" stroke="#c3deec" stroke-opacity=".55" stroke-width="2.2"/>');
    /* banchina, cartello del luogo, rotaia e treno */
    var xc = gr && o.px ? Math.min(W - 190, o.px + 70) : W - 150, yc = b - 4, k2 = .95;
    g.push('<rect x="0" y="' + r0(b - 6) + '" width="' + W + '" height="' + (gr ? 11 : 9) + '" fill="' + (n ? '#465866' : '#b9c4c9') + '"/>');
    var nome = l.it || '', an = 17 + Math.round(nome.length * 9.6), sx = gr ? o.px - an / 2 - 6 : 34;
    sx = Math.max(14, Math.min(W - an - 14, sx));
    g.push('<g><rect x="' + r0(sx) + '" y="' + r0(b - 56) + '" width="' + an + '" height="29" rx="7" fill="#1d5c88"/><text x="' + r0(sx + an / 2) + '" y="' + r0(b - 36) + '" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="Nunito,system-ui,sans-serif">' + e(nome) + '</text><rect x="' + r0(sx + an * .26) + '" y="' + r0(b - 27) + '" width="4" height="21" fill="#6a7b86"/><rect x="' + r0(sx + an * .7) + '" y="' + r0(b - 27) + '" width="4" height="21" fill="#6a7b86"/></g>');
    g.push('<path d="M-10 ' + r0(b + 74) + 'C' + r0(W * .16) + ' ' + r0(b + 74) + ' ' + r0(W * .18) + ' ' + r0(b + 38) + ' ' + r0(W * .4) + ' ' + r0(b + 38) + 'L' + r0(W + 10) + ' ' + r0(b + 38) + '" fill="none" stroke="' + (n ? '#5c4630' : '#8a6a4d') + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 11"/><path d="M-10 ' + r0(b + 74) + 'C' + r0(W * .16) + ' ' + r0(b + 74) + ' ' + r0(W * .18) + ' ' + r0(b + 38) + ' ' + r0(W * .4) + ' ' + r0(b + 38) + 'L' + r0(W + 10) + ' ' + r0(b + 38) + '" fill="none" stroke="' + (n ? '#8a7f74' : '#c9d2d7') + '" stroke-width="2"/>');
    var tx = Math.min(W - 122, Math.max(W * .52, 150)), ty = b + 38;
    g.push('<g transform="translate(' + r0(tx) + ' ' + r0(ty) + ')"><rect x="-8" y="-30" width="104" height="26" rx="9" fill="' + (n ? '#dbe6ee' : '#f7fafc') + '"/><rect x="-8" y="-14" width="104" height="6" fill="#1d5c88"/><rect x="0" y="-25" width="15" height="10" rx="2" fill="#33485a"/><rect x="20" y="-25" width="15" height="10" rx="2" fill="#33485a"/><rect x="40" y="-25" width="15" height="10" rx="2" fill="#33485a"/><rect x="60" y="-25" width="15" height="10" rx="2" fill="#33485a"/><rect x="79" y="-27" width="11" height="14" rx="3" fill="#eaa53c"/><circle cx="8" cy="-4" r="5" fill="#17293a"/><circle cx="34" cy="-4" r="5" fill="#17293a"/><circle cx="62" cy="-4" r="5" fill="#17293a"/><circle cx="86" cy="-4" r="5" fill="#17293a"/></g>');
    /* la casa (hanok) accanto alla fermata */
    g.push(hanok(r0(xc), r0(yc), k2, n));
    var bo = collina(yt, 34, W, H + 20, rnd(12 + (l.x || 0)), 'var(--bg)');
    g.push('<g transform="translate(0 -7)" opacity=".45">' + bo + '</g>' + bo);
    return '<svg id="pae" viewBox="0 0 ' + r0(W) + ' ' + r0(H) + '" aria-hidden="true">' + g.join('') + '</svg>';
  }
  /* casa coreana: muri chiari, tetto di tegole con le punte in su, porta di legno e luce calda */
  function hanok(x, y, k, n) {
    var teg = n ? '#3d5266' : '#4a5c6b', teg2 = n ? '#2c3e4f' : '#394957', muro = n ? '#c9d2d0' : '#f4efe2', leg = n ? '#8a6a4a' : '#b98b5c';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' +
      '<rect x="0" y="-44" width="92" height="44" fill="' + muro + '"/>' +
      '<path d="M-12 -44 Q6 -62 46 -68 Q86 -62 104 -44 L96 -41 H-4 Z" fill="' + teg + '"/>' +
      '<path d="M-12 -44 Q-16 -50 -10 -56 Q0 -66 10 -66 M104 -44 Q108 -50 102 -56 Q92 -66 82 -66" fill="none" stroke="' + teg2 + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-6 -43 H98" stroke="' + teg2 + '" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="36" y="-38" width="20" height="38" fill="' + leg + '"/><path d="M46 -38 V0" stroke="' + teg2 + '" stroke-width="1.4"/>' +
      '<rect x="8" y="-34" width="18" height="15" fill="' + (n ? '#ffc861' : '#ffe3a3') + '"/><path d="M17 -34 V-19 M8 -26.5 H26" stroke="' + leg + '" stroke-width="1.6"/>' +
      '<rect x="66" y="-34" width="18" height="15" fill="' + (n ? '#ffc861' : '#ffe3a3') + '"/><path d="M75 -34 V-19 M66 -26.5 H84" stroke="' + leg + '" stroke-width="1.6"/>' +
      '<rect x="-2" y="-1" width="96" height="4" fill="' + (n ? '#465866' : '#bfc9c6') + '"/></g>';
  }
  return { paesaggio: paesaggio, timbro: timbro, mappa: mappa, sfondo: sfondo, colline: colline };
})();
