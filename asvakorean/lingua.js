/* asvakorean., lettere, sillabe, pronuncia, romanizzazione e verbi. © 2026 Aldo Dadone */
(()=>{
const L=[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'],V=[...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'],T=['',...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const eS=c=>c>='가'&&c<='힣';
const apri=c=>{const n=c.charCodeAt(0)-44032;return[L[n/588|0],V[(n%588)/28|0],T[n%28]]};
const chiudi=(l,v,t='')=>String.fromCharCode(44032+L.indexOf(l)*588+V.indexOf(v)*28+T.indexOf(t));
const DOPPI={ㄳ:'ㄱㅅ',ㄵ:'ㄴㅈ',ㄶ:'ㄴㅎ',ㄺ:'ㄹㄱ',ㄻ:'ㄹㅁ',ㄼ:'ㄹㅂ',ㄽ:'ㄹㅅ',ㄾ:'ㄹㅌ',ㄿ:'ㄹㅍ',ㅀ:'ㄹㅎ',ㅄ:'ㅂㅅ'};
const FIN={ㄱ:'ㄱ',ㄲ:'ㄱ',ㅋ:'ㄱ',ㄳ:'ㄱ',ㄺ:'ㄱ',ㄴ:'ㄴ',ㄵ:'ㄴ',ㄶ:'ㄴ',ㄷ:'ㄷ',ㅅ:'ㄷ',ㅆ:'ㄷ',ㅈ:'ㄷ',ㅊ:'ㄷ',ㅌ:'ㄷ',ㅎ:'ㄷ',ㄹ:'ㄹ',ㄼ:'ㄹ',ㄽ:'ㄹ',ㄾ:'ㄹ',ㅀ:'ㄹ',ㅁ:'ㅁ',ㄻ:'ㅁ',ㅂ:'ㅂ',ㅍ:'ㅂ',ㅄ:'ㅂ',ㄿ:'ㅂ',ㅇ:'ㅇ','':''};
const FORTE={ㄱ:'ㄲ',ㄷ:'ㄸ',ㅂ:'ㅃ',ㅅ:'ㅆ',ㅈ:'ㅉ'},ARIA={ㄱ:'ㅋ',ㄷ:'ㅌ',ㅂ:'ㅍ',ㅈ:'ㅊ'},NAS={ㄱ:'ㅇ',ㄷ:'ㄴ',ㅂ:'ㅁ'};
/* parole che non seguono le regole generali */
const ECC=[['십육','심뉵'],['육십육','육씸뉵'],['서울역','서울력'],['부산역','부산녁'],['한자','한짜'],['물고기','물꼬기'],['여권','여꿘'],['성격','성껵'],['발전','발쩐'],['발달','발딸'],['결정','결쩡'],['결석','결썩'],['실수','실쑤'],['일정','일쩡'],['갈등','갈뜽'],['출장','출짱'],['글자','글짜'],['인기','인끼'],['문법','문뻡'],['방법','방법'],['길가','길까'],['손가락','손까락'],['비빔밥','비빔빱'],['김밥','김빱'],['못하','모타'],['깻잎','깬닙'],['꽃잎','꼰닙'],['한여름','한녀름'],['할인','하린'],['평가','평까'],['물가','물까'],['의미','의미'],['열심히','열씨미'],['일시','일씨'],['설득','설뜩'],['절대','절때'],['실제','실쩨'],['활동','활똥'],['멋있','머싣']];
/* forte: anche i rafforzamenti; rom: si scrive la h come nella romanizzazione ufficiale */
function parola(w,forte,rom){
  const s=[];for(const c of w)s.push(eS(c)?apri(c):c);
  for(let i=0;i<s.length;i++){
    const a=s[i];if(!Array.isArray(a))continue;
    const b=s[i+1];
    if(!Array.isArray(b)){a[2]=FIN[a[2]];continue}
    let t=a[2],l=b[0];const f=x=>{if(forte&&FORTE[x])return FORTE[x];return x};
    if(!t)continue;
    if(l==='ㅇ'){
      if(t==='ㅇ')continue;
      if(t==='ㅎ'){a[2]='';continue}
      if(t==='ㄶ'){a[2]='';b[0]='ㄴ';continue}
      if(t==='ㅀ'){a[2]='';b[0]='ㄹ';continue}
      if((b[1]==='ㅣ'||b[1]==='ㅕ')&&(t==='ㄷ'||t==='ㅌ'||t==='ㄾ')){a[2]=t==='ㄾ'?'ㄹ':'';b[0]=t==='ㄷ'?'ㅈ':'ㅊ';continue}
      if(DOPPI[t]){a[2]=FIN[DOPPI[t][0]];b[0]=DOPPI[t][1]==='ㅅ'?f('ㅅ'):DOPPI[t][1];continue}
      a[2]='';b[0]=t;continue;
    }
    if(t==='ㅎ'||t==='ㄶ'||t==='ㅀ'){
      const r=t==='ㅎ'?'':t==='ㄶ'?'ㄴ':'ㄹ';
      if(ARIA[l]&&l!=='ㅂ'){a[2]=r;b[0]=ARIA[l];continue}
      if(l==='ㅅ'){a[2]=r;b[0]=f('ㅅ');continue}
      if(l==='ㄴ'){a[2]=r||'ㄴ';if(r==='ㄹ')b[0]='ㄹ';continue}
      a[2]=FIN[t];continue;
    }
    if(l==='ㅎ'){
      const r=FIN[t],d=DOPPI[t];
      if(rom&&(r==='ㄱ'||r==='ㅂ'||t==='ㄷ'||t==='ㅅ')&&!d&&!(t==='ㄷ'&&b[1]==='ㅣ')){a[2]=r;continue}
      if(t==='ㄷ'&&(b[1]==='ㅣ'||b[1]==='ㅕ')){a[2]='';b[0]='ㅊ';continue}
      if(t==='ㅈ'){a[2]='';b[0]='ㅊ';continue}
      if(d&&ARIA[d[1]]){a[2]=d[0];b[0]=ARIA[d[1]];continue}
      if(ARIA[r]){a[2]='';b[0]=ARIA[r];continue}
      a[2]=r;continue;
    }
    let r=FIN[t];if(t==='ㄺ'&&l==='ㄱ')r='ㄹ';if(t==='ㄼ'&&w[i]==='밟')r='ㅂ';
    if((NAS[FIN[t]]||t==='ㄵ'||t==='ㄼ'||t==='ㄾ')&&FORTE[l])b[0]=f(l);
    if(NAS[r]&&(l==='ㄴ'||l==='ㅁ'))r=NAS[r];
    else if(NAS[r]&&l==='ㄹ'){r=NAS[r];b[0]='ㄴ'}
    else if((r==='ㅁ'||r==='ㅇ')&&l==='ㄹ')b[0]='ㄴ';
    else if((r==='ㄴ'&&l==='ㄹ')||(r==='ㄹ'&&l==='ㄴ')){r='ㄹ';b[0]='ㄹ'}
    a[2]=r;
  }
  return s;
}
const testo=s=>s.map(x=>Array.isArray(x)?chiudi(...x):x).join('');
/* come si legge davvero, scritto in Hangul: 국물 → 궁물 */
function pronuncia(t){
  let x=String(t||'');for(const[a,b]of ECC)x=x.split(a).join(b);
  x=x.replace(/몇 월/g,'며 뒬').replace(/([가-힣])게요/g,(m,c)=>apri(c)[2]==='ㄹ'?c+'께요':m).replace(/([가-힣]) (거|것|수|게)(?=[가-힣 .?!]|$)/g,(m,c,d)=>{if(apri(c)[2]!=='ㄹ')return m;const s=apri(d);return c+' '+chiudi(FORTE[s[0]]||s[0],s[1],s[2])});
  x=x.replace(/([가-힣])의(?= |$)/g,(m,c)=>c+'에');
  return x.split(/([^가-힣]+)/).map(w=>{if(!eS(w[0]||''))return w;const s=parola(w,true,false);return testo(s.map((q,i)=>{if(q[1]==='ㅢ'&&(q[0]!=='ㅇ'||i>0))return[q[0],'ㅣ',q[2]];if(q[1]==='ㅕ'&&'ㅈㅉㅊ'.includes(q[0]))return[q[0],'ㅓ',q[2]];return q}))}).join('');
}
const RL={ㄱ:'g',ㄲ:'kk',ㄴ:'n',ㄷ:'d',ㄸ:'tt',ㄹ:'r',ㅁ:'m',ㅂ:'b',ㅃ:'pp',ㅅ:'s',ㅆ:'ss',ㅇ:'',ㅈ:'j',ㅉ:'jj',ㅊ:'ch',ㅋ:'k',ㅌ:'t',ㅍ:'p',ㅎ:'h'},RV={ㅏ:'a',ㅐ:'ae',ㅑ:'ya',ㅒ:'yae',ㅓ:'eo',ㅔ:'e',ㅕ:'yeo',ㅖ:'ye',ㅗ:'o',ㅘ:'wa',ㅙ:'wae',ㅚ:'oe',ㅛ:'yo',ㅜ:'u',ㅝ:'wo',ㅞ:'we',ㅟ:'wi',ㅠ:'yu',ㅡ:'eu',ㅢ:'ui',ㅣ:'i'},RT={ㄱ:'k',ㄴ:'n',ㄷ:'t',ㄹ:'l',ㅁ:'m',ㅂ:'p',ㅇ:'ng','':''};
const NOMI=['민수','에밀리아','지수','토니','서울','한국','부산','제주','이탈리아','한글'];
function rom(t){
  return String(t||'').split(/([^가-힣]+)/).map(w=>{
    if(!eS(w[0]||''))return w;
    const s=parola(w.split('못하').join('모타').split('못해').join('모태').split('십육').join('심뉵'),false,true);let o='';
    s.forEach((q,i)=>{const p=s[i-1];o+=(q[0]==='ㄹ'&&p&&p[2]==='ㄹ'?'l':RL[q[0]])+RV[q[1]]+(RT[q[2]]??'')});
    return NOMI.some(n=>w.startsWith(n))?o[0].toUpperCase()+o.slice(1):o;
  }).join('');
}
/* tastiera: le lettere si uniscono da sole nel blocco */
const VV={ㅗㅏ:'ㅘ',ㅗㅐ:'ㅙ',ㅗㅣ:'ㅚ',ㅜㅓ:'ㅝ',ㅜㅔ:'ㅞ',ㅜㅣ:'ㅟ',ㅡㅣ:'ㅢ'},TT=Object.fromEntries(Object.entries(DOPPI).map(([k,v])=>[v,k]));
function batti(t,j){
  const c=t.slice(-1),r=t.slice(0,-1),vo=V.includes(j);
  if(c&&eS(c)){
    const[l,v,f]=apri(c);
    if(vo){
      if(!f)return VV[v+j]?r+chiudi(l,VV[v+j]):t+j;
      if(DOPPI[f])return r+chiudi(l,v,DOPPI[f][0])+chiudi(DOPPI[f][1],j);
      return r+chiudi(l,v)+chiudi(f,j);
    }
    if(!f&&T.includes(j))return r+chiudi(l,v,j);
    if(f&&TT[f+j])return r+chiudi(l,v,TT[f+j]);
    return t+j;
  }
  if(c&&L.includes(c)&&vo)return r+chiudi(c,j);
  return t+j;
}
function cancella(t){
  const c=t.slice(-1),r=t.slice(0,-1);if(!eS(c))return r;
  const[l,v,f]=apri(c);
  if(f)return r+chiudi(l,v,DOPPI[f]?DOPPI[f][0]:'');
  const u=Object.entries(VV).find(([,x])=>x===v);
  return r+(u?chiudi(l,u[0][0]):l);
}
const lettere=t=>[...t].map(c=>{if(!eS(c))return c;const[a,b,d]=apri(c);return a+b+(d?(DOPPI[d]||d):'')});
/* ---- verbi ---- */
const REG_B=/(입|잡|좁|씹|뽑|접|집|업|수줍|넓|뵙)다$/,IRR_D=/^(듣|걷|묻|싣|깨닫|알아듣)다$/,IRR_S=/^(짓|낫|붓|잇|긋)다$/,IRR_H=/^(그렇|이렇|저렇|어떻|빨갛|파랗|노랗|하얗|까맣)다$/,U_REG=/(들르|치르|따르)다$/;
const tipoIrr=v=>/하다$/.test(v)?'하':/르다$/.test(v)&&!U_REG.test(v)?'르':/ㅂ/.test(apri(v.slice(-2,-1))[2])&&apri(v.slice(-2,-1))[2]==='ㅂ'&&!REG_B.test(v)?'ㅂ':IRR_D.test(v)?'ㄷ':IRR_S.test(v)?'ㅅ':IRR_H.test(v)?'ㅎ':apri(v.slice(-2,-1))[2]==='ㄹ'?'ㄹ':(q=>q[1]==='ㅡ'&&!q[2])(apri(v.slice(-2,-1)))?'ㅡ':'';
/* le basi di un verbo: s radice, inf forma in -아/어, eu base delle desinenze con (으) */
function basi(v){
  const s=v.slice(0,-1),r=s.slice(0,-1),c=s.slice(-1),[l,o,t]=apri(c),k=tipoIrr(v),chiara=x=>'ㅏㅗㅑ'.includes(x);
  let inf,eu; /* inf: base in -아/어; eu: base per -(으)-; */
  if(k==='하'){inf=r+'해';eu=s}
  else if(k==='ㅂ'){const b=r+chiudi(l,o);inf=b+(/^(돕|곱)다$/.test(v)?'와':'워');eu=b+'우'}
  else if(k==='ㄷ'){const b=r+chiudi(l,o,'ㄹ');inf=b+(chiara(o)?'아':'어');eu=b+'으'}
  else if(k==='ㅅ'){const b=r+chiudi(l,o);inf=b+(chiara(o)?'아':'어');eu=b+'으'}
  else if(k==='ㅎ'){eu=r+chiudi(l,o);inf=r+chiudi(l,o==='ㅑ'?'ㅒ':'ㅐ')}
  else if(k==='르'){const p=apri(r.slice(-1));inf=r.slice(0,-1)+chiudi(p[0],p[1],'ㄹ')+(chiara(p[1])?'라':'러');eu=s}
  else if(k==='ㅡ'){const p=r&&apri(r.slice(-1));inf=r+chiudi(l,p&&chiara(p[1])?'ㅏ':'ㅓ');eu=s}
  else if(t){inf=s+(chiara(o)?'아':'어');eu=k==='ㄹ'?s:s+'으'}
  else{eu=s;const m={ㅗ:'ㅘ',ㅜ:'ㅝ',ㅣ:'ㅕ',ㅚ:'ㅙ'};inf='ㅏㅐㅓㅔㅕㅖ'.includes(o)?s:m[o]?r+chiudi(l,m[o]):s+'어'}
  return{s,r,l,o,t,k,inf,eu};
}
const ult=(x,f)=>{const q=apri(x.slice(-1));return x.slice(0,-1)+chiudi(q[0],q[1],f)};
function coniuga(v,agg){
  if(v==='이다'||v==='아니다')return null;
  const{s,r,t,k,inf,eu}=basi(v),senzaL=k==='ㄹ'?ult(s,''):null;
  const conF=(f,z='')=>ult(k==='ㄹ'?senzaL:eu,f)+z,ha=/(있|없)다$/.test(v);
  return{irr:k,pres:inf+'요',pass:ult(inf,'ㅆ')+'어요',fut:(k==='ㄹ'?s:ult(eu,'ㄹ'))+' 거예요',form:(k==='ㄹ'?ult(s,'ㅂ'):t?s+'습':ult(s,'ㅂ'))+'니다',onor:(senzaL||eu)+'세요',neg:/하다$/.test(v)&&!agg?r+' 안 해요':'안 '+inf+'요',e:s+'고',se:eu+'면',perche:inf+'서',nome:agg&&!ha?conF('ㄴ'):(senzaL||s)+'는',nomeP:agg||ha?null:conF('ㄴ'),deve:inf+'야 해요',vuole:agg?null:s+'고 싶어요'};
}
const hash=t=>{let h=2166136261;const s=String(t||'').replace(/[\s.,!?;:'"“”‘’()·~`]/g,'')+(/\?\s*$/.test(t)?'?':'');for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
const LINGUA={L,V,T,apri,chiudi,eS,pronuncia,rom,batti,cancella,lettere,coniuga,basi,ult,tipoIrr,hash,DOPPI,RL,RV,RT};
if(typeof window!=='undefined')window.LINGUA=LINGUA;if(typeof module!=='undefined')module.exports=LINGUA;
})();
