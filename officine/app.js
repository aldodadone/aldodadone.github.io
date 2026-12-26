/* Officine Asva · l'app: otto commesse su un tavolo.
   Dati e immagini restano sul dispositivo; il motore scrive e rilegge i file. */
{
const M=Motore,CH='officine-asva-v1',RAD=document.documentElement;
const A=document.getElementById('app'),U=M.UNITA,mq=matchMedia('(prefers-reduced-motion:reduce)'),quieto=()=>mq.matches||RAD.dataset.movimento==='ridotto';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
let n=0,tocco={x:180,y:300},orig=null,pila=[];

/* ---- dati sul dispositivo: stessa forma di sempre, con in più le tavole viste e le tre risposte ---- */
const leggi=()=>{try{const d=JSON.parse(localStorage.getItem(CH));if(d&&d.versione===1)return d}catch(e){}return M.statoIniziale()};
let dati=leggi(),attesa;
const salva=()=>{clearTimeout(attesa);attesa=0;try{localStorage.setItem(CH,JSON.stringify(dati))}catch(e){dire('Non riesco a salvare su questo dispositivo: scarica i file prima di uscire.')}};
const poi=()=>{clearTimeout(attesa);attesa=setTimeout(salva,250)};
addEventListener('pagehide',()=>attesa&&salva());document.addEventListener('visibilitychange',()=>{if(document.hidden&&attesa)salva()});
/* due schede aperte insieme non si cancellano il lavoro a vicenda */
addEventListener('storage',e=>{if(e.key===CH&&!attesa)dati=leggi()});
const VUOTA={criteri:[],testo:'',chiusa:null},u_=k=>M.unitaDi(dati,k)||VUOTA;
const lavora=k=>{if(!dati.iniziato)dati.iniziato=Date.now();const u=M.apri(dati,k,Date.now());if(!u.viste)u.viste={};poi();return u};
/* la relazione è un testo solo: le tre risposte si ricordano a parte */
const unisci=p=>p.map(x=>x.trim()).filter(Boolean).join('\n\n');
const parti=k=>{const u=u_(k);return u.parti&&unisci(u.parti)===(u.testo||'').trim()?u.parti:[u.testo||'','','']};
const chiusa=k=>!!u_(k).chiusa,par=k=>M.contaParole(u_(k).testo),veri=k=>u_(k).criteri.filter(Boolean).length,MIN=M.PAROLE_MINIME;
/* dove sei dentro ogni unità: vale finché la scheda è aperta (vedi POSTO, in fondo) */
const daFare=k=>{const i=[0,1,2,3,4,5,6].findIndex(j=>!u_(k).criteri[j]);return i<0?7:i};
const st={},S=k=>st[k]||(st[k]={cap:0,pla:0,pt:0,ic:chiusa(k)?0:daFare(k),ir:0});

/* ---- immagini dei lavori: IndexedDB, un'unità alla volta ---- */
const lavori={};let db;
const base=()=>db=db||new Promise(ok=>{try{const r=indexedDB.open('officine-asva-lavori',1);r.onupgradeneeded=()=>r.result.createObjectStore('lavori');r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch(e){ok(null)}});
const immagini=async k=>{if(lavori[k])return lavori[k];const d=await base();const v=d?await new Promise(ok=>{try{const r=d.transaction('lavori').objectStore('lavori').get(String(k));r.onsuccess=()=>ok(r.result);r.onerror=()=>ok()}catch(e){ok()}}):null;return lavori[k]=lavori[k]||v||[]};
const conserva=async(k,l)=>{lavori[k]=l;const d=await base(),bene=d&&await new Promise(ok=>{try{const t=d.transaction('lavori','readwrite');t.objectStore('lavori').put(l,String(k));t.oncomplete=()=>ok(1);t.onerror=t.onabort=()=>ok(0)}catch(e){ok(0)}});if(!bene)dire('Le immagini non si salvano su questo dispositivo: chiudi l’unità e scarica il file prima di uscire.');return bene};
/* 1400 px sul lato lungo, in JPEG: il file resta leggero */
const comprimi=f=>new Promise(ok=>{const u=URL.createObjectURL(f),i=new Image(),fine=v=>{URL.revokeObjectURL(u);ok(v)};i.onerror=()=>fine(null);i.onload=()=>{const z=Math.min(1,1400/Math.max(i.width,i.height)),t=document.createElement('canvas');t.width=Math.max(1,Math.round(i.width*z));t.height=Math.max(1,Math.round(i.height*z));const p=t.getContext('2d');p.fillStyle='#fff';p.fillRect(0,0,t.width,t.height);p.drawImage(i,0,0,t.width,t.height);fine({nome:f.name.replace(/\.[^.]+$/,''),dati:t.toDataURL('image/jpeg',.78)})};i.src=u});
const scarica=(nome,testo)=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([testo],{type:'text/markdown;charset=utf-8'}));a.href=u;a.download=nome;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000)};

/* messaggio breve, letto anche dai lettori di schermo */
const DI=document.getElementById('dire');let td;
const dire=t=>{DI.textContent=t;clearTimeout(td);td=setTimeout(()=>DI.textContent='',7000)};

/* riempie le schede quanto basta allo schermo: niente scorrimento verticale.
   Un blocco che non ci sta passa alla scheda dopo; un paragrafo si divide tra due frasi, o tra due parole */
function impagina(g,bl){g.textContent='';let c;const nuova=()=>{c=document.createElement('article');c.className='ca';g.append(c)},el=h=>{const t=document.createElement('template');t.innerHTML=h;return[...t.content.children]},pieno=()=>c.scrollHeight>c.clientHeight+1;
 for(const b of bl){if(b.n||!c)nuova();const e=el(b.h),x=e[0];c.append(...e);if(!pieno())continue;
  if(c.children.length>e.length&&(x.tagName!=='P'||x.className)){e.forEach(q=>q.remove());nuova();c.append(...e);continue}
  if(x.tagName==='P'){let resto=x.innerHTML.match(/[^.!?]+(?:[.!?]+(?!\s|<|$)[^.!?]*)*[.!?»”)]*(?:\s+|$)|<[^>]+>/g)||[x.innerHTML];if(resto.join('')!==x.innerHTML)resto=[x.innerHTML];
   let p=x;p.innerHTML='';while(resto.length){let q=0,t='';while(q<resto.length){p.innerHTML=t+resto[q];if(pieno())break;t+=resto[q++]}
    if(!q){if(c.children.length===1){/* frase più lunga dello spazio: si divide tra due parole */const f=resto.shift();p.innerHTML=f;if(pieno()&&!f.includes('<')){const v=f.split(/(?<=\s)/);let a=v.length-1;while(a>1){p.textContent=v.slice(0,a).join('');if(!pieno())break;a--}resto.unshift(v.slice(a).join(''))}if(!resto.length)break}}else{p.innerHTML=t;resto.splice(0,q);if(!resto.length)break}
    if(!q&&p.innerHTML&&c.children.length>1)p.remove();p=document.createElement('p');nuova();c.append(p)}}}
 return g.children.length}
