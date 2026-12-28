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
  function mappa() {
    return '<svg viewBox="0 0 420 580" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
      '<path d="M30 110 L90 90 L170 70 L260 40 L330 70 L380 120 L392 200 L400 280 L390 340 L370 390 L330 410 L280 420 L230 430 L190 410 L140 440 L80 450 L70 400 L80 340 L100 290 L90 220 L50 170 L20 130Z" fill="currentColor"/>' +
      '<path d="M32 552 q30 -34 74 -26 q44 8 50 26 q-20 22 -62 22 q-44 0 -62 -22z" fill="currentColor"/>' +
      '</svg>';
  }
  return { paesaggio: paesaggio, timbro: timbro, mappa: mappa };
})();
