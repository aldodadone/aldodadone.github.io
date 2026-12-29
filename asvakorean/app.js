/* asvakorean., il corso di coreano. © 2026 Aldo Dadone, contenuti CC BY-NC-SA 4.0 */
{
const VER='202612291520';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KO_RE=/[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/,HANGUL=KO_RE;
const CHIAVE_PROG='asvakorean-progresso',CHIAVE_IMP='asvakorean-impostazioni',CHIAVE_QUI='asvakorean-qui';
const fermo=()=>IMP.movimento===false||matchMedia('(prefers-reduced-motion:reduce)').matches;
const IC={
 x:'<path d="M6 6l12 12M18 6L6 18"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',av:'<path d="M9.5 6l6 6-6 6"/>',ind:'<path d="M14.5 6l-6 6 6 6"/>',
 ruota:'<path d="M5 7h9M18 7h1M5 17h1M10 17h9"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
 libro:'<path d="M12 7c-2-1.6-5-2-8-1.5v12c3-.5 6-.1 8 1.5 2-1.6 5-2 8-1.5v-12c-3-.5-6-.1-8 1.5zM12 7v12"/>',
 mappa:'<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
 qui:'<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
 audio:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
 stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="2"/>',giro:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
 bocca:'<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',
 blocchi:'<rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/><rect x="8.5" y="4" width="7" height="7" rx="2"/>',
 parole:'<path d="M4 18L8.5 6 13 18M5.5 14h6"/><circle cx="17.5" cy="15" r="3"/><path d="M20.5 11.5V18"/>',
 occhio:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
 penna:'<path d="M5 19l1-4L16.5 4.5l3 3L9 18z"/><path d="M14.5 6.5l3 3"/>',
 barca:'<path d="M3.5 16.5h17c-1 2.8-3 4-5.5 4H9c-2.5 0-4.5-1.2-5.5-4zM11.3 13.5v-10c-3.2 2.5-5.5 6-6.3 10zM14.3 13.5V7c2.2 1.5 3.8 3.7 4.7 6.5z"/>',
 stella:'<path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 17.1 6.7 20l1.1-6L3.4 9.8l6-.8z"/>',
 cart:'<path d="M3 6h18v12H3zM3 6l9 7 9-7"/>',chiuso:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 diz:'<path d="M5 4.5h10a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10M9 8.5h5M9 12h3"/>',
 cultura:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',
 esame:'<path d="M7 4h10a2 2 0 0 1 2 2v14l-7-3.5L5 20V6a2 2 0 0 1 2-2z"/><path d="M9 9h6M9 12.5h4"/>',
 ripasso:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
 offline:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>'
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const langAttr=s=>KO_RE.test(String(s))?' lang="ko"':'';
const romHTML=s=>s?`<span class="rom" lang="ko-Latn">${esc(s)}</span>`:'';
const clipAttr=c=>(c&&haClip(c))?` data-clip="${esc(c)}"`:'';
const parlaBtn=(t,eti,clip)=>`<button type="button" class="parla" data-parla="${esc(t)}"${clipAttr(clip)} aria-label="Ascolta: ${esc(t)}">${ic('audio')}${eti?`<span>${esc(eti)}</span>`:''}</button>`;
const parlaLenta=(t,clip)=>`<button type="button" class="parla parla-lenta" data-parla="${esc(t)}"${clipAttr(clip)} data-lenta aria-label="Ascolta lentamente: ${esc(t)}">Lentamente</button>`;
const avvisoVoceHTML=()=>'<p class="avviso-voce" hidden></p>';

/* ---------- memoria ---------- */
function leggiJSON(chiave,base){try{const v=JSON.parse(localStorage.getItem(chiave)||'null');return (v&&typeof v==='object')?v:base}catch(e){return base}}
const CHIAVI_P=['sez','es','prove','esami','scritti','rip','err','cartoline'];
function normalizzaP(o){const q=(o&&typeof o==='object')?o:{},out={v:Math.max(0,parseInt(q.v,10)||0)};CHIAVI_P.forEach(k=>{out[k]=(q[k]&&typeof q[k]==='object')?q[k]:{}});return out}
let P=normalizzaP(leggiJSON(CHIAVE_PROG,{})),tSalva=null;
function salvaP(){clearTimeout(tSalva);tSalva=setTimeout(()=>{try{localStorage.setItem(CHIAVE_PROG,JSON.stringify(P))}catch(e){}},120)}
function salvaPSubito(){clearTimeout(tSalva);try{localStorage.setItem(CHIAVE_PROG,JSON.stringify(P))}catch(e){}}

const INTERVALLI=[2,5,12,30,75];
const oggi=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000)};
function pianifica(chiave,ok){
  const o=oggi(),cur=P.rip[chiave];
  if(ok){const g=cur?Math.min((cur.g||0)+1,INTERVALLI.length-1):0;P.rip[chiave]={g,d:o+INTERVALLI[g]};delete P.err[chiave]}
  else{P.rip[chiave]={g:0,d:o+1};P.err[chiave]={n:((P.err[chiave]&&P.err[chiave].n)||0)+1}}
  salvaP();
}
const dovuti=()=>{const o=oggi();return Object.keys(P.rip).filter(k=>P.rip[k]&&P.rip[k].d<=o)};
const contaErrori=()=>Object.keys(P.err).length;

/* ---------- impostazioni ---------- */
const IMP0={tema:'auto',velocita:1,romanizzazione:true,testo:100,leggibile:false,interlinea:false,contrasto:false,movimento:true,autoAudio:true,traduzioni:true};
let IMP={...IMP0,...leggiJSON(CHIAVE_IMP,{})};
const salvaIMP=()=>{try{localStorage.setItem(CHIAVE_IMP,JSON.stringify(IMP))}catch(e){}};
const scuro=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
function temaEffettivo(){if(IMP.tema==='chiaro'||IMP.tema==='light')return 'light';if(IMP.tema==='scuro'||IMP.tema==='dark')return 'dark';let g=null;try{g=localStorage.getItem('aldodadone.tema')}catch(e){};return g==='scuro'||g==='dark'?'dark':g==='chiaro'||g==='light'?'light':null}
function applica(){
  const t=temaEffettivo(),h=document.documentElement;
  if(t){if(h.dataset.theme!==t)h.dataset.theme=t}else if(h.dataset.theme)delete h.dataset.theme;
  h.style.setProperty('--zoom',(IMP.testo||100)/100);
  h.classList.toggle('senza-rom',IMP.romanizzazione===false);
  h.classList.toggle('senza-it',IMP.traduzioni===false);
  h.classList.toggle('leggibile',!!IMP.leggibile);
  h.classList.toggle('interlinea',!!IMP.interlinea);
  h.classList.toggle('contrasto',!!IMP.contrasto);
  h.classList.toggle('fermo',IMP.movimento===false);
  $$('[data-toggle-it]').forEach(b=>{b.textContent=IMP.traduzioni===false?'Mostra l’italiano':'Nascondi l’italiano'});
  sincronizzaImp();
}
function sincronizzaImp(){
  $$('[data-imp]').forEach(b=>{
    const k=b.dataset.imp,cur=IMP[k];
    if('v' in b.dataset)b.setAttribute('aria-pressed',String(cur)===b.dataset.v?'true':'false');
    else if(typeof cur==='boolean')b.setAttribute('aria-checked',cur?'true':'false');
  });
}
const itToggleBtn=()=>`<button type="button" class="b2 imp-it" data-toggle-it>${IMP.traduzioni===false?'Mostra l’italiano':'Nascondi l’italiano'}</button>`;

/* ---------- voce: MP3 registrati, altrimenti voce del browser (ko-KR) ---------- */
let voci=[],voceKo=null,avvisoVisto=false,audioEl=null;
function caricaVoci(){
  if(!('speechSynthesis' in window)){aggiornaAvvisiVoce();return}
  try{voci=speechSynthesis.getVoices()||[]}catch(e){voci=[]}
  voceKo=voci.filter(v=>/^ko([-_]|$)/i.test(v.lang||'')).sort((a,b)=>(/KR/i.test(b.lang||'')?1:0)-(/KR/i.test(a.lang||'')?1:0))[0]||null;
  aggiornaAvvisiVoce();
}
function aggiornaAvvisiVoce(){
  const senzaAPI=!('speechSynthesis' in window),manca=!senzaAPI&&voci.length>0&&!voceKo;
  $$('.avviso-voce').forEach(el=>{
    if(senzaAPI){el.hidden=false;el.innerHTML='Questo browser non può leggere i testi senza audio registrato. Gli audio MP3 del corso funzionano lo stesso; le parole restano leggibili con la romanizzazione.'}
    else if(manca){el.hidden=false;el.innerHTML='Su questo dispositivo non c’è una voce coreana installata: gli audio registrati funzionano, ma la voce del browser può leggere male. Vedi la <a href="#" data-guida>Guida</a>.'}
    else el.hidden=true;
  });
}
function mostraAvviso(testo){
  let v=$('#avviso-toast');
  if(!v){v=document.createElement('div');v.id='avviso-toast';v.className='avviso-toast';v.setAttribute('role','status');document.body.appendChild(v)}
  v.textContent=testo;v.hidden=false;clearTimeout(mostraAvviso.t);mostraAvviso.t=setTimeout(()=>{v.hidden=true},5200);
}
const haClip=id=>!!(id&&window.VOCE&&window.VOCE.indexOf(id)!==-1);
const clipURL=id=>'voce/'+id+'.mp3?v='+VER;
function clipDiChiave(chiave){
  const p=String(chiave||'').split(':');
  if(!p[0])return '';
  if(p[0]==='hangul')return 'h-'+p[1]+'-e'+String(p[2]||'').replace(/^e/,'');
  if(CORSO().unita&&CORSO().unita[p[0]])return 'u-'+p[0]+'-e'+String(p[1]||'').replace(/^e/,'');
  return '';
}
function fermaAudio(){if(!audioEl)return;audioEl.onended=null;audioEl.onerror=null;try{audioEl.pause();audioEl.currentTime=0}catch(e){}audioEl.removeAttribute('src')}
function suonaClip(id,lenta,fine){
  const a=audioEl||(audioEl=new Audio());let finito=false;
  const chiudi=ok=>{if(finito)return;finito=true;a.onended=a.onerror=null;if(fine)fine(ok)};
  a.onended=()=>chiudi(true);a.onerror=()=>chiudi(false);
  a.src=clipURL(id);a.playbackRate=lenta?0.65:(IMP.velocita||1);
  const p=a.play();if(p&&p.catch)p.catch(()=>chiudi(false));
}
let seqN=0;
function fermaSeq(){
  seqN++;fermaAudio();
  try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}
  $$('.in-ascolto').forEach(n=>n.classList.remove('in-ascolto'));
  $$('[data-sequenza][aria-pressed="true"]').forEach(b=>{b.setAttribute('aria-pressed','false');b.innerHTML=ic('audio')+`<span>${esc(b.dataset.eti||'Ascolta tutto')}</span>`});
}
function parla(testo,lenta,clip){
  if(clip&&haClip(clip)){fermaSeq();suonaClip(clip,lenta);return}
  if(!('speechSynthesis' in window)){mostraAvviso('Questo browser non può leggere il testo ad alta voce. Gli audio MP3 del corso funzionano lo stesso.');return}
  fermaSeq();if(!voceKo)caricaVoci();
  try{speechSynthesis.cancel()}catch(e){}
  const u=new SpeechSynthesisUtterance(testo);u.lang='ko-KR';if(voceKo)u.voice=voceKo;u.rate=lenta?0.6:(IMP.velocita||1);
  try{speechSynthesis.speak(u)}catch(e){mostraAvviso('La voce non parte su questo dispositivo.')}
  if(voci.length>0&&!voceKo&&!avvisoVisto){avvisoVisto=true;mostraAvviso('Nessuna voce coreana (ko-KR) trovata: il testo può essere letto male. Vedi la Guida.')}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-parla]');if(b)parla(b.dataset.parla,b.hasAttribute('data-lenta'),b.getAttribute('data-clip'))});
function leggiSequenza(nodi,btn){
  if(!nodi.length)return;
  fermaSeq();const mio=seqN;if(!voceKo&&'speechSynthesis' in window)caricaVoci();
  btn.setAttribute('aria-pressed','true');btn.innerHTML=ic('stop')+'<span>Ferma</span>';
  let i=0;
  function passo(){
    if(mio!==seqN)return;
    if(i>=nodi.length){fermaSeq();return}
    const n=nodi[i++],testo=n.getAttribute('data-ko')||n.textContent,clip=n.getAttribute('data-clip');
    n.classList.add('in-ascolto');
    try{n.scrollIntoView({block:'center',behavior:fermo()?'auto':'smooth'})}catch(e){}
    const dopo=ok=>{if(mio!==seqN)return;n.classList.remove('in-ascolto');if(ok===false){fermaSeq();return}passo()};
    if(clip&&haClip(clip)){suonaClip(clip,false,dopo);return}
    if(!('speechSynthesis' in window)){dopo(false);return}
    const u=new SpeechSynthesisUtterance(testo);u.lang='ko-KR';if(voceKo)u.voice=voceKo;u.rate=IMP.velocita||1;
    u.onend=()=>dopo(true);u.onerror=()=>dopo(true);
    try{speechSynthesis.speak(u)}catch(e){dopo(false)}
  }
  passo();
}
document.addEventListener('click',e=>{const s=e.target.closest('[data-sequenza]');if(!s)return;if(s.getAttribute('aria-pressed')==='true'){fermaSeq();return}leggiSequenza($$(s.dataset.sequenza),s)});
if('speechSynthesis' in window){try{speechSynthesis.addEventListener('voiceschanged',caricaVoci)}catch(e){}}