const testa=(p,t,ind=true,x='')=>`<header class="t">${ind?'<button type="button" class="ind" data-ind aria-label="Torna indietro">‹</button>':''}<div><small>${p}</small><h1 tabindex="-1">${t}</h1></div>${x}</header>`;
/* un capitolo è un gruppo di tavole: la commessa ('com') o un capitolo dello studio (0, 1, 2…) */
const cap=(i=S(n).cap)=>i==='com'?commessa(U[n-1]):TAV[n][i];
const segni=()=>u_(n).viste||{},conta=i=>chiusa(n)?cap(i).c.length:cap(i).c.filter((_,j)=>segni()[i+'.'+j]).length,finito=i=>conta(i)===cap(i).c.length;
const primo=i=>Math.max(0,cap(i).c.findIndex((_,j)=>!segni()[i+'.'+j]));
const studiato=()=>TAV[n].every((_,i)=>finito(i)),iniziato=()=>TAV[n].some((_,i)=>conta(i)),pieno=k=>veri(k)===7&&par(k)>=MIN;
const VISTO='<svg class="vis" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16"/><path d="M9.500 16.800l4.600 4.600 8.800-10.200" pathLength="1"/></svg>',bollo=x=>x?`<span class="bo">${VISTO}<span class="sr">Completato</span></span>`:'';
/* il filo: dove sei si legge per intero, il fatto ha il visto, il resto aspetta piccolo e leggero.
   v: [nome, fatto, iniziato] */
