/* asvanorsk., i paesaggi delle 49 unità. © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
const LUOGHI=(()=>{
const CI={giorno:['#a9d0e6','#f3efe4'],limpido:['#8fc6e4','#e8f3f4'],alba:['#f3bd9f','#fbead4'],oro:['#f3d59c','#fbf0d6'],grigio:['#b4c3cd','#e3e9ea'],rosa:['#cbc1e2','#f8dcd6'],verde:['#b3d9cf','#f2f1de'],notte:['#14284a','#4a779c'],aurora:['#0f2442','#2f6480']};
/* cinque fasce, dal ciglio dei monti alla riva */
const TE={sera:['#93a7ae','#819aa0','#6d8a90','#5a7880','#4b6870'],misto:['#e9f2f7','#d3e4ee','#a5cbc4','#7db0a7','#569387'],inverno:['#f1f6fa','#e0ebf2','#cddfea','#b9d0df','#a4c0d3'],estate:['#dbead0','#c0dbb8','#a2c9a2','#84b38c','#669c78'],autunno:['#f0dfb8','#e5c890','#d6b073','#c09663','#a37d57'],primavera:['#e6f0d4','#cfe3bb','#b1d2a4','#93bd8f','#74a581'],costa:['#e9e4d6','#d8dac6','#bccbb3','#9fb8a2','#82a192'],sabbia:['#f5ead3','#ebdcbc','#dccba6','#c3b893','#a3a585'],tundra:['#e2dbc4','#d0c7a5','#b5b28d','#99a07c','#7d8b68'],artico:['#d5e1ef','#bccee3','#a3bad5','#8ba6c6','#7290b4'],roccia:['#e1e4e4','#cbd1d2','#b3bdbd','#99a8a7','#7f9291']};
const NE={misto:1,inverno:1,artico:1};
const CA={rossa:['#b04640','#953733','#8a3330','#742826'],bianca:['#eef1ee','#d5dcd8','#d6dcd9','#bcc6c2'],gialla:['#dfae4c','#c7963a','#c08d36','#a2742a'],verde:['#5f8f78','#4e7b66','#4b7662','#3d6352'],blu:['#4f83a6','#40708f','#3f6b88','#325871'],ocra:['#c9793f','#b06632','#a55e2f','#8a4d26'],nera:['#5b4a3d','#493a2f','#483a30','#382d25']};
const LEG='#8a5a34',GR='#8d9aa2',SC='#39495a',AC='#5f7482';
const A=h=>{const{R,P,S,C,E,T,O,n,L,ct,la,bar,ve,nave,pe,sg,ren,ab,gab,FI,G,aur}=h;
const fari=(c='#fff',b='#c23b35')=>P('M-13 0L-8-70H8L13 0z',c)+P('M-11.600-20L-10.300-38H10.300L11.600-20z',b)+P('M2 0V-70H8L13 0z','#0b1c2a','opacity=".12"')+R(-12,-74,24,5,SC,1)+R(-7,-88,14,14,FI)+S('M-7-88v14M0-88v14M7-88v14',SC,1.4)+P('M-10-87Q0-102 10-87z',b);
const barc=(k,c)=>ve(0,0,k,c),cas=(x,w,h,f,o)=>ct(x,0,w,h,f,o),bet=(x,y,h)=>S(`M${x} ${y}V${y-h*.8}`,'#eef0ea',h*.07)+n(3,i=>S(`M${x-h*.03} ${y-h*(.15+i*.18)}h${h*.05}`,'#55605e',1.4))+E(x-h*.13,y-h*.72,h*.2,h*.24,'#9cc274')+E(x+h*.14,y-h*.66,h*.18,h*.22,'#86b064')+E(x,y-h*.92,h*.18,h*.2,'#a9cd80'),
spo=(x,y,h)=>S(`M${x} ${y}V${y-h*.85}`,'#e6e9e6',h*.06)+S(`M${x} ${y-h*.4}l${h*.2} ${-h*.24}M${x} ${y-h*.5}l${-h*.2} ${-h*.22}M${x} ${y-h*.66}l${h*.13} ${-h*.18}M${x} ${y-h*.7}l${-h*.12} ${-h*.18}`,'#8b8780',h*.03)+n(3,i=>S(`M${x-h*.03} ${y-h*(.14+i*.15)}h${h*.05}`,'#55605e',1.4)),
melo=(x,y,h,f='#f6cbd3')=>S(`M${x} ${y}V${y-h*.5}M${x} ${y-h*.35}l${h*.15} ${-h*.15}`,'#7a5a42',h*.08)+C(x-h*.18,y-h*.62,h*.24,'#8cb884')+C(x+h*.2,y-h*.6,h*.23,'#7aa874')+C(x,y-h*.8,h*.24,'#9ac48e')+n(9,i=>C(x+Math.cos(i*2.4)*h*(.1+i*.032),y-h*.68+Math.sin(i*2.4)*h*(.08+i*.026),h*.05,f)),
tondo=(x,y,h)=>S(`M${x} ${y}V${y-h*.5}`,'#7a5a42',h*.08)+C(x-h*.16,y-h*.6,h*.24,'#6fa57c')+C(x+h*.18,y-h*.58,h*.23,'#5d946d')+C(x,y-h*.8,h*.25,'#82b58a'),
aut=(x,y,h)=>S(`M${x} ${y}V${y-h*.5}`,'#7a5a42',h*.08)+C(x-h*.16,y-h*.6,h*.24,'#d9913d')+C(x+h*.18,y-h*.58,h*.23,'#c4712f')+C(x,y-h*.8,h*.25,'#e6ac4f'),
sas=(x,y,h)=>P(L([[x-h*.55,y],[x-h*.42,y-h*.35],[x-h*.05,y-h*.52],[x+h*.35,y-h*.34],[x+h*.55,y]]),'#a3afb3',`stroke="#a3afb3" stroke-width="4" stroke-linejoin="round"`)+P(L([[x-h*.05,y-h*.52],[x+h*.35,y-h*.34],[x+h*.55,y],[x+h*.08,y]]),'#84929a',`stroke="#84929a" stroke-width="3" stroke-linejoin="round"`),
erba=(x,y,h)=>S(`M${x-h*.2} ${y}q-3 ${-h*.2} ${-h*.12} ${-h*.32}M${x} ${y}v${-h*.42}M${x+h*.2} ${y}q3 ${-h*.2} ${h*.12} ${-h*.32}`,'#6f9a6b',3);
const V={abete:null,betulla:bet,spoglia:spo,melo,tondo,aut,sasso:sas,erba};
const wn=(x,y,k=1,c=FI)=>R(x-3.5*k,y-4.5*k,7*k,9*k,c,1);
/* un segno per ogni luogo, base in 0,0 e largo al massimo 160 */
const LM=[
()=>P('M-78 0L-8-34 74-24V0z','#fff')+P('M-8-34L74-24V0H12z','#d9e2e8')+P('M-20-58L36-66 46-28-8-34z','#eef3f6')+P('M36-66l14 3 2 36-6-1z','#cdd8df')+P('M-6-52L38-58 43-32 0-36z','#7da7bd')+n(5,i=>S(`M${2+i*8} ${-53-i}l2 18`,'#e8f2f6',1.2))+[[-40,-12,'#a8423d'],[-26,-18,'#1d5c88'],[24,-6,'#d9a441']].map(p=>pe(p[0],p[1],p[2],.6)).join(''),
()=>P('M-80 0L-58-20H58L80 0z','#9db78f')+P('M-58-20H58l6 6H-64z','#86a27a')+T(cas(-50,26,24,'#d9a441',{g:12})+cas(-22,26,28,'#c4553f',{g:12})+cas(26,26,24,'#eef1ee',{g:12}),0,-18)+T(R(6,-40,18,40,'#eef1ee')+P('M4-40h22L15-74z','#4f6b62')+wn(15,-24,.9,'#4c6478'),0,-18),
()=>P('M-80 0Q-40-44 0-46 46-44 80 0z','#8fb38a')+R(-15,-92,30,50,'#c9b48f')+R(-18,-98,36,8,'#a8916a')+P('M-17-98L0-114 17-98z','#7a5b45')+R(-3,-84,6,10,'#5b4636',3)+R(-3,-62,6,16,'#5b4636',3)+P('M-60-22q8-12 18 0zM40-20q8-12 18 0z','#7aa077'),
()=>R(-46,-34,72,34,'#b5654a')+P('M-50-34h80l-8-18h-64z',SC)+R(26,-64,22,64,'#a5573f')+P('M23-64h28L37-98z','#4f6b62')+C(37,-52,5,'#f1e7d2')+n(4,i=>R(-38+i*17,-26,8,16,'#f1e7d2',4))+P('M-78 0v-16q0-12 12-12t12 12V0z','#4a4f55')+R(-72,-14,12,14,'#1e252b',5),
()=>T(P('M-60 0L-14-72Q-6-82 4-74L62 0z','#7fa6bf')+P('M4-74L62 0H8L-6-50z','#6289a4')+P('M-14-72Q-6-82 4-74L14-60-2-56-20-60z','#f4f9fc'),0,0)+[[-34,-34],[-20,-38],[-6,-34]].map(([x,y])=>S(`M${x} ${y+9}V${y}`,SC,2)+T(R(-6,-4,12,8,'#fff3c4',1.5,'stroke="#39495a" stroke-width="1.6"'),x,y,1,1,-24)).join('')+P('M-20-40L96 40 60 52z','#ffe39a','opacity=".5"'),
()=>R(-58,-46,116,46,'#e8c27c')+n(3,j=>n(9,i=>R(-52+i*12.4,-40+j*15,6.5,9,j?'#6d5138':'#4c6478',1)))+P('M-64-46h128l-12-20H-52z','#8a3f34')+R(-12,-84,24,40,'#efcf8e')+P('M-16-84h32L0-108z','#8a3f34')+S('M-16-84q-10-6-6-16M16-84q10-6 6-16M-64-46q-8-4-6-14M64-46q8-4 6-14','#6d2f27',3)+R(-6,-16,12,16,'#7a3a2e',1),
()=>P('M-80 0Q-60-22-30-16T20-14 80 0z','#b9b3a6')+T(cas(-56,28,24,'#fff',{g:12,t:'#b5543f'})+cas(-22,30,28,'#fff',{g:13,t:'#7a4a3a'})+cas(16,28,24,'#f3e3bd',{g:12,t:'#b5543f'}),0,-14)+S('M52-14v-32','#6b4a31',2)+P('M52-46h16l-4 5 4 5H52z','#c23b35'),
()=>cas(-74,30,34,'#fff',{g:12,r:2,t:'#b5543f'})+cas(-42,34,40,'#f7efdc',{g:14,r:2,t:SC})+R(-6,-54,26,54,'#a5573f')+P('M-9-54h32L7-112z','#5a7a6c')+C(7,-42,5,'#f1e7d2')+cas(22,32,36,'#fff',{g:13,r:2,t:'#b5543f'}),
()=>R(-70,-62,140,62,'#2f3f4b',2)+P('M-70-40Q-52-10-34-32T2-30 36-34 70-26V0H-70z','#5c8296')+P('M-74-62H74V-44Q56-24 38-36T2-34-34-38-74-26z','#c98f4e')+n(9,i=>S(`M${-66+i*16} -61q3 ${14+(i%3)*4} 0 ${20+(i%2)*6}`,'#a8733a',1.4))+R(-74,-66,148,5,'#e6ecef',1),
()=>P('M-74 0Q-50-26-10-30T74 0z','#a9a89d')+P('M-10-30Q40-28 74 0H10z','#8f8f86')+T(fari('#fff','#c23b35'),-6,-26,.95)+T(la(18,0,34,16,'#fff',{c:2,g:9,t:'#b5543f'}),0,-16),
()=>P('M-80 0V-46Q-40-74 0-52L20 0z','#9aa8a4')+P('M-42 0v-22q0-16 15-16t15 16V0z','#26313a')+S('M-34 0h110M-34-5h110','#6d5138',2)+n(8,i=>S(`M${-28+i*14} -8v9`,'#8a6d50',3))+T(R(-14,-14,28,5,'#c23b35',2)+S('M-8-14l4-14M8-14l-4-14M-4-28h8',SC,2.4)+C(-9,-5,5,SC)+C(9,-5,5,SC)+pe(-3,-12,'#d9a441',.8),40,-3),
()=>n(4,i=>cas(-76+i*27,26,[26,32,28,30][i],['#fff','#f4f1e8','#fff','#fbfaf5'][i],{g:12,t:['#b5543f',SC,'#7a4a3a','#b5543f'][i],p:['#1d5c88','#2f7a6b','#c4553f','#d9a441'][i],c:2,b:6}))+T(S('M-14 0L-9-52H9L14 0M-12-18H12M-10-36H10M-13-6L10-36M13-6L-10-36',AC,2.6)+R(-18,-62,36,11,'#c23b35',1)+S('M6-62v-24l10 14',SC,2.4),56,2),
()=>P('M-74 0Q0-26 74 0z','#8fb38a')+P('M-7-8L-4.500-92 0-102 4.500-92 7-8z','#c3b9a8')+P('M0-102L4.500-92 7-8H0z','#a79c8b')+R(-13,-16,26,9,'#a79c8b',1)+n(8,i=>{const x=-58+i*16.5;return Math.abs(x)<10?'':P(`M${x-3} ${-8+Math.abs(x)*.05}l1.500-13h4l1.500 13z`,'#b6ac9c')}),
()=>P('M-80 0V-70L-52-86-20-82 6-78 72-80 74-74 10-66-4-50 2-24-8 0z','#8d9aa2')+P('M-80 0V-70l28-16 32 4 4 40-10 42z','#a5b1b7')+P('M6-78L72-80l2 6-64 8z','#76848d')+pe(58,-79,'#c23b35',.8)+S('M22-10h50M34-3h44','#d5ebf4',2),
()=>R(-60,-40,120,40,'#fbfbf7')+n(7,i=>R(-54+i*16.5,-32,8,11,'#4c6478',1)+R(-54+i*16.5,-15,8,11,'#4c6478',1))+P('M-66-40H66L50-60H-50z','#7a4a3a')+R(-7,-18,14,18,'#7a3a2e',6)+R(-30,-70,8,14,'#a5573f')+R(22,-70,8,14,'#a5573f')+n(9,i=>C(-60+i*15,2,6,'#6fa57c')+C(-61+i*15,0,2.4,'#e2788a')+C(-57+i*15,3,2,'#f3b3bd')),
()=>n(5,i=>cas(-76+i*30.5,30,[44,48,42,50,45][i],['#c4553f','#d9a441','#a8423d','#e9dcc3','#c98f4e'][i],{g:20,c:3,r:2,b:8,t:SC})),
()=>R(-50,-36,58,36,'#d8d2c4')+P('M-54-36h66L4-54h-50z','#5c6b72')+R(8,-46,24,46,'#e3ddd0')+P('M5-46h30L20-108z','#5c6b72')+n(3,i=>R(-42+i*18,-28,7,16,'#4c6478',4))+T(h.FO.O.aliante(),54,-62,.72),
()=>P('M-80 0V-64L-46-96-18-70-6-40 0 0z','#8d9aa2')+P('M-46-96L-18-70-6-40 0 0H-40z','#76848d')+P('M-48-94q4 40 0 94h12q4-50-4-88z','#e9f4f8')+S('M-44-80v76M-39-60v56','#bfdbe7',1.6)+T(n(3,i=>R(-34+i*32,-22,30,18,'#2f6a5c',3)+n(3,j=>R(-30+i*32+j*8.500,-18,6,6,FI,1))+C(-26+i*32,-3,3,SC)+C(-10+i*32,-3,3,SC))+R(-40,-1,104,2.5,'#6d5138'),2,0),
()=>P('M-44 0V-22L0-44 44-22V0z','#5b3f2b')+P('M-50-20L0-48 50-20 46-15 0-40-46-15z','#3f2b1d')+P('M-28-32V-50L0-70 28-50V-32L0-47z','#6b4a31')+P('M-34-48L0-74 34-48 30-43 0-66-30-43z','#3f2b1d')+P('M-13-66V-82L0-94 13-82V-66L0-76z','#6b4a31')+P('M-18-80L0-98 18-80 14-76 0-90-14-76z','#3f2b1d')+P('M-5-94L0-122 5-94z','#3f2b1d')+S('M-34-48q-9-3-8-12M34-48q9-3 8-12M-50-20q-8-3-7-11M50-20q8-3 7-11','#3f2b1d',3)+R(-7,-20,14,20,'#2c1d13',7),
()=>P('M-74 0Q-52-20-20-18T74 0z','#a9b0a4')+T(fari('#c23b35','#fff'),-34,-14,.82)+T(R(-34,-14,68,4,'#fff',1)+S('M-28-10V2M0-10V2M28-10V2','#6d5138',2)+n(6,i=>E(-27+i*11,-16,4.200,1.8,i%2?'#9db9c8':'#7fa1b4')),34,-2)+n(4,i=>pe(12+i*15,1,['#1d5c88','#d9a441','#a8423d','#2f7a6b'][i],.62)),
()=>P('M-80 0L-50-78-26-60 0-92 30-62 52-80 80 0z','#7f97a5')+P('M0-92L30-62 52-80 80 0H18z','#677f8e')+P('M-50-78Q-26-70 0-92 26-70 52-80L40-50Q20-40 14-14L4 2H-10L-14-18Q-20-44-42-52z','#f2f8fb')+S('M-16-50q14 6 30 0M-12-34q12 6 22 0M-9-18q8 4 16 0','#bcd6e3',1.8)+E(0,2,56,5,'#7fc4b8'),
()=>P('M-80 0V-84Q-40-98 0-90T80-78V0z','#8a9a8f')+P('M20-88Q50-84 80-78V0H34z','#75877c')+n(7,i=>S(`M${-62+i*17} ${-88+(i%3)*4}q${i%2?3:-3} 40 0 ${84-(i%3)*3}`,'#f0f8fb',i%2?3:4.500))+E(-6,0,76,4,'#d5ebf4'),
()=>cas(-74,36,54,'#f0d9a8',{g:16,r:3,c:2,t:'#4f6b62'})+R(-34,-78,24,78,'#e7b9a0')+P('M-38-78q16-30 32 0z','#4f7a6e')+S('M-22-93v-12','#4f7a6e',2)+n(4,i=>R(-27,-70+i*17,10,10,'#4c6478',5))+R(-8,-60,46,60,'#cfe0d6')+P('M-10-60q10-22 24-8 12-14 26 8z','#a5573f')+n(3,j=>n(3,i=>R(-3+i*14,-52+j*18,8,11,'#4c6478',4)))+cas(40,34,50,'#e9c0b4',{g:18,r:3,c:2,t:'#4f6b62'}),
()=>P('M-80 0V-74L-68-96-60-80-48-108-38-84-26-112-16-86-4-104 6-82 18-98 28-74 44-62 58-26 78 0z','#7d8890')+P('M-26-112L-16-86-4-104 6-82 18-98 28-74 44-62 58-26 78 0H12L-10-46z','#66727b')+S('M-60-70v52M-44-84v70M-30-70v50M-14-60v40','#5b6770',1.6)+n(4,i=>C([-48,-26,-4,18][i],[-104,-108,-100,-94][i],1,'#ffd27a')),
()=>P('M-80 0L-34-58-14-46 20-104 44-60 80 0z','#8fb0c5')+P('M20-104L44-60 80 0H22L8-44z','#6d92aa')+P('M20-104L4-78-8-52 8-62 16-54 26-66 38-58 44-60z','#fff')+R(12,-110,14,8,'#8a5a34',1)+S('M-62-10L-44-24-24-34-6-46','#c23b35',1.2)+[[-60,-8],[-43,-21],[-24,-32],[-6,-44]].map((p,i)=>pe(p[0],p[1],['#c23b35','#1d5c88','#d9a441','#2f7a6b'][i],.62)).join(''),
()=>P('M-80 0Q-20-20 80 0z','#fff')+S('M-44-92Q-28-40 40-12','#e6eef3',9)+S('M-44-92Q-28-40 40-12',AC,2)+S('M-44-92V-4M-34-66V-4M-22-46V-4M-6-32V-4M12-22V-4',AC,2.4)+R(-52,-104,16,14,'#c23b35',1)+T(C(0,-12,3,'#efc3a0')+S('M0-9L6-1 14 1','#1d5c88',4)+S('M2 5L22-3',SC,1.8),30,-54,.9),
()=>P('M-80 0Q-40-24 10-18T80 0z','#b0a47c')+T(E(0,-16,24,13,'#4b382b')+P('M-24-14q0 16 4 20h40q4-6 4-18z','#3c2c21')+E(24,-16,10,11,'#3c2c21')+S('M18-24q-2 12 6 12M31-24q4 8-1 12','#d8c9ab',3.4)+S('M-14 2v8M-6 2v8M10 2v8M17 2v8','#2a1f17',3.6)+C(27,-16,1.2,'#fff'),-8,-20,1.35),
()=>P('M-80 0L-40-30-14 0z','#8a7f78')+P('M-40-30L-14 0h-22z','#736963')+R(-6,-60,28,60,'#fbfbf7')+P('M-10-60h36L8-104z','#39495a')+C(8,-46,6,'#fff','stroke="#39495a" stroke-width="2"')+S('M8-50v4h3',SC,1.4)+cas(24,24,24,'#c4553f',{g:11,c:2})+cas(50,24,22,'#d9a441',{g:11,c:2}),
()=>n(4,i=>cas(-76+i*26,25,[30,36,32,28][i],['#4f83a6','#d9a441','#c4553f','#eef1ee'][i],{g:12,c:2,r:2}))+S('M32 0V-22M76 0V-22M32-12H76M32-22H76','#6d5138',2.4)+n(5,i=>P(`M${35+i*8.500} -21l3 13 3-13z`,'#f3ead5')),
()=>R(-44,-48,88,48,'#a9b3a8')+P('M-48-48h96L36-66h-72z','#5a8478')+R(-60,-72,20,72,'#b7c0b5')+P('M-63-72h26L-50-104z','#5a8478')+R(-28,-72,20,72,'#b7c0b5')+P('M-31-72h26L-18-104z','#5a8478')+R(28,-82,20,50,'#9faa9f')+P('M24-82h28L38-124z','#5a8478')+C(-39,-52,9,'#e6d9b8')+C(-39,-52,6,'#5f8cab')+n(3,i=>R(0+i*12,-36,6,20,'#4c6478',3))+R(-45,-20,12,20,'#4c3a2c',6),
()=>P('M-80 0Q0-22 80 0z','#a8bf86')+P('M-7-10L-5-66 0-74 5-66 7-10z','#b9bfc2')+P('M0-74l5 8 2 56H0z','#98a1a6')+S('M-3-58h6M0-62v12','#7a848a',2)+n(5,i=>S(`M${28+i*9} -8V-34`,LEG,2)+P(`M${28+i*9} -40l3 8h-6z`,'#c9d2d6'))+E(-40,-14,12,12,'#a8423d')+E(-40,-14,4,4,'#f1e7d2')+E(-58,-10,11,11,'#1d5c88')+E(-58,-10,3.600,3.600,'#f1e7d2'),
()=>P('M-70 0V-56H70V0z','#2f3f4b')+R(-76,-62,152,7,SC,2)+P('M-46-55L-66 0h40zM46-55L26 0h40z','#ffd27a','opacity=".45"')+P('M0-55L-20 0h40z','#f29d97','opacity=".4"')+R(-70,-8,140,8,'#4a5a66')+pe(-30,-8,'#c23b35',.95)+pe(0,-8,'#d9a441',.95)+pe(30,-8,'#1d5c88',.95)+S('M-36-24l16 5M-6-24l16 5',LEG,3)+R(40,-24,16,16,'#17232e',2)+C(48,-16,5,GR),
()=>T(nave(0,0,.62),-36,-4)+T(nave(0,0,.62),44,-4,-1,1),
()=>P('M-78 0Q-66-30-46-44-30-84 2-86 36-84 48-44 68-30 78 0z','#8b9a8a')+P('M2-86Q36-84 48-44 68-30 78 0H30Q36-46 2-86z','#75857a')+P('M-14-38Q-10-58 4-58 16-56 16-38 14-30-14-32z','#dff0f6')+P('M-14-38Q-10-58 4-58-4-50-4-32H-14z','#5f6e66')+n(6,i=>ab(-60+i*24,2,16+i%3*4)),
()=>n(6,i=>cas(-78+i*26,25.5,[28,34,30,36,29,33][i],['#e9dcc3','#c4553f','#fff','#d9a441','#8fb0a0','#a8423d'][i],{g:12,c:2,r:i%2?2:1,b:6,p:i%2?0:'#4c3a2c'})),
()=>n(7,i=>{const x=-66+i*22,h=[58,70,62,74,66,72,56][i];return P(`M${x-18} 0L${x-3} ${-h}l8 5L${x+18} 0z`,'#8aa0ae')+P(`M${x-3} ${-h}l8 5L${x+18} 0h-16z`,'#6f8796')+P(`M${x-3} ${-h}l8 5 4 13-7-4-6 5-4-3z`,'#f4f9fc')}),
()=>P('M-80 0L-46-70-14-84 26-78 80 0z','#8d9aa2')+P('M-14-84L26-78 80 0H22z','#76848d')+R(-34,-38,42,38,'#4a545b',3)+R(-29,-33,32,33,'#ffd27a',1)+n(3,j=>n(7,i=>R(-28+i*4.400,-31+j*11,3.600,9,['#a8423d','#1d5c88','#2f7a6b','#d98a4a','#7a5b8a'][(i+j*2)%5],.6)))+S('M-29-21H3M-29-10H3','#6d5138',1.4),
()=>P('M-80 0Q-64-10-48-10L-26-86-14-70 4-104 26-58 40-34Q60-10 80 0z','#7f9189')+P('M4-104L26-58 40-34Q60-10 80 0H10L-2-60z','#697c75')+P('M-10-4q-2-30 12-32t14 32z','#26313a')+C(3,-14,3,FI)+[[-52,'#c23b35'],[-38,'#d9a441'],[46,'#1d5c88']].map(([x,c])=>P(`M${x-9} 0L${x}-14 ${x+9} 0z`,c)+P(`M${x-2} 0L${x}-8 ${x+3} 0z`,'#17232e')).join(''),
()=>S('M-78-10Q0-84 78-10',AC,5)+S('M-60-24V0M-36-40V0M0-47V0M36-40V0M60-24V0',AC,2.6)+S('M-80-24H80',SC,4)+E(-20,2,26,6,'#4f93b3')+S('M-40 2q20-8 38 0-6 7-22 5t-12-6 12-2','#d5ebf4',2)+S('M10 4q14-6 28 0-6 5-16 3','#d5ebf4',2),
()=>P('M-80 0Q0-14 80 0z','#a9b5a4')+n(5,i=>S(`M${-68+i*34} 0L${-54+i*34}-58M${-40+i*34} 0L${-54+i*34}-58`,LEG,2.6))+S('M-56-56H84M-62-34H88',LEG,2.4)+n(15,i=>P(`M${-54+i*9} -55q5 9 0 22-5-13 0-22z`,'#c9b892'))+n(15,i=>P(`M${-58+i*9.500} -33q5 9 0 21-5-12 0-21z`,'#b9a57c')),
()=>P('M-44 0L-34-44-20-56-16-100-8-104-4-72 4-74 8-96 16-94 20-54 36-40 46 0z','#8d9aa2')+P('M4-74L8-96l8 2 4 40 16 14L46 0H14z','#76848d')+pe(-11,-103,'#c23b35',.55)+T(cas(-14,26,20,'#a8423d',{g:11,c:2})+S('M-12 0v7M10 0v7',LEG,2.4),58,-7)+T(cas(-14,24,18,'#a8423d',{g:10,c:2})+S('M-12 0v7M8 0v7',LEG,2.4),-62,-7),
()=>S('M-80-2H80M-80-7H80','#6d5138',2.2)+n(4,i=>P(`M${-46+i*30} -30h27l-4 21h-19z`,'#6a4a3d')+P(`M${-44+i*30} -30q12-10 23 0z`,'#3f2f2a')+C(-40+i*30,-6,4,SC)+C(-26+i*30,-6,4,SC))+R(-78,-34,30,26,'#c23b35',3)+R(-74,-29,10,9,'#cfe6f0',1)+C(-70,-6,4,SC)+C(-56,-6,4,SC)+S('M-64-34l6-8 6 8',SC,2)+S('M-80-44H80',GR,1.2),
()=>P('M-74 0Q-46-16-18-14L-14 0z','#a3a99e')+T(fari('#c23b35','#a5312c'),-46,-10,.9)+E(36,2,42,5,'#d5ebf4')+P('M34 2Q30-20 32-34 14-34 6-48 26-50 36-38 46-50 66-48 58-34 40-34 42-20 40 2z','#3f5866')+P('M36-38Q46-50 66-48 58-34 40-34 42-20 40 2H37z','#314753'),
()=>n(5,i=>P(`M${-58+i*20} 0L${-40+i*16} ${-86+i*13}L${-18+i*13} 0z`,i%2?'#dfe9ef':'#f7fafc')+S(`M${-58+i*20} 0L${-40+i*16} ${-86+i*13}L${-18+i*13} 0`,'#b7c8d3',1.4))+P('M-58 0L-40-86-18 0z','#8fc3d6')+S('M-40-86V0M-49-43H-30M-54-20H-23','#fff',1.8)+S('M20-30Q50-52 80-30M20-30V0M50-41V0M78-31V0',AC,3),
()=>P('M-78 0Q-60-32-14-36T78 0z','#b8a898')+P('M-14-36Q40-32 78 0H8z','#9f8f80')+T(S('M-8 0V-8M4 0V-8M-9-8H5L10-15M-6-8l-2-7M10-15l3-8M10-15l6-5','#a5412f',2.6),-34,-9)+T(S('M0 0l-4 0M0 0V-9M-5-6H5M0-9l-3-5M0-9l3-5','#a5412f',2.4)+C(0,-12,2.2,'#a5412f'),-4,-10)+T(P('M-12-4Q0 4 12-4L9 1H-9z','#a5412f')+S('M-5-4v-7M2-4v-7','#a5412f',2.2),30,-10),
()=>P('M-80 0Q0-16 80 0z','#fff')+P('M-42-2L-14-62 14-2z','#cdb48f')+P('M-14-62L14-2H-6z','#b09870')+S('M-14-62l-6-9M-14-62l6-9M-14-62v-10',LEG,2.4)+P('M-20-2l6-24 6 24z','#3f2f24')+T(ren(0,0,.72),46,-15),
()=>P('M-54 0L-18-86-2-84 34 0z','#c99a63')+P('M-18-86l16 2L34 0H4z','#a87b48')+n(6,i=>S(`M${-48+i*6} ${-14-i*0}L${-16+i*2.4} -84`,'#b5864f',1.2))+R(30,-26,48,26,'#b98a56')+n(4,i=>R(35+i*11,-19,6,13,FI,1))+P('M-20 0v-16q6-8 12 0V0z','#4c3a2c')+S('M-10-86v-14',SC,2)+P('M-10-100h16v11h-16z','#c23b35')+P('M-2-100h3v11h-3z','#ffd27a')+P('M1-100h5v11H1z','#1d5c88'),
()=>S('M-34 0V-70M34 0V-70',GR,4)+R(-54,-80,108,22,'#1d5c88',4)+R(-51,-77,102,16,'#1d5c88',3,'stroke="#fff" stroke-width="1.4"')+n(9,i=>R(-44+i*10,-73,6,3.4,'#fff',1))+R(-54,-54,108,22,'#1d5c88',4)+R(-51,-51,102,16,'#1d5c88',3,'stroke="#fff" stroke-width="1.4"')+n(8,i=>R(-40+i*10.500,-47,6,3.4,'#fff',1))+T(E(0,-7,13,9,'#b5443c')+S('M-11-6L-24-14-28-6M-11-3L-26-1-28 5M11-6L24-14 28-6M11-3L26-1 28 5M-8 0L-14 8M8 0L14 8','#b5443c',3)+C(-4,-10,1.4,'#17232e')+C(4,-10,1.4,'#17232e'),0,-4,.9),
()=>P('M-80 0V-50L52-54 60-30 50 0z','#7f878b')+P('M52-54l8 24L50 0H20l8-53z','#697276')+T(P('M-12 0h24l-4-10H-8z','#5d6a72')+C(0,-30,20,'none','stroke="#39495a" stroke-width="2.600"')+E(0,-30,8,20,'none','stroke="#39495a" stroke-width="2"')+S('M-20-30H20M-17-40H17M-17-20H17',SC,2),14,-52)+pe(-22,-50,'#c23b35',.75)+pe(-34,-50,'#1d5c88',.7)
];
/* solo i disegni che non stanno in forme.js */
const OG={faro:()=>T(fari(),0,0,.44)};
/* le sagome curate stanno in forme.js: qui si mettono a misura */
for(const[k,z]of Object.entries({renna:.37,alce:.42,bue:.5,capra:.52,pecora:.56,mucca:.54,pulcinella:.6,coda:.6,troll:.52}))OG[k]=()=>T(h.FO.A[k](),0,0,z);
for(const k in h.FO.O)OG[k]=()=>T(h.FO.O[k](),0,0,.95);
for(const[i,k]of Object.entries({2:'torre',13:'lingua',21:'cascate',25:'salto',35:'sorelle',39:'rastrelliera',42:'coda',44:'incisioni',45:'sami'}))LM[i]=h.FO.G[k];
LM[26]=()=>P('M-84 0C-50-14 20-20 84 0z','#b0a47c')+P('M10-14C40-13 64-8 84 0H30z','#9a8e68')+T(h.FO.A.bue(),-6,-7,.98);
const kir=LM[47];LM[47]=()=>{const s=kir();return s.slice(0,s.lastIndexOf('<g transform="translate(0 -4)'))+T(h.FO.A.granchio(),0,1,.5)};
const VAR=VARIANTI(h,h.FO);
/* anche gli alberi cambiano forma e tinta */
const q=(s,m)=>s.replace(/#[0-9a-f]{6}/gi,c=>m[c]||c),v0=k=>(H,kx=1,m,ky=1)=>T(m?q(V[k](0,0,H),m):V[k](0,0,H),0,0,kx,ky),pino=H=>S(`M0 0C${H*.02} ${-H*.3} ${-H*.03} ${-H*.5} 0 ${-H*.78}M0 ${-H*.48}l${H*.14} ${-H*.1}`,'#a8663f',H*.065)+E(H*.15,-H*.62,H*.16,H*.07,'#22604f')+E(-H*.08,-H*.74,H*.22,H*.09,'#2f7a6b')+E(H*.05,-H*.86,H*.2,H*.1,'#3d8a72')+E(H*.13,-H*.83,H*.11,H*.075,'#2f7a6b'),oval=(H,a,b)=>S(`M0 0V${-H*.5}`,'#7a5a42',H*.075)+E(0,-H*.62,H*.22,H*.37,a)+P(`M${H*.04} ${-H*.985}C${H*.3} ${-H*.94} ${H*.3} ${-H*.28} ${H*.04} ${-H*.255}C${H*.16} ${-H*.5} ${H*.16} ${-H*.74} ${H*.04} ${-H*.985}z`,b)+S(`M0 ${-H*.45}l${H*.09} ${-H*.1}M0 ${-H*.52}l${-H*.08} ${-H*.1}`,'#7a5a42',H*.03);
const b=v0('betulla'),t=v0('tondo'),a=v0('aut'),m=v0('melo'),sp=v0('spoglia'),sa=v0('sasso'),er=v0('erba');
const ALB={abete:[0,0,0,pino],betulla:[H=>b(H),H=>b(H*1.08,-.8),H=>T(b(H*.95),-H*.13,0,1,1,-7)+T(b(H*.8,-1),H*.12,2,1,1,8)],
tondo:[H=>t(H),H=>oval(H*1.1,'#7db188','#5d946d'),H=>t(H*.92,-1.18,{'#6fa57c':'#86b374','#5d946d':'#6f9f61','#82b58a':'#a0c787'})],
aut:[H=>a(H),H=>oval(H*1.12,'#e3b64f','#c9953a'),H=>a(H*.95,-1.1,{'#d9913d':'#c4553f','#c4712f':'#a5432f','#e6ac4f':'#d9735c'}),H=>b(H,1,{'#9cc274':'#e3b64f','#86b064':'#cf9a3c','#a9cd80':'#f0cb6b'})],
melo:[H=>m(H),H=>m(H*.92,-1.1,{'#f6cbd3':'#ffffff'}),H=>m(H*1.05,.9,{'#f6cbd3':'#e79fb0'})],
spoglia:[H=>sp(H),H=>sp(H*1.1,-.85),H=>T(sp(H*.95),-H*.09,0,1,1,-6)+T(sp(H*.72,-1),H*.1,2,1,1,8)],
sasso:[H=>sa(H),H=>sa(H*.85,-1.25),H=>T(sa(H),-H*.1,0)+T(sa(H*.55,-1),H*.55,3),H=>sa(H*1.05,-1)+P(`M${-H*.38} ${-H*.3}Q${-H*.2} ${-H*.62} ${H*.05} ${-H*.56}Q${H*.3} ${-H*.46} ${H*.2} ${-H*.36} ${H*.05} ${-H*.42}${-H*.05} ${-H*.3}T${-H*.38} ${-H*.3}z`,'#7fa66f')],
erba:[H=>er(H),H=>er(H*1.1)+[-.3,-.02,.3].map((x,i)=>C(H*x*1.05,-H*(.42+(i===1)*.1),H*.07,'#fff')).join(''),H=>er(H,-1)+[-.32,.02,.32].map((x,i)=>C(H*x,-H*(.36+(i===1)*.12),H*.065,['#d9728a','#f3c65c','#b48ac4'][i])).join('')]};
return{V,LM,OG,aut,VAR,ALB}};
/* cielo, terreno, rilievo, vegetazione, tempo, casa, oggetti */
const U0=`limpido estate dolci abete,tondo - gialla tram,volpe,lago,parco
verde estate piatto tondo,erba - rossa posta,mucche,kayak,riccio
giorno primavera dolci tondo,betulla - bianca vichinghi,vela,frutteto,posta
oro autunno dolci aut,abete - ocra carrello,hytta,volpe,alce
giorno misto cime abete - rossa pupazzo,hyttaneve,husky,leprebianca
verde estate dolci abete,tondo - bianca lago,stabbur,mucche,riccio
alba costa mare sasso,erba - bianca vela,faro,campo,kayak
limpido estate mare tondo,sasso - bianca parco,vela,picnic,peschereccio
giorno sabbia mare erba,tondo - blu kayak,parco,vela,posta
grigio roccia mare sasso,erba vento rossa peschereccio,pecore,foca,hytta
verde estate dolci abete,betulla - gialla lago,pecore,volpe,hytta
limpido costa mare erba,sasso - bianca vela,picnic,peschereccio,posta
grigio costa mare erba,sasso vento rossa pecore,foca,rune,kayak
giorno primavera pareti melo,betulla - bianca frutteto,ometti,campo,salmone
rosa primavera pareti melo,tondo - bianca fiori,lago,frutteto,stabbur
grigio estate dolci tondo,abete pioggia ocra parco,pesca,hytta,lepre
limpido estate cime abete,betulla - blu pecore,picnic,kayak,hytta
verde estate pareti betulla,abete - rossa posta,capre,salmone,mucche
oro autunno pareti aut,betulla - nera stabbur,pecore,lago,volpe
limpido costa mare erba,sasso - rossa peschereccio,foca,vela,posta
giorno primavera ghiaccio betulla,abete - rossa frutteto,lago,campo,volpe
verde estate pareti abete,betulla - bianca capre,kayak,stabbur,picnic
rosa costa isole tondo,sasso - gialla vela,pulcinella,parco,foca
grigio tundra pareti sasso,betulla nebbia rossa ometti,troll,campo,treno
limpido inverno cime abete,sasso - nera hyttaneve,pupazzo,husky,pernicebianca
giorno inverno dolci abete - rossa sciatori,leprebianca,pupazzo,motoslitta
oro autunno altopiano aut,sasso - nera ometti,alce,campo,lepre
rosa inverno altopiano abete,betulla neve ocra husky,hyttaneve,pupazzo,volpebianca
grigio costa mare erba,sasso - gialla vela,foca,peschereccio,pecore
giorno estate dolci tondo,betulla - gialla pellegrino,parco,riccio,posta
oro autunno dolci aut,betulla - bianca mucche,pecore,stabbur,volpe
rosa primavera dolci abete,betulla - verde chitarra,salmone,alce,hytta
notte sera mare sasso,erba stelle rossa peschereccio,foca,parco,hytta
limpido costa isole erba,sasso - bianca vela,pecore,kayak,posta
rosa inverno cime abete neve gialla pupazzo,parco,motoslitta,civetta
oro costa isole betulla,sasso - rossa lago,ometti,alce,vela
grigio misto cime abete,betulla neve blu hyttaneve,motoslitta,pernicebianca,husky
rosa costa mare sasso,erba - rossa pecore,pulcinella,foca,faro
limpido estate isole betulla,sasso - gialla peschereccio,picnic,campo,kayak
giorno costa mare erba,sasso vento rossa pulcinella,peschereccio,kayak,foca
limpido costa isole sasso,erba - rorbu capre,stocco,vela,foca
grigio inverno cime betulla,abete - rossa pernicebianca,sciatori,hyttaneve,volpebianca
rosa costa mare sasso,erba - bianca foca,pulcinella,peschereccio,kayak
aurora artico cime betulla,abete aurora blu husky,renne,hyttaneve,civetta
oro tundra altopiano betulla,sasso - rossa salmone,renne,alce,campo
rosa inverno altopiano betulla neve lavvo motoslitta,volpebianca,renne,leprebianca
verde autunno altopiano abete,aut - lavvo lavvo,volpe,salmone,renne
notte artico dolci abete,betulla neve rossa motoslitta,husky,civetta,pupazzo
oro tundra mare erba,sasso - rossa renne,pulcinella,ometti,foca`.split('\n').map(r=>r.split(' '));
const U=U0.map(r=>/inverno|artico|misto/.test(r[1])?r.map((x,i)=>i===3?x.replace('betulla','spoglia'):x):r);
/* di notte ogni colore scivola verso il blu; le luci restano accese */
const LU=new Set(['#ffd27a','#ffc861','#f7c56b','#ffe39a','#fff3c4','#eef4f8']),nt=(c,k)=>{const p=c.length===4?[1,2,3].map(i=>parseInt(c[i]+c[i],16)):[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return'#'+p.map((v,i)=>Math.round([13,29,46][i]+(v-[13,29,46][i])*k).toString(16).padStart(2,'0')).join('')},/* di notte tutto prende il blu del cielo; finestre, fari e luna restano accesi */
BLU=c=>{const p=c.length===4?[1,2,3].map(i=>parseInt(c[i]+c[i],16)):[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return'#'+p.map((v,i)=>Math.round([8,14,30][i]+v*[.28,.38,.62][i]).toString(16).padStart(2,'0')).join('')},notte=s=>s.replace(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b(?!\))/gi,c=>LU.has(c)?c:BLU(c));
/* Le scenette: gruppi pensati insieme, appoggiati al bordo dello schermo. Ogni voce è «nome x y misura»: x parte dal bordo, y sale dal primo piano.
   A e B sono gli alberi dell'unità, S sassi, E erba (qui la misura è l'altezza); «*» cambia modello da un'unità all'altra; «q» è l'acqua, «b» i binari fino alla galleria.
   La seconda versione è per gli spazi stretti dei telefoni */
const SCENETTE={
lago:['q 270 104|A 26 -98 104|A 70 -106 76|B 108 -102 58|molo 214 -24 1|barca0 128 -40 .95|S 30 -2 34|S 66 2 20|E 92 0 28|panca* 258 -98 .72 !|E 292 -40 22','q 104 62|A 14 -62 72|barca0 58 -24 .7|S 16 0 20|E 92 4 20'],
pesca:['q 268 100|A 24 -102 96|B 62 -106 66|barca1 104 -44 1|S 30 0 36|S 64 2 20|E 250 -6 28|zaino* 232 4 .5|E 288 -20 20','q 106 62|A 12 -62 66|barca1 56 -24 .72|S 20 2 20|E 90 6 18'],
salmone:['q 280 98|A 22 -102 100|B 60 -108 72|salmone 132 -34 .9|S 196 -74 30|S 222 -70 20|S 36 0 40|S 74 0 22|E 244 -2 28|A 292 -46 74','q 108 64|A 10 -62 68|salmone 60 -20 .66|S 20 2 22|E 90 4 20'],
kayak:['q 296 118|S 22 -114 40|E 54 -114 26|S 96 -84 20|kayak* 150 -48 .84|boa* 232 -66 .5|S 40 2 44|S 78 2 24|E 106 2 28|E 262 -2 24','q 112 62|S 14 -58 26|kayak* 60 -22 .72|S 18 4 22|E 94 4 20'],
vela:['q 306 138|S 20 -132 38|E 50 -132 24|S 168 -40 24|S 184 -38 14|vela* 96 -44 1|vela* 216 -92 .56|S 30 2 40|S 70 4 24|nassa 262 2 .62|E 104 4 24|E 296 -6 22','q 112 74|S 12 -70 24|vela* 58 -26 .84|S 18 4 22|E 92 6 18'],
peschereccio:['q 304 128|rorbu 46 -104 1.4|barca3 168 -46 1.1|gabbiano* 262 6 .6|S 34 4 34|nassa 92 6 .62|E 128 6 24|S 292 -4 22','q 114 70|S 12 -64 24|barca3 60 -24 .86|nassa 24 6 .44|E 92 6 18'],
foca:['q 292 110|S 24 -108 46|S 64 -108 26|foca0 112 -30 .95|foca1 196 -54 .7|gabbiano* 260 2 .6|S 30 2 30|E 74 4 26|E 294 -10 22','q 110 60|S 14 -58 26|foca* 56 -18 .68|E 18 6 18|E 92 4 18'],
pulcinella:['q 272 70|S 46 -44 96|S 128 -28 66|S 192 -14 38|pulcinella2 40 -92 .58|pulcinella3 98 -50 .5|pulcinella0 136 -62 .5|pulcinella1 206 -104 .6|E 20 2 28|E 236 2 26','q 106 46|S 36 -18 66|S 82 -8 32|pulcinella2 32 -50 .48|pulcinella0 80 -24 .38|E 16 6 18'],
faro:['q 300 124|S 126 -44 62|S 172 -34 34|S 92 -34 30|faro 128 -72 2.1|gabbiano* 250 2 .6|S 28 2 38|E 66 4 26|E 288 -8 22','q 110 62|S 58 -18 38|S 82 -12 20|faro 58 -36 1.45|E 18 4 20|S 96 6 16'],
stocco:['stocco 70 -46 1.35|stocco 156 -52 1.2|stocco 64 0 1.6|nassa 158 2 .72|gabbiano* 210 -4 .62|S 250 -36 28|E 232 2 26|E 20 6 24','stocco 42 -26 .95|stocco 52 2 1.15|nassa 102 6 .42|E 10 8 18'],
mucche:['A 24 -56 112|B 66 -66 80|steccato2 40 -34 .74|steccato2 92 -34 .74|steccato2 144 -34 .74|mucca0 118 -4 .88|mucca2 206 -10 .78|mucca1 52 6 .8|fieno0 252 -44 .8|E 168 10 24|E 272 4 22','A 12 -30 76|mucca* 48 0 .74|mucca2 94 -24 .5|E 84 8 20'],
pecore:['steccato2 34 -44 .74|steccato2 86 -44 .74|pecora1 74 -8 .76|pecora0 146 -22 .7|pecora4 212 -4 .7|S 262 -38 34|S 288 -32 20|E 34 8 26|E 176 10 24|E 250 6 22','S 16 -28 30|pecora4 48 2 .7|pecora* 96 -20 .5|E 78 10 18'],
capre:['S 50 -4 104|S 128 2 60|S 176 4 32|capra0 46 -54 .74|capra3 216 -10 .8|capra1 120 6 .66|E 22 8 28|E 250 6 24|A 268 -46 72','S 40 0 62|capra* 40 -28 .54|capra1 92 4 .54|E 12 8 18'],
stabbur:['A 26 -44 116|B 210 -60 78|stabbur* 92 -10 1.5|legna* 172 0 .74|fieno0 236 -14 .84|steccato* 40 8 .74|E 142 10 24|E 276 6 22','A 10 -14 82|stabbur* 58 0 1|legna1 102 8 .46|E 84 12 18'],
frutteto:['M 28 -66 104|M 84 -72 90|M 136 -66 80|M 44 -6 124|M 112 -10 104|arnie 176 0 1|steccato* 236 -20 .74|E 78 10 24|E 262 4 22|E 20 12 24|E 206 10 22','M 12 -22 80|M 52 0 86|arnie 98 6 .6|E 30 10 18'],
hytta:['A 22 -40 124|B 186 -58 92|A 222 -48 76|hytta* 98 -12 1.55|legna2 184 -4 .78|panca0 30 8 .74|legna1 232 8 .52|E 146 10 24|E 268 2 22','A 10 -16 86|hytta* 60 0 1.02|legna1 104 8 .42|E 20 10 18'],
campo:['A 24 -46 118|B 66 -58 84|A 244 -58 80|campo* 92 -6 1.2|falo2 176 4 .72|tronco 224 10 .9|zaino* 132 8 .5|termos* 256 12 .38|E 34 10 26','A 10 -14 80|campo* 52 0 .92|falo0 100 8 .46|E 14 10 18'],
volpe:['A 18 -50 128|B 58 -62 96|A 100 -56 84|B 34 -18 112|A 138 -66 62|volpe 148 -6 .74|funghi* 84 6 .42|S 210 -14 30|E 60 8 24|E 196 8 24|E 232 2 20','A 10 -18 88|B 34 -28 64|volpe 72 2 .56|funghi* 30 8 .3|E 102 8 18'],
lepre:['B 22 -48 120|A 64 -60 92|B 104 -54 74|S 36 2 40|lepre* 134 -4 .58|lepre* 184 -20 .44|mirtilli0 86 8 .46|E 110 10 24|E 216 2 24|S 246 -24 24','B 10 -18 84|A 36 -26 58|lepre* 70 2 .44|E 96 8 18|S 22 4 20'],
riccio:['A 20 -46 122|B 62 -58 92|A 106 -62 70|legna* 46 2 .78|riccio* 122 0 .56|funghi* 168 -4 .48|funghi* 188 6 .34|E 92 10 24|E 214 4 24|S 240 -22 22','A 10 -16 84|B 36 -26 58|riccio* 68 4 .44|funghi* 102 4 .34|E 20 8 18'],
alce:['A 18 -58 126|B 58 -72 100|A 232 -60 84|B 264 -52 64|alce3 102 -4 1.1|alce1 196 -26 .84|S 34 6 32|E 150 12 24|E 62 10 24|E 246 8 22','A 8 -22 88|alce* 58 2 .84|E 96 8 20|E 16 8 18'],
posta:['A 30 -42 116|B 222 -58 84|steccato* 34 -12 .8|steccato* 92 -12 .8|poste* 156 -2 .82|bici* 216 4 .84|E 128 10 24|E 262 4 22|E 20 12 22','A 10 -14 80|poste* 46 2 .66|bici* 98 6 .5|E 74 10 16'],
parco:['A 28 -40 126|B 206 -56 92|A 244 -46 72|lampione* 74 -18 1.3|panca* 118 -2 .9|lampione* 176 -18 1.3|bici* 226 6 .78|E 54 10 24|E 264 6 22','A 10 -14 84|lampione* 44 -6 .92|panca* 82 2 .6|E 106 10 16'],
picnic:['A 28 -44 124|B 72 -60 92|panca1 118 0 1.02|zaino* 70 6 .54|mirtilli* 168 8 .46|A 220 -50 86|bici* 226 2 .78|E 44 12 24|E 262 6 22','A 10 -14 84|panca1 58 2 .74|mirtilli* 102 8 .34|E 24 10 18'],
ometti:['S 36 -30 58|S 80 -26 32|ometto1 120 -14 .96|ometto0 46 2 .74|cartello1 176 -6 .84|pernice 218 6 .5|S 258 -26 28|E 92 8 24|E 150 10 22|E 242 6 22','S 18 -12 40|ometto* 56 0 .72|cartello1 98 2 .52|E 80 8 16'],
rune:['A 24 -50 112|runa1 74 -8 1.15|runa0 138 -16 1.25|runa1 190 -4 .8|S 226 -12 26|S 42 6 30|E 108 8 26|E 162 8 24|E 246 4 22','runa0 32 -8 .92|runa1 76 2 .72|E 54 10 20|E 100 8 18'],
vichinghi:['A 24 -50 118|B 214 -58 84|runa0 78 -12 1.35|scudo0 128 2 .82|runa1 188 -8 .9|tronco 50 8 .8|E 102 10 24|E 222 8 24','A 8 -16 78|runa0 46 -4 .92|scudo0 86 4 .5|E 66 10 18'],
pellegrino:['A 26 -44 124|B 66 -60 90|cartello0 112 -10 .98|pellegrino 162 0 1|runa1 222 -16 .82|S 250 -12 22|E 86 10 24|E 196 8 24|E 268 4 20','A 10 -16 82|cartello0 46 -4 .7|pellegrino 84 4 .72|E 64 10 16'],
fiori:['M 28 -56 112|M 90 -66 92|fiori 40 -20 .8|fiori 92 -24 .74|fiori 142 -22 .7|fiori 62 4 .95|fiori 122 4 .9|panca2 196 -4 .84|fiori 244 2 .7|A 232 -50 82','M 22 -18 78|fiori 30 4 .68|fiori 68 2 .64|panca2 98 -14 .48'],
chitarra:['A 22 -52 122|B 64 -64 92|A 230 -58 84|falo* 132 2 .86|tronco 78 8 1|chitarra 92 4 .74|tronco 186 8 .9|lampione1 220 -20 .9|E 46 12 24|E 246 8 22','A 10 -18 84|falo* 76 4 .62|tronco 36 6 .7|chitarra 40 4 .54|E 104 10 16'],
tram:['b 272|A 24 -40 104|B 66 -48 74|A 108 -44 62|tram 96 -2 1.45|E 40 18 22','b 112|lampione* 24 -10 .9|tram 46 -1 .86'],
treno:['b 272|A 24 -38 108|B 62 -46 78|A 108 -42 66|treno0 92 -2 1.55|E 60 18 22|E 150 18 22','b 112|A 12 -12 64|treno0 46 -1 .86'],
carrello:['b 268|A 22 -38 106|B 62 -48 78|carrello 62 -2 1|carrello 134 -2 1|legna1 104 20 .5|E 40 18 22','b 112|A 12 -12 64|carrello 50 -1 .72'],
troll:['S 42 -18 92|S 150 -8 54|S 196 0 30|troll 104 2 1.35|A 20 -40 92|A 226 -46 76|funghi1 158 8 .36|E 66 10 24|E 244 8 22','S 18 -6 50|troll 60 2 .92|E 96 8 18|E 24 8 18'],
renne:['A 22 -56 108|B 62 -66 80|renna3 76 -4 1|renna1 156 -14 .84|renna2 206 2 .74|renna0 246 -38 .66|S 34 8 30','renna3 42 0 .74|renna1 92 -14 .54|S 14 8 18'],
lavvo:['A 22 -54 110|A 60 -64 82|lavvo 102 -10 1.65|lavvo 182 -38 1.05|falo1 170 8 .74|renna2 226 2 .78|legna1 46 8 .56','A 8 -18 78|lavvo 54 0 1.05|falo1 100 8 .48'],
hyttaneve:['A 20 -42 126|A 190 -60 94|A 224 -46 74|hyttaneve* 96 -12 1.55|sci* 168 -2 .74|legna2 218 4 .74|pupazzo0 34 10 .58','A 10 -16 86|hyttaneve* 60 0 1.02|sci0 104 6 .48'],
pupazzo:['A 22 -46 122|A 66 -60 90|A 226 -52 80|pupazzo1 98 -2 1.02|pupazzo2 158 6 .74|slitta2 212 8 .78|S 44 6 30','A 10 -16 84|pupazzo* 54 2 .82|slitta2 98 8 .5'],
husky:['A 20 -52 120|A 62 -64 92|A 102 -60 70|slitta1 54 2 1.05|husky0 128 4 .66|husky1 168 2 .66|husky0 206 6 .66|S 250 -24 26','A 10 -18 82|slitta1 32 2 .7|husky0 74 4 .5|husky1 102 4 .5'],
motoslitta:['A 22 -46 124|A 64 -60 92|A 244 -52 78|orme 60 4 1|motoslitta* 132 0 1.12|cartello0 206 -12 .84|S 228 4 24','A 10 -16 84|orme 24 6 .6|motoslitta* 64 2 .78'],
civetta:['A 18 -46 130|A 58 -60 104|A 100 -56 80|civetta 122 2 .84|legna0 48 6 .8|A 222 -52 74|S 188 -6 30','A 10 -16 90|A 36 -28 64|civetta 72 4 .6'],
leprebianca:['A 20 -48 124|A 62 -62 96|A 104 -56 74|S 40 4 42|leprebianca 126 0 .62|leprebianca 176 -16 .46|S 222 -22 28','A 10 -18 86|A 36 -28 60|leprebianca 72 4 .48|S 20 8 18'],
volpebianca:['A 20 -48 124|A 62 -62 96|A 232 -54 80|S 44 2 44|volpebianca 138 -2 .8|S 194 -14 30','A 10 -18 86|volpebianca 62 2 .6|S 20 8 20'],
pernicebianca:['S 38 -14 76|S 102 -6 44|A 22 -54 96|pernicebianca 52 -52 .54|pernicebianca 142 2 .62|pernicebianca 188 -14 .5|A 234 -50 78','S 22 -2 46|pernicebianca 66 2 .5|pernicebianca 98 -12 .38'],
sciatori:['A 20 -48 122|A 62 -62 92|A 242 -54 76|sci2 92 -18 .92|sci2 190 -32 .74|sci3 146 2 1|orme 100 8 .9','A 10 -18 82|sci2 42 -10 .64|sci3 82 4 .74']};
const traversine=w=>Array.from({length:Math.ceil((w+10)/11)},(_,i)=>`M${i*11-10} 0v9`).join('');
const binari=w=>({R,P,S,E},c)=>w<150?P(`M-20 2H${w-8}V10H-20z`,'#9a8f82')+S(traversine(w-10),'#6d5138',3.6)+S(`M-20 1H${w-10}M-20 7H${w-10}`,'#5f6d77',1.8)+S(`M${w-10} 4v-13`,'#39495a',3)+R(w-15,-15,10,7,'#c23b35',2):P(`M${w-118} 14C${w-116} -34 ${w-92} -66 ${w-52} -66 ${w-18} -64 ${w+4} -34 ${w+10} 14z`,c[0])+P(`M${w-52} -66C${w-18} -64 ${w+4} -34 ${w+10} 14H${w-34}C${w-30} -20 ${w-34} -48 ${w-52} -66z`,c[1])+P(`M${w-104} 4V-22Q${w-104} -46 ${w-82} -46T${w-60} -22V4z`,'#a3afb3')+P(`M${w-98} 4V-21Q${w-98} -40 ${w-82} -40T${w-66} -21V4z`,'#26313a')+P(`M-20 2H${w-70}V10H-20z`,'#9a8f82')+S(traversine(w-74),'#6d5138',3.6)+S(`M-20 1H${w-72}M-20 7H${w-72}`,'#5f6d77',1.8);
/* cose che servono solo alle scenette */
const AGG={arnie:({R,P,S,n})=>n(3,i=>S(`M${-24+i*19} 0v5M${-12+i*19} 0v5`,'#6d5138',2.4)+R(-26+i*19,-20,16,20,['#e8c27c','#eef1ee','#8fb0c5'][i],1.5)+R(-27+i*19,-24,18,5,'#6a7780',1.5)+R(-22+i*19,-5,8,2.2,'#4c3a2c',1)),molo:({S})=>S('M-30 6v12M-4 6v12M22 6v12','#5b4330',4)+S('M-34 4H40','#8a5a34',5)+S('M-34 2H40','#c39a6c',5),tronco:({R,C})=>R(-26,-11,50,11,'#8a5a34',5.5)+R(-26,-11,50,4.5,'#a06c42',2.2)+C(22,-5.5,5.5,'#d9b27c')+C(22,-5.5,2.4,'#b98a56'),orme:({S})=>S('M-90 0Q-40-5 10 0M-90 7Q-40 2 10 7','#9db4c6',2.4)};
/* quanto alzare i luoghi che stanno nell'acqua, e quelli da rimpicciolire */
const SU={8:-9,32:-15,38:-11,42:-13},GIU={26:.74,47:.9};
const mescola=(a,c,t)=>{const p=i=>parseInt(a.slice(i,i+2),16),z=i=>parseInt(c.slice(i,i+2),16);return'#'+[1,3,5].map(i=>Math.round(p(i)*(1-t)+z(i)*t).toString(16).padStart(2,'0')).join('')};
const buio=u=>/notte|aurora/.test(U[u][0]);
function dis(u,W,H,o,X){const{monte,colle,abete,casetta,barca,rnd,R0,scuro}=X,sc=scuro(),[ci,te,ri,ve,me,ca,og]=U[u],r=rnd(41+u*97),C=sc?['#111f49','#41659a']:CI[ci],F=TE[te],ne=NE[te],b=o.base??345,mini=o.corto,gr=W>=900;
return CARTE.con(h=>{const{R,P,S,C:Ce,E,T,G,n,aur,gab}=h,{V,LM,OG,VAR,ALB}=A(h);const yb=o.yb||H,Q=k=>b+(yb-b)*k,colo=sc?['#2a5a55','#1d443f','#33261c']:['#2f7a6b','#22604f','#5a4334'],AT=[['#2f7a6b','#22604f'],['#3d8a72','#2c6d59'],['#27695d','#1b5347']],alb=(t,x,y,hh)=>{const l=ALB[t],k=Math.abs(Math.round(x*7+y*3)),f=l&&l[k%l.length];return f?T(f(hh),x,y):T(abete(0,0,hh,[...AT[k%3],'#5a4334']),x,y,[1,.8,1.18][k%3],[1,1.08,.94][k%3])};
 let g='',cielo=`<rect width="${W}" height="${b+40}" fill="${G(C[0],C[1])}"/>`;
 const lunare=buio(u);if(lunare||sc)for(let i=0;i<W/11;i++)cielo+=`<circle cx="${R0(r()*W)}" cy="${R0(r()*b*.72)}" r="${R0(.6+r())}" fill="#eaf3fa" opacity="${sc?.55:1}"/>`;
 cielo+=`<circle class="so" cx="${R0(W*(gr?.78:.87))}" cy="${R0(Math.max(b*(mini?.42:.6),gr||!o.te?0:o.te+33))}" r="${o.sole||(gr?34:27)}" fill="${lunare||sc?'#eef4f8':ci==='grigio'?'#eef2f2':ci==='alba'?'#f29a5c':'#f7c56b'}"/>`;
 if(me==='aurora')cielo+=T(aur(112,'#7ef0c0',.8)+aur(142,'#9fd6f2',.6),0,0,W/360,b/250);
 /* poche nuvole, di forma e misura diverse, lontane dal luogo e dal titolo; col vento si allungano */
 if(ci!=='notte'&&ci!=='aurora'&&!mini){const nu=[(x,y)=>`<path d="M${x-44} ${y}q-2-10 12-11 4-15 22-13 12-10 26 1 15-3 18 10 13 1 12 13z"/>`,(x,y)=>`<path d="M${x-36} ${y}q0-9 13-10 9-12 25-5 11-4 17 5 12 0 15 10z"/>`,(x,y)=>`<path d="M${x-58} ${y}q4-9 20-8 10-13 28-9 15-9 30 2 20-3 26 7 12 0 14 8z"/>`],ve_=me==='vento',p=gr?[[.93,.66,1.1],[.1,.44,.85],[.57+r()*.05,.83,.55],[.02,.7,.6]]:[[.5+r()*.1,.72,.6],[.16,.56+r()*.06,.78]];p.slice(0,ci==='limpido'?2:4).forEach(([a,c,k],i)=>{g+=`<g fill="#fff" opacity="${(ci==='grigio'?.72:.58)-(k<.7?.14:0)}" transform="translate(${R0(W*a)} ${R0(b*c)}) scale(${R0(k*(ve_?1.7:1))} ${R0(k*(ve_?.7:1))})">${nu[(i+u)%3](0,0)}</g>`})}
 const pz=Math.max(2,Math.round(W/210)),K=o.k||1,sf=(a,c)=>{const p=i=>parseInt(a.slice(i,i+2),16),z=i=>parseInt(c.slice(i,i+2),16);return'#'+[1,3,5].map(i=>Math.round((p(i)+z(i))/2).toString(16).padStart(2,'0')).join('')},acq=y=>`<rect y="${y}" width="${W}" height="${b+40-y}" fill="${lunare?G('#3f7096','#2b567b'):G('#8fbdd6','#5f9bbd')}"/>`,neve='#f4f9fc';
 if(ri==='cime'){for(let i=0;i<=pz;i++)g+=monte(W*(i+.1)/pz+(r()-.5)*40,b+20,250+r()*90,(100+r()*45)*K,['#a9c8dc','#93b6ce',neve]);for(let i=0;i<=pz;i++)g+=monte(W*(i+.55)/pz+(r()-.5)*50,b+40,220+r()*80,(80+r()*46)*K,['#6f9dbc','#5685a7','#ffffff'])}
 else if(ri==='dolci'){g+=colle(b-46*K,40,W,b+40,r,sf(F[1],'#a9c4d2'))+colle(b-24*K,34,W,b+40,r,sf(F[2],'#9ab8c4'))}
 else if(ri==='piatto')g+=colle(b-16*K,10,W,b+40,r,sf(F[2],'#a9c4d2'));
 else if(ri==='altopiano'){for(const[y,c]of[[62,'#b9c8d2'],[36,sf(F[2],'#a3b6bf')]]){let d=`M-10 ${b+40}V${b-y*K}`,x=-10;while(x<W+20){const l=70+r()*110,s=14+r()*22,v=(r()-.5)*16;d+=`L${R0(x+l)} ${R0(b-y*K+v)}L${R0(x+l+s)} ${R0(b-y*K+v+(r()>.5?-12:12))}`;x+=l+s}g+=`<path d="${d}V${b+40}z" fill="${c}"/>`}}
 else if(ri==='mare'){g+=acq(b-34*K)+n(gr?7:3,i=>{const x=W*(i+.4)/(gr?7:3)+(r()-.5)*60,w=26+r()*44;return P(`M${R0(x-w)} ${b-28}Q${R0(x-w*.4)} ${R0(b-44-r()*8)} ${R0(x+w*.2)} ${b-40}T${R0(x+w)} ${b-28}z`,'#8aa0a2')})}
 else if(ri==='isole'){g+=acq(b-22*K);for(let i=0;i<=pz+1;i++){const x=W*(i+.15)/(pz+1)+(r()-.5)*30,w=110+r()*70,hh=(74+r()*52)*K;g+=P(`M${R0(x-w/2)} ${b-8}L${R0(x-w*.2)} ${R0(b-hh*.6)} ${R0(x-w*.08)} ${R0(b-hh*.52)} ${R0(x+w*.04)} ${R0(b-hh)} ${R0(x+w*.2)} ${R0(b-hh*.5)} ${R0(x+w*.3)} ${R0(b-hh*.56)} ${R0(x+w/2)} ${b-8}z`,'#8198a4','stroke="#8198a4" stroke-width="5" stroke-linejoin="round"')+P(`M${R0(x+w*.04)} ${R0(b-hh)}L${R0(x+w*.2)} ${R0(b-hh*.5)} ${R0(x+w*.3)} ${R0(b-hh*.56)} ${R0(x+w/2)} ${b-8}H${R0(x+w*.1)}L${R0(x-w*.02)} ${R0(b-hh*.4)}z`,'#677f8d')}}
 else if(ri==='pareti'){g+=colle(b-60*K,30,W,b+40,r,'#b5c9d3')+acq(b-20*K);const l=Math.min(W*.4,330),p=(s,c,d,k)=>{const x=v=>R0(s>0?v:W-v);return P(`M${x(-10)} ${b+20}V${R0(b-150*K*k)}L${x(l*.24*k)} ${R0(b-158*K*k)} ${x(l*.42*k)} ${R0(b-118*K*k)} ${x(l*.6*k)} ${R0(b-108*K*k)} ${x(l*.78*k)} ${R0(b-44*K*k)} ${x(l*k)} ${b+4}V${b+20}z`,c)+P(`M${x(l*.24*k)} ${R0(b-158*K*k)}L${x(l*.42*k)} ${R0(b-118*K*k)} ${x(l*.6*k)} ${R0(b-108*K*k)} ${x(l*.78*k)} ${R0(b-44*K*k)} ${x(l*k)} ${b+4}H${x(l*.5*k)}z`,d)};g+=p(1,'#93a99f','#7c948b',1)+p(-1,'#8aa39c','#748d87',.9)}
 else if(ri==='ghiaccio'){for(let i=0;i<=pz;i++)g+=monte(W*(i+.1)/pz+(r()-.5)*40,b+20,240+r()*80,(110+r()*40)*K,['#9db6c5','#84a0b1',neve]);g+=P(`M0 ${b-62*K}Q${W*.2} ${b-92*K} ${W*.45} ${b-70*K}T${W} ${b-74*K}V${b+20}H0z`,'#f0f7fa')+S(`M${W*.1} ${b-50*K}q${W*.12} 12 ${W*.24} 0M${W*.4} ${b-36*K}q${W*.12} 12 ${W*.24} 0M${W*.66} ${b-54*K}q${W*.1} 10 ${W*.2} 0`,'#c3dbe6',2.4)}
 /* il terreno: una cresta di cui si conosce l'altezza in ogni punto, così quello che ci sta sopra non galleggia e non affonda */
 const cresta=(y,a,f)=>{const n=Math.max(3,Math.round(W/190)),s=(W+20)/n,q=[y];let d=`M-10 ${H}V${R0(y)}`;for(let i=1;i<=n;i++){const z=y+(r()-.5)*a;d+=`C${R0(-10+s*(i-.55))} ${R0(q[i-1])} ${R0(-10+s*(i-.45))} ${R0(z)} ${R0(-10+s*i)} ${R0(z)}`;q.push(z)}return{s:`<path d="${d}V${H}Z" fill="${f}"/>`,y:x=>{const p=Math.min(n-1e-6,Math.max(0,(x+10)/s)),i=Math.floor(p),t=p-i,e=t*t*(3-2*t);return q[i]+(q[i+1]-q[i])*e}}},
 ombra=(x,y,w)=>E(R0(x),R0(y),R0(w),R0(Math.max(2,w*.13)),'#0b1c2a','opacity=".1"'),vv=ve.split(',').map(v=>te==='autunno'&&v==='betulla'?'aut':v),spoglio=/sasso|erba/.test(vv[0])&&/sasso|erba/.test(vv[1]),nord=spoglio&&u>36,A1=/sasso|erba/.test(vv[0])?(/sasso|erba/.test(vv[1])?(ne?'spoglia':nord?'betulla':'tondo'):vv[1]):vv[0],B1=/sasso|erba/.test(vv[1])?A1:vv[1];
 const C0=cresta(b+4,ri==='mare'||ri==='piatto'?12:30,F[0]);
 /* il luogo si disegna prima del prato, che gli copre il piede */
 const kl=mini?.95:(gr?1.3:.9)*(GIU[u]||1),xl=mini?W*.4:gr?W/2-300:Math.max(84,W*.23),yl=SU[u]!=null?b+SU[u]*(gr?1.2:1)+4:Math.max(...[-76,-38,0,38,76].map(d=>C0.y(xl+d*kl)))+3,fianco={10:['#9aa8a4','#8b9a96',-46],13:['#9aa7ad','#8b99a1',-70],21:['#8fa294','#82968a',-74],48:['#7f878b','#747d82',-49]}[u];
 const fl=!fianco||mini?'':u===48?P(`M-79 2V-49L-120-52-210-46-330-51-460-44-${R0(xl/kl+40)}-48V6z`,fianco[0]):P(`M-80 4V${fianco[2]}Q-100 ${fianco[2]+2} -112 ${fianco[2]+18}T-140 ${fianco[2]*.34} -176 6z`,fianco[1])+(u===21?P(`M80 4V-72Q98-68 108-48T134-16 160 6z`,'#67796d'):'');
 g+=(u===30||u===47)&&!mini?C0.s+T(LM[u](),xl,(C0.y(xl-60*kl)+C0.y(xl+60*kl))/2+5,kl):T(fl+LM[u](),xl,yl,kl)+C0.s;
 if(mini){const d=ne||!spoglio?A1:'sasso',q=alb(d,W*.1,b+38,d==='sasso'?24:48)+alb(d,W*.9,b+40,d==='sasso'?28:54);g+=q;return cielo+(sc?notte(g):g)}
 if(u===26&&gr)g+=ombra(xl+118*kl,C0.y(xl+118*kl)+16,24)+T(VAR.bue[1](),xl+118*kl,C0.y(xl+118*kl)+16,.8);
 const occ=o.occ||[],lib=(x,y,w,hh)=>occ.every(q=>x+w<q[0]||x-w>q[2]||y<q[1]||y-hh>q[3]),sw=gr?W/2-314:0,
 /* quanto spazio c'è dal bordo verso il sentiero, fra due altezze */
 largo=(s,y0,y1)=>{let m=gr?sw:W*.46;for(const q of occ)if(q[3]>y0&&q[1]<y1)m=Math.min(m,s<0?q[0]:W-q[2]);return m},
 pezzo=(n,x,y,k,fl)=>{const H1=k;if(ne&&/^(bici|funghi|fiori|mirtilli)/.test(n))return'';if(/^[ABSEM]$/.test(n)){const t={A:A1,B:B1,S:'sasso',E:'erba',M:'melo'}[n];return n==='E'&&ne?'':(n==='E'?'':ombra(x,y,H1*(n==='S'?.52:.24)))+alb(t,x,y,n==='S'?H1:(t==='abete'?H1:H1*.9)*(nord?.62:1))}const m=/^([a-z]+)(\d|\*)?$/.exec(n),l=VAR[m[1]],s=AGG[m[1]]?AGG[m[1]](h):l?l[m[2]==='*'?(u+(/steccato|lampione|legna|hytta/.test(n)?0:Math.round(x)))%l.length:+(m[2]||0)%l.length]():OG[m[1]]();return(/^(molo|barca|vela|boa|kayak|salmone|foca|pulcinella|orme|tram|treno|dresina|carrello|vagone|faro|rorbu|steccato)$/.test(m[1])?'':ombra(x,y,30*k))+T(s,x,y,fl?-k:k,k)},
 acquaS=(w,a)=>{const e=()=>(r()-.5)*.1,z=[[-40,-.9],[w*.2,-1.02+e()],[w*(.42+e()),-.84+e()],[w*(.64+e()),-.99+e()],[w*.88,-.86+e()],[w*(1+e()*.6),-.55+e()],[w*.86,-.28+e()],[w*(.66+e()),-.2+e()],[w*(.5+e()),.02],[w*.24,-.1+e()],[-40,.04]].map(([x,y])=>[x,y*a]);let d=`M${z[0].map(R0).join(' ')}`;for(let i=0;i<z.length-1;i++){const p=z[Math.max(0,i-1)],q=z[i],n=z[i+1],m=z[Math.min(z.length-1,i+2)];d+=`C${[q[0]+(n[0]-p[0])/6,q[1]+(n[1]-p[1])/6,n[0]-(m[0]-q[0])/6,n[1]-(m[1]-q[1])/6,...n].map(R0).join(' ')}`}d+='z';const c=lunare?['#3d6f96','#2f5b80']:['#9cc8de','#6ba5c5'];return P(d,mescola(F[0],'#fffaf0',.35),`stroke="${mescola(F[0],'#fffaf0',.35)}" stroke-width="9" stroke-linejoin="round"`)+P(d,G(...c))+S([[.14,-.72,26],[.42,-.66,18],[.72,-.62,22],[.3,-.24,20],[.56,-.36,16]].map(([x,y,l])=>`M${R0(w*x)} ${R0(a*y)}q${l/4} -3 ${l/2} 0t${l/2} 0`).join(''),'#e4f2f8',1.8,'stroke-opacity=".8"')},
 scena=(nome,corta,s,y,k)=>{const l=SCENETTE[nome][corta?1:0].split('|'),z=[];let fondo='';for(const v of l){const[n,a,c,d,f]=v.split(' ');if(n==='q')fondo+=acquaS(+a,+c);else if(n==='b')fondo+=binari(+a)(h,ne?['#c9d8e2','#b1c5d2']:['#a5b1a8','#8c9a92']);else z.push([n,+a,+c,+d,f])}return`<g transform="translate(${s<0?0:W} ${R0(y)}) scale(${R0(k*100)/100*-s} ${R0(k*100)/100})">${fondo}${z.sort((a,c)=>a[2]-c[2]).map(a=>pezzo(...a)).join('')}</g>`},
 /* un gruppo d'alberi (o di scogli, dove il vento non li lascia crescere) che scende dal bordo: alti fuori, bassi verso il sentiero */
 macchia=(s,f,n,la,hm,dy)=>{const z=[];for(let i=0;i<n;i++){const fuori=n>4&&i>=n-2,q=fuori?.8+.2*(i-n+2)*r()+.04*(i-n+2):i/Math.max(1,n-1)*.5,x0=-8+la*q+(r()-.5)*la/n*.8+(fuori?(i-n+2)*hm*.24:0),x=s<0?x0:W-x0,t=spoglio?(i%3===1&&!ne?'erba':'sasso'):i===n-1&&!ne&&r()>.4?'sasso':r()<.72?A1:B1,a=hm*(1-.42*q)*(.84+r()*.32)*(t==='sasso'?.42:t==='erba'?.34:t==='abete'?1:.9),y=f(x)+dy*(.35+r()*.65)+(i%2)*dy*.5;if(dy===2&&t==='erba')continue;if(lib(x,y,a*.25,a))z.push([x,dy===2&&t==='sasso'?y-a*.3:y,t,a])}return z.sort((a,c)=>a[1]-c[1]).map(a=>(dy>6&&a[2]!=='erba'?ombra(a[0],a[1],a[3]*(a[2]==='sasso'?.5:.24)):'')+alb(a[2],R0(a[0]),R0(a[1]),R0(a[3]))).join('')};
 /* quattro fasce, una scenetta per fascia: una volta a sinistra e una a destra, il bosco dall'altra parte */
 const cy=[b+4,Q(.2),Q(.4),Q(.62),yb-44],sce=og.split(','),larga=gr&&sw>=228;let prima=0;
 for(let i=0;i<4;i++){const nome=sce[i],yA=cy[i]+(i?30:26),yZ=cy[i+1]-26;let s=(i+u)%2?1:-1,y=0,k=1,va=1;const num=x=>+(SCENETTE[nome][x?1:0].match(/^[qb] (\d+)/)||[0,x?112:290])[1];
  if(larga){const a=+(/^q \d+ (\d+)/.exec(SCENETTE[nome][0])||[0,70])[1];k=Math.min(1.35,Math.max(.72,sw/300));y=Math.min(yZ,Math.max(yA+(a+34)*k,(yA+yZ)/2+50*k))}
  else{const a=+(/^q \d+ (\d+)/.exec(SCENETTE[nome][1])||[0,66])[1];let m=0;for(const z of[-s,s])for(let Y=yA+a*.8+14;Y<=(i===3&&z>0?yZ-62:yZ);Y+=8){const l=largo(z,Y-a-10,Y+12),p=Math.min(l,gr?190:150)+(largo(z,Y-a-58,Y-a)<40?-26:0)+(z!==prima?22:0)-Math.abs(Y-(yA+yZ)/2)*.05;if(l>=82&&p>m){m=p;s=z;y=Y;k=Math.min(gr?1.5:1.25,Math.max(.72,(l-4)/114))}}va=m>0}
  prima=s;
  /* dietro la cresta spuntano le cime del bosco della fascia che comincia */
  let cr=C0;if(i){g+='';cr=cresta(cy[i],[0,46,54,54][i],F[i]);const la=larga?sw*.86:gr?sw:W*.2,hh=[0,62,76,90][i]*(gr?1.1:.9);g+=macchia(s,x=>cr.y(x)+4,larga?6:gr?4:2,la*.8,hh*.9,2)+cr.s+macchia(-s,x=>cr.y(x)+10,larga?8:gr?5:3,la,hh*1.12,34)}
  /* il terreno non è una tinta piatta: fili d'erba o pieghe di neve, a gruppi, un tono più scuri */
  let fi_='';const pf_=[],nf=Math.round(W*(cy[i+1]-cy[i])/(gr?26000:22000));for(let j=0;j<nf;j++){const x=r()*W,y_=yA+16+r()*Math.max(10,yZ-yA-20);if(!lib(x,y_,24,14)||gr&&Math.abs(x-W/2)<310&&(Math.abs(x-W/2)>150||occ.some(q=>q[3]-q[1]>70&&Math.abs(y_-6-(q[1]+q[3])/2)<30))||va&&(s<0?x<(larga?300:120)*k:x>W-(larga?300:120)*k)&&Math.abs(y_-y+40)<100||pf_.some(p=>Math.hypot(p[0]-x,p[1]-y_)<74))continue;pf_.push([x,y_]);fi_+=ne?`M${R0(x-16)} ${R0(y_)}q9-5 20-1t18-1`:[0,11+r()*5,-9-r()*6].map((d,n)=>{const l=6+r()*5,X=x+d,Y=y_+n*3;return`M${R0(X-3)} ${R0(Y)}q-1-${R0(l*.6)}-3-${R0(l*.8)}M${R0(X)} ${R0(Y)}v-${R0(l)}M${R0(X+3)} ${R0(Y)}q1-${R0(l*.6)} 3-${R0(l*.8)}`}).join('')}
  if(fi_)g+=S(fi_,mescola(F[i],F[Math.min(4,i+2)],ne?.7:.55),ne?2.2:1.7);
  if(larga&&yZ-yA>230){const m=yA+(yZ-yA)*(.62+r()*.2);g+=macchia(-s,()=>m,4,sw*.5,[62,74,84,92][i],22)}
  if(va)g+=scena(nome,!larga,s,y,k)}
 /* riva, casa e molo; dove non si parte per mare, stazione o fermata */
 const mm=MEZ[u]||'n';
 const k=.95,yc=yb-6,xc=gr?o.px+90:W-148,xp=o.px,cc=CA[ca]||CA.rossa,cs=()=>{if(ca==='lavvo')return T(OG.lavvo()+T(ren0(),52,0,.8),xc+60,yc,1.9);let s=casetta(xc,yc,k,[1,1,1]);CA.rossa.forEach((q,i)=>{s=s.split(q).join('§'+i)});cc.forEach((q,i)=>{s=s.split('§'+i).join(q)});if(!ne)s=s.replace(/#f7fafc" stroke="#f7fafc/g,'#5c6b76" stroke="#5c6b76').replace(/#cbdbe6/g,'#46545e').replace(/#dce8f0/g,'#6f7f8a');return ca==='rorbu'?S(`M${xc+8} ${yc}v16M${xc+34} ${yc}v16M${xc+62} ${yc}v16M${xc+92} ${yc}v16`,'#6d5138',4)+s:s},ren0=()=>h.ren(0,-13,.62);
 g+=colle(yb-44,26,W,yb+20,r,F[4])+`<path d="M0 ${yb-9}Q${W*.25} ${yb-17} ${W*.5} ${yb-9}T${W} ${yb-10}V${yb+12}H0z" fill="${ne?'#f4f9fc':F[1]}"/>${mm==='n'?`<rect y="${yb}" width="${W}" height="${H-yb}" fill="${G(lunare?'#3d6f96':'#7fb4d2',lunare?'#254c70':'#4a86ab')}"/>`:''}`;
 const fi0=mm==='n'?0:MZ.fine(mm,{W,H,yb,yt:o.yt,xp,gr,F,ne,colle,r,nome:UN[u+1][3]});
 const vb=ve.split(',')[0],al2=/sasso|erba/.test(vb)?'sasso':vb;g+=(mm==='n'?`<g opacity=".2" transform="translate(0 ${yb*1.55-4}) scale(1 -.55)">${cs()}</g>`:fi0[0])+alb(al2,xc-14,yc-2,al2==='sasso'?30:66)+alb(al2,Math.min(W-8,xc+140),yc,al2==='sasso'?34:80)+alb(al2,W*.05,yc,al2==='sasso'?34:70)+alb(vb,W*.14,yc+3,/sasso|erba/.test(vb)?26:50)+cs()+(fi0?fi0[1]:'');
 if(mm==='n'){
 let on='';for(let i=0;i<W/17;i++){const x=r()*W,y=yb+26+r()*(o.yt-yb-30),l=9+r()*15;on+=`M${R0(x)} ${R0(y)}q${R0(l/2)} -4 ${R0(l)} 0t${R0(l)} 0`}g+=S(on,'#c3deec',2.2,'stroke-opacity=".65"');
 let as='';for(let y=yb-4;y<yb+44;y+=7)as+=`M${xp-13} ${y}h26`;g+=S(`M${xp-10} ${yb-4}v58M${xp+10} ${yb-4}v58`,'#6d5138',4)+S(as,'#c39a6c',5)+barca(xp+54,yb+46,.9);
 }
 /* il tempo che fa, solo nel cielo e sulle prime fasce */
 if(me==='pioggia'){let d='';for(let i=0;i<W/9;i++){const x=r()*W,y=b*.62+r()*b*.42,l=10+r()*9;d+=`M${R0(x)} ${R0(y)}l${R0(-l*.28)} ${R0(l)}`}g+=S(d,'#6d93ab',1.6,'stroke-opacity=".45"')}
 if(me==='neve'){for(let i=0;i<W/9;i++)g+=`<circle cx="${R0(r()*W)}" cy="${R0(b*.4+r()**1.6*(yb-b*.4))}" r="${R0(1.2+r()*1.8)}" fill="#fff" opacity=".9"/>`}
 if(me==='nebbia')g+=n(4,i=>`<ellipse cx="${R0(W*(.1+i*.28))}" cy="${R0(b-40+i%2*34)}" rx="${R0(W*.3)}" ry="15" fill="#fff" opacity=".5"/>`);
 const bo=colle(o.yt,34,W,H+20,rnd(12+u),'var(--bg)');const fi=`<g transform="translate(0 -7)" opacity=".45">${bo}</g>${bo}`,al3=/betulla|spoglia/.test(al2)?(/sasso|erba|betulla|spoglia/.test(B1)?'sasso':B1):al2,pf=gr?[[.015,96],[.055,70],[.1,48],[.985,84],[.945,56]]:[[.02,84],[.13,54],[.97,66]],al=pf.map(([a,z],i)=>[u%2?1-a:a,z,i]).map(([a,z,i])=>al3==='aut'?T(ALB.aut[i%3](z*.95),W*a,o.yt+12+(i%2)*9):alb(al3,W*a,o.yt+12+(i%2)*9,al3==='sasso'?z*.42:z*.95)).join('');
 return cielo+(sc?notte(g):g)+fi+(sc?notte(al):al)},sc?notte:undefined)}
/* le colline sotto gli esercizi hanno i colori dell'unità */
const terre=(u,sc)=>TE[U[u][1]].slice(0,3).map((c,i)=>sc?nt(c,.1+i*.05):'#'+[1,3,5].map(j=>Math.round(parseInt(c.slice(j,j+2),16)*(.4+i*.1)+255*(.6-i*.1)).toString(16).padStart(2,'0')).join(''));
return{dis,buio,terre,attrezzi:A,segno:i=>CARTE.con(h=>A(h).LM[i]())}})();
