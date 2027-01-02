/* asvakorean., il corso di coreano. © 2026 Aldo Dadone, contenuti CC BY-NC-SA 4.0 */
{
const VER='202701022300',VOCEV='2',LG=window.LINGUA,ES=window.ESERCIZI;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KO_RE=/[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/,HANGUL=KO_RE;
const CHIAVE_PROG='asvakorean-progresso',CHIAVE_IMP='asvakorean-impostazioni',CHIAVE_QUI='asvakorean-tappe';
const fermo=()=>IMP.movimento===false||matchMedia('(prefers-reduced-motion:reduce)').matches;
const inerte=v=>{$('#casa').inert=!!v;const r=$('#rip');if(r)r.inert=!!v};
const IC={
 libretto:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><circle cx="12" cy="10" r="3.3"/><path d="M9 17h6"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',ga:'<path d="M4 5.500h8c0 6-2.500 9.500-8 12.500M17 3.500v17M17 11.500h4"/>',tasti:'<rect x="2.500" y="6" width="19" height="12" rx="2.500"/><path d="M6.500 10h.01M10 10h.01M13.500 10h.01M17 10h.01M8 14h8"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',av:'<path d="M9.5 6l6 6-6 6"/>',ind:'<path d="M14.5 6l-6 6 6 6"/>',
 ruota:'<path d="M5 7h9M18 7h1M5 17h1M10 17h9"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
 libro:'<path d="M12 7c-2-1.6-5-2-8-1.5v12c3-.5 6-.1 8 1.5 2-1.6 5-2 8-1.5v-12c-3-.5-6-.1-8 1.5zM12 7v12"/>',
 mappa:'<path d="M3.5 6.5L9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5L3.5 20zM9 4v13.5M15 6.5V20"/>',
 qui:'<circle cx="12" cy="12" r="6"/><path d="M12 2.5V6M12 18v3.5M2.5 12H6M18 12h3.5"/>',
 audio:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',play:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
 ripasso:'<path d="M4 11.5a8 8 0 0 1 14-4.8L20 9M20 4.2V9h-4.8M20 12.5a8 8 0 0 1-14 4.8L4 15M4 19.8V15h4.8"/>',
 stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="2"/>',giro:'<path d="M4 9h12a4 4 0 0 1 0 8H9M7 5.5L3.5 9 7 12.5"/>',
 bocca:'<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',
 blocchi:'<rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/><rect x="8.5" y="4" width="7" height="7" rx="2"/>',
 parole:'<path d="M4 18L8.5 6 13 18M5.5 14h6"/><circle cx="17.5" cy="15" r="3"/><path d="M20.5 11.5V18"/>',
 occhio:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
 penna:'<path d="M5 19l1-4L16.5 4.5l3 3L9 18z"/><path d="M14.5 6.5l3 3"/>',
 barca:'<path d="M3.5 16.5h17c-1 2.8-3 4-5.5 4H9c-2.5 0-4.5-1.2-5.5-4zM11.3 13.5v-10c-3.2 2.5-5.5 6-6.3 10zM14.3 13.5V7c2.2 1.5 3.8 3.7 4.7 6.5z"/>',
 stella:'<path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 17.1 6.7 20l1.1-6L3.4 9.8l6-.8z"/>',
 cart:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 15l5-5 4.5 4.5L15 12l6 5"/><circle cx="15.5" cy="9" r="1.2"/>',chiuso:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 diz:'<path d="M5 4.5h10a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10M9 8.5h5M9 12h3"/>',
 cultura:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',
 esame:'<path d="M7 4h10a2 2 0 0 1 2 2v14l-7-3.5L5 20V6a2 2 0 0 1 2-2z"/><path d="M9 9h6M9 12.5h4"/>',
 griglia:'<rect x="4" y="4" width="6.500" height="6.500" rx="2.300"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="2.300"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="2.300"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="2.300"/>',cerca:'<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5"/>',regole:'<path d="M10 6h10M10 12h10M10 18h6"/><path d="M4.500 6h.01M4.500 12h.01M4.500 18h.01" stroke-width="3"/>',suoni:'<path d="M4 10.500v3M8 7.500v9M12 4v16M16 7.500v9M20 10.500v3"/>',ricalca:'<path d="M4.500 5.500h9"/><path d="M17 5.500h1.500c0 6-2.200 10-6.500 13.500" stroke-dasharray="2.600 3.600"/><circle cx="13.500" cy="5.500" r="2.600" fill="currentColor"/>',
 offline:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>'
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const langAttr=s=>KO_RE.test(String(s))?' lang="ko"':'';
const romHTML=ko=>KO_RE.test(ko||'')?`<span class="rom" lang="ko-Latn">${esc(LG.rom(ko))}</span>`:'';
/* come si legge, quando è diverso da come si scrive */
const prnHTML=ko=>{const k=String(ko||'').replace(/[?.!]/g,''),p=LG.pronuncia(k);return p!==k?`<span class="prn" lang="ko" title="Si legge così">[${esc(p)}]</span>`:''};
const clipAttr=()=>'';
const parlaBtn=(t,eti,clip)=>`<button type="button" class="parla" data-parla="${esc(t)}"${clipAttr(clip)} aria-label="Ascolta: ${eti&&eti!=='Ascolta'&&!t.includes(eti)?esc(eti)+', ':''}${esc(t)}">${ic('audio')}${eti?`<span>${esc(eti)}</span>`:''}</button>`;
const parlaLenta=(t,clip)=>`<button type="button" class="parla parla-lenta" data-parla="${esc(t)}"${clipAttr(clip)} data-lenta aria-label="Ascolta lentamente: ${esc(t)}">Lentamente</button>`;
const avvisoVoceHTML=()=>'<p class="avviso-voce" hidden></p>';

/* ---------- memoria ---------- */
function leggiJSON(chiave,base){try{const v=JSON.parse(localStorage.getItem(chiave)||'null');return (v&&typeof v==='object')?v:base}catch(e){return base}}
const CHIAVI_P=['sez','es','prove','esami','scritti','rip','err','cartoline','saltate','corso','sal','pas','fra'];
function normalizzaP(o){const q=(o&&typeof o==='object')?o:{},out={v:Math.max(0,parseInt(q.v,10)||0)};CHIAVI_P.forEach(k=>{out[k]=(q[k]&&typeof q[k]==='object')?q[k]:{}});out.da=(typeof q.da==='number'&&isFinite(q.da)&&q.da>=0)?Math.floor(q.da):null;out.ver=2;libretto_(q,out);return q.ver===2?out:migra(q,out)}
/* il libretto: la prova di livello migliore, da 85 in su, con il giorno; una frase per livello; il nome per l’attestato */
function libretto_(q,o){
  o.nome=typeof q.nome==='string'?q.nome.slice(0,60):'';
  for(const k in o.fra){const f=o.fra[k];if(!Array.isArray(f))delete o.fra[k];else o.fra[k]=[String(f[0]||''),String(f[1]||'')]}
  for(const k in o.esami){const e=o.esami[k],n=e&&e.tot?Math.round(e.punti/e.tot*100):0;if(n>=85&&!o.pas[k])o.pas[k]=[n,0]}
}
/* dal corso di prima (18 unità, tappe diverse) al nuovo: resta fatto quello che era fatto */
function migra(q,o){
  const c=window.CORSO,V=c.vecchie,ids=c.livelli.flatMap(l=>l.unita),s={},vs=o.sez,tutte=id=>{SEZ(id).forEach(x=>{s[id+':'+x.k]=true})};
  if(!Object.keys(vs).length&&!Object.keys(o.cartoline).length)return Object.assign(o,{v:0,da:null});
  const H=['h1','h2','h3'].every(h=>vs['hangul:'+h+':testo']&&vs['hangul:'+h+':esercizi']);if(H||V.some(id=>o.cartoline[id])){tutte('a0');o.cartoline.a0=oggi()}
  V.forEach(id=>{if(o.cartoline[id]){tutte(id);return}['voc','lez','lett','scritta'].forEach(k=>{if(vs[id+':'+k])s[id+':'+k]=true});if(vs[id+':gram']&&vs[id+':esercizi'])SEZ(id).forEach(x=>{if(/^g/.test(x.k))s[id+':'+x.k]=true});const p=o.prove[id];if(p&&p.punti/p.tot>=.7)s[id+':prova']=true});
  const v=ids.indexOf(V[Math.min(o.v,V.length-1)]);
  return Object.assign(o,{sez:s,v:o.v===0&&!o.cartoline.a0?0:Math.max(0,v),da:null,es:{},rip:{},err:{},corso:{},esami:{},sal:{},prove:{}});
}
/* le tappe di un’unità: parole, racconto, una regola alla volta, lettura, frasi tue, prova */
const ultimaDi=id=>(window.CORSO.livelli.find(l=>l.unita.at(-1)===id)||{}).id;
function SEZ(id){
  const l=sezU(id),lv=ultimaDi(id);return lv?[...l,{k:'livello',t:'Prova di livello '+lv,g:'esame'}]:l;
}
/* un gruppo di parole, una regola, un gruppo di parole… */
const intreccia=(a,b)=>{const o=[];for(let i=0;i<Math.max(a.length,b.length);i++)o.push(...[a[i],b[i]].filter(Boolean));return o};
function sezU(id){
  const u=window.CORSO.unita[id]||{},r=u.r||[],l=u.i||[],fine={k:'prova',t:'Prova',g:'stella'};
  if(id==='a0')return[...r.map((t,i)=>({k:'z'+i,t,g:'ga',l:l[i],br:'passo '+(i+1)})),fine];
  return[{k:'voc',t:'Parole',g:'parole'},{k:'lez',t:'Racconto',g:'bocca'},...intreccia((u.p||[]).map((p,i)=>({k:'p'+i,t:p[0],g:'parole',l:p[1]})),r.map((t,i)=>({k:'g'+i,t,g:'blocchi',l:l[i],br:'regola '+(i+1)}))),{k:'lett',t:'Lettura',g:'occhio'},{k:'scritta',t:'Frasi tue',g:'penna'},fine];
}
const oggi=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000)};
let P=normalizzaP(leggiJSON(CHIAVE_PROG,{})),tSalva=null;
function salvaP(){clearTimeout(tSalva);tSalva=setTimeout(()=>{try{localStorage.setItem(CHIAVE_PROG,JSON.stringify(P))}catch(e){}},120)}
function salvaPSubito(){clearTimeout(tSalva);try{localStorage.setItem(CHIAVE_PROG,JSON.stringify(P))}catch(e){}}

const INTERVALLI=[2,5,12,30,75];
function pianifica(chiave,ok){
  const o=oggi(),cur=P.rip[chiave];
  if(ok){const g=cur?Math.min((cur.g||0)+1,INTERVALLI.length-1):0;P.rip[chiave]={g,d:o+INTERVALLI[g]};delete P.err[chiave]}
  else{P.rip[chiave]={g:0,d:o+1};P.err[chiave]={n:((P.err[chiave]&&P.err[chiave].n)||0)+1}}
  salvaP();
}
const dovuti=()=>{const o=oggi();return Object.keys(P.rip).filter(k=>P.rip[k]&&P.rip[k].d<=o)};
const contaErrori=()=>Object.keys(P.err).length;

/* ---------- impostazioni ---------- */
const IMP0={tema:'auto',velocita:1,romanizzazione:'auto',tastiera:false,testo:100,leggibile:false,interlinea:false,contrasto:false,movimento:true,autoAudio:true,traduzioni:false};
let IMP={...IMP0,...leggiJSON(CHIAVE_IMP,{})};if(IMP.romanizzazione===true)IMP.romanizzazione='auto';if(IMP.romanizzazione===false)IMP.romanizzazione='false';
/* la romanizzazione accompagna l’alfabeto e le prime due unità, poi compare toccando la parola */
let romSi=null;const romVia=()=>romSi!=null?!romSi:IMP.romanizzazione==='false'||(IMP.romanizzazione==='auto'&&P.v>2);
const salvaIMP=()=>{try{localStorage.setItem(CHIAVE_IMP,JSON.stringify(IMP))}catch(e){}};
const scuro=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
function temaEffettivo(){if(IMP.tema==='chiaro'||IMP.tema==='light')return 'light';if(IMP.tema==='scuro'||IMP.tema==='dark')return 'dark';let g=null;try{g=localStorage.getItem('aldodadone.tema')}catch(e){};return g==='scuro'||g==='dark'?'dark':g==='chiaro'||g==='light'?'light':null}
const urlCr=x=>`url("data:image/svg+xml,${encodeURIComponent(x)}")`;
document.documentElement.style.setProperty('--cr',urlCr('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 26" preserveAspectRatio="none"><path d="M0 26v-7q14-4 26-9 8-3 16 2 12 6 24-2 14-9 24-8 8 1 18 10 10 5 22-1 16-10 26-9 10 2 20 9 12 7 24 0 14-10 24-9 10 1 20 10 10 6 22-1 12-7 20-5 8 2 14 6v14z"/></svg>'));
function applica(){
  const t=temaEffettivo(),h=document.documentElement;
  if(t){if(h.dataset.theme!==t)h.dataset.theme=t}else if(h.dataset.theme)delete h.dataset.theme;
  h.style.setProperty('--zoom',(IMP.testo||100)/100);
  h.classList.toggle('senza-rom',romVia());$$('[data-rom]').forEach(b=>{b.textContent=romVia()?'Mostra la pronuncia':'Nascondi la pronuncia'});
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
const romBtn=()=>`<button type="button" class="b2 imp-it" data-rom>${romVia()?'Mostra la pronuncia':'Nascondi la pronuncia'}</button>`;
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
let voceSet=null;
const clip=x=>{voceSet??=new Set((window.VOCE||'').split(' '));const h=LG.hash(x);return voceSet.has(h)?h:''};
const clipURL=id=>'voce/'+id+'.mp3?v='+VOCEV;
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
  $$('.f-rad,.f-pod').forEach(n=>n.classList.remove('suona','viv'));
  $$('[data-sequenza][aria-pressed="true"]').forEach(b=>{b.setAttribute('aria-pressed','false');b.innerHTML=ic('audio')+(b.classList.contains('mano')?'':`<span>${esc(b.dataset.eti||'Ascolta tutto')}</span>`)});
}
function parla(testo,lenta){
  const cl=clip(testo);if(cl){fermaSeq();suonaClip(cl,lenta);return}
  if(!('speechSynthesis' in window)){mostraAvviso('Questo browser non può leggere il testo ad alta voce. Gli audio MP3 del corso funzionano lo stesso.');return}
  fermaSeq();if(!voceKo)caricaVoci();
  try{speechSynthesis.cancel()}catch(e){}
  const u=new SpeechSynthesisUtterance(testo);u.lang='ko-KR';if(voceKo)u.voice=voceKo;u.rate=lenta?0.6:(IMP.velocita||1);
  try{speechSynthesis.speak(u)}catch(e){mostraAvviso('La voce non parte su questo dispositivo.')}
  if(voci.length>0&&!voceKo&&!avvisoVisto){avvisoVisto=true;mostraAvviso('Nessuna voce coreana (ko-KR) trovata: il testo può essere letto male. Vedi la Guida.')}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-parla]');if(b)parla(b.dataset.parla,b.hasAttribute('data-lenta'))});
function leggiSequenza(nodi,btn){
  if(!nodi.length)return;
  fermaSeq();const mio=seqN;if(!voceKo&&'speechSynthesis' in window)caricaVoci();
  btn.setAttribute('aria-pressed','true');btn.innerHTML=ic('stop')+(btn.classList.contains('mano')?'':'<span>Ferma</span>');const radice=btn.closest('.f-rad,.f-pod');if(radice)radice.classList.add('suona','viv');
  let i=0;
  function passo(){
    if(mio!==seqN)return;
    if(i>=nodi.length){fermaSeq();return}
    const n=nodi[i++],testo=n.getAttribute('data-ko')||n.textContent,cl=clip(testo);
    n.classList.add('in-ascolto');
    try{n.scrollIntoView({block:'center',behavior:fermo()?'auto':'smooth'})}catch(e){}
    const dopo=ok=>{if(mio!==seqN)return;n.classList.remove('in-ascolto');if(ok===false){fermaSeq();return}passo()};
    if(cl){suonaClip(cl,false,dopo);return}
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
  return caricaScript('unita/'+id+'.js?v='+VER).then(()=>ES.unita(window.UNITA[id]));
}
const conStrumenti=()=>window.STRUMENTI?Promise.resolve():caricaScript('strumenti.js?v='+VER);
const conDizionario=()=>window.DIZIONARIO?Promise.resolve():caricaScript('dati/dizionario.js?v='+VER);
/* il controllo delle frasi: si scarica quando si scrive */
const conControllo=()=>window.CONTROLLO?Promise.resolve():conDizionario().then(()=>caricaScript('controllo.js?v='+VER));
const conFrasi=()=>window.FRASI?Promise.resolve():Promise.all([conControllo(),conStrumenti()]).then(()=>caricaScript('frasi.js?v='+VER));
/* ---------- corso, luoghi, piccoli conti ---------- */
const CORSO=()=>window.CORSO||{livelli:[],unita:{}};
const tuttiIds=()=>{const ids=[];CORSO().livelli.forEach(l=>l.unita.forEach(id=>ids.push(id)));return ids};
const livelloDi=id=>{let r=null;CORSO().livelli.forEach(l=>{if(l.unita.indexOf(id)!==-1)r=l});return r};
const tuttoFatto=id=>SEZ(id).every(s=>P.sez[id+':'+s.k]);
const LUOGHI=()=>window.LUOGHI||{elenco:{},intro:'',nota:''};
const luogoDi=id=>{const l=LUOGHI().elenco[id];if(l)l.id=id;return l||null};
function dataBreve(g){const d=new Date(g*86400000),m=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];return d.getUTCDate()+' '+m[d.getUTCMonth()]+' '+d.getUTCFullYear()}
function controllaCartolina(id){
  if(!luogoDi(id)||P.cartoline[id]||!tuttoFatto(id))return false;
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
    h+='<div class="esempi">'+r.esempi.map(e=>`<div class="esempio"><div class="riga"><div><p class="ko" lang="ko">${esc(e.ko)}</p>${romHTML(e.ko)}<p class="it">${esc(e.it)}</p>${e.nota?`<p class="nota">${esc(e.nota)}</p>`:''}</div>${parlaBtn(e.ko)}</div></div>`).join('')+'</div>';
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
function formatoHTML(u,l,tipo,F){
  const rows=tipo==='lez'
    ?l.battute.map((b,i)=>['u-'+u.id+'-lez-'+i,b.ko,b.it,b.chi||'',LG.rom(b.ko)])
    :l.paragrafi.map((p,i)=>['u-'+u.id+'-lett-'+i,p.ko,p.it]);
  const paesaggio=id=>{const L=luogoDi(id||u.id);return L&&window.DISEGNI?DISEGNI.paesaggio(L).replace('<svg ','<svg class="ftg" '):''};
  const f=F||{f:'dialogo',m:{}};
  return `<div class="rac ita">${FORMATI.rendi({f:f.f,m:f.m||{},r:rows},{parole:tipo==='lett',paesaggio})}</div>`;
}
function htmlLez(u){
  const l=u.lezione;
  return (l.intro?`<p class="intro">${l.intro}</p>`:'')+avvisoVoceHTML()+
    `<div class="strumenti-voce"><button type="button" class="b1" data-sequenza="#st .rr[data-ko]" data-eti="Ascolta tutto" aria-pressed="false">${ic('audio')}<span>Ascolta tutto</span></button>${itToggleBtn()}${romBtn()}</div>`+
    formatoHTML(u,l,'lez',l.formato)+
    (l.note||[]).map(n=>`<div class="nota-cul"><b>${esc(n.titolo)}</b>${n.testo}</div>`).join('');
}
function htmlGram(u,i){return avvisoVoceHTML()+`<div class="strumenti-voce">${romBtn()}</div>`+regHTML(u.grammatica[i])}
function htmlVoc(l){
  return `<p class="intro">Tocca una parola per vedere come si pronuncia, il pulsante per sentirla.</p>`+avvisoVoceHTML()+`<div class="strumenti-voce">${romBtn()}</div>`+
    '<ul class="voci">'+l.map(v=>`<li class="voce"><div class="v-ko"><span class="ko" lang="ko">${esc(v.ko)}</span>${prnHTML(v.ko)}${romHTML(v.ko)}${parlaBtn(v.ko)}</div><p class="v-it">${esc(v.it)}</p>`+
        (v.exKo?`<div class="v-ex"><span class="ko" lang="ko">${esc(v.exKo)}</span>${romHTML(v.exKo)}<p class="it">${esc(v.exIt||'')}</p>${v.exExtra?`<p class="it">${v.exExtra}</p>`:''}<div class="strumenti-voce">${parlaBtn(v.exKo,'Ascolta la frase')}${parlaLenta(v.exKo)}</div></div>`:'')+
        (v.notaLessico?`<p class="nota">${esc(v.notaLessico)}</p>`:'')+'</li>').join('')+'</ul>';
}
function htmlLett(u){
  const L=u.lettura;
  return avvisoVoceHTML()+(L.intro?`<p class="intro" style="margin-bottom:4px">${L.intro}</p>`:'')+
    `<div class="strumenti-voce"><button type="button" class="b1" data-sequenza="#st .rr[data-ko]" data-eti="Ascolta tutto" aria-pressed="false">${ic('audio')}<span>Ascolta tutto</span></button>${itToggleBtn()}</div>`+
    '<p class="glossa-esito" id="glossa-esito" role="status" aria-live="polite">Tocca una parola coreana del testo per vederne il significato.</p>'+
    formatoHTML(u,L,'lett',L.formato)+
    '<div class="glossario"><h3>Glossario</h3><ul class="voci">'+L.glossario.map(g=>`<li class="voce"><div class="v-ko"><span class="ko" lang="ko">${esc(g.ko)}</span>${prnHTML(g.ko)}${romHTML(g.ko)}${parlaBtn(g.ko)}</div><p class="v-it">${esc(g.it)}</p></li>`).join('')+'</ul></div>';
}
function htmlScritta(u){
  const S=u.scrittura,testo=P.scritti[u.id]||'';
  return avvisoVoceHTML()+`<p class="consegna">${esc(S.consegna)}</p>`+
    (S.passi?`<ol class="passi">${S.passi.map(p=>`<li>${esc(p)}</li>`).join('')}</ol>`:'')+
    (S.frasi?`<div class="frasi-utili">${S.frasi.map(f=>`<div class="frase"><div class="v-ko"><span class="ko" lang="ko">${esc(f.ko)}</span>${parlaBtn(f.ko)}</div>${romHTML(f.ko)}<p class="it">${esc(f.it)}</p></div>`).join('')}</div>`:'')+
    (S.esempio?`<details class="esempio-testo"><summary>Leggi un esempio</summary><div class="corpo"><p lang="ko" style="font-weight:600;line-height:1.6">${esc(S.esempio.ko)}</p><p class="it">${esc(S.esempio.it)}</p></div></details>`:'')+
    `<div class="scritto-box"><label for="testo">Il tuo testo</label><textarea id="testo" class="ta" lang="ko" rows="8" spellcheck="false" placeholder="Scrivi qui in coreano…" ${IMP.tastiera?'inputmode="none"':''}>${esc(testo)}</textarea>${tastoBtn()}<p class="salvato" id="salvato-stato" role="status">${testo?'Testo salvato su questo dispositivo.':'Il testo si salva da solo mentre scrivi.'}</p></div><button type="button" class="b2 fr-ok" data-esamina ${testo.trim()?'':'disabled'}>Controlla il testo</button><div id="fr-s"></div>`;
}
/* un passo dell’alfabeto: lettere da ascoltare, spiegazione, parole da leggere */
function htmlPasso(p){
  const tab=p.tabella;
  return avvisoVoceHTML()+`<div class="parte"><div class="corpo">${p.testo.map(x=>`<p>${x}</p>`).join('')}</div>`+
    (p.lettere.length?`<div class="griglia-suoni">${p.lettere.map(([c,d])=>{const s=LG.V.includes(c)?LG.chiudi('ㅇ',c):LG.chiudi(c,'ㅏ');return `<button type="button" class="suono" data-parla="${s}" aria-label="Ascolta ${c} ${esc(d)}"><span class="ko" lang="ko">${c}</span> <small>${esc(d)}</small></button>`}).join('')}</div>`:'')+
    (tab?`<div class="tvs"><table class="tv"><thead><tr>${tab.cap.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${tab.righe.map(r=>`<tr>${r.map((c,i)=>`<${i?'td':'th scope="row"'}${langAttr(c)}>${esc(c)}</${i?'td':'th'}>`).join('')}</tr>`).join('')}</tbody></table></div>`:'')+
    `</div><h3 class="th">Prova a leggere</h3><ul class="voci">${p.parole.map(w=>`<li class="voce"><div class="v-ko"><span class="ko" lang="ko">${esc(w.ko)}</span>${prnHTML(w.ko)}${romHTML(w.ko)}${parlaBtn(w.ko)}</div><p class="v-it">${esc(w.it)}</p></li>`).join('')}</ul>`;
}
/* tastiera sullo schermo */
const tastoBtn=()=>`<button type="button" class="tab-t" data-tasti aria-pressed="${!!IMP.tastiera}">${ic('tasti')}<span>Tastiera coreana</span></button>`;
async function mettiTastiera(){
  const c=$('#tx')||$('#testo');$('.tas')?.closest('#st')&&$('#st .tas').remove();if(!c||c.disabled)return;
  if(IMP.tastiera){c.setAttribute('inputmode','none');await conStrumenti().catch(()=>{});const b=$('#st [data-tasti]');if(window.STRUMENTI&&b&&!$('#st .tas'))b.insertAdjacentHTML('afterend',STRUMENTI.tastiera())}else c.removeAttribute('inputmode');
}

/* ---------- sessione ---------- */
let S=null,dopo=null,cartPend=-1,tm=0;
const regoleCorrenti=()=>{if(!S)return null;const it=S.items[S.i];if(!it||it.teoria)return null;if(it.regole&&it.regole.length)return it.regole;return null};
function avvia(s,da_){
  S=s;S.da=da_||null;
  const ov=$('#ov');ov.hidden=false;document.body.style.overflow='hidden';inerte(1);
  clearTimeout(tm);fermaSeq();
  $('#sv').className='sv';$('#sv').innerHTML=KKAEBI.volto();$('.gu').hidden=true;$('#dom').textContent='';$('#st').className='st';$('#st').innerHTML='<p class="carica">Carico…</p>';
  $('#ft').className='ft';$('#fi').innerHTML='';piano();$('#rego').hidden=true;{const q=$('#bar');q.style.transition='none';q.style.transform='translateX(-95%)';q.getBoundingClientRect();q.style.transition=''}
  if(ora_.s)sostituisci({s:1});else spingi({s:1});
  if(da_&&da_.isConnected&&!fermo()){const b=da_.getBoundingClientRect();if(b.width){const X=b.left+b.width/2,Y=b.top+b.height/2,R=Math.hypot(Math.max(X,innerWidth-X),Math.max(Y,innerHeight-Y));ov.animate([{clipPath:`circle(${Math.min(b.width,b.height)/2}px at ${X}px ${Y}px)`},{clipPath:`circle(${R}px at ${X}px ${Y}px)`}],{duration:440,easing:'cubic-bezier(.3,.7,.2,1)'})}}
}
function preparaContenuto(){
  if(!S||!S.u)return;
  if(S.sez==='scritta')S.x.t=P.scritti[S.u.id]||'';
  if(S.sez==='lett'){
    const u=S.u,diz={};(u.lettura.glossario||[]).concat(u.vocabolario||[],...(u.lessico||[]).map(g=>g.parole)).forEach(v=>{if(v&&v.ko&&!diz[v.ko])diz[v.ko]=v});
    window.__glossa=diz;
  }
}
async function apriSezione(k,da_){
  if(k==='RIP'){apriRipasso('oggi',da_);return}
  const id=tuttiIds()[P.v];let u;romSi=null;
  if(k==='livello'){apriEsame(ultimaDi(id),da_);return}
  try{u=await caricaUnita(id);if(id==='a0')await conStrumenti()}catch(e){mostraAvviso('Non riesco a caricare questa tappa. Controlla la connessione e riprova.');return}
  if(!u||S)return;
  if(k==='scritta'){avvia({id:id+':'+k,mode:'leggi',sez:k,u,items:[{}],tot:1,i:0,x:{},ok:0,esiti:{},f:0,r:null,fine:0},da_);preparaContenuto();mostraPasso(true);return}
  if(k==='prova'){apriProvaUnita(id,u,da_);return}
  const t=k==='voc'?'v':k==='lez'?'l':k==='lett'?'t':/^[zp]/.test(k)?k:+k.slice(1);
  apriEsercizi({id:id+':'+k,mode:'tappa',sez:k,u,items:[{teoria:1},...alterna(voci1(u).filter(z=>z.ex.t===t))],da:da_});
}
/* gli esercizi di un’unità, con la regola a cui appartengono */
const voci1=u=>u.esercizi.map((ex,i)=>({ex,chiave:u.id+':e'+i,regole:typeof ex.t==='number'?[u.grammatica[ex.t]]:null}));
/* prima si riconosce, poi si costruisce, poi si scrive; mai due uguali di fila, se si può */
const PESO={ascolto:0,ricalca:0,scelta:1,abbina:1,sillaba:1,correggi:2,riordina:2,completa:3,dettato:4,trasforma:4,pronuncia:4};
function alterna(l){const r=l.slice().sort((a,b)=>PESO[a.ex.tipo]-PESO[b.ex.tipo]),o=[];while(r.length){const p=o.length?o.at(-1).ex.tipo:'';let i=r.findIndex(z=>z.ex.tipo!==p);if(i<0||i>5)i=0;o.push(r.splice(i,1)[0])}return o}
/* la prova pesca da tutte le regole dell’unità e un po’ da quella prima; ogni volta cambia */
const NOPROVA=/^(pronuncia|ricalca)$/;
function pesca(l,n,giro){const g=new Map;mescola(l.filter(z=>!NOPROVA.test(z.ex.tipo)),giro).forEach(z=>{const k=String(z.ex.t);if(!g.has(k))g.set(k,[]);g.get(k).push(z)});const o=[],q=[...g.values()];while(o.length<n&&q.some(x=>x.length))q.forEach(x=>{if(x.length&&o.length<n)o.push(x.pop())});return o}
async function apriProvaUnita(id,u,da_){
  const ids=tuttiIds(),i=ids.indexOf(id),k='pv:'+id,giro=(P.sal[k]||0)*31+seme(id)%997;let prima=[];
  if(i>0){const q=await caricaUnita(ids[i-1]).catch(()=>null);if(q)prima=pesca(voci1(q),2,giro)}
  if(S)return;
  apriEsercizi({id:id+':prova',mode:'prova',sez:'prova',u,items:alterna([...pesca(voci1(u),10,giro),...prima]),da:da_});
}
function apriEsercizi(conf){
  const s={id:conf.id,mode:conf.mode,scope:conf.scope||null,u:conf.u||null,sez:conf.sez||null,prova:conf.prova||null,items:conf.items.slice(),tot:conf.items.filter(z=>z.ex).length,i:0,ok:0,esiti:{},x:{},f:0,r:null,fine:0,seme:Math.floor(Math.random()*1e6)};
  const q=leggiJSON(CHIAVE_QUI,{})[s.id];
  if(q&&TIENI.test(s.mode)&&Array.isArray(q.l)&&(s.mode!=='ripasso'||conf.riprendi)){
    const d=new Map(conf.items.filter(z=>z.chiave).map(z=>[z.chiave,z]));if(s.u)voci1(s.u).forEach(z=>d.has(z.chiave)||d.set(z.chiave,z));
    tuttiIds().forEach(id=>{const u=window.UNITA[id];if(u&&u.pronta&&q.l.some(([k])=>k.startsWith(id+':')))voci1(u).forEach(z=>d.has(z.chiave)||d.set(z.chiave,z))});
    const l=q.l.map(([k,r])=>k==='T'?{teoria:1}:d.has(k)?{...d.get(k),...(r?{ritentativo:true}:{})}:null);
    if(l.every(Boolean)&&q.i<l.length){s.items=l;s.tot=l.filter(z=>z.ex&&!z.ritentativo).length;s.i=q.i;s.ok=q.ok||0;s.esiti=q.esiti||{};s.x=q.x||{};s.f=q.f||0;s.r=q.r||null;s.seme=q.seme||0}
  }
  avvia(s,conf.da);preparaContenuto();mostraPasso(true);
}
const TIENI=/^(tappa|prova|salto|esame|ripasso)$/;
function chiaveEsercizio(chiave){const p=String(chiave).split(':');return{unita:p[0],n:parseInt(String(p[1]||'').replace(/^e/,''),10)}}
function risolviItems(chiavi){
  const ids=[...new Set(chiavi.map(k=>chiaveEsercizio(k).unita))].filter(id=>CORSO().unita[id]);
  return Promise.all(ids.map(id=>caricaUnita(id).catch(()=>null))).then(l=>{
    const d=new Map;l.forEach(u=>{if(u)voci1(u).forEach(z=>d.set(z.chiave,z))});
    return [...new Set(chiavi)].map(k=>d.get(k)).filter(Boolean);
  });
}
async function apriRipasso(modo,da_){
  const chiavi=modo==='errori'?Object.keys(P.err).slice(0,40):dovuti().sort((a,b)=>P.rip[a].d-P.rip[b].d).slice(0,20);
  if(!chiavi.length){mostraAvviso(modo==='errori'?'Nessun errore da rivedere.':'Nessun ripasso in programma per oggi.');return}
  try{
    const items=await risolviItems(chiavi);
    if(!items.length){mostraAvviso('Gli esercizi di questo ripasso non si sono caricati. Riprova tra poco.');return}
    apriEsercizi({id:modo==='errori'?'ERR':'RIP',mode:'ripasso',items,da:da_});
  }catch(e){mostraAvviso('Il ripasso non si è caricato. Riprova tra poco.')}
}
async function apriEsame(lv,da_){
  const l=CORSO().livelli.find(x=>x.id===lv);if(!l||!l.unita.length||S&&S.mode!=='extra')return;
  let unita;try{unita=await Promise.all(l.unita.map(id=>caricaUnita(id)))}catch(e){mostraAvviso('Non riesco a caricare le unità del livello. Riprova.');return}
  const ke='es:'+lv,giro=(P.sal[ke]||0)*17+5,scelti=mescola(unita.filter(Boolean).flatMap((u,i)=>pesca(voci1(u),Math.ceil(20/l.unita.length)+1,giro+i)),giro).slice(0,20);
  if(!scelti.length){mostraAvviso('Nessun esercizio disponibile.');return}
  apriEsercizi({id:'esame:'+lv,mode:'esame',scope:lv,items:scelti,da:da_});
}
function apriTopik(da_){
  const E=window.ESAME;if(!E||!E.esempi)return;
  apriEsercizi({id:'topik',mode:'esempio',items:E.esempi.map((ex,i)=>({ex,chiave:'topik:e'+i})),da:da_});
}
function apriExtra(nome,da_,punto){
  if(nome==='dizionario'){strumenti('diz');return}
  avvia({id:'extra:'+nome,mode:'extra',extra:nome,items:[{}],tot:1,i:0,x:{},ok:0,esiti:{},f:0,r:null,fine:0},da_);mostraPasso(true);
  if(punto)setTimeout(()=>{const n=document.getElementById('cu-'+punto);if(n)$('#co').scrollTop=n.offsetTop-70},60);
}
const attrezzi=()=>({$,esc,ic,parla,fermo,dizionario:conDizionario,regole:()=>{const ids=tuttiIds();return ids.flatMap((id,n)=>id==='a0'?[]:CORSO().unita[id].r.map((t,i)=>({id,i,t,n:n+1,u:CORSO().unita[id].titolo,liv:livelloDi(id).id})))},regola:async(id,i)=>{const u=await caricaUnita(id);return regHTML(u.grammatica[i])},
  controllo:conFrasi,tastiera:()=>!!IMP.tastiera,cambiaTastiera:()=>{IMP.tastiera=!IMP.tastiera;salvaIMP()},apriRegola:async v=>{await strumenti('reg');if(window.STRUMENTI)STRUMENTI.regola(v)}});
/* il pannello degli strumenti: si apre ovunque, anche nel mezzo di un esercizio */
async function strumenti(v){
  try{await conStrumenti();if(v==='diz'||v==='verbi')await conDizionario();if(v==='frasi')await conFrasi()}catch(e){mostraAvviso('Gli strumenti non si sono caricati. Controlla la connessione e riprova.');return}
  STRUMENTI.apri(attrezzi(),v);
}
/* ---------- esercizi: disegno del passo ---------- */
const ISTR={sillaba:'Componi la sillaba',ricalca:'Ricalca la lettera',scelta:'Scegli la risposta giusta',ascolto:'Che cosa hai sentito?',completa:'Completa la frase',abbina:'Abbina le parole',riordina:'Metti in ordine la frase',pronuncia:'Dilla ad alta voce',dettato:'Scrivi quello che senti',correggi:'Trova la parola sbagliata',trasforma:'Trasforma la frase'};
const istruzione=ex=>ISTR[ex.tipo]||'Esercizio';
const testoAudio=ex=>ES.voce(ex||{})||'';
/* il pulsante per ascoltare sta in basso al centro, sempre nello stesso punto */
const grande=()=>'';
function piano(ex){const o=$('#pia');if(!ex||!/^(ascolto|dettato|ricalca|sillaba)$/.test(ex.tipo)){o.innerHTML='';return}
  const t=testoAudio(ex);o.innerHTML=`<span></span><button type="button" class="pl" data-parla="${esc(t)}" aria-label="Ascolta">${ic('audio')}</button>${clip(t)?`<button type="button" class="parla parla-lenta" data-parla="${esc(t)}" data-lenta>Lentamente</button>`:'<span></span>'}`}
function htmlEsercizio(it){
  const ex=it.ex,f=S.f,r=S.r||{},x=S.x,dis=f?'disabled':'';
  const cls=(ok,scelto)=>f?(ok?'g':scelto?'s':''):'';
  if(ex.tipo==='scelta'||ex.tipo==='ascolto'){
    let h=ex.tipo==='ascolto'?grande(ex):'';const ord=mescola(ex.opzioni.map((_,i)=>i),seme(it.chiave)+S.seme+S.i*7);
    h+=`<p class="no">${ex.d||''}</p><div class="op" role="group" aria-label="Scegli una risposta">`+ord.map(i=>[ex.opzioni[i],i]).map(([o,i])=>`<button type="button" data-o="${i}"${langAttr(o)} aria-pressed="${x.o===i&&!f}" ${dis} class="${cls(i===ex.giusta,i===x.o)}">${esc(o)}</button>`).join('')+'</div>';
    return h;
  }
  if(ex.tipo==='completa'||ex.tipo==='trasforma'||ex.tipo==='dettato'){
    const dettato=ex.tipo==='dettato',trasforma=ex.tipo==='trasforma';
    let h='';
    if(dettato)h+=grande(ex);
    else if(trasforma)h+=`<div class="trasforma-box"><p class="frase-da" lang="ko">${esc(ex.da)}</p>${ex.istruzione?`<p class="istr" style="margin-top:8px">${esc(ex.istruzione)}</p>`:''}</div>`;
    if(ex.d)h+=`<p class="no">${ex.d}</p>`;
    const lab=dettato?'Scrivi la frase che senti':trasforma?'Scrivi la frase trasformata':'Scrivi la parola o la parte che manca';
    const val=esc(x.t||'');
    const campo=(trasforma||dettato)
      ?`<textarea id="tx" class="in ta ${f?(r.g?'g':'s'):''}" rows="2" lang="ko" aria-label="${lab}" autocapitalize="off" autocomplete="off" spellcheck="false" ${dis}>${val}</textarea>`
      :`<input id="tx" class="in" type="text" lang="ko" aria-label="${lab}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" value="${val}" ${dis}>`;
    h+=`<div class="risposta"><label class="salta" for="tx">${lab}</label>${campo}${f?'':tastoBtn()}</div>`;
    if(ex.parole&&ex.parole.length&&!f)h+='<p class="istr" style="margin-top:12px">Parole tra cui scegliere: tocca una parola per inserirla, oppure scrivi direttamente.</p><div class="banco">'+mescola(ex.parole.map((w,i)=>[w,i]),seme(it.chiave)+S.seme).map(([w,i])=>`<button type="button" data-w="${i}" lang="ko">${esc(w)}</button>`).join('')+'</div>';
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
  if(ex.tipo==='sillaba'){
    x.w??=[];const s=x.w.reduce((a,k)=>LG.batti(a,ex.lettere[k]),'');
    return grande(ex)+`<div class="sil ${f?(r.g?'g':'s'):''}" lang="ko" role="status" aria-label="La tua sillaba">${s||'<span aria-hidden="true">?</span>'}</div><div class="banco sil-b">${ex.lettere.map((c,k)=>`<button type="button" data-j="${k}" lang="ko" ${dis||x.w.includes(k)?'disabled':''}>${c}</button>`).join('')}<button type="button" class="can" data-jv ${f||!x.w.length?'disabled':''} aria-label="Togli l’ultima lettera">${ic('ind')}</button></div>`;
  }
  if(ex.tipo==='ricalca')return '<p class="istr">Parti dal numero 1 e segui la linea con il dito.</p><div id="ricalco"></div>';
  if(ex.tipo==='correggi'){
    return `<p class="no">${ex.d||'Trova la parola sbagliata nella frase.'}</p><p class="istr">Tocca la parola che non va.</p><div class="pa correggi-frase" role="group" aria-label="Parole della frase">`+ex.frase.map((w,i)=>`<button type="button" data-c="${i}" lang="ko" aria-pressed="${x.o===i&&!f}" ${dis} class="${f?(i===ex.giusta?'g':i===x.o?'s':''):''}">${esc(w)}</button>`).join('')+'</div>';
  }
  if(ex.tipo==='pronuncia'){
    return `<div class="pronuncia-frase"><p class="ko" lang="ko">${esc(ex.frase)}</p>${prnHTML(ex.frase)}${romHTML(ex.frase)}<p class="it">${esc(ex.it)}</p><div class="strumenti-voce"><button type="button" class="b1" data-parla="${esc(ex.frase)}">${ic('audio')}Ascolta</button>${parlaLenta(ex.frase)}</div></div>${regHTMLVoce()}${ex.nota?`<p class="istr" style="margin-top:12px">${ex.nota}</p>`:''}<p class="istr" style="margin-top:12px">Ripeti ad alta voce insieme all’audio, più di una volta.</p>`;
  }
  return '<p class="intro">Tipo di esercizio non riconosciuto.</p>';
}
/* registrarsi e riascoltarsi: la voce resta qui e si cancella uscendo */
let reg=null;
const regHTMLVoce=()=>navigator.mediaDevices&&window.MediaRecorder?`<div class="reg-v"><button type="button" class="b2" data-reg>${S.x.u?'Registrami di nuovo':'Registrami'}</button>${S.x.u?`<button type="button" class="b2" data-regs>Riascoltati</button>`:''}<p class="p t">La registrazione resta su questo dispositivo e si cancella quando esci.</p></div>`:'';
async function registra(b){
  if(reg){reg.stop();return}
  try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),m=reg=new MediaRecorder(s),p=[],mio=S,q=S.i;fermaSeq();b.textContent='Ferma';b.classList.add('su');m.ondataavailable=e=>p.push(e.data);m.onstop=()=>{reg=null;s.getTracks().forEach(z=>z.stop());if(S!==mio||S.i!==q)return;if(S.x.u)URL.revokeObjectURL(S.x.u);S.x.u=URL.createObjectURL(new Blob(p,{type:m.mimeType}));mostraPasso(false)};m.start();setTimeout(()=>{if(reg===m)m.stop()},15000)}
  catch(e){reg=null;mostraAvviso('Il microfono non è disponibile: controlla i permessi del browser.')}
}
/* dov’è l’errore, lettera per lettera */
function spiega(dato,giusto,solo){
  const a=[...senzaSpazi(dato)],b=[...senzaSpazi(giusto)],n=a.length,m=b.length;if(!n||!KO_RE.test(dato))return'';
  const D=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>i&&j?0:i+j));for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  if(D[n][m]>Math.max(2,m*.5))return'';
  let i=n,j=m;const o=[],det=[];while(i||j){if(i&&j&&D[i][j]===D[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){const ok=a[i-1]===b[j-1];o.unshift(ok?esc(a[i-1]):`<mark>${esc(a[i-1])}</mark>`);if(!ok)det.unshift(['c',a[i-1],b[j-1]]);i--;j--}else if(i&&D[i][j]===D[i-1][j]+1){o.unshift(`<mark>${esc(a[i-1])}</mark>`);det.unshift(['p',a[i-1]]);i--}else{o.unshift('<mark class="man">·</mark>');det.unshift(['m',b[j-1]]);j--}}
  const k=x=>`<b lang="ko">${esc(x)}</b>`,fr=det.slice(0,2).map(([z,x,y])=>{if(z==='p')return`${k(x)} è di troppo.`;if(z==='m')return`Manca ${k(y||x)}.`;if(!LG.eS(x)||!LG.eS(y))return`Al posto di ${k(x)} ci va ${k(y)}.`;const p=LG.apri(x),q=LG.apri(y),N=['la prima consonante','la vocale','la consonante in fondo'],d=[0,1,2].filter(h=>p[h]!==q[h]);return d.length===1?(d[0]===2&&!q[2]?`In ${k(y)} non c’è consonante in fondo: hai scritto ${k(x)}.`:d[0]===2&&!p[2]?`In ${k(y)} manca in fondo la ${k(q[2])}.`:`In ${k(y)} ${N[d[0]]} è ${k(q[d[0]])}, non ${k(p[d[0]])}.`):`Al posto di ${k(x)} ci va ${k(y)}.`});
  return solo?fr.join(' '):`<p class="conf">Hai scritto: <span class="ko" lang="ko">${o.join('')}</span></p><p>${fr.join(' ')}</p>`;
}
/* parola per parola: particella, forma del verbo, parola in più o in meno; se il controllo non è pronto, lettera per lettera */
function perche(dato,giusto,ex){
  const q=window.CONTROLLO&&CONTROLLO.confronta(dato,giusto);if(!q)return spiega(dato,giusto);
  let fr=q.fr.map((f,i)=>f||(q.cp[i]?spiega(q.cp[i][0],q.cp[i][1],1):'')).filter(Boolean);
  if(!fr.length&&ex&&ex.tipo==='completa'){const f=(ex.d||'').replace(/<[^>]+>/g,'').split(':').pop().replace(/\([^)]*\)/g,'');if(f.includes('___')&&!/[a-z]/i.test(f)){const z=CONTROLLO.controlla(f.replace('___',dato),{parziale:true}),e=z.err.find(e=>e.liv==='errore'&&z.parti.some(o=>o.i>=e.i&&o.i<=e.j&&o.c.includes(dato.trim().split(/\s+/)[0])));if(e)fr=[e.p]}}
  return`<p class="conf">Hai scritto: <span class="ko" lang="ko">${q.pw.map(([w,g])=>g?esc(w):`<mark>${esc(w)}</mark>`).join(' ')}</span></p>${fr.length?`<p>${[...new Set(fr)].slice(0,2).join(' ')}</p>`:''}`;
}
const notaSpazi=(t,a)=>{const g=a.find(r=>senzaSpazi(r)===senzaSpazi(t));return g&&window.CONTROLLO&&CONTROLLO.spazi(t,g)?`<p>Occhio agli spazi: <span class="ko" lang="ko">${esc(g)}</span></p>`:''};
function pronto(ex){
  const x=S.x||{};
  if(ex.tipo==='scelta'||ex.tipo==='ascolto'||ex.tipo==='correggi')return x.o!=null;
  if(ex.tipo==='completa'||ex.tipo==='trasforma'||ex.tipo==='dettato')return !!String(x.t||'').trim();
  if(ex.tipo==='riordina')return (x.w||[]).length===ex.parole.length;
  if(ex.tipo==='pronuncia')return true;
  if(ex.tipo==='sillaba')return (x.w||[]).length>1;
  if(ex.tipo==='ricalca')return !!x.fatto;
  return false;
}
function valuta(it){
  const ex=it.ex,x=S.x||{};
  const giusta=t=>`<p class="risp-giusta">Risposta giusta: <span class="ko" lang="ko">${esc(t)}</span></p>`;
  if(ex.tipo==='scelta'||ex.tipo==='ascolto'){const g=x.o===ex.giusta;return {g,html:g?'':giusta(ex.opzioni[ex.giusta])}}
  if(ex.tipo==='correggi'){const g=x.o===ex.giusta;return {g,html:g?'':giusta(ex.correzione||ex.frase[ex.giusta])}}
  if(ex.tipo==='completa'||ex.tipo==='trasforma'||ex.tipo==='dettato'){
    const t=x.t||'',g=ex.risposte.some(r=>senzaSpazi(r)===senzaSpazi(t));
    return {g,html:g?notaSpazi(t,ex.risposte):(ex.tipo==='trasforma'?`<p>Può andare così: <span class="ko" lang="ko">${esc(ex.risposte[0])}</span></p>`:giusta(ex.risposte[0]))+perche(t,ex.risposte[0],ex)};
  }
  if(ex.tipo==='riordina'){
    const frase=(x.w||[]).map(k=>ex.parole[x.m[k]]).join(' '),z=ES.ordineGiusto(ex.frase,frase),g=z>0;
    return {g,html:z===2?`<p>Va bene anche così. L’ordine più comune: <span class="ko" lang="ko">${esc(ex.frase)}</span></p>`:g?'':`<p>La frase giusta: <span class="ko" lang="ko">${esc(ex.frase)}</span></p>`+perche(frase,ex.frase)};
  }
  if(ex.tipo==='sillaba'){const s=(x.w||[]).reduce((a,k)=>LG.batti(a,ex.lettere[k]),'');return{g:s===ex.bersaglio,html:s===ex.bersaglio?'':giusta(ex.bersaglio)+spiega(s,ex.bersaglio)}}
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
  S.f=1;S.r=r;if(!it.ritentativo){S.esiti[ch]=!!r.g;if(r.g)S.ok++}
  if(ch){P.es[ch]=!!r.g;if(S.mode==='salto'){if(!r.g)pianifica(ch,false)}else if(/^(tappa|prova|ripasso|esame)$/.test(S.mode)&&ex.tipo!=='ricalca'&&!it.ritentativo)pianifica(ch,!!r.g)}
  if(S.mode==='tappa'&&!r.g&&!it.ritentativo)S.items.push({ex:it.ex,chiave:ch,regole:it.regole,ritentativo:true});
  salvaP();
  const v=$('#sv');v.classList.remove('fe','no');void v.offsetWidth;v.classList.add(r.g?'fe':'no');
  mostraPasso(false);
  if(IMP.autoAudio!==false){
    const mio=S,tk=testoAudio(ex);
    setTimeout(()=>{if(S!==mio||!S.f||S.items[S.i]!==it)return;if(tk)parla(tk)},430);
  }
  const b=$('#fi [data-av]');if(b)b.focus({preventScroll:true});
}
function avanti(ripeti){
  if(!S)return;
  const z=S.items[S.i];
  if(reg)reg.stop();if(ripeti)S.items.push({ex:z.ex,chiave:z.chiave,regole:z.regole,ritentativo:true});
  S.i++;S.f=0;S.r=null;S.x={};fermaSeq();
  if(S.i>=S.items.length){fine();return}
  mostraPasso(true);
}
function fine(){
  if(!S||S.fine)return;
  S.fine=1;
  if(S.mode==='salto'){fineSalto();return}
  const u=S.u,tot=S.tot,ok=S.ok,pc=tot?ok/tot:1,su=pc>=.7;dimentica(S.id);
  if(S.mode==='tappa'&&u)P.sez[u.id+':'+S.sez]=true;
  if(S.mode==='prova'&&u){P.prove[u.id]={punti:ok,tot};P.sal['pv:'+u.id]=(P.sal['pv:'+u.id]||0)+1;if(su)P.sez[u.id+':prova']=true}
  if(S.mode==='esame'&&S.scope){const ul=CORSO().livelli.find(l=>l.id===S.scope).unita.at(-1);P.sez[ul+':livello']=true;P.esami[S.scope]={punti:ok,tot};const n=Math.round(pc*100);if(n>=85&&n>(P.pas[S.scope]?.[0]||0))P.pas[S.scope]=[n,oggi()];P.sal['es:'+S.scope]=(P.sal['es:'+S.scope]||0)+1}
  let cart=-1;
  const uc=u?u.id:S.mode==='esame'?CORSO().livelli.find(l=>l.id===S.scope)?.unita.at(-1):null;
  if(uc&&controllaCartolina(uc))cart=tuttiIds().indexOf(uc);
  salvaPSubito();fermaSeq();if(cart>=0)cartPend=cart;
  let tit,testo;const n=Math.round(pc*100);
  if(S.mode==='prova'||S.mode==='esame'){const c=S.mode==='esame'?'Prova di livello '+S.scope:'Prova';tit=su?c+' superata':'Ancora un po’';testo=`${ok} giusti su ${tot}: ${n}%. ${su?S.mode!=='esame'?'':n>=85?'La prova è segnata nel tuo libretto.':'Puoi andare avanti. Per il libretto serve almeno l’85%: quando vuoi la rifai, le domande cambiano.':'Si passa con il 70%. Gli errori sono nel ripasso e, se riprovi, le domande cambiano.'}`}
  else if(S.mode==='esempio'){tit='Esempi finiti';testo=`${ok} giusti su ${tot}. Sono esercizi originali del corso, non prove ufficiali.`}
  else if(S.mode==='ripasso'){tit=S.id==='ERR'?'Errori ripassati':'Ripasso finito';testo=`${ok} giusti su ${tot}. Le risposte giuste tornano più tardi; quelle sbagliate tornano domani.`}
  else{tit=pc===1?'Tutto giusto!':'Tappa finita';testo=`${ok} giusti su ${tot}.${pc<1?' Quello che hai sbagliato torna nel ripasso.':''}`}
  fineSchermo(tit,esc(testo),S.mode==='prova'&&!su);
}
const dimentica=id=>{try{const q=leggiJSON(CHIAVE_QUI,{});delete q[id];localStorage.setItem(CHIAVE_QUI,JSON.stringify(q))}catch(e){}};
/* chi supera la prova trova fatte le unità saltate; gli errori passano al ripasso */
function segnaSaltate(us){
  const ids=tuttiIds();
  us.forEach(u=>{const id=ids[u];if(!id||finita(u))return;SEZ(id).forEach(s=>{P.sez[id+':'+s.k]=true});P.saltate[id]=1;if(!P.cartoline[id])P.cartoline[id]=oggi()});
}
function fineSalto(){
  const P0=S.prova,tot=S.tot,ok=S.ok,pc=tot?ok/tot:0,pass=pc>=P0.soglia/100,ids=tuttiIds();
  const per={};S.items.forEach(it=>{if(it.uji==null)return;const f=per[it.uji]??=[0,0];f[1]++;if(S.esiti[it.chiave])f[0]++});
  let fin=0;
  if(pass&&P0.k){const id=ids[P0.u[0]];P0.l.forEach(k=>{P.sez[id+':'+k]=true});poi=()=>apriSezione(P0.k)}
  else if(pass){segnaSaltate(P0.u);poi=()=>vaiA(P0.b,1)}
  else if(!P0.k){let g=0,t=0;P0.u.slice(0,-1).forEach((u,i)=>{const f=per[u]||[0,0];if(f[1]<1)return;g+=f[0];t+=f[1];if(t>=6&&g/t*100>=P0.soglia)fin=P0.u[i+1]});if(fin>0)segnaSaltate(P0.u.filter(u=>u<fin))}
  delete P.corso[P0.id];dimentica(P0.id);salvaPSubito();
  const r=Object.entries(per).filter(([,f])=>f[0]<f[1]).sort((a,b)=>(b[1][1]-b[1][0])-(a[1][1]-a[1][0])||a[0]-b[0]).slice(0,8);
  $('#dom').textContent='';$('.gu').hidden=true;piano();$('#st').className='st en';
  $('#st').innerHTML=`<div class="fin">${quadro(pass?'f':'s')}<h2 tabindex="-1">${pass?'Prova superata':'Per ora no'}</h2><p>${ok} giusti su ${tot}. ${pass?`Puoi passare ${P0.k?`a «${esc(titoloDi(P0.u[0],P0.k))}»`:`all’unità ${P0.b+1}`}: quello che hai saltato risulta fatto e lo trovi nel ripasso.`:fin?`Fino all’unità ${fin} però sei a posto: puoi ripartire dall’unità ${fin+1}.`:'Riprendi le parti qui sotto e riprova: le domande cambiano ogni volta.'}</p>${r.length?`<ul class="bre prz">${r.map(([u,f])=>`<li>${ic('ripasso')}<p>${P0.k?`<b>${esc(titoloDi(P0.u[0],u))}</b><br>`:`<b>Unità ${+u+1}, ${esc((luogoDi(ids[+u])||{}).it||'')}</b><br>`}${f[1]-f[0]===1?'un errore':(f[1]-f[0])+' errori'}${P0.k?'':', '+esc((CORSO().unita[ids[+u]]||{}).titolo||'')}</p></li>`).join('')}</ul>`:''}</div>`;
  $('#ft').className='ft';
  $('#fi').innerHTML=pass?'<button class="b1" data-fine>Continua</button>':fin?`<div class="due"><button class="b2" data-fine>Resto dov’ero</button><button class="b1" data-parz="${fin}">Vai all’unità ${fin+1}</button></div>`:'<button class="b1" data-fine>Torna all’unità</button>';
  barra();const h=$('#st h2');if(h)h.focus({preventScroll:true});
}
/* fine tappa: la città dell'unità e Kkaebi che ne esce */
const quadro=v=>`<div class="qu"><div class="sce">${SCENE.carta(luogoDi(S.u?S.u.id:tuttiIds()[P.v])||{},scuro())}</div>${KKAEBI.intero(v)}</div>`;
function fineSchermo(tit,testo,ancora){
  $('#dom').textContent='';$('.gu').hidden=true;piano();
  $('#st').className='st en';
  $('#st').innerHTML=`<div class="fin">${quadro(ancora?'s':'f')}<h2 tabindex="-1">${esc(tit)}</h2><p>${testo||''}</p></div>`;
  const p=/^(tappa|leggi)$/.test(S.mode)&&cartPend<0?pross():null;
  $('#ft').className='ft';$('#fi').innerHTML=ancora?'<div class="due"><button class="b2" data-fine>Torna al sentiero</button><button class="b1" data-poi="prova">Riprova</button></div>':p?`<div class="due"><button class="b2" data-fine>Al sentiero</button><button class="b1" data-poi="${p.k}">Avanti</button></div>`:'<button class="b1" data-fine>Continua</button>';
  const b=$('#fi .b1');if(b)b.focus({preventScroll:true});
  barra();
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
  fineSchermo(S.sez==='scritta'?'Scritto!':'Tappa finita','Il tuo testo resta qui: puoi rileggerlo e cambiarlo quando vuoi.');
}
/* ---------- disegno del passo ---------- */
function barra(){
  if(!S||$('#ov').hidden)return;
  let f=1;
  if(S.mode==='leggi'||S.mode==='extra'||S.fine)f=1;
  else f=Math.max(.05,Math.min(1,S.i/Math.max(1,S.items.length)));
  $('#bar').style.transform=`translateX(${(f-1)*100}%)`;
  $('.br').setAttribute('aria-valuenow',Math.round(f*100));
}
function titoloSez(){
  const u=S.u;if(!u)return '';const k=S.sez;
  if(k==='lez')return u.lezione.titolo||'Racconto';
  if(k==='voc')return 'Parole dell’unità';
  if(/^p\d/.test(k))return u.lessico[+k.slice(1)].titolo;
  if(k==='lett')return u.lettura.titolo;
  if(k==='scritta')return 'Frasi tue';
  if(k&&k[0]==='z')return u.passi[+k.slice(1)].titolo;
  if(k&&k[0]==='g')return 'Regola '+(+k.slice(1)+1);
  return u.titolo;
}
const EXTRA_TIT={dizionario:'Dizionario coreano–italiano',esami:'Esami e prove di livello',letture:'Leggere in coreano',cultura:'Cultura coreana'};
function mostraPasso(anim){
  if(!S)return;
  const it=S.items[S.i],st=$('#st'),gu=$('.gu');
  if(S.mode==='leggi'){
    if(!S.u)return;
    gu.hidden=false;$('#dom').textContent=titoloSez();st.innerHTML=htmlContenuto();aggiornaAvvisiVoce();
  } else if(S.mode==='extra'){
    gu.hidden=true;$('#dom').textContent=EXTRA_TIT[S.extra]||'Approfondimenti';st.innerHTML=htmlExtra();aggiornaAvvisiVoce();
  } else if(it&&it.teoria){
    gu.hidden=false;$('#dom').textContent=titoloSez();st.innerHTML=htmlContenuto();aggiornaAvvisiVoce();
  } else if(it&&it.ex){
    gu.hidden=false;$('#dom').textContent=istruzione(it.ex);st.innerHTML='<div class="gioco">'+htmlEsercizio(it)+'</div>';
  } else {gu.hidden=true;st.innerHTML=''}
  if(anim)$('#sv').classList.remove('fe','no');
  if(anim||!$('#pia').firstChild)piano(S.mode==='extra'||S.mode==='leggi'||!it?null:it.ex);
  if(anim&&!fermo()){st.classList.add('en');$('#dom').classList.remove('en');void $('#dom').offsetWidth;$('#dom').classList.add('en')}
  $('#co').scrollTop=0;
  mettiTastiera();if(it&&it.ex&&it.ex.tipo==='ricalca'&&!S.f){const mio=S,q=S.i;conStrumenti().then(()=>{const el=$('#ricalco');if(S===mio&&S.i===q&&el&&!el.firstChild)STRUMENTI.ricalco(el,it.ex.lettera,()=>{if(S===mio&&S.i===q){S.x.fatto=1;piede()}},fermo())}).catch(()=>{S.x.fatto=1;piede()})}
  $('#rego').hidden=!regoleCorrenti();$('#strO').hidden=S.mode==='prova'||S.mode==='esame'||S.mode==='salto';
  barra();piede();tieni();
  if(anim&&(S.mode==='leggi'||S.mode==='extra'||(it&&it.teoria))){try{$('#dom').focus({preventScroll:true})}catch(e){}}
  if(it&&it.ex&&/^(completa|trasforma|dettato|riordina)$/.test(it.ex.tipo))conControllo().then(()=>CONTROLLO.prepaPiano()).catch(()=>{});
  if(it&&it.ex&&!S.f&&/^(completa|trasforma|dettato)$/.test(it.ex.tipo)&&(IMP.tastiera||matchMedia('(hover:hover)').matches))setTimeout(()=>{const t=$('#tx');if(t&&S&&!S.f&&S.items[S.i]===it)t.focus({preventScroll:true})},70);
}
function htmlContenuto(){
  const u=S.u,k=S.sez;
  if(k==='lez')return htmlLez(u);
  if(k==='voc')return htmlVoc(u.vocabolario);
  if(/^p\d/.test(k))return htmlVoc(u.lessico[+k.slice(1)].parole);
  if(k==='lett')return htmlLett(u);
  if(k==='scritta')return htmlScritta(u);
  if(k[0]==='z')return htmlPasso(u.passi[+k.slice(1)]);
  return htmlGram(u,+k.slice(1));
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
  if(it&&it.teoria){f.className='ft';fi.innerHTML='<button class="b1" data-av>Ora prova tu</button>';return}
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
  if(ex.tipo==='ricalca'){fi.innerHTML=S.x.fatto?'<button class="b1" data-det>Avanti</button>':'<button class="b2" data-salta style="width:100%">Salta</button>';return}
  if(ex.tipo==='abbina'){fi.innerHTML='<p class="p t" style="text-align:center;min-height:50px;display:grid;place-items:center">Tocca una parola, poi il suo significato</p>';return}
  fi.innerHTML=`<button class="b1" data-ctr ${pronto(ex)?'':'disabled'}>Controlla</button>`;
}
function tieni(){
  if(!S||$('#ov').hidden||!TIENI.test(S.mode)||S.fine||(!S.i&&!S.f))return;
  try{const q=leggiJSON(CHIAVE_QUI,{}),{u,...x}=S.x||{};q[S.id]={l:S.items.map(z=>z.teoria?['T']:[z.chiave,z.ritentativo?1:0]),i:S.i,ok:S.ok,esiti:S.esiti,x,f:S.f,r:S.r,seme:S.seme,t:Date.now()};
    Object.keys(q).sort((a,b)=>q[b].t-q[a].t).slice(12).forEach(k=>delete q[k]);localStorage.setItem(CHIAVE_QUI,JSON.stringify(q))}catch(e){}
}
function chiudiOv(){
  if(!S)return;
  const sess=S,cart=cartPend,ov=$('#ov'),R=vista==='rip';
  cartPend=-1;clearTimeout(tm);fermaSeq();
  tieni();if(reg)reg.stop();if(sess.x&&sess.x.u)URL.revokeObjectURL(sess.x.u);romSi=null;applica();
  if($('#cd').open)$('#cd').close();if($('#dl').open)$('#dl').close();
  S=null;
  const ritorno=()=>R?($('#rip h1')||$('#rip .al')):((sess&&sess.sez?$(`.nd [data-s="${sess.sez}"]`):null)||$('#tab .b1')||$('.nd.ora button'));
  const fine=()=>{
    ov.hidden=true;
    if(M.ape){document.body.style.overflow='hidden';inerte(1)}else{document.body.style.overflow='';inerte(0)}
    const y=scrollY;casa(1);if(sess.fine)portaOra(1);else scrollTo(0,y);
    if(poi){const g=poi;poi=null;g();return}
    if(cart>=0){setTimeout(()=>nota(cart,1),60);return}
    const q=ritorno();
    if(q){try{q.focus({preventScroll:true})}catch(e){}}
  };
  if(!R&&!poi&&!fermo()){const n=ritorno();if(n&&n.isConnected&&n.getBoundingClientRect().width){const b=n.getBoundingClientRect(),X=b.left+b.width/2,Y=b.top+b.height/2,an=ov.animate([{clipPath:`circle(${Math.hypot(innerWidth,innerHeight)}px at ${X}px ${Y}px)`},{clipPath:`circle(0px at ${X}px ${Y}px)`}],{duration:380,easing:'cubic-bezier(.5,0,.3,1)'});an.onfinish=fine;an.oncancel=fine;return}}
  fine();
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
  if(n==='esami'){
    const E=window.ESAME||{intro:'',topik:[],esempiIntro:'',esempi:[]},c=CORSO();
    return `<p class="intro">${esc(E.intro)}</p><section class="blocco"><h2>Il TOPIK in breve</h2>${(E.topik||[]).map(b=>`<div class="scheda-c" style="margin-top:12px"><h2>${esc(b.titolo)}</h2>${b.righe.map(r=>`<p><b>${esc(r[0])}:</b> ${esc(r[1])}</p>`).join('')}</div>`).join('')}<div class="avviso-box"><b>Da sapere</b>Il corso non è affiliato al TOPIK e non rilascia certificati. Date, quote e iscrizioni cambiano da paese a paese: controlla il sito ufficiale <a href="https://www.topik.go.kr/" rel="noopener">topik.go.kr</a>.</div></section><section class="blocco"><h2>Le prove di livello del corso</h2><p class="intro">Ogni prova pesca 20 esercizi da tutte le unità del livello, e ogni volta cambia. È superata con almeno il 70% di risposte giuste. I risultati si salvano sul dispositivo.</p><div class="esami-grilla">${c.livelli.map(l=>{const es=P.esami[l.id],pr=l.unita.length;return `<div class="esame-c"><h3>Prova di livello ${esc(l.id)}</h3><p>${esc(l.titolo)} · ${pr} ${pr===1?'unità':'unità'}</p>${es?`<span class="esito-es">Ultimo esito: ${es.punti}/${es.tot}</span>`:''}<button type="button" class="b2" data-esame="${esc(l.id)}">Inizia la prova di livello</button></div>`}).join('')}</div></section><section class="blocco"><h2>Esempi di prove TOPIK</h2><p class="intro">${esc(E.esempiIntro)}</p><div class="sbo"><button type="button" class="b1" data-topik>Fai gli esempi TOPIK</button></div></section>`;
  }
  if(n==='letture'){
    const L=window.LETTURE||{intro:'',testi:[]};
    return `<p class="intro">${esc(L.intro)}</p>`+L.testi.map(t=>{
      let pk=0;const fatta=!!P.sez['lettura:'+t.id];
      return `<article class="scheda-c" id="${esc(t.id)}"><p class="occhiello">${esc(t.autoreIt)} · ${esc(t.anno)}</p><h2><span lang="ko" class="ko-t">${esc(t.titolo)}</span><span>${esc(t.titoloIt)}</span></h2><p class="it">${esc(t.autore)}, <i>${esc(t.titolo)}</i> (${esc(t.anno)})</p><div class="poesia" id="poesia-${esc(t.id)}">${t.strofe.map(s=>'<div class="strofa">'+s.ko.map(riga=>`<p class="verso" lang="ko" data-ko="${esc(riga)}"${clipAttr('poesia-'+t.id+'-'+(pk++))}>${esc(riga)}</p>`).join('')+'</div>').join('')}</div><div class="strumenti-voce"><button type="button" class="parla" data-sequenza="#poesia-${esc(t.id)} .verso" data-eti="Ascolta la poesia" aria-pressed="false">${ic('audio')}<span>Ascolta la poesia</span></button></div><h3 style="font-size:18px;margin-top:18px">Traduzione italiana</h3>${t.strofe.map(s=>'<div class="versi-it">'+s.it.map(r=>`<p class="verso-it">${esc(r)}</p>`).join('')+'</div>').join('')}${t.note&&t.note.length?`<h3 style="font-size:18px;margin-top:18px">Note linguistiche e culturali</h3><ul class="note-l">${t.note.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${t.parole&&t.parole.length?`<h3 style="font-size:18px;margin-top:18px">Parole chiave</h3><div class="parole-c">${t.parole.map(w=>`<span class="parola-c"><span lang="ko">${esc(w.ko)}</span><span class="rom">${esc(LG.rom(w.ko))}</span> · ${esc(w.it)}</span>`).join('')}</div>`:''}<p class="licenza"><b>Fonte e licenza.</b> ${t.licenza}</p><div class="sbo"><button type="button" class="b2" data-segna="lettura:${esc(t.id)}" aria-pressed="${fatta?'true':'false'}">${fatta?ic('ok')+'Testo letto':'Segna come letto'}</button></div></article>`;
    }).join('');
  }
  if(n==='cultura'){
    const C=window.CULTURA||{intro:'',schede:[]};
    return `<p class="intro">${esc(C.intro)}</p>`+C.schede.map(s=>`<article class="scheda-c" id="cu-${esc(s.id)}"><p class="occhiello">${esc(s.occhiello)}</p><h2><span>${esc(s.titolo)}</span>${s.ko?`<span lang="ko" class="ko-t">${esc(s.ko)}</span>`:''}</h2>${s.paragrafi.map(p=>`<p>${p}</p>`).join('')}${s.parole&&s.parole.length?`<div class="parole-c">${s.parole.map(w=>`<span class="parola-c"><span lang="ko">${esc(w.ko)}</span><span class="rom">${esc(LG.rom(w.ko))}</span> ${esc(w.it)}${parlaBtn(w.ko)}</span>`).join('')}</div>`:''}</article>`).join('');
  }
  return '';
}
let ferma=0;
async function scaricaTutto(btn){
  const msg=t=>{const o=$('#offm');if(o)o.textContent=t},bt=t=>{const o=$('#offb');if(o)o.textContent=t};
  if(!ferma){ferma=1;return}
  if(!('caches' in window)){msg('Questo browser non permette di salvare i file per l’uso senza connessione.');return}
  ferma=0;bt('Ferma');
  const L=[...(window.VOCE||'').split(' ').map(clipURL),...tuttiIds().map(id=>'unita/'+id+'.js?v='+VER),'strumenti.js?v='+VER,'controllo.js?v='+VER,'frasi.js?v='+VER,'libretto.js?v='+VER,...['pdf4','pdf7','pdfk','pdfr'].map(n=>'caratteri/'+n+'.ttf'),'dati/cultura.js?v='+VER,'dati/letture.js?v='+VER,'dati/esame.js?v='+VER,'dati/dizionario.js?v='+VER];
  let f=0,e=0;
  try{
    const c=await caches.open('asva-core-voce-'+VOCEV);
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
const X=[0,46,62,34,-14,-54,-60,-22,30,52,14,-34,-58,-30],XX=i=>X[i]??Math.round(58*Math.sin(i*.8));
const finita=i=>!!P.cartoline[tuttiIds()[i]];
/* prove per saltare le unità: le domande vengono solo dalle unità che si saltano, in ordine */
const base=()=>P.da!=null&&P.da>=0&&P.da<tuttiIds().length?P.da:P.v;
const daSaltare=b=>{const o=[];for(let u=base();u<b;u++)if(!finita(u))o.push(u);return o};
const provaU=b=>{const u=daSaltare(b),d=u.length;return{id:`J:${u[0]}-${b}`,u,b,n:Math.min(60,Math.round(6+2.34*d)),soglia:Math.round(d<13?75+10*(d-1)/11:Math.min(90,85+(d-12)*.3)),scr:Math.min(.75,.35+.035*d)}};
/* dentro l’unità: tappe prima di k ancora da fare; le domande vengono solo da lì */
const tappaDi=t=>typeof t==='number'?'g'+t:({v:'voc',l:'lez',t:'lett'})[t]||t;
const provaT=k=>{const u=P.v,id=tuttiIds()[u],V=SEZ(id),l=V.slice(0,V.findIndex(s=>s.k===k)).filter(s=>!P.sez[id+':'+s.k]).map(s=>s.k),t=l.filter(z=>/^(voc|lez|lett|[gzp]\d+)$/.test(z)),d=t.length;return{id:`J:${u}:${k}`,u:[u],k,l,t,n:Math.min(20,6+d),soglia:Math.min(85,74+d),scr:Math.min(.65,.35+.03*d)}};
const titoloDi=(u,k)=>(SEZ(tuttiIds()[u]).find(s=>s.k===k)||{}).t||'';
function chiediSalto(k){
  if(k==='RIP'||P.sez[tuttiIds()[P.v]+':'+k]||lasciata(tuttiIds()[P.v],k))return 0;
  const T=provaT(k),n=T.l.length;if(!T.t.length)return 0;
  $('#dli').innerHTML=`<h2 tabindex="-1" style="font-size:24px;margin-bottom:8px">${n===1?'Prima c’è una tappa':`Prima ci sono ${n} tappe`}</h2><p>Puoi aprire «${esc(titoloDi(P.v,k))}» lo stesso. Se quello che viene prima lo sai già, fai la prova e risulta fatto: ${dimmi(T)}</p><div class="sbo"><button class="b2" data-apl="${k}">Aprila</button><button class="b1" data-jt="${k}">${P.corso[T.id]?'Riprendi la prova':'Fai la prova'}</button></div><button class="b2" data-chd style="width:100%;margin-top:10px;border-color:transparent">Non ora</button>`;
  $('#dl').setAttribute('aria-label','Saltare delle tappe');$('#dl').showModal();$('#dl').scrollTop=0;return 1;
}
const dimmi=T=>`${T.n} domande, si passa con ${/^8/.test(T.soglia)?'l’':'il '}${T.soglia}%.`;
const fascia=()=>{const d=P.da;if(d==null||d===P.v)return'';const p=P.v>d&&daSaltare(P.v).length?provaU(P.v):0;return `<div class="occh"><p>Stai dando un’occhiata. Eri all’unità ${d+1}.</p><div><button type="button" data-apu="${d}">Torna alla ${d+1}</button>${p?`<button type="button" data-jb="${P.v}">${P.corso[p.id]?'Riprendi la prova':'Fai la prova'}</button>`:''}</div></div>`};
const DAPROVA=/^(scelta|ascolto|completa|abbina|riordina|dettato|correggi|trasforma)$/,ATTIVI=/^(completa|riordina|trasforma|dettato)$/;
function componiProva(us,n,scr,giro,tappe){
  const di=(u,k0)=>{const un=window.UNITA&&UNITA[tuttiIds()[u]];return un?un.esercizi.map((ex,k)=>({u,k,att:ATTIVI.test(ex.tipo),tipo:ex.tipo,t:tappaDi(ex.t)})).filter(z=>DAPROVA.test(z.tipo)&&(!k0||z.t===k0)):[]};
  const gr=(tappe?tappe.map(k=>di(us[0],k)):us.map(u=>di(u))).filter(g=>g.length);
  if(!gr.length)return [];
  const o=[],resti=[],q=Math.floor(n/gr.length),r=n-q*gr.length;let conto=0,att=0,ult=[];
  gr.forEach((g,i)=>{
    const p=mescola(g,giro*17+i*7+3),mio=[];
    for(let j=q+(i<r?1:0);j--&&p.length;){
      const vuoleAtt=att<Math.round((conto+1)*scr);
      let k=p.findIndex(z=>z.att===vuoleAtt&&!ult.includes(z.tipo));
      if(k<0)k=p.findIndex(z=>z.att===vuoleAtt);
      const z=p.splice(Math.max(0,k),1)[0];conto++;if(z.att)att++;ult=[z.tipo,...ult].slice(0,2);mio.push(z);
    }
    resti.push(...p);o.push(...mio);
  });
  o.push(...mescola(resti,giro).slice(0,Math.max(0,n-o.length)));
  return o.slice(0,n).map(z=>[z.u,z.k]);
}
async function apriProva(T,da_){
  if(!T||!T.u||!T.u.length)return;
  const c=P.corso[T.id]&&P.corso[T.id].z?P.corso[T.id]:null,T0=c?c.p:T,ids=tuttiIds();
  let unita;try{unita=await Promise.all(T0.u.map(u=>caricaUnita(ids[u])))}catch(e){mostraAvviso('Non riesco a caricare gli esercizi. Controlla la connessione e riprova.');return}
  let z=c?c.z:null;
  if(!z){const giro=P.sal[T0.id]||0;P.sal[T0.id]=giro+1;z=componiProva(T0.u,T0.n,T0.scr,giro,T0.t);if(!z.length){mostraAvviso('Non ci sono esercizi per questa prova.');return}P.corso[T0.id]={z,p:T0};salvaPSubito()}
  const per=new Map();T0.u.forEach((u,i)=>per.set(u,unita[i]));
  const items=[];z.forEach(([u,k])=>{const un=per.get(u),ex=un&&un.esercizi[k];if(ex)items.push({ex,chiave:ids[u]+':e'+k,regole:typeof ex.t==='number'?[un.grammatica[ex.t]]:null,uji:T0.k?tappaDi(ex.t):u})});
  if(!items.length){delete P.corso[T0.id];salvaPSubito();mostraAvviso('Non ci sono esercizi per questa prova.');return}
  apriEsercizi({id:T0.id,mode:'salto',prova:T0,items,da:da_});
}
function parziale(b){if(!S||!S.prova)return;segnaSaltate(S.prova.u.filter(u=>u<b));salvaPSubito();poi=()=>vaiA(b,1);esciOv()}
/* ripasso: per oggi, libero e una sola unità */
const chiaveUnita=k=>String(k).split(':')[0];
const chiaviUnita=u=>{const ids=tuttiIds(),id=ids[u];return Object.keys(P.rip).filter(k=>k.indexOf(id+':')===0)};
const unitaRipasso=()=>{const ids=tuttiIds();return [...new Set(Object.keys(P.rip).map(chiaveUnita))].map(id=>ids.indexOf(id)).filter(u=>u>=0).sort((a,b)=>a-b)};
const TIPI={tutto:['Tutto'],parole:['Parole',e=>/^(v|p\d)$/.test(e.t)],regole:['Regole',e=>typeof e.t==='number'],ascolto:['Ascolto',e=>/^(ascolto|dettato)$/.test(e.tipo)]},tipoRip=()=>{const t=window.Memoria?.leggi('ripasso');return TIPI[t]?t:'tutto'};
const lungaRip=(nu,nt)=>Math.min(30,Math.round(8+nu*1.5+nt/8));
function ripV(){
  if(vista!=='rip')return;
  document.title='Ripasso · asvakorean.';
  const ids=tuttiIds(),un=unitaRipasso(),nt=Object.keys(P.rip).length,fin=ids.filter((_,u)=>finita(u)).length,og=dovuti().length,n=Math.min(lungaRip(un.length,nt),Math.max(0,nt)),err=contaErrori(),q0=leggiJSON(CHIAVE_QUI,{}).RIL,c=q0?.l?q0.l.length-q0.i:0;
  const riga=(a,b)=>`<b>${a}</b><span>${b}</span>`;
  $('#rip').innerHTML=`<div class="in1"><div class="barra">${logo}<button class="tondo" type="button" data-lib aria-label="Il tuo libretto">${ic('libretto')}</button><button class="tondo" type="button" data-guida aria-label="Guida e impostazioni">${ic('ruota')}</button></div><h1 tabindex="-1">Ripasso</h1>${!un.length?'<p class="t">Qui ritrovi quello che hai già imparato. Finisci la prima tappa e il ripasso comincia da lì.</p><button class="b1" type="button" data-tab="via" style="margin-top:20px">Torna all’unità</button>':`
<div class="ctr"><p>${riga(fin,fin===1?'unità finita':'unità finite')}</p><p>${riga(nt,nt===1?'esercizio da ripassare':'esercizi da ripassare')}</p></div>
<section class="rq"><h2>Per oggi</h2>${og?`<p>${og===1?'Un esercizio torna':og+' esercizi tornano'} adesso, prima che ${og===1?'si dimentichi':'si dimentichino'}.</p><button class="b1" type="button" data-s="RIP">Ripassa${og>20?' i primi 20':''}</button>`:'<p>Non c’è niente in scadenza. Quello che impari torna qui dopo qualche giorno.</p>'}</section>
${err?`<section class="rq"><h2>I tuoi errori</h2><p>${err===1?'C’è un esercizio che non ti è riuscito':`Ci sono ${err} esercizi che non ti sono riusciti`}.</p><button class="b2" type="button" data-extra="errori">Riprendi gli errori</button></section>`:''}
${n?`<section class="rq"><h2>Ripasso libero</h2>${c?`<p>Ne avevi uno a metà: ${c===1?'manca un esercizio':'mancano '+c+' esercizi'}.</p><button class="b1" type="button" data-ril="riprendi">Riprendi</button><p style="margin-top:18px">Oppure ricomincia.</p>`:''}<fieldset class="sce2"><legend>Che cosa vuoi ripassare?</legend>${Object.entries(TIPI).map(([k,v])=>`<button type="button" data-rt="${k}" aria-pressed="${k===tipoRip()}">${v[0]}</button>`).join('')}</fieldset><button class="${og||c?'b2':'b1'}" type="button" data-ril="">${n} esercizi da ${un.length===1?'un’unità':un.length+' unità'}</button><p class="p t">Più strada fai, più il ripasso si allunga, fino a 30.</p></section>`:''}
${un.length?`<section class="rq"><h2>Una sola unità</h2><ul>${un.map(u=>{const k=chiaviUnita(u),id=ids[u],m=CORSO().unita[id]||{},f=finita(u);return `<li><button class="al ${f?'ok':''}" type="button" data-ril="${u}"><span class="n">${f?ic('ok'):u+1}</span><span>${esc(m.titolo||id)}<small>Unità ${u+1}, ${f?(P.saltate[id]?'superata con la prova':'finita'):`${k.length} ${k.length===1?'esercizio':'esercizi'} da ripassare`}</small></span>${ic('av')}</button></li>`}).join('')}</ul></section>`:''}`}<p id="avr" class="p t" role="status"></p></div>`;
}
async function apriLibero(q0,da_){
  if(q0==='riprendi'){await riapri({s:'RIL'});return}
  let un=unitaRipasso();
  if(q0!==''&&q0!=null)un=un.filter(u=>u===+q0);
  const chiavi=un.flatMap(u=>chiaviUnita(u));
  if(!chiavi.length){mostraAvviso('Prima fai qualche esercizio: poi qui trovi il ripasso.');return}
  const giro=(P.sal.ril=(P.sal.ril||0)+1),tot=chiavi.length,n=Math.min(lungaRip(un.length,tot),tot),f=TIPI[tipoRip()][1];
  /* per tipo si guardano al massimo otto unità alla volta, così si scarica poco */
  let scelte=mescola(chiavi,giro*13+7);if(f){const us=[...new Set(scelte.map(chiaveUnita))].slice(0,8);scelte=scelte.filter(k=>us.includes(chiaveUnita(k)))}else scelte=scelte.slice(0,n);
  try{
    let items=await risolviItems(scelte);
    if(f&&items.length){items=items.filter(z=>f(z.ex)).slice(0,n);if(!items.length){mostraAvviso('Di questo tipo non hai ancora esercizi: prova con Tutto.');return}}
    if(!items.length){mostraAvviso('Gli esercizi di questo ripasso non si sono caricati. Riprova tra poco.');return}
    apriEsercizi({id:'RIL',mode:'ripasso',items,da:da_});
  }catch(e){mostraAvviso('Il ripasso non si è caricato. Riprova tra poco.')}
}
function sezSub(id,s){
  const m=CORSO().unita[id]||{},k=s.k;
  if(k==='voc')return m.v+' parole';
  if(/^p\d/.test(k))return m.p[+k.slice(1)][2]+' parole';
  if(k==='lez')return 'Ascolta e capisci';
  if(k==='lett')return 'Un testo intero';
  if(k==='scritta')return 'Scrivi in coreano';
  if(k==='livello'){const p=P.esami[ultimaDi(id)];return p?'Ultimo esito '+p.punti+'/'+p.tot:'Venti domande'}
  if(k==='prova'){const p=P.prove[id];return p?'Ultimo esito '+p.punti+'/'+p.tot:'Si passa con il 70%'}
  return s.br?s.br[0].toUpperCase()+s.br.slice(1):'';
}
const lasciata=(id,k)=>!!leggiJSON(CHIAVE_QUI,{})[k==='livello'?'esame:'+ultimaDi(id):id+':'+k];
function TV(i){
  const id=tuttiIds()[i],l=luogoDi(id)||{},L=SEZ(id).map(s=>({...s,sub:lasciata(id,s.k)?'Lasciata a metà':sezSub(id,s),ok:!!P.sez[id+':'+s.k]}));
  L.push({k:'',t:'Cartolina',g:finita(i)?'cart':'chiuso',sub:l.it||'',ok:finita(i),cart:i});
  return L;
}
const pross=()=>TV(P.v).find(t=>!t.ok&&t.cart==null);
const cta=t=>(lasciata(tuttiIds()[P.v],t.k)?'Riprendi: ':'Comincia: ')+(t.br&&t.k[0]==='g'?t.br:t.t);
/* il sentiero si apre dove sei arrivato */
function portaOra(dolce){const n=$('.nd.ora button');if(!n||vista==='rip'||M.ape)return;const b=n.getBoundingClientRect(),y=b.top+scrollY-innerHeight*.38;if(b.top>90&&b.bottom<innerHeight-190)return;scrollTo({top:Math.max(0,y),behavior:dolce&&!fermo()?'smooth':'instant'})}
function via(){
  const l=TV(P.v),n=l.findIndex(t=>!t.ok);
  return `<div class="via" id="via"><svg aria-hidden="true"><path id="v0"/><path id="v1"/><path id="v3"/></svg>`+
    l.map((t,i)=>`<div class="nd ${t.cart!=null?'ca':''} ${t.ok?'ok':i===n?'ora':''} ${XX(i)>0?'sx':'dx'}" style="--x:${XX(i)}px;--r:${(i>>1)+1};--c:${(i>>1)%2?2-i%2:1+i%2}">`+
      `<button ${t.cart!=null?`data-nota="${t.cart}"`:`data-s="${t.k}"`} aria-label="${esc(t.t)}: ${esc(t.sub)}${t.ok?', completata':t.l?', '+t.l:''}">${t.l&&!t.ok?`<span class="nk n${t.l.length}" lang="ko" aria-hidden="true">${t.l}</span>`:ic(t.ok&&t.cart==null?'ok':t.g)}</button>`+
      `<div class="et" aria-hidden="true"><b>${esc(t.t)}</b><span>${esc(t.sub)}</span></div></div>`).join('')+
    `<span id="seg" aria-hidden="true">${n>=0?KKAEBI.volto():''}</span></div>`;
}
function dopoRiva(){
  const ids=tuttiIds(),v=P.v,idn=ids[v+1],f=finita(v);
  if(!idn)return `<div id="acqua"></div><div id="terra"><p class="t">${esc((luogoDi(ids[v])||{}).it||'')}</p><h2>La strada finisce qui</h2><p>${ids.length} luoghi, da Seul fino a qui. Dalla mappa torni dove vuoi.</p><button class="${f?'b1':'b2'}" data-lib="4" style="width:100%;margin-top:20px">Apri il libretto</button></div>`;
  const l=luogoDi(idn)||{},m=CORSO().unita[idn]||{};
  return `<div id="acqua"></div><div id="terra"><button id="pros" data-oltre aria-label="Unità ${v+2}, ${esc(m.titolo||'')}, sulla mappa">${v+2}</button><p class="t">Prossima fermata, ${esc(l.it||'')}</p><h2>${esc(m.titolo||idn)}</h2><p>${esc(m.sottotitolo||'')}</p><button class="${f?'b1':'b2'}" data-passa style="width:100%;margin-top:20px">Passa alla prossima</button></div>`;
}
/* il pulsante principale, nella barra in basso: si vede «Comincia» o «Riprendi», chi ascolta sente anche la tappa */
const vai=()=>{const p=pross();return p?`<button type="button" class="b1" data-s="${p.k}" data-cta aria-label="${esc(cta(p))}">${cta(p).split(':')[0]}</button>`:P.v<tuttiIds().length-1?'<button type="button" class="b1" data-passa>Passa alla prossima</button>':''};
const logo='<span class="mk"><i>a</i>sva<i>k</i>orean.</span>';
const PAL={A1:['#dcebf5','#cfe2ef','#bcd6e8','#a8c8de','#95b9d2'],A2:['#ddf0ea','#c8e6dc','#b0d8cb','#98c8b8','#82b8a6'],B1:['#fdf0d8','#f7e3bd','#eed3a0','#e2c184','#d4b06d'],B2:['#e7e0f5','#d9cff0','#c9bce6','#b8a8db','#a691cf'],C1:['#fae5e3','#f3d2cf','#e9bfbb','#dfaba6','#d3948e']};
const mixHex=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
let oss=null,unitaVista='';
function finale(){
  const g=$('#tab');if(oss){oss.disconnect();oss=null}g.classList.remove('via1');
  const a=$('#acqua');if(!g||!a||vista==='rip'||!('IntersectionObserver' in window))return;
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
        const l=luogoDi(tuttiIds()[P.v])||{id:'a0'},te=$('#casa .te p:last-child').getBoundingClientRect();
        p.innerHTML=DISEGNI.sfondo(l,W,H,{m:MEZ[P.v]||'t',or:Math.round(te.bottom-r.top)+50,yb:Math.round(fe.top-r.top),yt:Math.round(ti.top-r.top)-16,px:Math.round(b.left+b.width/2-r.left),occ:$$('#via .nd button,#via .et').map(n=>{const q=n.getBoundingClientRect();return [q.left-r.left-4,q.top-r.top-4,q.right-r.left+4,q.bottom-r.top+4]})},scuro());
      }
    }
  }
  const f=$('#sf');
  if(f&&window.DISEGNI){
    const W=Math.max(320,innerWidth),lv=(livelloDi(tuttiIds()[P.v])||{id:'A1'}).id,pal=PAL[lv]||PAL.A1;
    f.setAttribute('viewBox',`0 0 ${W} 190`);
    f.innerHTML=DISEGNI.colline(W,190,scuro()?pal.map(c=>mixHex(c,'#0f1b28',.82)):pal);
  }
}
function filo(app){
  const v=$('#via');if(!v||vista==='rip')return;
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
/* a ogni livello il suo colore: A1 verde, A2 blu, B1 viola, B2 rosa, C1 arancio */
const COL=[['#1f7a4d','#6fcf97'],['#1d6fa5','#7dbbe2'],['#7a4fb5','#b99ae8'],['#b83c66','#f08cab'],['#a94f0e','#f0a052']];
function casa(k){
  const ids=tuttiIds(),v=Math.min(P.v,ids.length-1);P.v=v;
  const id=ids[v],u=(window.UNITA&&UNITA[id])||CORSO().unita[id]||{},l=luogoDi(id)||{};
  unitaVista=(window.UNITA&&UNITA[id])?id:'';
  $('#casa').innerHTML=`<div class="fio f-riva${SCENE.buio(l)?' notte':''}"><svg id="pae" aria-hidden="true"></svg><div class="tra"><div class="in1"><div class="barra">${logo}<button class="tondo" type="button" data-lib aria-label="Il tuo libretto">${ic('libretto')}</button><button class="tondo" type="button" data-guida aria-label="Guida e impostazioni">${ic('ruota')}</button></div><div class="te"><p class="te-l"><b>${livelloDi(id).id}</b>Unità ${v+1} di ${ids.length}, ${esc(l.it||'')}</p><h1>${esc(u.titolo||id)}</h1><p><span lang="ko">${esc(u.titoloKo||'')}</span>${' · '+esc(LG.rom(u.titoloKo||''))}</p></div>${fascia()}${via()}</div></div><section id="fine" aria-label="Dopo questa unità">${dopoRiva()}<p id="av" class="p t" role="status" style="text-align:center;min-height:24px;margin:12px 20px 0"></p></section></div>`;
  $('#casa').style.setProperty('--lv',`var(--l${Math.max(0,CORSO().livelli.findIndex(x=>x.unita.includes(id)))})`);
  document.title=(u.titolo||'Coreano')+' · asvakorean.';
  barraGiu();
  if(vista==='rip'){ripV();return}
  dipingi();filo(!!k);finale();
  if(!unitaVista)caricaUnita(id).then(u2=>{if(u2&&!S&&$('#ov').hidden&&!M.ape&&P.v===v&&unitaVista!==id)casa()}).catch(()=>{});
}
/* ---------- cartolina ---------- */
function nota(i,fine){
  const ids=tuttiIds(),id=ids[i];if(!id)return;
  const l=luogoDi(id),u=CORSO().unita[id]||{},g=P.cartoline[id];
  if(!l||!g)return;
  const dl=$('#cd'),qui=fine||(i===P.v&&finita(i));
  $('#cdi').innerHTML=`<article class="nota ${fine?'nuova':''}"><div class="fot">${DISEGNI.paesaggio(l)}${DISEGNI.timbro(l,i+1)}</div><p class="t">Unità ${i+1}, ${esc(l.it)}</p><h2 tabindex="-1">Cartolina da ${esc(l.it)}</h2><p class="tx">${esc(l.testo||'')}</p>${l.scheda?`<button type="button" class="b2 st-f" data-extra="cultura" data-punto="${l.scheda}">Approfondisci</button>`:''}<p class="par"><b lang="ko">${esc(l.ko||'')}</b><span>${esc(u.titolo||'')}</span></p><p class="fo">Raccolta il ${dataBreve(g)}.</p>${fine?'<div id="cdl"></div>':''}<div class="sbo">${qui&&i<ids.length-1?`<button class="b2" data-chc>Resta qui</button><button class="b1" data-passa>Passa alla prossima</button>`:`<button class="b2" data-nota="${i-1}" ${i<=0?'disabled':''} aria-label="Cartolina precedente">${ic('ind')}</button><button class="b1" data-chc>Chiudi</button><button class="b2" data-nota="${i+1}" ${i>=ids.length-1||!P.cartoline[ids[i+1]]?'disabled':''} aria-label="Cartolina successiva">${ic('av')}</button>`}</div></article>`;
  if(fine)conLibretto().then(()=>{const q=$('#cdl'),f=LIBRETTO.fresco(perLib(),i);if(q)q.innerHTML=`<button type="button" class="lb-n" data-lib="${f.l}">${f.svg}<span><b>Un timbro nel tuo libretto</b><small>Livello ${f.k}, ${f.n} su ${f.tot}</small></span>${ic('av')}</button>`}).catch(()=>{});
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
  vaiA(v+1,1);
}
/* cambia unità: se si va in un’unità più avanti senza quelle in mezzo, si resta in guardia (P.da) */
const cambia=(u,sul)=>{const n=tuttiIds().length;u=Math.max(0,Math.min(n-1,u));const b=base(),da=(u===b||(sul&&u>=b))?null:b;P.v=u;P.da=da;salvaPSubito();casa();scrollTo(0,0)};
const fuocoTitolo=()=>{if(M.ape)return;const h=$('.te h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
function vaiA(u,sul){raggiVia(1);return M.viaggia(P.v,u,()=>cambia(u,sul)).then(fuocoTitolo)}
/* ---------- libretto di viaggio: timbri, frasi, prove, attestato. Si scarica quando si apre ---------- */
const conLibretto=()=>window.LIBRETTO?Promise.resolve():caricaScript('libretto.js?v='+VER);
const chiudiD=()=>{for(const k of['#cd','#dl'])if($(k).open)$(k).close()};
/* dal ripasso si torna prima al sentiero */
const dalSentiero=f=>{chiudiD();if(vista!=='rip'||M.ape){f();return}addEventListener('popstate',()=>setTimeout(f),{once:true});history.back()};
let perL=null;
const perLib=()=>perL??=(()=>{const ids=tuttiIds();return{...attrezzi(),strumenti:conStrumenti,get s(){return P},salva:salvaP,scuro,col:COL,un:UN,finita,data:i=>P.cartoline[ids[i]],
  livelli:CORSO().livelli.map(l=>[ids.indexOf(l.unita[0]),ids.indexOf(l.unita.at(-1))]),
  ultima:k=>{const p=P.esami[k];return p?Math.round(p.punti/p.tot*100):null},
  kkaebi:KKAEBI.intero('f').replace(/<g fill="#f6c64f">.*?<\/g>/s,'').replace(/^<svg[^>]*>|<\/svg>$/g,''),strada:M.strada,
  vai:i=>dalSentiero(()=>{if(i===P.v)portaOra(1);else vaiA(i)}),prova:k=>dalSentiero(()=>apriEsame(k))}})();
async function libretto(v){
  try{await conLibretto();if($('#cd').open)$('#cd').close();await LIBRETTO.apri(perLib(),v)}catch(e){mostraAvviso('Il libretto non si è caricato. Controlla la connessione e riprova.')}
}
/* ---------- mappa del viaggio: la Corea del Sud, un luogo per unità ---------- */
function tess2(i){
  const ids=tuttiIds(),id=ids[i],l=luogoDi(id)||{it:''};
  if(finita(i))return `<button class="mcar" data-nota="${i}"><span class="mi">${DISEGNI.paesaggio(l)}</span><span><small>Cartolina</small>${esc(l.it||'')}</span>${ic('av')}</button>`;
  return `<p class="mcar ch0"><span class="mi">${ic('chiuso')}</span><span><small>Cartolina</small>Arriva a fine unità</span></p>`;
}
/* titolo, titolo coreano, argomento, luogo */
const UN=tuttiIds().map(id=>{const m=CORSO().unita[id],l=luogoDi(id)||{};return[m.titolo,m.titoloKo,m.sottotitolo,l.it,l.x,l.y,l.ko]});
const M=(()=>{
  let ape=0,da=null,W=0,H=0,D=1,Dm=2,cam={x:470,y:620,k:1},sel={t:'u',i:0},ani=0,vel=null,giu=new Map,mos=0,tick=0,posaT=0,qui=[],cv=null,cx=null;
  let vg=null,rg=null;
  const el=()=>$('#mp'),ids=()=>tuttiIds(),luogo=i=>luogoDi(ids()[i])||{x:470,y:620,it:''},pos=i=>{const l=luogo(i);return[l.x,l.y]};
  const LIV=CORSO().livelli.reduce((o,l)=>{const a=o.length?o.at(-1)[1]:0;o.push([a,a+l.unita.length]);return o},[]),KMAX=3.2,SM=28,TU=Object.values(LUOGHI().elenco),SB=[Math.min(...TU.map(l=>l.x)),Math.min(...TU.map(l=>l.y)),Math.max(...TU.map(l=>l.x)),Math.max(...TU.map(l=>l.y))];
  /* tutti i luoghi stanno in SB; da lontano, se la vista è più larga del Paese, la carta si centra sul Paese */
  const assesta=c=>{const k=tieniK(c.k),w=W/2/k,h=H/2/k;let x=c.x,y=c.y;if(k<=1.6&&2*w>SB[2]-SB[0]+2*SM)x=(SB[0]+SB[2])/2;if(k<=1.6&&2*h>SB[3]-SB[1]+2*SM)y=(SB[1]+SB[3])/2;return{x:Math.min(840,Math.max(40,x)),y:Math.min(1100,Math.max(200,y)),k}};
  /* i riquadri: un foglio intero leggero (FX,FY,FW,FH in unità della mappa), poi riquadri medi e di dettaglio; si scaricano solo quando si vedono */
  const FX=40,FY=200,FW=2000,FH=2250;
  const TX={m:[512,new Set("0_0 0_1 1_0 1_1".split(' '))],v:[153.6,new Set("0_2 1_2 1_3 1_4 1_5 1_6 2_2 2_3 2_4 2_5 2_6 3_1 3_2 3_3 3_4 3_5 4_2 4_3 4_4 5_2 5_3".split(' '))]},img=new Map,TS=n=>n?'s':'c';
  const P2=(x,y)=>[(x-cam.x)*cam.k+W/2,(y-cam.y)*cam.k+H/2];
  const KMIN=()=>Math.min(W/430,H/950),tieniK=k=>Math.min(KMAX,Math.max(KMIN(),k));
  function tele(){cv=$('#mcv');cx=cv.getContext('2d')}
  function pezzo(n){let o=img.get(n);if(!o){o=new Image;o.decoding='async';o.src='mappa/'+n+'.webp?v='+VER;o.pronto=0;o.decode().then(()=>{o.pronto=1;if(ape)chiedi()},()=>img.delete(n));img.set(n,o);if(img.size>40)for(const[k]of img){if(!k.endsWith('-0')&&k!==n){img.delete(k);if(img.size<=30)break}}}else if(!n.endsWith('-0')){img.delete(n);img.set(n,o)}return o.pronto?o:null}
  /* ogni punto dello schermo si dipinge una volta sola: dove manca il riquadro si ritaglia il foglio intero */
  function strato(l,t,soloVivi){const[L,s]=TX[l],k=cam.k,x0=cam.x-W/2/k,y0=cam.y-H/2/k,x1=x0+W/k,y1=y0+H/k,g=[];let tutti=1;for(let i=Math.floor(x0/L);i*L<x1;i++)for(let j=Math.floor(y0/L);j*L<y1;j++){const c=s.has(i+'_'+j),o=c&&pezzo(`m${t}-${l}${i+'_'+j}`);if(c&&!o)tutti=0;if(o||!soloVivi)g.push([o,i*L,j*L,L])}return[g,tutti]}
  const foglio=(z,x,y,w,h)=>{const a=Math.max(x,FX),b=Math.max(y,FY),c=Math.min(x+w,FX+FW)-a,d=Math.min(y+h,FY+FH)-b;if(!z||c<=0||d<=0)return;const[X,Y]=P2(a,b),k=cam.k;cx.drawImage(z,(a-FX)*.4,(b-FY)*.4,c*.4,d*.4,X,Y,c*k+.6,d*k+.6)};
  /* ogni riquadro si ferma ai bordi del foglio intero */
  const posa=(z,[o,x,y,L])=>{const k=cam.k,X=Math.max(x,FX),Y=Math.max(y,FY),E=Math.min(x+L,FX+FW),G=Math.min(y+L,FY+FH),vx=Math.max(X,cam.x-W/2/k),vy=Math.max(Y,cam.y-H/2/k),w=Math.min(E,cam.x+(W-W/2)/k)-vx,h=Math.min(G,cam.y+(H-H/2)/k)-vy;if(w<=0||h<=0)return;if(!o)return foglio(z,vx,vy,w,h);const[a,b]=P2(vx,vy),q=768/L;cx.drawImage(o,(vx-x)*q,(vy-y)*q,w*q,h*q,a,b,w*k+.6,h*k+.6)};
  /* icone e scritte pronte, da non ricalcolare a ogni fotogramma */
  const icp={},segno=n=>icp[n]??=(()=>{const g=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+IC[n]+'</svg>','image/svg+xml'),p=new Path2D,a=(e,k)=>+e.getAttribute(k);for(const e of g.documentElement.children){if(e.tagName==='path')p.addPath(new Path2D(e.getAttribute('d')));else if(e.tagName==='circle'){p.moveTo(a(e,'cx')+a(e,'r'),a(e,'cy'));p.arc(a(e,'cx'),a(e,'cy'),a(e,'r'),0,7)}else p.roundRect(a(e,'x'),a(e,'y'),a(e,'width'),a(e,'height'),a(e,'rx'))}return p})();
  const icona=(n,x,y,l,c)=>{cx.save();cx.translate(x-l/2,y-l/2);cx.scale(l/24,l/24);cx.strokeStyle=c;cx.lineWidth=2.2;cx.lineCap=cx.lineJoin='round';cx.stroke(segno(n));cx.restore()};
  let scr=new Map,scrK='';function scritta(i,n){const kk=n+'|'+D;if(kk!==scrK){scr.clear();scrK=kk}let o=scr.get(i);if(!o){const c=document.createElement('canvas'),q=c.getContext('2d'),u=UN[i],A='700 14px Nunito,system-ui',B='600 12.5px Nunito,system-ui';q.font=A;let w=q.measureText(u[0]).width;q.font=B;w=Math.ceil(Math.max(w,q.measureText(u[3]).width))+8;c.width=w*D;c.height=38*D;q.scale(D,D);q.lineJoin='round';q.lineWidth=4;q.strokeStyle=n?'#0f2030d9':'#ffffffd9';q.font=A;q.strokeText(u[0],4,15);q.font=B;q.strokeText(u[3],4,30);q.font=A;q.fillStyle=n?'#eaf2f7':'#17293a';q.fillText(u[0],4,15);q.font=B;q.fillStyle=n?'#b5c7d4':'#3f5668';q.fillText(u[3],4,30);scr.set(i,o={c,w})}return o}
  const qd=(x,y,l,r,c)=>{cx.fillStyle='#0e2a4238';cx.beginPath();cx.arc(x,y+1.8,r+.5,0,7);cx.fill();cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()};
  /* ---- la carta: percorsi, reticolo, nomi e scala, disegnati sopra i riquadri ---- */
  const geo=(lo,la)=>{const l=(lo-127.5)*Math.PI/180,p=la*Math.PI/180;return[420+6892.967*Math.atanh(Math.cos(p)*Math.sin(l)),4947.07-6892.967*Math.atan2(Math.tan(p),Math.cos(l))]};
  const leggiL=t=>{const n=t.split(' ').map(Number),p=[[n[0],n[1]]];for(let i=2;i<n.length;i+=2){const q=p.at(-1);p.push([q[0]+n[i],q[1]+n[i+1]])}return p};
  let rot_;const ROT=()=>rot_??=VIAG.split('|').map((t,i)=>{const p=leggiL(t).map(q=>[q[0]/2,q[1]/2]),d=new Path2D,cu=[0];p[0]=pos(i);p[p.length-1]=pos(i+1);d.moveTo(...p[0]);for(let j=1;j<p.length-1;j++)d.quadraticCurveTo(...p[j],(p[j][0]+p[j+1][0])/2,(p[j][1]+p[j+1][1])/2);d.lineTo(...p.at(-1));for(let j=1;j<p.length;j++)cu.push(cu[j-1]+Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]));const X=p.map(q=>q[0]),Y=p.map(q=>q[1]);return{d,b:[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)],p,c:cu,l:cu.at(-1)}});
  /* il viaggio fra due luoghi: si segue il sentiero, o si vola se il salto è lungo o c’è un aereo */
  const sulTratto=(o,d)=>{let j=1;while(j<o.c.length-1&&o.c[j]<d)j++;const a=o.p[j-1],b=o.p[j],u=(d-o.c[j-1])/(o.c[j]-o.c[j-1]||1);return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]};
  const lungo=(v,t)=>{if(!v.arco){const s=ROT()[Math.min(v.a,v.b)];return sulTratto(s,(v.a<v.b?t:1-t)*s.l)}const u=1-t,A=pos(v.a),B=pos(v.b);return[0,1].map(i=>u*u*A[i]+2*u*t*v.c[i]+t*t*B[i])};
  const pronti=pts=>{const t=TS(scuro()),ns=new Set([`m${t}-0`]);(pts||[]).forEach(([px,py])=>{const i=Math.floor(px/512),j=Math.floor(py/512);if(TX.m[1].has(i+'_'+j))ns.add(`m${t}-m${i}_${j}`)});return Promise.all([...ns].map(n=>new Promise(ok=>{pezzo(n);const z=img.get(n);if(!z||z.pronto)return ok();z.decode().then(ok,ok);setTimeout(ok,450)})))};
  const inMappa=()=>cx.setTransform(D*cam.k,0,0,D*cam.k,D*(W/2-cam.x*cam.k),D*(H/2-cam.y*cam.k));
  /* come sulle carte vere: traversine per il treno, linea piena per la corriera. Ambra dove si è già passati; i voli non si disegnano */
  function percorso(k,fin,n){const x0=cam.x-W/2/k,y0=cam.y-H/2/k,x1=x0+W/k,y1=y0+H/k,w=Math.min(4.6,2+k*.85)/k,px=1/k,L=ROT().map((o,i)=>({...o,i,m:MEZ[i]})).filter(o=>o.m!=='a'&&o.b[2]>x0&&o.b[0]<x1&&o.b[3]>y0&&o.b[1]<y1),cl=i=>COL[Math.max(0,LIV.findIndex(([a,b])=>i>=a&&i<b))][n?1:0],or=n?'#0f1a23':'#fff';cx.save();inMappa();cx.lineCap=cx.lineJoin='round';cx.globalAlpha=.92;
    L.sort((p,q)=>(p.i<fin)-(q.i<fin));
    for(const o of L){cx.strokeStyle=or;cx.lineWidth=w+3.4*px;cx.stroke(o.d)}
    for(const o of L){/* ogni tratto ha il colore del livello a cui porta; più tenue dove non si è ancora passati */cx.strokeStyle=cl(o.i+1);cx.globalAlpha=o.i<fin?1:.5;cx.lineWidth=w;cx.stroke(o.d);cx.globalAlpha=.92;if(o.m==='t'){cx.strokeStyle=or;cx.lineWidth=w*.42;cx.lineCap='butt';cx.setLineDash([5*px,5*px]);cx.stroke(o.d);cx.setLineDash([]);cx.lineCap='round'}}
    if(vg&&!vg.arco&&vg.b>vg.q){const o=ROT()[vg.a];cx.strokeStyle=cl(vg.a+1);cx.globalAlpha=1;cx.lineWidth=w*1.15;cx.setLineDash([o.l*Math.min(1,vg.t),1e6]);cx.stroke(o.d);cx.setLineDash([])}
    cx.restore();cx.setTransform(D,0,0,D,0,0)}
  /* paralleli e meridiani, con i gradi sul bordo */
  let ret_;const RET=()=>ret_??=(()=>{const o=[];const f=(g,v,t)=>{const p=[];if(g==='p')for(let l=121;l<=135;l+=1)p.push(geo(l,v));else for(let l=32;l<=40;l+=1)p.push(geo(v,l));const d=new Path2D;p.forEach((q,i)=>i?d.lineTo(...q):d.moveTo(...q));o.push({g,v,t,p,d})};for(let v=34;v<=38;v+=2)f('p',v,v+'°');for(let v=126;v<=130;v+=2)f('m',v,v+'°');return o})();
  function reticolo(k,n){cx.save();inMappa();const ink=n?'#8fc0df':'#2f6a8c';for(const o of RET()){cx.strokeStyle=ink;cx.globalAlpha=n?.2:.26;cx.lineWidth=1/k;cx.stroke(o.d)}cx.restore();cx.setTransform(D,0,0,D,0,0);
    cx.globalAlpha=.8;cx.fillStyle=ink;cx.font='600 12px Nunito,system-ui';cx.textBaseline='alphabetic';const lib=(x,y)=>!(y<58&&(Math.abs(x-W/2)<140||x>W-126))&&!(x>W-70&&y<232)&&!(x>W-110&&y>H-264)&&!(x<130&&y>H-52);for(const o of RET()){const q=o.p.map(a=>P2(...a));for(let i=1;i<q.length;i++){const[a,b]=q[i-1],[e,f]=q[i];if(o.g==='p'&&a<=7&&e>7){const yy=b+(f-b)*(7-a)/(e-a)-4;if(lib(7,yy)){cx.textAlign='left';cx.fillText(o.t,7,yy)}}if(o.g==='m'&&(b-74)*(f-74)<0&&a>-20&&a<W+20){const xx=a+(e-a)*(74-b)/(f-b)+4;if(lib(xx,74)){cx.textAlign='left';cx.fillText(o.t,xx,74)}}}}cx.globalAlpha=1}
  /* nomi geografici: nome, longitudine, latitudine, tipo, zoom minimo, metri */
  const NG=[['MAR GIALLO',124.9,36.1,'m',0],['MAR ORIENTALE',130.7,36.9,'m',0],['STRETTO DI COREA',128.2,34.0,'m',.7],['COREA DEL NORD',126.9,39.4,'s',0],['GIAPPONE',132.6,34.5,'s',0],['CINA',122.1,36.8,'s',.5],['Monti Taebaek',128.8,37.45,'r',1.2],['Monti Sobaek',127.95,36.6,'r',1.3],['Monte Seorak',128.465,38.12,'p',1.3,1708],['Hallasan',126.55,33.36,'p',1.4,1947],['Monte Jiri',127.73,35.33,'p',1.5,1915],['Han',127.72,37.42,'f',1.9],['Nakdong',128.55,35.6,'f',1.9]];
  let ng_;function nomi(k,n,oc){ng_??=NG.map(o=>({n:o[0],q:geo(o[1],o[2]),t:o[3],a:o[4],h:o[5]}));const ST={m:['italic 600 ',15,n?'#7fb2d0':'#2f7196',3],s:['700 ',15,n?'#8798a4':'#8a8f8c',5],r:['italic 600 ',13.5,n?'#d8c39a':'#80613a',1.5],f:['italic 600 ',12.5,n?'#9fd0ea':'#23688f',0],p:['600 ',12.5,n?'#e6dcc8':'#5b4630',0]},al=n?'#101c26':'#fffdf6';
    cx.textBaseline='middle';cx.lineJoin='round';for(const o of ng_){if(k<o.a)continue;const[x,y]=P2(...o.q);if(x<-80||y<-20||x>W+80||y>H+20)continue;const[b,g,c,sp]=ST[o.t],z=o.t==='m'||o.t==='s'?Math.min(20,g*(.85+k*.16)):g,tx=o.h?`${o.n} ${o.h}`:o.n;cx.font=b+z+'px Nunito,system-ui';cx.letterSpacing=sp+'px';o.w??={};const w=o.w[Math.round(z*4)]??=cx.measureText(tx).width,l=o.t==='p'?x+7:x-w/2,R=[l-3-(o.t==='p'?14:0),y-z*.62,w+6+(o.t==='p'?14:0),z*1.24];if(R[0]<4||R[1]<4||R[0]+R[2]>W-4||R[1]+R[3]>H-4||oc.some(q=>!(R[0]>q[0]+q[2]||R[0]+R[2]<q[0]||R[1]>q[1]+q[3]||R[1]+R[3]<q[1])))continue;oc.push(R);cx.textAlign='left';
      if(o.t==='p'){cx.fillStyle=c;cx.strokeStyle=al;cx.lineWidth=2.5;cx.beginPath();cx.moveTo(x-6,y+4);cx.lineTo(x,y-6);cx.lineTo(x+6,y+4);cx.closePath();cx.stroke();cx.fill()}
      if(o.t!=='m'&&o.t!=='s'){cx.strokeStyle=al;cx.globalAlpha=.8;cx.lineWidth=3;cx.strokeText(tx,l,y);cx.globalAlpha=1}cx.fillStyle=c;cx.globalAlpha=o.t==='m'?.8:1;cx.fillText(tx,l,y);cx.globalAlpha=1}cx.letterSpacing='0px';scalaKm(k,n)}
  /* la scala, come in fondo a ogni carta: una unità della mappa vale 0,924 km */
  function scalaKm(k,n){const km=[10,20,50,100,200].filter(v=>v/.924*k<=96).pop()||10,l=km/.924*k,x=16,y=H-22,c=n?'#dbe8f0':'#17293a';cx.lineCap='butt';for(const[a,w]of[[n?'#101c26':'#fff',5],[c,2]]){cx.strokeStyle=a;cx.lineWidth=w;cx.beginPath();cx.moveTo(x,y-5);cx.lineTo(x,y);cx.lineTo(x+l,y);cx.lineTo(x+l,y-5);cx.stroke()}cx.font='700 12px Nunito,system-ui';cx.textAlign='center';cx.textBaseline='alphabetic';cx.lineWidth=3;cx.strokeStyle=n?'#101c26':'#fff';cx.strokeText(km+' km',x+l/2,y-6);cx.fillStyle=c;cx.fillText(km+' km',x+l/2,y-6)}
  function disegna(){const n=scuro(),t=TS(n),k=cam.k,q=k*D,C=n?{m:'#17384f',s:'#22384c',ink:'#eaf2f7',fj:'#7dbbe2',su:'#0f1a23',pi:'#6fc8b2'}:{m:'#bfdfec',s:'#fff',ink:'#17293a',fj:'#1d5c88',su:'#fff',pi:'#267060'};
    cx.setTransform(D,0,0,D,0,0);const z=pezzo(`m${t}-0`),k0=cam.k,fx=cam.x-W/2/k0,fy=cam.y-H/2/k0;if(!z||fx<FX||fy<FY||fx+W/k0>FX+FW||fy+H/k0>FY+FH){cx.fillStyle=C.m;cx.fillRect(0,0,W,H)}
    if(q<=.7)foglio(z,fx,fy,W/k0,H/k0);else{const v=q>2.2&&strato('v',t);if(v&&v[1]&&v[0].every(o=>o[0]))v[0].forEach(o=>posa(z,o));else{strato('m',t)[0].forEach(o=>posa(z,o));if(v)strato('v',t,1)[0].forEach(o=>posa(z,o))}}
    /* dove il foglio finisce, la terra sfuma nel mare */
    {const o=C.m+'00',f=90*k,b=(x0,y0,x1,y1,rx,ry,rw,rh)=>{const g=cx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,C.m);g.addColorStop(.12,C.m);g.addColorStop(1,o);cx.fillStyle=g;cx.fillRect(rx,ry,rw,rh)},[X0,Y0]=P2(FX,FY),[X1,Y1]=P2(FX+FW,FY+FH);if(X0>-f)b(X0,0,X0+f,0,X0-2,0,f+2,H);if(X1<W+f)b(X1,0,X1-f,0,X1-f,0,f+2,H);if(Y0>-f)b(0,Y0,0,Y0+f,0,Y0-2,W,f+2);if(Y1<H+f)b(0,Y1,0,Y1-f,0,Y1-f,W,f+2)}
    reticolo(k,n);
    cx.lineCap=cx.lineJoin='round';percorso(k,vg?vg.q:P.v,n);if(vg)vg.e=P2(...lungo(vg,vg.t));
    /* luoghi: da lontano i punti sono più piccoli, perché le città vicine non si coprano */const d=k<.5?Math.max(10,k*34):Math.min(34,12+k*10),oc=[],dentro=(x,y)=>x>-60&&y>-60&&x<W+60&&y<H+60;qui=[];cx.textAlign='center';cx.textBaseline='middle';
    for(let i=0;i<ids().length;i++){const[x,y]=P2(...pos(i));if(!dentro(x,y))continue;const se=sel.i===i,l=se?Math.max(d,20):d;oc.push([x-l/2,y-l/2,l,l,i]);qui.push(['u'+i,x,y]);if(se){cx.fillStyle='#eaa53c';cx.beginPath();cx.arc(x,y,l/2+7,0,7);cx.fill();cx.fillStyle=n?'#0f1b28':'#fff';cx.beginPath();cx.arc(x,y,l/2+3,0,7);cx.fill()}const cv_=COL[LIV.findIndex(([a,b])=>i>=a&&i<b)][n?1:0],pie=finita(i)||i===P.v;qd(x,y,l,l/2,pie?cv_:C.s);if(!pie){cx.strokeStyle=cv_;cx.lineWidth=Math.max(1.6,l*.09);cx.beginPath();cx.arc(x,y,l/2-cx.lineWidth/2,0,7);cx.stroke()}if(k>=.72||se){if(finita(i))icona('ok',x,y,l*.5,C.su);else{cx.font='700 '+Math.min(14,l*.56)+'px Nunito,system-ui';cx.fillStyle=i===P.v?C.su:cv_;cx.fillText(i+1,x,y+1)}}}
    /* riquadri dei comandi sopra la mappa e tracciato: le scritte non ci finiscono sotto */
    const ov=[[Math.max(0,W/2-130),0,Math.min(W,W/2+130),62],[W-116,0,W,62],[W-64,62,W,222],[W-104,H-240,W,H],W>=900?[W-156,H-56,W-24,H-14]:[10,H-46,116,H-8]];
    ov.forEach(q=>oc.push([q[0],q[1],q[2]-q[0],q[3]-q[1],-2]));
    /* il tracciato non occupa i nomi, ma vicino a un luogo le strade si riuniscono: lì il nome può starci, con il suo alone */
    for(const o of ROT())for(let j=1;j<o.p.length;j++){const[a,b]=P2(...o.p[j-1]),[e,f]=P2(...o.p[j]),nn=Math.max(1,Math.round(Math.hypot(e-a,f-b)/10));for(let u=0;u<=nn;u++){const px=a+(e-a)*u/nn,py=b+(f-b)*u/nn;if(px>-12&&py>-12&&px<W+12&&py<H+12&&!qui.some(q=>Math.hypot(px-q[1],py-q[2])<18*k))oc.push([px-3,py-3,6,6,-1])}}
    /* nomi: prima il luogo scelto e quello in cui si è, poi gli altri; mai sopra il tracciato, i comandi o altre scritte */
    const ord=oc.filter(o=>o[4]>=0).map(o=>o[4]).sort((a,c)=>(c===sel.i)-(a===sel.i)||(c===P.v)-(a===P.v));
    const noOver=(r,q)=>r[0]>=q[0]+q[2]||r[0]+r[2]<=q[0]||r[1]>=q[1]+q[3]||r[1]+r[3]<=q[1];
    for(const i of ord){if(!(k>=1.25||i===sel.i||i===P.v)||rg&&i===rg.i)continue;const[x,y]=P2(...pos(i)),o=scritta(i,n),w=o.w,h=38,l=d/2,s=x<448?-1:1;
      const cands=[[s>0?x+l+6:x-l-6-w,y-19],[s>0?x+l+6:x-l-6-w,y-l-4-h],[s>0?x+l+6:x-l-6-w,y+l+4],[x-w/2,y-l-4-h],[x-w/2,y+l+4],[s>0?x-l-6-w:x+l+6,y-19]];
      let scelto=null;
      for(const[a,b]of cands){const r=[a,b,w,h];if(r[0]>=6&&r[1]>=6&&r[0]+w<=W-6&&r[1]+h<=H-6&&oc.every(q=>q[4]===i||noOver(r,q))){scelto=r;break}}
      if(!scelto&&(i===sel.i||i===P.v))for(const[a,b]of[[x-w/2,y+l+4],[x-w/2,y-l-4-h],[s>0?x-l-6-w:x+l+6,y-19],[x-w/2,y-19]]){const r=[Math.max(8,Math.min(W-8-w,a)),Math.max(8,Math.min(H-8-h,b)),w,h];if(oc.every(q=>q[4]===i||q[4]===-1||noOver(r,q))){scelto=r;break}}
      if(scelto){oc.push([scelto[0],scelto[1],w,h,i]);cx.drawImage(o.c,scelto[0],scelto[1],w,38)}}
    nomi(k,n,oc);if(vg)vg.arco?aereo(vg):postale(vg)}
  /* i mezzi del viaggio: treno, corriera o aereo, girati lungo la strada */
  const pz=L=>L.map(([d,c])=>[new Path2D(d),c]),AEp=pz(AE),AOp=new Path2D(AO),TRp=pz(TR),TFp=new Path2D(TF),TPp=new Path2D(TP),COp=pz(CO),CFp=new Path2D(CF),CVp=new Path2D(CV);
  const pezzi=(P,b)=>{cx.lineJoin='round';cx.strokeStyle='#fff';cx.lineWidth=b;for(const[p]of P)cx.stroke(p);for(const[p,c]of P){cx.fillStyle=c;cx.fill(p)}};
  const ruote=(X,y,r,g)=>{for(const a of X){cx.fillStyle='#17293a';cx.beginPath();cx.arc(a,y,r,0,7);cx.fill();cx.fillStyle='#d8e2e9';cx.beginPath();cx.arc(a,y,r*.45,0,7);cx.fill();cx.strokeStyle='#17293a';cx.lineWidth=.8;cx.beginPath();cx.moveTo(a-Math.cos(g)*r*.45,y-Math.sin(g)*r*.45);cx.lineTo(a+Math.cos(g)*r*.45,y+Math.sin(g)*r*.45);cx.stroke()}};
  const aria=(t,vel,x0)=>{cx.strokeStyle='#fff';cx.lineCap='round';[-9,-2,4].forEach((y,i)=>{cx.globalAlpha=(.8-i*.15)*vel;cx.lineWidth=2;const d=(t*70+i*5)%9;cx.beginPath();cx.moveTo(x0-d,y);cx.lineTo(x0-d-(13-i*3),y);cx.stroke()});cx.globalAlpha=1};
  function treno(t,vel){aria(t,vel,-42);
    /* binario: le traversine scorrono sotto */
    cx.fillStyle='#6b4a2e';const o=(t*150)%8;for(let i=-6;i<=6;i++){const a=i*8-o,l=Math.max(0,1-Math.max(0,Math.abs(a)-34)/14);cx.globalAlpha=l;cx.fillRect(a-1.600,9.500,3.200,3.200)}const g=cx.createLinearGradient(-50,0,50,0);g.addColorStop(0,'#17293a00');g.addColorStop(.18,'#17293a');g.addColorStop(.82,'#17293a');g.addColorStop(1,'#17293a00');cx.globalAlpha=1;cx.fillStyle=g;cx.fillRect(-50,8.600,100,1.500);
    cx.translate(0,Math.sin(t*60)*.35);
    pezzi(TRp,4.500);cx.strokeStyle='#17293a';cx.lineWidth=1.300;cx.lineJoin='round';cx.beginPath();cx.moveTo(-22,-13.500);cx.lineTo(-17,-17);cx.lineTo(-22,-21);cx.moveTo(-27,-21.300);cx.lineTo(-17,-21.300);cx.stroke();cx.fillStyle='#ffe3ab';cx.fill(TFp);cx.fillStyle='#17293a';cx.fill(TPp);cx.fillStyle='#fff2c9';cx.beginPath();cx.arc(34,.300,1.700,0,7);cx.fill();ruote([-31,-24,-13,-6,7,14,25,31],6.600,2.500,t*40)}
  function corriera(t,vel){aria(t,vel,-30);
    cx.fillStyle='#0e2a4230';cx.beginPath();cx.ellipse(0,9.500,26,2.600,0,0,7);cx.fill();
    for(let i=0;i<3;i++){const u=(t*4+i/3)%1;cx.globalAlpha=(1-u)*.6*vel;cx.fillStyle='#fff';cx.beginPath();cx.arc(-27-u*13,6-u*4,1.500+u*3,0,7);cx.fill()}cx.globalAlpha=1;
    cx.save();cx.translate(0,Math.sin(t*48)*.6);pezzi(COp,4.500);cx.fillStyle='#d6e8f5';cx.fill(CFp);cx.fill(CVp);cx.fillStyle='#fff2c9';cx.beginPath();cx.arc(23.300,2.800,1.500,0,7);cx.fill();cx.restore();
    cx.fillStyle='#fff';for(const a of[-15,14]){cx.beginPath();cx.arc(a,5.600,5.600,0,7);cx.fill()}ruote([-15,14],5.600,4.200,t*30)}
  function postale(v){const[x,y]=v.e,k0=Math.min(v.a,v.b),a=P2(...lungo(v,Math.max(0,v.t-.04))),b=P2(...lungo(v,Math.min(1,v.t+.04))),dx=b[0]-a[0],dy=b[1]-a[1],ve=dx<0?-1:1,t=v.t,vel=Math.sin(Math.PI*t),z=innerWidth<700?1.35:1.6,inc=ve>0?Math.atan2(dy,dx):Math.atan2(-dy,-dx);
    cx.save();cx.translate(x,y);cx.rotate(inc);cx.scale(ve*z,z);(MEZ[k0]==='t'?treno:corriera)(t,vel,0);cx.restore()}
  function aereo(v){const t=v.t,al=Math.sin(Math.PI*t),[x,y]=v.e,p=P2(...lungo(v,Math.max(0,t-.01))),q=P2(...lungo(v,Math.min(1,t+.01))),an=Math.atan2(q[1]-p[1],q[0]-p[0]),z=(innerWidth<700?1:1.250)*(.72+.5*al),n=scuro();
    cx.save();cx.fillStyle=n?'#c6d8e6':'#fff';[[.2,54,-26,1],[.44,-66,20,1.250],[.68,58,34,.9],[.86,-50,-22,1.050]].forEach(([u,dx,dy,k])=>{const[a,b]=P2(...lungo(v,u)),X=a+dx-t*26,Y=b+dy;cx.globalAlpha=al*(n?.5:.82);cx.beginPath();for(const[ox,oy,rx,ry]of[[0,0,30,8],[-9,-7,13,10],[9,-9,16,12]]){cx.moveTo(X+(ox+rx)*k,Y+oy*k);cx.ellipse(X+ox*k,Y+oy*k,rx*k,ry*k,0,0,7)}cx.fill()});
    cx.strokeStyle='#fff';cx.lineCap='round';for(const l of[-18,18])for(let j=1;j<12;j++){const g=t-.015*j;if(g<.03)break;const a=P2(...lungo(v,g)),b=P2(...lungo(v,g+.015)),m=Math.atan2(b[1]-a[1],b[0]-a[0]),X=-Math.sin(m)*l*z,Y=Math.cos(m)*l*z;cx.globalAlpha=(1-j/12)*al;cx.lineWidth=3.400*(1-j/16);cx.beginPath();cx.moveTo(a[0]+X,a[1]+Y);cx.lineTo(b[0]+X,b[1]+Y);cx.stroke()}
    cx.globalAlpha=.24;cx.fillStyle='#0b1c2a';cx.save();cx.translate(x+4+14*al,y+5+34*al);cx.rotate(an);cx.scale(z*.86,z*.86);for(const[g]of AEp)cx.fill(g);cx.restore();cx.globalAlpha=1;
    cx.translate(x,y);cx.rotate(an+Math.sin(t*9)*.03);cx.scale(z,z);pezzi(AEp,4);cx.fillStyle='#5c8296';cx.fill(AOp);cx.restore()}
  /* i pulsanti veri, invisibili, si posano sui disegni quando la mappa si ferma */
  function pulsanti(){const b=$('#mpt'),ha=new Map([...b.children].map(n=>[n.dataset.mu,n]));for(const[id,x,y]of qui){const i=+id.slice(1);let n=ha.get(String(i));if(!n){n=b.appendChild(document.createElement('button'));n.type='button';n.dataset.mu=i;n.setAttribute('aria-label',`Unità ${i+1}, ${luogo(i).it}, ${TV(i)&&CORSO().unita[ids()[i]]?.titolo||''}`)}n.style.cssText=`transform:translate(${Math.round(x-22)}px,${Math.round(y-22)}px);width:44px`;ha.delete(String(i))}ha.forEach(n=>n.remove());b.classList.remove('mo')}
  const fermati=ms=>{clearTimeout(posaT);$('#mpt').classList.add('mo');posaT=setTimeout(()=>{if(ape)pulsanti()},ms)};
  function lim(){cam=assesta(cam)}
  function mostra(){lim();disegna();fermati(90);for(const[z,f]of[['+',cam.k>=KMAX-.01],['-',cam.k<=KMIN()+.005]]){const b=$(`[data-mz="${z}"]`);if(b.getAttribute('aria-disabled')!==String(f))b.setAttribute('aria-disabled',f)}aggiornaLiv()}
  const chiedi=()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;if(ape)mostra()})};
  function aggiornaLiv(){$$('.mliv [data-ml]').forEach(b=>{const n=+b.dataset.ml,a=sel.i>=LIV[n][0]&&sel.i<LIV[n][1];b.setAttribute('aria-pressed',a?'true':'false')})}
  /* volo: allarga, si sposta, stringe */
  function vola(a,ms=900){a=assesta(a);cancelAnimationFrame(ani);vel=null;const z={...cam},t0=performance.now(),dist=Math.hypot(a.x-z.x,a.y-z.y),kk=Math.max(0,Math.log(dist*Math.min(z.k,a.k)/(W*.75))),R=Math.log(a.k/z.k);if(fermo()||ms===0){cam={...a};mostra();return Promise.resolve()}return new Promise(ok=>{const f=t=>{const u=Math.min(1,Math.max(0,t-t0)/ms),q=u<.5?4*u*u*u:1-(-2*u+2)**3/2;const k=z.k*Math.exp(R*q);const s=kk<.05&&Math.abs(R)>.05?(a.k/k)*(k-z.k)/(a.k-z.k):q;cam.k=k*Math.exp(-kk*Math.sin(Math.PI*q));cam.x=z.x+(a.x-z.x)*s;cam.y=z.y+(a.y-z.y)*s;mostra();if(u<1)ani=requestAnimationFrame(f);else{cam={...a};lim();mostra();ok()}};ani=requestAnimationFrame(f)})}
  function misura(){W=innerWidth;H=innerHeight;D=Math.min(Dm,devicePixelRatio||1);cv.width=Math.round(W*D);cv.height=Math.round(H*D)}
  const inq=(p,kx=3,m=70)=>{const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);return{x:(Math.max(...xs)+Math.min(...xs))/2,y:(Math.max(...ys)+Math.min(...ys))/2,k:tieniK(Math.min(kx,(W-2*m)/Math.max(1,w),(H-250)/Math.max(1,h)))}};
  async function apri(o){
    if(ape)return;ape=1;da=document.activeElement;
    tele();const L=ids(),vivo=!!(o&&o.k>=8),u=o&&o.u!=null?o.u:P.v;sel={t:'u',i:Math.max(0,Math.min(L.length-1,u))};
    el().hidden=false;document.body.style.overflow='hidden';inerte(1);rg=null;const R_=$('#rag');R_.hidden=true;R_.innerHTML='';R_.classList.remove('ape','entra');el().classList.remove('rg');
    barraGiu();
    misura();const p=pos(sel.i);cam=o&&o.cam?{...o.cam}:vivo?{x:p[0],y:p[1],k:9}:{x:p[0],y:p[1],k:tieniK(1.15)};lim();
    $('#mpt').innerHTML='';aggiornaLiv();mostra();
    await pronti(vivo?[p]:[]);
  }
  /* da un’unità a un’altra: si segue il sentiero, o si vola se il salto è lungo o c’è un aereo. Un tocco salta il viaggio */
  function salta(v){if(!vg)return;vg.salta=1;if(v)vg.tolto=1}
  async function viaggia(a,b,su_){
    if(vg)return;
    const L=ids();a=Math.max(0,Math.min(L.length-1,a==null?P.v:a));b=Math.max(0,Math.min(L.length-1,b==null?P.v:b));
    const da_=!!ape;/* la mappa è già aperta: si parte da lì */
    if(a===b||fermo()){if(a!==b)su_();if(da_)spegni();return}
    const arco=Math.abs(a-b)>1||MEZ[Math.min(a,b)]==='a',A=pos(a),B=pos(b),m=el(),g={a,b,t:0,q:a,arco,e:null,salta:0,tolto:0};
    if(arco){const dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)||1,o=d*.17,mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,nx=-dy/d,ny=dx/d,v=ny>=0?1:-1;g.c=[mx+nx*o*v,my+ny*o*v]}
    vg=g;
    tele();await Promise.race([pronti(arco?[A,B,g.c]:[A,B]),new Promise(ok=>setTimeout(ok,500))]);
    m.classList.add('pie');sel={t:'u',i:null};rg=null;$('#rag').hidden=true;
    const qu=()=>{if(arco)return inq([A,B,lungo(g,.5)],2.3,90);const q=ROT()[Math.min(a,b)].b;return inq([[q[0],q[1]],[q[2],q[3]]],2.3,90)};
    if(da_){m.classList.remove('rg');$('#rag').innerHTML='';barraGiu();await vola(qu(),720)}else{m.hidden=false;misura();cam={...qu()};document.body.style.overflow='hidden';inerte(1);mostra()}
    if(!da_)await new Promise(ok=>{const an=m.animate([{opacity:0},{opacity:1}],{duration:220});an.onfinish=ok;an.oncancel=ok;setTimeout(ok,260)});
    const ds=Math.hypot(B[0]-A[0],B[1]-A[1]),du=arco?1700+Math.min(600,ds*.4):1500;
    await new Promise(ok=>{let t0=0;const paso=t=>{t0||=t;const u=g.salta?1:Math.min(1,(t-t0)/du);g.t=u<.5?2*u*u:1-(-2*u+2)**2/2;mostra();u<1?requestAnimationFrame(paso):ok()};requestAnimationFrame(paso)});
    su_();await vola({x:B[0],y:B[1]-(innerWidth<900?Math.round(H*.1):0),k:KMAX},g.salta?160:480);
    const fine=await entraDa(P2(...B),16);
    spegni();fine();
  }
  function spegni(){ape=0;vg=null;rg=null;cancelAnimationFrame(ani);clearTimeout(posaT);const m=el(),R_=$('#rag');m.hidden=true;m.classList.remove('pie','rg');$('#mpt').innerHTML='';$('#mpt').classList.remove('mo');R_.hidden=true;R_.innerHTML='';R_.classList.remove('ape','entra');cv.width=cv.height=0;scr.clear();document.body.style.overflow='';inerte(0);barraGiu()}
  function chiudi(){if(!ape)return;spegni();if(da&&da.focus){try{da.focus({preventScroll:true})}catch(e){}}}
  /* dove finirà sullo schermo un luogo, quando la mappa si sarà avvicinata */
  function mira(i,k=9){const v={...cam},p=pos(i);cam={x:p[0],y:p[1],k};lim();const q=P2(...p);cam=v;return q}
  const avvicina=(i,ms)=>{sel={t:'u',i};rg={i};const p=pos(i);return vola({x:p[0],y:p[1],k:KMAX},ms)};
  function unita(i,ms){
    i=Math.max(0,Math.min(ids().length-1,i));sel={t:'u',i};aggiornaLiv();const p=pos(i);
    return vola({x:p[0],y:p[1],k:1.5},ms==null?550:ms);
  }
  function livello(n){const L=ids(),[a,b]=LIV[n],pt=L.slice(a,b).map((_,j)=>pos(a+j));sel={t:'u',i:a};aggiornaLiv();return vola(inq(pt),680)}
  function zoom(f,x,y){const a=[(x-W/2)/cam.k+cam.x,(y-H/2)/cam.k+cam.y],k=tieniK(cam.k*f);cam.k=k;cam.x=a[0]-(x-W/2)/k;cam.y=a[1]-(y-H/2)/k;chiedi()}
  function zoomBtn(z){if(z==='0'){unita(P.v);return}vola({...cam,k:cam.k*(z==='+'?1.6:1/1.6)},230)}
  function lega(){
    const m=el();
    m.addEventListener('pointerdown',e=>{if(vg){salta();return}if(e.pointerType==='mouse'&&e.button!==0)return;if(e.target.closest('.mtop,.mz,#rag'))return;cancelAnimationFrame(ani);vel=null;giu.set(e.pointerId,[e.clientX,e.clientY]);mos=0});
    addEventListener('pointermove',e=>{const p=giu.get(e.pointerId);if(!p||!ape)return;const n=[e.clientX,e.clientY];if(giu.size===1){const dx=n[0]-p[0],dy=n[1]-p[1];mos+=Math.hypot(dx,dy);if(mos>5){m.dataset.mos='1';cam.x-=dx/cam.k;cam.y-=dy/cam.k;vel=[dx,dy,performance.now()];chiedi()}}else{const o=[...giu].find(([i])=>i!==e.pointerId)[1],a=Math.hypot(p[0]-o[0],p[1]-o[1]),b=Math.hypot(n[0]-o[0],n[1]-o[1]);mos=99;zoom(b/Math.max(1,a),(n[0]+o[0])/2,(n[1]+o[1])/2);cam.x-=(n[0]-p[0])/2/cam.k;cam.y-=(n[1]-p[1])/2/cam.k}giu.set(e.pointerId,n)});
    const su=e=>{if(!giu.delete(e.pointerId)||giu.size)return;if(mos>5)setTimeout(()=>{delete m.dataset.mos},60);if(!vel||fermo())return;let[dx,dy,t]=vel;vel=null;const cp=Math.min(1,18/Math.max(1,Math.hypot(dx,dy)));dx*=cp;dy*=cp;if(performance.now()-t>60)return;const f=()=>{dx*=.9;dy*=.9;cam.x-=dx/cam.k;cam.y-=dy/cam.k;mostra();if(Math.hypot(dx,dy)>.4)ani=requestAnimationFrame(f)};ani=requestAnimationFrame(f)};
    addEventListener('pointerup',su);addEventListener('pointercancel',su);
    m.addEventListener('wheel',e=>{if(e.target.closest('#rag'))return;e.preventDefault();if(vg)return;cancelAnimationFrame(ani);zoom(Math.exp(-e.deltaY*(e.ctrlKey?.012:.0016)),e.clientX,e.clientY)},{passive:false});
    m.addEventListener('dblclick',e=>{if(!e.target.closest('button,#rag')&&!vg){const f=[(e.clientX-W/2)/cam.k+cam.x,(e.clientY-H/2)/cam.k+cam.y];vola({x:f[0],y:f[1],k:cam.k*2},400)}});
    m.addEventListener('keydown',e=>{if(vg)return;const q={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(q){e.preventDefault();vola({x:cam.x+q[0]*110/cam.k,y:cam.y+q[1]*110/cam.k,k:cam.k},180)}if(e.key==='+'||e.key==='=')vola({...cam,k:cam.k*1.5},220);if(e.key==='-')vola({...cam,k:cam.k/1.5},220)});
    m.addEventListener('focusin',e=>{const d=e.target.dataset;if(d?.mu&&e.target.matches(':focus-visible')){const p=pos(+d.mu),q=P2(...p);if(q[0]<30||q[1]<60||q[0]>W-30||q[1]>H-60)vola({x:p[0],y:p[1],k:cam.k},300)}});
    addEventListener('resize',()=>{if(ape&&!el().hidden){misura();mostra()}});
    matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{if(ape)mostra()});
    new MutationObserver(()=>{if(ape)mostra()}).observe(document.documentElement,{attributeFilter:['data-theme']});
  }
  /* il percorso intero, per la copertina del libretto */
  const strada=()=>'M'+ROT().map(o=>o.p.map(q=>q.map(Math.round).join(' ')).join('L')).join('L');
  return {strada,apri,chiudi,unita,livello,zoomBtn,lega,punto:i=>P2(...pos(i)),mira,avvicina,viaggia,salta,libera(){rg=null},get volo(){return!!vg},get ape(){return ape},get cam(){return cam},liv:i=>LIV.findIndex(([a,b])=>i>=a&&i<b)};
})();
/* ---- la gerarchia: mappa, livello, poi esercizio o ripasso. Indietro sale di un gradino ----
   ogni voce della cronologia dice che cosa mostra: m mappa, g menù di una città, v livello, r ripasso, s esercizio; n è la profondità */
let ora_={m:1,n:0},via_=0,mappaU=null;
const spingi=s=>{ora_={...s,n:ora_.n+1};history.pushState(ora_,'')},sostituisci=s=>{ora_={...s,n:Math.max(s.m?0:1,ora_.n)};history.replaceState(ora_,'')};
/* esce dall'esercizio senza chiedere: X, fine tappa */
const esciOv=()=>{via_=1;history.back()};
/* sale fino alla mappa; u: la città da mostrare */
function versoMappa(u){mappaU=u??null;if(ora_.m){entraMappa({u:mappaU});return}history.go(-ora_.n)}
/* dalla mappa si entra nel livello */
const versoLivello=()=>ora_.g?sostituisci({v:1}):spingi({v:1});
function chiediUscita(){
  const tappa=S&&TIENI.test(S.mode)||S?.mode==='leggi';
  $('#dli').innerHTML=`<h2 tabindex="-1" style="font-size:24px;margin-bottom:8px">Vuoi uscire?</h2><p>${tappa?'Quello che hai fatto resta: quando torni, riprendi da qui.':'Gli esercizi che hai già fatto restano segnati.'}</p><div class="sbo"><button class="b2" data-escisi>Esci</button><button class="b1" data-chd>Continua</button></div>`;
  $('#dl').setAttribute('aria-label','Uscire dall’esercizio');if(!$('#dl').open)$('#dl').showModal();$('#dl').scrollTop=0;$('#dli .b1').focus({preventScroll:true});
}
/* ---- stato delle viste, della mappa e del ripasso ---- */
let poi=null,vista='via',yVia=0;
const dallaMappa=f=>{if(M.ape){versoLivello();history.scrollRestoration='manual';raggiVia(1);M.chiudi();f()}else f()};
/* ---- le tre sezioni in basso: Ripasso e Mappa ---- */
/* la barra in basso: comincia, strumenti, ripasso e mappa */
const barraGiu=()=>{const n=dovuti().length,m=!$('#mp').hidden,r=vista==='rip'&&!m,b=(k,q,t,i)=>`<button type="button" data-tab="${k}" class="${q?'su':''}" title="${q?'Chiudi':t}" aria-label="${q?'Chiudi '+(k==='rip'?'il ripasso':'la mappa'):t+(k==='rip'&&n?n===1?', un esercizio per oggi':`, ${n} esercizi per oggi`:'')}">${ic(q?'x':i)}${k==='rip'&&n&&!q?`<b class="nn" aria-hidden="true">${n>99?'99':n}</b>`:''}</button>`;$('#tab').innerHTML=(m||r?'':vai())+`<button type="button" data-str="casa" title="Strumenti" aria-label="Strumenti: alfabeto, verbi, regole, dizionario">${ic('griglia')}</button>`+b('rip',r,'Ripasso','ripasso')+b('mappa',m,'Mappa','mappa')};
function vistA(v){if(v===vista){barraGiu();return}if(v==='rip')yVia=scrollY;vista=v;$('#casa').hidden=v==='rip';$('#rip').hidden=v!=='rip';casa();scrollTo(0,v==='rip'?0:yVia);if(v==='rip')$('#rip h1').focus({preventScroll:true})}
const versoRip=()=>{if(M.ape){if(ora_.g)sostituisci({r:1});else spingi({r:1});raggiVia(1);M.chiudi()}else spingi({r:1});vistA('rip')};
function vaiTab(k){if(M.volo)return;if(k==='mappa'){if(M.ape){versoLivello();esceMappa()}else versoMappa();return}if(k==='via'||(vista==='rip'&&!M.ape)){history.back();return}versoRip()}
/* ---- fra mappa e unità: si entra e si esce dal luogo ---- */
const CASA=()=>$('#casa'),DISCO=76;
const cerchio=(apre,[x,y],r,ms)=>{const c=CASA(),Y=y+scrollY,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+20,a=`circle(${r}px at ${x}px ${Y}px)`,b=`circle(${R}px at ${x}px ${Y}px)`;c.classList.add('su');return c.animate(apre?[{clipPath:a,opacity:0},{opacity:1,offset:.42},{clipPath:b,opacity:1}]:[{clipPath:b,opacity:1},{opacity:1,offset:.8},{clipPath:a,opacity:0}],{duration:ms,easing:apre?'cubic-bezier(.5,0,.1,1)':'cubic-bezier(.3,.7,.1,1)',fill:'forwards'})};
/* restituisce che cosa fare quando la mappa sotto è chiusa */
async function entraDa(p,r=DISCO){scrollTo(0,0);if(fermo())return()=>{};const an=cerchio(1,p,r,620);await an.finished;return()=>{an.cancel();CASA().classList.remove('su')}}
async function entraMappa(o={}){
  if(M.ape||M.volo)return;
  if(vista==='rip')vistA('via');
  const c=P.v,f=fermo()||o.subito;
  if(!f)CASA().classList.add('su');
  $('#mp').classList.add('pie');
  await M.apri(o.cam?{cam:o.cam}:{k:9});
  if(!f){const an=cerchio(0,M.punto(c),16,480);await an.finished;an.cancel()}
  CASA().classList.remove('su');$('#mp').classList.remove('pie');
  if(o.u!=null)raggi(o.u);else if(!o.cam)await M.unita(c,f?0:560);
}
async function esceMappa(){
  const r=rag;$('#mp').classList.add('pie');
  if(!r)await M.avvicina(P.v,fermo()?0:420);
  const p=M.punto(P.v);
  if(r&&!fermo())$('#rag').classList.add('entra');
  const fine=await entraDa(p,r?DISCO:16);
  raggiVia(1);M.chiudi();fine();
}
/* ---- il menù a raggiera di un luogo ---- */
let rag=null;
const opzioni=i=>{const P0=i>base()&&i!==P.v&&daSaltare(i).length?provaU(i):null,fin=finita(i),fatto=TV(i).some(t=>t.ok);return{P:P0,l:P0?[['entra','Guarda','occhio'],['prova',P.corso[P0.id]?'Riprendi la prova':'Fai la prova','barca']]:fin?[['entra','Guarda','occhio'],['cart','Cartolina','cart']]:[['entra',fatto?'Continua':'Comincia','play']]}};
async function raggi(i){
  if(M.volo||rag?.i===i)return;
  if(!ora_.g)spingi({g:1});
  raggiVia(1);
  const R=$('#rag'),u=UN[i],{P:P0,l}=opzioni(i),io=rag={i,P:P0},[x,y]=M.mira(i),A=l.length===1?[90]:[38,142],D=innerWidth<900?128:146,q=l.map((o,j)=>{const a=A[j]*Math.PI/180;return[Math.round(D*Math.cos(a)),Math.round(D*Math.sin(a))]});
  if(l.length>1)q.reverse();
  $('#mp').classList.add('rg');R.setAttribute('aria-label',`${u[3]}, unità ${i+1}: ${u[0]}`);R.className='';R.style.cssText=`--x:${Math.round(x)}px;--y:${Math.round(y)}px`;
  R.innerHTML=`<p class="luo"><b>${u[3]}</b><span>Unità ${i+1}, ${u[0]}</span></p><svg class="rai" viewBox="-160 -160 320 320" aria-hidden="true">${q.map(([a,b])=>`<path d="M${a*.5} ${b*.5}L${a} ${b}"/>`).join('')}</svg><button class="disco ${finita(i)?'ok':''}" data-rg="entra" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${DISEGNI.paesaggio(luogoDi(tuttiIds()[i])||{id:'a0'})}</svg></button>${l.map(([k,t,g],j)=>`<button type="button" class="op ${j===(P0?1:0)?'pri':''}" data-rg="${k}" style="--a:${q[j][0]}px;--b:${q[j][1]}px"><i>${ic(g)}</i><span>${t}</span></button>`).join('')}${P0?`<p class="dim">${dimmi(P0)}</p>`:''}`;
  const v=M.avvicina(i,fermo()?0:560);if(!fermo())await new Promise(k=>setTimeout(k,250));if(rag!==io)return;
  R.hidden=false;R.offsetWidth;R.classList.add('ape');await v;if(rag===io)R.querySelector('.pri')?.focus({preventScroll:true});
}
const chiudiRaggi=()=>{if(ora_.g)history.back();else raggiVia()};
/* fuori dal menù si torna a vedere la mappa */
function raggiVia(subito){
  if(!rag)return;
  const i=rag.i,R=$('#rag');rag=null;M.libera();$('#mp').classList.remove('rg');R.classList.remove('ape','entra');
  if(subito||fermo()||!M.ape){R.hidden=true;R.innerHTML='';if(!subito&&M.ape)M.unita(i,0);return}
  setTimeout(()=>{if(!rag){R.hidden=true;R.innerHTML=''}},240);M.unita(i,520).then(()=>$(`#mpt [data-mu="${i}"]`)?.focus({preventScroll:true}));
}
function raggiClic(k){
  if(!rag)return;
  const{i,P:P0}=rag;
  if(k==='cart'){nota(i);return}
  if(k==='prova'){dallaMappa(()=>apriProva(P0,$('#tab [data-tab="mappa"]')));return}
  versoLivello();
  if(i===P.v){esceMappa();return}
  /* un altro livello: prima il viaggio, poi si apre */
  M.viaggia(P.v,i,()=>cambia(i,!P0)).then(fuocoTitolo);
}
{
  const R=$('#rag');
  R.addEventListener('wheel',e=>{if(!rag)return;e.preventDefault();if(e.deltaY>0)chiudiRaggi()},{passive:false});
}
/* ---------- guida, impostazioni, elenco ---------- */
const scelta=(n,t,l)=>`<fieldset class="sce2"><legend>${t}</legend>${l.map(([v,e])=>`<button type="button" data-imp="${n}" data-v="${v}" aria-pressed="${String(IMP[n])===String(v)}">${e}</button>`).join('')}</fieldset>`;
const interr=(n,t,d)=>`<button type="button" class="int2" data-imp="${n}" role="switch" aria-checked="${!!IMP[n]}"><span><b>${t}</b><small>${d}</small></span><i aria-hidden="true"></i></button>`;
function guida(ap){
  const y=$('#dl').scrollTop;
  $('#dli').innerHTML=`<div class="gui"><h2 tabindex="-1">Come funziona</h2>
<p>Il corso è un viaggio in Corea del Sud: ${tuttiIds().length} città, dall’alfabeto al C1. In ogni unità trovi parole, un racconto, una regola alla volta con la sua pratica, una lettura, uno spazio per le tue frasi e una prova.</p>
<ul><li>Si può uscire in ogni momento: si riprende dallo stesso punto.</li><li>In basso trovi Strumenti, Ripasso e Mappa. Negli Strumenti ci sono anche letture, cultura ed esami; dizionario e regole si aprono anche durante gli esercizi.</li><li>Quello che sbagli torna alla fine della tappa e poi nel ripasso, dopo qualche giorno e dopo qualche settimana.</li><li>La prova si passa con il 70%. Finita un’unità, ricevi la cartolina della città e un timbro nel libretto.</li><li>Nel libretto, in alto, ogni livello si completa con le sue città, una tua frase e la prova superata con almeno l’85%. Alla fine scarichi l’attestato in PDF.</li><li>Se una parte la sai già, puoi saltarla con una prova: tocca una città più avanti sulla mappa, o una tappa più avanti sul sentiero.</li><li>In fondo a ogni livello c’è una prova su tutto quello che hai imparato.</li></ul>
<p class="t">Un corso a distanza porta lontano nella lettura e nelle regole. Per parlare con scioltezza servono anche le persone.</p>
<h3>Voce</h3>${scelta('velocita','Velocità',[['0.75','Lenta'],['0.9','Calma'],['1','Normale'],['1.15','Svelta']])}${interr('autoAudio','Ascolta la risposta dopo ogni esercizio','Kkaebi legge la frase giusta appena rispondi.')}
<div class="off"><p><b>Senza connessione</b><br><span id="offm">Ogni unità aperta una volta resta sul dispositivo. Con «Scarica tutto» restano anche gli audio, circa 41 MB.</span></p><button class="b2" data-imp="scarica" id="offb">Scarica tutto</button></div>
<h3>Lettura</h3>${scelta('tema','Tema',[['auto','Come il sito'],['light','Chiaro'],['dark','Scuro']])}${scelta('testo','Testo nelle lezioni',[['90','Piccolo'],['100','Normale'],['115','Grande'],['130','Più grande']])}${scelta('romanizzazione','Romanizzazione',[['auto','Solo all’inizio'],['true','Sempre'],['false','Mai']])}${interr('leggibile','Carattere ad alta leggibilità','Lettere più distinte fra loro e più spazio fra le parole.')}${interr('interlinea','Righe più distanziate','Più aria nei testi lunghi.')}${interr('contrasto','Contrasto più alto','Testi secondari e bordi più scuri.')}${interr('traduzioni','Italiano subito visibile','Nelle lezioni e nelle letture la traduzione compare senza chiederla.')}
<h3>Movimento</h3>${scelta('movimento','Animazioni',[['true','Come il sistema'],['false','Ridotte']])}
<h3>I tuoi progressi</h3><p>Restano solo su questo dispositivo, nel browser: niente account, niente invii. Se cancelli i dati del browser o cambi dispositivo, si riparte da capo.</p>
<details><summary>Spostarli su un altro dispositivo</summary><p>Copia questo codice, incollalo nello stesso riquadro sull’altro dispositivo e premi Carica.</p><textarea id="codice" class="in" rows="3" aria-label="Codice dei progressi" spellcheck="false">${esc(JSON.stringify({asvakorean:1,...P}))}</textarea><div class="sbo"><button class="b2" data-imp="copia">Copia</button><button class="b2" data-imp="carica">Carica</button></div></details>
<button class="b2 peri" data-imp="azzera">Ricomincia il corso da capo</button><p class="p" id="impm" role="status"></p>
<h3>Crediti</h3><p class="p">© 2026-2027 <a href="/">Aldo Dadone</a>. Testi, esercizi, illustrazioni e audio hanno licenza <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it">Creative Commons BY-NC-SA 4.0</a>: puoi usarli e adattarli per studiare e insegnare citando l’autore, senza scopo commerciale e con la stessa licenza. Il codice non ha una licenza aperta.</p><p class="p">Voce sintetica generata con Piper (voce ko_KR-kss-medium). Coreano standard di Seul, romanizzazione riveduta. La mappa e il libretto usano i dati Natural Earth, pubblico dominio, e le quote di pvlib, licenza BSD. Caratteri Nunito e Atkinson Hyperlegible, SIL Open Font License; per il coreano si usano i caratteri di sistema e, nei PDF del libretto, Nanum Square Round e Nanum Gothic di NAVER, stessa licenza.</p>
<button class="b1" data-chd style="width:100%;margin-top:22px">Fatto</button></div>`;
  $('#dl').setAttribute('aria-label','Guida e impostazioni');
  if(!$('#dl').open)$('#dl').showModal();
  $('#dl').scrollTop=ap?y:0;
}
async function impClic(b){
  const n=b.dataset.imp,msg=t=>{const o=$('#impm');if(o)o.textContent=t};
  if('v' in b.dataset){const v=b.dataset.v;IMP[n]=isNaN(+v)?v:+v;if(typeof IMP0[n]==='boolean')IMP[n]=(v==='true');if(n==='romanizzazione')romSi=null;salvaIMP();applica();return}
  if(typeof IMP0[n]==='boolean'){IMP[n]=!IMP[n];salvaIMP();applica();return}
  if(n==='copia'){const t=$('#codice');try{await navigator.clipboard.writeText(t.value);msg('Codice copiato.')}catch(e){t.select();msg('Seleziona il testo e copialo a mano.')}return}
  if(n==='carica'){
    try{
      const o=JSON.parse($('#codice').value);
      if(!o||typeof o!=='object'||!o.sez||typeof o.sez!=='object'||!o.es||typeof o.es!=='object')throw 0;
      P=normalizzaP(o);salvaPSubito();try{localStorage.removeItem(CHIAVE_QUI)}catch(e){}
      casa();msg('Progressi caricati.');
    }catch(e){msg('Questo codice non sembra valido.')}
    return;
  }
  if(n==='azzera'){
    if(!b.dataset.si){b.dataset.si='1';b.textContent='Sicuro? Tocca ancora per cancellare tutto';return}
    P=normalizzaP({});salvaPSubito();try{localStorage.removeItem(CHIAVE_QUI)}catch(e){}
    if($('#cd').open)$('#cd').close();
    casa();scrollTo(0,0);b.textContent='Ricomincia il corso da capo';delete b.dataset.si;msg('Fatto: si riparte da Seul.');
    return;
  }
  if(n==='scarica'){scaricaTutto(b);return}
}
function unitaTutte(){
  const ids=tuttiIds(),c=CORSO();
  $('#dli').innerHTML=c.livelli.map(l=>`<h2 class="el-l" style="--lv:var(--l${c.livelli.indexOf(l)})">Livello ${esc(l.id)} · ${esc(l.titolo||'')}</h2>`+l.unita.map(id=>{const i=ids.indexOf(id),m=c.unita[id]||{};return `<button class="al ${finita(i)?'ok':i===P.v?'qui':''}" data-elu="${i}"><span class="n">${finita(i)?ic('ok'):i+1}</span><span>${esc(m.titolo||id)}<small>${esc((luogoDi(id)||{}).it||'')}${i===P.v?', sei qui':''}</small></span></button>`}).join('')).join('')+
    '<button class="b1" data-chd style="width:100%;margin-top:18px">Chiudi</button>';
  $('#dl').setAttribute('aria-label','Elenco delle unità');
  if(!$('#dl').open)$('#dl').showModal();
  $('#dl').scrollTop=0;
}
/* ---------- eventi ---------- */
M.lega();
$('#mqui').innerHTML=ic('qui');$('#esci').innerHTML=ic('x');$('#rego').innerHTML=ic('libro');$('#strO').innerHTML=ic('griglia');

document.addEventListener('click',ev=>{
  {const k=ev.target.closest('.voce .ko,.esempio .ko,.frase .ko,.rr');if(k&&romVia()){const z=k.closest('.rr,.v-ex,.voce,.esempio,.frase');if(z)z.classList.add('mr')}}
  if(ev.target===$('#dl')||ev.target===$('#cd')){ev.target.close();return}
  if(rag&&ev.target.closest('#rag')&&!ev.target.closest('#rag button')){chiudiRaggi();return}
  const a=ev.target.closest('a[href^="#/"]');
  if(a){ev.preventDefault();if(a.getAttribute('href')==='#/esame'){if($('#dl').open)$('#dl').close();apriExtra('esami',a)}return}
  const b=ev.target.closest('button,[role=button]');
  if(b&&!b.disabled&&'tutte' in b.dataset){unitaTutte();return}
  if(b&&!b.disabled&&M.ape&&!$('#dl').open&&$('#ov').hidden){
    const d=b.dataset;
    if(d.mu!=null){if($('#mp').dataset.mos)return;raggi(+d.mu);return}
    if(d.ml!=null){M.livello(+d.ml);return}
    if(d.mz){M.zoomBtn(d.mz);return}
  }
  if(!b||b.disabled)return;
  const d=b.dataset;
  if(d.parla)return;
  if(d.str){strumenti(d.str);return}
  if(d.fr){FRASI.clic(b,()=>STRUMENTI.ridisegna());return}
  if('esamina' in d){conFrasi().then(()=>{const x=$('#testo');if(x)FRASI.esamina(attrezzi(),x,$('#fr-s'))}).catch(()=>mostraAvviso('Il controllo non si è caricato. Verifica la connessione e riprova.'));return}
  if(d.st){STRUMENTI.clic(b);return}
  if(d.k!=null&&b.closest('.tas')){STRUMENTI.premi(b,b.closest('#dl')?$('#lb-ko')||$('#st-tx'):$('#tx')||$('#testo'));return}
  if('tasti' in d){IMP.tastiera=!IMP.tastiera;salvaIMP();b.setAttribute('aria-pressed',IMP.tastiera);mettiTastiera();if(IMP.tastiera)($('#tx')||$('#testo'))?.focus({preventScroll:true});return}
  if('rom' in d){romSi=romVia();applica();return}
  if('reg' in d){registra(b);return}
  if('regs' in d){fermaSeq();const a=audioEl||(audioEl=new Audio());a.onended=a.onerror=null;a.src=S.x.u;a.play().catch(()=>{});return}
  if(d.poi){const k=d.poi;poi=()=>apriSezione(k);esciOv();return}
  if('salta' in d){const it=S.items[S.i];verifica({g:1,tit:'Va bene, la ritrovi negli strumenti'});return}
  if('jv' in d){S.x.w.pop();mostraPasso(false);return}
  if(d.j!=null&&S&&!S.f){S.x.w.push(+d.j);mostraPasso(false);$('#st [data-j]:not([disabled])')?.focus({preventScroll:true});return}
  if('toggleIt' in d){IMP.traduzioni=IMP.traduzioni===false;salvaIMP();applica();return}
  if(d.tab){vaiTab(d.tab);return}
  if(d.rg){raggiClic(d.rg);return}
  if(d.rt){window.Memoria?.ricorda('ripasso',d.rt);ripV();$(`[data-rt="${d.rt}"]`)?.focus({preventScroll:true});return}
  if('ril' in d){apriLibero(d.ril===''?'':d.ril,b);return}
  if(d.jb!=null){dallaMappa(()=>apriProva(provaU(+d.jb),b));return}
  if(d.apu!=null){vaiA(+d.apu);return}
  if(d.parz){parziale(+d.parz);return}
  if('lib' in d){libretto(d.lib?{l:+d.lib}:0);return}
  if(d.lb){LIBRETTO.clic(b);return}
  if('guida' in d){if(b.tagName==='A')ev.preventDefault();guida();return}
  if('chd' in d){if($('#dl').open)$('#dl').close();return}
  if(d.imp){impClic(b);return}
  if(d.elu!=null){if($('#dl').open)$('#dl').close();if(M.ape)raggi(+d.elu);else versoMappa(+d.elu);return}
  if(d.extra){
    const e=d.extra;if($('#dl').open)$('#dl').close();
    if(e==='errori')apriRipasso('errori',b);else{if($('#cd').open)$('#cd').close();apriExtra(e,b,d.punto)}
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
  if('oltre' in d){versoMappa(P.v+1);return}
  if('passa' in d){passa();return}
  if('passa2' in d){passa(1);return}
  if('chc' in d){if($('#cd').open)$('#cd').close();return}
  if('ripasso' in d){apriRipasso('oggi',b);return}
  if(d.apl){$('#dl').close();apriSezione(d.apl,$(`.nd [data-s="${d.apl}"]`));return}
  if(d.jt){$('#dl').close();apriProva(provaT(d.jt),$(`.nd [data-s="${d.jt}"]`));return}
  if(d.s!=null&&$('#ov').hidden){if(!chiediSalto(d.s))apriSezione(d.s,b);return}
  if(b.id==='esci'&&chiede()){chiediUscita();return}
  if(b.id==='esci'||'fine' in d){esciOv();return}
  if('escisi' in d){$('#dl').close();esciOv();return}
  if(b.id==='rego'){riapriRegole();return}
  if(!S||$('#ov').hidden)return;
  if('av' in d){if(S.mode==='leggi')fineContenuto();else avanti();return}
  if('ctr' in d){controlla();return}
  if('sen' in d){S.x.s=1;mostraPasso(false);const it=S.items[S.i];parla(it.ex.frase);const t=$('#st [data-det]');if(t)t.focus({preventScroll:true});return}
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
    if(g){const v=g.voce;esito.innerHTML=`<span class="ko" lang="ko">${esc(v.ko||w)}</span> <span class="rom inl">${esc(LG.rom(v.ko||w))}</span> · ${esc(v.it||'')}${g.forma?`<span class="nota-glossa">Nel testo: ${esc(tok)}, forma di ${esc(g.forma)}</span>`:''}`}
    else esito.innerHTML=`<span class="ko" lang="ko">${esc(tok)}</span>: parola non nel glossario di questa unità. Cercala nel Dizionario, tra gli strumenti.`;
    return;
  }
});
document.addEventListener('input',ev=>{
  const t=ev.target;
  if(t.id==='tx'){if(S&&!S.f){S.x.t=t.value;piede()}segnaDove();return}
  if(t.id==='testo'){if(S&&S.u){S.x.t=t.value;P.scritti[S.u.id]=t.value;salvaP();const st=$('#salvato-stato');if(st)st.textContent='Testo salvato su questo dispositivo.';const q=$('[data-esamina]');if(q)q.disabled=!t.value.trim();if($('#fr-s'))$('#fr-s').innerHTML='';piede()}return}
});
document.addEventListener('keydown',ev=>{
  if((ev.key==='Enter'||ev.key===' ')&&ev.target&&ev.target.matches&&ev.target.matches('.rr[role=button]')){ev.preventDefault();ev.target.click();return}
  if(ev.key==='Escape'){
    if($('#cd').open||$('#dl').open)return;
    if(M.volo){M.salta();return}
    if(!$('#ov').hidden){if(chiede())chiediUscita();else esciOv();return}
    if(M.ape){if(rag)chiudiRaggi();else vaiTab('mappa');return}
    if(vista==='rip'){history.back();return}
    fermaSeq();return;
  }
  if(ev.key==='Enter'&&ev.target&&ev.target.id==='tx'&&S&&!S.f&&!ev.isComposing){ev.preventDefault();const it=S.items[S.i];if(it&&it.ex&&pronto(it.ex))controlla();return}
  if(ev.key==='Tab'&&M.ape&&!$('#dl').open&&$('#ov').hidden&&!M.volo){
    const R=$('#rag'),rA=rag&&!R.hidden,f=(rA?$$('#rag .op'):$$('#mp button,#tab button')).filter(n=>rA||(!n.closest('#rag')&&n.offsetParent&&getComputedStyle(n).visibility!=='hidden'));if(!f.length)return;
    const i=f.indexOf(document.activeElement);
    if(ev.shiftKey&&(i<=0)){ev.preventDefault();f[f.length-1].focus()}
    else if(!ev.shiftKey&&(i===f.length-1||i<0)){ev.preventDefault();f[0].focus()}
  }
});
/* a tappa cominciata Indietro, Esc e la X chiedono prima di uscire; se non si è fatto niente, o a tappa finita, no */
const chiede=()=>S&&!S.fine&&S.mode!=='extra'&&(S.i>0||!!(S.f||S.x.t||S.x.o!=null||S.x.w?.length||S.x.ok?.length));
addEventListener('popstate',ev=>{
  const prima=ora_,s=history.state||{m:1,n:0},torna=()=>{ora_=s;spingi(prima)};
  ora_=s;
  if($('#cd').open||$('#dl').open){if($('#cd').open)$('#cd').close();if($('#dl').open)$('#dl').close();if(!via_){torna();return}}
  if(M.volo){M.salta(1);torna();return}
  if(!$('#ov').hidden){
    if(!via_&&chiede()){torna();chiediUscita();return}
    via_=0;chiudiOv();if(!s.m&&!s.g)return;
  }
  via_=0;
  if(s.m||s.g){if(M.ape){raggiVia();return}const u=mappaU;mappaU=null;entraMappa({u});return}
  if(M.ape){raggiVia(1);esceMappa();return}
  vistA(s.r?'rip':'via');
});
let tR=0;
addEventListener('resize',()=>{clearTimeout(tR);tR=setTimeout(()=>{if(!S){dipingi();filo(false);finale()}else dipingi()},120)});
new MutationObserver(dipingi).observe(document.documentElement,{attributeFilter:['data-theme']});
addEventListener('pageshow',ev=>{if(ev.persisted){applica();if(!S&&!M.ape)casa()}});

/* ---------- chi esce e torna ritrova tutto: schermata, punto della pagina, esercizio, strumento, mappa ---------- */
const CHIAVE_DOVE='asvakorean-dove';let pronto_=0,tD=0;
function segnaDove(){
  if(!pronto_)return;clearTimeout(tD);
  const o={t:Date.now(),v:P.v,y:Math.round(scrollY),vista:M.volo?'via':M.ape?'mappa':vista};
  if(M.ape&&!M.volo){o.y=0;o.cam=M.cam;if(rag)o.g=rag.i}
  if(S&&!S.fine&&!$('#ov').hidden){o.s=S.id;o.sy=Math.round($('#co').scrollTop);if(S.mode==='topik'||S.mode==='esempio')delete o.s}
  if($('#dl').open&&$('#dl').getAttribute('aria-label')==='Strumenti'&&window.STRUMENTI)o.str=STRUMENTI.dove();
  if($('#dl').open&&$('#dl').getAttribute('aria-label')==='Libretto'&&window.LIBRETTO)o.lb=LIBRETTO.dove();
  try{localStorage.setItem(CHIAVE_DOVE,JSON.stringify(o))}catch(e){}
}
const segnaPoi=()=>{clearTimeout(tD);tD=setTimeout(segnaDove,250)};
addEventListener('scroll',segnaPoi,{passive:true,capture:true});
document.addEventListener('click',segnaPoi);addEventListener('popstate',segnaPoi);
document.addEventListener('visibilitychange',()=>{if(document.hidden){tieni();segnaDove();salvaPSubito()}});
addEventListener('pagehide',()=>{tieni();segnaDove();salvaPSubito()});
async function riapri(o){
  const id=o.s,[a,b]=String(id).split(':'),qui=tuttiIds()[P.v];
  if(a==='extra')apriExtra(b);
  else if(a==='esame')await apriEsame(b);
  else if(a==='J'){const c=P.corso[id];if(c&&c.p)await apriProva(c.p)}
  else if(b!=null&&a===qui)await apriSezione(b,$(`.nd [data-s="${b}"]`)&&null);
  else{const q=leggiJSON(CHIAVE_QUI,{})[id];if(q&&q.l){const items=await risolviItems(q.l.map(z=>z[0]).filter(k=>k!=='T'));if(items.length)apriEsercizi({id,mode:'ripasso',items,riprendi:1})}}
  if(S&&o.sy)requestAnimationFrame(()=>{$('#co').scrollTop=o.sy});
}
/* ---------- avvio ---------- */
applica();
caricaVoci();
history.scrollRestoration='manual';
{
  /* la cronologia parte sempre dalla mappa; un ricaricamento tiene quella che c'è */
  const h=history.state,D=leggiJSON(CHIAVE_DOVE,null),suo=D&&D.v===P.v,o=suo?D:{vista:'via'};
  if(!h||h.n==null){ora_={m:1,n:0};history.replaceState(ora_,'')}else ora_=h;
  const v=h&&h.n!=null?(h.m||h.g?'mappa':h.r?'rip':h.s?o.vista==='rip'?'rip':'via':'via'):o.vista;
  if(v==='rip'){vista='rip';$('#casa').hidden=true;$('#rip').hidden=false}
  casa();
  if(v==='mappa'){entraMappa({subito:1,cam:o.cam&&o.cam.k<9?o.cam:null,u:o.g??null}).then(()=>{pronto_=1})}
  else{
    if(!h||h.n==null){spingi({v:1});if(v==='rip')spingi({r:1})}
    if(suo&&o.y)scrollTo(0,o.y);else portaOra();
    /* un esercizio lasciato aperto si riapre; dopo un giorno resta «Lasciata a metà» sul percorso */
    const fr=o.s&&(h&&h.s||Date.now()-o.t<864e5)?riapri(o).catch(()=>{}):Promise.resolve();
    fr.then(()=>{if(!S&&ora_.s)history.back();if(Date.now()-o.t<864e5){if(o.str)strumenti(o.str);else if(o.lb)libretto(o.lb)}pronto_=1});
  }
}
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