const fila=(v,q,d,e)=>`<nav class="filo" aria-label="${e}">${v.map(([x,f,c],i)=>`<button type="button" data-${d}="${i}" ${i===q?'aria-current="step"':`class="${f?'si':c?'':'no'}"`} aria-label="${i+1}. ${x}${f?', completato':''}">${f?VISTO:''}${i===q?`<span>${x}</span>`:f?'':i+1}</button>`).join('')}</nav>`;
const filo=()=>S(n).cap==='com'?fila(cap().c.map((x,j)=>[x[1],chiusa(n)||segni()['com.'+j],0]),S(n).pla,'pl','Parti della commessa'):fila(TAV[n].map((c,i)=>[c.t,finito(i),conta(i)]),S(n).cap,'cp','Capitoli');
const FASI=[['com','Commessa'],['stu','Studia'],['lav','Lavori'],['ver','Verifica']];
const stato=k=>chiusa(k)?'Chiusa':M.unitaDi(dati,k)?'In corso':'Da iniziare';
const cima=f=>{const i=FASI.findIndex(x=>x[0]===f);return testa(`Unità ${n} · ${U[n-1].titolo}`,FASI[i][1])};
/* due inchiostri che si sovrappongono sulla carta, come in stampa */
const g=(x,h=60)=>`<svg viewBox="0 0 140 ${h}" aria-hidden="true">${x}</svg>`,r=(x,y,w,h,c,q=3,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" class="${c}" ${o}/>`,c=(x,y,q,k)=>`<circle cx="${x}" cy="${y}" r="${q}" class="${k}"/>`,l=(d,k='tr')=>`<path d="${d}" class="${k}"/>`;
const ARTE=[
g(r(4,4,118,24,'n',6)+r(4,35,78,10,'v',5)+r(4,52,44,4,'o',2)),
g(l('M2 50H138M2 26H138','fi')+'<text x="4" y="50" class="n" style="font:600 62px \'Space Grotesk\'">A</text><text x="58" y="50" class="v" style="font:600 62px \'Space Grotesk\'">a</text>'+c(116,43,7,'o')),
g([0,1,2,3].map(i=>r(4+i*34,2,28,56,'co',4)).join('')+r(4,8,62,26,'n',5)+r(72,8,28,10,'o',4)+r(72,40,62,12,'v',5)),
g(c(46,30,27,'v')+c(72,30,27,'o')+c(98,30,27,'m')),
g('<g opacity=".28">'+c(98,20,12,'o')+l('M4 58 42 16 68 44 84 30 136 58Z','v')+'</g><svg x="34" y="6" width="50" height="48" viewBox="34 6 50 48">'+l('M4 58 42 16 68 44 84 30 136 58Z','v')+'</svg>'+l('M34 18V6H46M72 6H84V18M84 42V54H72M46 54H34V42')),
g(l('M0 57H140','fi')+r(8,4,37,50,'v',4)+c(26,22,10,'cr')+r(14,40,25,6,'cr',3)+r(66,20,25,34,'v',3)+c(78.500,32,6.500,'cr')+r(70,44,17,4,'cr',2)+r(110,34,15,20,'v',2.500)+c(117.500,41,4,'cr')),
g(r(6,3,38,54,'v',5)+c(25,22,11,'gl')+r(56,17,40,40,'v',5)+c(76,33,11,'gl')+r(108,8,27,49,'v',5)+c(121.500,26,9,'gl')),
g(l('M16 42C40 -6 50 66 74 26S108 12 122 22')+c(16,42,8,'co2')+c(46,29,8,'o')+c(74,26,8,'o')+c(99,15,8,'v')+c(124,24,14,'n'))],
PEZZI=[
g(r(24,6,92,50,'o',8)+l('M28 12 70 38 112 12')),
g(l('M70 14C56 5 38 5 22 9V53C38 49 56 49 70 57Z','v')+l('M70 14C84 5 102 5 118 9V53C102 49 84 49 70 57Z','n')+l('M34 20C43 18 52 19 60 23M34 31C43 29 52 30 60 34M80 23C88 19 97 18 106 20','cl')),
g(r(24,4,44,40,'o',6)+r(50,12,44,40,'v',6)+r(76,18,42,40,'m',6)),
g([0,1,2].map(i=>c(32,10+i*20,8,i<2?'v':'co2')+r(50,6+i*20,[66,48,58][i],8,'n',4)).join('')+l('M28 10l3 3 5-6M28 30l3 3 5-6','cl'))];
const testo=()=>{const x=cap().c[S(n).pla],t=document.createElement('template');t.innerHTML=x[3];return[...t.content.children].flatMap(e=>e.tagName==='UL'?[...e.children].map(q=>({h:`<ul>${q.outerHTML}</ul>`})):[{h:e.outerHTML}])};
/* ---- ingresso: pagina iniziale, lettera, percorso ---- */
const LOGO='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="#A9853F"/><circle cx="18" cy="18" r="11.500" fill="#1D3557"/><circle cx="18" cy="18" r="6" fill="#1F6A63"/><circle cx="35" cy="36" r="3.400" fill="currentColor"/></svg>',capo=(a,b,x='')=>`<header class="t"><a class="ind" href="../index.html" aria-label="Aldo Dadone, torna al sito">${LOGO}</a><div><small>${a}</small><h1 tabindex="-1">${b}</h1></div>${x}</header>`;
const PER=['per il centro «Ponte»','per il cinema Farnese','per Arte & Moda','per il festival «Voci»','per «Terra Comune»','per «La Casa»','per il festival «Voci»','per chi scegli tu'];
/* tre manifesti, e un otto fatto di cerchi */
const anelli=(x,y,q,cc)=>[1,.68,.38].map((k,i)=>`<circle cx="${x}" cy="${y}" r="${(q*k).toFixed(1)}" fill="${cc[i]}"/>`).join('');
const QUADRO=()=>`<svg viewBox="0 0 400 330" aria-hidden="true"><g transform="rotate(-9 90 200)"><rect x="34" y="66" width="150" height="212" rx="20" fill="#16233B" opacity=".12"/><rect x="30" y="58" width="150" height="212" rx="20" fill="#1F6A63"/><circle cx="105" cy="140" r="46" fill="#E9BE6B"/><rect x="54" y="214" width="102" height="14" rx="7" fill="#FBF9F4"/><rect x="54" y="238" width="62" height="10" rx="5" fill="#FBF9F4"/></g><g transform="rotate(9 310 200)"><rect x="224" y="66" width="150" height="212" rx="20" fill="#16233B" opacity=".12"/><rect x="220" y="58" width="150" height="212" rx="20" fill="#B4553B"/><rect x="244" y="84" width="102" height="30" rx="10" fill="#FBF9F4"/><rect x="244" y="126" width="70" height="14" rx="7" fill="#E9BE6B"/><path d="M220 230 268 176 304 214 326 192 370 236V250Q370 270 350 270H240Q220 270 220 250Z" fill="#1D3557"/></g><rect x="106" y="18" width="196" height="296" rx="24" fill="#16233B" opacity=".14"/><rect x="102" y="10" width="196" height="296" rx="24" fill="#FBF9F4"/>${anelli(200,88,52,['#D09A3A','#1D3557','#FBF9F4'])}${anelli(200,190,64,['#1F6A63','#D09A3A','#FBF9F4'])}<rect x="126" y="268" width="148" height="10" rx="5" fill="#1D3557"/><rect x="126" y="284" width="88" height="7" rx="3.500" fill="#B4553B"/></svg>`;
const comeTi=()=>dati.saluto&&(dati.nome||'').startsWith(dati.saluto)?dati.saluto:(dati.nome||'').split(' ')[0];
const PASSI=()=>[[PEZZI[0],'Una richiesta','Leggi chi ti scrive, che cosa gli serve e con quali limiti.'],[PEZZI[1],'Lo studio','Capitoli brevi con tavole illustrate, su misura per quel lavoro.'],[PEZZI[2],'Il tuo lavoro','Lo fai con gli strumenti che hai e carichi fino a otto immagini.'],[PEZZI[3],'La verifica','Sette criteri e trecento parole per spiegare le tue scelte.'],[FOGLI[4],'Portfolio e attestato',dati.nome?`Dopo l’ottava unità, a nome di ${esc(dati.nome)}.`:'Dopo l’ottava unità, da stampare o salvare in PDF.']];
let aperta=false,visto=false;
const V={
lan(){return `<header class="t"><a class="ind" href="../index.html" aria-label="Aldo Dadone, torna al sito">${LOGO}</a><div><b class="ma">Officine Asva</b></div></header><div class="la"><div class="ill">${QUADRO()}</div><div class="di">${INGRESSO}</div></div><div class="r"><button type="button" class="b" data-va="gui">Guida</button><button type="button" class="b v" data-f="entra">${dati.benvenuto?'Riprendi':'Comincia'}</button></div>`},
let(){const bz=dati.bozza,nm=bz?bz[0]:comeTi();if(bz)aperta=true;return testa('Officine Asva','Ti do il benvenuto')+`<div class="ltr"><button type="button" class="bus" data-f="busta"${aperta?' hidden':''}><svg viewBox="0 0 300 200" aria-hidden="true"><rect x="4" y="4" width="292" height="192" rx="22" fill="#FBF9F4"/><path d="M12 188 118 98M288 188 182 98" fill="none" stroke="#16233B" stroke-opacity=".25" stroke-width="2.500" stroke-linecap="round"/><g class="lem"><path d="M10 14Q14 6 26 5H274Q286 6 290 14L166 116Q150 128 134 116Z" fill="#E9DDC2" stroke="#FBF9F4" stroke-width="3"/><circle cx="150" cy="112" r="24" fill="#B4553B"/><circle cx="150" cy="112" r="15" fill="#D09A3A"/><circle cx="150" cy="112" r="7" fill="#1F6A63"/></g></svg><b>C’è una lettera per te</b><span>Tocca per aprirla</span></button>
<form class="car" id="lettera"${aperta?'':' hidden'}><p><b>Ciao,</b></p><p>Officine Asva è un tavolo di lavoro: sopra ci sono otto commesse di grafica, inventate ma simili a quelle che ho ricevuto davvero.</p><p>Leggi che cosa serve, studi il necessario e fai il lavoro con gli strumenti che hai. Non c’è fretta: prova, sbaglia e rifai.</p>${window.FIRMA||'<p>Aldo Dadone</p>'}<fieldset><legend>E tu, come ti chiami?</legend><label><span>Nome</span><input name="nome" type="text" required maxlength="40" autocomplete="given-name" value="${esc(nm)}"></label><label><span>Cognome</span><input name="cognome" type="text" required maxlength="40" autocomplete="family-name" value="${esc(bz?bz[1]:(dati.nome||'').slice(nm.length).trim())}"></label><p>Compariranno così sull’attestato finale. Restano su questo dispositivo.</p></fieldset></form></div><div class="r"><button type="button" class="b" data-f="dopo">${aperta?'Lo scrivo dopo':'Salta la lettera'}</button><button class="b v" form="lettera" data-poi${aperta?'':' hidden'}>Avanti</button></div>`},
per(){const nm=comeTi();return testa(nm?'Piacere, '+esc(nm):'Officine Asva','Ecco come funziona')+`<div class="via"><i class="fl" aria-hidden="true"></i><ol>${PASSI().map((p,i)=>`<li><span class="ic t${i%3}">${p[0]}</span><div><b>${p[1]}</b><p>${p[2]}</p></div></li>`).join('')}</ol></div><nav class="uti" aria-label="Link utili"><button type="button" class="b" data-va="gui">Guida</button><button type="button" class="b" data-va="imp">Testo e colori</button><a class="b" href="../contatti.html">Scrivimi</a></nav><div class="r"><button type="button" class="b" data-f="percorso" aria-label="Rivedi l’animazione">▶</button><button type="button" class="b v" data-f="tavolo">Vai alle commesse</button></div>`},
casa(){const k=[1,2,3,4,5,6,7,8].filter(k=>M.unitaDi(dati,k)&&!chiusa(k)).sort((a,b)=>u_(b).avvio-u_(a).avvio)[0],nm=comeTi();return capo(nm?'Ciao, '+esc(nm):'Officine Asva',k?'Riprendiamo da qui?':'Otto commesse di grafica',k?`<button type="button" class="b v rip" data-u="${k}">Unità ${k} ›</button>`:'')+`<div class="gu">${U.map((u,i)=>{const k=i+1,t=stato(k);
 return `<button type="button" class="un" data-u="${k}">${ARTE[i]}${bollo(chiusa(k))}<span class="nm"><b>${u.titolo}</b><i>${t==='Da iniziare'?PER[i]:t}</i></span></button>`}).join('')}</div><nav class="r" aria-label="Altre pagine">${[['gui','Guida'],['por','Portfolio'],['imp','Impostazioni']].map(x=>`<button type="button" class="b" data-va="${x[0]}">${x[1]}</button>`).join('')}</nav>`},
tav(){const v=veri(n),l=lavori[n].length,no=TAV[n].length,R=[['com','Commessa',finito('com')?'Letta':conta('com')?'In corso':'Da leggere',finito('com')],['stu','Studio',iniziato()?`${TAV[n].filter((_,i)=>finito(i)).length} di ${no} capitoli`:`${no} capitoli`,studiato()],['lav','Lavori',l?`${l} di 8 immagini`:chiusa(n)?'Nessuna immagine':'Fino a 8 immagini',l>0],['ver','Verifica',`${v} di 7 criteri`,pieno(n)]];
 const q=chiusa(n)?['data-f="file"','Scarica il file']:!finito('com')?['data-va="com"','Leggi la commessa']:!studiato()?['data-va="stu"',iniziato()?'Continua lo studio':'Comincia lo studio']:!l?['data-va="lav"','Aggiungi i tuoi lavori']:!pieno(n)?['data-va="ver"','Vai alla verifica']:['data-f="chiudi"','Chiudi l’unità'];
 return testa(`Unità ${n} di 8${chiusa(n)?' · chiusa il '+M.formattaData(u_(n).chiusa):''}`,U[n-1].titolo)+`<p class="m">${U[n-1].sintesi}</p><div class="tv">${R.map((r,i)=>`<button type="button" class="tl" data-va="${r[0]}">${PEZZI[i]}${bollo(r[3])}<b>${r[1]}</b><span class="st">${r[2]}</span></button>`).join('')}</div><div class="r"><button type="button" class="b v" ${q[0]}>${q[1]}</button></div>`},
stu(){
 return cima('stu')+`<div class="gu cap6">${TAV[n].map((c,i)=>{const v=conta(i);return `<button type="button" class="un" data-cap="${i}">${scena(c.s)}${bollo(finito(i))}<span class="nm"><b>${c.t}</b><i>${v?v===c.c.length?'Completato':`${v} di ${c.c.length} tavole`:`${c.c.length} tavole`}</i></span></button>`}).join('')}</div>`},
/* Libro: la tavola resta ferma, il testo si sfoglia di lato solo se non ci sta */
cap(){const s=S(n),c=cap(),j=s.pla,x=c.c[j],ht=x[0][0]==='<';if(!chiusa(n)&&!segni()[s.cap+'.'+j])lavora(n).viste[s.cap+'.'+j]=1;
 return testa(`${s.cap==='com'?'Unità '+n+' · Commessa':c.t} · ${j+1} di ${c.c.length}`,x[1],true,(ht?'':'<button type="button" class="ri" data-f="rivedi" aria-label="Anima la tavola"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500z"/></svg></button>')+filo())+`<div class="uno ${x[5]||''}"><div class="sc t${j%3}">${ht?x[0]:scena(x[0],1)}${x[4]||''}</div><div class="tx"><h2>${x[2]}</h2><div class="gi te" tabindex="0" role="group" aria-label="Testo della tavola"></div></div></div><div class="r"><button type="button" class="b" data-f="lin" aria-label="Indietro">‹</button><p class="m pu"></p><button type="button" class="b v" data-f="lav" aria-label="Avanti">›</button></div>`},
/* otto posti: si vede subito quanti ne mancano */
lav(){const l=lavori[n],x=chiusa(n);return testa(`Unità ${n} · Lavori`,l.length?`${l.length} di 8 immagini`:x?'Nessuna immagine':'Le tue immagini')+`<div class="gu posti">${Array.from({length:8},(_,i)=>i<l.length?`<figure class="po pi"><img src="${l[i].dati}" alt="Immagine ${i+1}: ${esc(l[i].nome||'senza nome')}"><figcaption>${esc(l[i].nome||'Immagine '+(i+1))}</figcaption>${x?'':`<button type="button" class="tog" data-via="${i}" aria-label="Togli ${esc(l[i].nome||'l’immagine '+(i+1))}">×</button>`}</figure>`:i===l.length&&!x?'<label class="po pp"><input type="file" accept="image/*" multiple class="sr" data-img><span aria-hidden="true">+</span><b>Aggiungi</b></label>':`<div class="po" aria-hidden="true">${i+1}</div>`).join('')}</div><div class="r"><button type="button" class="b" data-f="prima" aria-label="Torna allo studio">‹</button><p class="m pu"></p><button type="button" class="b v" data-va="ver"><span>Verifica</span> ›</button></div>`},
ver(){const s=S(n),i=s.ic,cr=u_(n).criteri,DO=['Che cosa hai deciso, e in che ordine?','Che cosa hai scartato, e perché?','Perché il risultato rispetta i criteri?'],q=s.ir,x=chiusa(n),PU=`<p class="m pu">${i>6?DO.map((_,j)=>`<i${j===q?' class="qui"':''}></i>`).join(''):''}</p>`,
 h=testa(`Unità ${n} · Verifica`,i<7?`Criterio ${i+1} di 7`:`Relazione · ${q+1} di 3`)+fila([...U[n-1].criteri.map((_,j)=>[`Criterio ${j+1}`,cr[j],0]),['Relazione',par(n)>=MIN,par(n)]],i,'vr','Criteri e relazione'),ind='<button type="button" class="b" data-f="vin" aria-label="Indietro">‹</button>',av='<button type="button" class="b v" data-f="vav" aria-label="Avanti">›</button>';
 if(i<7)return h+`<div class="cr t${i%3}"><p>${esc(U[n-1].criteri[i])}</p></div><div class="r">${ind}${x?PU+av:`<button type="button" class="b" data-f="no" style="flex:1">Non ancora</button><button type="button" class="b v" data-f="si">${VISTO}<span>Sì</span></button>`}</div>`;
 return h+`<div class="rq"><h2>${DO[q]}</h2><textarea aria-label="${DO[q]}" data-rel ${x?'readonly':''} placeholder="${x?'':'Scrivi come lo racconteresti a chi ti ha dato il lavoro.'}">${esc(parti(n)[q])}</textarea><p class="m" id="cp"></p></div><div class="r">${ind}${PU}${q<2?av:x?'<button type="button" class="b v" data-f="file">Scarica il file</button>':'<button type="button" class="b v" data-f="chiudi">Chiudi l’unità</button>'}</div>`},
/* il nome si chiede solo qui, quando serve davvero */
fine(){const mc=7-veri(n),mp=Math.max(0,MIN-par(n)),ok=!mc&&!mp;return testa(`Unità ${n} · ${U[n-1].titolo}`,ok?'Chiudi l’unità':'Manca ancora qualcosa')+(ok?`<form class="cr t1" id="chi"><label for="nome">Che nome vuoi sul file e sull’attestato?</label><input id="nome" type="text" required maxlength="80" autocomplete="name" value="${esc(dati.nome||'')}"><p class="m">Resta su questo dispositivo. Dopo la chiusura puoi rileggere l’unità, ma non modificarla.</p></form><div class="r"><button class="b v" form="chi">Chiudi e scarica il file</button></div>`:`<div class="cr t0">${mc?`<p>${mc===1?'1 criterio':mc+' criteri'} da verificare</p>`:''}${mp?`<p>${mp===1?'1 parola':mp+' parole'} per la relazione</p>`:''}</div><div class="r"><button type="button" class="b v" data-f="manca">Continua la verifica</button></div>`)},
gui(){return testa('Officine Asva','Guida')+'<div class="gi te" tabindex="0" role="group" aria-label="Guida"></div><div class="r"><button type="button" class="b" data-f="gin" aria-label="Indietro">‹</button><p class="m pu"></p><button type="button" class="b v" data-f="gav" aria-label="Avanti">›</button></div>'},
imp(){const g=(k,t,v,q)=>`<fieldset class="sce"><legend>${t}</legend>${v.map(([a,b])=>`<label><input type="radio" name="${k}" value="${a}"${a===q?' checked':''}><span>${b}</span></label>`).join('')}</fieldset>`;
 return testa('Officine Asva','Impostazioni')+`<div class="im">${g('tema','Colori',[['','Come il sistema'],['chiaro','Chiaro'],['scuro','Scuro']],tema())+g('testo','Testo',[['normale','Normale'],['grande','Grande'],['massimo','Molto grande']],RAD.dataset.testo||'normale')+g('contrasto','Contrasto',[['normale','Normale'],['alto','Rinforzato']],RAD.dataset.contrasto||'normale')+g('movimento','Movimento',[['auto','Come il sistema'],['ridotto','Ridotto']],RAD.dataset.movimento||'auto')}
 <div class="ria"><h2>Riprendere da un altro dispositivo</h2><p class="m">Scegli i file .md scaricati alla chiusura: tornano unità, immagini e attestato.</p><label class="b"><input type="file" accept=".md,text/markdown,text/plain" multiple class="sr" data-md>Scegli i file</label></div></div>`},
por(){const q=M.quadro(dati,0);return testa('Officine Asva','Portfolio')+(q.chiuso?`<div class="att"><div class="atb"></div><p class="m">Codice ${M.codiceAttestato(dati)}. Documenta il percorso svolto e non certifica competenze professionali.</p></div><div class="r"><button type="button" class="b" data-f="tutto">Scarica .md</button><button type="button" class="b v" data-f="stampa">Stampa o PDF</button></div>`
 :`<div class="cr t0"><p>${q.completate?`${q.completate} unità ${q.completate===1?'chiusa':'chiuse'} su 8`:'Il portfolio si compone da solo'}</p><p class="m">Quando le otto unità sono chiuse, qui trovi l’attestato e il portfolio con tutti i lavori, pronto da stampare.</p><div class="otto" aria-hidden="true">${U.map((_,i)=>chiusa(i+1)?VISTO:'<i></i>').join('')}</div></div><div class="r"><button type="button" class="b v" data-ind>Torna alle unità</button></div>`)}
};
let ora='casa';
function monta(k){const d=document.createElement('div');d.className='s '+k;d.innerHTML=V[k]();d.dataset.k=k;return d}
/* le schede si impaginano una volta sola e si tengono da parte: l'apertura non aspetta */
const cassa={},chiave=k=>[k,n,k==='cap'?[S(n).cap,S(n).pla]:'',A.clientWidth,A.clientHeight].join();
function pronte(g,k){const c=chiave(k);if(cassa[c])g.innerHTML=cassa[c];else{impagina(g,testo());cassa[c]=g.innerHTML}return g.children.length}
const passoG=g=>g.children[1]?g.children[1].offsetLeft-g.children[0].offsetLeft:1;
const pag=g=>Math.round(g.scrollLeft/passoG(g));
function libro(d,g){const s=S(n),q=pronte(g,'cap'),l=passoG(g),p=d.querySelector('.pu');if(s.pt)g.scrollLeft=Math.min(q-1,s.pt)*l;
 const c=cap().c.length,agg=()=>{const i=q>1?pag(g):0;s.pt=i;p.innerHTML=q>1?`${'<i></i>'.repeat(q)}<span class="sr">Testo ${i+1} di ${q}</span>`:'';p.children[i]?.classList.add('qui');
  const a=d.querySelector('[data-f=lav]'),fine=i>=q-1,u=fine&&s.pla>=c-1,w=prossimo();d.querySelector('[data-f=lin]').disabled=!i&&!s.pla&&s.cap==='com';
  a.innerHTML=u?`<span>${w[2]}</span> ›`:'›';a.setAttribute('aria-label',u?w[1]:'Avanti')};let t;g.onscroll=()=>{clearTimeout(t);t=setTimeout(agg,70)};agg();
 const z=d.querySelector('.sc');if(!quieto()&&z.querySelector('.gd'))anima(z,USCITA+220);
 }
/* il visto appena guadagnato si disegna una volta sola */
let gia={};
function visti(d){if(quieto())return;d.querySelectorAll('.filo .si .vis,.filo [aria-current] .vis,.bo .vis').forEach((e,i)=>{const p=e.closest('button,.po'),k=n+p.dataset.cp+'|'+p.dataset.pl+'|'+p.dataset.vr+'|'+p.dataset.cap+'|'+p.dataset.va+'|'+p.dataset.u;if(gia[k])return;gia[k]=1;if(!pronto)return;
 e.animate([{transform:'scale(.3)',opacity:0},{transform:'scale(1.14)',opacity:1,offset:.65},{transform:'none',opacity:1}],{duration:420,delay:USCITA+180,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});e.querySelector('path').animate([{strokeDasharray:'0 1'},{strokeDasharray:'1 1'}],{duration:320,delay:USCITA+420,easing:'ease-out',fill:'backwards'})})}
let pronto=0;
/* che cosa viene dopo: [dove, frase intera, frase breve] */
function prossimo(){const i=S(n).cap;if(i==='com')return[0,'Comincia lo studio','Studio'];return i<TAV[n].length-1?[i+1,'Avanti: '+TAV[n][i+1].t.toLowerCase(),TAV[n][i+1].t]:['lav','Aggiungi i tuoi lavori','Lavori']}
function apri(i,pl=0,pt=0,v=1){const s=S(n);s.cap=i;s.pla=pl;s.pt=pt;pila=pila.slice(0,2);if(i!=='com')pila.push(['stu',null]);orig={...tocco};lato=v;mostra('cap',v,orig)}
function dopo(d){const k=d.dataset.k;visti(d);d.querySelectorAll('input[data-c]').forEach(regola);if(k==='cap')return libro(d,d.querySelector('.gi'));if(k==='por'&&d.querySelector('.atb'))foglio().then(h=>d.querySelector('.atb').innerHTML=h,()=>dire('Connessione assente: l’attestato si vede appena torna.'));if(k==='gui')return guida(d,d.querySelector('.gi'));if(k==='per'&&!visto){visto=true;percorso(d,430)}
 const a=d.querySelector('[data-rel]');if(a){const c=()=>{d.querySelector('#cp').textContent=`${par(n)} parole su ${MIN}, contando tutte e tre le risposte`};a.oninput=()=>{const p=[...parti(n)],u=lavora(n);p[S(n).ir]=a.value;u.parti=p;u.testo=unisci(p);c()};c()}}
/* la guida è nella pagina come testo semplice: qui diventa schede da sfogliare */
const FOGLI=[PEZZI[0],PEZZI[3],g(l('M14 54 62 12')+c(66,9,5,'m')+r(84,8,42,46,'o',5)+r(92,16,26,6,'n',3)+c(105,37,9,'v')),g(r(34,4,38,52,'v',6)+r(41,12,24,18,'gl',3)+r(41,36,24,4,'cr',2)+r(41,44,16,4,'cr',2)+l('M84 30H118M106 18l12 12-12 12')),g(r(24,5,92,46,'o',6)+r(36,14,52,6,'n',3)+r(36,26,38,4,'cr',2)+c(98,38,10,'v')+l('M93 38l4 4 7-8','cl')),PEZZI[1]];
function guida(d,g){const b=[];GUIDA.forEach((a,i)=>[{outerHTML:`<div class="sc t${i%3}">${FOGLI[i]}</div>`},...a.children].forEach((e,j)=>b.push({h:e.outerHTML,n:!j})));b.splice(b.findIndex((x,i)=>i&&x.n),0,{h:'<p class="ril"><button type="button" class="b" data-f="rileggi">Rileggi la lettera di benvenuto</button></p>'});impagina(g,b);const q=g.children.length,p=d.querySelector('.pu'),[x,y]=d.querySelectorAll('.r .b'),
 agg=()=>{const i=pag(g),u=g.scrollLeft+g.clientWidth>=g.scrollWidth-4;p.innerHTML='<i></i>'.repeat(q)+`<span class="sr">Scheda ${i+1} di ${q}</span>`;p.children[i].classList.add('qui');x.disabled=!i;y.disabled=u};let t;g.onscroll=()=>{clearTimeout(t);t=setTimeout(agg,70)};agg()}
/* Ci si muove sempre in linea retta. In verticale nella presentazione, fino alle otto commesse;
   in orizzontale da lì in poi. Solo transform e opacity, e due schermate non si coprono mai.
   v: 1 avanti, -1 indietro. */
const INTRO=/^(lan|let|per)$/,attesa_=(d,t)=>{d.style.pointerEvents='none';setTimeout(()=>d.style.pointerEvents='',t)};
/* le due schermate scorrono una sotto l'altra, come fogli dello stesso rotolo */
function scendi(x,d,v){const t={duration:640,easing:'cubic-bezier(.3,.1,.15,1)',fill:'both'},su=k=>({transform:`translateY(${k*100}%)`});attesa_(d,320);return[x.animate([{transform:'none'},su(-v)],t),d.animate([su(v),{transform:'none'}],t)]}
/* dentro le commesse: una esce di lato, poi entra l'altra, a partire dai riquadri vicini al dito.
   USCITA: i millisecondi della prima metà */
const lontano=(g,q)=>Math.hypot(Math.max(g.x-q.left,q.right-g.x),Math.max(g.y-q.top,q.bottom-g.y))+2;
const riq=e=>{const a=A.getBoundingClientRect(),b=e.getBoundingClientRect();return{left:b.left-a.left,top:b.top-a.top,right:b.right-a.left,bottom:b.bottom-a.top}};
const USCITA=200;
function onda(x,d,g,v){const R=lontano(g,riq(d)),
 /* tutto quello che c'è nella schermata si muove: i riquadri uno per uno, il resto a blocchi. Niente resta fermo sotto */
 cose=z=>[...z.children].flatMap(e=>e.matches('.gu,.tv,.la')?[...e.children]:[e]).filter(e=>e.offsetParent);
 x.style.background='none';x.style.zIndex=3;
 /* i tocchi aspettano che la schermata nuova si veda */
 attesa_(d,USCITA+90);
 /* prima si misura tutto, poi si muove: una sola lettura della pagina */
 const m=[...cose(d).map(e=>[e,0]),...cose(x).map(e=>[e,1])].map(([e,esce])=>{const q=riq(e),n=Math.hypot((q.left+q.right)/2-g.x,(q.top+q.bottom)/2-g.y);return{e,esce,k:Math.min(1,n/R)}});
 /* una schermata esce del tutto, poi entra l'altra: non si vedono mai insieme */
 return m.map(({e,esce,k})=>{const via=`translateX(${(esce?-32:44)*v}px)`;
  return e.animate(esce?[{opacity:1,transform:'none'},{opacity:0,transform:via}]:[{opacity:0,transform:via},{opacity:1,transform:'none'}],{duration:esce?USCITA-30:460,delay:esce?k*30:USCITA+k*130,easing:esce?'ease-in':'cubic-bezier(.16,.72,.22,1)',fill:'both'})})}
/* lungo il filo si scorre in orizzontale: si muove solo il contenuto, testata e pulsanti restano fermi.
   lato: 1 avanti, -1 indietro, 0 si entra o si esce (vedi sopra) */
let lato=0;const CORPO='.uno,.cr,.rq,.posti';
function scivola(x,d,o){x.style.background='none';x.style.zIndex=3;for(const e of x.children)if(!e.matches(CORPO))e.style.visibility='hidden';
 const w=A.clientWidth,t={duration:460,easing:'cubic-bezier(.3,.1,.15,1)',fill:'both'},m=(z,f)=>z.querySelector(CORPO)?.animate(f,t);
 return[m(x,[{transform:'none'},{transform:`translateX(${-o*w}px)`}]),m(d,[{transform:`translateX(${o*w}px)`},{transform:'none'}])].filter(Boolean)}
let pulisci=()=>{};
function mostra(k,v,g=tocco){const o=lato;lato=0;pulisci();ferma();const x=A.lastElementChild;ora=k;const d=monta(k);passo();
 if(!x||v===undefined){A.replaceChildren(d);dopo(d);return}
 x.inert=true;A.append(d);dopo(d);
 if(quieto())x.style.visibility='hidden';const an=quieto()?[d.animate([{opacity:0},{opacity:1}],{duration:140})]:o?scivola(x,d,o):INTRO.test(x.dataset.k)||INTRO.test(k)?scendi(x,d,v):onda(x,d,g,v);
 pulisci=()=>{pulisci=()=>{};an.forEach(a=>a.cancel());d.style.zIndex='';A.replaceChildren(d)};
 const mio=pulisci;Promise.all(an.map(a=>a.finished)).then(()=>{if(pulisci===mio)mio()},()=>{});
 if(v)d.querySelector('[tabindex="-1"]')?.focus({preventScroll:true})}
const vai=k=>{if(k==='tav')pila=[];pila.push([k==='tav'?'casa':ora,orig]);orig={...tocco};mostra(k,1,orig)},torna=()=>{const p=pila.pop()||['casa',null],g=orig||tocco;orig=p[1];mostra(p[0],-1,g)};
/* il tasto indietro del telefono fa quello che fa la freccia in alto */
let liv=history.state?.p||0,zitto=0;
const passo=()=>{if(zitto)return;const w=/casa|lan/.test(ora)?0:Math.max(1,pila.length);if(w>liv)while(liv<w)history.pushState({p:++liv},'');else if(w<liv){const d=w-liv;liv=w;zitto=1;history.go(d)}};
addEventListener('popstate',e=>{const p=e.state?.p||0;if(zitto){zitto=0;liv=p;return passo()}if(p<liv){liv=p;while(pila.length>p+1)pila.pop();torna()}else if(p>liv)liv=p,passo()});
/* il percorso si compone una volta: il filo avanza e a ogni tappa compare un foglio; meno di due secondi */
function percorso(d,da=0){if(quieto())return;const f=d.querySelector('.fl'),o=f.offsetWidth>f.offsetHeight,e='cubic-bezier(.16,.72,.22,1)';
 f.animate([{transform:o?'scaleX(0)':'scaleY(0)'},{transform:'none'}],{duration:1300,delay:da,easing:'linear',fill:'backwards'});
 d.querySelectorAll('.via li').forEach((l,i)=>{const t={duration:380,delay:da+i*310,easing:e,fill:'backwards'};l.children[0].animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'none'}],t);l.children[1].animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{...t,delay:t.delay+90})})}
