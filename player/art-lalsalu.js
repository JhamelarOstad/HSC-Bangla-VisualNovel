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

/* ---------- parts 3 to 8 ---------- */
const jobba=p('M34 -4C84 8 108 24 116 58L140 480H70Q60 200 34 -4ZM-34 -4C-84 8 -108 24 -116 58L-140 480H-70Q-60 200 -34 -4Z',G4,5);
BODY.jobba=()=>BODY.punjabi({})+jobba;
const chandor=p('M-40 0C-96 10 -112 30 -118 58L-140 480H-44Q-52 220 0 40Q52 220 44 480H140L118 58C112 30 96 10 40 0Q0 40 -40 0Z',G2,5)+rep(16,i=>{const y=70+Math.floor(i/4)*96+(i%2)*30,x=[-108,-76,72,106][i%4];return c(x,y,5,G4,0)});
BODY.chadori=()=>BODY.sari({sari:G1,border:K})+chandor;
const band=p('M-62 -20Q-66 -92 0 -94Q66 -92 62 -20Q0 -44 -62 -20Z',W,5)+p('M-60 -36L52 -72M-52 -66L60 -40M-30 -88L50 -30','none',4,G3)+p('M8 -84q-12 14 0 24t-4 22','none',8,G4);
const pagriH=p('M-66 -20C-78 -58 -50 -98 0 -98C50 -98 78 -58 66 -20Q0 -52 -66 -20Z',W,5)+p('M-62 -34Q-10 -84 52 -74M-54 -58Q0 -96 30 -90M66 -34Q30 -70 -30 -58','none',4,G3);
Object.assign(LOOK,{
 pir:{hair:'grey',body:'jobba',age:1,wide:1.26,over:p('M-6 -6Q-20 24 -14 30Q0 36 14 30Q20 24 6 -6',W,5)+beard(W,132)+pagriH},
 motlub:{hair:'back',body:'coat2',wide:1.14,over:beard(G4,96)+tupi}, chela:{hair:'babri',body:'chador',over:beard(K,92)+tupi},
 compounder:{hair:'slick',mus:'thin',body:'fotua',wide:.76,over:sunk},
 kaluband:{hair:'kodom',mus:'thick',body:'khali',wide:1.14,over:band}, kalubap:{hair:'grey',body:'gamcha',age:1,wide:.86,over:beard(W,96)},
 amena:{hair:'bun',body:'chadori',veil:1,lash:1,over:noTip}, tanu:{hair:'braid',body:'sari',sari:W,border:K,veil:1,lash:1,wide:1.12,over:noTip+c(26,24,3.5,K,0)},
 hasushari:{hair:'braid',body:'sari',sari:G4,border:K,veil:1,lash:1,wide:.92,over:noTip},
 dhola:{hair:'part',mus:'thin',body:'khali',wide:.84,s:1.08,dy:-8},
 akkas:{hair:'part',body:'shirt'}, modabber:{hair:'grey',body:'punjabi',age:1,wide:1.04,over:beard(G2,104)+tupi},
 jamila:{hair:'braid',body:'sari',sari:G2,border:G4,veil:1,lash:1,wide:.8,s:.84,dy:60,over:noTip},
 jamilakhola:{hair:'braid',body:'sari',sari:G2,border:G4,lash:1,wide:.8,s:.84,dy:60,over:noTip},
 khangta:{hair:'grey',body:'than',age:1,wide:.78,s:.9,dy:36,over:sunk+p('M-60 -10Q-92 30 -84 96M-56 -20Q-78 20 -66 80M60 -10Q92 30 84 96M56 -20Q78 20 66 80','none',7,G3)},
 majidalkhella:{hair:'back',body:'punjabi',wide:1,age:1,over:sunk+thin+pagriH+p('M56 -40Q92 -10 80 60','none',14,W)+p('M64 -40Q104 -10 90 64M48 -34Q78 -4 68 60','none',4)}
});
const kupi=(x,y,s=1)=>g(`translate(${x},${y}) scale(${s})`,p('M-20 0Q-26 -30 0 -34Q26 -30 20 0Z',G3,4,K)+r(-5,-46,10,14,G4,3,K)+p(`M-9 -46Q-11 -66 ${k.T%2?-3:3} ${-78-(k.T%3)*5}Q11 -66 9 -46Z`,W,3,G3));
const glow=(x,y,R,f)=>c(x,y,R+(k.T%2)*10,f,0);
const banyan=(x,y,s,f,o)=>g(`translate(${x},${y}) scale(${s})`,p('M-60 0Q-30 -120 -70 -240H80Q30 -120 70 0Z',f,6,o)+[-190,-130,120,180].map((a,i)=>p(`M${a} -230Q${a+k.sw*4} -120 ${a+6} ${-20-i%2*60}`,'none',7,o)).join('')+[[-230,-270,100],[-100,-330,120],[60,-350,130],[210,-280,104],[-20,-260,100]].map(([a,b,R])=>c(a+k.sw*2,b,R,f,0)).join('')+rep(12,i=>p(`M${-250+i*44} ${-300+rnd(i,3)*90}q14 -12 28 0`,'none',4,o)));
const pot=(x,y,s,f=G4)=>g(`translate(${x},${y}) scale(${s})`,p('M-90 -70Q-120 30 0 36Q120 30 90 -70Z',f,6,K)+e(0,-72,96,20,G2,6,K));
const fire=(x,y,s)=>g(`translate(${x},${y}) scale(${s})`,rep(5,i=>{const h=50+((i*7+k.T*5)%4)*16;return p(`M${-64+i*28} 0Q${-70+i*28} ${-h*.6} ${-50+i*28+k.sw*5} ${-h}Q${-34+i*28} ${-h*.5} ${-36+i*28} 0Z`,i%2?W:G2,3,G4)})+p('M-80 0H80M-60 8L70 -8','none',12,G5));
const steam=(x,y,n,f)=>rep(n,i=>{const q=(k.T+i*1.7)%6;return p(`M${x-50+i*100/n+Math.sin(q+i)*8} ${y-q*24}q14 -16 0 -32t0 -30`,'none',5,f)});
const palki=(x,y,s,o=K,f=W)=>g(`translate(${x},${y}) scale(${s})`,p('M-250 -78Q0 -120 250 -78','none',14,o)+r(-110,-90,220,120,f,6,o)+p('M-126 -88Q0 -150 126 -88Z',G4,6,o)+p('M-60 -86V26H60V-86','none',5,o)+p(`M-60 -84Q-30 -30 -54 26H0V-84Z`,G2,4,o)+p('M54 26Q30 -30 60 -84H0V26Z',G3,4,o)+p('M-100 30V48M100 30V48','none',9,o));
const bearer=(x,y,s,o,f)=>g(`translate(${x},${y}) scale(${s})`,c(0,-112,22,f,5,o)+p('M-26 0V-84H26V0Z',f,5,o)+p('M-28 -4H28V46H-28Z',G2,5,o)+p(`M-12 46L${-20-k.sw*8} 100M12 46L${20+k.sw*8} 100`,'none',9,o));
const night=(ground='#303030')=>r(0,0,1600,740,'#1d1d1d',0)+stars(80,300)+p('M0 400Q400 380 900 398T1600 386V460H0Z',G5,0)+floor(424,ground);
const nightyard=()=>night()+[60,1010].map(x=>palm(x,410,1.1,'#3c3c3c')).join('')+hut(1340,436,1.2,1)+hut(700,420,.6,1)+r(-20,150,380,290,'url(#matn)',6,K)+p('M-60 164H410L360 90H-60Z',G4,6,K)+r(150,220,130,220,K,5,G4)+rep(12,i=>p(`M${rnd(i,21)*1600} ${480+rnd(i,22)*220}l34 10l20 -8l26 14`,'none',4,G4));
const stormsky=f=>r(0,0,1600,740,f,0)+rep(9,i=>e(i*200+(k.T%2)*12,30+(i%3)*24,200,86,i%2?'#1a1a1a':'#333',0));
const rain=(n,f)=>rep(n,i=>{const y=(rnd(i,6)*740+k.T*185)%740,x=rnd(i,5)*1800-y*.3;return p(`M${x} ${y}l-14 44`,'none',4,f)});
const hail=n=>rep(n,i=>{const y=(rnd(i,6)*740+k.T*185)%740,x=rnd(i,5)*1700-y*.1;return c(x,y,7,W,2,G3)});
const dari=()=>r(-2,520,1604,190,G2,6,G4)+rep(14,i=>p(`M${60+i*115} 528v170`,'none',4,G3));
Object.assign(BG,{
 awalpurmath:()=>r(0,0,1600,740,W,0)+cloud(2,60,G2)+c(1380,130,52,W,5,G3)+p('M0 300Q400 284 800 296T1600 288V400H0Z',G1,0)+hut(1400,372,.7)+field(360,G2)+banyan(800,440,1.16,G3,G4)
  +rep(3,j=>rep(16,i=>{const x=i*108+(j%2)*54-10,y=400+j*58,b=(i+j+k.T)%5?0:4;return p(`M${x-44} ${y+90}V${y+46}Q${x} ${y+4} ${x+44} ${y+46}V${y+90}Z`,[G1,G2,W][(i+j)%3],4,G4)+c(x,y+b,23,W,4,G4)+p(`M${x-22} ${y-3+b}Q${x} ${y-40+b} ${x+22} ${y-3+b}Z`,(i+j)%4?G4:W,4,G4)})),
 awalpurbikal:()=>r(0,0,1600,740,G1,0)+c(190,230,66,W,5,G3)+p('M0 300Q400 284 800 296T1600 288V400H0Z',G2,0)+field(360,W)+[330,620,1330,1540].map((x,i)=>tree(x,390,.72+(i%2)*.14,G3,G4)+p(`M${x-10} 390L${x+330} 640L${x+420} 640L${x+20} 390Z`,G2,0)).join('')
  +rep(2,j=>rep(13,i=>{const x=60+i*124+j*50,y=500+j*96;return p(`M${x-52} ${y+30}Q${x-46} ${y-44} ${x+10} ${y-40}Q${x+56} ${y-20} ${x+58} ${y+30}Z`,j?W:G1,4,G4)+c(x+56,y+14,17,W,4,G4)+p(`M${x+42} ${y+4}Q${x+60} ${y-16} ${x+72} ${y+8}Z`,W,4,G4)})),
 golabari:()=>r(0,0,1600,740,W,0)+cloud(3,70,G2)+p('M0 290Q500 268 900 288T1600 276V440H0Z',G1,0)+palm(760,300,1,G2)+floor(424,G2)+r(960,170,560,270,'url(#mat)',7,G4)+p('M910 180H1570L1500 90H980Z',G2,7,G4)+rep(13,i=>p(`M${990+i*42} 94L${944+i*50} 176`,'none',4,G3))+r(1170,230,150,210,G5,6,G4)+p('M1176 440Q1240 300 1314 440Z','url(#pakadhan)',4,G4)
  +g('translate(280,430) scale(.62)',grave(0,0,1,G4))+[330,560,1460].map((x,i)=>g(`translate(${x},${540+i%2*30})`,p('M-120 40Q-60 -96 0 -104Q60 -96 120 40Z','url(#pakadhan)',6,G4))).join(''),
 hashpatalghor:()=>r(0,0,1600,740,G1,0)+r(0,300,1600,140,G2,0)+p('M0 300H1600','none',5,G3)+[260,800,1340].map(x=>r(x-70,70,140,170,W,7,G4)+p(`M${x} 70V240M${x-70} 156H${x+70}`,'none',5,G4)).join('')+r(490,110,130,150,W,6,G4)+rep(6,i=>r(506+(i%3)*36,126+Math.floor(i/3)*66,22,46,i%2?G3:G2,4,G4))+floor(440,W)
  +[[60,410],[620,410],[1180,410]].map(([x,y])=>r(x,y,360,36,W,5,G4)+r(x+14,y-22,90,24,G2,4,G4,10)+p(`M${x} ${y-70}V${y+110}M${x+360} ${y-30}V${y+110}M${x} ${y-66}H${x+0}`,'none',9,G4)+p(`M${x} ${y+36}H${x+360}`,'none',6,G4)).join('')+rep(16,i=>p(`M${i*106} 600l-60 140`,'none',4,G2)),
 shobarghor:()=>r(0,0,1600,740,'url(#matn)',0)+p('M0 0H1600V44Q800 92 0 44Z',G4,6,K)+[300,1300].map(x=>r(x-12,40,24,420,K,4,G4)).join('')+r(1380,130,150,170,'#1d1d1d',7,K)+c(1450,200,30,W,0)+p('M1430 130v170M1480 130v170','none',6,K)+glow(170,300,150,'#565656')+r(90,330,170,14,G3,5,K)+kupi(175,330,1)+floor(446,G5)
  +r(560,390,780,40,G3,6,K)+r(580,352,150,42,G1,5,K,16)+p('M740 392Q1000 366 1330 392V446Q1000 460 740 440Z',G4,5,K)+[580,1320].map(x=>p(`M${x} 330V540`,'none',18,K)).join('')+rep(8,i=>p(`M${780+i*66} 396v36`,'none',4,G3)),
 uthanraat:()=>nightyard()+glow(800,430,250,'#444')+glow(300,430,210,'#444')+[800,300].map(x=>fire(x,480,1.4)+pot(x,390,1)+steam(x,300,4,G4)).join('')+rep(9,i=>p(`M${960+i*14} ${510-(i%3)*12}l40 -20`,'none',6,G3)),
 andormahal:()=>r(0,0,1600,740,G1,0)+rep(26,i=>p(`M${i*64} 40V450`,'none',4,G2))+p('M0 0H1600V40Q800 70 0 40Z',G4,6,K)+r(660,110,220,190,W,8,G4)+palm(770,290,.7,G2)+rep(4,i=>p(`M${704+i*44} 110v190`,'none',6,G4))+floor(440,G3)
  +p('M80 160V500M500 160V500M80 180H500M80 160Q290 110 500 160','none',14,G4)+r(80,380,420,60,W,6,G4)+r(96,340,130,46,G2,5,G4,16)+rep(6,i=>p(`M${250+i*40} 384v50`,'none',4,G3))+r(1130,320,280,130,G4,7,K)+p('M1130 366H1410','none',5,K)+r(1254,356,30,28,G2,4,K)+r(1160,270,90,46,G2,5,K)+r(1470,120,90,330,G2,6,G4)+rep(3,i=>p(`M1470 ${200+i*80}H1560`,'none',5,G4)),
 kathaltola:()=>r(0,0,1600,740,G2,0)+rep(4,i=>p(`M0 ${170+i*56}Q500 ${140+i*56} 900 ${164+i*56}T1600 ${150+i*56}`,'none',16,G1))+p('M0 330Q500 310 900 328T1600 316V440H0Z',G3,0)+hut(1300,430,1.1)+floor(424,'#b8b8b8')+tree(480,460,1.6,'#7a7a7a',G5)+[[430,300],[540,330],[500,390],[600,270]].map(([x,y])=>e(x+k.sw*2,y,26,40,G2,5,G5)+rep(5,i=>c(x-10+(i%2)*18,y-20+i*10,3,G4,0))).join('')+rep(12,i=>p(`M${rnd(i,21)*1600} ${480+rnd(i,22)*220}l34 10l20 -8l26 14`,'none',4,G4)),
 tetultola:()=>night()+c(1290,130,50,W,0)+p('M0 460Q500 420 900 470T1600 450V560H0Z','#4a4a4a',0)+g('translate(420,540)',p('M-90 0Q-20 -120 -70 -260Q-30 -220 10 -300Q20 -220 90 -280Q40 -130 100 0Z',K,6,G4)+[[-250,-330,110],[-110,-410,140],[80,-420,150],[230,-330,110]].map(([a,b,R])=>c(a+k.sw*3,b,R,'#111',5,G5)).join('')+rep(14,i=>p(`M${-300+i*44} ${-250+rnd(i,3)*50}q${8+k.sw*4} 26 -4 44`,'none',8,'#4a4a4a'))+(k.T%4?[[-60,-190],[40,-210]].map(([x,y])=>c(x-10,y,5,W,0)+c(x+10,y,5,W,0)).join(''):'')),
 biday:()=>r(0,0,1600,740,W,0)+cloud(3,70,G2)+p('M0 300Q400 284 800 296T1600 288V360H0Z',G1,0)+field(340,G2)+p('M0 480Q400 430 800 440T1600 420V560Q900 540 0 640Z',W,6,G4)+palm(1390,430,2.1,G3)+bearer(120,470,1.1,G4,W)+bearer(560,470,1.1,G4,W)+palki(340,440,1.05,G4)+ears(740,24,1.4,G3),
 kuashapoth:()=>r(0,0,1600,740,'#4a4a4a',0)+c(1130,140,92,'#6a6a6a',0)+c(1130,140,54,W,0)+[80,330,1440].map((x,i)=>tree(x,430,1.2+(i%2)*.3,G5,G5)).join('')+floor(420,G4)+p('M300 740Q700 520 1000 430H1090Q980 560 760 740Z','#8a8a8a',0)+bearer(860,430,.62,K,G5)+bearer(1090,414,.62,K,G5)+palki(975,414,.56,K,G4)+rep(5,i=>p(`M${-200+((i*430+k.T*12)%1900)} ${320+i*54}q160 -26 320 0t300 0`,'none',22,'#6a6a6a')),
 majidghorraat:()=>r(0,0,1600,740,'url(#matn)',0)+p('M0 0H1600V44Q800 92 0 44Z',G4,6,K)+r(610,90,380,360,'#6a6a6a',9,K)+c(880,170,34,W,0)+p('M614 380Q800 350 986 380V446H614Z',G4,0)+tree(690,390,.6,G5,G5)+rep(3,i=>p(`M614 ${270+i*44}q90 -16 180 0t190 0`,'none',14,'#8a8a8a'))+[290,1310].map(x=>r(x-12,40,24,420,K,4,G4)).join('')+floor(446,G5)+glow(1430,330,130,'#565656')+r(1370,372,130,16,G3,5,K)+kupi(1435,372,1.1)+p('M240 500H1360L1460 620H140Z',G4,6,K)+rep(11,i=>p(`M${290+i*100} 508l${-46+i*9} 104`,'none',4,'#7a7a7a')),
 mosjidmath:()=>r(0,0,1600,740,W,0)+rep(4,i=>p(`M${((i*460+k.T*60)%1900)-200} ${90+i*70}q60 -26 120 0t120 0`,'none',6,G2))+c(230,120,50,G1,5,G3)+p('M0 300Q400 284 800 296T1600 288V360H0Z',G1,0)+g(`rotate(${4+k.sw*3} 120 320)`,palm(120,320,1.1,G2))+field(340,G2)+r(900,240,560,220,W,7,G4)+p('M1040 240Q1050 110 1180 90Q1310 110 1320 240Z',G2,7,G4)+p('M1180 90V54','none',7,G4)+[980,1180,1380].map(x=>p(`M${x-46} 460V350Q${x} 290 ${x+46} 350V460Z`,G4,6,G4)).join('')
  +p('M870 470V120M1490 470V120M870 200H1490M870 320H1490M870 200L1010 120','none',9,G3)+rep(12,i=>r(560+(i%4)*56,470-Math.floor(i/4)*24,52,22,G3,4,G4))+rep(10,i=>c((rnd(i,3)*1700+k.T*70)%1700,480+rnd(i,4)*200,5,G3,0)),
 goyalghor:()=>r(0,0,1600,740,'url(#matn)',0)+p('M0 0H1600V60Q800 110 0 60Z','url(#straw)',6,K)+[260,860,1420].map(x=>r(x-14,60,28,400,K,4,G4)).join('')+floor(446,G5)+glow(1300,270,170,'#565656')+kupi(1300,300,1)+r(1240,300,120,12,G3,5,K)
  +g('translate(300,470)',p('M-240 40V-120Q-200 -190 0 -180Q130 -184 170 -130L170 40Z',G2,7,K)+p(`M150 -150Q190 -210 260 -190Q300 -150 290 -80Q280 -30 240 ${-30+(k.T%2)*5}Q190 -40 160 -80Z`,G2,7,K)+p('M200 -196Q190 -240 220 -256M262 -190Q280 -236 262 -256','none',9)+c(236,-130,11,K,0)+p('M180 -180Q140 -200 130 -170Q150 -150 184 -160Z',G3,5)+p('M-240 -100Q-270 -20 -250 60','none',7)+p('M-180 40V100M-120 40V100M90 40V100M140 40V100','none',18,G3))+p('M500 480H700L670 550H530Z',G3,6,K)+rep(24,i=>p(`M${i*68} ${590+rnd(i,3)*120}l36 -12`,'none',4,G4)),
 gachtola:()=>night()+c(260,120,42,'#8a8a8a',0)+c(278,114,40,'#1d1d1d',0)+banyan(800,480,1.2,'#3a3a3a',G4)+hut(1420,430,.9,1)+rep(18,i=>p(`M${i*92} ${520+rnd(i,3)*150}q6 -26 0 -40m10 40q2 -20 12 -30`,'none',4,G4)),
 jikirghor:()=>r(0,0,1600,740,'url(#matn)',0)+p('M0 0H1600V44Q800 92 0 44Z',G4,6,K)+r(560,90,480,330,'#1d1d1d',9,K)+rep(8,i=>c(590+rnd(i,2)*420,120+rnd(i,3)*150,3,W,0))+tree(860,420,.8,'#3c3c3c',G4)+[300,1300].map(x=>r(x-12,40,24,420,K,4,G4)).join('')+floor(424,G5)+glow(800,420,330,'#4c4c4c')
  +rep(12,i=>{const x=50+i*136,b=((i+k.T)%4<2?0:9);return p(`M${x-50} 480V${430+b}Q${x} ${374+b} ${x+50} ${430+b}V480Z`,G3,5,K)+c(x,366+b*1.4,25,W,5,K)+p(`M${x-24} ${362+b*1.4}Q${x} ${324+b*1.4} ${x+24} ${362+b*1.4}Z`,W,4,K)})+p('M120 480H1480L1600 690H0Z',W,6,G4)+candle(560,540,1.8)+candle(1040,540,1.8)+agor(790,520)+agor(810,524),
 shinniuthan:()=>nightyard()+glow(800,440,240,'#484848')+glow(300,440,220,'#484848')+[800,300].map(x=>p(`M${x-150} 500Q${x-140} 430 ${x-90} 430H${x+90}Q${x+140} 430 ${x+150} 500Z`,G4,6,K)+fire(x,498,1)+pot(x,400,1.2,G3)+steam(x,310,5,'#8a8a8a')).join(''),
 uthanandhar:()=>nightyard(),
 uthanmegh:()=>{const f=k.T%6===2;return night(f?G2:'#303030')+(f?r(0,0,1600,410,G1,0):'')+rep(7,i=>e(80+i*250+k.T*3,180+(i%3)*40,190,80,f?G3:i%2?'#101010':'#333',0))+(f?p('M1090 60L1010 190L1070 186L990 340','none',12,K):'')+p('M0 390Q400 372 900 388T1600 378V430H0Z',K,0)+[60,1010].map(x=>palm(x,410,1.1,f?K:'#3c3c3c')).join('')+hut(1340,436,1.2,1)+hut(700,420,.6,1)},
 jhorraat:()=>stormsky('#262626')+(k.T%4===1?p('M700 30L620 170L680 166L580 330','none',13,W):'')+p('M0 390Q400 372 900 388T1600 378V440H0Z','#111',0)+[140,1080].map(x=>g(`translate(${x},430) rotate(${22+k.sw*6})`,palm(0,0,1.9,G4))).join('')+g(`rotate(${k.sw} 480 440)`,hut(480,440,1.3,1))+hut(1380,436,1.1,1)+floor(430,G5)+rain(80,'#9b9b9b'),
 shilamath:()=>stormsky('#4a4a4a')+p('M0 330Q400 310 800 326T1600 316V420H0Z','#2c2c2c',0)+[200,1380].map(x=>g(`translate(${x},370) rotate(${14+k.sw*4})`,palm(0,0,1.3,G5))).join('')+r(0,390,1600,350,'#7c7c7c',0)+rep(3,i=>ears(470+i*120,22,.9,G5))+rep(60,i=>c(rnd(i,31)*1600,420+rnd(i,32)*310,6,W,2,G3))+hail(60),
 jhorakhet:()=>r(0,0,1600,740,G2,0)+rep(6,i=>e(120+i*290+k.T*3,70+(i%2)*40,210,50,i%2?G3:'#b8b8b8',0))+p('M0 300Q400 284 800 296T1600 288V360H0Z',G3,0)+[230,1490].map(x=>palm(x,320,.9,G4)).join('')+field(330,G1)+rep(90,i=>{const x=rnd(i,3)*1600,y=370+rnd(i,4)*350,d=rnd(i,5)>.5?1:-1;return p(`M${x} ${y}q${d*20} -16 ${d*56} -6`,'none',5,G4)+rep(3,j=>e(x+d*(44+j*8),y-6+j*5,3,6,G4,0))})+rep(50,i=>c(rnd(i,31)*1600,380+rnd(i,32)*340,7,W,3,G3))+rep(5,i=>e(150+i*330,600+(i%2)*60,90,12,G2,4,G3)),
 mazarandhar:()=>r(0,0,1600,740,'#161616',0)+r(1180,90,250,360,'#4a4a4a',0)+rep(6,i=>(i+k.T)%4?c(1200+rnd(i,2)*200,110+rnd(i,3)*180,3,W,0):'')+p('M1180 90H1430V450','none',7,G4)+floor(450,'#101010')+g('translate(480,460)',p('M-290 0Q-250 -150 0 -172Q250 -150 290 0Z',G5,7,G4)+rep(15,i=>p(`M${-292+i*39} -6q19 34 38 0Z`,'#444',4,G4)))+r(930,60,22,410,G5,5,G4),
 mazarbhor:()=>wall()+r(1120,80,300,370,G1,8,G4)+p('M1124 330Q1270 310 1416 330V446H1124Z',G2,0)+rain(6,G2)+[300].map(x=>r(x-12,40,24,420,G4,4,K)).join('')+floor(440,G3)+grave(560,440,.95,G4)+r(970,50,22,420,G4,5,K)+p(`M980 380Q940 470 860 500T720 530`,'none',9,G4)+p('M1120 80L1040 110V480L1120 450Z','url(#mat)',6,G4)
});
// the same room in the storm: rain at the window in place of the moon
BG.shobarjhor=()=>BG.shobarghor()+r(1384,134,142,162,G4,0)+rep(7,i=>p(`M${1394+i*20} ${140+((i*47+k.T*37)%110)}l-6 34`,'none',4,G2))+p('M1430 130v170M1480 130v170','none',6,K);
Object.assign(MOVE,{shobarjhor:4,uthanraat:6,shinniuthan:6,uthanmegh:6,mosjidmath:6,kuashapoth:8,jhorraat:4,shilamath:4,tetultola:4,jikirghor:4,shobarghor:6,goyalghor:6,majidghorraat:6});
Object.assign(PROP,{
 glash:PROP.gelash, darkhast:PROP.kagoj,
 mather:()=>g('rotate(38)',r(-13,-122,26,240,G3,6,K,12)+p('M-13 -60H13M-13 0H13M-13 60H13','none',4,G4))+g('rotate(-38)',r(-13,-122,26,240,G2,6,K,12)+p('M-13 -60H13M-13 0H13M-13 60H13','none',4,G4))+p('M0 -112V-88M-90 -60l18 10M90 -60l-18 10','none',7),
 pakha:()=>g(`rotate(${k.sw*12} 0 110)`,p('M0 112V-10','none',14,G4)+rep(13,i=>{const a=Math.PI*(-.08+i*.0967);return c(Math.cos(a)*112,-10-Math.sin(a)*96,15,W,5)})+p('M-108 0Q-116 -104 0 -108Q116 -104 108 0Q50 34 0 16Q-50 34 -108 0Z',G2,7)+rep(7,i=>p(`M0 10L${-84+i*28} ${-70+Math.abs(i-3)*14}`,'none',4,G4))),
 shari:()=>p('M-104 -44H104V70H-104Z','#7a7a7a',7)+r(-104,30,208,22,K,0)+r(-104,58,208,12,K,0)+p('M-104 -10H104','none',4,G5)+p('M20 -44Q60 -100 108 -70L120 40Q90 10 60 30L52 -44Z','#8f8f8f',7)+p('M108 -70L120 40','none',14)+rep(9,i=>c(-84+i*13,-26+(i%2)*10,4,G2,0)),
 shishi:()=>p('M-46 -30Q-46 -50 -20 -58V-88H20V-58Q46 -50 46 -30V92H-46Z',W,7)+p('M-42 10H42V88H-42Z',G3,0)+r(-24,-112,48,26,G4,6)+r(-34,22,68,40,W,5)+p('M-20 36H20M-20 48H8','none',4,G4)+p('M-42 10H42','none',4),
 beri:()=>rep(9,i=>{const a=i/9*6.28;return g(`translate(${Math.cos(a)*74},${Math.sin(a)*62}) rotate(${a*57.3+90})`,e(0,0,30,17,'none',14)+e(0,0,30,17,'none',5,G2))})+r(-30,-10,60,52,G3,7)+p('M-18 -10V-30Q0 -56 18 -30V-10','none',9)+c(0,12,7,K,0)+p('M0 14V28','none',6),
 khilal:()=>p('M-110 -30Q-40 -90 20 -50','none',5,G4)+g('rotate(32)',p('M-60 -14H40L118 0L40 14H-60Z',G2,6)+c(-72,0,18,W,6)+p('M-40 -14V14M-20 -14V14','none',5,G4)),
 tetulgach:()=>p('M-22 112Q-4 40 -26 0H30Q10 40 28 112Z',G4,6)+[[-70,-10,46],[-24,-56,54],[46,-50,52],[80,2,40],[4,-6,46]].map(([x,y,R])=>c(x+k.sw*2,y,R,G4,5)).join('')+rep(7,i=>p(`M${-84+i*28} ${20+(i%2)*14}q10 16 -2 32`,'none',9,G2))+[[-30,-30],[30,-34]].map(([x,y])=>c(x,y,9,W,0)+c(x,y,4,K,0)).join(''),
 palkid:()=>palki(0,30,.5),
 talgach:()=>p('M-12 118Q-2 0 -8 -40H12Q8 10 16 118Z',G3,6)+rep(4,i=>p(`M-6 ${0+i*28}h18`,'none',4,G4))+rep(9,i=>g(`translate(2,-46) rotate(${-200+i*27.5+k.sw*2})`,p('M0 0L62 -20L74 -8L66 0L74 8L62 20Z',G4,4)))+[[-18,-26],[18,-24],[0,-14]].map(([x,y])=>c(x,y,12,G5,4)).join(''),
 ayna:()=>r(-66,-92,132,170,G4,7,K,8)+r(-48,-74,96,130,G1,5)+p('M-34 20L20 -54M-10 34L38 -30','none',6,W)+p('M-30 -40q10 -8 18 0M10 26q12 -8 24 0','none',4,G3)+p('M-40 78L-60 108M40 78L60 108','none',8),
 dholok:()=>g(`rotate(${-12+k.sw*3})`,p('M-92 -44Q0 -78 92 -44V44Q0 78 -92 44Z',G3,7)+e(-92,0,22,46,W,7)+e(92,0,22,46,G2,7)+c(-92,0,12,K,0)+rep(5,i=>p(`M${-70+i*32} -52L${-54+i*32} 52L${-38+i*32} -52`,'none',4)))+p('M-118 -70l-14 -18M-124 70l-14 16','none',6,G4),
 kabarkon:()=>r(-120,20,240,70,G2,7)+rep(5,i=>p(`M${-90+i*46} 20V90M-120 54H120`,'none',4,G4))+p('M-120 20Q-60 -90 120 -96V20H30Q10 -20 -30 -10Z',G4,7)+p('M-30 -10Q10 -20 30 20Q-10 40 -44 14Z',W,6)+rep(4,i=>p(`M${36+i*21} 18q10 24 21 0Z`,W,4))+p('M-104 22Q-70 -14 -36 12L-46 20Z',K,4),
 kupi:()=>g('translate(0,86) scale(2.1)',kupi(0,0,1)),
 mosjid:()=>r(-110,0,220,96,W,7)+p('M-56 0Q-56 -62 0 -82Q56 -62 56 0Z',G2,7)+p('M0 -82V-112','none',6)+c(4,-114,7,W,4)+p('M-24 96V50Q0 16 24 50V96Z',G4,6)+[-74,74].map(x=>p(`M${x-14} 96V62Q${x} 40 ${x+14} 62V96Z`,G3,5)).join('')+[-110,110].map(x=>r(x-9,-50,18,146,G1,6)+p(`M${x-14} -50Q${x} -84 ${x+14} -50Z`,G4,5)).join(''),
 pati:()=>p('M-116 60L-70 -56H116L70 60Z','url(#mat)',7)+rep(4,i=>p(`M${-60+i*36} 60l-10 26M${-48+i*36} 60l-4 22`,'none',5,G4))+p('M84 -84Q120 -76 116 -40Q96 -30 78 -52Z',W,6),
 dekchi:()=>pot(0,40,.9,G3)+rep(5,i=>c(-56+i*28,-26+((i+k.T)%3)*4,8+((i+k.T)%2)*3,W,4))+steam(0,-56,3,G3),
 dori:()=>rep(3,i=>e(0,30-i*20,84-i*6,34,'none',17)+e(0,30-i*20,84-i*6,34,'none',8,G2))+p('M76 24Q124 40 104 90','none',17)+p('M76 24Q124 40 104 90','none',8,G2)+p('M-20 -40Q-60 -104 10 -92','none',17)+p('M-20 -40Q-60 -104 10 -92','none',8,G2),
 jainamaz:()=>r(-76,-104,152,200,G2,7)+r(-60,-88,120,168,G4,5)+p('M-46 78V-20Q0 -92 46 -20V78Z',W,6)+p('M-24 78V6Q0 -30 24 6V78Z',G3,5)+rep(8,i=>p(`M${-70+i*20} -104v-14M${-70+i*20} 96v14`,'none',5)),
 paa:()=>p('M-124 104V-70Q-70 -104 -34 -96V104Z',G4,7)+rep(5,i=>p(`M-120 ${-40+i*32}q30 14 82 0`,'none',4,G5))+p('M8 -58Q-6 -10 6 40Q20 66 50 52Q86 30 118 40V-40Q90 -34 66 -52Q30 -74 8 -58Z',W,7)
  +[[-8,-58,15],[-14,-30,11],[-14,-7,10],[-10,15,9],[-2,34,8]].map(([x,y,R])=>c(x,y,R,W,5)).join('')+c(44,-8,13,G3,0)+[[24,-32],[22,14],[66,-22],[66,14]].map(([x,y])=>c(x,y,5,G3,0)).join('')
});
})();
