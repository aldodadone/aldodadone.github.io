/* asvanorsk., i paesaggi delle 49 unità. © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
const LUOGHI=(()=>{
const CI={giorno:['#a9d0e6','#f3efe4'],limpido:['#8fc6e4','#e8f3f4'],alba:['#f3bd9f','#fbead4'],oro:['#f3d59c','#fbf0d6'],grigio:['#b4c3cd','#e3e9ea'],rosa:['#cbc1e2','#f8dcd6'],verde:['#b3d9cf','#f2f1de'],notte:['#14284a','#4a779c'],aurora:['#0f2442','#2f6480']};
/* cinque fasce, dal ciglio dei monti alla riva */
const TE={misto:['#e9f2f7','#d3e4ee','#a5cbc4','#7db0a7','#569387'],inverno:['#f1f6fa','#e0ebf2','#cddfea','#b9d0df','#a4c0d3'],estate:['#dbead0','#c0dbb8','#a2c9a2','#84b38c','#669c78'],autunno:['#f0dfb8','#e5c890','#d6b073','#c09663','#a37d57'],primavera:['#e6f0d4','#cfe3bb','#b1d2a4','#93bd8f','#74a581'],costa:['#e9e4d6','#d8dac6','#bccbb3','#9fb8a2','#82a192'],sabbia:['#f5ead3','#ebdcbc','#dccba6','#c3b893','#a3a585'],tundra:['#e2dbc4','#d0c7a5','#b5b28d','#99a07c','#7d8b68'],artico:['#d5e1ef','#bccee3','#a3bad5','#8ba6c6','#7290b4'],roccia:['#e1e4e4','#cbd1d2','#b3bdbd','#99a8a7','#7f9291']};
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
()=>R(-80,-6,160,8,'#6b7a84')+T(nave(0,0,.62),-36,-4)+T(nave(0,0,.62),44,-4,-1,1),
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
/* cose piccole lungo il sentiero, base in 0,0 e larghe una sessantina */
const OG={
tram:()=>R(-27,-26,54,22,'#3f7fae',5)+R(-27,-13,54,3,'#fff')+n(4,i=>R(-22+i*11.500,-23,8.500,8,'#e6f3f8',1.5))+C(-15,-3,3.500,SC)+C(15,-3,3.500,SC)+S('M-5-26l5-8 5 8',SC,1.8)+S('M-32 0h64',GR,2),
vela:()=>barc(1.15),barca:()=>bar(0,-4,1.05),traghetto:()=>P('M-28-8H28L22 0H-22z','#c23b35')+R(-19,-20,38,12,'#fff',2)+n(4,i=>R(-15+i*8.500,-17,5,5,'#6d8698',1))+R(-6,-27,12,7,'#fff',1),
scudo:()=>E(-10,-14,14,14,'#a8423d')+E(-10,-14,14,14,'none','stroke="#6d4526" stroke-width="2.600"')+E(-10,-14,4,4,'#d9c9a5')+E(14,-12,12,12,'#1d5c88')+E(14,-12,12,12,'none','stroke="#6d4526" stroke-width="2.600"')+E(14,-12,3.500,3.500,'#d9c9a5'),
carrello:()=>P('M-20-24H20L15-6H-15z','#7b6a5c')+P('M-17-24q8-11 16-4 8-9 17 4z','#cfd8dc')+C(-10,-3,4.500,SC)+C(10,-3,4.500,SC)+S('M-30 1h60','#6d5138',2.400),
specchio:()=>S('M0 0V-22',SC,3)+T(R(-16,-10,32,20,'#fff3c4',2,'stroke="#39495a" stroke-width="2.400"'),0,-28,1,1,-14)+P('M-10-22L-30 0h14z','#ffe39a','opacity=".55"'),
battello:()=>P('M-30-8H30L24 0H-24z','#fbfbf7')+S('M-30-8H30','#c23b35',2.400)+R(-20,-19,38,11,'#f3e6c8',1)+n(4,i=>C(-14+i*9,-13.500,2.600,'#4c6478'))+R(-3,-34,7,15,'#17232e',1),
sole:()=>S('M0-30v-10M-17-26l-6-7M17-26l6-7M-26-12h-9M26-12h9','#f0b04a',3.400)+P('M-18-6a18 18 0 0 1 36 0z','#f7c56b')+S('M-30-3h60M-22 3h44','#8fb7c9',2.600),
tenda:()=>P('M-26 0L-20-24H20L26 0z','#fff')+P('M-20-24L0-38 20-24z','#c23b35')+S('M-10-24L-13 0M10-24L13 0','#c9d3d9',1.500)+S('M0-38v-8',SC,1.800)+P('M0-46h9l-3 3 3 3H0z','#d9a441'),
gelato:()=>P('M-7-18H7L0 0z','#d9a05c')+C(-4,-22,6,'#f6d8d0')+C(5,-22,6,'#fff')+C(0,-29,6,'#d8a57e'),
quadri:()=>n(3,j=>n(3,i=>R(-21+i*15,-40+j*14,12,11,(i+j)%2?'#c98f4e':'#eef1ee',1.500))),
faro:()=>T(fari(),0,0,.44),boa:()=>P('M-12-4L-6-26H6L12-4z','#c23b35')+R(-9.500,-16,19,5,'#fff')+S('M0-26v-8',SC,2)+C(0,-36,2.600,FI)+S('M-24 0q8-5 16 0t16 0 16 0','#8fb7c9',2.600),
dresina:()=>R(-20,-13,40,5,'#c23b35',2)+S('M-12-13l4-16M12-13l-4-16M-7-29H7',SC,2.600)+C(-12,-5,5.500,SC)+C(12,-5,5.500,SC)+S('M-30 1h60','#6d5138',2.400),
sardine:()=>R(-25,-22,50,22,'#b9c6cd',7)+R(-21,-18,42,14,'#e2eaed',5)+n(3,i=>E(-8+i*8,-11+i%2*2,12,2.600,'#6d8a99'))+P('M-25-20q24-16 50 0l-3-9q-22-10-44 0z','#d9a441'),
pietra:()=>P('M-9 0L-7-34Q0-42 7-34L9 0z','#b6ac9c')+P('M0-39Q5-39 7-34L9 0H1z','#9c9180'),runa:()=>P('M-13 0L-11-38Q0-50 11-38L13 0z','#a5afb3')+S('M-4-34v24M-4-30l7 5M-4-22l7 5M5-14v-20','#6d7a80',2.200),
zaino:()=>R(-13,-32,26,32,'#c4553f',9)+R(-10,-15,20,13,'#a8423d',4)+S('M-6-32q6-9 12 0','#6d2f27',3)+R(-15,-38,30,8,'#5f8f78',4),ometto:()=>E(0,-4,16,5,GR)+E(-1,-12,12,4.500,'#a3afb3')+E(1,-20,9,4,GR)+E(0,-27,6,3.500,'#a3afb3'),
mele:()=>melo(0,0,52,'#d0453f'),fiori:()=>n(5,i=>S(`M${-20+i*10} 0v${-12-i%2*6}`,'#6f9a6b',2.400)+C(-20+i*10,-15-i%2*6,4.500,['#e2788a','#f3b3bd','#d9a441','#e2788a','#fff'][i])+C(-20+i*10,-15-i%2*6,1.600,'#7a4a3a')),
ombrello:()=>P('M-24-22Q0-50 24-22 16-27 8-22 0-27-8-22-16-27-24-22z','#c23b35')+S('M0-38v34q0 5-6 4',SC,2.600)+n(5,i=>S(`M${-30+i*15} ${-46+i%2*7}l-3 8`,'#8fb7c9',2)),
aliante:()=>P('M-26-30Q0-54 26-30 0-40-26-30z','#d9a441')+P('M-9-37Q0-48 9-37 0-41-9-37z','#c23b35')+S('M-22-31L0-10 22-31M-8-37L0-10 8-37',SC,1)+C(0,-8,3.400,'#efc3a0')+S('M0-4v7','#1d5c88',4),
treno:()=>R(-28,-24,56,19,'#2f6a5c',5)+n(4,i=>R(-23+i*12,-20,9,8,FI,1.500))+C(-17,-3,3.500,SC)+C(17,-3,3.500,SC)+S('M-32 1h64','#6d5138',2.400),
portale:()=>P('M-17 0V-30Q0-50 17-30V0z','#6b4a31')+P('M-9 0V-24Q0-36 9-24V0z','#2c1d13')+S('M-14-6q6-8-1-14 8-4 1-12M14-6q-6-8 1-14-8-4-1-12','#d0a56d',2),
aringa:()=>n(2,i=>T(P('M-22 0Q-4-11 16 0 -4 11-22 0z','#9db9c8')+P('M14 0l10-7v14z','#7fa1b4')+C(-14,-1.500,1.500,'#17232e')+S('M-6-4q3 4 0 8','#7fa1b4',1.600),i*4-2,-24+i*16,1,1,i*6-4)),
ghiaccio:()=>P('M-26 0L-20-20-8-16 0-36 10-22 20-26 27 0z','#e9f5f9')+P('M0-36L10-22 20-26 27 0H6z','#bcdbe6'),
capra:()=>E(0,-15,15,9,'#f4f1ea')+C(16,-23,6,'#f4f1ea')+S('M15-28q-6-8-1-13M19-28q-2-8 4-12',GR,2.600)+S('M-10-9V0M-4-8V0M5-8V0M11-9V0','#d8d2c4',3.200)+P('M16-18l-2 7 5-5z','#d8d2c4')+C(18,-24,1.100,'#17232e'),
porta:()=>R(-14,-40,28,40,'#cfe0d6',2)+P('M-14-40Q0-60 14-40z','#a5573f')+R(-8,-30,16,30,'#4f7a6e',8)+C(4,-13,1.500,FI),
troll:()=>P('M-17 0Q-23-26-9-34 0-44 11-33 23-24 17 0z','#8a9486')+E(-1,-20,4.500,7,'#a5ad9c')+C(-7,-25,2.200,'#fff')+C(6,-25,2.200,'#fff')+C(-7,-25,1,'#17232e')+C(6,-25,1,'#17232e')+S('M-12-35l-4-8M-2-39v-9M9-36l5-8','#5f7a55',3.400)+S('M-6-9q6 4 12-1','#5b6459',2),
corda:()=>S('M-28-3L-8-13 14-24',SC,1.500)+pe(-24,-3,'#c23b35',.95)+pe(-2,-13,'#d9a441',.95)+pe(20,-24,'#1d5c88',.95),
sci:()=>S('M-20 2L16-6q6-2 5-6M-14 8L22 0q6-2 5-6','#c23b35',3)+pe(0,-1,'#1d5c88',1.150)+S('M8-12L16 2M-8-12L-18 0',SC,1.800),pupazzo:()=>C(0,-10,11,'#fff')+C(0,-27,8,'#fff')+P('M1-27l10 2-10 2z','#e0862f')+C(-3,-30,1.200,'#17232e')+C(3,-30,1.200,'#17232e')+S('M-7-20q7 4 14 0','#c23b35',3.400)+S('M-10-14l-10-7M10-14l10-7','#6d5138',2.200),
bue:()=>E(0,-13,18,10,'#4b382b')+E(17,-13,8,9,'#3c2c21')+S('M12-20q-2 10 5 9M22-20q4 7-1 10','#d8c9ab',2.800)+S('M-11-5V0M-4-5V0M7-5V0M13-5V0','#2a1f17',3.200),
slitta:()=>S('M-24-2H20q8 0 9-8','#4c6478',3)+S('M-20-3L-12-34M-4-3L-12-34M-16-34h9',LEG,2.800)+R(-4,-15,20,3.500,LEG,1.500)+S('M12-12v10',LEG,2.600),
baccala:()=>n(3,i=>P(`M${-22+i*22} -4l-9-18 9-8 9 8z`,'#f3ead5')+S(`M${-22+i*22} -26v18`,'#cdbf9f',1.600))+S('M-34 0h68',GR,2.600),
pellegrino:()=>pe(-3,0,'#6b4a31',1.700)+S('M12 2V-36',LEG,2.800)+R(-13,-20,7,11,'#c4553f',3)+S('M12-32h7',LEG,2),
chitarra:()=>T(E(0,-9,11,10,'#c98f4e')+E(0,-22,8,7,'#c98f4e')+C(0,-14,3,'#4c3a2c')+R(-1.800,-48,3.600,28,'#6b4a31')+R(-4,-54,8,8,'#4c3a2c',1),0,0,1,1,18),
postale:()=>nave(0,2,.42),cappello:()=>E(0,-3,26,5,'#5b4a3d')+P('M-15-4Q-14-30 0-30T15-4z','#6d5a4a')+S('M-15-8q15 5 30 0','#c23b35',3.400),
tazza:()=>P('M-13-24H11V-8q0 8-8 8h-8q-8 0-8-8z','#fff')+S('M11-20q9 0 8 7t-9 6','#fff',3.600)+S('M-6-29q-4-5 0-10M3-29q-4-5 0-10',GR,2)+E(-1,-24,12,2.600,'#7a4a2f'),
libri:()=>R(-20,-8,40,8,'#a8423d',2)+R(-17,-16,36,8,'#1d5c88',2)+R(-20,-24,34,8,'#d9a441',2)+T(R(-4,-26,8,26,'#2f7a6b',1.500),20,0,1,1,14),
falo:()=>S('M-14 0L10-7M-10-7L14 0','#6d5138',4)+P('M-9-6Q-14-20-2-32 0-24 6-26 14-14 8-6z','#e0862f')+P('M-4-6q-3-9 3-15 6 7 4 15z','#ffd27a'),
vortice:()=>E(0,-9,26,10,'#5f9fbd')+S('M-22-9q20-13 40-1-4 9-24 8t-14-9 18-3 2 6','#e0f1f7',2.200),pulcinella:()=>E(0,-13,10,13,'#17232e')+E(3,-11,7,10,'#fff')+C(1,-28,7.500,'#17232e')+C(4,-28,5.200,'#fff')+P('M8-31l10 3-10 5z','#e0862f')+C(4.500,-29,1.300,'#17232e')+S('M-3 0h-3M4 0h4','#e0862f',3),
stocco:()=>S('M-26 0L-18-32-10 0M10 0l8-32 8 32M-22-30H22',LEG,2.800)+n(5,i=>P(`M${-14+i*7} -29q4 8 0 19-4-11 0-19z`,'#c9b892')),
rorbu:()=>S('M-14 0v-8M14 0v-8M0 0v-8',LEG,3)+T(cas(-18,36,18,'#a8423d',{g:12,c:2}),0,-8),
vagone:()=>P('M-24-25H24L18-6H-18z','#6a4a3d')+P('M-22-25q21-13 44 0z','#3f2f2a')+C(-11,-3,4,SC)+C(11,-3,4,SC)+S('M-32 1h64','#6d5138',2.400),
coda:()=>S('M-28 0q9-5 18 0t18 0 18 0','#8fb7c9',2.800)+P('M-3 0Q-5-12-3-20-17-20-23-30-8-32 0-23 8-32 23-30 17-20 3-20 5-12 3 0z','#3f5866'),
incisione:()=>P('M-26 0L-22-26-4-34 18-29 27 0z','#b8a898')+S('M-10-8v-7M2-8v-7M-11-15H3l4-6M7-21l2-6M7-21l5-4M-8-15l-1-4','#a5412f',2.400),
renna:()=>ren(0,-15,.92),lavvo:()=>P('M-21 0L0-38 21 0z','#cdb48f')+P('M0-38L21 0H6z','#b09870')+S('M0-38l-5-7M0-38l5-7',LEG,2.200)+P('M-5 0l5-17 5 17z','#3f2f24'),
granchio:()=>E(0,-11,15,10,'#b5443c')+S('M-13-10L-25-19-29-10M-13-6L-27-5-29 2M13-10L25-19 29-10M13-6L27-5 29 2M-9-2l-6 6M9-2l6 6','#b5443c',3.200)+C(-4,-15,1.500,'#17232e')+C(4,-15,1.500,'#17232e'),
globo:()=>P('M-9 0H9L6-8H-6z',GR)+C(0,-23,14,'none','stroke="#39495a" stroke-width="2.400"')+E(0,-23,6,14,'none','stroke="#39495a" stroke-width="1.800"')+S('M-14-23h28',SC,1.800),
panca:()=>R(-22,-14,44,4,LEG,1.500)+R(-22,-26,44,4,LEG,1.500)+S('M-16-10V0M16-10V0M-16-24v12M16-24v12',SC,2.600),lampione:()=>S('M0 0V-42',SC,3)+P('M-7-42H7L5-54H-5z',FI,'stroke="#39495a" stroke-width="2"')+P('M-8-54H8L0-61z',SC),
pecora:()=>S('M-8-6V0M8-6V0','#4a3a30',3)+E(0,-13,16,10,'#fbfaf6')+C(-10,-17,6,'#fff')+C(10,-17,6,'#fff')+C(0,-21,7,'#fff')+E(17,-15,5,6,'#4a3a30'),mucca:()=>R(-18,-23,34,16,'#eee6da',7)+E(-6,-17,7,5,'#8a5a3c')+R(13,-28,11,11,'#8a5a3c',4)+S('M-13-8V0M-7-8V0M7-8V0M12-8V0','#cfc4b3',3.400),
alce:()=>S('M-14-16V0M-9-16V0M8-16V0M13-16V0','#5d4534',3.200)+E(0,-22,18,9,'#6d5240')+P('M12-26L22-40 30-37 33-28 26-27 18-18z','#6d5240')+P('M22-40q-14-3-14-14 5 6 9 4 0-6 3-8 2 8 5 9 5-1 8-6 2 11-7 15z','#a98f70'),
cartello:()=>S('M0 0V-36',SC,3)+R(-17,-40,34,13,'#fff',3,'stroke="#39495a" stroke-width="1.800"')+S('M-11-33.500h22','#1d5c88',2.600),legna:()=>n(3,i=>C(-14+i*14,-7,7,'#c98f4e')+C(-14+i*14,-7,3,'#a8733a'))+n(2,i=>C(-7+i*14,-19,7,'#c98f4e')+C(-7+i*14,-19,3,'#a8733a')),ancora:()=>S('M0-36V-3M-9-28H9M-18-14Q-16-2 0-2T18-14',SC,3.600)+C(0,-39,4,'none','stroke="#39495a" stroke-width="3"')};
/* le sagome curate stanno in forme.js: qui si mettono a misura */
for(const[k,z]of Object.entries({renna:.37,alce:.42,bue:.5,capra:.52,pecora:.56,mucca:.54,granchio:.46,pulcinella:.6,coda:.6,aringa:.58,troll:.52}))OG[k]=()=>T(h.FO.A[k](),0,0,z);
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
const U0=`limpido estate dolci abete,tondo - gialla tram,vela,panca
verde estate piatto tondo,erba - rossa traghetto,lampione,mucca
giorno primavera dolci tondo,betulla - bianca scudo,vela,runa
oro autunno dolci aut,abete - ocra carrello,legna,alce
giorno misto cime abete - rossa specchio,sci,pupazzo
verde estate dolci abete,tondo - bianca battello,panca,mucca
alba costa mare sasso,erba - bianca sole,barca,boa
limpido estate mare tondo,sasso - bianca gelato,tenda,vela
giorno sabbia mare erba,tondo - blu quadri,boa,gelato
grigio roccia mare sasso,erba vento rossa faro,boa,ancora
verde estate dolci abete,betulla - gialla dresina,cartello,pecora
limpido costa mare erba,sasso - bianca sardine,ancora,boa
grigio costa mare erba,sasso vento rossa pietra,pecora,aringa
giorno primavera pareti melo,betulla - bianca zaino,mele,ometto
rosa primavera pareti melo,tondo - bianca fiori,panca,mele
grigio estate dolci tondo,abete pioggia ocra ombrello,lampione,barca
limpido estate cime abete,betulla - blu aliante,pecora,panca
verde estate pareti betulla,abete - rossa treno,capra,mucca
oro autunno pareti aut,betulla - nera portale,pecora,barca
limpido costa mare erba,sasso - rossa aringa,ancora,vela
giorno primavera ghiaccio betulla,abete - rossa ghiaccio,mele,barca
verde estate pareti abete,betulla - bianca capra,barca,panca
rosa costa isole tondo,sasso - gialla porta,vela,lampione
grigio tundra pareti sasso,betulla nebbia rossa troll,ometto,treno
limpido inverno cime abete,sasso - nera corda,ometto,sci
giorno inverno dolci abete - rossa sci,pupazzo,zaino
oro autunno altopiano aut,sasso - nera bue,ometto,cartello
rosa inverno altopiano abete,betulla neve ocra slitta,legna,pupazzo
grigio costa mare erba,sasso - gialla baccala,traghetto,boa
giorno estate dolci tondo,betulla - gialla pellegrino,cartello,lampione
oro autunno dolci aut,betulla - bianca scudo,runa,pecora
rosa primavera dolci abete,betulla - verde chitarra,legna,falo
notte costa mare sasso,erba stelle rossa postale,lampione,boa
limpido costa isole erba,sasso - bianca cappello,pecora,vela
rosa inverno cime abete neve gialla tazza,lampione,slitta
oro costa isole betulla,sasso - rossa barca,ometto,alce
grigio misto cime abete,betulla neve blu libri,treno,legna
rosa costa mare sasso,erba - rossa falo,tenda,pulcinella
limpido estate isole betulla,sasso - gialla vortice,barca,pulcinella
giorno costa mare erba,sasso vento rossa stocco,pulcinella,barca
limpido costa isole sasso,erba - rorbu capra,rorbu,stocco
grigio inverno cime betulla,abete - rossa vagone,sci,ancora
rosa costa mare sasso,erba - bianca coda,faro,pulcinella
aurora artico cime betulla,abete aurora blu falo,sci,renna
oro tundra altopiano betulla,sasso - rossa incisione,renna,alce
rosa inverno altopiano betulla neve lavvo renna,lavvo,slitta
verde autunno altopiano abete,aut - lavvo libri,renna,falo
notte artico dolci abete,betulla neve rossa granchio,cartello,pupazzo
oro tundra mare erba,sasso - rossa globo,renna,ometto`.split('\n').map(r=>r.split(' '));
const U=U0.map(r=>/inverno|artico/.test(r[1])?r.map((x,i)=>i===3?x.replace('betulla','spoglia'):x):r);
/* di notte ogni colore scivola verso il blu; le luci restano accese */
const LU=new Set(['#ffd27a','#ffc861','#f7c56b','#ffe39a','#fff3c4','#eef4f8']),nt=(c,k)=>{const p=c.length===4?[1,2,3].map(i=>parseInt(c[i]+c[i],16)):[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return'#'+p.map((v,i)=>Math.round([13,29,46][i]+(v-[13,29,46][i])*k).toString(16).padStart(2,'0')).join('')},/* di notte tutto prende il blu del cielo; finestre, fari e luna restano accesi */
BLU=c=>{const p=c.length===4?[1,2,3].map(i=>parseInt(c[i]+c[i],16)):[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return'#'+p.map((v,i)=>Math.round([8,14,30][i]+v*[.28,.38,.62][i]).toString(16).padStart(2,'0')).join('')},notte=s=>s.replace(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b(?!\))/gi,c=>LU.has(c)?c:BLU(c));
/* cosa si incontra in ogni unità: tre cose sue e tre del paesaggio, ogni volta in una posa o in un colore diverso */
const POSTI={mare:'gabbiano,nassa,kayak,foca,bici,campo,hytta,poste',verde:'volpe,steccato,funghi,bici,riccio,fieno,mirtilli,poste,lepre,hytta',acque:'salmone,stabbur,kayak,mirtilli,fieno,campo,volpe,termos',alti:'pernice,termos,mirtilli,lepre,campo,hytta,volpe',neve:'husky,hyttaneve,leprebianca,motoslitta,civetta,volpebianca,pernicebianca,termos'};
let SCELTE_;CARTE.con(h=>{const{VAR}=A(h),q={},c={bue:1,granchio:1,coda:1};SCELTE_=U.map(r=>{const fr=/inverno|artico|misto/.test(r[1])||r[4]==='neve',po=(fr?POSTI.neve:/mare|isole/.test(r[2])?POSTI.mare:/pareti|ghiaccio/.test(r[2])?POSTI.acque:/altopiano|cime/.test(r[2])?POSTI.alti:POSTI.verde).split(','),k=po[0],mi=r[6].split(','),l=[];for(let i=0;i<3;i++){l.push(mi[i]);let g=0;do{q[k]=(q[k]||0)+1;g=po[(q[k]-1)%po.length]}while(l.includes(g)||mi.includes(g));l.push(g)}return l.map(o=>{const n=VAR[o]?VAR[o].length:1;let v=(c[o]=(c[o]??-1)+1)%n;if(o==='ometto'&&v===3&&!fr||o==='bue'&&v===2&&!fr)v=(c[o]=c[o]+1)%n;return[o,v]})});return''});const SCELTE=SCELTE_;
const buio=u=>/notte|aurora/.test(U[u][0]);
function dis(u,W,H,o,X){const{monte,colle,abete,casetta,barca,rnd,R0,scuro}=X,sc=scuro(),[ci,te,ri,ve,me,ca,og]=U[u],r=rnd(41+u*97),C=sc?['#111f49','#41659a']:CI[ci],F=TE[te],ne=NE[te],b=o.base??345,mini=o.corto,gr=W>=900;
return CARTE.con(h=>{const{R,P,S,C:Ce,E,T,G,n,aur,gab}=h,{V,LM,OG,VAR,ALB}=A(h);const yb=o.yb||H,Q=k=>b+(yb-b)*k,colo=sc?['#2a5a55','#1d443f','#33261c']:['#2f7a6b','#22604f','#5a4334'],AT=[['#2f7a6b','#22604f'],['#3d8a72','#2c6d59'],['#27695d','#1b5347']],alb=(t,x,y,hh)=>{const l=ALB[t],k=Math.abs(Math.round(x*7+y*3)),f=l&&l[k%l.length];return f?T(f(hh),x,y):T(abete(0,0,hh,[...AT[k%3],'#5a4334']),x,y,[1,.8,1.18][k%3],[1,1.08,.94][k%3])};
 let g='',cielo=`<rect width="${W}" height="${b+40}" fill="${G(C[0],C[1])}"/>`;
 const lunare=buio(u);if(lunare||sc)for(let i=0;i<W/11;i++)cielo+=`<circle cx="${R0(r()*W)}" cy="${R0(r()*b*.72)}" r="${R0(.6+r())}" fill="#eaf3fa" opacity="${sc?.55:1}"/>`;
 cielo+=`<circle class="so" cx="${R0(W*(gr?.78:.87))}" cy="${R0(Math.max(b*(mini?.42:.6),gr||!o.te?0:o.te+33))}" r="${o.sole||(gr?34:27)}" fill="${lunare||sc?'#eef4f8':ci==='grigio'?'#eef2f2':ci==='alba'?'#f29a5c':'#f7c56b'}"/>`;
 if(me==='aurora')cielo+=T(aur(112,'#7ef0c0',.8)+aur(142,'#9fd6f2',.6),0,0,W/360,b/250);
 if(ci!=='notte'&&ci!=='aurora'&&!mini)for(let i=0;i<(gr?5:2);i++){const x=W*(gr?.08+i*.2:.12+i*.5)+r()*30,y=b*(.6+r()*.1);g+=`<g fill="#fff" opacity="${ci==='grigio'?.7:.55}"><ellipse cx="${R0(x)}" cy="${R0(y)}" rx="34" ry="9"/><ellipse cx="${R0(x+12)}" cy="${R0(y-8)}" rx="19" ry="11"/></g>`}
 const pz=Math.max(2,Math.round(W/210)),K=o.k||1,sf=(a,c)=>{const p=i=>parseInt(a.slice(i,i+2),16),z=i=>parseInt(c.slice(i,i+2),16);return'#'+[1,3,5].map(i=>Math.round((p(i)+z(i))/2).toString(16).padStart(2,'0')).join('')},acq=y=>`<rect y="${y}" width="${W}" height="${b+40-y}" fill="${G('#8fbdd6','#5f9bbd')}"/>`,neve='#f4f9fc';
 if(ri==='cime'){for(let i=0;i<=pz;i++)g+=monte(W*(i+.1)/pz+(r()-.5)*40,b+20,250+r()*90,(100+r()*45)*K,['#a9c8dc','#93b6ce',neve]);for(let i=0;i<=pz;i++)g+=monte(W*(i+.55)/pz+(r()-.5)*50,b+40,220+r()*80,(80+r()*46)*K,['#6f9dbc','#5685a7','#ffffff'])}
 else if(ri==='dolci'){g+=colle(b-46*K,40,W,b+40,r,sf(F[1],'#a9c4d2'))+colle(b-24*K,34,W,b+40,r,sf(F[2],'#9ab8c4'))}
 else if(ri==='piatto')g+=colle(b-16*K,10,W,b+40,r,sf(F[2],'#a9c4d2'));
 else if(ri==='altopiano'){for(const[y,c]of[[62,'#b9c8d2'],[36,sf(F[2],'#a3b6bf')]]){let d=`M-10 ${b+40}V${b-y*K}`,x=-10;while(x<W+20){const l=70+r()*110,s=14+r()*22,v=(r()-.5)*16;d+=`L${R0(x+l)} ${R0(b-y*K+v)}L${R0(x+l+s)} ${R0(b-y*K+v+(r()>.5?-12:12))}`;x+=l+s}g+=`<path d="${d}V${b+40}z" fill="${c}"/>`}}
 else if(ri==='mare'){g+=acq(b-34*K)+n(gr?7:3,i=>{const x=W*(i+.4)/(gr?7:3)+(r()-.5)*60,w=26+r()*44;return P(`M${R0(x-w)} ${b-28}Q${R0(x-w*.4)} ${R0(b-44-r()*8)} ${R0(x+w*.2)} ${b-40}T${R0(x+w)} ${b-28}z`,'#8aa0a2')})}
 else if(ri==='isole'){g+=acq(b-22*K);for(let i=0;i<=pz+1;i++){const x=W*(i+.15)/(pz+1)+(r()-.5)*30,w=110+r()*70,hh=(74+r()*52)*K;g+=P(`M${R0(x-w/2)} ${b-8}L${R0(x-w*.2)} ${R0(b-hh*.6)} ${R0(x-w*.08)} ${R0(b-hh*.52)} ${R0(x+w*.04)} ${R0(b-hh)} ${R0(x+w*.2)} ${R0(b-hh*.5)} ${R0(x+w*.3)} ${R0(b-hh*.56)} ${R0(x+w/2)} ${b-8}z`,'#8198a4','stroke="#8198a4" stroke-width="5" stroke-linejoin="round"')+P(`M${R0(x+w*.04)} ${R0(b-hh)}L${R0(x+w*.2)} ${R0(b-hh*.5)} ${R0(x+w*.3)} ${R0(b-hh*.56)} ${R0(x+w/2)} ${b-8}H${R0(x+w*.1)}L${R0(x-w*.02)} ${R0(b-hh*.4)}z`,'#677f8d')}}
 else if(ri==='pareti'){g+=colle(b-60*K,30,W,b+40,r,'#b5c9d3')+acq(b-20*K);const l=Math.min(W*.4,330),p=(s,c,d,k)=>{const x=v=>R0(s>0?v:W-v);return P(`M${x(-10)} ${b+20}V${R0(b-150*K*k)}L${x(l*.24*k)} ${R0(b-158*K*k)} ${x(l*.42*k)} ${R0(b-118*K*k)} ${x(l*.6*k)} ${R0(b-108*K*k)} ${x(l*.78*k)} ${R0(b-44*K*k)} ${x(l*k)} ${b+4}V${b+20}z`,c)+P(`M${x(l*.24*k)} ${R0(b-158*K*k)}L${x(l*.42*k)} ${R0(b-118*K*k)} ${x(l*.6*k)} ${R0(b-108*K*k)} ${x(l*.78*k)} ${R0(b-44*K*k)} ${x(l*k)} ${b+4}H${x(l*.5*k)}z`,d)};g+=p(1,'#93a99f','#7c948b',1)+p(-1,'#8aa39c','#748d87',.9)}
 else if(ri==='ghiaccio'){for(let i=0;i<=pz;i++)g+=monte(W*(i+.1)/pz+(r()-.5)*40,b+20,240+r()*80,(110+r()*40)*K,['#9db6c5','#84a0b1',neve]);g+=P(`M0 ${b-62*K}Q${W*.2} ${b-92*K} ${W*.45} ${b-70*K}T${W} ${b-74*K}V${b+20}H0z`,'#f0f7fa')+S(`M${W*.1} ${b-50*K}q${W*.12} 12 ${W*.24} 0M${W*.4} ${b-36*K}q${W*.12} 12 ${W*.24} 0M${W*.66} ${b-54*K}q${W*.1} 10 ${W*.2} 0`,'#c3dbe6',2.4)}
 g+=colle(b+4,ri==='mare'||ri==='piatto'?12:30,W,H,r,F[0]);const lm=(x,y,k)=>T(LM[u](),x,y,k);
 if(mini)return cielo+(sc?notte(g+lm(W*.4,b+16,.95)+alb(ve.split(',')[0],W*.1,b+38,48)+alb(ve.split(',')[0],W*.9,b+40,54)):g+lm(W*.4,b+16,.95)+alb(ve.split(',')[0],W*.1,b+38,48)+alb(ve.split(',')[0],W*.9,b+40,54));
 g+=lm(gr?W/2-300:Math.max(84,W*.23),b+(gr?6:4),gr?1.3:.9);
 /* gli oggetti cercano un angolo libero accanto alle tappe */
 let go='';const occ=[...(o.occ||[])],lib=(x,y,w,hh)=>occ.every(q=>x+w<q[0]||x-w>q[2]||y<q[1]||y-hh>q[3]),ogg=SCELTE[u],num=gr?6:5;for(let i=0;i<num;i++){const y0=b+96+(yb-b-190)*(i+.3)/num;let ok=0;for(let d=0;d<14&&!ok;d++){const y=y0+(d%2?1:-1)*Math.ceil(d/2)*15;for(const s of i%2?[1,-1]:[-1,1]){const x=gr?W/2+s*(395+(i%3)*46):s<0?46:W-46;if(x>34&&x<W-34&&y<yb-50&&lib(x,y+8,34,66)){const[on,va]=ogg[i%ogg.length],ds=(VAR[on]?VAR[on][va]:OG[on])(),gi=s>0&&/^(renna|alce|bue|capra|pecora|mucca|pulcinella|volpe|lepre|pernice|riccio|gabbiano|foca|salmone|husky|motoslitta|bici|barca|vela|treno|tram|slitta)/.test(on)?-1:1;go+=T((/^(vela|traghetto|battello|postale|coda|vortice|sole|kayak|salmone)$/.test(on)||on==='barca'&&va!==2||on==='boa'&&va!==2?E(0,1,38,9,'#8dc0d8')+S('M-24 2q6-3 12 0M10 4q6-3 12 0','#cfe6f0',1.6):'')+(gi<0?T(ds,0,0,-1,1):ds),x,y,gr?1.25:1);occ.push([x-34,y-60,x+34,y+8]);ok=1;break}}}}
 const bosco=(y,m,hh)=>{let l=[];const lar=Math.max(90,(W-470)/2),vv=ve.split(',');for(let i=0;i<m;i++){const v=vv[r()<.62?0:vv.length-1],t=hh*(.7+r()*.5),bs=/sasso|erba/.test(v)?t*.5:t;for(let d=0;d<9;d++){const x=i%2?W-r()*lar:r()*lar,Y=y+r()*(46+d*8);if(lib(x,Y,bs*.27,bs*1.05)&&l.every(q=>Math.hypot(q[0]-x,(q[1]-Y)*1.6)>bs*.3)){l.push([x,Y,t,v]);break}}}return l.sort((a,b)=>a[1]-b[1]).map(a=>alb(a[3],R0(a[0]),R0(a[1]),R0(/sasso|erba/.test(a[3])?a[2]*.5:a[3]==='abete'?a[2]:a[2]*.86))).join('')},m=Math.max(5,Math.round(W/80));
 g+=colle(Q(.2),46,W,H,r,F[1])+bosco(Q(.23),m,54)+colle(Q(.4),54,W,H,r,F[2])+bosco(Q(.42),m+1,72)+colle(Q(.62),54,W,H,r,F[3])+bosco(Q(.64),m+1,86);g+=go;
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
 if(me==='pioggia'){let d='';for(let i=0;i<W/6;i++){const x=r()*W,y=b*.45+r()*(yb*.55-b*.45);d+=`M${R0(x)} ${R0(y)}l-4 13`}g+=S(d,'#6d93ab',1.8,'stroke-opacity=".5"')}
 if(me==='neve'){for(let i=0;i<W/6;i++)g+=`<circle cx="${R0(r()*W)}" cy="${R0(b*.4+r()*(yb-b*.4))}" r="${R0(1.2+r()*1.8)}" fill="#fff" opacity=".9"/>`}
 if(me==='vento')g+=S(n(gr?6:3,i=>{const x=W*(i+.1)/(gr?6:3),y=b*(.52+r()*.2);return`M${R0(x)} ${R0(y)}h54q14 0 12-9t-12-3M${R0(x+18)} ${R0(y+9)}h58`}),'#fff',3,'stroke-opacity=".75"');
 if(me==='nebbia')g+=n(4,i=>`<ellipse cx="${R0(W*(.1+i*.28))}" cy="${R0(b-40+i%2*34)}" rx="${R0(W*.3)}" ry="15" fill="#fff" opacity=".5"/>`);
 const bo=colle(o.yt,34,W,H+20,rnd(12+u),'var(--bg)');const fi=`<g transform="translate(0 -7)" opacity=".45">${bo}</g>${bo}`,al=[[.05,80],[.15,56],[.95,88],[.86,54]].map(([a,z])=>alb(al2,W*a,o.yt+16,al2==='sasso'?z*.45:z*.9)).join('');
 return cielo+(sc?notte(g):g)+fi+(sc?notte(al):al)},sc?notte:undefined)}
/* le colline sotto gli esercizi hanno i colori dell'unità */
const terre=(u,sc)=>TE[U[u][1]].slice(0,3).map((c,i)=>sc?nt(c,.1+i*.05):'#'+[1,3,5].map(j=>Math.round(parseInt(c.slice(j,j+2),16)*(.4+i*.1)+255*(.6-i*.1)).toString(16).padStart(2,'0')).join(''));
return{dis,buio,terre,attrezzi:A,segno:i=>CARTE.con(h=>A(h).LM[i]())}})();