const F={
entra(){if(dati.benvenuto)return F.tavolo();const t={...tocco};prendi('attestato').catch(()=>{}).then(()=>{tocco=t;vai('let')})},
/* la linguetta si alza e la lettera esce: mezzo secondo */
busta(){aperta=true;const d=A.lastElementChild,b=d.querySelector('.bus'),c=d.querySelector('.car'),v=d.querySelector('[data-poi]'),fine=()=>{b.hidden=true;d.querySelector('h1').focus({preventScroll:true})};c.hidden=v.hidden=false;d.querySelector('[data-f=dopo]').textContent='Lo scrivo dopo';if(quieto())return fine();
 b.querySelector('.lem').animate([{transform:'none'},{transform:'scaleY(-.72)'}],{duration:240,easing:'ease-in-out',fill:'forwards'});
 b.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(14%)'}],{duration:320,delay:230,easing:'ease-in',fill:'forwards'}).finished.then(fine);
 c.animate([{opacity:0,transform:'translateY(16%) scale(.72)'},{opacity:1,transform:'none'}],{duration:520,delay:210,easing:'cubic-bezier(.16,.72,.22,1)',fill:'backwards'});v.animate([{opacity:0},{opacity:1}],{duration:260,delay:560,fill:'backwards'})},
dopo(){vai('per')},percorso(){percorso(A.lastElementChild)},
tavolo(){dati.benvenuto=true;salva();pila=[];orig=null;mostra('casa',1)},
rileggi(){aperta=true;prendi('attestato').catch(()=>{}).then(()=>vai('let'))},
gin(){scorri(-1)},gav(){scorri(1)},
rivedi(){anima(A.lastElementChild.querySelector('.sc'))},
/* avanti e indietro: prima il testo, poi la tavola */
lav(){const s=S(n),g=A.lastElementChild.querySelector('.te');if(pag(g)<g.children.length-1)return scorri(1);tavola(1)},
lin(){const s=S(n),g=A.lastElementChild.querySelector('.te');if(pag(g)>0)return scorri(-1);tavola(-1,99)},
oltre(){const w=prossimo()[0];if(typeof w==='number')apri(w);else{pila=pila.slice(0,2);orig={...tocco};lato=1;mostra(w,1,orig)}},
/* dai lavori si torna all'ultima tavola dello studio */
prima(){const i=TAV[n].length-1;apri(i,cap(i).c.length-1,99,-1)},
vin(){const s=S(n);lato=-1;if(s.ic===7&&s.ir){s.ir--;return mostra('ver',0)}if(s.ic){s.ic--;return mostra('ver',0)}pila=pila.slice(0,2);const g=tocco;orig=null;mostra('lav',-1,g)},
si(){segna(true)},no(){segna(false)},vav(){const s=S(n);s.ic<7?s.ic++:s.ir++;lato=1;mostra('ver',0)},
chiudi(){vai('fine')},
file(){const f=M.componiFile(dati,n,lavori[n]);if(f)scarica(M.nomeFile(n),f)},
async tutto(){await Promise.all(U.map((_,i)=>immagini(i+1)));const t=M.componiPortfolio(dati,lavori);if(t)scarica('officine-asva-portfolio.md',t)},
stampa,
manca(){S(n).ic=daFare(n);pila=pila.filter(x=>x[0]!=='ver');orig=pila.at(-1)[0]==='tav'?orig:{...tocco};mostra('ver',1)}};
function segna(v){const s=S(n);lavora(n).criteri[s.ic++]=v;lato=1;mostra('ver',0)}
/* l'attestato si scarica solo quando c'è */
const foglio=async()=>{if(!window.attestato)await prendi('attestato');const d=M.datePercorso(dati);return attestato({nome:dati.nome,inizio:M.formattaData(d.inizio),fine:M.formattaData(d.fine),codice:M.codiceAttestato(dati)},ARTE)};
/* ---- portfolio su carta: si compone solo quando si stampa ---- */
async function stampa(){let at;try{at=await foglio()}catch(e){return dire('Connessione assente: riprova tra poco.')}await Promise.all(U.map((_,i)=>immagini(i+1)));const q=document.createElement('div'),P=t=>esc(t).split(/\n{2,}/).map(x=>`<p>${x.replace(/\n/g,'<br>')}</p>`).join('');q.id='carta';
 q.innerHTML=`<section class="at">${at}</section>`+M.riepilogo(dati).map(r=>`<section><small>Unità ${r.n} · dal ${M.formattaData(r.avvio)} al ${M.formattaData(r.chiusa)}</small><h2>${esc(r.titolo)}</h2><h3>Commessa</h3>${P(r.brief)}${(lavori[r.n]||[]).map(e=>`<figure><img src="${e.dati}" alt="${esc(e.nome||'')}"><figcaption>${esc(e.nome||'')}</figcaption></figure>`).join('')}<h3>Criteri verificati</h3><ul>${r.criteri.map(c=>`<li>${c.fatto?'✓':'·'} ${esc(c.testo)}</li>`).join('')}</ul>${r.criteriParziali?`<p>Unità chiusa quando i criteri erano ${r.criteri.length}: quelli aggiunti dopo non sono verificati qui.</p>`:''}<h3>Autovalutazione</h3>${P(r.testo)}</section>`).join('');
 document.body.append(q);await Promise.all([...q.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));addEventListener('afterprint',()=>q.remove(),{once:true});window.print()}
