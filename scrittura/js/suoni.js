/* ==========================================================================
   Suoni di sottofondo
   I suoni d'ambiente nascono qui, nel browser: niente file e niente rete.
   La radio invece arriva da fuori, e parte solo se chi scrive la accende.
   ========================================================================== */
(function () {
  'use strict';
  var ctx, uscita, fruscio, volume = 0.5, accesi = {};

  function caso(a, b) { return a + Math.random() * (b - a); }

  /* un buffer stereo che gira senza stacco: la coda sfuma dentro l'inizio */
  function giro(secondi, riempi) {
    var sr = ctx.sampleRate, n = Math.floor(secondi * sr), coda = Math.floor(sr * 1.5);
    var b = ctx.createBuffer(2, n, sr);
    for (var c = 0; c < 2; c++) {
      var d = new Float32Array(n + coda);
      riempi(d, sr);
      var o = b.getChannelData(c);
      for (var i = 0; i < n; i++) {
        var k = i / coda;
        o[i] = i < coda ? d[i] * Math.sqrt(k) + d[n + i] * Math.sqrt(1 - k) : d[i];
      }
    }
    return b;
  }
  function bianco(d) { for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  function marrone(d) {
    var u = 0;
    for (var i = 0; i < d.length; i++) { u = (u + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = u * 3.2; }
  }

  function sorgente(voce, buffer) {
    var s = ctx.createBufferSource();
    s.buffer = buffer;
    s.loop = true;
    s.start(0, Math.random() * buffer.duration);
    voce.vivi.push(s);
    return s;
  }
  function filtro(tipo, hz, q) {
    var f = ctx.createBiquadFilter();
    f.type = tipo; f.frequency.value = hz; f.Q.value = q || 0.5;
    return f;
  }
  function livello(v) { var g = ctx.createGain(); g.gain.value = v; return g; }
  function catena() { for (var i = 0; i < arguments.length - 1; i++) arguments[i].connect(arguments[i + 1]); }
  /* un movimento lentissimo attorno a un valore */
  function onda(voce, parametro, periodo, ampiezza) {
    var o = ctx.createOscillator(), g = livello(ampiezza);
    o.frequency.value = 1 / periodo;
    catena(o, g); g.connect(parametro);
    o.start();
    voce.vivi.push(o);
  }

  var RICETTE = {
    pioggia: function (v) {
      var fondo = livello(0.16);
      catena(sorgente(v, fruscio.bianco), filtro('highpass', 900), filtro('lowpass', 7000), fondo, v.esce);
      onda(v, fondo.gain, 23, 0.04);
      /* gocce: brevi rintocchi sparsi */
      var gocce = giro(14, function (d, sr) {
        for (var k = 0; k < 260; k++) {
          var da = Math.floor(Math.random() * d.length), f = caso(1400, 4200), forte = Math.pow(Math.random(), 3) * 0.35, dura = caso(0.008, 0.03) * sr;
          for (var i = 0; i < dura * 5 && da + i < d.length; i++) d[da + i] += Math.sin(6.283 * f * i / sr) * Math.exp(-i / dura) * forte;
        }
      });
      catena(sorgente(v, gocce), livello(0.35), v.esce);
      catena(sorgente(v, fruscio.marrone), livello(0.22), v.esce);
    },
    mare: function (v) {
      [[11, 0], [17, 1]].forEach(function (p) {
        var g = livello(0.2), f = filtro('lowpass', 750);
        catena(sorgente(v, p[1] ? fruscio.bianco : fruscio.marrone), f, g, v.esce);
        if (p[1]) g.gain.value = 0.1;
        onda(v, g.gain, p[0], p[1] ? 0.09 : 0.17);
        onda(v, f.frequency, p[0], 420);
      });
      catena(sorgente(v, fruscio.marrone), filtro('lowpass', 220), livello(0.35), v.esce);
    },
    vento: function (v) {
      [[380, 13, 29], [720, 19, 11]].forEach(function (p) {
        var f = filtro('bandpass', p[0], 1.6), g = livello(0.26);
        catena(sorgente(v, fruscio.marrone), f, livello(2.2), g, v.esce);
        onda(v, f.frequency, p[1], p[0] * 0.35);
        onda(v, g.gain, p[2], 0.2);
      });
    },
    camino: function (v) {
      catena(sorgente(v, fruscio.marrone), filtro('lowpass', 420), livello(0.42), v.esce);
      var scoppi = giro(19, function (d, sr) {
        for (var k = 0; k < 150; k++) {
          var da = Math.floor(Math.random() * d.length), forte = Math.pow(Math.random(), 4) * 0.8 + 0.03, dura = caso(0.001, 0.007) * sr;
          for (var i = 0; i < dura * 6 && da + i < d.length; i++) d[da + i] += (Math.random() * 2 - 1) * Math.exp(-i / dura) * forte;
        }
      });
      catena(sorgente(v, scoppi), filtro('bandpass', 1900, 0.4), livello(0.9), v.esce);
    },
    notte: function (v) {
      var grilli = giro(16, function (d, sr) {
        for (var g = 0; g < 3; g++) {
          var f = caso(3900, 4700), passo = caso(0.9, 1.5), forte = caso(0.02, 0.05);
          for (var t = caso(0, 1); t < d.length / sr - 0.5; t += passo * caso(0.9, 1.25)) {
            for (var p = 0; p < 4; p++) {
              var da = Math.floor((t + p * 0.055) * sr), dura = Math.floor(0.034 * sr);
              for (var i = 0; i < dura && da + i < d.length; i++) d[da + i] += Math.sin(6.283 * f * i / sr) * Math.sin(Math.PI * i / dura) * forte;
            }
          }
        }
      });
      catena(sorgente(v, grilli), livello(0.8), v.esce);
      catena(sorgente(v, fruscio.marrone), filtro('lowpass', 500), livello(0.16), v.esce);
    },
    /* accordi che non si ripetono mai uguali: ogni nota respira con un suo ritmo */
    accordi: function (v) {
      var tono = filtro('lowpass', 900);
      catena(tono, livello(0.5), v.esce);
      [[110, 31], [164.81, 23], [220, 19], [246.94, 37], [277.18, 29], [329.63, 17], [415.3, 41], [493.88, 47]].forEach(function (p, i) {
        var g = livello(0.045), lato = ctx.createStereoPanner ? ctx.createStereoPanner() : livello(1);
        if (lato.pan) lato.pan.value = (i % 2 ? 1 : -1) * i * 0.09;
        [-3, 3].forEach(function (cent) {
          var o = ctx.createOscillator();
          o.type = i < 2 ? 'sine' : 'triangle';
          o.frequency.value = p[0];
          o.detune.value = cent;
          o.connect(g);
          o.start();
          v.vivi.push(o);
        });
        catena(g, lato, tono);
        onda(v, g.gain, p[1], 0.045);
      });
      onda(v, tono.frequency, 53, 350);
    }
  };

  function prepara() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    uscita = ctx.createGain();
    uscita.gain.value = volume;
    var argine = ctx.createDynamicsCompressor(); /* più suoni insieme non distorcono */
    catena(uscita, argine, ctx.destination);
    fruscio = { bianco: giro(9, bianco), marrone: giro(13, marrone) };
  }

  function accendi(nome) {
    if (accesi[nome]) return;
    prepara();
    ctx.resume();
    var v = accesi[nome] = { esce: livello(0), vivi: [] };
    v.esce.connect(uscita);
    RICETTE[nome](v);
    v.esce.gain.setTargetAtTime(1, ctx.currentTime, 0.6);
  }
  function spegni(nome) {
    var v = accesi[nome];
    if (!v) return;
    delete accesi[nome];
    v.esce.gain.cancelScheduledValues(ctx.currentTime);
    v.esce.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
    v.vivi.forEach(function (s) { s.stop(ctx.currentTime + 2); });
    setTimeout(function () {
      v.esce.disconnect();
      if (!Object.keys(accesi).length) ctx.suspend();
    }, 2200);
  }

  /* ---------- radio ---------- */
  var radio, racconta = function () {};
  function spegniRadio(stato) {
    if (!radio) return;
    var r = radio;
    radio = null;
    r.pause();
    r.removeAttribute('src');
    r.load(); /* chiude davvero il collegamento */
    racconta(stato || 'spenta');
  }
  /* si abbassa piano e poi si spegne */
  function sfumaRadio() {
    var r = radio, passi = 20;
    if (!r) return;
    var giu = setInterval(function () {
      if (radio !== r) { clearInterval(giu); return; }
      r.volume = Math.max(0, r.volume - volume / 20);
      if (--passi <= 0) { clearInterval(giu); spegniRadio(); }
    }, 150);
  }
  function accendiRadio(url) {
    spegniRadio();
    var r = radio = new Audio();
    var tempo = setTimeout(function () { if (radio === r) spegniRadio('errore'); }, 15000);
    r.preload = 'none';
    r.volume = volume;
    r.addEventListener('playing', function () { clearTimeout(tempo); if (radio === r) racconta('accesa'); });
    r.addEventListener('waiting', function () { if (radio === r) racconta('attesa'); });
    /* messa in pausa da fuori: una telefonata, un altro audio, i comandi del telefono */
    r.addEventListener('pause', function () { if (radio === r) racconta('pausa'); });
    r.addEventListener('error', function () { clearTimeout(tempo); if (radio === r) spegniRadio('errore'); });
    r.src = url;
    racconta('attesa');
    var p = r.play();
    if (p) p.catch(function () { clearTimeout(tempo); if (radio === r) spegniRadio('errore'); });
  }

  window.ScritturaSuoni = {
    accendi: accendi,
    spegni: spegni,
    accendiRadio: accendiRadio,
    spegniRadio: spegniRadio,
    sfumaRadio: sfumaRadio,
    suCambioRadio: function (fn) { racconta = fn; },
    volume: function (v) {
      volume = v * v; /* l'orecchio non sente in linea retta */
      if (ctx) uscita.gain.setTargetAtTime(volume, ctx.currentTime, 0.05);
      if (radio) radio.volume = volume;
    }
  };
})();
