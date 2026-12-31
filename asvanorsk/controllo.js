/* asvanorsk., il controllo delle frasi: regole certe del corso, sul dispositivo. © 2026 Aldo Dadone */
window.CONTROLLO=(()=>{
const D=window.DIZIONARIO,F=new Map,S=s=>new Set(s.split(' '));
const metti=(f,t)=>{if(!f)return;f=f.toLowerCase();if(!F.has(f))F.set(f,[]);F.get(f).push(t)};
for(const d of D){const w=d.w.replace(/^(en|ei|et|å) /,'').split(',')[0];if(w.includes(' ')&&d.t!=='v')continue;const l=w.split(' ')[0];
 if(/[mfng]/.test(d.t)&&d.t){metti(l,{p:'n',g:d.t,f:'si',d});if(d.f){metti(d.f[0],{p:'n',g:d.t,f:'sd',d});metti(d.f[1],{p:'n',g:d.t,f:'pi',d});metti(d.f[2],{p:'n',g:d.t,f:'pd',d});if(d.t==='f'&&d.f[0].endsWith('a'))metti(/e$/.test(l)?l+'n':l+'en',{p:'n',g:'f',f:'sd',d})}}
 else if(d.t==='v'){metti(l,{p:'v',f:'inf',d});if(d.f){metti(d.f[0],{p:'v',f:'pres',d});metti(d.f[1],{p:'v',f:'pret',d});metti(d.f[2],{p:'v',f:'part',d});metti(l.replace(/([^aeiouyæøå])e$/,'$1'),{p:'v',f:'imp',d})}}
 else if(d.t==='a'){metti(l,{p:'a',f:'b',d});metti(d.f[0],{p:'a',f:'t',d});metti(d.f[1],{p:'a',f:'e',d})}
 else metti(l,{p:'x',d})}
for(const[i,p]of Object.entries({er:'være',var:'være',har:'ha',hadde:'ha',kan:'kunne',vil:'ville',skal:'skulle',må:'måtte',bør:'burde',vet:'vite',kunne:'kunne',ville:'ville',skulle:'skulle',måtte:'måtte',burde:'burde'}))metti(i,{p:'v',f:/^(var|hadde|kunne|ville|skulle|måtte|burde)$/.test(i)?'pret':'pres',l:p});
const ALTRE=S(window.PAROLE_NB),NOMI=S(window.NOMI_NB),t=w=>F.get(w.toLowerCase())||[],ha=(w,p,...f)=>t(w).some(x=>x.p===p&&(!f.length||f.includes(x.f))),solo=(w,p,...f)=>{const l=t(w);return l.length>0&&l.every(x=>x.p===p&&f.includes(x.f))},noto=w=>F.has(w.toLowerCase())||ALTRE.has(w.toLowerCase());
const SOG=S('jeg du han hun vi man'),OGG={jeg:'meg',du:'deg',vi:'oss'},MOD=S('kan vil skal må bør kunne ville skulle måtte burde'),AVV=S('ikke aldri alltid ofte bare også jo da nå kanskje gjerne snart'),NUM=S('to tre fire fem seks sju syv åtte ni ti elleve tolv tjue mange flere begge');
const TEMPO=['i dag','i går','i kveld','i morgen','i natt','i helgen','i helga','i fjor','i år','nå','derfor','etterpå','først','her','der','ofte','av og til','noen ganger','hver dag','hver uke','hver morgen','hver kveld','heldigvis','dessverre','likevel','dessuten','plutselig','senere','snart','vanligvis','til slutt','om morgenen','om kvelden','om sommeren','om vinteren','om natten','om ettermiddagen'];
const SUB=S('at fordi hvis når da mens som om siden selv før etter så hvor hva hvem hvorfor hvordan der enn til jo desto'),PREP=S('på i etter før om klokka klokken ved under med hos til fra uten'),FAM=S('mor far bror søster mamma pappa bestemor bestefar tante onkel sønn datter kone mann hjem'),POSS=S('min mi mitt mine din di ditt dine');
const fin=w=>ha(w,'v','pres','pret')||/^(er|var|har|hadde)$/.test(w),fold=s=>s.replace(/å|aa/g,'a').replace(/ø|oe/g,'o').replace(/æ|ae/g,'a');
const lev1=(a,b)=>{if(Math.abs(a.length-b.length)>1||a===b)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;let j=0;while(j<a.length-i&&j<b.length-i&&a[a.length-1-j]===b[b.length-1-j])j++;return a.length-i-j<2&&b.length-i-j<2||a.length===b.length&&a.length-i-j===2&&a[i]===b[i+1]&&a[i+1]===b[i]};
let voci;const vicini=w=>{voci??=[...F.keys(),...ALTRE].filter(x=>x.length>1);const f=voci.filter(x=>fold(x)===fold(w));if(f.length)return[...new Set(f)].slice(0,3);return w.length<4?[]:[...new Set(voci.filter(x=>x.length>2&&x[0]===w[0]&&lev1(x,w)))].slice(0,3)};
const N=s=>`<b lang="nb">${s}</b>`,ART={n:'et',m:'en',f:'ei'};
/* ogni errore: da, a (parole), che cosa scrivere al loro posto, spiegazione, unità della regola */
function frase(W,E){const w=W.map(x=>x.toLowerCase()),n=w.length,err=(i,j,al,p,u,nota)=>{if(!E.some(e=>!(j<e.i||i>e.j)))E.push({i,j,al,p,u,nota})},cop=(i,s)=>i===0?s[0].toUpperCase()+s.slice(1):s;
 const inizi=[0];w.forEach((x,i)=>{if(i&&/^(og|men|eller|for)$/.test(x)&&i+1<n)inizi.push(i+1)});
 const sub0=/^(hvis|når|da|mens|fordi|selv|før|etter|siden|dersom)$/.test(w[0]);
 for(const s of inizi){
  /* il verbo al secondo posto, dopo un avverbio o un complemento */
  let k=0,tm=0;for(const T of TEMPO){const a=T.split(' ');if(a.every((x,i)=>w[s+i]===x))tm=k=Math.max(k,a.length)}
  if(!k&&PREP.has(w[s])&&!SOG.has(w[s+1])){for(let i=s+1;i<Math.min(s+5,n);i++){if(SOG.has(w[i])){if(w.slice(s+1,i).some(x=>ha(x,'n')||/^\d|^(ett|to|tre|fire|fem|seks|sju|åtte|ni|ti|mandag|tirsdag|onsdag|torsdag|fredag|lørdag|søndag)/.test(x)))k=i-s;break}if(fin(w[i])&&!ha(w[i],'n')||SUB.has(w[i]))break}if(k&&w.slice(s+k+2).some(x=>solo(x,'v','pres','pret')||/^(er|var|har|hadde)$/.test(x)))k=0}
  if(tm&&W.virg.includes(s+k-1)&&w[s+k]&&fin(w[s+k])&&w[s+k+1]&&!solo(w[s+k],'v','imp'))E.push({i:s+k-1,j:s+k-1,al:[W[s+k-1]],virg:1,p:'Fra il primo posto e il verbo non va la virgola: formano un pezzo solo.',u:5});
  if(s&&w[s-1]==='men'&&fin(w[s])&&SOG.has(w[s+1])&&!W.dom&&!ha(w[s],'n'))err(s,s+1,[w[s+1],w[s]],'<b lang="nb">Men</b> è una cerniera e non occupa un posto: dopo, prima chi agisce e poi il verbo.',5);
  if(k&&!W.virg.some(v=>v>=s&&v<s+k)){const a=s+k,b=a+1;if(SOG.has(w[a])&&w[b]&&fin(w[b])&&(s===0||!w.slice(0,s).some(x=>SUB.has(x))))err(a,b,[w[b],w[a]],`${N(W.slice(s,a).join(' '))} occupa il primo posto, quindi il verbo viene subito dopo e chi agisce passa al terzo.`,5);
   else if(w[a]&&fin(w[a])&&a===n-1&&(tm||!ha(w[a],'n')))err(a,a,[w[a],'jeg'],'Manca chi agisce: in italiano si può tacere, in norvegese no. Al posto di <b lang="nb">jeg</b> metti la persona giusta.',5)}
  if(s===0&&/^(regner|snør|blåser)$/.test(w[0])&&w[1]!=='det')err(0,0,['Det',w[0]],'Con il tempo atmosferico serve <b lang="nb">det</b>, che fa da soggetto.',26);
  /* ikke dopo il verbo, nella frase principale */
  if(SOG.has(w[s])&&/^(ikke|aldri|alltid|ofte)$/.test(w[s+1])&&w[s+2]&&solo(w[s+2],'v','pres','pret')&&!(s&&w.slice(0,s).some(x=>SUB.has(x))))err(s+1,s+2,[w[s+2],w[s+1]],`Nella frase principale prima il verbo e poi ${N(w[s+1])}.`,6);
  if(SOG.has(w[s])&&w[s+1]&&solo(w[s+1],'v','inf')&&!(s&&w.slice(0,s).some(x=>SUB.has(x)||MOD.has(x)||x==='å'))){const v=t(w[s+1])[0].d;if(v.f)err(s+1,s+1,[v.f[0]],`Dopo ${N(w[s])} serve il presente: ${N(v.f[0])}.`,2)}}

 if(W.escl&&n>1&&/[^aeiouyæøå]e$/.test(w[0])&&w[0].length>3&&solo(w[0],'v','inf')){const v=t(w[0])[0].d.w.split(' ')[1];const im=v.replace(/([^aeiouyæøå])e$/,'$1').replace(/mm$/,'m');err(0,0,[cop(0,im)],`Per dare un ordine o un consiglio si toglie la -e: ${N(cop(0,im))}.`,13)}
 /* domande: dirette, prima il verbo; riferite, prima chi agisce */
 {const HV=/^(hva|hvor|når|hvorfor|hvordan)$/;if(W.dom&&HV.test(w[0])&&SOG.has(w[1])&&w[2]&&fin(w[2])&&!W.virg.length&&!w.slice(3).some(x=>solo(x,'v','pres','pret')||/^(er|var|har)$/.test(x)))err(1,2,[w[2],w[1]],`Nella domanda, dopo ${N(w[0])} viene subito il verbo.`,6);
  w.forEach((x,i)=>{if(i>1&&HV.test(x)&&/^(spør|spurte|vet|visste|på|ikke|lurer)$/.test(w[i-1])&&w.slice(0,i).some(y=>/^(spør|spurte|vet|visste|lurer|lurte)$/.test(y))&&w[i+1]&&fin(w[i+1])&&SOG.has(w[i+2]))err(i+1,i+2,[w[i+2],w[i+1]],`La domanda è dentro un’altra frase: dopo ${N(x)} prima chi agisce, poi il verbo.`,30)})}
 /* secondaria in testa, poi virgola: riparte dal verbo */
 if(sub0&&W.virg.length){const a=W.virg[0]+1;if(SOG.has(w[a])&&w[a+1]&&fin(w[a+1])&&!/^(og|men)$/.test(w[a-1])&&w.slice(0,a).some(fin))err(a,a+1,[w[a+1],w[a]],'Tutta la prima frase occupa il primo posto: dopo la virgola viene subito il verbo.',21)}
 for(let i=0;i<n;i++){const x=w[i],y=w[i+1],z=w[i+2];
  if(/^(at|fordi|hvis|som|om)$/.test(x)&&!(x==='om'&&!SOG.has(y))){const a=SOG.has(y)?i+2:x==='som'?i+1:0;if(a&&w[a]&&fin(w[a])&&w[a+1]==='ikke'&&!(i===0&&x!=='hvis'&&x!=='fordi'))err(a,a+1,['ikke',w[a]],`Dopo ${N(x)} la frase è secondaria: ${N('ikke')} va prima del verbo.`,22,/^(at|fordi)$/.test(x))}
  /* modali */
  if(MOD.has(x)&&!(x==='vil'&&0)){let j=i+1;while(j<n&&j<i+4&&(SOG.has(w[j])||AVV.has(w[j])||/^(det|den|de|dere)$/.test(w[j])))j++;
   if(w[j]==='å'&&w[j+1]&&ha(w[j+1],'v','inf')&&(j===i+1||j===i+2)&&!W.virg.some(v=>v>=i&&v<j))err(j,j,[],`Dopo ${N(x)} l’infinito va senza ${N('å')}.`,11);
   else if(w[j]&&!W.virg.some(v=>v>=i&&v<j)&&j<=i+2){const l=t(w[j]);if((l.length&&l.every(q=>q.p==='v'&&(q.f==='pres'||q.f==='pret'))||w[j]==='har')&&!/^(er|var|kan|vil|skal|må|bør|kunne|ville|skulle|måtte|burde|hadde)$/.test(w[j])&&!(i>0&&SUB.has(w[i-1]))&&!(i>1&&SUB.has(w[i-2]))){const v=w[j]==='har'?'ha':l[0].d.w.replace('å ','').split(' ')[0];err(j,j,[v],`Dopo ${N(x)} ci vuole l’infinito: ${N(v)}.`,11)}}}
  if(/^(prøver|prøvde|liker|likte|begynner|begynte|pleier|ønsker|elsker|husker|glemte)$/.test(x)&&y&&solo(y,'v','inf')&&!W.virg.includes(i))err(i+1,i+1,['å',y],`Dopo ${N(x)} l’infinito vuole ${N('å')}.`,36);
  if(x==='å'&&y&&solo(y,'v','pres')&&!/s$|^(er|tar)$/.test(y)&&!/^(ø|og|en|ei|et)$/.test(w[i-1]||'')&&!W.virg.includes(i)){const v=t(y)[0].d.w.replace('å ','').split(' ')[0];err(i+1,i+1,[v],`Dopo ${N('å')} viene l’infinito: ${N(v)}.`,36)}
  /* har + participio */
  if(/^(har|hadde)$/.test(x)){let j=i+1;while(j<n&&j<i+3&&(SOG.has(w[j])||AVV.has(w[j])))j++;if(w[j]&&!W.virg.some(v=>v>=i&&v<j)&&solo(w[j],'v','pret','inf')&&!MOD.has(w[j])&&!noto2(w[j])){const v=t(w[j])[0].d;if(v?.f)err(j,j,[v.f[2]],`Con ${N(x)} si usa il participio: ${N(v.f[2])}.`,16)}}
  /* articolo, aggettivi e genere */
  if(/^(en|ei|et)$/.test(x)){let j=i+1;while(j<n&&j<i+4&&(ha(w[j],'a')&&!ha(w[j],'n','si')||w[j]==='eneste'||/^(veldig|ganske|litt|liten|lite|lita|ny|nytt)$/.test(w[j])))j++;const l=w[j]?t(w[j]):[],si=l.filter(q=>q.p==='n'&&q.f==='si'),pulito=l.length&&l.every(q=>q.p==='n');
   if(si.length&&pulito&&w[j-1]!=='den'){const g=new Set(si.map(q=>q.g==='g'?'m':q.g));const ok=x==='et'?g.has('n'):x==='en'?g.has('m')||g.has('f'):!g.has('n')||g.size>1;if(!ok&&!(x==='ei'&&g.has('m')&&0)){const a=ART[[...g][0]];err(i,i,[cop(i,a)],`${N(w[j])} è ${g.has('n')?'neutro':g.has('f')?'femminile':'maschile'}: ${N(a+' '+w[j])}.`,3)}
    else for(let q=i+1;q<j;q++){const A=t(w[q]).filter(r=>r.p==='a');if(!A.length)continue;const d=A[0].d;if(d.f[0]!==d.w&&(x==='et')!==(w[q]===d.f[0])&&w[q]!==d.f[1])err(q,q,[x==='et'?d.f[0]:d.w],`${x==='et'?'Con un nome neutro l’aggettivo prende la -t':'Con en o ei l’aggettivo resta nella forma base'}: ${N(x==='et'?d.f[0]:d.w)}.`,9)}}
   else if(l.length&&l.every(q=>q.p==='n'&&q.f==='sd')&&j===i+1)err(i,j,[cop(i,x),l[0].d.w.replace(/^(en|ei|et) /,'')],`O l’articolo davanti, o la desinenza in fondo: ${N(l[0].d.w)} oppure ${N(w[j])}.`,4)}
  /* den store bilen */
  if(/^(den|det|de)$/.test(x)&&y){const agg=ha(y,'a','e')&&!ha(y,'v'),j=agg?i+2:i+1,l=w[j]?t(w[j]):[];if((agg||x==='den'&&i===0)&&l.length&&l.every(q=>q.p==='n'&&q.f==='si'&&q.g!=='g')&&l[0].d.f&&!(w[j+1]==='som')&&l.some(q=>x==='det'?q.g==='n':x==='den'?q.g!=='n':0))err(j,j,[l[0].d.f[0]],agg?`Con ${N(x)} e un aggettivo il nome prende anche la desinenza: ${N(x+' '+y+' '+l[0].d.f[0])}.`:`Il norvegese mette «il, la» in fondo: ${N(l[0].d.f[0])}. ${N('Den '+l[0].d.f[0])} vuol dire «quello, quella».`,agg?18:4)}
  /* plurali dopo un numero */
  if((NUM.has(x)&&!(x==='tre'&&/^(et|klokka)$/.test(w[i-1])))&&y){const agg=ha(y,'a')&&!ha(y,'n'),j=agg?i+2:i+1,l=w[j]?t(w[j]):[];if(!W.virg.includes(i)&&l.length&&l.every(q=>q.p==='n'&&q.f==='si')&&l[0].d.f?.[1]&&l[0].d.f[1]!==w[j]&&!/^(kilo|liter|meter|prosent|grad|gang)$/.test(w[j])&&!(w[i-1]&&/^(klokka|er|klokken|kvart|halv|over|på)$/.test(w[i-1])&&!agg))err(j,j,[l[0].d.f[1]],`Dopo ${N(x)} serve il plurale: ${N(l[0].d.f[1])}.`,3);
   else if(agg&&l.some(q=>q.p==='n'&&q.f==='pi')){const d=t(y).find(q=>q.p==='a').d;if(y!==d.f[1]&&!ha(y,'x'))err(i+1,i+1,[d.f[1]],`Al plurale l’aggettivo finisce in -e: ${N(d.f[1])}.`,9)}}
  /* possessivi */
  if(POSS.has(y)&&solo(x,'n','si')&&t(x)[0].d.f?.[0]&&!FAM.has(x)&&!W.virg.includes(i))err(i,i,[cop(i,t(x)[0].d.f[0])],`Quando il possessivo segue, il nome prende la desinenza: ${N(t(x)[0].d.f[0]+' '+y)}.`,8);
  if(POSS.has(x)&&y&&solo(y,'n','sd')&&!(i&&ha(w[i-1],'n','sd')))err(i+1,i+1,[t(y)[0].d.w.replace(/^(en|ei|et) /,'')],`Quando il possessivo viene prima, il nome resta senza desinenza: ${N(x+' '+t(y)[0].d.w.replace(/^(en|ei|et) /,''))}.`,8);
  if(/^[A-ZÆØÅ].+[^s]s$/.test(W[i])&&!/^(Jonas|Mathias|Tobias|Markus|Marius|Lukas|Andreas|Elias|Jens|Lars|Nils|Magnus)$/.test(W[i])&&!noto(x)&&y&&solo(y,'n','sd'))err(i+1,i+1,[t(y)[0].d.w.replace(/^(en|ei|et) /,'')],`Dopo il genitivo in -s il nome resta senza desinenza.`,33);
  /* pronomi complemento */
  if(OGG[x]&&i>0&&(i===n-1||/^(og|i|på|nå)$/.test(y||''))&&!W.virg.includes(i-1)){const p=w[i-1];if(/^(til|med|på|av|fra|hos|uten|mellom)$/.test(p)||i>1&&/^(ser|hører|elsker|liker|kjenner|møter|hjelper|ringer|treffer|savner|venter)$/.test(p)&&/^(han|hun|vi|de|du|jeg|dere)$/.test(w[i-2])&&w[i-2]!==x&&i===2)err(i,i,[OGG[x]],`Qui non agisce, subisce: ${N(OGG[x])}, non ${N(x)}.`,7)}
  /* fissi */
  if(x==='glad'&&y==='på')err(i+1,i+1,['i'],'Voler bene a qualcuno è <b lang="nb">å være glad i</b>.',35);
  if(/^(går|gikk|drar|dro|reiser|reiste|kjører|kjørte)$/.test(x)&&(y==='hjemme'||SOG.has(y)&&z==='hjemme')){const j=y==='hjemme'?i+1:i+2;err(j,j,['hjem'],'Se ti sposti verso casa è <b lang="nb">hjem</b>. <b lang="nb">Hjemme</b> è quando ci sei già.',12)}
  if(x==='ingen'&&i===0&&y&&fin(y)&&z==='ikke')err(i+2,i+2,[],'<b lang="nb">Ingen</b> è già negativo: <b lang="nb">ikke</b> non serve.',25);
  if(x==='mer'&&COMP[y])err(i,i+1,[COMP[y]],`Questo aggettivo ha una forma sua: ${N(COMP[y])}.`,19);
  if(/^(desto|jo)$/.test(x)&&x==='desto'&&/^(mer|mindre|bedre)$/.test(y)&&SOG.has(z)&&w[i+3]&&fin(w[i+3]))err(i+2,i+3,[w[i+3],z],'Dopo <b lang="nb">desto</b> e il comparativo viene subito il verbo.',45);
 }
 /* parole che il corso non conosce */
 W.forEach((X,i)=>{const x=w[i];if(noto(x)||NOMI.has(X)||/\d/.test(x)||i>0&&/^[A-ZÆØÅ]/.test(X)||x.length<2||E.some(e=>i>=e.i&&i<=e.j))return;
  const b=x.replace(/er$/,''),z=t(b).find(q=>q.p==='n'&&q.f==='si');if(/er$/.test(x)&&z?.d.f?.[1]===b){E.push({i,j:i,al:[b],p:`${N(b)} al plurale non cambia: ${N('to '+b)}.`,u:3});return}
  const g=/^(.+?)(dde|te|et|de)$/.exec(x);if(g){const v=t(g[1]).find(q=>q.p==='v'&&/inf|imp/.test(q.f))||t(g[1]+'e').find(q=>q.p==='v'&&q.f==='inf');if(v?.d.f){E.push({i,j:i,al:[v.d.f[1]],p:`${N(v.d.w)} al passato fa ${N(v.d.f[1])}, con har ${N(v.d.f[2])}.`,u:15});return}}
  const c=vicini(x);/* le parole composte sono tante: se i pezzi si conoscono, va bene così */
  if(!c.length&&comp(x))return;
  if(c.length)E.push({i,j:i,al:c.length===1&&fold(c[0])===fold(x)?[cop(i,c[0])]:null,p:`Non conosco ${N(X)}. Volevi dire ${c.map(N).join(' o ')}?`,u:0,nota:1,ort:1});else if(i)E.push({i,j:i,al:null,p:`${N(X)} non è fra le parole del corso: non so dirti se è scritta bene.`,u:0,nota:1})});
}
const noto2=w=>ALTRE.has(w)&&!F.has(w);
const comp=x=>{for(let i=3;i<x.length-2;i++){const a=x.slice(0,i),b=x.slice(i);if((noto(a)||/[se]$/.test(a)&&noto(a.slice(0,-1)))&&ha(b,'n'))return true}return false};
const COMP={stor:'større',gammel:'eldre',liten:'mindre',god:'bedre',ung:'yngre',lang:'lengre',tung:'tyngre',høy:'høyere',billig:'billigere',dyr:'dyrere',fin:'finere',varm:'varmere',kald:'kaldere',rask:'raskere',lett:'lettere',pen:'penere',ny:'nyere',sterk:'sterkere',vakker:'vakrere'};
function controlla(testo){return String(testo).split(/(?<=[.!?…])\s+|\n+/).map(s=>s.trim()).filter(Boolean).map(s=>{const pezzi=s.match(/[\p{L}\d’'\-]+|[^\p{L}\d’'\-\s]+/gu)||[],W=[];W.virg=[];W.dom=/\?/.test(s);W.escl=/!/.test(s);const dopo=[];for(const p of pezzi){if(/[\p{L}\d]/u.test(p)){W.push(p);dopo.push('')}else if(W.length){dopo[W.length-1]+=p;if(/[,;:–—»]/.test(p))W.virg.push(W.length-1)}}
 const E=[];if(W.length)frase(W,E);E.sort((a,b)=>a.i-b.i);
 let nuova='';const sicuri=E.filter(e=>e.al);if(sicuri.length){const o=[];for(let i=0;i<W.length;i++){const e=sicuri.find(q=>q.i===i);if(e){const u=dopo[e.j];if(e.virg)o.push(W[i]);else if(e.al.length)o.push(e.al.join(' ')+u);else if(u&&o.length)o[o.length-1]+=u;i=e.j}else o.push(W[i]+dopo[i])}nuova=o.join(' ').replace(/ -/g,' ');nuova=nuova[0].toUpperCase()+nuova.slice(1)}
 return{s,W:[...W],dopo,E,nuova}})}
const glossa=W=>{const o=[],v=new Set;for(const x of W){const q=t(x)[0]?.d;if(q&&!v.has(q)){v.add(q);o.push(q)}}return o};
return{controlla,glossa,tag:t,noto};
})();
