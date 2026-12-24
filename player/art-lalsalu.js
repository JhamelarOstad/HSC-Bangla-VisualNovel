/* লালসালু: its people, places and things. Load after art.js and art-village.js (it uses the mat and straw patterns).
   Same rules as art.js: scene box 1600 x 740, T = frame number, sw = -1/0/1 swing. */
(()=>{
const A=window.ART,k=A.kit,{LOOK,BG,PROP,MOVE,BODY,HF,HB,SH,K,W,G1,G2,G3,G4,G5,p,r,c,e,g,rep,rnd,arms,stars,palm,floor}=k;
A.defs=A.defs.replace('</defs>',`<pattern id="dhan" width="26" height="40" patternUnits="userSpaceOnUse"><rect width="26" height="40" fill="${G2}"/><path d="M6 40Q4 20 10 4M18 40Q20 22 14 12M10 4l-5 8M14 12l7 6" stroke="${G4}" stroke-width="3" fill="none"/></pattern>
<pattern id="pakadhan" width="26" height="40" patternUnits="userSpaceOnUse"><rect width="26" height="40" fill="${W}"/><path d="M6 40Q4 20 10 4M18 40Q20 22 14 12M10 4l-5 8M14 12l7 6" stroke="${G3}" stroke-width="3" fill="none"/></pattern>
<pattern id="bnsh" width="40" height="120" patternUnits="userSpaceOnUse"><rect width="40" height="120" fill="${G4}"/><path d="M8 0V120M28 0V120" stroke="${G2}" stroke-width="10"/><path d="M2 40H14M22 80H34" stroke="${G5}" stroke-width="4"/></pattern></defs>`);

/* ---------- people ---------- */
// round cap; thin beards are a few loose hairs, full ones a filled shape
const tupi=p('M-57 -26Q-60 -78 0 -84Q60 -78 57 -26Q0 -44 -57 -26Z',W,5)+p('M-56 -34Q0 -54 56 -34','none',4,G3)+rep(5,i=>c(-32+i*16,-58-Math.sin(i/4*3.14)*8,2.5,G3,0));
const thin=rep(7,i=>p(`M${-24+i*8} ${66+4*Math.sin(i/6*3.14)}q${(i-3)*2} 14 ${(i-3)*1.5} ${22+rnd(i,7)*14}`,'none',3));
const beard=(f,l)=>p(`M-54 20Q-50 ${l-14} 0 ${l}Q50 ${l-14} 54 20Q34 50 20 48Q0 34 -20 48Q-34 50 -54 20Z`,f,4)+p('M-12 48Q0 54 12 48','none',4);
const sunk=p('M-42 16Q-25 26 -10 16M42 16Q25 26 10 16','none',4,G3)+p('M-44 30Q-32 38 -36 52M44 30Q32 38 36 52','none',4,G3);
const khilal=p('M-24 10Q-20 96 6 118Q22 80 26 10','none',4,G4)+p('M6 116l-5 34l10 0Z',G4,4);
BODY.majid=()=>BODY.punjabi({})+khilal;
BODY.chador=()=>BODY.punjabi({shawl:1});
Object.assign(LOOK,{
 majid:{hair:'back',body:'majid',wide:.88,age:1,over:sunk+thin+tupi},
 moulvi:{hair:'back',body:'chador',wide:.86,over:sunk+thin+tupi},
 hujur:{hair:'grey',body:'chador',age:1,over:beard(G2,112)+tupi},
 talib:{hair:'back',body:'punjabi',wide:.84,over:sunk+thin+tupi},
 talib2:{hair:'bald',body:'khali',s:.7,dy:112,over:tupi},
 jatri:{hair:'pagriw',body:'shirt'}, jatri2:{hair:'grey',mus:'grey',body:'coat2'},
 shikari:{hair:'helmet',body:'uniform',light:1},
 taher:{hair:'curly',body:'khali'}, kader:{hair:'kodom',body:'khali',wide:.94},
 khalek:{hair:'back',body:'punjabi',shawl:2,wide:1.2,over:beard(K,104)+tupi},
 rehan:{hair:'grey',body:'punjabi',age:1,over:beard(G3,100)},
 kalu:{hair:'kodom',mus:'thick',body:'gamcha',wide:1.14}, chashi:{hair:'curly',body:'gamcha',wide:1.06,over:beard(K,84)},
 solemon:{hair:'bald',body:'chador',age:1,wide:.84,over:sunk+beard(W,118)},
 rahima:{hair:'braid',body:'sari',sari:G1,border:K,veil:1,lash:1,wide:1.2},
 bhokto:{hair:'bun',body:'sari',sari:G2,border:G4,veil:1,lash:1}, bhokto2:{hair:'grey',body:'gamcha',age:1,over:beard(G2,98)},
 hasu:{hair:'braid',body:'sari',sari:W,border:G3,veil:1,lash:1,wide:.92},
 bap:{hair:'grey',body:'gamcha',age:1,wide:.8,s:1.07,dy:-6,over:sunk+beard(W,112)}, buri:{hair:'bun',body:'than',veil:1,age:1,wide:.84,s:.8,dy:68,over:sunk+p('M-22 -34Q0 -40 22 -34','none',3,G3)},
 dudu:{hair:'grey',body:'gamcha',age:1,wide:.94,over:beard(G3,90)}, chhele:{hair:'kodom',body:'khali',s:.62,dy:146}});
const noTip=c(0,-32,6,W,0);for(const i of['rahima','bhokto','hasu'])LOOK[i].over=noTip; // no tip on the forehead: these are Muslim women

/* ---------- places ---------- */
const hut=(x,y,s,n)=>g(`translate(${x},${y}) scale(${s})`,p('M-150 0V-120H150V0Z',n?'url(#matn)':'url(#mat)',5,G4)+r(-34,-104,68,104,n?K:G4,5,G4)+p('M-196 -100Q-150 -190 -110 -224H110Q150 -190 196 -100Q0 -120 -196 -100Z',n?G4:'url(#straw)',6,n?G5:G4)+p('M-190 -6H190V16H-190Z',n?G5:G3,4,G4));
const tree=(x,y,s,f,o)=>g(`translate(${x},${y}) scale(${s})`,p('M-24 0Q-10 -110 -26 -200H30Q14 -110 30 0Z',f,5,o)+[[-86,-230,82],[70,-250,96],[-8,-310,92],[128,-200,62],[-144,-190,56]].map(([a,b,R])=>c(a+k.sw*2,b,R,f,0)).join(''));
const cloud=(n,y,f)=>rep(n,i=>p(`M${120+i*520+k.T*5} ${y+i*18}q40 -30 80 0q40 -24 80 0`,'none',5,f));
const candle=(x,y,s=1)=>{const h=[24,30,22,28][(k.T+x)%4];return g(`translate(${x},${y}) scale(${s})`,r(-6,-34,12,34,W,3,G4)+p(`M-7 -36Q-9 ${-36-h*.6} ${(k.T%2)*3-1} ${-38-h}Q9 ${-36-h*.6} 7 -36Z`,W,3,G3))};
const agor=(x,y)=>p(`M${x} ${y}L${x+8} ${y-54}`,'none',4,G4)+rep(3,i=>{const q=(k.T+i*1.4)%4;return c(x+10+Math.sin(q*2+i)*9,y-62-q*24,5+q*3,G2,0)});
// the grave under its frilled cloth, arched like the back of a fish; v = visible cloth tone
const grave=(x,y,s,f=G4)=>g(`translate(${x},${y}) scale(${s})`,r(-300,-24,600,60,G2,6,G4)+rep(12,i=>p(`M${-300+i*50} -24V36`,'none',3,G3))+p('M-290 0Q-250 -150 0 -172Q250 -150 290 0Z',f,7,K)+p('M-250 -34Q-190 -122 0 -140Q190 -122 250 -34','none',4,G3)+rep(6,i=>p(`M${-190+i*76} ${-112-Math.sin((i+.5)/6*3.14)*34}V-8`,'none',3,G5))
 +rep(15,i=>p(`M${-292+i*39} -6q19 ${34+k.sw*(i%2?4:-4)} 38 0Z`,W,4,K)));
const boat=(x,y,w,f)=>p(`M${x-w/2} ${y-26}Q${x-w/2+50} ${y+40} ${x-w/2+110} ${y+42}H${x+w/2-110}Q${x+w/2-50} ${y+40} ${x+w/2} ${y-26}Q${x+w/2-70} ${y} ${x} ${y}T${x-w/2} ${y-26}Z`,f,6,K);
const ears=(y,n,s,f=G4,x0=0,w=1600)=>rep(n,i=>{const x=x0+(i+rnd(i,5)*.6)*w/n,h=(70+rnd(i,6)*50)*s;return p(`M${x} ${y}Q${x-4} ${y-h*.6} ${x+8+k.sw*2} ${y-h}q14 4 18 22`,'none',5,f)+rep(3,j=>e(x+14+j*6+k.sw*2,y-h+6+j*8,4,7,f,0))});
const fur=(y,n,f)=>rep(n,i=>p(`M${800+(i-n/2+.5)*70} ${y}L${800+(i-n/2+.5)*300} 740`,'none',5,f));
const field=(top,f)=>p(`M0 ${top}Q400 ${top-14} 800 ${top}T1600 ${top-8}V740H0Z`,f,5,G4);
const wall=()=>r(0,0,1600,740,'url(#mat)',0)+p('M0 0H1600V46Q800 96 0 46Z','url(#straw)',6,G4);
const folk=(y,n,f,o)=>rep(n,i=>{const x=70+i*1460/(n-1),b=(i+k.T)%5?0:4;return p(`M${x-46} 740V${y+66}Q${x} ${y+6} ${x+46} ${y+66}V740Z`,f,4,o)+c(x,y+b,26,f,4,o)+p(`M${x-25} ${y-4+b}Q${x} ${y-46+b} ${x+25} ${y-4+b}Z`,W,4,o)});
Object.assign(BG,{
 // cover: the cloth-covered grave at night, thin roots spreading from it under the village
 salucover:()=>r(0,0,1600,740,K,0)+stars(80,300)+c(1330,130,54,W,0)+c(1352,118,48,K,0)+p('M0 430Q400 400 800 424T1600 410V500H0Z',G5,0)+hut(150,436,.5,1)+hut(1440,430,.56,1)+hut(1200,424,.38,1)+[330,1080].map(x=>palm(x,430,1.05,G5)).join('')
  +r(0,466,1600,274,'#1e1e1e',0)+p('M0 466H1600','none',6,G4)+c(800,380,250+(k.T%2)*12,'#2c2c2c',0)+grave(800,452,.92,G4)+candle(500,470,1.3)+candle(1100,470,1.3)+agor(560,470)
  +p('M800 492V740M760 492Q700 560 520 580T180 700M720 566Q640 640 560 740M840 492Q900 560 1080 584T1430 690M890 560Q960 650 1050 740M520 580Q400 570 300 610M1080 584Q1200 580 1290 620','none',9,G4),
 morardesh:()=>r(0,0,1600,740,G2,0)+cloud(3,80,G3)+c(1200,130,48,W,4,G3)+p('M0 300Q500 280 900 296T1600 284V400H0Z',G3,0)+r(0,318,1600,70,W,0)+rep(12,i=>p(`M${(rnd(i,3)*1700+k.T*20)%1700-50} ${330+rnd(i,4)*48}h${40+rnd(i,5)*60}`,'none',4,G2))
  +field(384,G1)+p('M0 388L60 404L120 392L200 414L300 396L420 418L560 398L700 412L860 394L1000 414L1180 396L1360 414L1600 392','none',9,G4)+rep(14,i=>{const x=rnd(i,14)*1600,y=450+rnd(i,15)*240;return p(`M${x} ${y}l40 16l20 -14l36 22M${x+40} ${y+16}l-6 30`,'none',4,G3)})
  +hut(300,470,.86)+hut(1320,462,.8)+rep(11,i=>{const x=((i*150+k.T*14)%1650)-20,b=(i+k.T)%2*4;return c(x,404-b,12,G4,0)+p(`M${x-16} 460V${430-b}Q${x} ${404-b} ${x+16} ${430-b}V460M${x-8} 460l-8 20M${x+8} 460l10 18`,G4,4,G4)}),
 relrat:()=>BG.stnight()+rep(13,i=>{const d=i%2?1:-1,x=((rnd(i,3)*1700+d*k.T*46)%1700+1700)%1700-50,y=350+rnd(i,4)*46,b=(i+k.T)%2*7;return c(x,y-b,17,'#777',0)+p(`M${x-24} ${y+92}V${y+42}Q${x} ${y} ${x+24} ${y+42}V${y+92}Z`,'#777',0)+p(`M${x-10} ${y+88}l${-d*18} 44M${x+10} ${y+88}l${d*20} 40M${x+d*20} ${y+34}l${d*28} -18`,'none',10,'#777')}),
 moktobghor:()=>wall()+[330,1270].map(x=>r(x-12,40,24,420,G4,4,K)).join('')+p('M620 120H980V330H620Z',W,8,G4)+p('M622 290Q800 250 978 296V328H622Z',G2,0)+c(860,210,34,G1,4,G3)+palm(700,310,.8,G2)+floor(446,G3)+p('M200 470H1400L1500 640H100Z',G1,6,G4)+rep(13,i=>p(`M${240+i*90} 478l${-40+i*7} 150`,'none',4,G3))
  +[140,1460].map(x=>p(`M${x-60} 450L${x+60} 380M${x-60} 380L${x+60} 450`,'none',12,G4)+p(`M${x-70} 372Q${x-30} 350 ${x} 376Q${x+30} 350 ${x+70} 372`,W,5,G4)).join(''),
 shalbon:()=>r(0,0,1600,740,W,0)+p('M0 300Q300 150 560 250T1050 190T1600 270V460H0Z',G1,0)+rep(16,i=>r(i*104+rnd(i,2)*40,0,16,460,G2,0))+p('M640 440V300H960V440Z','url(#bnsh)',5,G4)+p('M600 306Q800 210 1000 306Z','url(#straw)',6,G4)+r(770,340,60,100,K,5,G4)+p('M800 254V210M788 214Q800 190 814 208','none',5,G4)
  +floor(434,G2)+[[60,50],[250,40],[430,46],[1120,44],[1330,52],[1540,48]].map(([x,w],i)=>r(x-w/2,-10,w,480+i%2*16,G3,5,G4)+rep(6,j=>p(`M${x-w/4+rnd(i+j,4)*w/2} ${j*80+10}v36`,'none',4,G4))).join('')+p(`M-20 0H1620V${60+k.sw*3}Q1500 110 1400 70T1160 84T900 60T640 90T380 64T160 96T-20 70Z`,G4,0)+rep(14,i=>p(`M${rnd(i,41)*1600} ${480+rnd(i,42)*220}q8 -30 0 -40m10 40q0 -20 12 -30`,'none',4,G4)),
 dhanbil:()=>r(0,0,1600,740,G1,0)+c(1240,110,46,W,5,G3)+p('M0 262Q400 246 800 258T1600 250V330H0Z',G2,0)+rep(6,i=>palm(100+i*290,264,.5+(i%2)*.2,G3))+r(0,286,1600,454,W,0)+p('M0 290H1600V372Q1200 360 800 374T0 366Z','url(#dhan)',4,G3)
  +g('translate(260,356) scale(.42)',boat(0,0,420,G4)+c(-110,-150,24,G4,0)+p('M-140 -4V-90Q-110 -140 -80 -90V-4Z',G4,0))+g('translate(1400,350) scale(.36)',boat(0,0,420,G4)+c(110,-150,24,G4,0)+p('M80 -4V-90Q110 -140 140 -90V-4Z',G4,0))
  +r(0,430,1600,310,G2,0)+ears(470,34,1,G3)+boat(800,520,1240,G4)+ears(740,26,1.6,G4),
 motiganj:()=>r(0,0,1600,740,G1,0)+c(300,120,46,W,5,G3)+p('M0 280Q400 262 800 276T1600 266V350H0Z',G2,0)+[90,330,1290,1520].map((x,i)=>tree(x,310,.5+(i%2)*.14,G3,G3)).join('')+hut(1130,306,.34)+p('M0 452Q300 392 800 386T1600 440V560H0Z',G3,6,G4)+p('M0 452Q300 392 800 386T1600 440','none',10,W)+rep(9,i=>p(`M${80+i*180} ${480-Math.sin((i+.5)/9*3.14)*44}q8 -20 0 -30`,'none',4,G4))
  +r(0,540,1600,200,G2,0)+ears(600,30,1,G3)+ears(740,26,1.7,G4),
 baparighor:()=>wall()+[250,1350].map(x=>r(x-13,40,26,420,G4,4,K)).join('')+r(70,130,120,170,K,7,G4)+rep(3,i=>p(`M${100+i*30} 130v170`,'none',6,G4))+r(690,80,220,150,W,7,G4)+p('M800 118V196M766 140Q800 100 834 140V196H766Z','none',6,G4)+r(1410,120,140,320,G3,6,G4)+p('M1410 230H1550M1410 340H1550','none',5,G4)
  +floor(430,G3)+folk(372,9,G2,G3)+p('M120 520H1480L1600 700H0Z',G1,6,G4)+rep(15,i=>p(`M${170+i*90} 528l${-60+i*9} 160`,'none',4,G3)),
 jongolkobor:()=>r(0,0,1600,740,G2,0)+r(0,0,520,460,'url(#bnsh)',0)+rep(11,i=>p(`M${20+i*48} ${60+rnd(i,2)*200}q40 -20 60 8q-34 6 -60 -8`,G3,3,G4))+[700,980,1290,1530].map((x,i)=>tree(x,440,1+(i%2)*.24,i%2?G4:'#7a7a7a',G5)).join('')+floor(424,G4)
  +e(1330,560,250,44,G3,6,G5)+rep(5,i=>p(`M${1180+i*60+k.T*4} ${546+i%3*14}h34`,'none',4,G4))
  +g('translate(800,440) rotate(-6)',p('M-250 20V-60Q-200 -120 -60 -124L-30 -96L20 -130Q190 -118 240 -40V20Z',G3,7,K)+rep(5,j=>rep(9,i=>rnd(i+j*10,8)>.3?r(-232+i*52+(j%2)*20,-86+j*22,42,18,[G2,G3,G4][Math.floor(rnd(i+j*9,9)*3)],3,G5):''))+p('M-60 20Q-70 -60 0 -66Q66 -60 60 20Z',K,6,K))
  +rep(18,i=>p(`M${430+i*46+rnd(i,3)*20} 476q${6+k.sw*2} -34 -4 -50m8 50q2 -24 16 -36`,'none',5,G5)),
 mazarnotun:()=>r(0,0,1600,740,G1,0)+cloud(2,60,G2)+[60,1540].map(x=>tree(x,400,1,G2,G3)).join('')+[330,1270].map(x=>r(x-14,110,28,340,W,5,G4)).join('')+p('M250 130L800 20L1350 130Z','url(#straw)',7,G4)+p('M300 132H1300','none',12,G4)+rep(24,i=>p(`M${310+i*41} 138l20 ${26+k.sw*3}l20 -${26+k.sw*3}Z`,i%2?W:G4,3,K))
  +floor(424,G2)+grave(800,412,1.02,G4)+[430,500,1100,1170].map((x,i)=>candle(x,452+i%2*14,1.2)).join('')+agor(560,470)+agor(1040,470),
 mazarraat:()=>r(0,0,1600,740,K,0)+stars(110,400)+p('M0 420Q500 400 900 414T1600 404V480H0Z',G5,0)+[1010,1190,1420].map((x,i)=>hut(x,418,.32+i%2*.08,1)).join('')+[930,1310,1540].map(x=>palm(x,414,.8,G5)).join('')+floor(430,'#303030')
  +r(-20,90,520,360,'url(#matn)',7,G4)+p('M-60 104H560L500 30H-60Z',G4,6,K)+c(230,330,190+(k.T%2)*10,'#565656',0)+r(70,180,320,266,'#707070',8,K)+g('translate(230,436) scale(.46)',grave(0,0,1,G4))+candle(110,440,1.2)+candle(356,440,1.2),
 majidbari:()=>r(0,0,1600,740,W,0)+cloud(3,70,G2)+p('M0 290Q500 262 900 286T1600 272V440H0Z',G1,0)+[560,1010].map(x=>palm(x,300,1,G2)).join('')+hut(250,430,1.2)+hut(1370,430,1.26)+hut(800,400,.7)+g('translate(1090,430)',p('M-60 0V-96Q0 -150 60 -96V0Z','url(#mat)',6,G4)+p('M-76 -92Q0 -180 76 -92Z','url(#straw)',6,G4))
  +floor(424,G2)+g('translate(560,430) scale(.24)',grave(0,0,1,G4))+rep(12,i=>p(`M${rnd(i,21)*1600} ${470+rnd(i,22)*230}l34 12l20 -10l26 16`,'none',4,G3)),
 dhankhet:()=>r(0,0,1600,740,W,0)+cloud(3,80,G2)+c(260,120,48,G1,5,G3)+p('M0 280Q400 262 800 276T1600 266V330H0Z',G1,0)+rep(7,i=>palm(80+i*240,284,.5+(i%3)*.16,G2))+field(306,G2)+[[0,330,520,90],[540,322,480,98],[1040,328,560,92],[0,440,760,130],[790,436,810,134]].map(([x,y,w,h],i)=>r(x,y,w,h,i%2?'url(#dhan)':G1,7,G4)+(i%2?'':rep(6,j=>p(`M${x+20} ${y+14+j*h/6}H${x+w-20}`,'none',4,G3)))).join('')+r(0,590,1600,150,'url(#dhan)',7,G4),
 khorakhet:()=>r(0,0,1600,740,G1,0)+c(800,140,90,W,6,G3)+rep(12,i=>g(`translate(800,140) rotate(${i*30+k.T*5})`,p('M0 -112V-146','none',7,G3)))+p('M0 300Q400 284 800 296T1600 288V340H0Z',G2,0)+field(316,W)+rep(5,j=>rep(12,i=>{const x=i*140+(j%2)*70-20,y=350+j*76;return p(`M${x} ${y}l50 22l54 -16l36 26M${x+50} ${y+22}l-10 48`,'none',4+j*.6,G4)}))+ears(740,18,.8,G3),
 jhorkhet:()=>r(0,0,1600,740,G4,0)+rep(9,i=>e(i*200+(k.T%2)*10,30+(i%3)*26,190,90,i%2?G5:'#3c3c3c',0))+(k.T%4===1?p('M1060 60L1000 180L1050 176L980 310','none',12,W):'')+p('M0 330Q400 310 800 326T1600 316V400H0Z',G5,0)+[200,1380].map(x=>g(`translate(${x},350) rotate(${22+k.sw*4})`,palm(0,0,1.3,G5))).join('')
  +field(366,'#7c7c7c')+rep(46,i=>{const x=rnd(i,3)*1600,y=400+rnd(i,4)*330;return p(`M${x} ${y}q30 -14 66 2`,'none',5,G5)})+rep(60,i=>{const y=(rnd(i,6)*740+k.T*185)%740,x=rnd(i,5)*1700-y*.14;return c(x,y,6,W,0)+p(`M${x+4} ${y-14}l6 -30`,'none',3,G2)}),
 dhankatakhet:()=>r(0,0,1600,740,W,0)+cloud(3,70,G2)+c(1330,120,54,G1,5,G3)+p('M0 280Q400 262 800 276T1600 266V330H0Z',G1,0)+rep(6,i=>palm(120+i*270,284,.6+(i%2)*.2,G2))+p('M0 306H1600V430H0Z','url(#pakadhan)',5,G3)
  +rep(8,i=>{const x=600+i*128,b=(i+k.T)%4<2?0:7;return p(`M${x-34} 436V${392+b}Q${x-30} ${346+b} ${x+16} ${350+b}Q${x+34} ${366+b} ${x+18} 436Z`,G4,4,K)+c(x+34,352+b,19,G4,4,K)+p(`M${x+30} ${384+b}q34 6 40 30q-22 -4 -34 -14`,W,4,K)})+r(0,430,1600,310,G1,0)+p('M0 432H1600','none',5,G4)+rep(60,i=>{const x=rnd(i,8)*1600,y=460+rnd(i,9)*260;return p(`M${x} ${y}v-18M${x+8} ${y}v-14`,'none',4,G3)})
  +[[380,470],[1240,490],[880,476]].map(([x,y])=>g(`translate(${x},${y})`,p('M-60 30Q-40 0 -70 -34H70Q40 0 60 30Z','url(#pakadhan)',5,G4)+p('M-40 0H40','none',8,G4))).join('')
});
Object.assign(BG,{
 // the grave seen from close by at night, the cloth lifting in the wind
 mazarraatkache:()=>r(0,0,1600,740,K,0)+stars(90,280)+[90,1500].map(x=>tree(x,440,1.2,G5,G5)).join('')+floor(430,'#262626')+c(800,350,330+(k.T%2)*14,'#3a3a3a',0)+[330,1270].map(x=>r(x-14,90,28,360,G4,5,K)).join('')+p('M240 110L800 0L1360 110Z',G4,7,K)+rep(24,i=>p(`M${310+i*41} 116l${20+k.sw*5} 28l${20-k.sw*5} -28Z`,i%2?G2:G3,3,K))+grave(800,430,1.08,G4)+[400,480,1120,1200].map((x,i)=>candle(x,462+i%2*12,1.3)).join('')+agor(550,480)+agor(1050,480),
 ondorghor:()=>wall()+[300,1300].map(x=>r(x-12,40,24,420,G4,4,K)).join('')+r(700,110,200,170,W,8,G4)+palm(800,270,.7,G2)+rep(3,i=>p(`M${750+i*50} 110v170`,'none',6,G4))+r(60,300,200,16,G4,4,K)+[90,150,210].map(x=>p(`M${x-24} 300Q${x-34} 262 ${x-12} 256H${x+12}Q${x+34} 262 ${x+24} 300Z`,G3,5,K)).join('')+p('M1390 60V150M1350 200L1390 150L1430 200','none',5,G4)+p('M1346 198Q1390 256 1434 198Z',G3,5,K)
  +floor(440,G3)+r(980,372,300,30,G2,6,G4)+p('M1000 402V460M1260 402V460','none',14,G4)+r(1000,346,90,28,W,5,G4,12)+p('M260 490H1160L1240 620H180Z',G1,6,G4)+rep(11,i=>p(`M${300+i*84} 498l${-34+i*7} 112`,'none',4,G3)),
 taherbari:()=>r(0,0,1600,740,G1,0)+cloud(2,70,G2)+p('M0 290Q500 268 900 288T1600 276V440H0Z',G2,0)+[70,1000].map(x=>palm(x,300,1,G3)).join('')+hut(330,436,1.34)+hut(1340,430,1)+tree(850,420,.8,G3,G4)+floor(424,W)+p('M1080 424V396H1240V424M1100 396V360M1220 396V360','none',10,G4)+rep(4,i=>p(`M${1090+i*8} ${414-i*8}h${150-i*16}`,'none',7,G3))+p('M560 470Q600 440 640 470Z',G3,5,G4)+rep(12,i=>p(`M${rnd(i,21)*1600} ${470+rnd(i,22)*230}l34 12l20 -10l26 16`,'none',4,G3)),
 taherghor:()=>r(0,0,1600,740,'url(#matn)',0)+p('M0 0H1600V44Q800 92 0 44Z',G4,6,K)+[300,1300].map(x=>r(x-12,40,24,420,K,4,G4)).join('')+r(110,130,130,320,'#8a8a8a',7,K)+rep(9,i=>p(`M${120+rnd(i,2)*110} ${(rnd(i,3)*280+k.T*70)%290+145}l-6 26`,'none',4,W))+floor(446,G5)+r(620,356,820,30,G3,6,K)+rep(9,i=>p(`M${660+i*90} 358v26`,'none',5,G4))+[660,1030,1400].map(x=>p(`M${x} 386V520`,'none',18,G4)).join('')+p('M60 540H240',"none",6,G4)+g('translate(480,470)',p('M-44 -14Q-56 34 0 38Q56 34 44 -14Q30 -30 24 -34H-24Q-30 -30 -44 -14Z',G3,5)),
 jhorbari:()=>r(0,0,1600,740,G4,0)+rep(9,i=>e(i*200+(k.T%2)*12,26+(i%3)*24,190,84,i%2?G5:'#3c3c3c',0))+(k.T%4===1?p('M300 40L250 150L296 146L236 270','none',11,W):'')+p('M0 330Q400 310 800 326T1600 316V440H0Z',G5,0)+g(`translate(760,436) rotate(${15+k.sw*6})`,palm(0,0,2.5,G5))+g(`rotate(${k.sw*.6} 330 430)`,hut(330,436,1.3,1))+hut(1390,430,.96,1)+floor(424,'#7c7c7c')+[[640,470,150],[1130,500,190]].map(([x,y,w])=>e(x,y,w,20,G2,4,G5)).join('')
  +rep(70,i=>{const y=(rnd(i,6)*740+k.T*185)%740,x=rnd(i,5)*1800-y*.3;return p(`M${x} ${y}l-14 44`,'none',4,G1)}),
 nodipar:()=>r(0,0,1600,740,G3,0)+r(0,130,1600,150,G2,0)+c(1190,262,60,W,0)+p('M0 284Q500 268 1000 280T1600 274V300H0Z',G4,0)+r(0,296,1600,300,G4,0)+rep(34,i=>p(`M${((rnd(i,3)*1700+k.T*42)%1700)-50} ${308+rnd(i,8)*250}h${40+rnd(i,2)*90}`,'none',4,i%3?G3:G2))+rep(5,i=>p(`M${1140+rnd(i)*60+((k.T+i)%3)*8} ${312+i*18}h${60+rnd(i,4)*40}`,'none',5,W))+g('translate(420,372) scale(.5)',boat(0,0,420,G5))
  +p('M0 440Q200 420 420 470T900 520T1600 500V740H0Z',G5,6,K)+palm(130,450,1.5,K)+rep(12,i=>p(`M${40+i*130} ${540+rnd(i,5)*90}q6 -34 -4 -50m10 50q2 -24 14 -38`,'none',5,G4))
});
Object.assign(MOVE,{jhorbari:4,nodipar:8});
Object.assign(MOVE,{salucover:4,morardesh:4,relrat:6,jhorkhet:4,khorakhet:6});

/* ---------- things on the picture card ---------- */
Object.assign(PROP,{
 katha:()=>p('M-112 -50Q-60 -76 0 -54T110 -60L116 62Q50 84 0 64T-116 72Z',W,7)+rep(4,i=>p(`M${-94} ${-28+i*24}Q-40 ${-44+i*24} 0 ${-30+i*24}T96 ${-34+i*24}`,'none',4,G4).replace('stroke-width="4"','stroke-width="4" stroke-dasharray="12 11"'))+rep(5,i=>g(`translate(0,8) rotate(${i*72})`,e(0,-18,8,15,G3,4)))+p('M64 -96L104 -10','none',5)+p('M64 -96Q20 -110 10 -70','none',3,G4),
 chela:()=>g('rotate(-32)',p('M-122 -16L96 -34L124 -6L104 30L-116 22Z',G3,7)+p('M-100 -2L84 -12M-96 12L50 10','none',4,G4)+p('M96 -34L104 30','none',5)),
 sinni:()=>e(0,46,118,34,G2,6)+p('M-84 40Q-60 -34 0 -38Q60 -34 84 40Q0 62 -84 40Z',W,6)+rep(14,i=>c(-50+rnd(i,3)*100,-8+rnd(i,4)*42,4,G3,0))+[-64,-32,0,32,64].map(x=>c(x,-82,14,G2,5)+c(x,-82,6,'none',3,G4)).join(''),
 chira:()=>e(0,48,118,36,G3,6)+p('M-90 40Q-60 -20 0 -24Q60 -20 90 40Q0 64 -90 40Z',W,6)+rep(26,i=>e(-62+rnd(i,3)*124,4+rnd(i,4)*38,7,4,G2,2,G4))+p('M34 -30Q30 -70 66 -72Q100 -68 92 -26Q64 -10 34 -30Z',G4,6),
 murgi:()=>p('M-86 -10Q-120 -70 -84 -84Q-70 -40 -30 -34Q20 -40 34 -74Q66 -96 78 -58Q80 60 0 62Q-70 60 -86 -10Z',G2,7)+p('M36 -78Q28 -104 46 -98Q52 -116 62 -98Q80 -106 74 -78',G4,5)+c(58,-62,5,K,0)+p('M78 -58l26 10l-24 10Z',W,5)+p('M72 -38q10 18 -4 26',G4,5)+p('M-40 0Q0 40 34 0','none',5,G4)+p(`M-14 62V${94+k.sw*2}l-16 8m16 -8l16 8M20 60V${94-k.sw*2}l-16 8m16 -8l16 8`,'none',6),
 bodna:()=>p('M-60 0Q-64 78 0 80Q64 78 60 0Q40 -36 20 -40H-20Q-40 -36 -60 0Z',G3,7)+p('M-26 -40V-70H26V-40M-38 -72H38','none',8)+p('M56 26Q96 20 92 -46L110 -54','none',14)+p('M-34 6Q-36 40 -18 58','none',7,W),
 tabij:()=>p('M-110 -84Q0 60 110 -84','none',7)+[[-64,-22],[-24,6],[24,6],[64,-22]].map(([x,y],i)=>g(`translate(${x},${y}) rotate(${(x)/-5})`,r(-13,0,26,56,i%2?W:G3,6,K,8)+p('M-13 16H13M-13 40H13','none',4))).join(''),
 ketab:()=>g('rotate(-5)',r(-100,36,200,40,G4,6)+r(-88,-8,180,40,G2,6)+p('M-78 -12Q-40 -40 0 -16Q40 -40 88 -12V-76Q40 -100 0 -78Q-40 -100 -78 -76Z',W,6)+p('M0 -78V-16','none',5)+rep(3,i=>p(`M-62 ${-72+i*16}q22 -8 44 4M16 ${-66+i*16}q24 -12 52 -4`,'none',4,G4))+[[-40,56],[20,60],[60,10],[-50,12]].map(([x,y])=>c(x,y,6,K,0)).join('')),
 koch:()=>g('rotate(38)',p('M0 100V-30','none',13)+p('M0 100V-30','none',5,G2)+rep(5,i=>p(`M0 -20Q${-34+i*17} -40 ${-36+i*18} -96`,'none',6)+p(`M${-42+i*18} -88l6 -18l6 18Z`,K,2))+r(-12,-34,24,20,G3,5)),
 rui:()=>g(`rotate(${-18+k.sw*3})`,p('M-110 0Q-50 -66 40 -48Q90 -36 104 -8L92 4L106 16Q80 48 30 52Q-50 60 -110 0Z',W,7)+p('M-106 0L-140 -42Q-120 0 -138 44Z',G3,6)+p('M-20 -56Q0 -90 34 -50M-10 54Q0 78 24 53',G3,5)+c(70,-14,7,K,0)+p('M50 -42Q36 0 48 46','none',5)+rep(9,i=>p(`M${-70+(i%3)*34+Math.floor(i/3)*8} ${-26+Math.floor(i/3)*24}q14 10 0 22`,'none',4,G3)))+p('M-110 96q20 -14 40 0q20 14 40 0q20 -14 40 0q20 14 40 0','none',5,G3),
 shalu:()=>g('translate(0,58) scale(.42)',grave(0,0,1,G4))+candle(-108,76,1)+candle(108,76,1),
 poysa:()=>[[-70,30,34],[-10,46,40],[58,34,34],[-44,-24,38],[30,-18,42],[88,-30,24],[-96,-20,20],[0,-70,28]].map(([x,y,R],i)=>c(x,y,R,i%3?W:G2,6)+c(x,y,R-9,'none',3,G3)+p(`M${x-R*.3} ${y}h${R*.6}`,'none',4)).join(''),
 dhan:()=>p('M-76 84Q-104 -20 -60 -56H60Q104 -20 76 84Z','url(#mat)',7)+p('M-66 -56Q0 -120 66 -56Z',W,6)+rep(16,i=>e(-44+(i%6)*18,-64-Math.floor(i/6)*12,5,8,G3,2))+p('M-84 6H84M-86 44H86','none',6,G4),
 kond:()=>p('M-124 -34Q-70 44 90 40L122 4Q0 6 -90 -52Z',G3,7)+p('M-90 -52Q0 6 122 4','none',5)+p('M-60 -30Q0 0 96 10L84 26Q-10 24 -60 -30Z',W,4)+p('M-20 -110L0 0M60 -112L20 2','none',6,G4)+rep(5,i=>p(`M${96+i*7} ${44+((k.T+i)%4)*12}v14`,'none',5,G3)),
 shila:()=>p('M-100 -30Q-116 -80 -60 -80Q-40 -112 10 -96Q60 -112 74 -72Q116 -66 98 -30Z',G4,6)+rep(11,i=>{const y=-8+((rnd(i,3)*100+k.T*26)%100);return c(-90+i*18,y,8,W,4)})+p('M-110 100H110','none',5,G4)
});
})();
