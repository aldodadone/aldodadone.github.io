{const{r,c,l,t,fo,rg,pe,nu,no,si,F,B,SC,quattro,note}=KIT;
/* Il manifesto d'esempio è sempre lo stesso, con parole vere: cambia solo ciò che la tavola spiega */
const P1='Ascolto gratuito',P2='dai 16 ai 25 anni',P3='mar e gio, 15–19';
const BUONO=t(9,29,17.5,'Sportello')+t(9,46,17.5,'giovani')+t(9,76,9,P1,'v')+t(9,88,9,P2,'v')+t(9,128,9,P3,'o2');
const PIATTO=['Sportello giovani',P1,P2,P3].map((s,i)=>t(9,34+i*26,9.6,s)).join('');
const duo=(a,b,q=no(150,22)+si(290,22))=>fo(24,16,1.29,a)+fo(167,16,1.29,b)+q;
const solo=x=>fo(95,10,1.33,x);
const ta=(x,y,s,k='n')=>t(x,y,13,s,k);
/* chi pensa: persona e nuvoletta con dentro il tema della domanda */
const pensa=x=>pe(62,196,1.9,'v')+c(104,120,6,'fg')+c(120,106,9,'fg')+`<rect x="126" y="16" width="176" height="104" rx="30" class="fg"/>`+x+t(272,86,46,'?','m','middle');
Object.assign(SC,{
occhio:fo(24,16,1.29,BUONO)+l('M172 92C196 58 222 46 240 46s44 12 66 46c-22 34-48 46-66 46s-44-12-68-46Z','fg')+c(226,92,31,'v')+c(219,92,17,'n')+c(213,85,5,'cr')+l('M140 48L196 80M140 134L196 104','fi2')+t(240,182,20,'2 secondi','n','middle'),
giro:fo(24,16,1.29,BUONO)+l('M150 48H176M150 116H176','fi2')+nu(190,48,1,'n')+nu(190,116,2,'v')+nu(190,178,3,'o2')+t(210,45,15,'cerca')+ta(210,61,'il più grande')+t(210,113,15,'verifica')+ta(210,129,'mi riguarda?')+t(210,175,15,'decide')+ta(210,191,'mi fermo'),
uguali:fo(24,16,1.29,PIATTO)+[60,93.500,127,160].map(y=>l(`M${150} ${y-4}H180`,'fi2')+t(192,y+2,15,'primo?','m')).join(''),
pesi:`<rect x="20" y="16" width="176" height="78" rx="14" class="n"/><rect x="20" y="102" width="176" height="54" rx="14" class="v"/><rect x="20" y="164" width="176" height="32" rx="12" class="o"/>`+t(34,50,25,'Ascolto','cr')+t(34,78,25,'gratuito','cr')+t(34,136,18,P2,'cr')+t(34,185,13,P3)+t(212,60,16,'mi fermo')+t(212,134,16,'è per me')+t(212,185,16,'ci vado'),
svizzero:`<rect x="24" y="16" width="129" height="182" rx="10" class="m"/>`+t(36,86,49,'Oggi','cr')+t(36,150,11,'Mercato di quartiere','cr')+t(36,166,11,'dalle 9 alle 14','cr')+pe(262,190,2,'n')+l('M196 128H226M186 150H222M196 172H226','fi2')+t(236,56,16,'passa e legge','n','middle')+t(236,76,16,'una parola','n','middle'),
distanza:fo(12,50,.86,`<g class="mv" data-m="tit" style="transform-origin:9px 30px">${t(9,34,17.5,'Sportello')}</g>`+t(9,76,9,P1,'gr2')+t(9,88,9,P2,'gr2'))+l('M12 176H308','tr')+[0,5,10,15].map(m=>l(`M${100+m*12.6} 170V182`,'tr')+t(100+m*12.6,200,12,m+(m===15?' m':''),'n','middle')).join('')+l('M88 78L130 134','fi2 vista')+`<g class="mv" data-m="uomo">${pe(100,175,1.15,'m')}</g>`,
copri:solo(`<g data-p="0">${t(9,29,17.5,'Sportello')+t(9,46,17.5,'giovani')}</g><g data-p="1">${t(9,76,9,P1,'v')+t(9,88,9,P2,'v')}</g><g data-p="2">${t(9,128,9,P3,'o2')}</g>`),
leve:solo(`<g class="mv lt">${t(0,0,9.6,'Sportello')+t(0,10.800,9.6,'giovani')}</g><g class="mv lr">${t(10,50,9,P1)+t(10,62,9,P2)+t(10,86,9,P3)}</g>`),
vuoto:duo(rg(9,16,[80,74,80],'gr',5,11)+t(9,57,9.6,'06 555 0142')+rg(9,65,[78,80,70,80,76,60],'gr',5,11),rg(9,16,[80,74,50],'gr',5,11)+t(9,86,13.6,'06 555 0142')+rg(9,120,[44],'gr',5)),
dosi:[['Titolo',3,'n',22],['Frase',2,'v',17],['Orari',0,'o',13]].map(([q,k,z,f],i)=>t(20,80+i*52,f,q)+[0,1,2].map(j=>c(130+j*74,74+i*52,17,j<k?z:'vu')+(j<k?l(`M${123+j*74} ${74+i*52}l5 5 9-10`,'cl'):'')).join('')).join('')+['misura','contrasto','spazio'].map((s,j)=>t(130+j*74,36,13.5,s,'n','middle')).join(''),
confronto:duo(PIATTO,BUONO),
passi:fo(14,20,1.1,BUONO)+l('M14 184H308','tr')+l('M272 138L122 50','fi2')+l('M214 142L122 116','fi2')+l('M150 147L112 158','fi2')+pe(156,183,1.15,'o2')+pe(218,183,1.15,'v')+pe(280,183,1.15,'n')+t(156,202,13,'consulta','n','middle')+t(218,202,13,'legge','n','middle')+t(280,202,13,'vede','n','middle'),
salto:`<rect x="14" y="16" width="140" height="150" rx="12" class="fg"/><rect x="166" y="16" width="140" height="150" rx="12" class="fg"/>`+t(25,82,43,'Titolo')+t(27,116,11,'Il testo è piccolo')+t(27,132,11,'e si distingue')+t(179,82,14,'Titolo')+t(179,104,12,'Il testo è quasi')+t(179,120,12,'uguale al titolo')+si(140,20)+no(292,20)+t(84,192,15,'48 e 11 punti','n','middle')+t(236,192,15,'14 e 12 punti','n','middle'),
scale:duo([['Sportello',18,30],['giovani',15,48],['gratis',12.5,66],['16–25 anni',10.5,83],['mar e gio',9,99],['ore 15–19',7.5,114]].map(([s,z,y])=>t(9,y,z,s)).join(''),BUONO)+'',
esempio:fo(24,16,1.29,BUONO)+l('M140 50H186M146 122H186M146 178H186','fi2')+t(194,55,17,'che cosa')+t(194,127,17,'a chi')+t(194,183,17,'come'),
vicini:[0,1,2,3].map(j=>[0,1,2,3].map(i=>c(30+i*30,38+j*36,9,'n')).join('')).join('')+[0,1,2,3].map(j=>[0,1,2,3].map(i=>c(190+i*22+(i>1?34:0),38+j*36,9,'n')).join('')).join('')+t(75,188,14,'un blocco solo','n','middle')+t(240,188,14,'due famiglie','n','middle'),
gruppi:solo(t(9,27,16.5,'Sportello')+`<g class="mv" data-m="g1">${t(9,8,9,P1,'v')+t(9,19,9,P2,'v')}</g><g class="mv" data-m="g2">${t(9,8,9,'Via del Ponte 4','o2')+t(9,19,9,P3,'o2')}</g>`),
margini:duo(t(1,24,18.5,'Sportello')+t(1,43,18.5,'giovani')+t(1,78,10.6,P1,'v')+t(1,91,10.6,P2,'v')+t(1,139,10.6,P3,'o2'),`<rect x="14" y="16" width="72" height="109" rx="3" class="fi"/>`+t(14,30,15,'Sportello')+t(14,45,15,'giovani')+t(14,78,8.4,P1,'v')+t(14,89,8.4,P2,'v')+t(14,124,8.4,P3,'o2')),
linea:solo(t(16,30,15.5,'Sportello')+t(16,46,15.5,'giovani')+t(16,76,8.8,P1,'v')+t(16,88,8.8,P2,'v')+`<g transform="rotate(-5 60 118)">${t(27,122,8.8,P3,'m')}</g>`)+l('M116 4V204','tg'),
pieno:duo(t(4,20,15,'SPORTELLO','m')+t(4,37,18.5,'GIOVANI!')+`<rect x="4" y="43" width="92" height="17" rx="4" class="o"/>`+t(8,55,10.5,'TUTTO GRATIS')+t(4,72,9.6,P1,'v')+t(4,83,9.6,P2,'v')+l('M4 89H96M4 93H96','tr')+c(17,112,13,'v')+t(17,116,11,'16+','cr','middle')+t(35,107,10,'VIENI QUI!','m')+t(35,119,10,'Ti aspetto')+t(4,137,10.4,'mar e gio, 15–19','m'),BUONO),
lente:fo(24,16,1.29,PIATTO)+c(214,96,56,'fg')+`<circle cx="214" cy="96" r="56" class="tr" style="stroke-width:7"/>`+l('M255 137L292 176','tr2')+t(214,96,14,'Quale leggo','n','middle')+t(214,114,14,'per primo?','n','middle')+c(214,64,13,'m')+t(214,70,18,'!','cr','middle'),
sfoca:duo(PIATTO,BUONO,''),
corridoio:`<g class="mv" data-m="lon"><rect x="-900" y="98" width="1800" height="1200" class="pav"/><path d="M-900 98H900" class="tr" style="stroke-width:1.500"/>${fo(-50,-78,1,BUONO)}</g>`,
chiedi:fo(14,40,1.1,BUONO)+pe(262,204,1.9,'v')+l('M154 16H292a14 14 0 0 1 14 14V84a14 14 0 0 1-14 14H272l-10 16-8-16H154a14 14 0 0 1-14-14V30a14 14 0 0 1 14-14Z','fg')+t(156,50,17,'Uno sportello…')+t(156,78,17,'per i ragazzi','v'),
togli:fo(30,12,1.32,BUONO+`<circle cx="78" cy="106" r="13" class="vu"/>`)+[0,60,120,180,240,300].map(a=>`<g transform="rotate(${a} 248 66)">${c(248,48,11,'m')}</g>`).join('')+c(248,66,10,'o')+l('M154 146C190 148 224 134 238 106','tr')+l('M238 106l-10 6M238 106l3 11','tr')+t(248,150,14,'non manca','n','middle')+t(248,168,14,'niente','n','middle'),
ordine:`<rect x="18" y="20" width="88" height="124" rx="10" class="fg"/><rect x="116" y="20" width="88" height="124" rx="10" class="fg"/><rect x="214" y="20" width="88" height="124" rx="10" class="fg"/>`+`<g class="sfu">${r(30,46,64,16,'n')+r(30,72,46,9,'v')+r(30,88,52,9,'v')+r(30,120,34,7,'o')}</g>`+fo(124,34,.2,`<rect x="8" y="14" width="84" height="40" rx="6" class="n"/>`)+pe(184,130,1.15,'v')+l('M126 134H168M126 134l6-5M126 134l6 5M168 134l-6-5M168 134l-6 5','tr3')+l('M126 52V126','fi2')+`<rect x="228" y="40" width="60" height="44" rx="14" class="o"/>`+l('M250 82l6 12 8-12Z','o')+t(258,72,28,'?','n','middle')+pe(258,134,.8,'v')+[['1','sfoca'],['2','allontana'],['3','chiedi']].map(([a,s],i)=>t(62+i*98,174,15,a+'. '+s,'n','middle')).join(''),
d0:pensa(t(144,52,15,'importante')+t(144,72,13,'o soltanto')+t(144,100,25,'grande')),
d1:pensa(['misura','contrasto','spazio'].map((s,i)=>c(150,44+i*25,7,'vu')+t(164,49+i*25,14,s)).join('')),
d2:pensa(t(146,48,14,'orari')+t(146,66,14,'indirizzo')+t(146,84,14,'telefono')+t(146,102,14,'prezzo')),
d3:pensa(r(146,32,86,12,'n',4)+r(146,66,70,7,'v')+r(146,96,80,7,'gr')+l('M240 46V64M236 50l4-4 4 4M236 60l4 4 4-4','tr3')+l('M240 75V94M236 79l4-4 4 4M236 90l4 4 4-4','tr3')),
d4:pensa(['grande','colorato','grassetto'].map((q,i)=>l(`M${147} ${40+i*27}l9 9M156 ${40+i*27}l-9 9`,'tm')+t(166,49+i*27,14,q)).join('')),
d5:pensa(['da quanto?','che luce?','a chi?'].map((s,i)=>nu(152,42+i*28,i+1,['n','o2','v'][i])+t(170,47+i*28,13.5,s)).join(''))
});
SC.quattro=quattro(['l’ordine','il primo livello','i livelli','la prova']);
SC.tutto=duo(t(9,22,13,'Sportello')+t(9,54,13,'giovani')+t(9,86,9,P1,'v')+t(9,112,9,P2,'v')+t(9,134,9,P3,'o2'),BUONO);
SC.e1=duo(t(4,25,20.5,'Sportello')+t(4,46,20.5,'giovani')+t(4,69,20.5,'Ascolto','v')+t(4,89,20.5,'gratuito','v')+t(4,111,20.5,'16–25','v')+t(4,133,20.5,'mar, gio','o2'),BUONO);
SC.e2=duo(`<rect width="100" height="141" rx="8" class="o"/><rect x="5" y="12" width="90" height="42" rx="6" class="m"/>`+t(9,30,17,'Sportello','cr')+t(9,47,17,'giovani','n')+`<rect x="5" y="62" width="90" height="32" rx="6" class="v"/>`+t(9,75,9,P1,'cr')+t(9,88,9,P2,'o')+`<rect x="5" y="114" width="90" height="20" rx="6" class="n"/>`+t(9,128,9,P3,'o'),BUONO);
SC.e3=duo(['Sportello giovani','Ascolto gratuito','Per ragazzi','dai 16 ai 25 anni','nel quartiere','Via del Ponte 4','mar e gio, 15–19','su appuntamento'].map((s,i)=>`<g class="gra">${t(8,20+i*15.500,9.6,s)}</g>`).join(''),BUONO);
SC.e4=duo(`<rect x="4" y="4" width="92" height="133" rx="6" class="tm2"/>`+BUONO+l('M9 53H91M9 58H91M9 97H91M9 112H91','tm')+l('M60 104h26M86 104l-7-5M86 104l-7 5','tm')+[0,1,2].map(i=>c(16+i*11,104.500,3.500,'o')).join('')+c(84,42,6,'v'),BUONO);
SC.e5=duo(c(50,40,31,'v')+t(50,46,18,'LOGO','cr','middle')+t(9,88,9.6,'Sportello giovani')+t(9,101,8.4,P1,'v')+t(9,112,8.4,P2,'v')+t(9,128,8.4,P3,'o2')+t(7,10,7,'12 marzo'),BUONO);
const d=D[1].sezioni,P=(i,j)=>`<p>${d[i].paragrafi[j]}</p>`,E=j=>`<p>${d[4].elenco[j]}</p>`;
const tab=`<ul>${d[4].tabella.map(x=>`<li><b>${x[0]}.</b> ${x[1]}</li>`).join('')}</ul>${note(d[4])}`;
const Q=i=>['d'+i,'Domanda','Domanda per te',`<p>${d[i].domanda}</p>`,'','q'];
TAV[1]=[
 {t:'Percezione',s:'giro',c:[['occhio','Due secondi',D[1].titolo,`<p>${D[1].lead}</p>`],['giro','Il giro dell’occhio','L’occhio cerca, verifica, decide',P(0,0)],['uguali','Tutto uguale','Tre righe uguali: nessuna conta di più',P(0,1)],['pesi','Pesi diversi','Tre informazioni, tre pesi',P(0,2)],['svizzero','Un solo grande','Uno solo in primo piano',P(0,3)],['distanza','Quanto lontano','La misura del titolo decide la distanza',P(0,4),F('distanza','Maiuscola',4,60,12,2)],['copri','Copri e guarda','Copri tutto tranne un elemento',P(0,5),B('copri',['Tutto','Titolo','Frase','Orari'])],Q(0)]},
 {t:'Strumenti',s:'dosi',c:[['leve','Le tre leve','Misura, contrasto, spazio',P(1,0),B('leve',['Misura','Contrasto','Spazio'],0,1)],['vuoto','Il vuoto','Il vuoto intorno dà peso',P(1,1)],['dosi','Le dosi','Tutte e tre solo al primo livello',P(1,2)],['confronto','Il confronto','Stesse righe, due fogli',`<p>${d[1].figura}</p>`],Q(1)]},
 {t:'Livelli',s:'passi',c:[['passi','Tre distanze','Si vede, si legge, si consulta',P(2,0)],['salto','Il salto','La differenza deve vedersi',P(2,1)],['scale','Sei o tre','Sei misure stancano, tre bastano',P(2,2)],['esempio','L’esempio','Che cosa, a chi, come',note(d[2])],Q(2)]},
 {t:'Spazio',s:'vicini',c:[['vicini','Vicini e lontani','Vicini si leggono come parenti',P(3,0)],['gruppi','I gruppi','Più spazio fuori che dentro',P(3,1)+note(d[3]),F('gruppi','Distanza',0,30,6,1)],['margini','Il margine','Il margine è una cornice',P(3,2)],['tutto','Non ovunque',d[3].nota.titolo,`<p>${d[3].nota.testo}</p>`],['linea','La linea','Ogni cosa allineata a qualcosa',P(3,3)],Q(3)]},
 {t:'Errori tipici',s:'pieno',c:[['pieno','La paura del vuoto','Riempire toglie forza',P(4,0)],['e1','Tutto grande','Ingrandire tutto',E(0)],['e2','Tutto colorato','Colorare tutto',E(1)],['e3','Tutto grassetto','Il grassetto su ogni riga',E(2)],['e4','Troppi ornamenti','Decorare i vuoti',E(3)],['e5','Per abitudine','Decidere per convenzione',E(4)],['lente','I segnali','Cinque segnali che li smascherano',tab],Q(4)]},
 {t:'Verifica',s:'ordine',c:[['sfoca','La sfocatura','Socchiudi gli occhi',P(5,0),F('sfoca','Sfocatura',0,12,0,1)],['corridoio','La distanza','Guardalo da dove lo vedranno',P(5,1),F('corridoio','Distanza',1,15,3,1)],['chiedi','La domanda','Che cosa dice questo foglio?',P(5,2)],['togli','Togli qualcosa','Se non manca niente, era decorazione',P(5,3)],['ordine','In ordine','Tre prove, in quest’ordine',P(5,4)],Q(5),['quattro','Prima di cominciare',D[1].chiusura.titolo,KIT.lista(D[1].chiusura)]]}
];
TAV[1].forEach((c,i)=>{c.h=d[i].titolo});
}