/* ---------- caricamento su richiesta ---------- */
const caricati={};
function caricaScript(src){
  if(caricati[src])return caricati[src];
  caricati[src]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=()=>res();s.onerror=()=>{caricati[src]=null;s.remove();rej(new Error('file non trovato'))};document.head.appendChild(s)});
  return caricati[src];
}
function caricaUnita(id){
  window.UNITA=window.UNITA||{};
  if(window.UNITA[id])return Promise.resolve(window.UNITA[id]);
  return caricaScript('unita/'+id+'.js?v='+VER).then(()=>window.UNITA[id]);
}
/* ---------- corso, luoghi, piccoli conti ---------- */
const CORSO=()=>window.CORSO||{livelli:[],unita:{}};
const tuttiIds=()=>{const ids=[];CORSO().livelli.forEach(l=>l.unita.forEach(id=>ids.push(id)));return ids};
const livelloDi=id=>{let r=null;CORSO().livelli.forEach(l=>{if(l.unita.indexOf(id)!==-1)r=l});return r};
const SEZIONI=[['lez','Lezione','bocca'],['gram','Regole','blocchi'],['voc','Parole','parole'],['lett','Lettura','occhio'],['scritta','Scrittura','penna'],['esercizi','Pratica','barca'],['prova','Prova','stella']];
const ID_SEZ=SEZIONI.map(s=>s[0]);
const contaSezioni=id=>{let n=0;ID_SEZ.forEach(s=>{if(P.sez[id+':'+s])n++});return n};
const LUOGHI=()=>window.LUOGHI||{elenco:{},intro:'',nota:''};
const luogoDi=id=>LUOGHI().elenco[id]||null;
function dataBreve(g){const d=new Date(g*86400000),m=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];return d.getUTCDate()+' '+m[d.getUTCMonth()]+' '+d.getUTCFullYear()}
function controllaCartolina(id){
  if(!luogoDi(id)||P.cartoline[id]||contaSezioni(id)<ID_SEZ.length)return false;
  P.cartoline[id]=oggi();salvaP();return true;
}
const seme=str=>{let h=2166136261;str=String(str);for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const generatore=seed=>{let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}};
const mescola=(arr,seed)=>{const a=arr.slice(),r=generatore(typeof seed==='number'?seed:seme(seed));for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
const norm=s=>String(s||'').normalize('NFC').toLowerCase().replace(/\s+/g,' ').trim().replace(/[.!?。？！]+$/,'');
const senzaSpazi=s=>norm(s).replace(/[\s.,!?;:'"“”‘’()·~`^-]/g,'');
/* ---------- contenuti delle tappe ---------- */
function regHTML(r,senzaEsempi){
  let h=`<article class="reg"><h3>${esc(r.titolo)}</h3><div class="corpo">${r.corpo.map(t=>`<p>${t}</p>`).join('')}</div>`;
  if(r.tabella){
    h+=`<div class="tvs"><table class="tv"><thead><tr>${r.tabella.cap.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>`+
      r.tabella.righe.map(riga=>`<tr>${riga.map((c,i)=>(i===0?'<th scope="row"':'<td')+langAttr(c)+'>'+esc(c)+(i===0?'</th>':'</td>')).join('')}</tr>`).join('')+'</tbody></table></div>';
  }
  if(!senzaEsempi&&r.esempi&&r.esempi.length){
    h+='<div class="esempi">'+r.esempi.map(e=>`<div class="esempio"><div class="riga"><div><p class="ko" lang="ko">${esc(e.ko)}</p>${romHTML(e.rom)}<p class="it">${esc(e.it)}</p>${e.nota?`<p class="nota">${esc(e.nota)}</p>`:''}</div>${parlaBtn(e.ko)}</div></div>`).join('')+'</div>';
  }
  return h+'</article>';
}
const PARTICELLE=['에서부터','으로부터','에서는','에서도','에게서','까지','에서','에게','한테','으로','로','을','를','이','가','은','는','에','와','과','도','만','의','요'];
const pulisciParola=w=>String(w||'').replace(/^[^가-힣]+|[^가-힣]+$/g,'');
function cercaGlossa(tok){
  const D=window.__glossa||{},w=pulisciParola(tok);if(!w)return null;
  const cand=[w];
  PARTICELLE.forEach(p=>{if(w.length>p.length+1&&w.slice(-p.length)===p)cand.push(w.slice(0,-p.length))});
  for(let j=0;j<cand.length;j++)if(D[cand[j]])return {voce:D[cand[j]],forma:cand[j]!==w?cand[j]:''};
  return null;
}
const paroleCliccabili=ko=>String(ko).split(/(\s+)/).map(t=>{
  if(!t||/^\s+$/.test(t))return t;
  return `<button type="button" class="par" data-parola-ko="${esc(t)}">${esc(t)}</button>`;
}).join('');

function htmlLez(u){
  const l=u.lezione;
  return (l.intro?`<p class="intro">${l.intro}</p>`:'')+avvisoVoceHTML()+
    `<div class="strumenti-voce"><button type="button" class="b1" data-sequenza=".battute .ko" data-eti="Ascolta tutto" aria-pressed="false">${ic('audio')}<span>Ascolta tutto</span></button>${itToggleBtn()}</div>`+
    '<div class="battute">'+l.battute.map((b,i)=>{
      const cl='u-'+u.id+'-lez-'+i;
      return `<div class="battuta"><span class="chi" aria-hidden="true">${esc((b.chi||'·').slice(0,1))}</span><div class="det"><div class="riga"><div>${b.chi?`<p class="occhiello" style="font-size:12px;margin-bottom:2px">${esc(b.chi)}</p>`:''}<p class="ko" lang="ko" data-ko="${esc(b.ko)}"${clipAttr(cl)}>${esc(b.ko)}</p>${romHTML(b.rom)}<p class="it">${esc(b.it)}</p></div>${parlaBtn(b.ko,null,cl)}</div></div></div>`;
    }).join('')+'</div>'+
    (l.note||[]).map(n=>`<div class="nota-cul"><b>${esc(n.titolo)}</b>${n.testo}</div>`).join('');
}
function htmlGram(u){
  return avvisoVoceHTML()+u.grammatica.map(r=>regHTML(r)).join('');
}
function htmlVoc(u){
  return `<p class="intro">${u.vocabolario.length} parole con romanizzazione, traduzione ed esempio. Tocca il pulsante per sentire la pronuncia.</p>`+avvisoVoceHTML()+
    '<ul class="voci">'+u.vocabolario.map((v,i)=>{
      const clW='u-'+u.id+'-vw-'+i,clS='u-'+u.id+'-vs-'+i;
      return `<li class="voce"><div class="v-ko"><span class="ko" lang="ko">${esc(v.ko)}</span>${romHTML(v.rom)}${parlaBtn(v.ko,null,clW)}</div><p class="v-it">${esc(v.it)}</p>`+
        (v.exKo?`<div class="v-ex"><span class="ko" lang="ko">${esc(v.exKo)}</span>${romHTML(v.exRom||'')}<p class="it">${esc(v.exIt||'')}</p>${v.exExtra?`<p class="it">${v.exExtra}</p>`:''}<div class="strumenti-voce">${parlaBtn(v.exKo,'Ascolta la frase',clS)}${parlaLenta(v.exKo,clS)}</div></div>`:'')+
        (v.notaLessico?`<p class="nota">${esc(v.notaLessico)}</p>`:'')+'</li>';
    }).join('')+'</ul>';
}
function htmlLett(u){
  const L=u.lettura,apri=IMP.traduzioni!==false;
  return avvisoVoceHTML()+(L.intro?`<p class="intro" style="margin-bottom:4px">${L.intro}</p>`:'')+
    `<div class="strumenti-voce"><button type="button" class="b1" data-sequenza=".lettura .block-ko" data-eti="Ascolta tutto" aria-pressed="false">${ic('audio')}<span>Ascolta tutto</span></button>${itToggleBtn()}</div>`+
    '<p class="glossa-esito" id="glossa-esito" role="status" aria-live="polite">Tocca una parola coreana del testo per vederne il significato.</p>'+
    L.paragrafi.map((p,i)=>{
      const cl='u-'+u.id+'-lett-'+i;
      return `<div class="lettura"><div class="riga-es"><p class="block-ko" lang="ko" data-ko="${esc(p.ko)}"${clipAttr(cl)}>${paroleCliccabili(p.ko)}</p>${parlaBtn(p.ko,null,cl)}</div>${p.rom?romHTML(p.rom):''}<details class="traduzione"${apri?' open':''}><summary>Traduzione italiana</summary><p>${esc(p.it)}</p></details></div>`;
    }).join('')+
    '<div class="glossario"><h3>Glossario</h3><ul class="voci">'+L.glossario.map(g=>`<li class="voce"><div class="v-ko"><span class="ko" lang="ko">${esc(g.ko)}</span>${romHTML(g.rom)}${parlaBtn(g.ko)}</div><p class="v-it">${esc(g.it)}</p></li>`).join('')+'</ul></div>';
}
function htmlScritta(u){
  const S=u.scrittura,testo=P.scritti[u.id]||'';
  return avvisoVoceHTML()+`<p class="consegna">${esc(S.consegna)}</p>`+
    (S.passi?`<ol class="passi">${S.passi.map(p=>`<li>${esc(p)}</li>`).join('')}</ol>`:'')+
    (S.frasi?`<div class="frasi-utili">${S.frasi.map(f=>`<div class="frase"><div class="v-ko"><span class="ko" lang="ko">${esc(f.ko)}</span>${parlaBtn(f.ko)}</div>${romHTML(f.rom)}<p class="it">${esc(f.it)}</p></div>`).join('')}</div>`:'')+
    (S.esempio?`<details class="esempio-testo"><summary>Leggi un esempio</summary><div class="corpo"><p lang="ko" style="font-weight:600;line-height:1.6">${esc(S.esempio.ko)}</p><p class="it">${esc(S.esempio.it)}</p></div></details>`:'')+
    `<div class="scritto-box"><label for="testo">Il tuo testo</label><textarea id="testo" class="ta" lang="ko" rows="8" spellcheck="false" placeholder="Scrivi qui in coreano…">${esc(testo)}</textarea><p class="salvato" id="salvato-stato" role="status">${testo?'Testo salvato su questo dispositivo.':'Il testo si salva da solo mentre scrivi.'}</p></div>`;
}
function htmlHangul(h){
  let hp=0;
  return avvisoVoceHTML()+h.parti.map(p=>{
    let s=`<section class="parte"><h2>${esc(p.titolo)}</h2><div class="corpo">${p.testo.map(t=>`<p>${t}</p>`).join('')}</div>`;
    if(p.tabella){
      s+=`<div class="tvs"><table class="tv"><thead><tr>${p.tabella.cap.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>`+
        p.tabella.righe.map(r=>`<tr>${r.map((c,i)=>(i===0?'<th scope="row"':'<td')+(KO_RE.test(c)?' lang="ko"':'')+'>'+esc(c)+(i===0?'</th>':'</td>')).join('')}</tr>`).join('')+'</tbody></table></div>';
    }
    if(p.parole&&p.parole.length){
      s+='<div class="esempi">'+p.parole.map(w=>`<div class="esempio"><div class="riga"><div><p class="ko" lang="ko">${esc(w.ko)}</p>${romHTML(w.rom)}<p class="it">${esc(w.it)}</p></div>${parlaBtn(w.ko,null,'h-'+h.id+'-w'+(hp++))}</div></div>`).join('')+'</div>';
    }
    return s+'</section>';
  }).join('');
}

/* Minji, la mascotte: guida il viaggio in Corea */
let nv=0;
function minji(){
  const e='mj'+(++nv);
  return `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><clipPath id="${e}c"><path d="M60 0C13 0 0 13 0 60s13 60 60 60 60-13 60-60S107 0 60 0Z"/></clipPath></defs><g clip-path="url(#${e}c)"><rect width="120" height="120" fill="var(--fj3)"/><circle cx="92" cy="24" r="9" fill="#eaa53c" opacity=".8"/><circle cx="22" cy="32" r="5" fill="#fff" opacity=".6"/><circle cx="35" cy="28" r="4" fill="#fff" opacity=".6"/><path d="M16 124c3-22 20-33 44-33s41 11 44 33z" fill="#f7fafc"/><path d="M42 96c4 6 10 9 18 9s14-3 18-9z" fill="#dbe6ee"/><path d="M60 92l-9 22 9-7 9 7z" fill="#c23b35"/><path d="M50 91l10 6 10-6-10-6z" fill="#1d5c88"/><rect x="51" y="74" width="18" height="18" rx="7" fill="#F1C9A8"/><ellipse cx="60" cy="60" rx="25" ry="27" fill="#F6D3B4"/><path d="M33 62c-3-22 8-38 27-38s30 16 27 38c-2-10-6-16-11-20-5 5-14 7-22 7-8 0-14-1-17-3-2 5-3 10-4 16z" fill="#221C1B"/><path d="M33 62c0 14 4 24 9 30-6-4-11-14-11-26zM87 62c0 14-4 24-9 30 6-4 11-14 11-26z" fill="#221C1B"/><g class="oc"><ellipse cx="50" cy="62" rx="2.9" ry="3.4" fill="#1a1f2b"/><ellipse cx="70" cy="62" rx="2.9" ry="3.4" fill="#1a1f2b"/></g><path d="M44.5 55.5c3-2 7-2 10 0M65.5 55.5c3-2 7-2 10 0" stroke="#3a2b2a" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="69" rx="3" ry="2.2" fill="#e3a98a"/><circle cx="47" cy="72" r="4" fill="#f09a9a" opacity=".35"/><circle cx="73" cy="72" r="4" fill="#f09a9a" opacity=".35"/><ellipse class="bo" cx="60" cy="78.5" rx="5.5" ry="1.6" fill="#b8463f"/></g></svg>`;
}
/* ---------- sessione ---------- */
let S=null,dopo=null,cartPend=-1,tm=0;
const regoleCorrenti=()=>{if(!S)return null;const it=S.items[S.i];if(it&&it.regole&&it.regole.length)return it.regole;if(S.u&&S.u.grammatica&&S.u.grammatica.length)return S.u.grammatica;return null};
function avvia(s,da_){
  S=s;S.da=da_||null;
  $('#ov').hidden=false;document.body.style.overflow='hidden';$('#casa').inert=true;
  clearTimeout(tm);fermaSeq();
  $('#sv').innerHTML=minji();$('.gu').hidden=true;$('#dom').textContent='';$('#st').className='st';$('#st').innerHTML='<p class="carica">Carico…</p>';
  $('#ft').className='ft';$('#fi').innerHTML='';$('#rego').hidden=true;$('#bar').style.transform='scaleX(.03)';
  history.pushState({s:1},'');
}
function preparaContenuto(){
  if(!S||S.mode!=='leggi'||!S.u)return;
  if(S.sez==='scritta')S.x.t=P.scritti[S.u.id]||'';
  if(S.sez==='lett'){
    const u=S.u,diz={};(u.lettura.glossario||[]).concat(u.vocabolario||[]).forEach(v=>{if(v&&v.ko&&!diz[v.ko])diz[v.ko]=v});
    window.__glossa=diz;
  }
}
function apriSezione(k,da_){
  if(k==='RIP'){apriRipasso('oggi',da_);return}
  if(k.indexOf('h:')===0){apriHangul(k.slice(2),da_);return}
  const id=tuttiIds()[P.v],sez=k;
  if(sez==='lez'||sez==='gram'||sez==='voc'||sez==='lett'||sez==='scritta'){
    avvia({id:id+':'+sez,mode:'leggi',sez,u:null,items:[{}],tot:1,i:0,x:{},ok:0,esiti:{},f:0,r:null,fine:0},da_);
    caricaUnita(id).then(u=>{if(!S||S.mode!=='leggi'||S.u)return;S.u=u;preparaContenuto();mostraPasso(true)}).catch(()=>{if(S&&S.mode==='leggi')$('#st').innerHTML='<p class="intro">Non riesco a caricare questa tappa. Controlla la connessione e riprova.</p>'});
  } else if(sez==='esercizi'||sez==='prova'){
    apriDaUnita(id,sez,da_);
  }
}
async function apriDaUnita(id,sez,da_){
  let u;try{u=await caricaUnita(id)}catch(e){mostraAvviso('Non riesco a caricare questa tappa. Controlla la connessione e riprova.');return}
  if(!u)return;
  if(sez==='esercizi'){
    const items=u.esercizi.map((ex,i)=>({ex,chiave:u.id+':e'+i}));
    apriEsercizi({id:u.id+':esercizi',mode:'esercizi',u,items,da:da_});
  } else {
    const tutti=u.esercizi.map((ex,i)=>({ex,i})),scelti=mescola(tutti,seme(u.id+':prova')).slice(0,Math.min(6,tutti.length));
    const items=scelti.map(o=>({ex:o.ex,chiave:u.id+':e'+o.i}));
    apriEsercizi({id:u.id+':prova',mode:'prova',u,items,da:da_});
  }
}
function apriHangul(hid,da_){
  const H=window.HANGUL,h=H&&H.lezioni.find(x=>x.id===hid);if(!h)return;
  const items=[{teoria:1,h},...h.esercizi.map((ex,i)=>({ex,chiave:'hangul:'+hid+':e'+i}))];
  apriEsercizi({id:'hangul:'+hid+':esercizi',mode:'hangul',h,items,tot:items.length,da:da_});
}
function apriEsercizi(conf){
  const items=conf.items.map(z=>Object.assign({},z,{regole:z.regole||(conf.u&&conf.u.grammatica)||null}));
  const s={id:conf.id,mode:conf.mode,scope:conf.scope||null,u:conf.u||null,h:conf.h||null,sez:conf.sez||null,items,tot:conf.tot||items.length,i:0,ok:0,esiti:{},x:{},f:0,r:null,fine:0};
  if(/^(esercizi|prova|hangul)$/.test(s.mode)){
    try{
      const q=JSON.parse(sessionStorage.getItem(CHIAVE_QUI)||'null');
      if(q&&q.id===s.id&&q.mode===s.mode&&q.i>=0&&q.i<items.length){
        (q.rit||[]).forEach(ch=>{const b=items.find(z=>z.chiave===ch);if(b)s.items.push({...b,ritentativo:true})});
        if(q.i<s.items.length){s.i=q.i;s.ok=q.ok||0;s.esiti=q.esiti||{};s.x=q.x||{};s.f=q.f||0;s.r=q.r||null}
      }
    }catch(e){}
  }
  avvia(s,conf.da);mostraPasso(true);
}
function chiaveEsercizio(chiave){const p=String(chiave).split(':'),n=parseInt(String(p[p.length-1]||'').replace(/^e/,''),10);return p[0]==='hangul'?{hangul:p[1],n}:{unita:p[0],n}}
function risolviItems(chiavi){
  const H=window.HANGUL||{lezioni:[]},bisogni={},items=[];
  chiavi.forEach(k=>{const r=chiaveEsercizio(k);if(r.unita)bisogni[r.unita]=true});
  const ids=Object.keys(bisogni);
  return Promise.all(ids.map(id=>caricaUnita(id).catch(()=>null))).then(unita=>{
    const perId={};ids.forEach((id,j)=>{perId[id]=unita[j]});
    const visti={};
    chiavi.forEach(k=>{
      if(visti[k])return;visti[k]=true;
      const r=chiaveEsercizio(k);let ex=null,regole=null;
      if(r.hangul){const h=H.lezioni.find(x=>x.id===r.hangul);if(h)ex=h.esercizi[r.n]}
      else{const u=perId[r.unita];if(u){ex=u.esercizi[r.n];regole=u.grammatica}}
      if(ex)items.push({ex,chiave:k,regole});
    });
    return items;
  });
}
async function apriRipasso(modo,da_){
  const chiavi=modo==='errori'?Object.keys(P.err).slice(0,40):dovuti().sort((a,b)=>P.rip[a].d-P.rip[b].d).slice(0,24);
  if(!chiavi.length){mostraAvviso(modo==='errori'?'Nessun errore da rivedere.':'Nessun ripasso in programma per oggi.');return}
  try{
    const items=await risolviItems(chiavi);
    if(!items.length){mostraAvviso('Gli esercizi di questo ripasso non si sono caricati. Riprova tra poco.');return}
    apriEsercizi({id:modo==='errori'?'ERR':'RIP',mode:'ripasso',items,da:da_});
  }catch(e){mostraAvviso('Il ripasso non si è caricato. Riprova tra poco.')}
}
async function apriEsame(lv,da_){
  const l=CORSO().livelli.find(x=>x.id===lv);if(!l||!l.unita.length)return;
  let unita;try{unita=await Promise.all(l.unita.map(id=>caricaUnita(id)))}catch(e){mostraAvviso('Non riesco a caricare le unità del livello. Riprova.');return}
  const tutti=[];unita.forEach(u=>{if(!u||!u.esercizi)return;u.esercizi.forEach((ex,j)=>tutti.push({ex,chiave:u.id+':e'+j,regole:u.grammatica}))});
  const scelti=mescola(tutti,seme('esame:'+lv)).slice(0,Math.min(10,tutti.length));
  if(!scelti.length){mostraAvviso('Nessun esercizio disponibile.');return}
  apriEsercizi({id:'esame:'+lv,mode:'esame',scope:lv,items:scelti,da:da_});
}
function apriTopik(da_){
  const E=window.ESAME;if(!E||!E.esempi)return;
  apriEsercizi({id:'topik',mode:'esempio',items:E.esempi.map((ex,i)=>({ex,chiave:'topik:e'+i})),da:da_});
}
function apriExtra(nome,da_){
  avvia({id:'extra:'+nome,mode:'extra',extra:nome,items:[{}],tot:1,i:0,x:{},ok:0,esiti:{},f:0,r:null,fine:0},da_);
  if(nome==='dizionario'&&!window.DIZIONARIO){
    caricaScript('dati/dizionario.js?v='+VER).then(()=>{if(S&&S.extra==='dizionario')mostraPasso(false)})
      .catch(()=>{const el=$('#ris-diz');if(el)el.innerHTML='<li class="voce"><p class="it">Il file del dizionario non si è caricato. Riprova tra poco.</p></li>'});
  } else mostraPasso(true);
}
/* ---------- esercizi: disegno del passo ---------- */
const ISTR={scelta:'Scegli la risposta giusta',ascolto:'Che cosa hai sentito?',completa:'Completa la frase',abbina:'Abbina le parole',riordina:'Metti in ordine la frase',pronuncia:'Dilla ad alta voce',dettato:'Scrivi quello che senti',correggi:'Trova la parola sbagliata',trasforma:'Trasforma la frase'};
const istruzione=ex=>ISTR[ex.tipo]||'Esercizio';
function testoAudio(ex){
  ex=ex||{};let t='';
  if(ex.tipo==='ascolto'||ex.tipo==='dettato')return ex.audio||'';
  if(ex.tipo==='abbina')return '';
  if(ex.tipo==='scelta')t=ex.opzioni[ex.giusta]||'';
  else if(ex.tipo==='completa'||ex.tipo==='trasforma')t=ex.risposte[0]||'';
  else if(ex.tipo==='riordina')t=ex.parole.join(' ');
  else if(ex.tipo==='correggi')t=ex.correzione||ex.frase.join(' ');
  else if(ex.tipo==='pronuncia')t=ex.frase||'';
  if(t&&!HANGUL.test(t))t=ex.audio||'';
  return t;
}
const grande=(ex,cl)=>{const t=testoAudio(ex);return `<div class="ascolto-box"><button type="button" class="pl" data-parla="${esc(t)}"${clipAttr(cl)} aria-label="Ascolta">${ic('audio')}</button><p>Tocca per risentire. Puoi ascoltare tutte le volte che vuoi.</p>${cl&&haClip(cl)?`<button type="button" class="parla parla-lenta" data-parla="${esc(t)}"${clipAttr(cl)} data-lenta>Lentamente</button>`:''}</div>`};
function htmlEsercizio(it){
  const ex=it.ex,clE=clipDiChiave(it.chiave),f=S.f,r=S.r||{},x=S.x,dis=f?'disabled':'';
  const cls=(ok,scelto)=>f?(ok?'g':scelto?'s':''):'';
  if(ex.tipo==='scelta'||ex.tipo==='ascolto'){
    let h=ex.tipo==='ascolto'?grande(ex,clE):'';
    h+=`<p class="no">${ex.d||''}</p><div class="op" role="group" aria-label="Scegli una risposta">`+ex.opzioni.map((o,i)=>`<button type="button" data-o="${i}"${langAttr(o)} aria-pressed="${x.o===i&&!f}" ${dis} class="${cls(i===ex.giusta,i===x.o)}">${esc(o)}</button>`).join('')+'</div>';
    return h;
  }
  if(ex.tipo==='completa'||ex.tipo==='trasforma'||ex.tipo==='dettato'){
    const dettato=ex.tipo==='dettato',trasforma=ex.tipo==='trasforma';
    let h='';
    if(dettato)h+=grande(ex,clE);
    else if(trasforma)h+=`<div class="trasforma-box"><p class="frase-da" lang="ko">${esc(ex.da)}</p>${ex.rom?romHTML(ex.rom):''}${ex.istruzione?`<p class="istr" style="margin-top:8px">${esc(ex.istruzione)}</p>`:''}</div>`;
    if(ex.d)h+=`<p class="no">${ex.d}</p>`;
    const lab=dettato?'Scrivi la frase che senti':trasforma?'Scrivi la frase trasformata':'Scrivi la parola o la parte che manca';
    const val=esc(x.t||'');
    const campo=(trasforma||dettato)
      ?`<textarea id="tx" class="in ta ${f?(r.g?'g':'s'):''}" rows="2" lang="ko" aria-label="${lab}" autocapitalize="off" autocomplete="off" spellcheck="false" ${dis}>${val}</textarea>`
      :`<input id="tx" class="in" type="text" lang="ko" aria-label="${lab}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" value="${val}" ${dis}>`;
    h+=`<div class="risposta"><label class="salta" for="tx">${lab}</label>${campo}</div>`;
    if(ex.parole&&ex.parole.length&&!f)h+='<p class="istr" style="margin-top:12px">Parole tra cui scegliere: tocca una parola per inserirla, oppure scrivi direttamente.</p><div class="banco">'+ex.parole.map((w,i)=>`<button type="button" data-w="${i}" lang="ko">${esc(w)}</button>`).join('')+'</div>';
    return h;
  }
  if(ex.tipo==='abbina'){
    const cp=ex.coppie||[];x.m??=mescola(cp.map((_,i)=>i),seme(it.chiave+':ab'));x.ok??=[];x.err??=0;
    const cL=i=>x.ok.includes(i)?(f?'g':'f'):'',cR=j=>x.ok.includes(j)?(f?'g':'f'):(x.bad===j?'s':'');
    return `<p class="no">${ex.d||'Abbina ogni parola al suo significato.'}</p><p class="istr">Tocca una parola coreana e poi il suo significato in italiano.</p><div class="ab"><div class="col" aria-label="Parole coreane">`+cp.map((c,i)=>`<button type="button" data-sx="${i}" lang="ko" aria-pressed="${x.s===i}" ${x.ok.includes(i)?'disabled':''} class="${cL(i)}">${esc(c[0])}</button>`).join('')+`</div><div class="col" aria-label="Significati in italiano">`+x.m.map(j=>`<button type="button" data-dx="${j}" ${x.ok.includes(j)?'disabled':''} class="${cR(j)}">${esc(cp[j][1])}</button>`).join('')+'</div></div>';
  }
  if(ex.tipo==='riordina'){
    x.m??=mescola(ex.parole.map((_,i)=>i),seme(it.chiave+':ord'));x.w??=[];
    const tok=k=>ex.parole[x.m[k]];
    const messe=x.w.map((k,pos)=>`<button type="button" data-tg="${pos}" data-f="t${k}" lang="ko" ${dis} class="${f?(r.g?'g':'s'):''}">${esc(tok(k))}</button>`).join('');
    const banco=x.m.map((_,k)=>x.w.includes(k)?`<button type="button" class="vu" tabindex="-1" aria-hidden="true">${esc(tok(k))}</button>`:`<button type="button" data-t="${k}" data-f="t${k}" lang="ko" ${dis}>${esc(tok(k))}</button>`).join('');
    return `<p class="no">${ex.d||'Riordina le parole per formare una frase.'}</p><p class="istr">Tocca le parole qui sotto, nell’ordine giusto. Tocca una parola nella frase per toglierla.</p><div class="pa rs" lang="ko" role="group" aria-label="La tua frase">${messe||'<span class="fi">La frase comparirà qui.</span>'}</div><div class="pa" lang="ko">${banco}</div>`;
  }
  if(ex.tipo==='correggi'){
    return `<p class="no">${ex.d||'Trova la parola sbagliata nella frase.'}</p><p class="istr">Tocca la parola che non va.</p><div class="pa correggi-frase" role="group" aria-label="Parole della frase">`+ex.frase.map((w,i)=>`<button type="button" data-c="${i}" lang="ko" aria-pressed="${x.o===i&&!f}" ${dis} class="${f?(i===ex.giusta?'g':i===x.o?'s':''):''}">${esc(w)}</button>`).join('')+'</div>';
  }
  if(ex.tipo==='pronuncia'){
    return `<div class="pronuncia-frase"><p class="ko" lang="ko">${esc(ex.frase)}</p>${romHTML(ex.rom)}<p class="it">${esc(ex.it)}</p><div class="strumenti-voce"><button type="button" class="b1" data-parla="${esc(ex.frase)}"${clipAttr(clE)}>${ic('audio')}Ascolta</button>${parlaLenta(ex.frase,clE)}</div></div>${ex.nota?`<p class="istr" style="margin-top:12px">${ex.nota}</p>`:''}<p class="istr" style="margin-top:12px">Ripeti ad alta voce seguendo l’audio. Quando hai finito, premila: l’hanno già detta.</p>`;
  }
  return '<p class="intro">Tipo di esercizio non riconosciuto.</p>';
}
function pronto(ex){
  const x=S.x||{};
  if(ex.tipo==='scelta'||ex.tipo==='ascolto'||ex.tipo==='correggi')return x.o!=null;
  if(ex.tipo==='completa'||ex.tipo==='trasforma'||ex.tipo==='dettato')return !!String(x.t||'').trim();
  if(ex.tipo==='riordina')return (x.w||[]).length===ex.parole.length;
  if(ex.tipo==='pronuncia')return true;
  return false;
}
function valuta(it){
  const ex=it.ex,x=S.x||{};
  const giusta=t=>`<p class="risp-giusta">Risposta giusta: <span class="ko" lang="ko">${esc(t)}</span></p>`;
  if(ex.tipo==='scelta'||ex.tipo==='ascolto'){const g=x.o===ex.giusta;return {g,html:g?'':giusta(ex.opzioni[ex.giusta])}}
  if(ex.tipo==='correggi'){const g=x.o===ex.giusta;return {g,html:g?'':giusta(ex.correzione||ex.frase[ex.giusta])}}
  if(ex.tipo==='completa'||ex.tipo==='trasforma'||ex.tipo==='dettato'){
    const t=x.t||'',g=ex.risposte.some(r=>senzaSpazi(r)===senzaSpazi(t));
    return {g,html:g?'':(ex.tipo==='trasforma'?`<p>Può andare così: <span class="ko" lang="ko">${esc(ex.risposte[0])}</span></p>`:giusta(ex.risposte[0]))};
  }
  if(ex.tipo==='riordina'){
    const frase=(x.w||[]).map(k=>ex.parole[x.m[k]]).join(' '),g=norm(frase)===norm(ex.frase);
    return {g,html:g?'':`<p>La frase giusta: <span class="ko" lang="ko">${esc(ex.frase)}</span></p>`};
  }
  if(ex.tipo==='abbina')return {g:!(x.err>0),html:''};
  return {g:1,html:''};
}
function controlla(){
  if(!S||S.f)return;
  const it=S.items[S.i],ex=it.ex;
  if(!ex||!pronto(ex))return;
  const r=valuta(it);
  verifica({g:r.g,html:r.html});
}
function verifica(r){
  if(!S||S.f)return;
  const it=S.items[S.i],ex=it.ex||{},ch=it.chiave;
  S.f=1;S.r=r;S.esiti[ch]=!!r.g;if(r.g)S.ok++;
  if(ch){P.es[ch]=!!r.g;if(/^(esercizi|prova|hangul|ripasso)$/.test(S.mode))pianifica(ch,!!r.g)}
  if(/^(esercizi|hangul)$/.test(S.mode)&&!r.g&&!it.ritentativo)S.items.push({ex:it.ex,chiave:ch,regole:it.regole,ritentativo:true});
  salvaP();
  const v=$('#sv');v.classList.remove('fe','no');void v.offsetWidth;v.classList.add(r.g?'fe':'no');
  mostraPasso(false);
  if(IMP.autoAudio!==false){
    const mio=S,tk=testoAudio(ex),cl=clipDiChiave(ch);
    setTimeout(()=>{if(S!==mio||!S.f||S.items[S.i]!==it)return;if(cl&&haClip(cl))suonaClip(cl,false);else if(tk)parla(tk)},430);
  }
  const b=$('#fi [data-av]');if(b)b.focus({preventScroll:true});
}
function avanti(ripeti){
  if(!S)return;
  const z=S.items[S.i];
  if(z&&z.teoria){P.sez['hangul:'+S.h.id+':testo']=true;salvaP()}
  else if(ripeti)S.items.push({ex:z.ex,chiave:z.chiave,regole:z.regole,ritentativo:true});
  S.i++;S.f=0;S.r=null;S.x={};fermaSeq();
  if(S.i>=S.items.length){fine();return}
  mostraPasso(true);
}
function fine(){
  if(!S||S.fine)return;
  S.fine=1;
  const u=S.u,tot=S.mode==='hangul'?Math.max(0,S.tot-1):S.tot,ok=S.ok,pc=tot?ok/tot:0;
  if(S.mode==='esercizi'&&u)P.sez[u.id+':esercizi']=true;
  if(S.mode==='prova'&&u){P.prove[u.id]={punti:ok,tot};P.sez[u.id+':prova']=true}
  if(S.mode==='hangul'&&S.h)P.sez['hangul:'+S.h.id+':esercizi']=true;
  if(S.mode==='esame'&&S.scope)P.esami[S.scope]={punti:ok,tot};
  let cart=-1;
  if(u&&controllaCartolina(u.id))cart=P.v;
  salvaP();fermaSeq();if(cart>=0)cartPend=cart;
  let tit,testo;
  if(S.mode==='prova'){tit='Prova '+(u?u.titolo:'')+': '+Math.round(pc*100)+'%';testo=`${ok} giusti su ${tot}. ${pc>=0.7?'Prova superata (soglia 70%).':'Sotto la soglia del 70%: ripassa e riprova.'}`}
  else if(S.mode==='esame'){tit='Prova di livello '+S.scope+': '+Math.round(pc*100)+'%';testo=`${ok} giusti su ${tot}. ${pc>=0.7?'Prova superata (soglia 70%).':'Sotto la soglia del 70%: ripassa e riprova.'}`}
  else if(S.mode==='esempio'){tit='Esempi finiti';testo=`${ok} giusti su ${tot}. Sono esercizi originali del corso, non prove ufficiali.`}
  else if(S.mode==='ripasso'){tit=S.id==='ERR'?'Errori ripassati':'Ripasso finito';testo=`${ok} giusti su ${tot}. Le risposte giuste tornano più tardi; quelle sbagliate tornano domani.`}
  else if(S.mode==='hangul'){tit='Alfabeto: lezione finita';testo=`${ok} giusti su ${tot}. Ora sai leggere le prime sillabe.`}
  else{tit=pc===1?'Perfetto!':pc>=0.7?'Ben fatto!':'Continua a esercitarti';testo=`${ok} giusti su ${tot}. Gli esercizi sbagliati tornano alla fine e nel ripasso.`}
  fineSchermo(tit,esc(testo));
}
function fineSchermo(tit,testo){
  $('#dom').textContent='';$('.gu').hidden=true;
  $('#st').className='st en';
  $('#st').innerHTML=`<div class="fin"><span class="sv">${minji()}</span><h2 tabindex="-1">${esc(tit)}</h2><p>${testo||''}</p></div>`;
  $('#ft').className='ft';$('#fi').innerHTML='<button class="b1" data-fine>Continua</button>';
  const b=$('#fi button');if(b)b.focus({preventScroll:true});
  tieni();barra();
}
function fineContenuto(){
  if(!S||S.mode!=='leggi'||!S.u)return;
  const u=S.u;
  if(S.sez==='scritta'&&String(S.x.t||'').trim().length<10)return;
  S.fine=1;
  P.sez[u.id+':'+S.sez]=true;
  if(S.sez==='scritta')P.scritti[u.id]=S.x.t||'';
  const nuova=controllaCartolina(u.id);
  salvaP();fermaSeq();if(nuova)cartPend=P.v;
  const l=luogoDi(u.id);
  fineSchermo(S.sez==='scritta'?'Scritto!':'Tappa fatta',esc('Tappa completata: '+(l?l.it:u.titolo)+'. Le prossime tappe sono sul sentiero.'));
}
/* ---------- disegno del passo ---------- */
function barra(){
  if(!S||$('#ov').hidden)return;
  let f=1;
  if(S.mode==='leggi'||S.mode==='extra'||S.fine)f=1;
  else f=S.tot?Math.max(.03,Math.min(1,S.i/S.tot)):.03;
  $('#bar').style.transform=`scaleX(${f})`;
  $('.br').setAttribute('aria-valuenow',Math.round(f*100));
}
function titoloSez(){
  const u=S.u;if(!u)return '';
  if(S.sez==='lez')return u.lezione.titolo||'Lezione';
  if(S.sez==='gram')return 'Grammatica: '+u.titolo;
  if(S.sez==='voc')return 'Parole dell’unità';
  if(S.sez==='lett')return u.lettura.titolo;
  if(S.sez==='scritta')return 'Scriviamo in coreano';
  return '';
}
const EXTRA_TIT={dizionario:'Dizionario coreano–italiano',esami:'Esami e prove di livello',letture:'Leggere in coreano',cultura:'Cultura coreana'};
function mostraPasso(anim){
  if(!S)return;
  const it=S.items[S.i],st=$('#st'),gu=$('.gu');
  if(S.mode==='leggi'){
    if(!S.u)return;
    gu.hidden=false;$('#dom').textContent=titoloSez();st.innerHTML=htmlContenuto();aggiornaAvvisiVoce();
  } else if(S.mode==='extra'){
    gu.hidden=true;$('#dom').textContent=EXTRA_TIT[S.extra]||'Approfondimenti';st.innerHTML=htmlExtra();collegaExtra();aggiornaAvvisiVoce();
  } else if(it&&it.teoria){
    gu.hidden=false;$('#dom').textContent=S.h.titolo;st.innerHTML=htmlHangul(S.h);
  } else if(it&&it.ex){
    gu.hidden=false;$('#dom').textContent=istruzione(it.ex);st.innerHTML='<div class="gioco">'+htmlEsercizio(it)+'</div>';
  } else {gu.hidden=true;st.innerHTML=''}
  if(anim&&!fermo()){st.classList.add('en');$('#dom').classList.remove('en');void $('#dom').offsetWidth;$('#dom').classList.add('en')}
  $('#co').scrollTop=0;
  $('#rego').hidden=!regoleCorrenti();
  barra();piede();tieni();
  if(anim&&(S.mode==='leggi'||S.mode==='extra'||(it&&it.teoria))){try{$('#dom').focus({preventScroll:true})}catch(e){}}
  if(it&&it.ex&&!S.f&&/^(completa|trasforma|dettato)$/.test(it.ex.tipo))setTimeout(()=>{const t=$('#tx');if(t&&S&&!S.f&&S.items[S.i]===it)t.focus({preventScroll:true})},70);
}
function htmlContenuto(){
  const u=S.u;
  if(S.sez==='lez')return htmlLez(u);
  if(S.sez==='gram')return htmlGram(u);
  if(S.sez==='voc')return htmlVoc(u);
  if(S.sez==='lett')return htmlLett(u);
  if(S.sez==='scritta')return htmlScritta(u);
  return '';
}
function piede(){
  tieni();if(!S)return;
  const f=$('#ft'),fi=$('#fi');
  if(S.mode==='extra'){f.className='ft';fi.innerHTML='';return}
  if(S.fine)return;
  const it=S.items[S.i];
  if(S.mode==='leggi'){
    f.className='ft';
    const scr=S.sez==='scritta',ok=!scr||String(S.x.t||'').trim().length>=10;
    fi.innerHTML=`<button class="b1" data-av ${ok?'':'disabled'}>${scr?(ok?'Ho finito':'Scrivi almeno una frase'):'Continua'}</button>`;
    return;
  }
  if(it&&it.teoria){f.className='ft';fi.innerHTML='<button class="b1" data-av>Continua</button>';return}
  const ex=it.ex;
  if(S.f){
    const r=S.r||{g:0};
    f.className='ft'+(r.g?' g':' s');
    const domande=/^(esame|esempio|ripasso)$/.test(S.mode);
    fi.innerHTML=`<div class="fb" role="status"><div><h3>${esc(r.tit||(r.g?'Giusto!':'Non è proprio così'))}</h3>${r.html||''}${!r.g&&ex.spiegazione?`<p>${ex.spiegazione}</p>`:''}${!r.g&&!domande?'<p class="nota-rip">Lo ritrovi nel ripasso.</p>':''}</div><button class="b1" data-av>Continua</button></div>`;
    return;
  }
  f.className='ft';
  if(ex.tipo==='pronuncia'){
    fi.innerHTML=S.x.s?'<div class="due"><button class="b2" data-rip>Ancora no</button><button class="b1" data-det>L’ho pronunciata</button></div>':'<button class="b1" data-sen>Fammi sentire</button>';
    return;
  }
  if(ex.tipo==='abbina'){fi.innerHTML='<p class="p t" style="text-align:center;min-height:50px;display:grid;place-items:center">Tocca una parola, poi il suo significato</p>';return}
  fi.innerHTML=`<button class="b1" data-ctr ${pronto(ex)?'':'disabled'}>Controlla</button>`;
}
function tieni(){
  try{
    if(!S||$('#ov').hidden||!/^(esercizi|prova|hangul)$/.test(S.mode)||S.fine){sessionStorage.removeItem(CHIAVE_QUI);return}
    sessionStorage.setItem(CHIAVE_QUI,JSON.stringify({id:S.id,mode:S.mode,i:S.i,ok:S.ok,esiti:S.esiti,x:S.x,f:S.f,r:S.r,rit:S.items.filter(z=>z.ritentativo).map(z=>z.chiave)}));
  }catch(e){}
}
function chiudiOv(){
  if(!S)return;
  const sess=S,cart=cartPend;
  cartPend=-1;clearTimeout(tm);fermaSeq();
  try{sessionStorage.removeItem(CHIAVE_QUI)}catch(e){}
  if($('#cd').open)$('#cd').close();if($('#dl').open)$('#dl').close();
  $('#ov').hidden=true;
  S=null;casa();
  if(M.ape){document.body.style.overflow='hidden';$('#casa').inert=true}
  else{document.body.style.overflow='';$('#casa').inert=false}
  if(cart>=0)setTimeout(()=>nota(cart,1),60);
  else{const n=(sess&&sess.mode==='leggi'&&sess.sez?$(`.nd [data-s="${sess.sez}"]`):null)||$('.giu .b1')||$('.nd.ora button');if(n){try{n.focus({preventScroll:true})}catch(e){}}}
}
function riapriRegole(){
  const r=regoleCorrenti();if(!r)return;
  $('#dli').innerHTML=r.map(x=>regHTML(x,true)).join('')+'<button class="b1" data-chd style="width:100%;margin-top:24px">Chiudi</button>';
  $('#dl').setAttribute('aria-label','Le regole dell’unità');
  if(!$('#dl').open)$('#dl').showModal();
  $('#dl').scrollTop=0;
}
/* ---------- contenuti extra (a tutto schermo, come le tappe) ---------- */
function htmlExtra(){
  const n=S.extra;
  if(n==='dizionario'){
    return `<p class="intro">Le parole del corso, con romanizzazione (Revised Romanization), traduzione ed esempio. Cerca in coreano, in lettere latine o in italiano.</p><form class="filtri" id="f-diz" data-memoria="no" role="search"><label for="q-diz" class="salta">Cerca una parola</label><input id="q-diz" type="search" placeholder="예: 학생, hanguk, grazie…" autocomplete="off" spellcheck="false"><label for="lv-diz" class="salta">Livello</label><select id="lv-diz"><option value="">Tutti i livelli</option><option value="Hangul">Hangul</option><option value="A1">A1</option><option value="A2">A2</option><option value="B1">B1</option><option value="B2">B2</option><option value="C1">C1</option></select></form><p class="conta" id="conta-diz" role="status"></p><ul class="voci" id="ris-diz"></ul><p class="nota-pronta">Il dizionario raccoglie il lessico del corso (unità e alfabeto). Non è un dizionario completo della lingua coreana.</p>`;
  }
  if(n==='esami'){
    const E=window.ESAME||{intro:'',topik:[],esempiIntro:'',esempi:[]},c=CORSO();
    return `<p class="intro">${esc(E.intro)}</p><section class="blocco"><h2>Il TOPIK in breve</h2>${(E.topik||[]).map(b=>`<div class="scheda-c" style="margin-top:12px"><h2>${esc(b.titolo)}</h2>${b.righe.map(r=>`<p><b>${esc(r[0])}:</b> ${esc(r[1])}</p>`).join('')}</div>`).join('')}<div class="avviso-box"><b>Da sapere</b>Il corso non è affiliato al TOPIK e non rilascia certificati. Date, quote e iscrizioni cambiano da paese a paese: controlla il sito ufficiale <a href="https://www.topik.go.kr/" rel="noopener">topik.go.kr</a>.</div></section><section class="blocco"><h2>Le prove di livello del corso</h2><p class="intro">Ogni prova pesca fino a 10 esercizi dalle unità pronte del livello. È superata con almeno il 70% di risposte giuste. I risultati si salvano sul dispositivo.</p><div class="esami-grilla">${c.livelli.map(l=>{const es=P.esami[l.id],pr=l.unita.length;return `<div class="esame-c"><h3>Prova di livello ${esc(l.id)}</h3><p>${esc(l.titolo)} · ${pr} ${pr===1?'unità pronta':'unità pronte'}</p>${es?`<span class="esito-es">Ultimo esito: ${es.punti}/${es.tot}</span>`:''}<button type="button" class="b2" data-esame="${esc(l.id)}">Inizia la prova di livello</button></div>`}).join('')}</div></section><section class="blocco"><h2>Esempi di prove TOPIK</h2><p class="intro">${esc(E.esempiIntro)}</p><div class="sbo"><button type="button" class="b1" data-topik>Fai gli esempi TOPIK</button></div></section>`;
  }
  if(n==='letture'){
    const L=window.LETTURE||{intro:'',testi:[]};
    return `<p class="intro">${esc(L.intro)}</p>`+L.testi.map(t=>{
      let pk=0;const fatta=!!P.sez['lettura:'+t.id];
      return `<article class="scheda-c" id="${esc(t.id)}"><p class="occhiello">${esc(t.autoreIt)} · ${esc(t.anno)}</p><h2><span lang="ko" class="ko-t">${esc(t.titolo)}</span><span>${esc(t.titoloIt)}</span></h2><p class="it">${esc(t.autore)}, <i>${esc(t.titolo)}</i> (${esc(t.anno)})</p><div class="poesia" id="poesia-${esc(t.id)}">${t.strofe.map(s=>'<div class="strofa">'+s.ko.map(riga=>`<p class="verso" lang="ko" data-ko="${esc(riga)}"${clipAttr('poesia-'+t.id+'-'+(pk++))}>${esc(riga)}</p>`).join('')+'</div>').join('')}</div><div class="strumenti-voce"><button type="button" class="parla" data-sequenza="#poesia-${esc(t.id)} .verso" data-eti="Ascolta la poesia" aria-pressed="false">${ic('audio')}<span>Ascolta la poesia</span></button></div><h3 style="font-size:18px;margin-top:18px">Traduzione italiana</h3>${t.strofe.map(s=>'<div class="versi-it">'+s.it.map(r=>`<p class="verso-it">${esc(r)}</p>`).join('')+'</div>').join('')}${t.note&&t.note.length?`<h3 style="font-size:18px;margin-top:18px">Note linguistiche e culturali</h3><ul class="note-l">${t.note.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${t.parole&&t.parole.length?`<h3 style="font-size:18px;margin-top:18px">Parole chiave</h3><div class="parole-c">${t.parole.map(w=>`<span class="parola-c"><span lang="ko">${esc(w.ko)}</span><span class="rom">${esc(w.rom)}</span> · ${esc(w.it)}</span>`).join('')}</div>`:''}<p class="licenza"><b>Fonte e licenza.</b> ${t.licenza}</p><div class="sbo"><button type="button" class="b2" data-segna="lettura:${esc(t.id)}" aria-pressed="${fatta?'true':'false'}">${fatta?ic('ok')+'Testo letto':'Segna come letto'}</button></div></article>`;
    }).join('');
  }
  if(n==='cultura'){
    const C=window.CULTURA||{intro:'',schede:[]};
    return `<p class="intro">${esc(C.intro)}</p>`+C.schede.map(s=>`<article class="scheda-c"><p class="occhiello">${esc(s.occhiello)}</p><h2><span>${esc(s.titolo)}</span>${s.ko?`<span lang="ko" class="ko-t">${esc(s.ko)}</span>`:''}</h2>${s.paragrafi.map(p=>`<p>${p}</p>`).join('')}${s.parole&&s.parole.length?`<div class="parole-c">${s.parole.map(w=>`<span class="parola-c"><span lang="ko">${esc(w.ko)}</span><span class="rom">${esc(w.rom)}</span> ${esc(w.it)}${parlaBtn(w.ko)}</span>`).join('')}</div>`:''}</article>`).join('');
  }
  return '';
}
function collegaExtra(){
  if(!S||S.extra!=='dizionario')return;
  const q=$('#q-diz'),lv=$('#lv-diz');if(!q||!lv)return;
  const Mem=window.Memoria;q.value=Mem?(Mem.leggi('diz-q')||''):'';lv.value=Mem?(Mem.leggi('diz-lv')||''):'';
  if(!window.DIZIONARIO){$('#conta-diz').textContent='';$('#ris-diz').innerHTML='<li class="voce"><p class="it">Carico il dizionario…</p></li>';return}
  dizFiltra();
}
function dizFiltra(){
  const q=$('#q-diz'),lv=$('#lv-diz'),D=window.DIZIONARIO||[],Mem=window.Memoria;if(!q||!lv)return;
  const testo=q.value.trim().toLowerCase(),livello=lv.value;
  if(Mem){Mem.ricorda('diz-q',q.value);Mem.ricorda('diz-lv',livello)}
  const res=D.filter(v=>{if(livello&&v.liv!==livello)return false;if(!testo)return true;return (v.ko+' '+v.rom+' '+v.it).toLowerCase().indexOf(testo)!==-1});
  $('#conta-diz').textContent=res.length===0?'Nessuna parola trovata.':res.length+(res.length===1?' parola trovata':' parole trovate');
  $('#ris-diz').innerHTML=res.slice(0,200).map(v=>`<li class="voce"><div class="v-ko"><span class="ko" lang="ko">${esc(v.ko)}</span>${romHTML(v.rom)}${parlaBtn(v.ko)}<span class="etichetta">${esc(v.liv)}</span></div><p class="v-it">${esc(v.it)}</p>${v.exKo?`<div class="v-ex"><span class="ko" lang="ko">${esc(v.exKo)}</span><p class="it">${esc(v.exIt||'')}</p></div>`:''}</li>`).join('')+(res.length>200?'<li class="voce"><p class="it">Mostro le prime 200 parole: scrivi qualcosa per restringere la ricerca.</p></li>':'');
}
let ferma=0;
async function scaricaTutto(btn){
  const msg=t=>{const o=$('#offm');if(o)o.textContent=t},bt=t=>{const o=$('#offb');if(o)o.textContent=t};
  if(!ferma){ferma=1;return}
  if(!('caches' in window)){msg('Questo browser non permette di salvare i file per l’uso senza connessione.');return}
  ferma=0;bt('Ferma');
  const L=[...(window.VOCE||[]).map(clipURL),...tuttiIds().map(id=>'unita/'+id+'.js?v='+VER),'dati/hangul.js?v='+VER,'dati/cultura.js?v='+VER,'dati/letture.js?v='+VER,'dati/esame.js?v='+VER,'dati/dizionario.js?v='+VER];
  let f=0,e=0;
  try{
    const c=await caches.open('asva-core-offline');
    for(const u of L){
      if(ferma)break;
      try{if(!await c.match(u)){const r=await fetch(u);if(!r.ok)throw 0;await c.put(u,r)}}catch(_){e++}
      f++;msg(Math.round(f/L.length*100)+'%');
    }
  }catch(_){e++}
  const fin=f>=L.length;
  msg(e?'Qualche file non è arrivato: controlla la connessione e riprova.':fin?'Fatto: adesso il corso funziona anche senza connessione.':'Scaricamento fermato: riprendi quando vuoi.');
  bt(fin&&!e?'Scaricato':'Riprendi');ferma=1;
}
/* ---------- il viaggio: unità, tappe, sentiero ---------- */
const X=[0,46,62,34,-14,-54,-60,-22,30,52,14],XX=i=>X[i]??Math.round(58*Math.sin(i*.8));
const finita=i=>!!P.cartoline[tuttiIds()[i]];
function sezSub(u,k){
  if(!u)return '';
  if(k==='lez')return u.lezione.sottotitolo||'Ascolta e leggi';
  if(k==='gram')return u.grammatica.length===1?u.grammatica[0].titolo:'Regole ed esempi';
  if(k==='voc')return u.vocabolario.length+' parole';
  if(k==='lett')return u.lettura.titolo;
  if(k==='scritta')return 'Scrivi in coreano';
  if(k==='esercizi')return u.esercizi.length+' esercizi';
  if(k==='prova'){const p=P.prove[u.id];return p?'Esito '+p.punti+'/'+p.tot:'Domande in ordine nuovo'}
  return '';
}
function TV(i){
  const ids=tuttiIds(),id=ids[i],u=window.UNITA&&UNITA[id],l=luogoDi(id)||{},L=[];
  if(i===0)((window.HANGUL&&window.HANGUL.lezioni)||[]).forEach(h=>{
    const ok=!!(P.sez['hangul:'+h.id+':testo']&&P.sez['hangul:'+h.id+':esercizi']);
    L.push({k:'h:'+h.id,t:h.titolo,g:'bocca',sub:'Alfabeto Hangul · '+(h.breve||''),ok});
  });
  SEZIONI.forEach(s=>L.push({k:s[0],t:s[1],g:s[2],sub:sezSub(u,s[0]),ok:!!P.sez[id+':'+s[0]]}));
  L.push({k:'',t:'Cartolina',g:finita(i)?'cart':'chiuso',sub:l.it||'',ok:finita(i),cart:i});
  return L;
}
const pross=()=>TV(P.v).find(t=>!t.ok&&t.cart==null);
function cta(t){
  const id=tuttiIds()[P.v],u=window.UNITA&&UNITA[id];
  if((t.k==='esercizi'||t.k==='prova')&&u&&u.esercizi.some((_,j)=>P.es[id+':e'+j]!==undefined))return 'Riprendi';
  return 'Comincia';
}
function via(){
  const l=TV(P.v),n=l.findIndex(t=>!t.ok);
  return `<div class="via" id="via"><svg aria-hidden="true"><path id="v0"/><path id="v1"/><path id="v3"/></svg>`+
    l.map((t,i)=>`<div class="nd ${t.cart!=null?'ca':''} ${t.ok?'ok':i===n?'ora':''} ${XX(i)>0?'sx':'dx'}" style="--x:${XX(i)}px;--r:${(i>>1)+1};--c:${(i>>1)%2?2-i%2:1+i%2}">`+
      `<button ${t.cart!=null?`data-nota="${t.cart}"`:`data-s="${t.k}"`} aria-label="${esc(t.t)}: ${esc(t.sub)}${t.ok?', completata':''}">${ic(t.ok&&t.cart==null?'ok':t.g)}</button>`+
      `<div class="et" aria-hidden="true"><b>${esc(t.t)}</b><span>${esc(t.sub)}</span></div></div>`).join('')+
    `<span id="seg" aria-hidden="true">${n>=0?minji():''}</span></div>`;
}
function dopoRiva(){
  const ids=tuttiIds(),v=P.v,idn=ids[v+1],f=finita(v);
  if(!idn)return `<div id="acqua"></div><div id="terra"><p class="t">${esc((luogoDi(ids[v])||{}).it||'')}</p><h2>La strada finisce qui</h2><p>${ids.length} luoghi, da Seul fino a qui. Dalla mappa torni dove vuoi.</p></div>`;
  const l=luogoDi(idn)||{},m=CORSO().unita[idn]||{};
  return `<div id="acqua"></div><div id="terra"><button id="pros" data-oltre aria-label="Unità ${v+2}, ${esc(m.titolo||'')}, sulla mappa">${v+2}</button><p class="t">Prossima fermata, ${esc(l.it||'')}</p><h2>${esc(m.titolo||idn)}</h2><p>${esc(m.sottotitolo||'')}</p><button class="${f?'b1':'b2'}" data-passa style="width:100%;margin-top:20px">Passa alla prossima</button></div>`;
}
const vai=()=>{const p=pross();return `<div class="giu">${p?`<button class="b1" data-s="${p.k}" data-cta>${cta(p)}: ${esc(p.t)}</button>`:P.v<tuttiIds().length-1?'<button class="b1" data-passa>Passa alla prossima</button>':''}</div>`};
const logo='<span class="mk"><i>a</i>sva<i>k</i>orean.</span>';
const PAL={A1:['#dcebf5','#cfe2ef','#bcd6e8','#a8c8de','#95b9d2'],A2:['#ddf0ea','#c8e6dc','#b0d8cb','#98c8b8','#82b8a6'],B1:['#fdf0d8','#f7e3bd','#eed3a0','#e2c184','#d4b06d'],B2:['#e7e0f5','#d9cff0','#c9bce6','#b8a8db','#a691cf'],C1:['#fae5e3','#f3d2cf','#e9bfbb','#dfaba6','#d3948e']};
const mixHex=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
let oss=null,unitaVista='';
function finale(){
  const g=$('.giu');if(oss){oss.disconnect();oss=null}
  const a=$('#acqua');if(!g||!a||!('IntersectionObserver' in window))return;
  oss=new IntersectionObserver(([v])=>g.classList.toggle('via1',v.isIntersecting),{rootMargin:'0px 0px -150px'});
  oss.observe(a);
}
function dipingi(){
  const p=$('#pae');
  if(p){
    const r=p.getBoundingClientRect(),W=Math.round(r.width),H=Math.round(r.height);
    if(W>0&&H>0){
      p.setAttribute('viewBox',`0 0 ${W} ${H}`);
      const ul=$$('#via .nd button').at(-1),t=$('#terra'),fine=$('#fine');
      if(ul&&t&&fine&&window.DISEGNI){
        const b=ul.getBoundingClientRect(),ti=t.getBoundingClientRect(),fe=fine.getBoundingClientRect();
        const l=luogoDi(tuttiIds()[P.v])||{cielo:'giorno',scena:'citta'};
        p.innerHTML=DISEGNI.sfondo(l,W,H,{yb:Math.round(fe.top-r.top),yt:Math.round(ti.top-r.top)-16,px:Math.round(b.left+b.width/2-r.left),occ:$$('#via .nd button,#via .et').map(n=>{const q=n.getBoundingClientRect();return [q.left-r.left-4,q.top-r.top-4,q.right-r.left+4,q.bottom-r.top+4]})},scuro());
      }
    }
  }
  const f=$('#sf');
  if(f&&window.DISEGNI){
    const W=Math.max(320,innerWidth),lv=(livelloDi(tuttiIds()[P.v])||{id:'A1'}).id,pal=PAL[lv]||PAL.A1;
    f.setAttribute('viewBox',`0 0 ${W} 190`);
    f.innerHTML=DISEGNI.colline(W,190,scuro()?pal.map(c=>mixHex(c,'#0f1b28',.6)):pal);
  }
}
function filo(app){
  const v=$('#via');if(!v)return;
  const o=v.getBoundingClientRect(),p=$$('#via .nd button').map(b=>{const r=b.getBoundingClientRect();return [r.left+r.width/2-o.left,r.top+r.height/2-o.top]});
  if(!p.length)return;
  const d=l=>l.map(([a,b],i)=>{if(!i)return `M${a} ${b}`;const [c,e]=l[i-1];return Math.abs(b-e)<20?`L${a} ${b}`:`C${c} ${(e+b)/2} ${a} ${(e+b)/2} ${a} ${b}`}).join('');
  const LL=TV(P.v),n=LL.findIndex(t=>!t.ok),f=n<0?LL.length:n+1,D=f>1?d(p.slice(0,f)):'',q1=$('#v1'),g=$('#seg');
  const u=p[p.length-1],y=($('#fine')?$('#fine').getBoundingClientRect().top-o.top-2:0);
  $('#v0').setAttribute('d',d(p)+`L${u[0]} ${y}`);
  q1.setAttribute('d',D);
  const uu=p[f-1];
  if(!uu||!g)return;
  const lato=n>=0&&XX(n)>0?1:-1,dx=innerWidth<900?lato*36:46,dy=-28,T=(a,b,r=0)=>`translate(${Math.round((a+dx)*10)/10}px,${Math.round((b+dy)*10)/10}px) rotate(${r}deg)`;
  g.style.transform=T(uu[0],uu[1]);
  if(app&&f>1&&!fermo()){
    const t=q1.getTotalLength();q1.setAttribute('d',d(p.slice(0,f-1)));const t0=f>2?q1.getTotalLength():0;q1.setAttribute('d',D);
    const op={duration:1000,delay:380,fill:'backwards',easing:'cubic-bezier(.45,0,.2,1)'};
    q1.animate([{strokeDasharray:t+' '+t,strokeDashoffset:t-t0},{strokeDasharray:t+' '+t,strokeDashoffset:0}],op);
    g.animate(Array.from({length:21},(_,i)=>{const w=q1.getPointAtLength(t0+(t-t0)*i/20);return {transform:T(w.x,w.y,Math.sin(i*1.57)*(i<20?7:0))}}),op);
    const nb=$('.nd.ora button');if(nb)nb.animate([{transform:'scale(.82)'},{transform:'scale(1.07)'},{transform:'none'}],{duration:480,delay:1180,fill:'backwards',easing:'ease-out'});
  }
}
function casa(k){
  const ids=tuttiIds(),v=Math.min(P.v,ids.length-1);P.v=v;
  const id=ids[v],u=(window.UNITA&&UNITA[id])||CORSO().unita[id]||{},l=luogoDi(id)||{},n=dovuti().length;
  unitaVista=(window.UNITA&&UNITA[id])?id:'';
  $('#casa').innerHTML=`<div class="fio f-riva"><svg id="pae" aria-hidden="true"></svg><div class="tra"><div class="in1"><div class="barra">${logo}<button class="tondo" data-guida aria-label="Guida e impostazioni">${ic('ruota')}</button><button data-mappa>${ic('mappa')}<span>Mappa</span></button></div><div class="te"><p>Unità ${v+1} di ${ids.length}, ${esc(l.it||'')}</p><h1>${esc(u.titolo||id)}</h1><p><span lang="ko">${esc(u.titoloKo||'')}</span>${u.rom?' · '+esc(u.rom):''}</p></div>${n?`<button class="ripa" data-s="RIP">${ic('giro')}Ripasso di oggi: ${n===1?'un esercizio':n+' esercizi'}</button>`:''}${via()}</div>${vai()}</div><section id="fine" aria-label="Dopo questa unità">${dopoRiva()}<p id="av" class="p t" role="status" style="text-align:center;min-height:24px;margin:12px 20px 0"></p></section></div>`;
  document.title=(u.titolo||'Coreano')+' · asvakorean.';
  dipingi();filo(!!k);finale();
  if(!unitaVista)caricaUnita(id).then(u2=>{if(u2&&!S&&$('#ov').hidden&&!M.ape&&P.v===v&&unitaVista!==id)casa()}).catch(()=>{});
}
/* ---------- cartolina ---------- */
function nota(i,fine){
  const ids=tuttiIds(),id=ids[i];if(!id)return;
  const l=luogoDi(id),u=CORSO().unita[id]||{},g=P.cartoline[id];
  if(!l||!g)return;
  const dl=$('#cd'),qui=fine||(i===P.v&&finita(i));
  $('#cdi').innerHTML=`<article class="nota ${fine?'nuova':''}"><div class="fot">${DISEGNI.paesaggio(l)}${DISEGNI.timbro(l,i+1)}</div><p class="t">Unità ${i+1}, ${esc(l.it)}</p><h2 tabindex="-1">Cartolina da ${esc(l.it)}</h2><p class="tx">${esc(l.testo||'')}</p><p class="par"><b lang="ko">${esc(l.ko||'')}</b><span>${esc(u.titolo||'')}</span></p><p class="fo">Raccolta il ${dataBreve(g)}.</p><div class="sbo">${qui&&i<ids.length-1?`<button class="b2" data-chc>Resta qui</button><button class="b1" data-passa>Passa alla prossima</button>`:`<button class="b2" data-nota="${i-1}" ${i<=0?'disabled':''} aria-label="Cartolina precedente">${ic('ind')}</button><button class="b1" data-chc>Chiudi</button><button class="b2" data-nota="${i+1}" ${i>=ids.length-1||!P.cartoline[ids[i+1]]?'disabled':''} aria-label="Cartolina successiva">${ic('av')}</button>`}</div></article>`;
  if(!dl.open)dl.showModal();
  dl.scrollTop=0;
  const h=$('#cdi h2');if(h)h.focus({preventScroll:true});
}
/* si può passare anche prima di aver finito, ma l’app lo dice */
function passa(si){
  const ids=tuttiIds(),v=P.v;if(v>=ids.length-1)return;
  const m=TV(v).filter(t=>!t.ok&&t.cart==null).length;
  if(m&&!si){
    const l=luogoDi(ids[v])||{};
    $('#dli').innerHTML=`<h2 tabindex="-1" style="font-size:24px;margin-bottom:8px">${m===1?'Ti manca una tappa':`Ti mancano ${m} tappe`}</h2><p>La prossima unità si appoggia a questa. Puoi andare avanti lo stesso e tornare quando vuoi, ma la cartolina da ${esc(l.it||'')} la ricevi solo alla fine.</p><div class="sbo"><button class="b2" data-passa2>Passa lo stesso</button><button class="b1" data-chd>Resto qui</button></div>`;
    $('#dl').setAttribute('aria-label','Passare alla prossima unità');
    if(!$('#dl').open)$('#dl').showModal();
    $('#dl').scrollTop=0;
    return;
  }
  if($('#cd').open)$('#cd').close();if($('#dl').open)$('#dl').close();
  P.v=Math.min(ids.length-1,v+1);salvaPSubito();scrollTo(0,0);casa();
}
/* ---------- mappa del viaggio: la Corea del Sud, un luogo per unità ---------- */
function tess2(i){
  const ids=tuttiIds(),id=ids[i],l=luogoDi(id)||{it:''};
  if(finita(i))return `<button class="mcar" data-nota="${i}"><span class="mi">${DISEGNI.paesaggio(l)}</span><span><small>Cartolina</small>${esc(l.it||'')}</span>${ic('av')}</button>`;
  return `<p class="mcar ch0"><span class="mi">${ic('chiuso')}</span><span><small>Cartolina</small>Arriva a fine unità</span></p>`;
}
let esciDopo=null;
const esciE=fn=>{esciDopo=fn;history.back()};
const M=(()=>{
  let ape=0,da=null,costruito=0,W=0,H=0,k0=1,cam={x:420,y:580,k:1},drag=null,sel={t:'u',i:0,tappe:0};
  const LIV=[[0,4],[4,8],[8,12],[12,15],[15,18]];
  const el=()=>$('#mp'),ids=()=>tuttiIds(),luogo=i=>luogoDi(ids()[i])||{x:210,y:290,it:''};
  const prossDi=i=>TV(i).find(t=>!t.ok&&t.cart==null);
  function misura(){W=innerWidth;H=innerHeight;k0=Math.min(W/840,H/1160)*.92}
  function applica(){const m=$('#mappa-mondo');m.style.setProperty('--k',cam.k);m.style.transform=`translate(${Math.round((420-cam.x)*cam.k)}px,${Math.round((580-cam.y)*cam.k)}px) scale(${cam.k})`}
  function lim(){cam.k=Math.min(k0*4,Math.max(k0*.8,cam.k));cam.x=Math.min(840,Math.max(0,cam.x));cam.y=Math.min(1160,Math.max(0,cam.y))}
  function costruisci(){if(costruito)return;costruito=1;$('#mappa-svg').outerHTML=DISEGNI.mappa().replace('<svg ','<svg id="mappa-svg" ')}
  function aggiorna(){
    const L=ids();
    $('#mappa-via').setAttribute('d','M'+L.slice(0,Math.min(P.v+1,L.length)).map((id,j)=>{const l=luogoDi(id)||{x:210,y:290};return (j?'L':'')+l.x+' '+l.y}).join(' '));
    $('#mpt').innerHTML=L.map((id,i)=>{
      const l=luogoDi(id)||{x:210,y:290},m=CORSO().unita[id]||{};
      const cls=[finita(i)?'ok':'',i===P.v?'qui':'',sel.i===i?'sel':''].filter(Boolean).join(' ');
      return `<button type="button" data-mu="${i}" class="${cls}" style="left:${(l.x/420*100).toFixed(2)}%;top:${(l.y/580*100).toFixed(2)}%" aria-label="Unità ${i+1}, ${esc(l.it||id)}, ${esc(m.titolo||'')}${finita(i)?', cartolina raccolta':''}">${finita(i)?ic('ok'):i+1}</button>`;
    }).join('');
    $$('.mliv [data-ml]').forEach(b=>{const n=+b.dataset.ml,sv=sel.i>=LIV[n][0]&&sel.i<LIV[n][1];b.setAttribute('aria-pressed',sv?'true':'false')});
  }
  function scheda(){
    const L=ids(),i=sel.i,id=L[i],l=luogo(i),m=CORSO().unita[id]||{};let h='';
    if(sel.tappe){
      h=`<p class="t">Unità ${i+1}, ${esc(l.it)}</p><h2>${esc(m.titolo||id)}</h2><div class="sez" style="padding-top:4px">`+TV(i).map(t=>`<button class="al ${t.ok?'ok':''}" ${t.cart!=null?`data-nota="${i}"`:`data-mv="${esc(t.k)}" data-mvu="${i}"`}><span class="n">${ic(t.ok?'ok':t.g)}</span><span>${esc(t.t)}<small>${esc(t.sub)}${t.ok?', fatta':''}</small></span>${ic('av')}</button>`).join('')+`</div><div class="sbo"><button class="b2" data-mu="${i}">Torna all’unità</button></div>`;
    } else {
      const p=prossDi(i);
      h=`<p class="t">Unità ${i+1}, ${esc(l.it)}</p><h2>${esc(m.titolo||id)}</h2><p class="istr">${esc(m.sottotitolo||'')}</p>${tess2(i)}<div class="sbo"><button class="b2" data-ms>Tappe dell’unità</button>${i===P.v&&p?`<button class="b1" data-mv="${esc(p.k)}">${cta(p)}</button>`:`<button class="b1" data-apu="${i}">Vai all’unità</button>`}</div>`;
    }
    $('#sch').innerHTML=`<div class="cn">${h}</div>`;$('#sch').scrollTop=0;
  }
  function apri(o){
    if(ape)return;ape=1;da=document.activeElement;history.pushState({m:1},'');
    costruisci();
    const L=ids();sel={t:'u',i:Math.max(0,Math.min(L.length-1,o&&o.u!=null?o.u:P.v)),tappe:0};
    el().hidden=false;document.body.style.overflow='hidden';$('#casa').inert=true;
    misura();cam={x:420,y:580,k:k0};lim();applica();aggiorna();scheda();
    const c=$('#mchi');if(c)c.focus({preventScroll:true});
  }
  function chiudi(){
    if(!ape)return;ape=0;el().hidden=true;el().classList.remove('drag');document.body.style.overflow='';$('#casa').inert=false;
    if(da&&da.focus){try{da.focus({preventScroll:true})}catch(e){}}
  }
  function unita(i){
    const L=ids();i=Math.max(0,Math.min(L.length-1,i));sel={t:'u',i,tappe:0};aggiorna();scheda();
    const l=luogo(i);cam={x:l.x*2,y:l.y*2+(innerWidth<900?130:0),k:Math.max(k0*1.9,cam.k)};lim();applica();
  }
  function livello(n){
    const L=ids(),[a,b]=LIV[n],pt=L.slice(a,b).map((_,j)=>luogo(a+j)),xs=pt.map(q=>q.x*2),ys=pt.map(q=>q.y*2);
    const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
    const w=Math.max(80,Math.max(...xs)-Math.min(...xs))+160,h=Math.max(80,Math.max(...ys)-Math.min(...ys))+180+(innerWidth<900?200:0);
    cam={x:cx,y:cy+(innerWidth<900?80:0),k:Math.min(k0*4,Math.max(k0,Math.min(W/w,H/h)))};lim();applica();
    sel={t:'u',i:a,tappe:0};aggiorna();scheda();
  }
  function zoom(f,x,y){
    const wx=(x-W/2)/cam.k+cam.x,wy=(y-H/2)/cam.k+cam.y;
    cam.k*=f;lim();cam.x=wx-(x-W/2)/cam.k;cam.y=wy-(y-H/2)/cam.k;lim();applica();
  }
  function zoomBtn(z){if(z==='0'){unita(P.v);return}zoom(z==='+'?1.6:1/1.6,W/2,H/2)}
  function mv(u,k){esciE(()=>{if(u!==P.v){P.v=Math.max(0,Math.min(ids().length-1,u));salvaPSubito();casa();scrollTo(0,0)}apriSezione(k,$(`.nd [data-s="${k}"]`))})}
  function apu(i){esciE(()=>{if(i!==P.v){P.v=i;salvaPSubito();casa();scrollTo(0,0)}})}
  function lega(){
    const m=el();
    m.addEventListener('pointerdown',e=>{
      if(e.target.closest('#sch,.mtop,.mz'))return;
      if(e.pointerType==='mouse'&&e.button!==0)return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y,mos:0};delete m.dataset.mos;
    });
    m.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.mos=Math.max(drag.mos,Math.hypot(dx,dy));
      if(drag.mos>5){m.classList.add('drag');m.dataset.mos='1'}
      cam.x=drag.cx-dx/cam.k;cam.y=drag.cy-dy/cam.k;lim();applica();
    });
    const su=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;m.classList.remove('drag');setTimeout(()=>{delete m.dataset.mos},80)};
    m.addEventListener('pointerup',su);m.addEventListener('pointercancel',su);
    m.addEventListener('wheel',e=>{if(e.target.closest('#sch'))return;e.preventDefault();const f=Math.exp(-e.deltaY*(e.ctrlKey?.012:.0018));zoom(Math.min(2,Math.max(.5,f)),e.clientX,e.clientY)},{passive:false});
    m.addEventListener('keydown',e=>{
      const q={ArrowLeft:[-70,0],ArrowRight:[70,0],ArrowUp:[0,-70],ArrowDown:[0,70]}[e.key];
      if(q){e.preventDefault();cam.x+=q[0]/cam.k;cam.y+=q[1]/cam.k;lim();applica()}
      else if(e.key==='+'||e.key==='=')zoom(1.5,W/2,H/2);
      else if(e.key==='-')zoom(1/1.5,W/2,H/2);
    });
  }
  return {apri,chiudi,unita,livello,zoomBtn,mv,apu,lega,tappe:()=>{sel.tappe=1;scheda()},get ape(){return ape}};
})();
/* ---------- guida, impostazioni, elenco ---------- */
const scelta=(n,t,l)=>`<fieldset class="sce2"><legend>${t}</legend>${l.map(([v,e])=>`<button type="button" data-imp="${n}" data-v="${v}" aria-pressed="${String(IMP[n])===String(v)}">${e}</button>`).join('')}</fieldset>`;
const interr=(n,t,d)=>`<button type="button" class="int2" data-imp="${n}" role="switch" aria-checked="${!!IMP[n]}"><span><b>${t}</b><small>${d}</small></span><i aria-hidden="true"></i></button>`;
function guida(ap){
  const y=$('#dl').scrollTop,err=contaErrori();
  $('#dli').innerHTML=`<div class="gui"><h2 tabindex="-1">Come funziona</h2>
<p>Il corso è un viaggio in Corea del Sud. Ogni unità è un luogo, e ogni luogo ha sette tappe: lezione, regole, parole, lettura, scrittura, pratica e prova. All’inizio del viaggio ci sono anche le tre lezioni dell’alfabeto Hangul.</p>
<ul><li>Segui il sentiero: Minji ti aspetta sulla tappa giusta. Non devi fare tutto in una volta, si riprende da dove eri.</li><li>Nelle lezioni e nelle letture tocca una frase o una parola per ascoltarla o per sapere che cosa vuol dire.</li><li>Quello che sbagli torna alla fine della tappa, e poi nel ripasso.</li><li>Quello che impari torna nel ripasso dopo qualche giorno, poi dopo qualche settimana: così resta.</li><li>Dalla mappa vai dove vuoi. Finita un’unità, ricevi una cartolina da quel luogo.</li></ul>
<h3>Voce</h3>${scelta('velocita','Velocità',[['0.75','Lenta'],['0.9','Calma'],['1','Normale'],['1.15','Svelta']])}${interr('autoAudio','Ascolta la risposta dopo ogni esercizio','Minji legge la frase giusta appena rispondi.')}
<div class="off"><p><b>Senza connessione</b><br><span id="offm">Ogni unità aperta una volta resta sul dispositivo. Con «Scarica tutto» restano anche gli audio e i contenuti extra.</span></p><button class="b2" data-imp="scarica" id="offb">Scarica tutto</button></div>
<h3>Lettura</h3>${scelta('tema','Tema',[['auto','Come il sito'],['light','Chiaro'],['dark','Scuro']])}${scelta('testo','Testo nelle lezioni',[['90','Piccolo'],['100','Normale'],['115','Grande'],['130','Più grande']])}${scelta('romanizzazione','Romanizzazione',[['true','Mostra'],['false','Nascondi']])}${interr('leggibile','Carattere ad alta leggibilità','Lettere più distinte fra loro e più spazio fra le parole.')}${interr('interlinea','Righe più distanziate','Più aria nei testi lunghi.')}${interr('contrasto','Contrasto più alto','Testi secondari e bordi più scuri.')}${interr('traduzioni','Italiano subito visibile','Nelle lezioni e nelle letture la traduzione compare senza chiederla.')}
<h3>Movimento</h3>${scelta('movimento','Animazioni',[['true','Come il sistema'],['false','Ridotte']])}
<h3>Altri contenuti</h3><div class="sbo" style="flex-wrap:wrap"><button type="button" class="b2" data-extra="dizionario">${ic('diz')}Dizionario</button><button type="button" class="b2" data-extra="esami">${ic('esame')}Esami e TOPIK</button><button type="button" class="b2" data-extra="letture">${ic('libro')}Letture</button><button type="button" class="b2" data-extra="cultura">${ic('cultura')}Cultura</button>${err?`<button type="button" class="b2" data-extra="errori">${ic('ripasso')}Ripassa gli errori (${err})</button>`:''}</div>
<h3>I tuoi progressi</h3><p>Restano solo su questo dispositivo, nel browser: niente account, niente invii. Se cancelli i dati del browser o cambi dispositivo, si riparte da capo.</p>
<details><summary>Spostarli su un altro dispositivo</summary><p>Copia questo codice, incollalo nello stesso riquadro sull’altro dispositivo e premi Carica.</p><textarea id="codice" class="in" rows="3" aria-label="Codice dei progressi" spellcheck="false">${esc(JSON.stringify({asvakorean:1,...P}))}</textarea><div class="sbo"><button class="b2" data-imp="copia">Copia</button><button class="b2" data-imp="carica">Carica</button></div></details>
<button class="b2 peri" data-imp="azzera">Ricomincia il corso da capo</button><p class="p" id="impm" role="status"></p>
<h3>Crediti</h3><p class="p">© 2026 <a href="/">Aldo Dadone</a>. Testi, esercizi, illustrazioni e audio hanno licenza <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it">Creative Commons BY-NC-SA 4.0</a>: puoi usarli e adattarli per studiare e insegnare citando l’autore, senza scopo commerciale e con la stessa licenza. Il codice non ha una licenza aperta.</p><p class="p">Voce sintetica generata con Piper (voce ko_KR-kss-medium). Coreano standard di Seoul, romanizzazione secondo la Revised Romanization. Caratteri Nunito e Atkinson Hyperlegible, SIL Open Font License; per il coreano si usano i caratteri di sistema.</p>
<button class="b1" data-chd style="width:100%;margin-top:22px">Fatto</button></div>`;
  $('#dl').setAttribute('aria-label','Guida e impostazioni');
  if(!$('#dl').open)$('#dl').showModal();
  $('#dl').scrollTop=ap?y:0;
}
async function impClic(b){
  const n=b.dataset.imp,msg=t=>{const o=$('#impm');if(o)o.textContent=t};
  if('v' in b.dataset){const v=b.dataset.v;IMP[n]=isNaN(+v)?v:+v;if(typeof IMP0[n]==='boolean')IMP[n]=(v==='true');salvaIMP();applica();return}
  if(typeof IMP0[n]==='boolean'){IMP[n]=!IMP[n];salvaIMP();applica();return}
  if(n==='copia'){const t=$('#codice');try{await navigator.clipboard.writeText(t.value);msg('Codice copiato.')}catch(e){t.select();msg('Seleziona il testo e copialo a mano.')}return}
  if(n==='carica'){
    try{
      const o=JSON.parse($('#codice').value);
      if(!o||typeof o!=='object'||!o.sez||typeof o.sez!=='object'||!o.es||typeof o.es!=='object')throw 0;
      P=normalizzaP(o);salvaPSubito();try{sessionStorage.removeItem(CHIAVE_QUI)}catch(e){}
      casa();msg('Progressi caricati.');
    }catch(e){msg('Questo codice non sembra valido.')}
    return;
  }
  if(n==='azzera'){
    if(!b.dataset.si){b.dataset.si='1';b.textContent='Sicuro? Tocca ancora per cancellare tutto';return}
    P=normalizzaP({});salvaPSubito();try{sessionStorage.removeItem(CHIAVE_QUI)}catch(e){}
    if($('#cd').open)$('#cd').close();
    casa();scrollTo(0,0);b.textContent='Ricomincia il corso da capo';delete b.dataset.si;msg('Fatto: si riparte da Seul.');
    return;
  }
  if(n==='scarica'){scaricaTutto(b);return}
}
function unitaTutte(){
  const ids=tuttiIds(),c=CORSO();
  $('#dli').innerHTML=c.livelli.map(l=>`<h2 style="font-size:22px;margin:18px 0 4px">Livello ${esc(l.id)} · ${esc(l.titolo||'')}</h2>`+l.unita.map(id=>{const i=ids.indexOf(id),m=c.unita[id]||{};return `<button class="al ${finita(i)?'ok':i===P.v?'qui':''}" data-elu="${i}"><span class="n">${finita(i)?ic('ok'):i+1}</span><span>${esc(m.titolo||id)}<small>${esc((luogoDi(id)||{}).it||'')}${i===P.v?', sei qui':''}</small></span></button>`}).join('')).join('')+
    '<div class="sbo"><button type="button" class="b2" data-extra="dizionario">Dizionario</button><button type="button" class="b2" data-extra="esami">Esami</button></div><div class="sbo"><button type="button" class="b2" data-extra="letture">Letture</button><button type="button" class="b2" data-extra="cultura">Cultura</button></div>'+
    '<button class="b1" data-chd style="width:100%;margin-top:18px">Chiudi</button>';
  $('#dl').setAttribute('aria-label','Elenco delle unità');
  if(!$('#dl').open)$('#dl').showModal();
  $('#dl').scrollTop=0;
}
/* ---------- eventi ---------- */
M.lega();
$('#mchi').innerHTML=ic('x');$('#mqui').innerHTML=ic('qui');$('#esci').innerHTML=ic('x');$('#rego').innerHTML=ic('libro');

document.addEventListener('click',ev=>{
  if(ev.target===$('#dl')||ev.target===$('#cd')){ev.target.close();return}
  const a=ev.target.closest('a[href^="#/"]');
  if(a){ev.preventDefault();if(a.getAttribute('href')==='#/esame'){if($('#dl').open)$('#dl').close();apriExtra('esami',a)}return}
  const b=ev.target.closest('button,[role=button]');
  if(b&&!b.disabled&&'tutte' in b.dataset){unitaTutte();return}
  if(b&&!b.disabled&&M.ape&&!$('#dl').open&&$('#ov').hidden){
    const d=b.dataset;
    if(d.mu!=null){if($('#mp').dataset.mos)return;M.unita(+d.mu);return}
    if('ms' in d){M.tappe();return}
    if(d.ml!=null){M.livello(+d.ml);return}
    if(d.mz){M.zoomBtn(d.mz);return}
    if(d.mv){M.mv(d.mvu!=null?+d.mvu:P.v,d.mv);return}
    if(d.apu!=null){M.apu(+d.apu);return}
    if(b.id==='mchi'){history.back();return}
  }
  if(!b||b.disabled)return;
  const d=b.dataset;
  if(d.parla)return;
  if('guida' in d){if(b.tagName==='A')ev.preventDefault();guida();return}
  if('mappa' in d){if($('#dl').open)$('#dl').close();M.apri();return}
  if('chd' in d){if($('#dl').open)$('#dl').close();return}
  if(d.imp){impClic(b);return}
  if(d.elu!=null){if($('#dl').open)$('#dl').close();if(M.ape)M.unita(+d.elu);else M.apri({u:+d.elu});return}
  if(d.extra){
    const e=d.extra;if($('#dl').open)$('#dl').close();
    if(e==='errori')apriRipasso('errori',b);else apriExtra(e,b);
    return;
  }
  if(d.esame){apriEsame(d.esame,b);return}
  if('topik' in d){apriTopik(b);return}
  if(d.segna!=null){
    const k=d.segna;
    if(P.sez[k])delete P.sez[k];else P.sez[k]=true;
    salvaP();
    const f=!!P.sez[k];
    b.setAttribute('aria-pressed',f?'true':'false');
    b.innerHTML=f?ic('ok')+'Testo letto':'Segna come letto';
    return;
  }
  if(d.nota!=null){const i=+d.nota;if(finita(i))nota(i);else mostraAvviso('Arriva quando finisci tutte le tappe.');return}
  if('oltre' in d){M.apri({u:P.v+1});return}
  if('passa' in d){passa();return}
  if('passa2' in d){passa(1);return}
  if('chc' in d){if($('#cd').open)$('#cd').close();return}
  if('ripasso' in d){apriRipasso('oggi',b);return}
  if(d.s!=null&&$('#ov').hidden){apriSezione(d.s,b);return}
  if(b.id==='esci'||'fine' in d){history.back();return}
  if(b.id==='rego'){riapriRegole();return}
  if(!S||$('#ov').hidden)return;
  if('av' in d){if(S.mode==='leggi')fineContenuto();else avanti();return}
  if('ctr' in d){controlla();return}
  if('sen' in d){S.x.s=1;mostraPasso(false);const it=S.items[S.i],cl=clipDiChiave(it.chiave);parla(it.ex.frase,false,cl||null);const t=$('#st [data-det]');if(t)t.focus({preventScroll:true});return}
  if('det' in d){verifica({g:1,tit:'Fatto!'});return}
  if('rip' in d){avanti(1);return}
  if(d.o!=null&&!S.f){S.x.o=+d.o;mostraPasso(false);const t=$(`#st [data-o="${d.o}"]`);if(t)t.focus({preventScroll:true});return}
  if(d.c!=null&&!S.f){S.x.o=+d.c;mostraPasso(false);const t=$(`#st [data-c="${d.c}"]`);if(t)t.focus({preventScroll:true});return}
  if(d.t!=null&&!S.f){S.x.w=S.x.w||[];S.x.w.push(+d.t);mostraPasso(false);const t=$(`#st [data-f="t${d.t}"]`);if(t)t.focus({preventScroll:true});return}
  if(d.tg!=null&&!S.f){S.x.w.splice(+d.tg,1);mostraPasso(false);return}
  if(d.sx!=null&&!S.f){S.x.s=+d.sx;S.x.bad=null;mostraPasso(false);return}
  if(d.dx!=null&&!S.f){
    const j=+d.dx,it=S.items[S.i],cp=it.ex.coppie||[];
    if(S.x.s==null){mostraAvviso('Scegli prima una parola coreana, poi il suo significato.');return}
    if(j===S.x.s){
      if(!S.x.ok.includes(j))S.x.ok.push(j);
      S.x.s=null;S.x.bad=null;
      if(S.x.ok.length===cp.length){verifica({g:!(S.x.err>0),tit:S.x.err>0?'Fatto, con qualche errore di troppo':'Tutte abbinate'});return}
      mostraPasso(false);
    } else {
      S.x.err=(S.x.err||0)+1;S.x.bad=j;mostraPasso(false);
      const mio=S;setTimeout(()=>{if(S===mio&&S.x&&S.x.bad===j&&!S.f){S.x.bad=null;mostraPasso(false)}},520);
    }
    return;
  }
  if(d.w!=null&&!S.f&&S.items[S.i]&&S.items[S.i].ex){
    const tx=$('#tx');if(!tx)return;
    const ex=S.items[S.i].ex,txt=(ex.parole||[])[+d.w]||'';
    const cur=String(S.x.t||'').trim(),val=(ex.tipo==='trasforma'&&cur)?cur+' '+txt:txt;
    S.x.t=val;tx.value=val;piede();tx.focus({preventScroll:true});
    return;
  }
  if(d.parolaKo!=null){
    const tok=d.parolaKo,esito=$('#glossa-esito');
    $$('#st .par.attiva').forEach(x=>x.classList.remove('attiva'));
    b.classList.add('attiva');
    if(!esito)return;
    const g=cercaGlossa(tok),w=pulisciParola(tok);
    if(g){const v=g.voce;esito.innerHTML=`<span class="ko" lang="ko">${esc(v.ko||w)}</span>${v.rom?` <span class="rom inl">${esc(v.rom)}</span>`:''} · ${esc(v.it||'')}${g.forma?`<span class="nota-glossa">Nel testo: ${esc(tok)}, forma di ${esc(g.forma)}</span>`:''}`}
    else esito.innerHTML=`<span class="ko" lang="ko">${esc(tok)}</span>: parola non nel glossario di questa unità. Tocca l’audio della frase oppure apri il Dizionario dalla Guida.`;
    return;
  }
});
document.addEventListener('input',ev=>{
  const t=ev.target;
  if(t.id==='tx'){if(S&&!S.f){S.x.t=t.value;piede()}return}
  if(t.id==='testo'){if(S&&S.u){S.x.t=t.value;P.scritti[S.u.id]=t.value;salvaP();const st=$('#salvato-stato');if(st)st.textContent='Testo salvato su questo dispositivo.';piede()}return}
  if(t.id==='q-diz'){dizFiltra()}
});
document.addEventListener('change',ev=>{if(ev.target.id==='lv-diz')dizFiltra()});
document.addEventListener('submit',ev=>{if(ev.target.id==='f-diz')ev.preventDefault()});
document.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'){
    if($('#cd').open||$('#dl').open)return;
    if(!$('#ov').hidden||M.ape){history.back();return}
    fermaSeq();return;
  }
  if(ev.key==='Enter'&&ev.target&&ev.target.id==='tx'&&S&&!S.f){ev.preventDefault();const it=S.items[S.i];if(it&&it.ex&&pronto(it.ex))controlla();return}
  if(ev.key==='Tab'&&M.ape&&!$('#dl').open&&$('#ov').hidden){
    const f=$$('#mp button').filter(n=>n.offsetParent);if(!f.length)return;
    if(ev.shiftKey&&document.activeElement===f[0]){ev.preventDefault();f[f.length-1].focus()}
    else if(!ev.shiftKey&&document.activeElement===f[f.length-1]){ev.preventDefault();f[0].focus()}
  }
});
addEventListener('popstate',()=>{
  if($('#cd').open)$('#cd').close();
  if($('#dl').open)$('#dl').close();
  if(!$('#ov').hidden)chiudiOv();
  else if(M.ape){const k=esciDopo;esciDopo=null;M.chiudi();if(k)k()}
});
let tR=0;
addEventListener('resize',()=>{clearTimeout(tR);tR=setTimeout(()=>{if(!S){dipingi();filo(false);finale()}else dipingi()},120)});
new MutationObserver(dipingi).observe(document.documentElement,{attributeFilter:['data-theme']});
addEventListener('pageshow',ev=>{if(ev.persisted){applica();if(!S&&!M.ape)casa()}});

/* ---------- avvio ---------- */
applica();
caricaVoci();
casa();
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
