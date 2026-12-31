/* asvakorean., Kkaebi: il dokkaebi, folletto delle fiabe coreane, che accompagna nel viaggio. © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
window.KKAEBI=(()=>{
let nv=0;
const I='#241b3d',P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,S=(d,w,c=I,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
/* la mazza magica, con le borchie d'oro */
const mazza=(x,y,a,k=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${P('M-6 18h12l3 44q0 7-9 7t-9-7z','#7a4e2c')}${S('M-5 48h10M-5 40h10',3,'#5a371d')}${P('M-13 26C-22 6-24-22-17-40c4-11 30-11 34 0 7 18 5 46-4 66-4 6-22 6-26 0z','#b07a45')}${P('M4 30C14 8 17-20 10-46c4 1 6 3 7 6 7 18 5 46-4 66-2 3-5 4-9 4z','#8f5f33')}${[[-9,-32],[6,-28],[-13,-12],[1,-8],[13,-14],[-7,9],[7,12]].map(([a,b])=>C(a,b+1.2,4.6,'#7a4e2c')+C(a,b,4.4,'#f6c64f')+C(a-1.3,b-1.4,1.4,'#fff3c4')).join('')}</g>`;
/* occhi e bocca: n normale, f felice, s dispiaciuto */
const viso={
 n:`<g class="oc">${[-1,1].map(s=>`<ellipse cx="${120+s*27}" cy="128" rx="11" ry="13" fill="#fff"/><ellipse cx="${120+s*26}" cy="129" rx="7.600" ry="9.800" fill="${I}"/>${C(120+s*26+3,125,3,'#fff')}${C(120+s*26-2.6,133,1.4,'#fff')}`).join('')}</g>${S('M80 108q11-9 24-3M160 108q-11-9-24-3',6)}<g class="bo">${P('M97 153q23 9 46 0-3 23-23 23t-23-23z','#5c1f3a')}${P('M107 169q13-8 26 0-5 7-13 7t-13-7z','#f0788f')}${P('M103 154.500l5.500 10 5-8.600zM137 154.500l-5.500 10-5-8.600z','#fff')}</g>${S('M97 153q23 9 46 0',3.6)}`,
 f:`${S('M81 131q12-15 24 0M135 131q12-15 24 0',6)}${S('M80 106q11-10 24-5M160 106q-11-10-24-5',6)}${P('M92 149q28 11 56 0-2 33-28 33t-28-33z','#5c1f3a')}${P('M103 173q17-11 34 0-6 9-17 9t-17-9z','#f0788f')}${P('M99 151.500l6 12 6-9.500zM141 151.500l-6 12-6-9.500z','#fff')}${S('M92 149q28 11 56 0',3.6)}`,
 s:`${[-1,1].map(s=>`<ellipse cx="${120+s*27}" cy="130" rx="10.500" ry="12" fill="#fff"/><ellipse cx="${120+s*27}" cy="133" rx="7" ry="8.500" fill="${I}"/>${C(120+s*27+2.6,130,2.700,'#fff')}`).join('')}${S('M79 113q10-10 22-11M161 113q-10-10-22-11',6)}${S('M104 165q16-12 32 0',4.4)}${P('M109 160.500l4.500 8.500 5-10.500z','#fff',`stroke="${I}" stroke-width="1.600" stroke-linejoin="round"`)}`};
/* busto: giacca bianca, maniche a righe di festa, fiocco rosso */
const testa=v=>`
${P('M47 118Q18 100 12 116q4 26 40 34zM193 118q29-18 35-2-4 26-40 34z','#8f70d1')}${P('M47 126Q28 114 23 120q5 14 27 20zM193 126q19-12 24-6-5 14-27 20z','#f0a3bd')}
${P('M50 142C28 128 24 92 40 74 36 62 42 50 54 50 60 34 80 26 96 34c12-10 36-10 48 0 16-8 36 0 42 16 12 0 18 12 14 24 16 18 12 54-10 68z','#33264f')}
${P('M120 60c42 0 68 26 68 66 0 42-30 66-68 66s-68-24-68-66c0-40 26-66 68-66z','#a688e2')}${P('M188 126c0 42-30 66-68 66-14 0-27-3-38-9 60 6 90-30 88-90 11 8 18 19 18 33z','#8f70d1')}
${P('M48 122C40 78 74 48 120 48s80 30 72 74c-10-6-15-16-17-27-6 7-15 11-27 12 4-4 6-8 6-13-12 9-28 14-47 13 5-3 8-7 9-11-12 8-27 12-41 11 4-2 6-5 6-8-10 6-22 13-33 23z','#443366')}${S('M76 64q-14 8-19 24M150 58q15 5 23 18M112 56q-8 1-14 5',4,'#6b549a')}
${P('M104 52C100 30 108 10 130 2c7 9 0 16 0 25 0 10 7 16 9 25-10 5-25 5-35 0z','#f6c64f')}${P('M130 2c7 9 0 16 0 25 0 10 7 16 9 25-4 2-9 3-14 3.500 2-18-6-34 5-53.500z','#dc9f28')}${S('M106 40q12 5 27 0M108 27q9 4 20 1',3,'#dc9f28')}
<g class="kn">${viso[v]}</g>${v==='n'?`<g class="kf">${viso.f}</g><g class="ks">${viso.s}</g>`:''}
${P('M113 142q7-5 14 0-1 7-7 7t-7-7z','#7a5abf')}<ellipse cx="74" cy="151" rx="10" ry="6" fill="#f0788f" opacity=".5"/><ellipse cx="166" cy="151" rx="10" ry="6" fill="#f0788f" opacity=".5"/>`;
const RIGHE=['#e0533d','#f6c64f','#2f9c86','#3f7fd0','#f0a3bd'];
const sq='M120 0C26 0 0 26 0 120s26 120 120 120 120-26 120-120S214 0 120 0Z';
/* il volto tondo che guida le tappe */
function volto(v='n'){const e='kk'+(++nv);
  return`<svg viewBox="0 0 240 240" class="kkb" aria-hidden="true"><defs><clipPath id="${e}"><path d="${sq}"/></clipPath></defs><g clip-path="url(#${e})"><rect width="240" height="240" fill="light-dark(#dcd3f4,#c6b8ee)"/>${mazza(207,170,16,.86)}${P('M42 246c2-34 30-52 78-52s76 18 78 52z','#fbfaf6')}${P('M88 194l32 30 32-30 8 5-34 36h-12L80 199z','#3f7fd0')}${S('M120 226v18',3,'#d9d4c8')}${P('M112 224q-20-8-24 4 6 10 24 2zM128 224q20-8 24 4-6 10-24 2z','#e0533d')}${C(120,226,7,'#c13f2c')}${testa(v)}</g></svg>`}
/* figura intera: a fine tappa */
function intero(v='f'){const su=v==='f',e='ki'+(++nv);
  const man=(s,a)=>`<g transform="translate(${120+s*62} 226) rotate(${a})">${P('M-15-8h30l4 46q0 8-19 8t-19-8z','#fbfaf6')}${RIGHE.map((c,i)=>`<rect x="${-16.500-i*.35}" y="${2+i*7.600}" width="${33+i*.7}" height="7.800" fill="${c}"/>`).join('')}${C(0,52,14,'#a688e2')}</g>`;
  return`<svg viewBox="-30 -20 300 390" class="kkb" aria-hidden="true"><ellipse cx="120" cy="356" rx="74" ry="9" fill="#17293a" opacity=".16"/>
${P('M84 290h72l10 46q-18 12-40 2l-6-22-6 22q-22 10-40-2z','#3f7fd0')}${S('M94 334q-12 0-14 8M146 334q12 0 14 8',4,'#2f62a6')}${P('M66 352q0-14 18-14t26 14zM130 352q8-14 26-14t18 14z','#fbfaf6',`stroke="#d9d4c8" stroke-width="2"`)}
${su?`<g class="kmz">${mazza(216,120,24,1.06)}${man(1,-148)}</g>`:`${mazza(200,306,172,.96)}${man(1,-18)}`}${man(-1,su?128:18)}
${P('M70 196q50-14 100 0l12 98q-62 16-124 0z','#fbfaf6')}${P('M150 194q12 1 20 3l12 97q-14 4-30 6 8-50-2-106z','#e9e4d8')}${P('M90 194l30 34 30-34 9 4-32 44h-14l-32-44z','#3f7fd0')}${P('M112 240q-24-10-29 5 8 12 29 3zM128 240q24-10 29 5-8 12-29 3z','#e0533d')}${P('M116 246l-9 34h11l3-32zM124 246l6 28h9l-8-30z','#c13f2c')}${C(120,243,8,'#c13f2c')}
${testa(v)}${su?`<g fill="#f6c64f">${[[-8,60,11],[252,30,13],[10,8,8],[262,168,8],[-12,150,7]].map(([x,y,r])=>`<path d="M${x} ${y-r}q${r*.18} ${r*.82} ${r} ${r}q-${r*.82} ${r*.18} -${r} ${r}q-${r*.18} -${r*.82} -${r} -${r}q${r*.82} -${r*.18} ${r} -${r}z"/>`).join('')}</g>`:''}</svg>`}
return{volto,intero};
})();