/* ---- impostazioni ---- */
const tema=()=>{try{return localStorage.getItem('aldodadone.tema')||''}catch(e){return''}};
function imposta(k,v){try{if(k==='tema'){if(v)localStorage.setItem('aldodadone.tema',v);else localStorage.removeItem('aldodadone.tema');if(v)RAD.dataset.theme=v==='scuro'?'dark':'light';else delete RAD.dataset.theme;return}
 RAD.dataset[k]=v;localStorage.setItem('officine-asva-impostazioni',JSON.stringify({testo:RAD.dataset.testo||'normale',contrasto:RAD.dataset.contrasto||'normale',movimento:RAD.dataset.movimento||'auto'}))}catch(e){}}
/* ---- file scelti: immagini dei lavori e unità da riprendere ---- */
async function aggiungi(c){const k=n,f=[...c.files],b=(await Promise.all(f.map(comprimi))).filter(Boolean),l=[...lavori[k]],posto=8-l.length;l.push(...b.slice(0,posto));if(b.length){lavora(k);await conserva(k,l)}if(ora==='lav'&&n===k){mostra('lav');A.querySelector('[data-img]')?.focus()}
 if(b.length<f.length)dire('Qualche file non era un’immagine leggibile ed è rimasto fuori.');else if(b.length>posto)dire('Ogni unità tiene otto immagini: le altre sono rimaste fuori.')}
