/* Kit di disegno: ogni tavola è un SVG scritto a mano con questi pochi pezzi */
{
const T1='font-family:\'Space Grotesk\',sans-serif;font-weight:600;font-size:';
const r=(x,y,w,h,c,q=h/2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(q,8)}" class="${c}"/>`;
const c=(x,y,q,k)=>`<circle cx="${x}" cy="${y}" r="${q}" class="${k}"/>`;
const l=(d,k='tr')=>`<path d="${d}" class="${k}"/>`;
const t=(x,y,z,s,k='n',a='start')=>`<text x="${x}" y="${y}" class="${k}" text-anchor="${a}" style="${T1}${z}px">${s}</text>`;
const fo=(x,y,s,i,k='fg')=>`<g transform="translate(${x} ${y}) scale(${s})"><rect width="100" height="141" rx="8" class="${k}"/>${i}</g>`;
const rg=(x,y,ws,k='gr',h=4,p=8)=>ws.map((w,i)=>r(x,y+i*p,w,h,k)).join('');
const pe=(x,y,s,k='n')=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="8" class="${k}"/><path d="M-11 0v-12a11 11 0 0 1 22 0V0z" class="${k}"/></g>`;
const nu=(x,y,n,k)=>c(x,y,12,k)+t(x,y+5,14,n,'cr','middle');
const no=(x,y)=>c(x,y,11,'m')+l(`M${x-4} ${y-4}l8 8M${x+4} ${y-4}l-8 8`,'cl'),si=(x,y)=>c(x,y,11,'v')+l(`M${x-5} ${y}l4 4 7-8`,'cl');
const SC={};
const K=(x,y,w,h,k='fg',q=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" class="${k}"/>`;
const et=(x,y,s)=>s?t(x,y,13.5,s,'n','middle'):'';
const tt=(x,y,z,a,k='n',p=z*1.28)=>a.map((s,i)=>t(x,+(y+i*p).toFixed(1),z,s,k)).join('');
const fr=(a,b,x,y)=>{const g=Math.atan2(y-b,x-a),p=q=>`${(x-8*Math.cos(g+q)).toFixed(1)} ${(y-8*Math.sin(g+q)).toFixed(1)}`;return l(`M${a} ${b}L${x} ${y}M${p(.6)}L${x} ${y}L${p(-.6)}`)};
const fv=(x,y,a,b)=>l(`M${x} ${y}H${x+a}M${x} ${y-4}V${y+4}M${x+a} ${y-4}V${y+4}`,'tr3')+t(x+a/2,y+16,12.500,b,'n','middle');
const vv=(x,y,a,b)=>l(`M${x} ${y}V${y+a}M${x-4} ${y}H${x+4}M${x-4} ${y+a}H${x+4}`,'tr3')+t(x+8,y+a/2+4,12.500,b);
const g=(x,y,q)=>`<g transform="translate(${x} ${y})">${q}</g>`;
const segno=(m,x,y)=>m==='x'?no(x,y):m==='v'?si(x,y):'';
const due=(a,b,la,lb,m='')=>g(14,14,K(0,0,140,146)+a)+g(166,14,K(0,0,140,146)+b)+segno(m[0],152,16)+segno(m[1],304,16)+et(84,182,la)+et(236,182,lb);
const tre=(a,e)=>a.map((x,i)=>g(14+i*100,20,K(0,0,92,122)+x)+et(60+i*100,164,e[i])).join('');
const tel=(x,y,w,h,q)=>g(x,y,K(0,0,w,h,'n',12)+K(4,5,w-8,h-10,'fg',8)+q);
const FO=K(0,0,160,110,'ci',0)+c(136,20,9,'o')+l('M0 70Q30 44 66 62T160 48V110H0Z','vs')+l('M0 92Q50 74 100 84T160 80V110H0Z','v')+K(33,52,4,24,'o2',1)+c(35,46,12,'v')+pe(100,96,1.150,'m')+K(88,84,25,14,'o',2);
/* ritaglio vero: il riquadro prende le proporzioni della cornice */
const foto=(x,y,w,h,v='0 0 160 110',a1=0)=>{let[a,b,p,q]=v.split(' ').map(Number);if(p/q>w/h){const k=q*w/h;a+=(p-k)/2;p=k}else{const k=p*h/w;b+=(q-k)/2;q=k}v=[a,b,p,q].map(z=>+z.toFixed(2)).join(' ');return`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${v}" overflow="hidden">${FO}${a1?c(100,57,15,'anello'):''}</svg>`};
const quattro=a=>a.map((s,i)=>K(22,12+i*46,214,38,'fg',11)+nu(43,31+i*46,i+1,['n','v','o2','m'][i])+t(64,36+i*46,15,s)).join('')+`<g transform="rotate(24 276 96)">${K(267,40,18,92,'o',3)}<path d="M267 132h18l-9 19z" class="n"/>${K(267,32,18,14,'m',3)}</g>`;
const pensa=x=>pe(62,196,1.9,'v')+c(104,124,6,'fg')+c(120,110,9,'fg')+K(118,14,190,104,'fg',30)+x+t(288,84,42,'?','m','middle');
const note=s=>(s.note||[]).map(x=>`<p>${x}</p>`).join('');
const lista=x=>x.paragrafi.map(p=>`<p>${p}</p>`).join('')+(x.elenco?`<ul>${x.elenco.map(e=>`<li>${e}</li>`).join('')}</ul>`:'');
/* [disegno, etichetta breve, frase chiave, testo intero, comandi] */
const F=(k,e,min,max,v,s)=>`<label class="ct"><span>${e}</span><input type="range" data-c="${k}" min="${min}" max="${max}" step="${s}" value="${v}"><output></output></label>`;
const B=(k,a,q=0,m='')=>`<div class="ct cb" role="group" aria-label="Prova">${a.map((x,i)=>`<button type="button" data-c="${k}" data-v="${i}" aria-pressed="${m?false:i===q}"${m?' data-m2':''}>${x}</button>`).join('')}</div>`;
/* le unità dalla 2 alla 8: ogni tavola dice quale paragrafo del modulo spiega.
   L apertura, cifre paragrafi, f figura, e esempio, n nota */
const U=(n,a)=>{const m=D[n];TAV[n]=a.map((x,i)=>{const s=m.sezioni[i],k=(j,v)=>(SC[`${n}.${i}.${j}`]=v,`${n}.${i}.${j}`),te=q=>[...q].map(z=>z==='L'?`<p>${m.lead}</p>`:z==='f'?`<p>${s.figura}</p>`:z==='e'?note(s):z==='n'?`<p>${s.nota.testo}</p>`:`<p>${s.paragrafi[z]}</p>`).join('');
 const o=x.c.map((q,j)=>[k(j,q[0]),q[1],q[2],te(q[3]),q[4]||'']);
 o.push([k('q',pensa(x.q.map((w,j)=>t(136,48+j*26,w.length>18?11.500:13.5,w)).join(''))),'Domanda','Domanda per te',`<p>${s.domanda}</p>`,'','q']);
 if(x.f)o.push([k('f',x.f[0]),'Prima di cominciare',m.chiusura.titolo,lista(m.chiusura)]);
 return{t:x.t,h:s.titolo,s:k('s',x.c[x.s][0]),c:o}})};
window.TAV={};window.KIT={r,c,l,t,fo,rg,pe,nu,no,si,K,et,tt,fr,fv,vv,due,tre,tel,foto,quattro,pensa,note,lista,U,F,B,SC};
/* si scarica solo l'unità che si apre: prima i testi, poi le tavole */
window.D={};window.Moduli={registra:(n,d)=>{D[n]=d}};
const presi={},V=document.currentScript.src.split('?')[1]||'';
const prendi=window.prendi=f=>new Promise((ok,ko)=>{const e=document.createElement('script');e.src=`${f}.js?${V}`;e.onload=ok;e.onerror=()=>{e.remove();ko()};document.head.append(e)});
window.carica=n=>presi[n]=presi[n]||prendi(`testi-${n}`).then(()=>prendi(`tavole-${n}`)).catch(e=>{delete presi[n];throw e});
window.scena=(k,g)=>`<svg viewBox="0 0 320 210" class="z-${k}${g?' gd':''}" data-k="${k}" aria-hidden="true">${SC[k]}</svg>`;
/* comandi: ogni cursore muove il disegno e dice che cosa succede */
const mv=(z,m,s)=>{const e=z.querySelector(`[data-m="${m}"]`);if(e)e.style.transform=s};
const G={
distanza(z,v){const m=v/4;mv(z,'uomo',`translateX(${m*12.6}px)`);mv(z,'tit',`scale(${(.42+v/60*.86).toFixed(3)})`);z.querySelector('.vista').setAttribute('d',`M88 78L${97+m*12.6} 132`);return`${v} mm: si legge a ${String(m).replace('.',',')} m`},
gruppi(z,v){mv(z,'g1',`translateY(${29+v}px)`);mv(z,'g2',`translateY(${51+v*2}px)`);return v<8?'Un gruppo solo':v<16?'Quasi distinti':'Tre gruppi chiari'},
interlinea(z,v){for(let i=0;i<4;i++)mv(z,'i'+i,`translateY(${36+i*v}px)`);const q=v/15;return q.toFixed(1).replace('.',',')+' volte: '+(q<1.35?'le righe si toccano':q<1.65?'si legge bene':'le righe si separano')},
piega(z,v){mv(z,'tx',`translateX(${76-v*1.6}px)`);return v+' mm: '+(v<10?'finisce nella piega':v<19?'ancora stretto':v<24?'il doppio dell’esterno':'anche troppo')},
contrasto(z,v){const q=Math.round(v*2.55);z.style.setProperty('--tono',`rgb(${q},${q},${q})`);const L=a=>a.map(x=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0),k=(L([251,249,244])+.05)/(L([q,q,q])+.05);return k.toFixed(1).replace('.',',')+' a 1: '+(k>=7?'va bene ovunque':k>=4.5?'basta per il testo':k>=3?'solo per i titoli':'non si legge')},
pixel(z,v){const q=v*2.54/300;mv(z,'ft',`scale(${(q/21).toFixed(3)})`);return`${v} pixel: ${q.toFixed(1).replace('.',',')} cm`+(q>=20.9?', copre un A4':'')},
lettere(z,v){mv(z,'let',`scale(${(.25+v/30*1.05).toFixed(3)})`);mv(z,'uo2',`translateX(${v*6}px)`);const q=x=>x.toFixed(1).replace('.0','').replace('.',',');return`${v} m: da ${q(v/3)} a ${q(v/1.5)} cm`},
sfoca(z,v){z.style.filter=v?`blur(${v/2.4}px)`:'';return v<4?'A occhi aperti':v<9?'A occhi socchiusi':'Resta chi comanda'},
corridoio(z,v){mv(z,'lon',`translate(160px,${106-v*1.4}px) scale(${(1.32/(1+(v-1)*.27)).toFixed(3)})`);return(v===1?'1 metro':v+' metri')+(v===2?': locandina in corridoio':v===3?': foglio A3':v>=10?': manifesto da strada':'')}};
window.regola=e=>{const s=e.closest('.sc'),z=s.querySelector('svg'),k=e.dataset.c;if(e.type==='range'){s.querySelector('output').textContent=G[k](z,+e.value);return}
 if('m2' in e.dataset){const on=e.getAttribute('aria-pressed')!=='true';e.setAttribute('aria-pressed',on);z.classList.toggle('l'+e.dataset.v,on)}
 else{const i=+e.dataset.v;e.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===e));z.querySelectorAll('[data-p]').forEach(q=>q.classList.toggle('via',i>0&&+q.dataset.p!==i-1))}};
