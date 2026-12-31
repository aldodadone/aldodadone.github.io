/* asvakorean., scrivere frasi proprie e farle controllare: esito, modelli guidati. © 2026 Aldo Dadone */
window.FRASI=(()=>{
const K=window.CONTROLLO,CH='asvakorean-frasi';
let C=null,Z=null;
const E=s=>C.esc(s),ko=s=>`<span class="ko" lang="ko">${E(s)}</span>`;
const v=(o,f)=>(o.v||[]).some(f),n=(o,f)=>(o.n||[]).some(f),pt=p=>o=>n(o,x=>new RegExp('^('+p+')$').test(x.p)),pa=r=>o=>new RegExp('^('+r+')').test(o.c||''),su=(...s)=>o=>v(o,x=>s.includes(x.suf)),ver=x=>o=>v(o,y=>y.v===x);
/* id, regola, titolo, idee, schema (scritta, controllo, che cosa manca), esempio */
const OGG=['cosa + 을/를',o=>pt('을|를|도|은|는|만')(o)||n(o,x=>!x.p),'la cosa'];
const M=[
['A1','a1-1:0','Presentarti',['il tuo nome','da dove vieni','che lavoro fai'],[['저는',pa('저는|제|전'),'chi parla'],['nome + 이에요/예요',o=>n(o,x=>x.cop&&x.r),'il nome con 이에요 o 예요']],['저는 이탈리아 사람이에요.','Sono italiano, italiana.']],
['A1','a1-2:1','Dire che c’è o che hai qualcosa',['un libro sul tavolo','un cane','tempo domani'],[['cosa + 이/가',o=>pt('이|가|은|는|도')(o)||n(o,x=>!x.p),'la cosa'],['있어요 / 없어요',o=>v(o,x=>/^(있|없)다$/.test(x.v)),'있어요 o 없어요']],['고양이가 있어요.','Ho un gatto.']],
['A1','a1-3:1','Dire che cosa fai',['bere un caffè','leggere un libro','studiare coreano'],[OGG,['verbo al presente',o=>v(o,x=>x.t==='p'&&x.r),'il verbo al presente']],['저는 책을 읽어요.','Leggo un libro.']],
['A1','a1-3:1','Dire dove fai qualcosa',['studiare in biblioteca','mangiare a casa','incontrare gli amici al parco'],[['luogo + 에서',pt('에서|에서는|에서도'),'il luogo con 에서'],['verbo',o=>v(o,x=>x.r),'il verbo']],['도서관에서 공부해요.','Studio in biblioteca.']],
['A1','a1-4:0','Dire che cosa vuoi',['bere acqua','andare in Corea','dormire'],[['radice + 고',su('고'),'il verbo con -고'],['싶어요',ver('싶다'),'싶어요']],['물을 마시고 싶어요.','Voglio bere dell’acqua.']],
['A1','a1-4:3','Ordinare',['due caffè','una bottiglia d’acqua','tre mele'],[['cosa',o=>n(o,x=>!x.p||/^[을를도]$/.test(x.p))&&!/^(한|두|세|네|개|잔|병|명)$/.test(o.c),'la cosa'],['numero nativo',pa('하나|둘|셋|넷|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열'),'il numero: 한, 두, 세…'],['주세요',o=>/주세요$/.test(o.c||''),'주세요']],['커피 두 잔 주세요.','Due caffè, per favore.']],
['A1','a1-4:1','Dire che non fai o non riesci',['non mangiare carne','non riuscire a dormire','non andare a scuola'],[['안 / 못',o=>/^(안|못)$/.test(o.c)||v(o,x=>/^(않다|못하다)$/.test(x.v)),'안 o 못'],['verbo',o=>v(o,x=>x.r),'il verbo']],['고기를 안 먹어요.','Non mangio carne.']],
['A1','a1-6:0','Descrivere',['la tua stanza','il tempo di oggi','un piatto'],[['cosa + 이/가 o 은/는',pt('이|가|은|는|도'),'la cosa con 이/가 o 은/는'],['aggettivo',o=>v(o,x=>x.r&&K._().V.get(x.v)?.t!==1),'un aggettivo']],['방이 작아요.','La stanza è piccola.']],
['A1','a1-7:0','Dire che cosa stai facendo',['cucinare','aspettare un amico','ascoltare musica'],[['radice + 고',su('고'),'il verbo con -고'],['있어요',ver('있다'),'있어요']],['음악을 듣고 있어요.','Sto ascoltando musica.']],
['A2','a2-1:0','Raccontare ieri',['dove sei andato o andata','chi hai visto','che cosa hai mangiato'],[['quando',pa('어제|지난|작년|아침|점심|저녁|주말|오늘|그저께|월|화|수|목|금|토|일'),'quando: 어제, 지난주에…'],['verbo al passato',o=>v(o,x=>x.t==='a')||n(o,x=>x.t==='a'),'il verbo al passato']],['어제 친구를 만났어요.','Ieri ho visto un amico.']],
['A2','a2-1:1','Parlare di domani',['viaggiare','riposarti','vedere un film'],[['verbo + -(으)ㄹ',o=>v(o,x=>x.b==='L'&&x.suf===''),'il verbo con -(으)ㄹ'],['거예요',pa('거예요|거야|겁니다'),'거예요']],['내일 집에서 쉴 거예요.','Domani mi riposerò a casa.']],
['A2','a2-2:1','Andare a fare qualcosa',['comprare il pane','incontrare qualcuno','studiare'],[['verbo + -(으)러',su('러'),'il verbo con -(으)러'],['가요 / 와요',o=>v(o,x=>/(가다|오다|다니다)$/.test(x.v)&&x.r),'가요 o 와요']],['빵을 사러 가요.','Vado a comprare il pane.']],
['A2','a2-2:2','Mettere una condizione',['se piove','se hai tempo','se hai fame'],[['verbo + -(으)면',o=>su('면')(o)||n(o,x=>/이?면$/.test(x.p)),'la condizione con -(으)면'],['che cosa succede',o=>v(o,x=>x.r),'la seconda parte']],['비가 오면 집에 있어요.','Se piove, sto a casa.']],
['A2','a2-5:0','Dire che cosa devi fare',['alzarti presto','lavorare','prendere una medicina'],[['verbo + -아/어야',su('야'),'il verbo con -아/어야'],['해요 / 돼요',o=>v(o,x=>/^(하다|되다)$/.test(x.v)&&x.r),'해요 o 돼요']],['내일 일찍 일어나야 해요.','Domani devo alzarmi presto.']],
['A2','a2-3:0','Dire che cosa sai o puoi fare',['nuotare','parlare inglese','venire domani'],[['verbo + -(으)ㄹ',o=>v(o,x=>x.b==='L'&&x.suf===''),'il verbo con -(으)ㄹ'],['수',pa('수$|수는$|수도$|수가$'),'수'],['있어요 / 없어요',o=>v(o,x=>/^(있|없)다$/.test(x.v)),'있어요 o 없어요']],['저는 수영할 수 있어요.','So nuotare.']],
['A2','a2-3:1','Dare un motivo',['sei in ritardo perché…','non vai perché…','sei felice perché…'],[['motivo + -아/어서',o=>su('서')(o)||n(o,x=>/(이라서|라서|이어서|여서)$/.test(x.p)),'il motivo con -아/어서'],['conseguenza',o=>v(o,x=>x.r),'la seconda parte']],['배가 아파서 못 가요.','Ho mal di pancia, quindi non posso andare.']],
['A2','a2-4:1','Proporre',['bere un caffè insieme','andare al cinema','incontrarvi alle tre'],[['verbo + -(으)ㄹ까요?',su('까요'),'il verbo con -(으)ㄹ까요']],['같이 커피를 마실까요?','Beviamo un caffè insieme?']],
['A2','a2-4:3','Chiedere un favore',['aprire la porta','aspettare un attimo','parlare piano'],[['verbo + -아/어 주세요',o=>/주세요$|주시겠어요$/.test(o.c||'')&&(o.c.length>3||1),'주세요 dopo la forma in -아/어'],['forma in -아/어',o=>v(o,x=>x.b==='i'&&(x.suf===''||x.app))||/.주세요$/.test(o.c||''),'il verbo in -아/어']],['문을 열어 주세요.','Apra la porta, per favore.']],
['A2','a2-6:1','Fare un confronto',['caffè e tè','oggi e ieri','due città'],[['cosa + 보다',pt('보다|보다는|보다도'),'il termine di paragone con 보다'],['aggettivo o verbo',o=>v(o,x=>x.r),'il verbo o l’aggettivo']],['커피보다 차를 더 좋아해요.','Il tè mi piace più del caffè.']],
['A2','a2-7:0','La persona che, la cosa che',['un cibo che ti piace','una persona che vive a Roma','il libro che leggi'],[['verbo + -는, -(으)ㄴ',o=>v(o,x=>(x.suf==='는'||x.b==='N'&&x.suf==='')),'il verbo con -는 o -(으)ㄴ'],['nome dopo',o=>n(o,x=>1),'il nome']],['제가 좋아하는 음식이에요.','È un cibo che mi piace.']],
['B1','b1-2:1','Parlare di un’intenzione',['imparare a cucinare','cambiare lavoro','viaggiare da solo o da sola'],[['verbo + -(으)려고',su('려고'),'il verbo con -(으)려고'],['해요',o=>v(o,x=>x.r),'해요']],['한국에서 일하려고 해요.','Ho intenzione di lavorare in Corea.']],
['B1','b1-3:1','Due cose insieme',['cucinare e ascoltare musica','camminare e parlare','mangiare e guardare la tv'],[['verbo + -(으)면서',su('면서'),'il primo verbo con -(으)면서'],['secondo verbo',o=>v(o,x=>x.r),'il secondo verbo']],['음악을 들으면서 요리해요.','Cucino ascoltando musica.']],
['B1','b1-4:1','Un’esperienza',['un posto in cui sei stato o stata','un cibo che hai provato','una cosa mai fatta'],[['verbo + -(으)ㄴ',o=>v(o,x=>x.b==='N'&&x.suf===''),'il verbo con -(으)ㄴ'],['적이',pa('적이|적은|적도|적 '),'적이'],['있어요 / 없어요',o=>v(o,x=>/^(있|없)다$/.test(x.v)),'있어요 o 없어요']],['한국에 간 적이 있어요.','Sono stato, stata in Corea.']],
['B1','b1-7:0','Dire che ti sembra',['sta per piovere','è caro','un amico è stanco'],[['verbo + -(으)ㄴ, -는, -(으)ㄹ',o=>v(o,x=>(x.suf==='는'||(x.b==='N'||x.b==='L')&&x.suf==='')),'il verbo con -(으)ㄴ, -는 o -(으)ㄹ'],['것 같아요',pa('같아요|같아|같습니다|같네요'),'것 같아요']],['비가 올 것 같아요.','Mi sa che piove.']],
['B2','b2-1:3','Spiegare una causa',['l’inquinamento','perché impari il coreano','un ritardo'],[['verbo + -기',su('기'),'il verbo con -기'],['때문에',pa('때문'),'때문에'],['conseguenza',o=>v(o,x=>x.r)||n(o,x=>x.r),'la seconda parte']],['일이 많기 때문에 못 가요.','Non posso andare perché ho molto lavoro.']]];
const leggi=()=>{try{return JSON.parse(localStorage.getItem(CH))||{}}catch(e){return{}}},salva=()=>{try{localStorage.setItem(CH,JSON.stringify(D))}catch(e){}};
let D=null;
const dati=()=>(D??={m:'l',t:'',k:0,g:{},...leggi()});
/* ---- l'esito ---- */
const plur=(q,a,b)=>q+' '+(q===1?a:b);
function regola(r){if(!r)return'';const[id,i]=r.split(':');return Z.dl?`<button type="button" class="b2" data-st="apri" data-v="${r}" data-da="frasi">Rivedi la regola</button>`:`<button type="button" class="b2" data-fr="reg" data-v="${r}">Rivedi la regola</button>`}
function modello(){
  const m=Z.m;if(!m)return'';const T=Z.z.parti.filter(o=>!o.s&&!o.x);let q=0;
  const ris=m[4].map(([s,f,man])=>{const ok=T.some(f);if(ok)q++;return`<li class="${ok?'si':'ma'}">${C.ic(ok?'ok':'x')}<span>${ok?E(s):`Manca ${E(man)}`}</span></li>`});
  Z.completo=q===m[4].length;return`<ul class="fr-m" aria-label="Le parti del modello">${ris.join('')}</ul>`;
}
function disegna(foc){
  const z=Z.z,e=z.err,er=e.filter(x=>x.liv==='errore'),altri=e.filter(x=>x.liv!=='errore'),mm=modello(),bene=!er.length&&(!Z.m||Z.completo);
  const cl=new Map;z.boh.forEach(i=>cl.set(i,'b'));[...altri,...er].forEach(x=>{for(let i=x.i;i<=x.j;i++)cl.set(i,x.liv==='errore'?'e':x.liv==='forse'?'f':'s')});const DE={e:'da correggere',f:'da guardare',s:'consiglio di stile',b:'non nel corso'};
  const tit=er.length?plur(er.length,'cosa da correggere','cose da correggere'):Z.m&&!Z.completo?'Il modello non è completo':altri.length?plur(altri.length,'cosa da guardare','cose da guardare'):z.boh.length?'Nessun errore in quello che conosco':'Non trovo errori';
  const card=x=>{const w=z.parti.filter(o=>o.i>=x.i&&o.i<=x.j).map(o=>o.w).join(' ');return`<li class="fr-c ${x.liv}"><p class="fr-d"><span class="ko" lang="ko">${E(w.replace(/[.?!,…]+$/,''))}</span>${x.g?`<span aria-hidden="true">→</span><span class="ve">diventa</span>${ko(x.g)}`:''}</p>${x.liv!=='errore'?`<p class="t p">${x.liv==='stile'?'Consiglio di stile':'Forse va bene: decidi tu'}</p>`:''}<p>${x.p}</p><div class="fr-b">${x.g?`<button type="button" class="b2" data-fr="cor" data-v="${e.indexOf(x)}">Correggi</button>`:''}${regola(x.r)}</div></li>`};
  const bohT=[...new Set(z.boh.map(i=>z.parti.find(o=>o.i===i).c))];
  Z.el.innerHTML=`<section class="fr ${bene?'g':er.length?'s':''}" aria-label="Esito del controllo"><h3 tabindex="-1">${C.ic(bene?'ok':er.length?'x':'occhio')}${tit}</h3>${mm}
<p class="fr-t" lang="ko">${z.parti.map(o=>o.s?(/\n/.test(o.s)?'<br>':' '):o.x?E(o.w):`<button type="button" data-fr="par" data-v="${o.i}" class="${cl.get(o.i)||''}" aria-label="${E(o.c)}${cl.has(o.i)?', '+DE[cl.get(o.i)]:''}">${E(o.w)}</button>`).join('')}</p>
<p class="fr-g" role="status">Tocca una parola per sapere che cos’è.</p>
${er.length>1?'<button type="button" class="b1 fr-tu" data-fr="tutto">Correggi tutto</button>':''}
${e.length?`<ul class="fr-l">${[...er,...altri].map(card).join('')}</ul>`:''}${z.note.map(x=>`<div class="fr-c stile"><p>${x.p}</p><div class="fr-b">${regola(x.r)}</div></div>`).join('')}
${bohT.length?`<p class="fr-n">Non ${bohT.length===1?'è una parola che conosco':'sono parole che conosco'}: ${bohT.map(w=>`<b lang="ko">${E(w)}</b>`).join(', ')}. ${bohT.length===1?'Può essere giusta':'Possono essere giuste'}, ma non ${bohT.length===1?'la':'le'} so controllare.</p>`:''}
<p class="t p fr-n">Controllo particelle, forme dei verbi, spazi e stile. Non capisco il senso: una frase senza errori può comunque suonare strana.</p></section>`;
  if(foc){const h=Z.el.querySelector('h3');h.focus({preventScroll:true});Z.el.scrollIntoView({block:'nearest',behavior:C.fermo()?'auto':'smooth'})}
}
function esamina(ctx,ta,el,m,foc=true){
  C=ctx;const t=ta.value.trim();if(!t){el.innerHTML='';return}
  if(!/[가-힣]/.test(t)){el.innerHTML='<p class="fr-n" role="status">Scrivi in coreano: se ti manca la tastiera, tocca «Tastiera coreana».</p>';return}
  Z={z:K.controlla(ta.value),ta,el,m,dl:!!el.closest('#dl')};disegna(foc);
  /* negli strumenti si ricorda il controllo, e se la frase è finita */
  if(Z.dl){D.c=D.m==='g'?D.k:'l';D.f=!Z.z.err.some(e=>e.liv==='errore')&&(!m||Z.completo);salva()}
}
function scrivi(t){const{ta,el,m}=Z,c=C;ta.value=t;ta.dispatchEvent(new Event('input',{bubbles:true}));esamina(c,ta,el,m)}
/* ---- il pannello negli strumenti ---- */
const campo=(ph)=>`<div class="scritto-box"><label for="st-tx">${D.m==='g'?'La tua frase':'Il tuo testo'}</label><textarea id="st-tx" class="ta" lang="ko" rows="${D.m==='g'?2:4}" spellcheck="false" autocomplete="off" placeholder="${ph}" ${C.tastiera()?'inputmode="none"':''}>${E(D.m==='g'?D.g[D.k]||'':D.t)}</textarea><button type="button" class="tab-t" data-fr="tas" aria-pressed="${!!C.tastiera()}">${C.ic('tasti')}<span>Tastiera coreana</span></button>${C.tastiera()?window.STRUMENTI.tastiera():''}</div><button type="button" class="b1 fr-ok" data-fr="via">Controlla</button><div id="fr-e"></div>`;
function pannello(ctx){
  C=ctx;dati();const m=M[D.k]||M[0],LV=[...new Set(M.map(x=>x[0]))];
  return`<div class="due fr-s" role="group" aria-label="Come vuoi scrivere">${[['l','Libera'],['g','Guidata']].map(([k,t])=>`<button type="button" class="b2" data-fr="modo" data-v="${k}" aria-pressed="${D.m===k}">${t}</button>`).join('')}</div>`+(D.m==='g'?`<label class="st-se"><span>${E(m[2])}</span><select data-frm aria-label="Che cosa vuoi dire">${LV.map(l=>`<optgroup label="${l}">${M.map((x,i)=>x[0]===l?`<option value="${i}" ${i===+D.k?'selected':''}>${E(x[2])}</option>`:'').join('')}</optgroup>`).join('')}</select></label>
<ol class="fr-sc" aria-label="Schema della frase">${m[4].map(x=>`<li lang="${/[a-z]/i.test(x[0])?'it':'ko'}">${E(x[0])}</li>`).join('')}</ol><p class="t">Per esempio: ${m[3].map(E).join(', ')}.</p><details class="esempio-testo"><summary>Guarda una frase</summary><div class="corpo"><p lang="ko" class="fr-x">${E(m[5][0])}</p><p class="it">${E(m[5][1])}</p></div></details>`:'<p>Scrivi quello che vuoi, anche più frasi: vedi che cosa correggere e perché.</p>')+campo('Scrivi qui in coreano…');
}
/* dopo aver messo il pannello nella pagina: se c'era già un controllo, lo ritrova */
function pronto(){const ta=C.$('#st-tx'),q=D.m==='g'?D.c===D.k:D.c==='l';if(ta&&ta.value.trim()&&q)esamina(C,ta,C.$('#fr-e'),D.m==='g'?M[D.k]:null,false)}
function scritto(ta){dati();if(D.m==='g')D.g[D.k]=ta.value;else D.t=ta.value;D.c=null;D.f=false;salva();pulisci(C?.$('#fr-e'))}
const pulisci=el=>{if(el&&el.firstChild)el.innerHTML=''};
function cambia(i){dati();D.k=+i;D.c=null;D.f=false;salva()}
function clic(b,ridisegna){
  const k=b.dataset.fr,x=b.dataset.v;
  if(k==='modo'){D.m=x;D.c=null;D.f=false;salva();ridisegna();C.$(`[data-fr=modo][data-v=${x}]`)?.focus({preventScroll:true});return}
  if(k==='tas'){C.cambiaTastiera();ridisegna();if(C.tastiera())C.$('#st-tx').focus({preventScroll:true});return}
  if(k==='via'){const ta=C.$('#st-tx');esamina(C,ta,C.$('#fr-e'),D.m==='g'?M[D.k]:null);return}
  if(k==='reg'){C.apriRegola(x);return}
  if(!Z||!Z.el.isConnected)return;
  if(k==='par'){const o=Z.z.parti.find(p=>p.i===+x),g=K.glossa(o),s=Z.el.querySelector('.fr-g');Z.el.querySelectorAll('.fr-t [aria-pressed]').forEach(n=>n.removeAttribute('aria-pressed'));b.setAttribute('aria-pressed','true');s.innerHTML=`${ko(o.c)} ${g&&(g.it||g.d)?`<span>${g.l!==o.c?`da <b lang="ko">${E(g.l)}</b>`:''}${g.it?`${g.l!==o.c?', ':''}«${E(g.it)}»`:''}${g.d?`<br>${E(g.d)}`:''}</span>`:'<span>Non è tra le parole che conosco.</span>'}`;return}
  if(k==='cor'){scrivi(K.correggi(Z.z,Z.z.err[+x]));return}
  if(k==='tutto')scrivi(K.tutto(Z.ta.value));
}
return{pannello,pronto,scritto,cambia,clic,esamina,pulisci,M};
})();
