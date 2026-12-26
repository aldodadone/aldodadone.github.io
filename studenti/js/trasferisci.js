// I progressi in un file, per portarli su un altro dispositivo o tenerne una
// copia. Riaprendolo si uniscono a quelli che ci sono già: non si perde niente.
const FISSE = ['aldodadone.studenti.v1', 'aldodadone.ripasso.v1', 'aldodadone.storia.v1', 'aldodadone.private.viste.v1'];
const VISTE = /^aldodadone\.prova\.viste\.v1\.[a-z]+$/;
const TIPO = 'aldodadone.esercizi';

function leggi(chiave) {
  try {
    return JSON.parse(localStorage.getItem(chiave) || 'null');
  } catch (e) {
    return null;
  }
}

export async function salvaFile() {
  const chiavi = [...FISSE, ...Object.keys(localStorage).filter((k) => VISTE.test(k))];
  const dati = Object.fromEntries(chiavi.map((k) => [k, leggi(k)]).filter(([, v]) => v));
  const nome = `esercizi-progressi-${new Date().toLocaleDateString('sv-SE')}.json`;
  const file = new File([JSON.stringify({ tipo: TIPO, versione: 1, dati })], nome, { type: 'application/json' });
  // sul telefono il file si può mandare subito dove serve
  if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return 'Fatto. Sull’altro dispositivo apri questa stessa pagina e tocca «Riapri i progressi».';
    } catch (e) {
      if (e.name === 'AbortError') return '';
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = nome;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  return `Lo trovi fra i file scaricati: ${nome}. Sull’altro dispositivo apri questa stessa pagina e tocca «Riapri i progressi».`;
}

const oggetto = (v) => !!v && typeof v === 'object' && !Array.isArray(v);

// Il file viene da fuori: si tiene solo quello che ha la forma giusta.
const UNISCI = {
  'aldodadone.studenti.v1'(qui, nuovi) {
    for (const [materia, argomenti] of Object.entries(nuovi)) {
      if (!/^[a-z]+$/.test(materia) || !oggetto(argomenti)) continue;
      qui[materia] ??= {};
      for (const [arg, s] of Object.entries(argomenti)) {
        if (!/^[a-z][\w-]*$/.test(arg) || !oggetto(s?.esiti)) continue;
        const mio = qui[materia][arg];
        const loro = {
          esiti: Object.fromEntries(Object.entries(s.esiti).map(([id, v]) => [id, v === true])),
          ultimo: typeof s.ultimo === 'string' ? s.ultimo : null,
          aggiornato: Number(s.aggiornato) || 0
        };
        // se la stessa domanda è in tutti e due, vale il dispositivo usato per ultimo
        const [prima, dopo] = mio && (mio.aggiornato || 0) > loro.aggiornato ? [loro, mio] : [mio, loro];
        qui[materia][arg] = { ...dopo, esiti: { ...prima?.esiti, ...dopo.esiti } };
      }
    }
    return qui;
  },
  'aldodadone.ripasso.v1'(qui, nuovi) {
    for (const [c, v] of Object.entries(nuovi)) {
      if (!/^[aep]\|[\w-]+\|[\w-]+\|[\w.-]+$/.test(c) || !oggetto(v)) continue;
      const loro = { passo: Number(v.passo) || 0, quando: Number(v.quando) || 0, il: Number(v.il) || 0 };
      if (!qui[c] || qui[c].il < loro.il) qui[c] = loro;
    }
    return qui;
  },
  'aldodadone.storia.v1'(qui, nuovi) {
    for (const [id, prove] of Object.entries(nuovi)) {
      if (!/^[a-z][\w-]*$/.test(id) || !Array.isArray(prove)) continue;
      const perData = new Map((qui[id] || []).map((p) => [p.il, p]));
      for (const p of prove) {
        const [il, voto, su, n] = [p?.il, p?.voto, p?.su, p?.n].map(Number);
        if (![il, voto, su, n].every(Number.isFinite) || su <= 0) continue;
        const unita = Object.fromEntries(
          Object.entries(p.unita || {})
            .filter(([u, c]) => /^\w+$/.test(u) && Array.isArray(c))
            .map(([u, c]) => [u, [Number(c[0]) || 0, Number(c[1]) || 0]])
        );
        perData.set(il, { il, voto, su, n, unita });
      }
      qui[id] = [...perData.values()].sort((a, b) => a.il - b.il).slice(-30);
    }
    return qui;
  }
};

// Restituisce il problema, o niente se è andato tutto bene.
export async function apriFile(file) {
  let letto = null;
  try {
    letto = JSON.parse(await file.text());
  } catch (e) {
    /* non è un file di progressi */
  }
  if (letto?.tipo !== TIPO || !oggetto(letto.dati)) return 'Questo file non contiene progressi. Il nome di quello giusto comincia con «esercizi-progressi».';
  try {
    for (const [chiave, nuovi] of Object.entries(letto.dati)) {
      if (Object.hasOwn(UNISCI, chiave) && oggetto(nuovi)) localStorage.setItem(chiave, JSON.stringify(UNISCI[chiave](leggi(chiave) || {}, nuovi)));
      else if ((chiave === 'aldodadone.private.viste.v1' || VISTE.test(chiave)) && Array.isArray(nuovi)) {
        localStorage.setItem(chiave, JSON.stringify([...new Set([...(leggi(chiave) || []), ...nuovi.filter((v) => typeof v === 'string')])]));
      }
    }
  } catch (e) {
    return 'Qui non riesco a salvare i progressi. Se la finestra è in navigazione privata, aprine una normale.';
  }
  return '';
}