/* allegati: anteprime vettoriali, i file si scaricano solo se servono */
const FT={'01':[62,41,l('M0 41V24C10 14 20 22 30 16S52 12 62 20V41Z','v')+c(16,24,7,'m')+c(30,22,6,'o')+c(44,25,7,'m')],'02':[42,28,`<g transform="translate(13 28) scale(.42)">${pe(0,0,1,'n')}</g><g transform="translate(28 28) scale(.42)">${pe(0,0,1,'v')}</g>`],'03':[40,60,l('M0 60V22Q20 2 40 22V60Z','v')+l('M20 12V60M0 38H40','cl')],'04':[46,46,r(8,20,30,20,'o',3)+l('M8 24H38M23 20V32','tr')]};
window.allegati=m=>m.map(a=>{const f=a.file,x=f.split('/').pop(),k=x.slice(0,2);let i;
 if(/\.svg$/.test(x))i=`<img src="${f}" alt="" width="120" height="90" loading="lazy">`;
 else if(FT[k]&&/jpg$/.test(x)){const[w,h,s]=FT[k];i=`<svg viewBox="0 0 80 64" aria-hidden="true"><svg x="${40-w/2}" y="${32-h/2}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" class="ci"/>${s}</svg></svg>`}
 else i=`<svg viewBox="0 0 80 64" aria-hidden="true">${/leggi/.test(x)?`<rect x="18" y="12" width="44" height="40" rx="6" class="o"/>`+rg(25,22,[30,24,28],'cr',3,8):`<rect x="19" y="3" width="42" height="58" rx="5" class="fg"/>`+r(25,10,26,6,'n')+rg(25,23,[30,26,30,20],'gr',3,7)+r(25,52,16,4,'o')}</svg>`;
 return`<a class="fi-l" href="${f}" download>${i}<span><b>${a.titolo}</b><i>${a.tipo}</i></span></a>`}).join('');

