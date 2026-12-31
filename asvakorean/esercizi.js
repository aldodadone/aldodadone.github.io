/* asvakorean., gli esercizi che nascono da parole, racconti ed esempi di ogni unità. © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
(()=>{
const caso=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^(h>>>15),1|h);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}};
const mesc=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const unici=a=>[...new Set(a)],parole=t=>t.split(/\s+/).filter(Boolean),pul=t=>t.replace(/[.?!]+$/,'');
const frasi=(p)=>{const a=p.ko.split(/(?<=[.?!”])\s+/),b=p.it.split(/(?<=[.?!»])\s+/);return a.length===b.length?a.map((k,i)=>({ko:k,it:b[i]})):[{ko:p.ko,it:p.it}]};
/* tre risposte sbagliate, di lunghezza simile a quella giusta */
const altre=(giusta,l,r,n=3)=>mesc(unici(l).filter(x=>x&&x!==giusta),r).sort((a,b)=>Math.abs(a.length-giusta.length)-Math.abs(b.length-giusta.length)).slice(0,n);
/* che cosa vuol dire la frase e a che cosa servono le sue particelle; quelle ambigue (이, 은, 도…) non si toccano */
const PA=[['을','oggetto'],['를','oggetto'],['에서','luogo'],['에게','a chi'],['한테','a chi'],['부터','inizio'],['까지','fine']],DICE={oggetto:'segna l’oggetto, cioè la cosa su cui si agisce',luogo:'segna il luogo in cui si fa qualcosa',['a chi']:'dice a chi è rivolta l’azione',inizio:'dice da quando o da dove',fine:'dice fino a quando o fino a dove'},SOLE=/^(가을|마을|노을|서을|아까지)$/;
const perche=(ko,it)=>{let n='';for(const w of parole(ko)){const x=w.replace(/[.,?!]/g,''),p=!SOLE.test(x)&&PA.find(([k])=>x.length>k.length&&x.endsWith(k));if(p){n=` In ${x}, <b>${p[0]}</b> ${DICE[p[1]]}.`;break}}return`<b>${ko}</b> = ${it}${n&&!/[.?!»…]$/.test(it)?'.':''}${n}`};
const asc=(ko,it,l,r,t)=>({tipo:'ascolto',audio:ko,d:'Che cosa vuol dire?',opzioni:[it,...altre(it,l,r)],giusta:0,spiegazione:perche(ko,it),t});
function unita(u){
  if(u.pronta)return u;u.pronta=1;
  if(u.passi){u.esercizi=[];u.passi.forEach((p,i)=>u.esercizi.push(...passo(p,i)));return u}
  const r=caso(u.id),G=u.esercizi,agg=[],tutti=u.grammatica.flatMap((g,i)=>g.esempi.map(e=>({...e,g:i}))),its=tutti.map(e=>e.it),kos=tutti.map(e=>e.ko),fin=unici(tutti.map(e=>parole(e.ko).at(-1)));
  /* parole */
  const V=u.vocabolario.map(v=>({...v,c:v.it.replace(/ \([^)]*\)/g,'').split(/[;,]/)[0].trim()})),vm=mesc(V,r),sig=V.map(v=>v.c);
  const cop=l=>({tipo:'abbina',d:'Abbina ogni parola al suo significato.',coppie:l.map(v=>[v.ko,v.c]),spiegazione:'',t:'v'});
  const distinte=l=>{const s=new Set;return l.filter(v=>!s.has(v.c)&&s.add(v.c))},A=distinte(vm.slice(0,Math.ceil(vm.length/2))).slice(0,5),B=distinte(vm.slice(Math.ceil(vm.length/2))).slice(0,5);
  agg.push(cop(A));
  vm.slice(0,3).forEach(v=>agg.push(asc(v.ko,v.c,sig,r,'v')));
  vm.slice(3,6).forEach(v=>agg.push({tipo:'scelta',d:`Come si dice «${v.c}»?`,opzioni:[v.ko,...altre(v.ko,V.filter(x=>x.c!==v.c).map(x=>x.ko),r)],giusta:0,spiegazione:`<b>${v.ko}</b> = ${v.it}`,t:'v'}));
  let n=0;for(const v of mesc(V,r)){const k=pul(v.ko);if(n>1||!v.exKo||!v.exKo.includes(k)||pul(v.exKo)===k||k.length<2)continue;n++;agg.push({tipo:'completa',d:`<b>${v.exKo.replace(k,'___')}</b> («${pul(v.exIt)}»)`,risposte:[k],parole:[k,...altre(k,V.map(x=>pul(x.ko)),r)],spiegazione:`<b>${v.exKo}</b>`,t:'v'})}
  agg.push(cop(B));
  /* racconto */
  const L=u.lezione.battute,li=L.map(b=>b.it),k1=Math.floor(r()*(L.length-1)),chi=unici(L.map(b=>b.chi)),lunga=mesc(L.map((b,i)=>i).filter(i=>i!==k1&&L[i].ko.length>7),r);
  agg.push(asc(L[k1].ko,L[k1].it,li,r,'l'));
  if(lunga[0]!=null)agg.push({tipo:'scelta',d:`Che cosa vuol dire <b>${L[lunga[0]].ko}</b>?`,opzioni:[L[lunga[0]].it,...altre(L[lunga[0]].it,li,r)],giusta:0,spiegazione:perche(L[lunga[0]].ko,L[lunga[0]].it),t:'l'});
  if(chi.length>1&&L.length>3){const i=lunga[1]??0;agg.push({tipo:'scelta',d:`Chi lo dice? <b>${L[i].ko}</b>`,opzioni:[L[i].chi,...chi.filter(c=>c!==L[i].chi)],giusta:0,spiegazione:`«${L[i].it}»`,t:'l'})}
  /* lettura */
  const F=u.lettura.paragrafi.flatMap(frasi),fi=F.map(f=>f.it),fm=mesc(F.filter(f=>f.ko.length>8),r);
  if(fm[0])agg.push({tipo:'scelta',d:'Quale di queste cose si legge nel testo?',opzioni:[fm[0].it,...altre(fm[0].it,li.concat(its).filter(x=>!fi.includes(x)),r)],giusta:0,spiegazione:`<b>${fm[0].ko}</b>`,t:'t'});
  if(fm[1])agg.push({tipo:'scelta',d:`Che cosa vuol dire <b>${fm[1].ko}</b>?`,opzioni:[fm[1].it,...altre(fm[1].it,fi,r)],giusta:0,spiegazione:perche(fm[1].ko,fm[1].it),t:'t'});
  const gl=distinte(u.lettura.glossario.map(g=>({...g,c:g.it.split(/[;,]/)[0].trim()}))).slice(0,6);if(gl.length>3)agg.push({...cop(gl.slice(0,5)),d:'Abbina le parole del testo al loro significato.',t:'t'});
  /* regole */
  u.grammatica.forEach((g,gi)=>{
    const mano=G.filter(e=>e.t===gi).length,E=mesc(g.esempi,r),q=Math.max(4,7-mano),fatti=[],TIPI=[
      e=>asc(e.ko,e.it,its,r,gi),
      e=>{const p=parole(e.ko);return p.length>2&&p.length<8&&!/[.?!] /.test(e.ko)?{tipo:'riordina',d:`Componi la frase: «${pul(e.it)}»`,parole:mesc(p,r),frase:e.ko,spiegazione:perche(e.ko,e.it),t:gi}:null},
      e=>{const p=parole(e.ko),w=p.at(-1);return p.length>1&&pul(w).length>1?{tipo:'completa',d:`<b>${p.slice(0,-1).join(' ')} ___</b> («${pul(e.it)}»)`,risposte:[pul(w)],parole:[pul(w),...altre(pul(w),fin.map(pul),r)],spiegazione:`<b>${e.ko}</b>`,t:gi}:null},
      e=>({tipo:'scelta',d:`«${pul(e.it)}»: come si dice?`,opzioni:[e.ko,...altre(e.ko,kos.filter(k=>tutti.find(x=>x.ko===k).it!==e.it),r)],giusta:0,spiegazione:perche(e.ko,e.it),t:gi})];
    for(let i=0;fatti.length<q&&i<E.length*4;i++){const x=TIPI[(i+Math.floor(i/E.length))%4](E[i%E.length]);if(x&&!(x.opzioni&&x.opzioni.length<3))fatti.push(x)}
    agg.push(...fatti);
  });
  /* in fondo, così le chiavi del ripasso già salvate restano valide: per ogni regola una frase da scrivere e una da dire */
  const usate=new Set(G.filter(e=>/^(dettato|pronuncia)$/.test(e.tipo)).map(e=>e.audio||e.frase));
  u.grammatica.forEach((g,gi)=>{const l=g.esempi.filter(e=>!usate.has(e.ko)&&e.ko.length<22&&parole(e.ko).length>1&&!/[~…()/]/.test(e.ko)).sort((a,b)=>a.ko.length-b.ko.length);if(l[0])agg.push(det(l[0].ko,l[0].it,gi));const d=l.at(-1);if(d&&d!==l[0])agg.push(dire(d.ko,d.it,gi))});
  (u.lessico||[]).forEach((g,i)=>agg.push(...tema(g.parole,'p'+i,u.id)));
  u.esercizi=G.concat(agg);return u;
}
const det=(ko,it,t)=>({tipo:'dettato',d:'Ascolta e scrivi.',audio:ko,risposte:[ko],spiegazione:perche(ko,it),t}),dire=(ko,it,t)=>({tipo:'pronuncia',frase:ko,it,t});
/* un gruppo di parole: riconoscerle, usarle nella loro frase, scriverle e dirle */
function tema(W,t,id){
  const r=caso(id+t),V=W.map(v=>({...v,c:v.it.replace(/ \([^)]*\)/g,'')})),m=mesc(V,r),sig=V.map(v=>v.c),fr=V.map(v=>v.exIt),o=[],cop=l=>({tipo:'abbina',d:'Abbina ogni parola al suo significato.',coppie:l.map(v=>[v.ko,v.c]),spiegazione:'',t});
  o.push(cop(m.slice(0,5)));
  m.slice(5,8).forEach(v=>o.push(asc(v.ko,v.c,sig,r,t)));
  m.slice(0,2).forEach(v=>o.push({tipo:'scelta',d:`Come si dice «${v.c}»?`,opzioni:[v.ko,...altre(v.ko,V.map(x=>x.ko),r)],giusta:0,spiegazione:`<b>${v.ko}</b> = ${v.c}`,t}));
  o.push(cop(m.slice(-5)));
  m.filter(v=>v.exKo.includes(v.ko)).slice(0,4).forEach(v=>o.push({tipo:'completa',d:`<b>${v.exKo.replace(v.ko,'___')}</b> («${pul(v.exIt)}»)`,risposte:[v.ko],parole:mesc([v.ko,...altre(v.ko,V.map(x=>x.ko),r)],r),spiegazione:perche(v.exKo,v.exIt),t}));
  m.slice(3,5).forEach(v=>o.push(asc(v.exKo,v.exIt,fr,r,t)));
  const l=m.find(v=>parole(v.exKo).length>2);if(l)o.push({tipo:'riordina',d:`Componi la frase: «${pul(l.exIt)}»`,parole:mesc(parole(l.exKo),r),frase:l.exKo,spiegazione:perche(l.exKo,l.exIt),t});
  m.slice(8,10).forEach(v=>o.push(det(v.ko,v.c,t)));
  const f=m.at(-1);o.push(dire(f.exKo,f.exIt,t));
  return o;
}
/* unità zero */
const LG=window.LINGUA;
function passo(p,i){
  const r=caso('a0'+i),o=[],Q=p.lettere.map(l=>l[0]),voc=c=>LG.V.includes(c),prova=c=>voc(c)?LG.chiudi('ㅇ',c):LG.chiudi(c,'ㅏ'),t='z'+i;
  p.gruppi.forEach((g,j)=>{if(j<3)o.push({tipo:'ascolto',audio:g[j%g.length],d:'Quale sillaba senti?',opzioni:[g[j%g.length],...g.filter((_,k)=>k!==j%g.length)],giusta:0,spiegazione:`Era <b>${g[j%g.length]}</b>, «${LG.rom(g[j%g.length])}».`,t})});
  if(Q.length){
    mesc(Q,r).slice(0,2).forEach(c=>o.push({tipo:'ricalca',lettera:c,t}));
    const s=p.gruppi.flat().filter(x=>Q.some(c=>LG.lettere(x)[0].includes(c)));
    mesc(unici(s),r).slice(0,2).forEach(x=>{const[a,b,f]=LG.apri(x),dis=mesc((voc(b)&&Q.includes(b)?Q:['ㅏ','ㅓ','ㅗ','ㅜ']).filter(c=>c!==b),r).slice(0,2),co=mesc(['ㄱ','ㄴ','ㅁ','ㅅ','ㅇ'].filter(c=>c!==a),r).slice(0,1);o.push({tipo:'sillaba',d:'Ascolta e componi la sillaba.',bersaglio:x,lettere:mesc([a,b,...(f?[f]:[]),...dis,...co],r),t})});
  }else if(p.gruppi.length)p.gruppi.slice(0,2).forEach((g,j)=>{const x=g[(j+2)%g.length],[a,b,f]=LG.apri(x);o.push({tipo:'sillaba',d:'Ascolta e componi la sillaba.',bersaglio:x,lettere:mesc([a,b,f,...mesc(['ㄴ','ㅁ','ㅇ','ㄹ','ㅂ','ㄱ'].filter(c=>c!==f&&c!==a),r).slice(0,2)],r),t})});
  p.x.forEach(e=>o.push({...e,t}));
  const P=mesc(p.parole,r);
  P.slice(0,2).forEach(w=>{const d=altre(w.ko,p.parole.map(x=>x.ko).concat(['나무','바다','우유','지도','구두','코']),r);o.push({tipo:'ascolto',audio:w.ko,d:'Quale parola senti?',opzioni:[w.ko,...d],giusta:0,spiegazione:`<b>${w.ko}</b> = ${w.it}`,t})});
  if(P.length>3)o.push({tipo:'abbina',d:'Leggi e abbina.',coppie:P.slice(0,5).map(w=>[w.ko,w.it]),spiegazione:'',t});
  return o;
}
/* in coreano le parti con la particella si possono spostare: conta che il verbo resti in fondo */
const PART=/(께서|에게|한테|에서|에는|부터|까지|으로|로|은|는|이|가|을|를|에|께|도)$/,LEGA=/(면|서|고|지만|데|니까|때|후에|전에|마자|다가|라고|느라고|때문에|거나|듯이|도록|한|이상|하면|커녕)$/,VERB=/(있|없|하|되|읽|먹|보|사|자|오|가|쓰|마시|걷|듣|웃|모르|타|드|르치|않|나)는$/;
function pezzi(f){const p=parole(f);if(p.length>7)return null;if(p.slice(0,-1).some((w,i)=>VERB.test(w)||(LEGA.test(w)&&!(i===p.length-2))))return null;const o=[];let c=[];p.forEach((w,i)=>{c.push(w);if(i<p.length-1&&PART.test(w)&&w.length>1&&w!=='같이'){o.push(c.join(' '));c=[]}});if(!c.length)return null;return{l:o,v:c.join(' ')}}
function ordineGiusto(f,dato){const n=t=>pul(t.trim()).replace(/[.?!]/g,'').replace(/\s+/g,' ');if(n(f)===n(dato))return 1;const z=pezzi(f);if(!z||z.l.length<2||z.l.length>4)return 0;let d=n(dato);const v=n(z.v);if(!d.endsWith(' '+v))return 0;d=d.slice(0,-v.length-1);const l=z.l.map(n);const pr=(s,a)=>!a.length?s==='':a.some((x,i)=>(s===x&&a.length===1)||(s.startsWith(x+' ')&&pr(s.slice(x.length+1),a.filter((_,j)=>j!==i))));return pr(d,l)?2:0}
/* la frase intera da far sentire dopo la risposta */
const KO=/[가-힣]/,senzaTag=t=>t.replace(/<[^>]+>/g,''),grassi=t=>[...String(t||'').matchAll(/<b>(.*?)<\/b>/g)].map(m=>m[1]);
function voce(e){
  const pieno=(d,r)=>{const s=grassi(d).find(x=>x.includes('___')&&KO.test(x));if(!s||/^[^가-힣]*___[^가-힣]*$/.test(s))return'';const x=s.replace('___ '+r,r).replace('___',/^[가-힣]/.test(r)?r:r.replace(/^-/,''));return x.replace(/\s+([.?!,])/g,'$1')};
  switch(e.tipo){
    case'ascolto':case'dettato':return e.audio;
    case'sillaba':return e.bersaglio;
    case'ricalca':return LG.V.includes(e.lettera)?LG.chiudi('ㅇ',e.lettera):LG.chiudi(e.lettera,'ㅏ');
    case'riordina':return e.frase;
    case'pronuncia':return e.frase;
    case'correggi':return e.correzione||'';
    case'trasforma':return e.risposte[0];
    case'completa':return pieno(e.d,e.risposte[0])||(KO.test(e.risposte[0])&&e.risposte[0].length>1?e.risposte[0]:'');
    case'scelta':{const o=e.opzioni[e.giusta];if(/^Chi lo dice/.test(e.d))return grassi(e.d)[0];return pieno(e.d,o)||(KO.test(o)&&!/[→a-z]/.test(o)?o:(grassi(e.d).find(x=>KO.test(x)&&!x.includes('___'))||''))}
  }
  return'';
}
window.ESERCIZI={voce,unita,ordineGiusto,mesc,caso,frasi};
})();