async function riprendi(c){const si=[],gia=[];let no=0;for(const f of c.files){let r;try{r=M.importaTesto(dati,await f.text())}catch(e){r={esito:'scarto'}}if(r.esito==='scarto'){no++;continue}(r.esito==='importato'?si:gia).push(r.n);if(r.elaborati?.length&&(r.esito==='importato'||!(await immagini(r.n)).length))await conserva(r.n,r.elaborati.slice(0,8));delete st[r.n]}
 if(si.length){dati.benvenuto=true;pila=pila.map(x=>x[0]==='lan'?['casa',null]:x)}
 salva();c.value='';const L=(t,x)=>x.length?`${t}: ${x.sort().join(', ')}. `:'';dire(L('Unità riprese',si)+L('Già chiuse qui, lasciate com’erano',gia)+(no?`File non riconosciuti: ${no}.`:''))}
/* una tavola avanti o indietro; ai bordi si passa al capitolo vicino o alla chiusura */
function tavola(v,pt=0){const s=S(n),t=s.pla+v,c=cap().c.length;if(t>=0&&t<c){s.pla=t;s.pt=pt;lato=v;return mostra('cap',0)}
 if(v>0)return F.oltre();if(s.cap===0)return apri('com',3,99,-1);if(s.cap>0)apri(s.cap-1,cap(s.cap-1).c.length-1,99,-1)}
