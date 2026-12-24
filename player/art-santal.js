/* Santal village by the river: people, places and things for কপিলদাস মুর্মুর শেষ কাজ.
   Load after art.js and art-village.js (it uses the huts, trees and torn clothes from there).
   Same rules as art.js: scene box 1600 x 740, k.T = frame number, k.sw = -1/0/1 swing. */
(()=>{
const A=window.ART,k=A.kit,{LOOK,BG,PROP,MOVE,BODY,HB,HF,SH,K,W,G1,G2,G3,G4,G5,p,r,c,e,g,rep,rnd,arms,stars,palm,floor}=k,{hut,tree,kathal,ripple,water,moon,straw}=A.place;

/* ---------- people ---------- */
const beard=(f,l=100)=>p(`M-54 20Q-50 ${l-14} 0 ${l}Q50 ${l-14} 54 20Q34 50 20 48Q0 34 -20 48Q-34 50 -54 20Z`,f,4)+p('M-12 48Q0 54 12 48','none',4);
const wrinkles=p('M-28 -38Q0 -46 28 -38M-22 -47Q0 -54 22 -47M-46 18Q-40 26 -42 34M46 18Q40 26 42 34','none',3,G3);
const flower=(x,y)=>g(`translate(${x},${y})`,rep(5,i=>c(Math.cos(i*1.257)*10,Math.sin(i*1.257)*10,8,W,3))+c(0,0,5,G4,0));
HF.dhola=p('M-61 2C-74 -18 -76 -40 -66 -54L-74 -66L-54 -72L-52 -90L-32 -84L-18 -100L-2 -88L18 -100L28 -84L50 -88L54 -70L74 -64L66 -50C76 -38 72 -16 61 2C56 -14 54 -28 46 -40L36 -30L24 -46L10 -36L-4 -50L-16 -36L-30 -46L-40 -30L-48 -38C-54 -26 -57 -12 -61 2Z',G2,5)+p('M-44 -74L-36 -52M-16 -86L-12 -58M16 -86L14 -56M42 -74L36 -52M-64 -34l8 14M64 -34l-8 14','none',3.5,G4); // untidy white hair
HF.jhakra=HF.curly+p('M-62 -22Q0 -46 62 -22L60 -8Q0 -32 -60 -8Z',G2,4);
BODY.coat3=()=>BODY.khali()+p('M-34 -8C-60 4 -112 14 -128 60L-160 480H-46L-30 190L-34 -8ZM34 -8C60 4 112 14 128 60L160 480H46L30 190L34 -8Z',G3,5)+p('M-34 -8L-58 44L-32 110M34 -8L58 44L32 110','none',5)+c(-42,170,7,K,0)+c(-46,240,7,K,0)+p('M-98 130Q-108 280 -112 480M98 130Q108 280 112 480','none',5)
 +p('M56 250l44 -6l6 46l-46 6Z','url(#chk)',4)+p('M-118 330l26 14l-8 26l24 12','none',5,W)+p('M-160 470l22 -30l18 30M140 440l10 -26l12 40','none',4); // old torn coat: a patch, a rip, two buttons
BODY.cassock=()=>p(SH,W)+p('M-34 -8Q0 16 34 -8L32 14Q0 34 -32 14Z',G5,4)+p('M0 30V480','none',4)+rep(6,i=>c(0,60+i*46,4,K,0))+arms()+p('M-46 10Q-40 110 0 132Q40 110 46 10','none',4,G4)+p('M-6 130H6V146H20V158H6V186H-6V158H-20V146H-6Z',G5,3);
BODY.santali=L=>p(SH,W)+p('M-34 -8Q0 30 34 -8','none',4)+arms()+p('M40 0C10 120 -60 210 -134 262L-138 480H138L128 300C60 270 100 100 104 34C92 12 60 0 34 -8Z',L.sari||G1,5)+p('M40 0C10 120 -60 210 -134 262M58 6C32 130 -40 226 -136 284','none',9,L.border||K)+p('M-44 6Q0 66 44 6','none',11).replace('stroke-width="11"','stroke-width="12" stroke-dasharray="1 15"'); // short coarse sari with a broad border, bead necklace
Object.assign(LOOK,{
 kopil:{hair:'dhola',mus:'grey',body:'coat3',age:1,wide:.94,over:wrinkles},
 kishor:{hair:'jhakra',body:'khali',wide:.86,dy:44,s:.92},
 mohindor:{hair:'curly',mus:'thick',body:'gamcha',wide:1.1}, dindas:{hair:'back',mus:'thick',body:'fotua'},
 bhaya:{hair:'grey',mus:'grey',body:'gamcha',age:1}, mohan:{hair:'babri',mus:'thin',body:'khali'}, chotur:{hair:'curly',body:'khali',wide:.92,dy:30,s:.94},
 kishan:{hair:'jhakra',mus:'thin',body:'gamcha'},
 gupinath:{hair:'dhola',mus:'grey',body:'gamcha',age:1,wide:1.04,over:wrinkles},
 shukdas:{hair:'part',body:'khali',s:.66,dy:130}, nati:{hair:'curly',body:'khali',s:.74,dy:98},
 sona:{hair:'bun',notip:1,body:'santali',sari:G1,border:K,lash:1,over:flower(50,-52)},
 silvi:{hair:'braid',notip:1,body:'santali',sari:'url(#dot)',border:W,lash:1},
 tori:{hair:'braid',notip:1,body:'santali',sari:G2,border:G5,lash:1,over:flower(46,-56)},
 binni:{hair:'bun',notip:1,body:'santali',sari:W,border:G4,lash:1},
 salim:{hair:'part',body:'shirt',s:.92,dy:36},
 padri:{hair:'back',body:'cassock',wide:1.12,over:beard(G3,108)},
 manager:{hair:'slick',mus:'thin',glass:1,body:'coat2'}, saheb:{hair:'helmet',mus:'thick',body:'coat',wide:1.1}});
// bow in the raised hand, and the bow drawn with an arrow on it
const fist=(x,y)=>c(x,y,17,W,5),sleeve=p('M88 90Q124 120 122 206L146 146L180 164Q168 250 132 272Q92 270 84 220Z',G3,5);
const bow=(pull,arrow)=>p(`M168 -110Q262 146 168 390`,'none',17)+p(`M168 -110Q262 146 168 390`,'none',7,G2)+p(`M168 -110L${168-pull} 142L168 390`,'none',4,W)+p(`M168 -110L${168-pull} 142L168 390`,'none',2)+(arrow?p(`M${150-pull} 142H262`,'none',8)+p('M256 124L306 142L256 160Z',W,5)+p(`M${150-pull} 142l-26 -14M${166-pull} 142l-26 -14M${150-pull} 142l-26 14M${166-pull} 142l-26 14`,'none',4):'');
Object.assign(A.HAND,{
 dhonuk:()=>bow(0,0)+sleeve+fist(208,146),
 tir:()=>p('M96 70Q150 96 206 130L198 164Q140 150 92 130Z',G3,5)+bow(150,1)+fist(210,146)+p('M-96 70Q-60 130 10 128L14 160Q-70 176 -118 110Z',G3,5)+fist(20,142)});
const base=A.person;
// bare arms for the boy, who wears no coat
A.person=(id,m,v,act)=>{const s=base(id,m,v,act);return id=='kishor'&&v?s.split(sleeve).join(sleeve.replace(G3,W)):s};

/* ---------- places ---------- */
const cloud=(x,y,f=G2)=>p(`M${x+k.T*4} ${y}q40 -30 80 0q40 -24 80 0`,'none',5,f);
const sanko=(y,f,s,truck)=>{const X=-300+k.T*260;return (truck?g(`translate(${X},${y})`,p('M0 -8V-60H190V-8Z',G3,5,s)+rep(13,i=>p(`M${6+i*14} -60l${-8+rnd(i)*20} ${-22-rnd(i,2)*18}`,'none',5,s))+p('M190 -8V-52H224L246 -30V-8Z',f,5,s)+[40,150,220].map(x=>c(x,-6,14,s,3)).join('')):'')+r(-20,y,1640,20,f,5,s)+r(-20,y-34,1640,7,f,3,s)+rep(21,i=>r(i*80,y-32,7,32,f,3,s))+[200,560,920,1280].map(x=>r(x+(k.T%2)*2,y+20,26,120,f,4,s)).join('')};
const tangon=(o)=>r(0,0,1600,740,o.sky,0)+(o.sun||'')+[120,700,1180].map((x,i)=>cloud(x,70+i*24,o.cl)).join('')+p('M0 250Q400 226 820 246T1600 232V420H0Z',o.far,0)+rep(8,i=>palm(60+i*215,252,.55+(i%3)*.12,o.tr))
 +(o.bridge?sanko(286,o.sand,G4,o.truck):'')+(o.high?p('M860 330Q900 236 1010 224H1600V420H840Z',o.bank,5,G4)+rep(9,i=>p(`M${930+i*74} ${270+rnd(i,7)*60}l20 26l-8 24`,'none',4,G4))+hut(1240,228,.5)+hut(1450,226,.58):'')
 +p('M0 352Q300 330 700 356T1600 344V740H0Z',o.sand,4,G4)+rep(40,i=>r(rnd(i,81)*1600,372+rnd(i,82)*330,6,4,o.dot,0));
const river=(y,h,f,l,n=16)=>p(`M0 ${y}Q400 ${y-22} 800 ${y+4}T1600 ${y-8}V${y+h}Q1200 ${y+h+16} 800 ${y+h-4}T0 ${y+h}Z`,f,4,G4)+rep(n,i=>{const x=(rnd(i,3)*1700+k.T*18)%1700-50;return p(`M${x} ${y+22+rnd(i,8)*(h-40)}h${30+rnd(i,2)*70}`,'none',4,l)});
const weeds=(y,f)=>rep(5,i=>{const x=180+i*300;return rep(4,j=>p(`M${x} ${y+j*7}q${36+j*8} ${-8+k.sw*7} ${84-j*7} ${k.sw*5+j}`,'none',5,f))});
const fish=(y)=>{const d=[0,16,28,14][k.T%4];return [[520,0],[1080,26]].map(([x,q])=>g(`translate(${x+d},${y+q})`,e(0,0,17,6,G4,0)+p('M-14 0l-13 -8v16Z',G4,0))).join('')};
const bonfire=(x,y,s,lit=1)=>g(`translate(${x},${y}) scale(${s})`,(lit?c(0,-40,250+(k.T%2)*14,'#3d3d3d',0)+c(0,-30,150+(k.T%2)*10,'#555',0):'')+p('M-90 10L70 -16M-70 -18L90 12','none',18,G3)+p('M-90 10L70 -16M-70 -18L90 12','none',8,G4)+rep(5,i=>{const h=[90,130,104,146][(k.T+i)%4]*(1-Math.abs(i-2)*.22),X=-52+i*26;return p(`M${X-22} 0Q${X-26} ${-h*.5} ${X+(k.T%2?8:-6)} ${-h}Q${X+28} ${-h*.5} ${X+22} 0Z`,lit?(i%2?W:G2):(i%2?W:G3),lit?0:6)})+rep(lit?5:0,i=>{const q=(k.T+i*3)%4;return c(-60+i*32,-150-q*34-i*6,4,W,0)}));
const sitter=(x,y,s,f,edge)=>g(`translate(${x},${y}) scale(${s})`,c(0,-104,24,f,edge?4:0,edge||f)+p('M-52 0Q-60 -76 -20 -84H20Q60 -76 52 0Z',f,edge?4:0,edge||f));
const stander=(x,y,s,f,edge)=>g(`translate(${x},${y+((k.T+(x>>4))%4==0?-3:0)}) scale(${s})`,c(0,-196,23,f,edge?4:0,edge||f)+p('M-40 -60Q-44 -160 -18 -170H18Q44 -160 40 -60L26 -60V0H6V-54H-6V0H-26V-60Z',f,edge?4:0,edge||f));
const tractor=(x,y,s,f,o,lit)=>g(`translate(${x},${y}) scale(${s})`,p('M-250 -20H-110M-250 -20V-70H-110','none',14,o)+rep(4,i=>e(-250+i*34,18,15,42,W,6,o))+p('M-110 -40V-150H-20L10 -96H230V-40Z',f,8,o)+p('M-104 -150V-250H34V-150','none',10,o=='#000'?f:o)+r(-124,-268,176,18,f,7,o)+p('M150 -96V-176','none',12,o)+rep(3,i=>c(156+((k.T+i)%3)*12,-200-((k.T+i*2)%4)*22-i*8,12+i*5,G3,0))+rep(4,i=>p(`M${50+i*34} -84V-52`,'none',6,o))
 +g(`translate(-60,-20)`,c(0,0,92,o,0)+c(0,0,56,f,6,o)+rep(6,i=>{const a=i*1.047+k.T*.26;return p(`M${Math.cos(a)*76} ${Math.sin(a)*76}L${Math.cos(a)*92} ${Math.sin(a)*92}`,'none',12,f)+p(`M0 0L${Math.cos(a)*52} ${Math.sin(a)*52}`,'none',6,o)})+c(0,0,14,o,0))+g('translate(180,24)',c(0,0,48,o,0)+c(0,0,24,f,5,o)+rep(4,i=>{const a=i*1.57+k.T*.4;return p(`M0 0L${Math.cos(a)*22} ${Math.sin(a)*22}`,'none',5,o)}))+(lit?c(232,-74,17,W,5,o):''));
const beam=(x,y,w,h,f)=>p(`M${x} ${y-10}L${x+w} ${y-h}V${y+h}L${x} ${y+10}Z`,f,0);
const SKY='#444'; // night sky, light enough for black hair to show
const yard=()=>r(0,0,1600,740,SKY,0)+stars(80,250)+moon(960,110,46)+p('M0 330Q400 296 900 326T1600 310V460H0Z',G5,0)+[700,820,1010].map((x,i)=>palm(x,330,.8+i*.12,G4)).join('')+hut(230,436,1.2,{n:1,lit:1})+hut(590,414,.66,{n:1})+floor(434,G4)+kathal(1430,444,1.15,G5,G3);
Object.assign(BG,{
 tircover:()=>r(0,0,1600,740,K,0)+stars(80,330)+beam(410,404,1300,190,'#262626')+p('M0 470Q500 440 900 462T1600 450V740H0Z',G5,0)+tractor(230,480,.82,G4,'#000',1)+c(1240,350,120,'#d8d8d8',0)
  +g('translate(1240,470) scale(-.92,.92)',p('M-34 0L-22 -74L-34 -150Q-26 -196 14 -204L44 -190L48 -120L30 -76L48 0H24L6 -70L-10 0Z',K,4)+c(34,-228,25,K,0)+p('M10 -238Q34 -270 60 -240L56 -232Q34 -250 12 -226Z',W,0)+p('M30 -182L116 -196M20 -176L-24 -206L34 -196','none',14)+p('M96 -310Q170 -196 96 -84','none',15,G5)+p('M96 -310Q170 -196 96 -84','none',8,W)+p('M96 -310L30 -196L96 -84','none',4,G3)+p('M30 -196H158','none',7,W)+p('M150 -208L184 -196L150 -184Z',W,3))+p('M900 470H1600','none',7,G4)+hut(1500,470,.7,{n:1,lit:1}),
 tangon:()=>tangon({sky:W,cl:G2,far:G1,tr:G2,sand:G1,dot:G3,bridge:1,truck:1,sun:c(1330,96,46,W,5,G3)})+river(440,104,W,G2)+weeds(486,G3)+fish(470),
 tangonb:()=>tangon({sky:G3,cl:G4,far:G3,tr:G4,sand:G3,dot:G3})+water(330,G2,G4,30)+rep(34,i=>p(`M${rnd(i,31)*1600} ${(rnd(i,32)*700+k.T*185)%740}l-10 44`,'none',4,W)),
 tangone:()=>tangon({sky:G2,cl:G3,far:G3,tr:G4,sand:G2,dot:G4,bank:G3,high:1,sun:c(420,214,44,W,0)})+river(440,104,G1,G3)+(()=>{const q=k.T%4;return g(`translate(${560+q*34},${130-q*10})`,p(`M0 0Q-34 ${[-34,-10,16,-10][q]} -78 ${[-22,0,20,0][q]}M0 0Q34 ${[-34,-10,16,-10][q]} 78 ${[-22,0,20,0][q]}`,'none',12,K)+e(0,2,24,9,W,5))})(),
 parab:()=>r(0,0,1600,740,SKY,0)+stars(80,240)+moon(300,110,60)+p('M0 330Q400 300 900 326T1600 312V460H0Z',G5,0)+[90,1500].map(x=>tree(x,440,1.1,G5,G4)).join('')+floor(430,G4)+bonfire(800,470,1.05)
  +rep(9,i=>{const x=330+i*118,b=(k.T+i)%4<2?10:0;return g(`translate(${x},${430-b})`,c(0,-150,22,K,4,G3)+c(18,-166,9,W,0)+p('M-28 0L-22 -110Q0 -134 22 -110L30 0Z',i%2?G2:W,5,K)+p('M-22 -104L-66 -78M22 -104L64 -78','none',11,K))}),
 khamar:()=>r(0,0,1600,740,W,0)+[200,860].map((x,i)=>cloud(x,60+i*26)).join('')+p('M0 280Q500 250 900 276T1600 262V430H0Z',G1,0)+rep(5,i=>palm(120+i*330,284,.7,G2))+straw(250,430,1.1)+straw(1390,430,1.25)+hut(800,424,1.25)+floor(424,G2)+p('M480 470Q540 356 640 350Q730 356 790 470Z',W,5,G4)+rep(26,i=>r(520+rnd(i,91)*230,400+rnd(i,92)*62,8,4,G3,0))+rep(4,i=>p(`M${960+i*66} 470q-16 -50 6 -78q-6 -12 8 -16h20q14 4 8 16q22 28 6 78Z`,G1,5,G4)),
 jongol:()=>r(0,0,1600,740,W,0)+p('M0 200H1600V460H0Z',G1,0)+[30,210,420,640,860,1080,1300,1520].map((x,i)=>tree(x,350,.95,G1,G2)).join('')+[[110,1.2],[520,1],[1130,1.05],[1500,1.3]].map(([x,s])=>tree(x,440,s,G2,G4)).join('')+floor(428,G2)+rep(22,i=>{const x=rnd(i,61)*1600,y=450+rnd(i,62)*230;return p(`M${x} ${y}q6 -26 14 0q8 -20 16 2`,'none',4,G4)}),
 bichar:()=>r(0,0,1600,740,SKY,0)+stars(90,230)+p('M0 330Q400 296 900 326T1600 310V460H0Z',G5,0)+hut(180,420,.9,{n:1})+hut(1440,420,.95,{n:1})+floor(424,G5)+rep(12,i=>stander(90+i*130,440,.86,'#000',G4))+bonfire(800,520,1.25)+[330,480,1120,1270].map(x=>sitter(x,540,1.15,'#000',G3)).join(''),
 kuasha:()=>r(0,0,1600,740,W,0)+c(1240,130,54,G1,0)+rep(5,i=>palm(140+i*330,270,.6,G1))+r(0,250,1600,60,'#f6f6f6',0)+r(0,300,1600,440,G1,0)+rep(5,j=>rep(26,i=>{const x=i*66+(j%2)*32,y=360+j*56,f=[G2,G2,G3,G3,G4][j];return p(`M${x} ${y}q4 -34 ${18+k.sw*2} -50M${x} ${y}q-2 -30 -14 -44`,'none',4,f)+rep(3,m=>e(x+12+m*4,y-44+m*9,4,6,W,3,f))+((i+j+k.T)%5==0?c(x-12,y-36,3.5,W,3,f):'')}))+rep(4,i=>r((i*460+k.T*24)%1900-300,276+i*62,420,20,W,0,K,10)),
 tractor:()=>r(0,0,1600,740,SKY,0)+stars(80,260)+p('M0 330Q400 306 900 326T1600 316V460H0Z',G5,0)+beam(760,352,860,130,'#4a4a4a')+floor(430,G5)+rep(8,i=>p(`M0 ${456+i*36}Q260 ${440+i*38} 560 ${450+i*36}`,'none',8,G4))+hut(1330,436,1.25,{n:1,lit:1})+p('M1020 440V384M1060 440V380M1100 440V386M1010 404H1112M1010 424H1112','none',9,G3)+tractor(500+k.T*8,428,1.05,G3,'#000',1),
 farm:()=>r(0,0,1600,740,G1,0)+r(110,70,240,250,W,9,G4)+p('M230 70V320M110 190H350','none',6,G4)+g('translate(230,300) scale(.3)',tractor(-40,20,1,G2,G4))+r(560,60,330,220,W,8,G4)+p('M590 240Q650 120 720 190T860 100M590 130H700V210M760 90V260','none',5,G3)+r(1180,90,240,340,G3,7,G4)+[160,250,340].map(y=>p(`M1180 ${y}H1420`,'none',6,G4)).join('')+rep(12,i=>r(1194+(i%6)*36,(i<6?108:198),24,46,i%2?W:G2,4,G4))+floor(430,G2)+p('M380 470H1240L1290 540H330Z',G4,6)+r(470,420,130,50,W,5,G4)+r(1040,436,90,34,G2,5,G4),
 nishi:()=>yard()+bonfire(800,520,.8),
 nishisobha:()=>yard()+rep(6,i=>stander(960+i*76+(i%2)*14,440+(i%2)*14,.8,'#000',G3))+bonfire(620,520,.66),
 tir:()=>yard()+[[90,.9],[1010,.8],[1110,.86],[1230,.84],[1330,.9]].map(([x,s])=>stander(x,450,s,'#000',G3)).join('')+(()=>{const q=k.T;return g(`translate(${520+q*230},${250-q*22}) rotate(-6)`,p('M-90 0H60','none',8,W)+p('M56 -14L96 0L56 14Z',W,0)+p('M-90 0l-22 -12M-90 0l-22 12M-74 0l-22 -12M-74 0l-22 12','none',5,W)+p('M-250 0H-140M-230 16H-160','none',4,G3))})(),
 andhokar:()=>r(0,0,1600,740,SKY,0)+stars(60,170)+[60,300,540,1060,1300,1540].map((x,i)=>tree(x,430,1.05+(i%2)*.25,'#262626',K)).join('')+floor(430,'#1c1c1c')+c(150,560,220+(k.T%2)*10,'#3a3a3a',0)+rep(14,i=>(k.T+i)%4?c(80+rnd(i,71)*1450,230+rnd(i,72)*180,4,W,0):'')
});
Object.assign(MOVE,{tangon:8,tir:4,tangone:4});

/* ---------- things on the picture card ---------- */
Object.assign(PROP,{
 tractor:()=>tractor(10,60,.46,G2,K),
 banshi:()=>g('rotate(-24)',r(-122,-13,244,26,G2,7,K,10)+[-70,10,38,66,94].map(x=>c(x,0,6,K,0)).join('')+p('M-100 -12V12M-92 -12V12','none',4))+p('M44 60V22l30 -8V50','none',6)+e(34,62,11,8,K,0)+e(64,52,11,8,K,0),
 mandol:()=>g('rotate(-12)',p('M-100 -36Q0 -84 100 -36V44Q0 92 -100 44Z',G3,7)+e(-100,4,17,41,W,6)+e(100,4,17,41,W,6)+rep(5,i=>p(`M-90 ${-32+i*17}L${-30+i*2} ${-54+i*27}L${40} ${-52+i*27}L90 ${-32+i*17}`,'none',3,W))+p('M-90 -40Q0 -140 90 -40','none',6)),
 juto:()=>p('M-120 60Q-60 40 0 60T120 58V96H-120Z',G2,5)+[-42,40].map((x,i)=>g(`translate(${x},0) rotate(${i?10:-8})`,p('M-18 60V-34H18V60Z',W,6)+p('M-22 -30V-66Q-20 -108 14 -108Q44 -106 30 -72L24 -30Z',K,5)+p('M-8 -92Q6 -100 16 -92','none',4,W))).join('')+rep(4,i=>p(`M${-104+i*62} ${72+i%2*10}h30`,'none',4,G4)),
 kukur:()=>p('M-86 -6Q-80 -34 -30 -30H34Q60 -30 62 0L56 32H-70Q-92 24 -86 -6Z',K)+p('M-72 24L-104 78M-58 26L-46 80M36 26L78 74M52 20L104 52','none',14)+p('M44 -20L66 -62Q86 -76 110 -56L128 -44L122 -32L96 -28L70 10Z',K)+p('M72 -62L58 -92L88 -72','none',9)+c(94,-52,4,W,0)+p('M-84 -10Q-120 -26 -118 -64','none',10),
 aguna:()=>bonfire(0,70,.82,0)+p('M-100 90H100','none',7),
 bagh:()=>p('M-74 -46C-92 -100 -48 -104 -40 -76Q0 -92 40 -76C48 -104 92 -100 74 -46Q92 10 58 52Q0 104 -58 52Q-92 10 -74 -46Z',W,7)+p('M-14 -80L-8 -52M14 -80L8 -52M0 -84V-50M-78 -10L-46 -4M-76 16L-44 14M78 -10L46 -4M76 16L44 14','none',9)+[-32,32].map(x=>p(`M${x-17} -20Q${x} -40 ${x+17} -20Q${x} -8 ${x-17} -20Z`,W,5)+c(x,-22,6,K,0)).join('')+p('M-14 12H14L0 28Z',K,3)+p('M-34 36Q0 26 34 36L24 74Q0 88 -24 74Z',G5,6)+p('M-22 38L-16 56L-10 38M22 38L16 56L10 38',W,3),
 dhonuk:()=>g('rotate(28)',p('M-10 -108Q66 0 -10 108','none',15)+p('M-10 -108Q66 0 -10 108','none',5,G2)+p('M-10 -108V108','none',4)+p('M-84 0H66','none',8)+p('M62 -14L98 0L62 14Z',W,6)+p('M-84 0l-20 -13M-84 0l-20 13M-68 0l-20 -13M-68 0l-20 13','none',5))
});
})();
