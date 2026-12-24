/* Village people, places and things for the rural stories. Load after art.js.
   Same rules as art.js: scene box 1600 x 740, T = frame number, sw = -1/0/1 swing. */
(()=>{
const A=window.ART,k=A.kit,{LOOK,BG,PROP,MOVE,BODY,HB,HF,SH,K,W,G1,G2,G3,G4,G5,p,r,c,e,g,rep,rnd,arms,stars,palm,banana,floor}=k;
A.defs=A.defs.replace('</defs>',`<pattern id="mat" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="${G2}"/><path d="M0 6H24M0 18H24M30 24V48M42 24V48M24 30M30 0V24M42 0V24M0 30H24M0 42H24" stroke="${G3}" stroke-width="3" fill="none"/><path d="M0 24H48M24 0V48" stroke="${G3}" stroke-width="2"/></pattern>
<pattern id="matn" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="${G5}"/><path d="M0 6H24M0 18H24M30 24V48M42 24V48M30 0V24M42 0V24M0 30H24M0 42H24" stroke="${G4}" stroke-width="3" fill="none"/></pattern>
<pattern id="straw" width="22" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><rect width="22" height="26" fill="${G2}"/><path d="M4 0V16M12 8V26M19 0V12" stroke="${G4}" stroke-width="3"/></pattern></defs>`);

/* ---------- people ---------- */
const S=(w,col=K)=>`stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
HF.kodom=p('M-60 -6C-72 -78 72 -78 60 -6C50 -38 26 -44 0 -44C-26 -44 -50 -38 -60 -6Z',K,3)+rep(13,i=>{const a=Math.PI*(1.04-i*.09);return p(`M${Math.cos(a)*58} ${-14-Math.sin(a)*46}L${Math.cos(a)*68} ${-16-Math.sin(a)*58}`,'none',7)});
HF.pagri=p('M-66 -20C-78 -58 -50 -98 0 -98C50 -98 78 -58 66 -20Q0 -52 -66 -20Z',G4)+p('M-62 -34Q-10 -84 52 -74M-54 -58Q0 -96 30 -90M66 -34Q30 -70 -30 -58','none',5,G2)+p('M58 -30Q86 -10 76 34','none',12,G4);
HF.pagriw=HF.pagri.split(G4).join('#f0f0f0').split(G2).join(G3)+p('M-66 -20C-78 -58 -50 -98 0 -98C50 -98 78 -58 66 -20Q0 -52 -66 -20Z','none',5);
HF.babri=HF.part+p('M-62 -30Q0 -54 62 -30L62 -16Q0 -40 -62 -16Z',G2,4)+p('M60 -24l24 14M60 -20l16 24','none',6);
HB.babri=p('M-62 -20C-80 -80 80 -80 62 -20L74 62Q58 78 44 60L-44 60Q-58 78 -74 62Z',K);
const than=p(SH,W)+p('M-34 -8Q0 30 34 -8','none',4)+arms()+p('M40 0C20 120 -50 210 -128 250','none',5)+p('M70 40C54 150 6 236 -84 300M96 80C90 200 50 280 -30 330','none',3,G3);
BODY.than=()=>than+p('M-126 262Q0 312 126 262L129 296Q0 348 -129 296Z',G1,4)+p('M86 300Q112 340 92 396L70 384Q80 340 66 312Z',G1,4);
BODY.gamcha=()=>p(SH,W)+arms()+p('M-46 70Q-20 86 -4 70M46 70Q20 86 4 70M0 90V170','none',3,G3)+p('M-34 -8C-60 0 -92 12 -104 34L-84 220L-34 220L-26 20Q0 34 26 20L34 220L84 220L104 34C92 12 60 0 34 -8Q0 26 -34 -8Z','url(#chk)',4)+p('M-134 330Q0 362 134 330','none',5);
BODY.khali=()=>p(SH,W)+arms()+p('M-46 70Q-20 86 -4 70M46 70Q20 86 4 70M-40 108Q-20 118 -6 110M40 108Q20 118 6 110M-36 132Q-20 142 -6 134M36 132Q20 142 6 134','none',3,G3)+p('M-134 330Q0 362 134 330V480H-134Z','url(#chk)',4);
BODY.fotua=()=>p(SH,G2)+p('M-34 -8Q0 30 34 -8L28 40Q0 60 -28 40Z',W,4)+p('M0 52V170','none',4)+[80,120].map(y=>c(0,y,4,K,0)).join('')+arms();
BODY.nogor=()=>p(SH,G3)+p('M-34 -8Q0 30 34 -8','none',5)+arms()+p('M-96 26L104 260L120 236L-70 10Z',K,3)+p('M-128 244Q0 276 128 244L130 274Q0 306 -130 274Z',K,3)+r(-16,250,32,30,W,4);
const beard=(f,l=100)=>p(`M-54 20Q-50 ${l-14} 0 ${l}Q50 ${l-14} 54 20Q34 50 20 48Q0 34 -20 48Q-34 50 -54 20Z`,f,4)+p('M-12 48Q0 54 12 48','none',4);
const sindur=p('M0 -58V-34','none',7,G4)+c(0,-32,5,G4,0);
Object.assign(LOOK,{
 masi:{hair:'bun',body:'than',veil:1,age:1,wide:.96},
 pisi:{hair:'bun',body:'than',veil:1,age:1,wide:1.14,over:c(22,22,3.5,K,0)+p('M-20 -34Q0 -40 20 -34','none',3,G3)},
 ahladi:{hair:'braid',body:'sari',sari:W,border:'url(#str)',veil:1,lash:1,over:sindur},
 rahman:{hair:'grey',body:'khali',age:1,wide:.9,over:beard(G2,104)},
 koilash:{hair:'kodom',mus:'thick',body:'gamcha',wide:1.18,dy:26},
 jogu:{hair:'curly',mus:'thick',body:'shirt',over:rep(9,i=>c(-34+i*8.5,58-Math.abs(i-4)*3+(i%2)*4,1.8,K,0))},
 gokul:{hair:'slick',mus:'thick',body:'punjabi',shawl:2,wide:1.16},
 kanai:{hair:'pagriw',mus:'thick',body:'nogor'},
 peyada:{hair:'back',mus:'thick',body:'fotua'}, peyada2:{hair:'slick',mus:'thin',body:'fotua',wide:1.08},
 lalpagri:{hair:'pagri',mus:'thick',body:'uniform'},
 boidyo:{hair:'babri',mus:'thin',body:'khali'},
 baba:{hair:'grey',mus:'grey',body:'gamcha',age:1,wide:.92}, maa:{hair:'braid',body:'sari',sari:G1,border:G4,veil:1,lash:1,age:1,over:sindur},
 bhai:{hair:'part',body:'khali',s:.78,dy:76},
 babathakur:{hair:'bald',tiki:1,body:'bare',age:1}, ghosh:{hair:'bald',mus:'grey',body:'gamcha',age:1,wide:1.12}, bipin:{hair:'curly',mus:'thin',body:'khali'},
 kanurma:{hair:'bun',body:'sari',sari:G2,border:K,veil:1,lash:1,over:sindur}});
// things held in a raised hand, drawn over the person
const fist=(x,y)=>c(x,y,17,W,5);
const arm=p('M104 96Q132 150 118 262Q150 268 176 164L148 150Q140 190 134 196','none',5)+p('M88 90Q124 120 122 206L146 146L180 164Q168 250 132 272Q92 270 84 220Z',W,5); // upper arm down, forearm up
const HAND={
 boti:()=>arm+g('translate(-10,112)',p('M150 40L196 40L190 4L156 4Z',G3,5)+p('M172 4C150 -60 150 -120 206 -170C214 -110 214 -60 190 4Z',W,6)+p('M190 -6C196 -60 200 -100 200 -140','none',3,G3))+fist(163,150),
 katari:()=>arm+g('translate(-10,112)',p('M160 76L166 0L186 0L182 76Z',K,4)+p('M156 0L140 -170Q190 -190 214 -150Q196 -120 196 0Z',W,6)+p('M200 -140Q184 -110 184 -10','none',3,G3))+fist(163,150),
 lathi:()=>p('M150 480V-190','none',18)+p('M150 480V-190','none',9,G2)+rep(6,i=>p(`M144 ${-140+i*100}h12`,'none',4))+fist(148,230)};
const base=A.person;
A.HAND=HAND;
A.person=(id,m,v,act)=>{const L=LOOK[id]||{};return base(id,m,v,act)+(L.over?g('translate(0,-78)',g(`scale(${Math.min(L.wide||1,1.12)},1)`,L.over)):'')+(HAND[v]?HAND[v]():'')};

/* ---------- places ---------- */
const hut=(x,y,s,o={})=>g(`translate(${x},${y}) scale(${s})`,p('M-150 0V-120H150V0Z',o.n?'url(#matn)':'url(#mat)',5,G4)+r(-34,-104,68,104,o.lit?W:o.n?K:G4,5,G4)+(o.lit?c(0,-60,6+(k.T%2)*3,G2,0):'')+p('M-196 -100Q-150 -190 -110 -224H110Q150 -190 196 -100Q0 -120 -196 -100Z',o.n?G4:'url(#straw)',6,o.n?G5:G4)+p('M-112 -224Q0 -240 112 -224','none',9,o.n?G3:G4)+p('M-190 -6H190V16H-190Z',o.n?G5:G3,4,G4));
const ripple=(y0,y1,n,f)=>rep(n,i=>{const x=(rnd(i,3)*1700+k.T*22*(i%2?1:-1)+1700)%1700-50,y=y0+rnd(i,8)*(y1-y0);return p(`M${x} ${y}h${30+rnd(i,2)*70}`,'none',4,f)});
const straw=(x,y,s,f)=>g(`translate(${x},${y}) scale(${s})`,p('M-170 0Q-180 -150 -60 -220Q0 -260 60 -220Q180 -150 170 0Z',f||'url(#straw)',6,G4)+p('M0 -232V-280','none',7,G4)+rep(9,i=>p(`M${-140+i*35} -4l${-8+i*2} 20`,'none',4,G4)));
const boat=(x,y,w,f,s=G4)=>p(`M${x-w/2} ${y-14}Q${x-w/2+40} ${y+44} ${x-w/2+90} ${y+46}H${x+w/2-90}Q${x+w/2-40} ${y+44} ${x+w/2} ${y-14}Q${x+w/2-60} ${y+8} ${x} ${y+8}T${x-w/2} ${y-14}Z`,f,5,s);
const pul=(y,f,s)=>r(-20,y,1640,34,f,5,s)+r(-20,y-52,1640,10,f,4,s)+rep(17,i=>r(i*100-6,y-50,12,50,f,3,s))+[250,800,1350].map(x=>p(`M${x-34} ${y+34}V${y+190}H${x+34}V${y+34}Z`,f,5,s)).join('');
const bricks=(y,n,f,x0=0,w=1600)=>rep(n,i=>g(`translate(${x0+rnd(i,11)*w},${y+rnd(i,12)*60}) rotate(${rnd(i,13)*50-25})`,r(-22,-10,44,20,f,4,G4)));
const dry=(x,y,s,f)=>g(`translate(${x},${y}) scale(${s})`,p('M0 0Q-8 -140 6 -260M2 -120Q-60 -170 -100 -270M-50 -190L-130 -220M4 -170Q60 -210 90 -310M60 -240L140 -270M6 -260L-24 -340M6 -260L40 -350','none',16,f)+p('M-100 -270L-130 -320M90 -310L80 -360M140 -270L170 -310M-130 -220L-170 -224','none',8,f));
const vul=(x,y,s=1,f=K)=>g(`translate(${x},${y}) scale(${s})`,p('M-6 0Q-34 -20 -22 -56Q-6 -80 14 -62Q26 -30 8 0Z',f,4,f)+p('M4 -60Q10 -92 30 -88','none',9,G3)+c(32,-88,9,G3,0)+p('M38 -88l14 8l-12 2Z',f,2,f)+p('M-10 0L-20 24','none',8,f));
const vfly=(x,y,s,f=K)=>{const u=[-46,-10,30,-10][k.T%4];return g(`translate(${x},${y}) scale(${s})`,p(`M0 0Q-50 ${u-18} -120 ${u}Q-60 ${u+20} -10 18Q0 26 10 18Q60 ${u+20} 120 ${u}Q50 ${u-18} 0 0Z`,f,4,f)+c(24,-2,9,G3,0))};
const kathal=(x,y,s,f,lit)=>g(`translate(${x},${y}) scale(${s})`,p('M-26 0Q-14 -120 -30 -220H36Q20 -120 34 0Z',f,5,G4)+[[-90,-260,90],[70,-290,110],[-10,-350,100],[130,-220,70],[-150,-210,60]].map(([a,b,R])=>c(a,b,R,f,0)).join('')+[[-34,-120],[36,-150],[-60,-170]].map(([a,b])=>e(a,b,17,28,lit||G4,4,G4)).join(''));
const lamp=(x,y,f=W)=>{const h=[30,38,28,36][k.T%4];return c(x,y-24,46+(k.T%2)*8,'#444',0)+p(`M${x-9} ${y-8}Q${x-12} ${y-h} ${x+(k.T%2)*4-2} ${y-h-14}Q${x+12} ${y-h} ${x+9} ${y-8}Z`,f,0)+p(`M${x-30} ${y-10}Q${x} ${y+22} ${x+30} ${y-10}Z`,G3,5,K)};
const pots=(x,y,n)=>rep(n,i=>g(`translate(${x},${y-i*62}) scale(${1-i*.14})`,p('M-44 -14Q-56 34 0 38Q56 34 44 -14Q30 -30 24 -34H-24Q-30 -30 -44 -14Z',i%2?G3:G4,5,K)+p('M-30 -36H30','none',9)));
const moon=(x,y,R)=>c(x,y,R,W,0)+c(x-R*.3,y-R*.2,R*.16,G2,0)+c(x+R*.25,y+R*.3,R*.2,G2,0);
const cooly=(x,y,f)=>{const b=(k.T+(x>>5))%2*4;return g(`translate(${x},${y-b})`,r(-46,-104,92,38,'url(#straw)',4,G4)+c(0,-50,16,f,0)+p('M-22 50V-8Q0 -44 22 -8V50Z',f,0)+p(`M-10 50v${40+b}M10 50v${44-b}`,'none',10,f))};
const water=(y,f,l,n=22)=>r(0,y,1600,740-y,f,0)+ripple(y+20,730,n,l);
Object.assign(BG,{
 khalcover:()=>{const b=[0,3,6,3][(k.T>>1)%4],fig=(x,f)=>p(`M${x-26} ${452+b}Q${x-30} ${350+b} ${x-12} ${334+b}Q${x} ${292+b} ${x+12} ${334+b}Q${x+30} ${350+b} ${x+26} ${452+b}Z`,f,4,K)+c(x,330+b,13,G3,0);
  return r(0,0,1600,740,K,0)+stars(70,240)+moon(1290,150,60)+p('M0 372Q300 336 700 366T1600 350V470H0Z',G5,0)+hut(190,372,.62,{n:1,lit:1})+rep(4,i=>palm(420+i*225,372,.9+(i%2)*.4,G5))+dry(1480,372,.7,G4)+vul(1410,182,.6,G4)+vul(1546,166,.6,G4)
  +water(420,G5,G4,30)+rep(3,i=>p(`M${1290-50+rnd(i)*40+((k.T+i)%3)*8} ${440+i*22}h${50+rnd(i,4)*50}`,'none',5,G2))
  +p(`M470 ${190+b}L560 ${520+b}M1130 ${190+b}L1040 ${520+b}`,'none',8,G3)+fig(520,W)+fig(1080,W)+p(`M762 ${456+b}Q764 ${384+b} 790 ${374+b}Q800 ${346+b} 814 ${374+b}Q842 ${384+b} 840 ${456+b}Z`,G2,4,K)+c(802,374+b,11,W,0)+p(`M524 ${380+b}L492 ${350+b}M1076 ${380+b}L1108 ${350+b}`,'none',10,W)
  +boat(800,450+b,860,G4,G3)},
 khal:()=>r(0,0,1600,740,G1,0)+c(330,120,46,W,5,G3)+rep(3,i=>p(`M${120+i*560+k.T*5} ${80+i*22}q40 -30 80 0q40 -24 80 0`,'none',5,G2))+p('M0 262Q400 236 800 258T1600 244V360H0Z',G2,0)+[60,420,560,1120].map((x,i)=>palm(x,270,.9+(i%2)*.35,G3)).join('')+hut(240,276,.5)+pul(196,W,G4)
  +p('M960 420Q1120 300 1600 290V440H900Z',G3,0)+straw(1390,330,1.05)+cooly(1010,326,G4)+cooly(1130,306,G4)+cooly(1240,300,G4)
  +water(384,W,G3,26)+p('M0 380Q300 372 420 402T900 398Q1200 380 1600 372V430Q1200 440 900 436T400 446T0 440Z',G3,4,G4)+bricks(388,16,G2)+e(620,424,26,9,G4,0)+p('M200 420l30 -26l20 26M1180 414q20 -30 44 0','none',5,G4)
  +boat(1260,470,560,G4)+p('M1060 476Q1070 420 1130 414H1400Q1460 420 1470 476Z','url(#straw)',5,G4),
 khalsanjh:()=>r(0,0,1600,740,G3,0)+r(0,150,1600,130,G2,0)+c(1050,262,70,W,0)+p('M0 262Q400 236 800 262T1600 250V400H0Z',G4,0)+[80,700,860].map((x,i)=>palm(x,266,.8+(i%2)*.3,G4)).join('')+dry(400,390,1.05,G5)+dry(1370,380,.95,G5)
  +vul(292,104,.72)+vul(494,62,.66)+vul(548,104,.7)+vul(1476,96,.66)+(()=>{const q=k.T/8;return vfly(640+q*600,100-Math.sin(q*3.1)*44,.62)})()
  +water(384,G4,G3,28)+rep(6,i=>p(`M${990+rnd(i)*50+((k.T+i)%3)*9} ${402+i*18}h${50+rnd(i,4)*60}`,'none',5,G1))+p('M0 376Q300 370 500 392T1000 384T1600 376V404Q1200 416 800 408T0 412Z',G5,0)+bricks(380,9,G4),
 gram:()=>r(0,0,1600,740,W,0)+rep(3,i=>p(`M${200+i*520+k.T*4} ${70+i*16}q40 -30 80 0q40 -24 80 0`,'none',5,G2))+p('M0 280Q500 250 900 276T1600 262V430H0Z',G1,0)+rep(7,i=>palm(90+i*240,284,.7+(i%3)*.2,G2))+hut(330,424,1.05)+hut(1290,424,1.12)+g('translate(860,250) scale(.8)',banana(0).replace(/translate\(0,300\)/g,'translate(0,300)'))+floor(424,G2)
  +p('M700 424V376H776V424ZM738 376V330M738 350q-24 -14 -20 -34M738 344q22 -12 20 -32',G1,5,G4)+pots(560,420,2)+rep(12,i=>p(`M${rnd(i,21)*1600} ${460+rnd(i,22)*230}l34 12l20 -10l26 16`,'none',4,G3)),
 bazaar:()=>r(0,0,1600,740,G1,0)+rep(6,i=>r(i*280-30,40+(i%3)*28,250,320,i%2?W:G2,5,G4)+[0,1].map(j=>r(i*280+20+j*100,80+(i%3)*28,46,62,G4,4,G3)).join(''))
  +[[40,'url(#str)'],[590,G3],[1140,'url(#str)']].map(([x,f],i)=>p(`M${x+14} 250V470M${x+406} 250V470`,'none',10,G4)+p(`M${x-20} 270L${x+30} 176H${x+390}L${x+440} 270Z`,f,6,G4)+rep(11,j=>p(`M${x-20+j*42} 270q21 ${30+k.sw*3} 42 0`,W,4,G4))).join('')
  +rep(12,i=>{const x=70+i*132,b=(i+k.T)%4?0:5;return c(x,346-rnd(i,4)*18-b,19,G3,0)+p(`M${x-32} 480V400Q${x} 340 ${x+32} 400V480Z`,G3,0)})+floor(446,G2)
  +[70,250,640,820,1190,1370].map((x,i)=>p(`M${x} 430Q${x+70} 500 ${x+140} 430Z`,G4,5,K)+rep(6,j=>i%2?c(x+22+j*20,422-(j%2)*12,14,W,4,G4):p(`M${x+22+j*20} 430q-16 -24 0 -40q16 16 0 40Z`,G2,4,G4))).join(''),
 kure:()=>r(0,0,1600,740,'url(#mat)',0)+p('M0 0H1600V46Q800 96 0 46Z','url(#straw)',6,G4)+[330,1270].map(x=>r(x-12,40,24,420,G4,4,K)).join('')+r(90,140,170,170,K,8,G4)+rep(4,i=>p(`M${122+i*34} 140V310`,'none',7,G4))+c(214,186,16,W,0)
  +r(1360,300,190,14,G4,4,K)+lamp(1450,296)+p('M560 60V120M560 120l-46 60h92ZM526 180Q560 224 594 180','none',5,G4)+p('M526 184Q560 236 594 184Z',G4,4,K)+floor(446,G3)
  +p('M420 470H1180L1240 560H360Z',G1,6,G4)+rep(9,i=>p(`M${440+i*84} 478l${-26+i*7} 76`,'none',4,G3))+r(440,430,190,46,W,5,G4,20)+pots(1330,440,2),
 rosui:()=>r(0,0,1600,740,'url(#matn)',0)+p('M0 0H1600V40Q800 96 0 40Z',G4,6,K)+[260,1340].map(x=>r(x-12,36,24,420,G4,4,K)).join('')+c(800,400,230+(k.T%2)*14,'#444',0)+floor(446,G5)
  +p('M640 470Q640 392 720 388H880Q960 392 960 470Z',G3,6,K)+p('M744 470Q748 420 800 418Q852 420 856 470Z',K,4)+rep(3,i=>{const h=[34,52,40,58][(k.T+i)%4];return p(`M${762+i*28} 468Q${754+i*28} ${456-h*.4} ${776+i*28} ${468-h}Q${796+i*28} ${456-h*.4} ${790+i*28} 468Z`,i%2?W:G2,0)})
  +g('translate(800,350)',p('M-62 -20Q-76 40 0 44Q76 40 62 -20Z',G4,6,K)+e(0,-22,62,13,K,5))+rep(4,i=>{const q=(k.T+i*2)%4;return c(790+((i+k.T)%3)*14,300-q*34-i*8,10+q*5,G3,0)})
  +pots(420,450,3)+pots(1190,450,2)+p('M560 60V130M520 190L560 130L600 190','none',5,G3)+p('M516 188Q560 246 604 188Z',G3,5,K)+r(1000,240,220,12,G3,0)+[1030,1090,1150].map((x,i)=>p(`M${x} 240V${206-i%2*10}h36v${34+i%2*10}Z`,i%2?W:G2,4,K)).join('')+lamp(1190,234),
 uthan:empty=>r(0,0,1600,740,K,0)+stars(80,250)+moon(860,110,54)+p('M0 330Q400 296 900 326T1600 310V460H0Z',G5,0)+[640,760,1010].map((x,i)=>palm(x,330,.8+i*.15,G4)).join('')+hut(250,430,1.15,{n:1,lit:1})+hut(620,410,.62,{n:1})
  +floor(430,G4)+e(860,470,520,26,G3,0)+e(1180,470,190,32,G5,5,G3)+p(`M1090 ${466}h60M1180 478h80M1240 462h40`,'none',4,G4)
  +kathal(1400,440,1.15,G5,G3)+(empty?[]:[[1290,392],[1360,400],[1470,396]]).map(([x,y],i)=>c(x,y-20,21,K,0)+p(`M${x-34} ${y+58}Q${x-30} ${y} ${x} ${y}T${x+34} ${y+58}Z`,K,0)+((k.T+i)%4?p(`M${x-11} ${y-20}h6M${x+5} ${y-20}h6`,'none',6,W):'')).join(''),
 ghor:()=>r(0,0,1600,740,'url(#matn)',0)+p('M0 0H1600V40Q800 90 0 40Z',G4,6,K)+[300,1300].map(x=>r(x-12,36,24,420,K,4,G4)).join('')+r(660,90,280,210,K,10,G4)+stars(9,180,670,250)+moon(880,150,30)+rep(4,i=>p(`M${716+i*56} 90V300`,'none',8,G4))+p('M680 330L560 446H1040L920 330Z',G4,0)+floor(446,G5)
  +p('M300 480H1300L1380 600H220Z',G4,6,K)+rep(11,i=>p(`M${330+i*94} 490l${-34+i*7} 100`,'none',4,G3))+r(1390,310,170,12,G3,4,K)+lamp(1470,308)+pots(120,440,2)
});
BG.uthanf=()=>BG.uthan(1); // the same yard after the thugs have run away
Object.assign(MOVE,{khalcover:8,khalsanjh:8,khal:4,rosui:4});

/* ---------- things on the picture card ---------- */
const flame=(x,y,s)=>g(`translate(${x},${y}) scale(${s})`,p('M-40 50C-70 0 -20 -20 -26 -70C10 -50 20 -20 18 -6C34 -14 34 -34 30 -44C66 -4 60 40 36 52Z',W,6)+p('M-14 52C-30 24 0 14 0 -14C22 14 26 36 14 52Z',G3,4));
Object.assign(PROP,{
 salti:()=>rep(4,i=>p(`M${-120+i*66} ${72+i%2*12}h44`,'none',5,G3))+boat(0,20,250,G3,K)+p('M-70 24L-100 -96','none',7)+p('M-60 20h120','none',5,G4),
 khor:()=>[-52,52].map(x=>g(`translate(${x},6)`,p('M-40 78Q-20 0 -46 -76H46Q20 0 40 78Z','url(#straw)',6)+p('M-26 4H26M-26 -8H26','none',7))).join(''),
 kolke:()=>p('M-34 88L-18 10H18L34 88Z',G4,6)+p('M-46 10Q-56 -50 0 -52Q56 -50 46 10Z',G2,6)+[-24,0,24].map((x,i)=>c(x,-54-(i%2)*8,13,K,0)+c(x,-56-(i%2)*8,6,W,0)).join('')+rep(3,i=>p(`M${-26+i*26} -78q-12 -14 0 -26`,'none',5,G3)),
 chhagol:()=>p('M-70 -20Q-80 40 -60 40H50Q66 20 56 -24Q0 -40 -70 -20Z',W,6)+p('M-54 38V90M-34 40V90M30 40V90M48 36V90','none',9)+p('M50 -20L70 -70Q96 -78 112 -52L104 -40L84 -30L70 4Z',W,6)+p('M74 -70Q60 -104 36 -100M88 -74Q82 -108 60 -114','none',7)+c(88,-56,4,K,0)+p('M98 -40l-2 22','none',6)+p('M70 -62L48 -52','none',8)+p('M-70 -20l-18 -18','none',7)+p('M-40 -10q20 16 40 4',G3,0),
 shokun:()=>p('M-120 74Q0 54 120 70M40 66L84 20','none',13,G4)+g('translate(-10,58) scale(1.7)',p('M-6 0Q-34 -20 -22 -56Q-6 -80 14 -62Q26 -30 8 0Z',G5,4)+p('M4 -58Q8 -84 26 -80','none',9,G3)+c(28,-80,9,W,3)+c(30,-81,2.5,K,0)+p('M36 -82l16 8l-14 4Z',K,2)+p('M-16 -44Q-8 -20 -12 -4M-4 -50Q4 -26 0 -4','none',3,G3)+p('M-10 0L-20 18','none',8)),
 bori:()=>e(0,34,120,46,G2,6)+e(0,26,104,34,W,4)+rep(16,i=>{const a=i*2.4,q=18+i*4.6;return p(`M${Math.cos(a)*q*1.1-11} ${26+Math.sin(a)*q*.32+4}q11 -26 22 0Z`,i%3?G1:G3,4)}),
 taka:()=>[[-50,30,46],[44,36,46],[0,-30,46],[86,-34,28]].map(([x,y,R])=>c(x,y,R,W,6)+c(x,y,R-11,G2,3)+p(`M${x-R*.3} ${y-R*.3}h${R*.6}M${x-R*.1} ${y-R*.3}v${R*.6}`,'none',5)).join(''),
 shobji:()=>p('M-104 10H104L78 90H-78Z','url(#mat)',6)+[[-60,-14],[-14,-26],[34,-12]].map(([x,y])=>c(x,y,28,G1,5)+p(`M${x} ${y-26}l8 -18`,'none',6)).join('')+p('M64 6C44 -40 76 -90 96 -84C108 -50 100 -10 84 6Z',G4,5)+p('M-92 6Q-116 -40 -96 -86M-84 6Q-80 -50 -60 -84','none',7,G3)+p('M-104 10H104','none',8),
 boti:()=>p('M-100 60H70L84 88H-112Z',G3,6)+p('M20 58C-14 -10 -10 -80 66 -110C86 -50 80 10 52 58Z',W,7)+p('M58 -84C64 -30 56 20 42 52','none',4,G3),
 katari:()=>g('rotate(38)',p('M-14 30L-10 104H14L14 30Z',K,5)+p('M-20 30L-36 -96Q20 -122 50 -76Q28 -46 26 30Z',W,7)+p('M36 -70Q16 -40 14 22','none',4,G3)),
 agun:()=>hut(0,84,.62)+flame(-50,-30,.8)+flame(16,-54,1)+flame(66,-20,.7),
 jol:()=>p('M-110 20Q-104 92 -30 94H40Q108 92 112 20Z',G2,6)+e(0,20,111,20,W,6)+p('M-60 20q30 -14 60 2q24 10 50 -4','none',5,G3)+g('translate(-44,-62) rotate(58) scale(.8)',p('M-44 -14Q-56 34 0 38Q56 34 44 -14Q30 -30 24 -34H-24Q-30 -30 -44 -14Z',G4,6))+p('M-4 -40Q14 -20 12 16','none',9,G3)
});

/* ========== বিলাসী ========== */
HF.gerua=HF.pagri.split(G4).join(G3).split(G2).join(W);
HB.jota=p('M-62 -20C-80 -80 80 -80 62 -20L78 96Q60 112 46 90L-46 90Q-60 112 -78 96Z',K);HF.jota=HF.back;
const mala=p('M-50 6Q-58 150 0 190Q58 150 50 6','none',13).replace('stroke-width="13"','stroke-width="15" stroke-dasharray="1 17"')+p('M-36 10Q-40 90 0 112Q40 90 36 10','none',7,G4);
BODY.sapure=()=>p(SH,G2)+arms()+p('M-34 -8Q0 30 34 -8','none',5)+p('M34 -4C84 8 108 24 116 58L122 160C40 210 -60 260 -132 330L-126 250C-40 190 30 110 34 -4Z',G4,5)+mala;
BODY.rogi=()=>p(SH,W)+arms(G3)+p('M-46 64Q-20 78 -4 64M46 64Q20 78 4 64M-44 100Q-20 112 -6 102M44 100Q20 112 6 102M-42 126Q-20 138 -6 128M42 126Q20 138 6 128M-40 152Q-20 162 -6 154M40 152Q20 162 6 154','none',4,G4)+p('M-136 210Q-60 176 0 200T136 206V480H-140Z',G1,6)+p('M-60 210Q-70 330 -50 470M40 206Q60 320 44 470','none',4,G3);
const hollow=p('M-46 24Q-34 34 -36 50M46 24Q34 34 36 50M-36 16Q-25 22 -14 16M36 16Q25 22 14 16','none',4,G3)+rep(11,i=>c(-32+i*6.4,60-Math.abs(i-5)*3,2,G4,0));
const punti=p('M-32 10Q0 66 32 10','none',9).replace('stroke-width="9"','stroke-width="11" stroke-dasharray="1 13"');
BODY.bilasi=()=>BODY.sari({sari:G2,border:K})+punti;
Object.assign(LOOK,{
 nera:{hair:'part',body:'punjabi'}, chhele:{hair:'curly',body:'shirt',s:.94,dy:20},
 mrit:{hair:'back',mus:'thin',body:'fotua'}, mritrogi:{hair:'curly',mus:'thin',body:'rogi',wide:.86,over:hollow},
 sapure:{hair:'jota',mus:'thick',body:'sapure',over:beard(K,122)+HF.gerua},
 bilasi:{hair:'braid',body:'bilasi',lash:1},
 khura:{hair:'grey',mus:'grey',body:'punjabi',shawl:1,age:1,wide:1.1},
 malo:{hair:'jota',mus:'grey',body:'sapure',age:1,over:beard(G2,116)+HF.pagri},
 bhabi:{hair:'braid',body:'than',veil:1}, boudi:{same:'bhabi'},
 chhotobabu:{hair:'slick',mus:'thick',body:'punjabi',shawl:2,wide:1.1}, bamun:{same:'babathakur'},
 graambashi:{hair:'bald',mus:'thick',body:'gamcha',wide:1.1}, graambuli:{same:'kanurma'},
 ojha:{hair:'jota',mus:'thick',body:'khali',over:beard(G4,112)+p('M-20 -40H20M-20 -32H20','none',4,G3)}, ojha2:{hair:'pagriw',mus:'grey',body:'sapure',age:1}});

const tree=(x,y,s,f,o,fruit)=>g(`translate(${x},${y}) scale(${s})`,p('M-24 0Q-10 -110 -26 -200H30Q14 -110 30 0Z',f,5,o)+[[-86,-230,82],[70,-250,96],[-8,-310,92],[128,-200,62],[-144,-190,56]].map(([a,b,R])=>c(a+k.sw*2,b,R,f,0)).join('')+(fruit?rep(9,i=>e(-130+i*32,-170-rnd(i,31)*120,9,13,fruit,3,o)):''));
const brick=(x,y,w,h,f,o)=>r(x,y,w,h,f,6,o)+rep(Math.floor(h/26),j=>rep(Math.floor(w/70),i=>rnd(i+j*9,41)>.55?p(`M${x+12+i*70+(j%2)*30} ${y+20+j*26}h${Math.min(34,w-60)}`,'none',4,o):''));
const ruin=(x,y,s,n,lit)=>g(`translate(${x},${y}) scale(${s})`,p('M-230 0V-190L-196 -214L-170 -190L-120 -236L-60 -220L-30 -250L40 -240L90 -262L150 -226L190 -240L230 -196V0Z',n?G5:G2,6,n?G4:G4)+[-160,120].map(X=>r(X-26,-150,58,74,n?K:G4,5,G4)+p(`M${X+3} -150v74`,'none',4,n?G4:G3)).join('')+p('M-46 0V-120Q0 -168 46 -120V0Z',lit?W:n?K:G4,6,G4)+p('M-200 -110l30 24l-14 26M190 -170l-30 30l16 24M-90 -200l20 30','none',4,n?G4:G3)+rep(6,i=>p(`M${-228+i*8} ${-60+i*12}q-20 -26 -4 -50`,'none',4,n?G4:G3)));
const basket=(x,y,s)=>g(`translate(${x},${y}) scale(${s})`,p('M-54 0Q-64 50 -44 60H44Q64 50 54 0Z','url(#mat)',5,G4)+p('M-60 2Q0 -50 60 2Z','url(#mat)',5,G4)+c(0,-28,6,G4,0));
const cobra=(x,y,s,f=K,m=W)=>{const d=k.sw*4;return g(`translate(${x},${y}) scale(${s})`,e(-4,70,88,20,f,5,m)+e(-10,50,62,17,f,5,m)+p(`M-14 48C-44 20 ${-6+d} 10 ${-4+d} -14H${32+d}C${36+d} 16 14 30 28 50Z`,f,4,m)
 +p(`M${14+d} -100C${-14+d} -100 ${-56+d} -66 ${-48+d} -34C${-42+d} -10 ${-12+d} 0 ${-4+d} 10H${32+d}C${40+d} 0 ${70+d} -10 ${76+d} -34C${84+d} -66 ${42+d} -100 ${14+d} -100Z`,f,5,m)+c(1+d,-76,6,m,0)+c(27+d,-76,6,m,0)
 +p(`M${-22+d} -38a13 13 0 1 0 14 -12M${50+d} -38a13 13 0 1 1 -14 -12M${-2+d} -22H${30+d}M${2+d} -10H${26+d}`,'none',5,m)+((k.T%4)<2?p(`M${14+d} -60v18l-7 9M${14+d} -42l7 9`,'none',4,m):''))};
Object.assign(BG,{
 metho:()=>r(0,0,1600,740,G1,0)+c(1300,110,50,W,5,G3)+rep(3,i=>p(`M${160+i*480+k.T*5} ${90+i*18}q40 -30 80 0q40 -24 80 0`,'none',5,G2))+p('M0 290Q400 262 800 286T1600 270V460H0Z',G2,0)+[80,260,1240,1420].map((x,i)=>tree(x,310,.62+(i%2)*.16,G3,G3,i%2?G1:0)).join('')+hut(620,300,.44)+[470,980].map(x=>palm(x,302,.9,G3)).join('')
  +floor(330,W)+rep(5,j=>rep(13,i=>p(`M${i*130+(j%2)*60} ${356+j*52+rnd(i+j,3)*16}q6 -22 0 -30M${i*130+(j%2)*60+12} ${356+j*52+rnd(i+j,3)*16}q-2 -18 8 -26`,'none',4,G3)))+p('M760 330Q700 420 420 740H1230Q960 440 840 330Z',G2,5,G3)+rep(9,i=>e(640+rnd(i,51)*330,410+i*34,26+i*3,7,G3,0)),
 bagandin:()=>r(0,0,1600,740,W,0)+p('M0 300H1600V460H0Z',G1,0)+[60,300,1130,1360].map((x,i)=>tree(x,330,.8,G1,G2)).join('')+ruin(780,400,1.05)+[[130,1.2],[1440,1.3]].map(([x,s])=>tree(x,440,s,G2,G4,G3)).join('')+tree(1130,420,.95,G2,G4,W)+floor(424,G2)+rep(16,i=>p(`M${rnd(i,61)*1600} ${450+rnd(i,62)*230}q6 -24 14 0`,'none',4,G4)),
 bagan:()=>r(0,0,1600,740,K,0)+stars(16,110)+ruin(1180,400,.62,1,1)+c(1180,370,70+(k.T%2)*8,'#444',0)+p('M1152 400V326Q1180 298 1208 326V400Z',W,0)+[[40,1.1],[330,1.25],[640,1.05],[900,1.2],[1450,1.3]].map(([x,s],i)=>tree(x,430,s,i%2?'#303030':G5,G4)).join('')+floor(424,G5)+p('M700 740Q820 560 1140 424H1230Q1120 580 1180 740Z',G4,0)+rep(5,i=>(k.T+i)%4?c(200+rnd(i,71)*1200,240+rnd(i,72)*150,4,W,0):''),
 bilasicover:()=>r(0,0,1600,740,K,0)+stars(70,240)+c(1290,235,150,'#d8d8d8',0)+[[60,1.05],[330,.85],[950,.8]].map(([x,s])=>tree(x,450,s,G5,G4)).join('')+ruin(640,450,.95,1,1)+c(640,390,90+(k.T%2)*10,'#4a4a4a',0)+p('M596 450V336Q640 290 684 336V450Z',W,0)
  +p('M618 450Q614 386 630 376Q624 344 640 342Q656 344 650 376Q668 386 664 450Z',K,0)+p('M656 386L684 376','none',7,K)+floor(450,G5)+cobra(1290,300,1.7,K,G3)+p('M1120 452H1480','none',8,G4)+p('M596 740Q600 560 604 450H676Q690 560 740 740Z',G4,0)+rep(5,i=>(k.T>>1)+i&1?c(380+rnd(i,71)*800,280+rnd(i,72)*130,4,W,0):''),
 poro:()=>r(0,0,1600,740,G4,0)+rep(12,j=>rep(12,i=>rnd(i*7+j,81)>.5?p(`M${20+i*140+(j%2)*60} ${26+j*38}h64v20h-64Z`,'none',4,'#4a4a4a'):''))+p('M260 0l-24 80l34 60l-26 90M1060 0l20 60l-30 40','none',6,G5)+r(90,90,180,220,K,8,G5)+stars(8,150,100,160)+p('M180 90V310','none',6,G5)
  +c(560,250,150+(k.T%2)*12,'#8a8a8a',0)+c(560,250,90,'#b4b4b4',0)+r(500,300,120,14,G5,4,K)+lamp(560,296)+floor(446,G5)+r(860,400,680,40,W,5,K)+r(900,350,150,54,W,5,K,24)+r(840,436,720,26,G3,5,K)+p('M880 462V640M1520 462V640','none',18,G5)+p('M1100 402q20 20 10 38M1300 402q-20 20 -8 38','none',4,G3),
 baranda:()=>r(0,0,1600,740,G2,0)+brick(0,70,1600,380,G2,G3)+p('M0 0H1600V60L1420 84L1300 56L900 76L700 52L300 80L0 60Z',G4,5,G5)+r(640,130,220,320,G4,8,K)+p('M750 130V450','none',6,K)+rep(5,i=>e(690+i*30,290+Math.abs(i-2)*-8+16,12,7,'none',5,W))+r(1050,150,150,140,K,7,G4)+rep(3,i=>p(`M${1088+i*38} 150v140`,'none',6,G4))
  +[250,1370].map((x,i)=>p(`M${x-40} 450V${i?70:120}L${x-10} ${i?60:92}L${x+20} ${i?74:130}L${x+40} ${i?60:110}V450Z`,W,6,G4)+p(`M${x-10} 200l16 50l-14 60`,'none',4,G3)).join('')+floor(446,G3)+p('M430 476Q434 410 490 408Q546 410 550 476Z',G4,5,K)+p('M470 474Q490 430 510 474Z',W,3,K)+smoke2(490,396),
 dalan:()=>r(0,0,1600,740,G5,0)+rep(16,i=>p(`M${i*104} 0V446`,'none',4,'#333'))+r(110,80,220,250,K,9,G4)+stars(9,200,120,200)+p('M220 80V330M110 205H330','none',6,G4)+r(1330,240,120,206,G4,5,K)+r(1300,226,180,18,G3,4,K)+lamp(1390,224)+floor(446,G4)+r(520,400,560,30,G3,5,K)+r(500,300,24,240,G3,5,K)+r(1076,340,24,200,G3,5,K)+p('M530 402Q540 352 600 350Q640 330 690 356Q860 360 1000 378L1064 402Z',W,5,G3),
 malo:()=>r(0,0,1600,740,W,0)+p('M0 290Q400 262 900 286T1600 270V440H0Z',G1,0)+[70,560,1500].map((x,i)=>palm(x,300,1+(i%2)*.2,G2)).join('')+[250,1000].map(x=>tree(x,330,.7,G1,G2)).join('')+hut(1240,436,1.3)+hut(420,410,.8)+floor(424,G2)+e(760,470,190,34,W,5,G4)+ripple(456,484,5,G3).replace(/M(\d+)/g,(m,x)=>'M'+(620+x%240))+basket(1010,436,.95)+basket(100,440,1.1)+p('M640 424V180','none',9,G4)+p(`M640 184L${730+k.sw*8} 206L640 236Z`,G4,4,K),
 malosondha:()=>r(0,0,1600,740,G3,0)+r(0,190,1600,110,G2,0)+c(420,280,64,W,0)+p('M0 290Q400 262 900 286T1600 270V440H0Z',G4,0)+[70,1500].map(x=>palm(x,300,1.1,G5)).join('')+hut(1130,436,1.35,{n:1})+floor(424,G5)+basket(800,440,1)+c(700,470,20,G4,0)+p('M600 424V190','none',9,K)+p(`M600 194L${690+k.sw*5} 214L600 240Z`,K,4,K),
 goyala:()=>r(0,0,1600,740,G2,0)+rep(20,i=>p(`M${rnd(i,91)*1600} ${60+rnd(i,92)*350}q30 -10 60 0`,'none',4,'#bdbdbd'))+p('M0 0H1600V46Q800 100 0 46Z','url(#straw)',6,G4)+[380,1220].map(x=>r(x-12,44,24,410,G4,4,K)).join('')+r(60,130,250,316,W,7,G4)+p('M64 330H306',"none",4,G3)+p('M110 446V330Q104 270 170 268H280V446Z',G3,5,G4)+p('M150 276Q104 262 100 220Q118 200 150 212Q178 200 186 224Q188 262 160 278Z',W,5,G4)+p('M108 212Q86 196 96 176M178 212Q200 196 190 176','none',7,G4)+c(128,232,4,K,0)+c(158,232,4,K,0)
  +pots(1420,440,3)+pots(1310,446,2)+r(640,150,220,130,G4,6,G4)+rep(5,i=>p(`M${676+i*37} 150v130`,'none',6,G2))+floor(446,G3)+e(800,482,120,24,K,6,G4)+p('M660 480q20 -40 60 -20M890 470q40 -30 70 12','none',14,G4)+p('M960 500L1080 420M1070 408l28 26','none',10,G4)
});
function smoke2(x,y){return rep(3,i=>{const q=(k.T+i*1.3)%4;return c(x-q*8+i*3,y-q*26,9+q*5,W,0)})}
Object.assign(MOVE,{bilasicover:8});
Object.assign(PROP,{
 boi:()=>g('rotate(-8)',r(-90,30,180,34,G4,6)+r(-80,-6,170,34,W,6)+r(-94,-44,176,36,G3,6)+p('M-60 -26h70M-50 12h60','none',5,W)+p('M70 -44l20 12l-14 14l18 10','none',6)),
 fol:()=>g('translate(-66,14)',p('M0 -40C46 -50 60 20 14 52C-30 70 -60 20 -34 -16Q-20 -38 0 -40Z',G2,6)+p('M0 -40Q4 -64 22 -70','none',6)+p('M8 -58Q40 -90 62 -66Q36 -46 8 -58Z',G4,4))+g('translate(62,10)',e(0,14,42,58,G3,6)+rep(16,i=>c(-26+(i%4)*17,-26+Math.floor(i/4)*26,4,K,0))+p('M0 -44V-76','none',9)+p('M0 -60Q-40 -90 -50 -56Q-24 -44 0 -60Z',G4,4)),
 mishti:()=>p('M-104 30H104L74 84H-74Z',G3,6)+[[-60,8],[-10,6],[42,8],[-34,-30],[18,-32]].map(([x,y])=>c(x,y,27,W,6)+p(`M${x-10} ${y-10}q10 -8 18 0`,'none',4,G3)).join(''),
 phul:()=>p('M-34 -4H34Q26 30 40 60Q44 92 0 94Q-44 92 -40 60Q-26 30 -34 -4Z',G2,6)+p('M-6 -4Q-10 -60 -56 -58M4 -4Q10 -80 50 -70Q76 -62 74 -34M0 -4Q0 -70 -8 -92','none',6,G4)+[[-60,-48],[74,-22],[-10,-96]].map(([x,y])=>rep(5,i=>g(`translate(${x},${y}) rotate(${i*72+20})`,e(0,-13,8,15,W,4)))+c(x,y,7,G4,0)).join('')+p('M-90 86q10 -14 22 0M70 88q10 -14 20 0','none',6,G3),
 prodip:()=>c(0,-20,74+(k.T%2)*6,G1,0)+p('M-14 16Q-22 -30 2 -66Q26 -30 14 16Z',W,6)+p('M-100 14Q-70 84 0 84T100 14Q40 34 0 28T-100 14Z',G3,7),
 bhat:()=>e(0,46,118,40,G2,6)+p('M-84 38Q-70 -46 0 -50Q70 -46 84 38Q0 66 -84 38Z',W,6)+rep(18,i=>p(`M${-58+rnd(i,93)*110} ${-24+rnd(i,94)*52}l8 5`,'none',4,G3))+rep(2,i=>p(`M${-20+i*40} -64q-12 -14 0 -26`,'none',5,G3)),
 ruti:()=>e(0,56,114,34,G3,6)+[44,28,12,-4].map((y,i)=>e((i%2)*8-4,y,88,26,W,5)).join('')+rep(6,i=>c(-50+i*20,-8+(i%2)*8,5,G2,0)),
 shikol:()=>r(-126,-100,120,200,G2,6)+r(6,-100,120,200,G2,6)+c(-46,0,14,'none',8)+c(50,0,14,'none',8)+[-30,-6,18,40].map((x,i)=>e(x+2,i%2?14:18,17,10,'none',7)).join(''),
 gelash:()=>p('M-50 -76H50L36 86H-36Z',G2,7)+e(0,-76,50,14,W,6)+p('M-24 -48L-16 64','none',9,W)+p('M66 -60l24 -12M70 -30h28M-66 -60l-24 -12M-70 -30h-28','none',5,G3),
 gokhra:()=>cobra(0,14,1.12),
 maduli:()=>p('M-120 -40Q0 40 120 -40','none',7)+r(-54,-16,108,46,G3,7,K,18)+p('M-30 -16V30M30 -16V30','none',5)+p('M-20 -16Q0 -34 20 -16','none',6)+rep(4,i=>c(-100+i*(i>1?66:22)+(i>1?0:0),-32+(i%2)*10,7,W,4)),
 lohashik:()=>p('M-110 80L60 -50','none',13,G4)+p('M34 -30L84 -68','none',17)+p('M38 -34L82 -66','none',7,W)+rep(4,i=>p(`M${60+i*16} ${-86-(i%2)*8}q-8 -10 0 -20`,'none',5,G3))+flame(70,30,.6),
 kagoj:()=>g('rotate(-16) translate(-50,-10)',p('M-46 -40L30 -46L40 -6L46 40L-20 34L-40 44Z',W,6)+p('M-26 -16H18M-22 6H22','none',4,G3))+g('rotate(20) translate(56,0)',p('M-34 -36L36 -30L30 6L40 38L-10 30L-36 40Z',W,6)+p('M-14 -10H16M-14 10H10','none',4,G3)),
 dolil:()=>r(-80,-98,160,190,W,7)+p('M-52 -66H52M-52 -40H52M-52 -14H30M-52 12H40','none',6,G3)+c(40,56,23,G3,5)+p('M30 74l-8 26l16 -10l14 12l0 -28','none',5)+p('M-56 62q20 -24 30 0t30 -4','none',5),
 hati:()=>g('translate(-26,-6)',p('M-78 60V-10Q-84 -76 -10 -80Q40 -84 54 -50Q90 -50 88 -10Q86 40 70 62Q92 70 98 50','none',14)+p('M-78 60V-10Q-84 -76 -10 -80Q40 -84 54 -50Q90 -50 88 -10L70 20L44 10V60H18V24H-30V60Z',G3,6)+p('M60 10Q70 60 112 44M66 2Q90 40 120 20','none',8)+c(66,-24,5,K,0)+rep(7,i=>p(`M${-66+i*18} ${-40-(i%2)*14}l-4 22`,'none',5,G4)))+g('translate(86,86)',e(0,0,20,10,K)+p('M18 -4q14 -14 24 -10M18 0q16 -4 26 4M-10 8l-8 10M2 9l0 11M12 8l8 10','none',4))
});
A.place={hut,tree,kathal,ripple,water,boat,lamp,moon,straw,basket}; // for the other rural art files
})();