function scorri(v){const g=A.lastElementChild.querySelector('.gi'),l=passoG(g);g.scrollTo({left:(Math.round(g.scrollLeft/l)+v)*l,behavior:quieto()?'auto':'smooth'})}
A.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const r=A.getBoundingClientRect(),c=b.getBoundingClientRect(),d=b.dataset;tocco={x:c.left+c.width/2-r.left,y:c.top+c.height/2-r.top};if(e.clientX||e.clientY){tocco.x=e.clientX-r.left;tocco.y=e.clientY-r.top}
 if(d.via)return conserva(n,lavori[n].filter((_,i)=>i!==+d.via)).then(()=>{mostra('lav');A.querySelector('[data-img]')?.focus()});
 if(d.c){ferma();regola(b)}else if(d.cap||d.va==='com'){const s=S(n);s.cap=d.cap?+d.cap:'com';s.pla=primo(s.cap);s.pt=0;vai('cap')}else if(d.pl){const s=S(n);lato=Math.sign(+d.pl-s.pla);if(lato){s.pla=+d.pl;s.pt=0;mostra('cap',0)}}else if(d.vr){lato=Math.sign(+d.vr-S(n).ic);if(lato){S(n).ic=+d.vr;mostra('ver',0)}}else if(d.cp){const i=+d.cp;if(i!==S(n).cap)apri(i,primo(i),0,i>S(n).cap?1:-1)}else if(d.u){const k=+d.u,t={...tocco};Promise.all([carica(k),immagini(k)]).then(()=>{n=k;tocco=t;vai('tav')},()=>dire('Connessione assente: riprova tra poco.'))}else if('ind' in d)torna();else if(d.va==='ver'&&ora==='lav'){pila=pila.slice(0,2);orig={...tocco};lato=1;mostra('ver',1)}else if(d.va)vai(d.va);else if(d.f)F[d.f]()});
