/* asvanorsk., i mezzi fra una città e l'altra. © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
/* da ogni città alla successiva: n nave, t treno (solo dove una ferrovia c'è), c corriera */
const MEZ='tntccc'+'nnnnnn'+'ccnttn'+'cccncc'+'cttcntcnn'+'cccnnnnnnn'+'ncccn';
const MZ=(()=>{
const D={TR:[['M-37 4V-9q0-4 4-4H-2V4z','#c23b35'],['M1 4V-13H22C30-13 35.500-6 37 0 37.600 2.500 36.500 4 34 4z','#c23b35'],['M-37-1H-2V1.800H-37zM1-1H36.600L37.300 1.800H1z','#f3f7f9'],['M-37 4H-2V6.500H-34.500zM1 4H36C35.500 5.500 34 6.500 32 6.500H1z','#17293a'],['M-2-9H1V3H-2z','#17293a'],['M-33-10H-5V-13H-33zM5-13H21L20-15H8z','#8fa3b1']],
CO:[['M-25 4V-12q0-4 4-4H18q4.500 0 5.300 4.500L25-1V4z','#1d5c88'],['M-25-1.500H24.900L25 1.300H-25z','#eaa53c'],['M-25 4H25V5.500H-25z','#17293a'],['M-14-18H4V-16H-14z','#8fa3b1']],
TF:'M-33-9.500h5.500v5h-5.500zM-25-9.500h5.500v5h-5.500zM-17-9.500h5.500v5h-5.500zM-9-9.500h4.500v5h-4.500zM4-9.500h5.500v5h-5.500zM12-9.500h5.500v5h-5.500z',
TP:'M22-10H25C28.500-8.500 31-6.300 32.500-3.800H22z',
CF:'M-22-12.500h8v6.500h-8zM-12-12.500h8v6.500h-8zM-2-12.500h8v6.500h-8z',
CV:'M16-12.500H19.300Q20.500-12.500 20.800-11L22-4.500H16z'};
const p=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,l=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`,ru=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#17293a"/><circle cx="${x}" cy="${y}" r="${r*.45}" fill="#d8e2e9"/>`,N=x=>Math.round(x*10)/10;
const mezzo={t:()=>D.TR.map(([d,c])=>p(d,c)).join('')+l('M-22-12.500L-17-17-22-21.300M-28-21.300H-16','#17293a',1.300)+p(D.TF,'#ffe39a')+p(D.TP,'#17293a')+p('M32.300.3a1.700 1.700 0 1 0 3.400 0a1.700 1.700 0 1 0-3.400 0z','#fff3c4')+[-31,-24,-13,-6,7,14,25,31].map(x=>ru(x,6.600,2.500)).join(''),
c:()=>D.CO.map(([d,c])=>p(d,c)).join('')+p(D.CF,'#d6e8f5')+p(D.CV,'#d6e8f5')+p('M21.800 2.800a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0-3 0z','#fff3c4')+[-15,14].map(x=>ru(x,5.600,4.200)).join('')};
/* la fine di un'unità che non sta sul mare: stazione con binario, oppure fermata con strada */
function fine(m,o){const{W,H,yb,yt,xp,gr,F,ne,colle,r,nome}=o,y=yb+64,xL=gr?W/2-190:96,x2=W/2,z=gr?2.1:1.8;
 const bz=(a,b,c,d,k)=>Array.from({length:k},(_,i)=>{const t=(i+1)/k,u=1-t;return[0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j])}),g=Math.min(84,(yt-y)*.56),A=[xL,y],B=[xL+8,y+g];
 const pt=[[W+40,y],A,...bz(A,[xL-78,y],[xL-78,y+g-2],B,26),...bz(B,[x2-40,y+g+3],[x2,y+g+14],[x2,yt+40],30)];
 const lin=k=>'M'+pt.map((q,i)=>{const a=pt[Math.max(0,i-1)],b=pt[Math.min(pt.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],h=Math.hypot(dx,dy)||1;return N(q[0]-dy/h*k)+' '+N(q[1]+dx/h*k)}).join('L');
 let s=`<rect y="${yb}" width="${W}" height="${H-yb}" fill="${F[4]}"/>`+colle(yb+(yt-yb)*.36,18,W,H,r,F[3])+colle(yb+(yt-yb)*.7,20,W,H,r,F[2]);
 if(m==='t')s+=l(lin(0),ne?'#c3ced6':'#b7b0a2',30)+`<path d="${lin(0)}" fill="none" stroke="#7a5638" stroke-width="22" stroke-dasharray="4.500 7"/>`+l(lin(-7),'#3f4f5b',2.600)+l(lin(7),'#3f4f5b',2.600);
 else s+=l(lin(0),ne?'#fff':F[1],44)+l(lin(0),'#66757f',36)+`<path d="${lin(0)}" fill="none" stroke="#fff" stroke-width="2.600" stroke-dasharray="13 11"/>`;
 /* banchina o marciapiede, sotto l'arrivo del percorso */
 const x0=Math.max(-10,xp-(gr?230:150)),bw=W+10-x0;
 s+=m==='t'?`<rect x="${x0}" y="${yb-5}" width="${gr?620:bw}" height="17" rx="3" fill="#a9b1b5"/><rect x="${x0}" y="${yb-5}" width="${gr?620:bw}" height="7" rx="3" fill="#dfe4e6"/><path d="M${x0+6} ${yb+4}H${x0+(gr?614:bw)}" stroke="#eaa53c" stroke-width="2.600" stroke-dasharray="9 5"/>`:`<rect x="${xp-46}" y="${yb-5}" width="92" height="15" rx="5" fill="#a9b1b5"/><rect x="${xp-46}" y="${yb-5}" width="92" height="7" rx="4" fill="#dfe4e6"/>`;
 /* il cartello col nome della prossima città */
 const w=Math.max(62,nome.length*8.300+(m==='c'?30:20)),posto=m==='c'&&xp-w-54>0,cx=Math.max(w/2+5,xp-w/2-(posto?50:18)),cy=yb-52,tx=(x,f)=>`<text x="${N(x)}" y="${cy+17.500}" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="700" font-size="15" fill="${f}">${nome}</text>`;
 let c=l(`M${N(cx-w*.32)} ${cy+20}V${yb-3}M${N(cx+w*.32)} ${cy+20}V${yb-3}`,'#5f7482',3.600);
 c+=m==='t'?`<rect x="${N(cx-w/2)}" y="${cy}" width="${N(w)}" height="25" rx="5" fill="#174a6e" stroke="#fff" stroke-width="2"/>`+tx(cx,'#fff3c4'):p(`M${N(cx-w/2)} ${cy+5}q0-5 5-5H${N(cx+w/2-11)}L${N(cx+w/2+3)} ${cy+12.500} ${N(cx+w/2-11)} ${cy+25}H${N(cx-w/2+5)}q-5 0-5-5z`,'#eaa53c','stroke="#17293a" stroke-width="1.800"')+tx(cx-5,'#17293a');
 if(posto)c+=l(`M${xp-28} ${yb-2}V${yb-46}`,'#5f7482',3.600)+`<rect x="${xp-39}" y="${yb-64}" width="22" height="22" rx="5" fill="#1d5c88" stroke="#fff" stroke-width="1.800"/><g transform="translate(${xp-28} ${yb-52}) scale(.32)">${p('M-24 6V-12q0-5 5-5H19q5 0 5 5V6z','#fff')}${p('M-18-11h9v8h-9zM-5-11h10v8H-5zM9-11h9v8H9z','#1d5c88')}${p('M-17 6h9v5h-9zM8 6h9v5H8z','#fff')}</g>`;
 const vx=gr?W/2+40:Math.max(120,Math.min(W-94,xp+44));
 return[s+`<ellipse cx="${vx}" cy="${y+(m==='t'?6:13)}" rx="${(m==='t'?38:27)*z}" ry="5" fill="#0e2a42" opacity=".2"/><g class="mz" transform="translate(${vx} ${y-(m==='t'?12:8)}) scale(${-z} ${z})">${mezzo[m]()}</g>`,c]}
return{...D,mezzo,fine}})();
/* onde, barche, gabbiani e nuvole della mappa, in coordinate della mappa: solo punti di mare lontani dai luoghi */
MZ.VITA='230,2003 57,1478 173,1970 454,1831 607,893 517,776 41,1732 510,920 1185,244 402,1839 1151,164 682,788 91,1719 868,450 247,1251 782,445 454,1119 314,1899 603,603 1082,245 414,1918 620,645 420,1062 131,1531 493,1105 864,412 515,815 562,625 156,1886 549,658 1153,221 106,1442 1030,309 1451,350 617,682 52,1411 121,1492 57,1782 375,1866 768,496 91,1521 554,740 1429,261 255,1949 716,427 1291,238 107,1812 1346,208 327,1125 215,1222 110,1907 448,1867 189,1849 1236,167 332,1210 430,1015 354,1176 663,745 571,700 194,1900 623,806 678,489 970,371 489,1071 551,1008 792,401 463,972 90,1770 655,653 513,1818 545,855 125,1751 645,610 152,1344 1312,206 1042,257 711,501 1253,223 408,1139 141,1792 1221,202 826,481 887,371 229,1182|468,1131 122,1527 271,1929 711,512 170,1923 152,1273 618,756 99,1657 402,1946 550,863 492,982 1122,170 1345,245 875,403 462,1837 359,1188 1208,243 1000,349 635,596 120,1755|336,1164 557,789 129,1771 400,1896 743,451 101,1584 1346,268 1112,186 632,590 119,1382 519,1008 915,368 184,1949 202,1231|258,1188 1438,349 649,1593 641,1081 1023,687 452,1486 164,1831 1235,401 779,845 340,1757 569,867 1211,199 576,1743 677,1260 459,1088 870,483 1065,283 43,1711';