/* Le tavole si compongono una volta sola, in ordine di lettura, e finiscono nel disegno intero.
   Si animano solo transform e opacity; un tocco su un comando le ferma. */
let corre=[];
window.ferma=()=>{corre.forEach(a=>a.cancel());corre=[]};
window.anima=(sc,k=0)=>{ferma();const f=[...sc.querySelectorAll('svg.gd :is(rect,circle,path,text)')],p=Math.min(75,1300/f.length);
 f.forEach((e,i)=>{const n=e.classList,o=n.contains('fg')?[{transform:'translateY(14px)',opacity:0},{transform:'none',opacity:1}]:e.tagName==='rect'&&!n.contains('pav')?[{transform:'scaleX(0)',transformOrigin:'0 50%'},{transform:'none',transformOrigin:'0 50%'}]:e.tagName==='circle'?[{transform:'scale(.2)',opacity:0,transformOrigin:'50% 50%'},{transform:'none',opacity:1,transformOrigin:'50% 50%'}]:e.tagName==='text'?[{transform:'translateY(5px)',opacity:0},{transform:'none',opacity:1}]:[{opacity:0},{opacity:1}];
  e.style.transformBox='fill-box';corre.push(e.animate(o,{duration:440,delay:k+i*p,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}))})};
/* ---- Commesse: la lettera di chi chiede il lavoro, una tavola per ogni parte ---- */
const lett=(i,nome,ente,o,k)=>`<rect x="46" y="12" width="228" height="164" rx="12" class="fg"/>`+c(76,42,17,k)+t(76,47,14,i,'cr','middle')+t(102,39,15,nome)+t(102,56,ente.length>25?10.6:12,ente,'gr2')+r(62,70,196,1.500,'gr')+t(62,92,14.500,o[0])+t(62,111,14.500,o[1])+l('M34 116L160 172 286 116V190a10 10 0 0 1-10 10H44a10 10 0 0 1-10-10Z','o')+l('M38 198L128 158M282 198L192 158','tr3');
const cal=(g,m,f)=>`<rect x="26" y="24" width="116" height="136" rx="14" class="fg"/>`+l('M26 58V38a14 14 0 0 1 14-14H128a14 14 0 0 1 14 14V58Z','m')+t(84,47,15,m,'cr','middle')+t(84,g.length>2?118:122,g.length>2?17:54,g,'n','middle')+f.map((s,i)=>{const y=98-(f.length-1)*24+i*48;return`<rect x="160" y="${y-19}" width="146" height="38" rx="10" class="fg"/>`+`<rect x="169" y="${y-11}" width="17" height="22" rx="3" class="${['v','n','o'][i]}"/>`+t(194,y+5,13,s)}).join('');
const nien=(x,y,s,d)=>`<rect x="${x}" y="${y}" width="46" height="38" rx="8" class="fg"/>`+d+l(`M${x+4} ${y+34}L${x+42} ${y+4}`,'tm')+t(x+56,y+24,14,s);
Object.assign(SC,{
c1a:lett('GF','Giulia Ferraro','centro di ascolto «Ponte»',['Manifesto A3 per','lo sportello giovani'],'v'),
c1b:`<rect x="22" y="12" width="116" height="164" rx="6" class="fg"/>`+['che cosa offre','a chi si rivolge','come si prenota'].map((s,i)=>nu(40,50+i*46,i+1,'n')+t(57,54+i*46,10,s)).join('')+fv(22,186,116,'A3, 297 mm')+vv(148,12,164,'420')+nien(200,22,'foto',l('M204 54L218 36 228 46 234 40 242 54Z','gr')+c(234,31,3.500,'gr'))+nien(200,76,'logo',c(223,95,11,'gr'))+`<rect x="200" y="130" width="46" height="38" rx="8" class="fg"/>`+l('M208 130h15v38h-15a8 8 0 0 1-8-8v-22a8 8 0 0 1 8-8Z','n')+t(256,146,13,'bianco')+t(256,162,13,'e nero'),
c1c:cal('20','marzo',['PDF di stampa']),
c2a:lett('MD','Marta De Santis','cinema Farnese',['Programma di sala per','la rassegna sul lavoro'],'m'),
c2b:`<rect x="34" y="14" width="112" height="158" rx="6" class="fg"/>`+t(46,40,17,'Il lavoro')+t(46,58,12,'quattro film','v')+rg(46,76,[88,80,86,60],'gr',5,11)+t(46,142,12,'mar 4, 21.15','o2')+t(46,158,12,'mer 5, 19.00','o2')+t(90,196,14,'A5, su carta','n','middle')+`<rect x="206" y="22" width="78" height="146" rx="13" class="n"/><rect x="211" y="30" width="68" height="130" rx="7" class="fg"/>`+t(218,52,13,'Il lavoro')+rg(218,64,[52,48,54,40],'gr',4,9)+t(218,122,10.500,'mar 4, 21.15','o2')+t(218,137,10.500,'mer 5, 19.00','o2')+t(245,196,14,'sul telefono','n','middle'),
c2c:cal('12','marzo',['PDF di stampa','per lo schermo']),
c3a:lett('ER','Elena Ricci','associazione Arte & Moda',['Pieghevole a tre ante','per la mostra di marzo'],'n'),
c3b:`<rect x="26" y="22" width="248" height="142" rx="4" class="fg"/>`+l('M108.700 14V172M191.300 14V172','tg')+[36,122,205].map((x,i)=>r(x,38,[52,46,44][i],10,'n',3)+rg(x,58,[60,56,58,44].map(q=>q-(i?4:0)),'gr',5,11)).join('')+`<rect x="122" y="108" width="56" height="44" rx="4" class="v"/>`+t(150,135,12,'mappa','cr','middle')+t(36,120,11.500,'giorni','o2')+t(36,136,11.500,'e orari','o2')+t(205,120,11.500,'indirizzo','o2')+t(205,136,11.500,'ingresso','o2')+fv(26,178,82.700,'10 cm')+t(192,194,13,'attento alla piega','m','middle')+vv(284,22,142,'21'),
c3c:cal('28','febbraio',['con abbondanze','due colori']),
c4a:lett('PN','Paolo Neri','festival «Voci»',['Locandina 50 × 70','per quattro incontri'],'o2'),
c4b:[['n','fondo','cr'],['fg','testo','n'],['o','accento','n']].map(([k,s,z],i)=>`<rect x="${20+i*62}" y="24" width="54" height="84" rx="12" class="${k}"/>`+t(47+i*62,100,10.5,s,z,'middle')).join('')+t(110,134,14,'tre colori, non di più','n','middle')+`<rect x="214" y="24" width="88" height="84" rx="12" class="n"/>`+t(258,80,38,'Aa','cr','middle')+t(258,134,14,'misuralo','n','middle')+pe(60,200,1.05,'v')+l('M76 170H296','fi2')+t(190,162,13,'si legge anche con poca luce','n','middle'),
c4c:cal('5','aprile',['PDF di stampa','scheda contrasti']),
c5a:lett('CB','Chiara Bonetti','cooperativa «Terra Comune»',['Copertina del rapporto','annuale, A4 e quadrato'],'v'),
c5b:`<svg x="30" y="12" width="116" height="164" viewBox="0 0 116 164"><rect width="116" height="164" rx="6" class="ci"/>${l('M0 164V104C22 78 40 96 60 84S100 70 116 88V164Z','v')+c(38,116,13,'m')+c(66,108,12,'o')+c(92,118,13,'m')+t(10,28,17,'Il lavoro')+t(10,47,17,'che resta')}</svg>`+t(88,196,14,'A4, stampa','n','middle')+`<svg x="180" y="40" width="112" height="112" viewBox="0 0 112 112"><rect width="112" height="112" rx="6" class="ci"/>${l('M0 112V72C22 52 40 66 58 58S96 48 112 62V112Z','v')+c(38,84,12,'m')+c(64,77,11,'o')+c(88,86,12,'m')+t(9,23,14.500,'Il lavoro')+t(9,39,14.500,'che resta')}</svg>`+t(236,172,14,'quadrato, web','n','middle'),
c5c:cal('18','maggio',['PDF A4','JPG 2000 × 2000']),
c6a:lett('SV','Serena Vitale','centro antiviolenza «La Casa»',['Campagna di affissione','70 × 100'],'m'),
c6b:`<rect x="26" y="14" width="84" height="120" rx="6" class="fg"/>`+t(33,46,10.6,'Se hai paura,')+t(33,61,10.6,'non sei sola.')+rg(37,84,[58,50],'gr',4,9)+r(37,118,40,6,'m')+l('M14 170H306','tr')+l('M68 134V170','tr')+pe(248,169,1.200,'v')+l('M240 130L114 62','fi2')+fv(110,184,138,'da quanto lontano')+c(182,34,15,'o')+l('M182 12v-6M182 62v-6M160 34h-6M210 34h-6','tr3')+t(216,30,12.5,'con che luce')+t(216,48,12.5,'in quanto')+t(216,63,12.5,'tempo'),
c6c:cal('20','maggio',['PDF/X-4','prova di lettura']),
c7a:lett('PN','Paolo Neri','festival «Voci»',['Formati social','dalla locandina'],'o2'),
c7b:`<rect x="24" y="34" width="86" height="108" rx="8" class="n"/>`+c(67,92,25,'o')+t(34,58,17,'Voci','cr')+t(67,166,14,'post 4:5','n','middle')+`<rect x="126" y="12" width="78" height="138" rx="10" class="n"/>`+c(165,82,25,'o')+t(135,42,20,'Voci','cr')+`<rect x="132" y="126" width="66" height="16" rx="8" class="vu2"/>`+t(165,172,14,'storia 9:16','n','middle')+`<rect x="220" y="58" width="88" height="48" rx="8" class="n"/>`+c(284,82,15,'o')+t(229,88,16,'Voci','cr')+t(264,130,14,'evento','n','middle')+t(165,194,12.500,'in basso c’è la risposta','m','middle'),
c7c:cal('2','aprile',['1080 × 1350','1080 × 1920','1200 × 628']),
c8a:lett('?','La scegli tu','un ente, un’associazione',['Ultimo lavoro: scrivi chi è,','che cosa fa e perché'],'m'),
c8b:['contesto','problema','ricerca','concept','sistema','verifica'].map((s,i)=>{const x=18+i%3*98,y=14+Math.floor(i/3)*92;return`<rect x="${x}" y="${y}" width="88" height="80" rx="10" class="fg"/>`+nu(x+20,y+22,i+1,['n','v','o2'][i%3])+t(x+10,y+62,14,s)}).join(''),
c8c:cal('fine unità','consegna',['sei tavole in PDF','criteri dichiarati']),
bianco:`<rect x="106" y="14" width="108" height="153" rx="8" class="fg"/><rect x="118" y="28" width="84" height="125" rx="4" class="vu"/><g transform="rotate(38 214 120)"><rect x="206" y="66" width="16" height="72" rx="3" class="o"/><path d="M206 138h16l-8 16z" class="n"/><rect x="206" y="58" width="16" height="12" rx="3" class="m"/></g>`+t(160,192,14,'foglio bianco','n','middle')
});
const CT=[0,['Chi scrive','I vincoli','La consegna'],['Chi scrive','Carta e schermo','La consegna'],['Chi scrive','La piega','La consegna'],['Chi scrive','Tre colori','La consegna'],['Chi scrive','La foto','La consegna'],['Chi scrive','La prova','La consegna'],['Chi scrive','I formati','La consegna'],['Chi scegli','Sei tavole','La consegna']],cm={};
window.commessa=u=>{if(cm[u.n])return cm[u.n];const b=u.brief.split(/\n{2,}/).map(x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;')),q=u.n,p=x=>`<p>${x}</p>`,m=u.materiali&&u.materiali.length;
 return cm[q]={t:'Commessa',c:[[`c${q}a`,CT[q][0],b[0].split('\n')[1].replace('Oggetto: ','').replace(/^./,x=>x.toUpperCase()),p(b[1])],[`c${q}b`,CT[q][1],CT[q][1],p(b[2])],[`c${q}c`,CT[q][2],CT[q][2],p(b[3])+b.slice(4).map(p).join('')],
 m?[`<div class="fi-g f${m}">${allegati(u.materiali)}</div>`,'Gli allegati','Che cosa ti serve',p(u.serve||'I materiali sono qui sopra.')+(u.materialiZip?`<p><a href="${u.materialiZip}" download>Scarica tutti gli allegati (ZIP)</a></p>`:''),'','am']:['bianco','Che cosa ti serve','Che cosa ti serve',p(u.serve||'Nessun prerequisito: parti da un foglio bianco.')]]}};
}