A.addEventListener('change',e=>{const c=e.target,d=c.dataset;if('img' in d)aggiungi(c);else if('md' in d)riprendi(c);else if(c.type==='radio')imposta(c.name,c.value)});
A.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='lettera'){const q=k=>e.target.elements[k].value.trim().replace(/\s+/g,' '),a=q('nome'),b=q('cognome');if(!a||!b)return dire('Scrivi nome e cognome, oppure premi «Lo scrivo dopo».');dati.nome=a+' '+b;dati.saluto=a;delete dati.bozza;salva();return vai('per')}const v=e.target.nome.value.trim();if(!v)return;dati.nome=v;if(M.chiudi(dati,n,Date.now())){salva();F.file();const g=orig;pila=[];orig=null;if(M.quadro(dati,0).chiuso){pila=[['casa',null]];mostra('por',1,tocco)}else mostra('casa',-1,g||tocco)}});
A.addEventListener('input',e=>{if(e.target.dataset.c){ferma();regola(e.target)}const f=e.target.form;/* il nome scritto a metà nella lettera si ritrova */if(f&&f.id==='lettera'){dati.bozza=[f.elements.nome.value,f.elements.cognome.value];poi()}});
/* si sfoglia anche passando il dito sulla tavola */
let dito=null;A.addEventListener('pointerdown',e=>{dito=e.target.closest('.sc')&&!e.target.closest('button,input,label')?[e.clientX,e.clientY]:null});
A.addEventListener('pointerup',e=>{if(!dito)return;const x=e.clientX-dito[0],y=e.clientY-dito[1];dito=null;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.4){const r=A.getBoundingClientRect();tocco={x:e.clientX-r.left,y:e.clientY-r.top};tavola(x<0?1:-1)}});
A.addEventListener('keydown',e=>{if(ora==='cap'&&/Arrow(Left|Right)/.test(e.key)&&e.target.type!=='range'){e.preventDefault();F[e.key==='ArrowRight'?'lav':'lin']()}else if(e.key==='Escape'&&!/casa|lan/.test(ora))torna()});
/* chi aveva cominciato con la versione precedente ha già letto la commessa */
for(let k=1;k<9;k++){const u=M.unitaDi(dati,k);if(u&&!u.chiusa&&!u.viste){u.viste={};if(veri(k)||par(k))for(let j=0;j<4;j++)u.viste['com.'+j]=1}}
const GUIDA=[...A.querySelectorAll('article')],INGRESSO=A.querySelector('.ingresso').innerHTML;
const DOVE={guida:'gui',portfolio:'por',impostazioni:'imp'}[location.hash.slice(1)];
/* chi arriva per la prima volta trova la pagina iniziale, chi ritorna le sue commesse */
const INIZIO=dati.benvenuto||Object.keys(dati.unita).length?'casa':'lan';
if(DOVE)pila=[[INIZIO,null]];
/* chi va altrove e torna, o ricarica, ritrova la schermata dov'era */
const POSTO='officine-asva-posto',alPosto=()=>{try{sessionStorage.setItem(POSTO,JSON.stringify({ora,n,st,visto,pila:pila.map(x=>x[0])}))}catch(e){}};
addEventListener('pagehide',alPosto);document.addEventListener('visibilitychange',()=>{if(document.hidden)alPosto()});
const comincia=()=>{mostra(DOVE||INIZIO);pronto=1};
{let p=null;try{p=DOVE?null:JSON.parse(sessionStorage.getItem(POSTO))}catch(e){}
 if(!p||!V[p.ora]||p.ora===INIZIO||p.ora==='lan'||INIZIO==='lan'&&!INTRO.test(p.ora)&&p.ora!=='gui')comincia();
 else Promise.all([p.n?carica(p.n):0,p.n?immagini(p.n):0,p.ora==='let'?prendi('attestato').catch(()=>{}):0]).then(()=>{n=p.n;visto=p.visto;Object.assign(st,p.st);pila=p.pila.map(k=>[k,null]);mostra(p.ora);pronto=1}).catch(comincia)}
/* il tema può essere cambiato in un'altra pagina del sito */
const TEMA=()=>{const t=tema();if(t)RAD.dataset.theme=t==='scuro'?'dark':'light';else delete RAD.dataset.theme};
addEventListener('pageshow',e=>{if(e.persisted)TEMA()});addEventListener('storage',e=>{if(e.key==='aldodadone.tema')TEMA()});
/* se cambia la misura dello schermo le schede si rifanno */
let rs,lg=A.clientWidth;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{if(A.clientWidth!==lg&&!/ver|fine|imp|let/.test(ora)){lg=A.clientWidth;mostra(ora)}},150)});
}