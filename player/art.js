/* Black & white art as SVG strings; stage.js turns it into pixels and plays the frames.
   Reuse for other stories: add a line to LOOK, or a new BG/PROP. Scene box is 1600 x 740.
   Moving parts read T, the current frame (0 to FR-1); MOVE lists how many frames each place has. */
(()=>{
let T=0,sw=0; // frame number; sw = -1, 0 or 1 for things that swing
const K='#141414',W='#fff',G1='#ececec',G2='#cfcfcf',G3='#9b9b9b',G4='#5a5a5a',G5='#2a2a2a';
const st=(w=5,c=K)=>`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const p=(d,f='none',w=5,c=K)=>`<path d="${d}" fill="${f}" ${w?st(w,c):''}/>`;
const r=(x,y,w,h,f='none',s=4,c=K,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${s?st(s,c):''}/>`;
const c=(x,y,R,f='none',s=4,k=K)=>`<circle cx="${x}" cy="${y}" r="${R}" fill="${f}" ${s?st(s,k):''}/>`;
const e=(x,y,a,b,f='none',s=4,k=K)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s?st(s,k):''}/>`;
const g=(t,s)=>`<g transform="${t}">${s}</g>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rnd=(i,k=1)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5;return x-Math.floor(x)};
const defs=`<defs>
<pattern id="str" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#fff"/><rect width="5" height="16" fill="${K}"/></pattern>
<pattern id="hat" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="${G2}"/><rect width="3" height="9" fill="${G3}"/></pattern>
<pattern id="dot" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="${G4}"/><circle cx="7" cy="7" r="3.5" fill="#fff"/><circle cx="20" cy="20" r="3.5" fill="#fff"/></pattern>
<pattern id="chk" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#fff"/><path d="M0 0H24M0 0V24M0 12H24M12 0V24" stroke="${G3}" stroke-width="3"/></pattern></defs>`;

/* ---------- people ---------- */
const LOOK={
 anupam:{hair:'part',mus:'thin',body:'punjabi',shawl:1},
 ma:{hair:'bun',body:'sari',sari:W,border:K,veil:1,age:1},
 mama:{hair:'slick',mus:'thick',body:'coat',wide:1.08},
 harish:{hair:'curly',body:'shirt'},
 binu:{hair:'part',glass:1,body:'coat2'},
 shombhu:{hair:'back',mus:'grey',body:'punjabi',age:1,shawl:2},
 kallyani:{hair:'braid',body:'sari',sari:G1,border:G4,lash:1},
 girl:{same:'kallyani'}, 
 pondit:{hair:'bald',glass:1,tiki:1,body:'bare',age:1},
 shakra:{hair:'grey',mus:'grey',body:'vest',age:1},
 ukil:{hair:'bald',body:'bare',dark:1,wide:1.35},
 railman:{hair:'hat',mus:'thin',body:'uniform'},
 master:{hair:'hat',mus:'thick',body:'uniform',light:1},
 shaheb:{hair:'helmet',mus:'thick',body:'uniform',light:1,medal:1},
 kid:{hair:'pig',body:'frock',s:.66,dy:130,lash:1},
 kid2:{hair:'bob',body:'frock2',s:.6,dy:150,lash:1}};
const MOOD={ // brow inner dy, brow outer dy, eye open, mouth
 neutral:[0,0,1,'M-15 38Q0 43 15 38'],happy:[-3,1,1,'M-20 32Q0 58 20 32Z'],sad:[-9,6,.6,'M-15 44Q0 34 15 44'],
 angry:[10,-7,.85,'M-18 45Q0 32 18 45'],shock:[-13,-11,1.35,'o'],smug:[4,-9,.55,'M-14 40Q6 46 20 32'],sleep:[0,3,0,'M-9 40Q0 43 9 40']};
function face(L,m,act){
 let [bi,bo,op,mo]=MOOD[m]||MOOD.neutral; if(act=='blink')op=0; if(act=='talk')mo=mo=='o'?'M-9 43Q0 46 9 43':mo.endsWith('Z')?'M-16 36Q0 46 16 36':'t'; const sk=L.dark?'url(#hat)':W; let s='';
 s+=e(-57,2,11,17,sk)+e(57,2,11,17,sk);
 s+=p('M-56 -20C-58 40 -36 72 0 74C36 72 58 40 56 -20C54 -62 -54 -62 -56 -20Z',sk);
 for(const d of[-1,1]){
  if(op===0) s+=p(`M${d*14} 4Q${d*25} 12 ${d*36} 4`,'none',4);
  else{ s+=e(d*25,3,13,10*op,W,3.5)+c(d*25+(m=='sad'?0:0),3+(m=='sad'?3:0),m=='shock'?4:Math.min(7,8*op),K,0);
   if(op<1) s+=p(`M${d*11} ${3-9*op}L${d*39} ${3-9*op}`,'none',5);
   if(L.lash) s+=p(`M${d*37} ${-3}l${d*9} -6`,'none',4)+p(`M${d*12} ${-2-6*op}Q${d*25} ${-9-7*op} ${d*39} -2`,'none',5);}
  s+=p(`M${d*11} ${-20+bi}Q${d*25} ${-27+(bi+bo)/2} ${d*41} ${-19+bo}`,'none',L.lash?4:7);
 }
 s+=p('M-2 8Q-9 22 1 23','none',3.5);
 if(L.age) s+=p('M-30 28Q-36 38 -31 46M30 28Q36 38 31 46','none',2.5,G3);
 s+= mo=='o'?e(0,43,9,12,K,0):mo=='t'?e(0,42,11,8,K,0):p(mo,mo.endsWith('Z')?W:'none',4.5);
 if(L.mus=='thin') s+=p('M-19 32Q-8 25 0 30Q8 25 19 32','none',4);
 if(L.mus=='thick') s+=p('M-32 36Q-18 20 0 28Q18 20 32 36Q12 38 0 33Q-12 38 -32 36Z',K,3);
 if(L.mus=='grey') s+=p('M-28 35Q-16 22 0 28Q16 22 28 35Q12 37 0 33Q-12 37 -28 35Z',G3,3.5);
 if(L.glass) s+=c(-25,3,19,'none',4)+c(25,3,19,'none',4)+p('M-6 1Q0 -3 6 1M-44 0L-56 -4M44 0L56 -4','none',4);
 if(L.lash&&!L.notip) s+=c(0,-32,4.5,K,0);
 return s;
}
const HB={ // behind the head
 braid:p('M-62 -10C-76 -92 76 -92 62 -10L58 40L-58 40Z',K)+p('M44 40C80 70 78 130 66 190','none',26)+p('M50 74l26 -8M56 104l24 -4M54 134l24 2M50 160l22 4','none',4,G3),
 bun:p('M-62 -5C-74 -90 74 -90 62 -5L54 30L-54 30Z',G4),
 pig:p('M-60 0C-70 -80 70 -80 60 0Z',K)+c(-74,6,20,K)+c(74,6,20,K),
 bob:p('M-64 40C-84 -90 84 -90 64 40Z',K)};
const HF={ // over the forehead
 part:p('M-60 -8C-72 -84 70 -92 61 -8C56 -30 48 -42 36 -46C8 -34 -14 -40 -28 -50C-40 -42 -52 -28 -60 -8Z',K),
 slick:p('M-60 -8C-74 -82 74 -82 60 -8C54 -34 44 -46 0 -46C-44 -46 -54 -34 -60 -8Z',K)+p('M-34 -60Q0 -72 30 -60','none',3,G3),
 back:p('M-60 -4C-78 -92 78 -92 60 -4C56 -30 40 -52 0 -52C-40 -52 -56 -30 -60 -4Z',K)+p('M-30 -72Q-24 -58 -34 -50M0 -76V-56M30 -72Q24 -58 34 -50','none',3,G4),
 curly:rep(8,i=>c(-54+i*15.5,-46-22*Math.sin(i/7*3.14),18,K,0))+rep(5,i=>c(-34+i*17,-42,11,K,0)),
 braid:p('M-59 -6C-66 -74 -10 -80 0 -56C10 -80 66 -74 59 -6C52 -36 24 -48 0 -56C-24 -48 -52 -36 -59 -6Z',K),
 bun:p('M-59 -6C-64 -70 -8 -76 0 -54C8 -76 64 -70 59 -6C50 -34 24 -46 0 -54C-24 -46 -50 -34 -59 -6Z',G4),
 pig:p('M-58 -8C-60 -70 60 -70 58 -8C40 -40 -40 -40 -58 -8Z',K),
 bob:p('M-58 -14C-60 -72 60 -72 58 -14Z',K),
 bald:p('M-58 8Q-66 -8 -56 -26M58 8Q66 -8 56 -26','none',9)+p('M-20 -46Q0 -52 16 -46','none',3,G3),
 grey:p('M-60 2C-76 -88 72 -92 60 2C58 -20 50 -36 38 -42C20 -34 -10 -36 -26 -50C-40 -42 -56 -24 -60 2Z',G3)+p('M-26 -50Q-10 -62 -6 -70M-44 -52Q-40 -60 -30 -66M20 -52Q34 -54 42 -62','none',3,G4),
 hat:p('M-60 -26L-66 -66Q0 -96 66 -66L60 -26Z',K)+p('M-62 -26Q0 -40 62 -26Q46 -6 0 -10Q-46 -6 -62 -26Z',G5)+c(0,-54,8,W),
 helmet:p('M-60 -28C-60 -104 60 -104 60 -28Z',W)+p('M-86 -20Q0 -50 86 -20Q0 -8 -86 -20Z',W)+p('M-60 -34Q0 -54 60 -34','none',7)};
const SH='M-34 -8C-40 10 -100 14 -116 58L-140 480L140 480L116 58C100 14 40 10 34 -8Z';
const arms=k=>p('M-88 120Q-92 260 -84 480M88 120Q92 260 84 480','none',4,k||K);
const BODY={
 punjabi:L=>p(SH,W)+p('M-34 -8Q0 30 34 -8','none',5)+p('M0 14V150M-12 14V146M12 14V146','none',3)+[40,72,104].map(y=>c(0,y,4,K,0)).join('')+arms()+
  (L.shawl==1?p('M-116 58C-100 20 -60 6 -40 4C-46 120 -64 300 -58 480L-140 480Z',G2)+p('M-52 60Q-70 260 -72 480M-64 60Q-84 260 -88 480','none',3,G4):'')+
  (L.shawl==2?p('M34 -4C84 8 108 24 116 58L122 160C40 210 -60 260 -132 330L-126 210C-40 170 40 110 34 -4Z',G3)+p('M112 140C40 190 -60 240 -130 305','none',4,W):''),
 coat:()=>p(SH,K)+p('M-34 -6L0 130L34 -6Q0 24 -34 -6Z',W)+p('M-34 -6L-56 40L-30 60L0 140L30 60L56 40L34 -6','none',4,G3)+arms(G3)+[170,220,270].map(y=>c(0,y,5,W,0)).join('')+p('M6 220Q40 262 70 226','none',4,W),
 coat2:()=>p(SH,G3)+p('M-34 -6L0 130L34 -6Q0 24 -34 -6Z',W)+p('M-34 -6L-52 44L0 140L52 44L34 -6','none',4)+arms()+[180,230].map(y=>c(0,y,5,K,0)).join(''),
 shirt:()=>p(SH,'url(#str)')+p('M-36 -8L-44 24L0 40L44 24L36 -8Q0 26 -36 -8Z',W)+p('M0 40V480','none',4)+arms(),
 bare:L=>p(SH,L.dark?'url(#hat)':W)+p('M34 -4C84 8 108 24 116 58L126 200C40 240 -60 290 -134 360L-130 270C-40 210 40 130 34 -4Z',W)+arms()+(L.dark?p('M-60 250L0 150L60 250L36 280L0 220L-36 280Z','url(#hat)')+p('M0 156V214','none',4):p('M-70 30Q10 160 40 300','none',3)),
 vest:()=>p(SH,W)+p('M-60 8Q-50 90 0 96Q50 90 60 8','none',4)+arms()+p('M-116 58C-104 20 -70 8 -48 4L-40 210L-104 210Z','url(#chk)'),
 uniform:L=>p(SH,L.light?G2:G4)+p('M-34 -8L-30 20L0 32L30 20L34 -8Q0 22 -34 -8Z',K)+[70,120,170].map(y=>c(0,y,6,W,3)).join('')+r(-52,84,34,26,'none',4)+r(18,84,34,26,'none',4)+arms()+r(-128,226,256,24,K,0)+(L.medal?c(-60,60,9,W)+c(-36,60,9,W)+p('M-100 30l-22 14M100 30l22 14','none',9):''),
 frock:()=>p(SH,'url(#dot)')+p('M-34 -8Q0 40 34 -8L50 22Q0 70 -50 22Z',W)+arms(),
 frock2:()=>p(SH,W)+p('M-34 -8Q0 40 34 -8L50 22Q0 70 -50 22Z',G3)+arms()+p('M-120 200H120M-122 216H122','none',4),
 sari:L=>p(SH,G3)+p('M-34 -8Q0 34 34 -8','none',5)+arms()+p('M40 0C90 8 108 24 116 58L140 480L-140 480L-128 250C-50 210 20 120 40 0Z',L.sari)+p('M40 0C20 120 -50 210 -128 250','none',15,L.border)+p('M66 60C50 160 0 260 -100 330M90 90C84 220 40 330 -40 420M104 150C104 260 90 350 60 430','none',3,G3)
};
function person(id,mood,v,act){
 let L=LOOK[id]||LOOK.anupam; if(L.same)L=LOOK[L.same]; const bride=v=='bride',groom=v=='groom';
 let s=''; const H=x=>g('translate(0,-78)',x), wd=L.wide||1;
 if(bride) s+=H(p('M-84 120C-104 -120 104 -120 84 120Z','url(#dot)'));
 else if(L.veil) s+=H(p('M-80 130C-100 -116 100 -116 80 130Z',W)+p('M-70 110C-84 -98 84 -98 70 110','none',7));
 else s+=H(HB[L.hair]||'');
 s+=r(-22,-26,44,34,L.dark?'url(#hat)':W,5);
 s+=g(`scale(${wd},1)`,p(SH,"none",13,W)+BODY[L.body](bride?{sari:'url(#dot)',border:K}:L));
 if(v=='wedding') s+=p('M-124 226Q0 262 124 226L126 262Q0 298 -126 262Z',W);
 if(bride) s+=p('M-40 6Q0 74 40 6M-52 12Q0 112 52 12','none',7)+c(0,82,11,W);
 if(groom) s+=p('M-46 2Q-60 170 0 214Q60 170 46 2','none',24,W)+p('M-46 2Q-60 170 0 214Q60 170 46 2','none',24).replace('stroke-width="24"','stroke-width="24" stroke-dasharray="1 25"');
 s+=H(g(`scale(${Math.min(wd,1.12)},1)`,(bride?HB.bun.replace(G4,K):'')+face(L,mood,act)+(bride?HF.braid:L.veil?HF.bun:HF[L.hair]||'')+(L.tiki?p('M0 -58Q14 -92 34 -80','none',7):'')));
 if(bride) s+=H(p('M-66 60C-92 -100 92 -100 66 60','none',10)+rep(9,i=>c(-36+i*9,-26-Math.sin(i/8*3.14)*5,2.5,K,0))+c(0,-46,6,W,3)+c(-58,24,7,W,3)+c(58,24,7,W,3));
 if(groom) s+=H(p('M-50 -34L-34 -104L0 -176L34 -104L50 -34Q0 -56 -50 -34Z',W)+p('M-40 -78Q0 -96 40 -78M-26 -118Q0 -130 26 -118','none',4)+c(0,-180,9,W)+p('M-54 -40Q-66 0 -60 30M54 -40Q66 0 60 30','none',6)+c(0,-26,0,K,0));
 return s;
}
const SLOT={l:240,cl:520,c:800,cr:1080,r:1360};

/* ---------- places ---------- */
const stars=(n,h=360,x0=0,w=1600)=>rep(n,i=>(i+T)%5?c(x0+rnd(i)*w,rnd(i,2)*h,2.6+rnd(i,3)*2,W,0):'');
const win=(x,y,w,h,f=W,in_='')=>r(x,y,w,h,f,6,G4)+in_+p(`M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}`,'none',5,G4);
const shut=(x,y,w,h)=>r(x,y,w,h,G2,5,G4)+rep(Math.floor(h/18)-1,i=>p(`M${x+8} ${y+18+i*18}h${w-16}`,'none',4,G3));
const jhar=(x,y)=>p(`M${x} 0V${y}`,'none',4,G3)+p(`M${x-50} ${y}Q${x} ${y+44} ${x+50} ${y}Z`,G2,4,G4)+[-50,-25,0,25,50].map(d=>p(`M${x+d} ${y-2}v-14`,'none',4,W)+c(x+d,y-24-((T+d/25+4)%2?4:0),(T+d/25+4)%2?9:7,W,3,G3)+p(`M${x+d*.8} ${y+22-Math.abs(d)*.3}v16`,'none',3,W)).join('');
const palm=(x,y,s=1,f=G3)=>g(`translate(${x},${y}) scale(${s}) rotate(${sw*3})`,p('M0 0Q8 -70 0 -130','none',10,f)+[-150,-120,-90,-60,-30].map(a=>g(`translate(0,-130) rotate(${a})`,p('M0 0Q35 -16 74 6Q36 6 0 0Z',f,3,f))).join(''));
const banana=x=>p(`M${x} 740V300`,'none',24,G3)+[-70,-35,10,40,75].map(a=>g(`translate(${x},300) rotate(${a+sw*3})`,p('M0 0C-34 -60 -26 -130 0 -170C26 -130 34 -60 0 0Z',G4,4,G2)+p('M0 0V-160','none',3,G2))).join('');
const floor=(y,f)=>r(0,y,1600,740-y,f,0)+p(`M0 ${y}H1600`,'none',5,G4);
const people=(y,n,f)=>rep(n,i=>{const x=60+i*1500/n+rnd(i)*40;const b=(i+T)%2?5:0;return c(x,y-rnd(i,4)*26-b,20,f,0)+p(`M${x-34} 740V${y+58}Q${x} ${y+10} ${x+34} ${y+58}V740Z`,f,0)});
const train=(x,y,lit,n=5)=>r(x,y,n*150+40,150,lit?K:G3,5,lit?G4:G4)+r(x,y-14,n*150+40,16,lit?G4:G4,0)+rep(n,i=>r(x+34+i*150,y+32,96,58,lit?W:G1,4,G4)+c(x+80+i*150,y+158,20,G5,4,G3));
const win3=(x,w,id,inside,f)=>`<clipPath id="${id}"><rect x="${x}" y="90" width="${w}" height="250"/></clipPath>`+r(x,90,w,250,f,0)+`<g clip-path="url(#${id})">${inside}</g>`;
const smoke=(x,y,f=G2)=>rep(3,i=>{const k=(T+i*2)%6;return c(x-k*16+i*3,y-k*20,9+k*4,f,0)});
const carriage=night=>{const wl=night?G5:G1,l=night?G4:G2,P=T/8; // the same view repeats every 8 frames
 const sky=(x,w,i)=>night?win3(x,w,'w'+i,rep(9,k=>c(x+((rnd(k,i)*340)),100+rnd(k,i+5)*150,3+rnd(k,3)*2,W,0))+p(`M${x-20} 300H${x+w+20}V350H${x-20}Z`,G5,0)+rep(3,k=>p(`M${x+w+60-(k*200+P*200)} 90V340M${x+w+30-(k*200+P*200)} 130h60`,'none',9,G4)),K)
  :win3(x,w,'w'+i,p(`M${x} 262H${x+w}V350H${x}Z`,G2,0)+rep(4,k=>palm(x+w+80-(k*170+P*170),276,k%2?.8:.8))+rep(6,k=>p(`M${x+w+40-(k*85+P*85)} 325h34`,'none',7,G3)),W);
 return r(0,0,1600,740,wl,0)+rep(14,i=>p(`M${i*120} 0V740`,'none',3,l))+[[90,290],[655,290],[1220,290]].map(([x,w],i)=>sky(x,w,i)+r(x,90,w,250,'none',12,night?G3:G4)+p(`M${x} 215h${w}`,'none',5,night?G3:G4)).join('')+
 r(0,36,1600,14,night?G4:G3,0)+[[130,90],[250,60],[960,110],[1100,70],[1430,90]].map(([x,w],i)=>r(x,-24-((T+i)%4?0:5),w,58,night?G4:G2,4,night?G3:G4,6)).join('')+
 r(0,400,1600,340,night?K:G2,5,l)+rep(9,i=>p(`M${90+i*180} 400V740`,'none',4,l));};
const BG={
 cover:()=>r(0,0,1600,740,K,0)+stars(90,430)+c(1270,130,62,W,0)+c(1296,116,56,K,0)+p('M0 470Q400 420 800 462T1600 450V740H0Z',G5,0)+rep(4,i=>palm(1750-((i+T/8)*500),480,1.2,G5))+smoke(330,300,G4)+train(300,330,1,6)+rep(6,i=>g(`translate(${380+i*150},488) rotate(${T*45})`,p('M-14 0H14','none',5,W)))+p('M800 420C800 384 786 372 806 368C828 366 826 388 824 396L836 420Z',K,0)+p('M0 510H1600','none',6,G4)+rep(18,i=>p(`M${1700-((i+T/8)*100)} 520h40`,'none',8,G4)),
 study:()=>r(0,0,1600,740,G1,0)+win(90,60,240,300,W,p('M92 300Q200 240 328 290V358H92Z',G2,0)+palm(250,330,.9,G2))+shut(30,60,56,300)+shut(334,60,56,300)+
  r(1220,20,330,420,G2,6,G4)+[0,1,2,3].map(j=>p(`M1220 ${122+j*104}H1550`,'none',7,G4)+rep(11,i=>{const h=58+rnd(i+j*20)*28;return r(1232+i*28,118+j*104-h,24,h,[W,G3,G4,G1][Math.floor(rnd(i+j*9,5)*4)],3,G4)})).join('')+
  r(660,40,120,150,W,8,G4)+c(720,100,24,G2,3,G3)+p('M682 184Q720 116 758 184Z',G2,3,G3)+floor(440,G2)+r(900,360,250,24,G3,4,G4)+p('M920 384V740M1130 384V740','none',10,G4)+p('M1000 358v-46M970 312h60l-14 -40h-32Z',W,5,G4),
 parlour:()=>r(0,0,1600,740,G1,0)+rep(20,i=>p(`M${i*84+20} 0V440`,'none',10,'#e0e0e0'))+p('M80 440V130Q200 20 320 130V440Z',G4,8,G4)+p('M80 130Q200 20 320 130Q290 260 300 440H262Q250 200 200 90Q150 200 138 440H100Q110 260 80 130Z',G2,4,G4)+
  c(800,90,56,W,8,G4)+p('M800 90V54M800 90L824 104','none',6,G4)+r(772,150,56,90,W,5,G4)+p(`M800 156L${800+sw*15} 212`,'none',4,G4)+c(800+sw*15,212,12,G4,0)+r(1270,50,240,170,W,8,G4)+p('M1280 200L1350 110L1400 160L1440 120L1500 200Z',G2,3,G3)+floor(440,G2)+
  p('M1180 740V360Q1180 320 1230 320H1500Q1560 320 1560 360V740Z',G3,5,G4)+p('M1220 410H1520','none',4,G4)+r(400,392,90,14,G4,0)+p('M445 406V740','none',10,G4)+smoke(448,252,W)+p('M445 392Q420 370 445 346Q470 370 445 392M445 346V290M432 290h26l-6 -24h-14ZM452 330Q520 300 500 380','none',5,G4),
 street:()=>r(0,0,1600,740,K,0)+stars(60,180)+[[0,150,330,3],[330,90,300,2],[960,110,310,3],[1270,160,330,3]].map(([x,y,w,n],j)=>r(x,y,w,600,j%2?G5:'#3a3a3a',5,G4)+r(x-8,y-14,w+16,18,G4,0)+[0,1].map(k=>rep(n,i=>{const X=x+34+i*(w-40)/n;return r(X,y+40+k*150,58,96,(i+k+j)%2?W:G4,5,G3)+p(`M${X+29} ${y+40+k*150}v96`,'none',4,G3)})).join('')+p(`M${x+10} ${y+152}h${w-20}`,'none',8,G3)).join('')+
  p('M0 70Q400 170 800 80T1600 70','none',4,G3)+rep(15,i=>{const x=50+i*108,y=[86,104,118,122,116,100,86,76,70,68,70,74,78,78,74][i];return p(`M${x-13} ${y+10}h26l${-5+sw*((i%2)*2-1)*6} 34h-16Z`,(i+T)%4?W:G2,3,G3)})+floor(470,G5)+p('M800 740V190M800 190Q800 160 770 160','none',10,G3)+p('M752 160h36l8 50h-52Z',W,5,G3),
 wedding:()=>r(0,0,1600,740,G5,0)+stars(40,120)+rep(10,i=>p(`M${i*160} 0H${i*160+160}V56Q${i*160+80} 128 ${i*160} 56Z`,i%2?W:G3,4,K))+jhar(380,170)+jhar(1220,170)+jhar(800,130)+
  [90,1510].map(x=>r(x-34,60,68,680,G2,5,K)+rep(9,i=>p(`M${x-34} ${90+i*46}l68 26`,'none',9,G4))).join('')+banana(220)+banana(1380)+p('M560 740V250Q800 110 1040 250V740','none',22,G3)+rep(17,i=>{const t=i/16,x=560+480*t,y=250-140*4*t*(1-t)*.52;return c(x,y,13,W,3,G4)})+floor(455,G4),
 sideroom:()=>r(0,0,1600,740,G2,0)+g(`rotate(${sw*2.2} 800 0)`,p('M800 0V70','none',5,G4)+p('M500 760L770 100H830L1100 760Z',G1,0)+p('M764 70h72l18 40h-108Z',G4,5,K))+r(130,70,170,220,G5,8,G4)+rep(5,i=>p(`M${158+i*28} 70v220`,'none',7,G3))+p('M1420 0l-26 70l30 50l-20 60M480 0l14 40l-20 36','none',4,G3)+r(1250,120,120,150,G1,6,G4)+p('M1262 252L1310 150L1358 252Z',G3,0)+floor(400,G3)+r(380,420,840,34,W,5,G4)+r(380,454,840,300,G4,5,K)+p('M380 480H1220','none',4,G3),
 dream:()=>r(0,0,1600,740,W,0)+[560,430,300,180].map((R,i)=>e(800,300,R*1.45,R*.8,['#f3f3f3','#ebebeb','#e2e2e2','#f6f6f6'][i],0)).join('')+r(0,0,150,740,G3,5,G4)+rep(9,j=>rep(2,i=>r(i*80-(j%2)*40,j*84,80,84,'none',3,G4)))+p('M150 60C320 40 380 150 520 90S760 60 860 40','none',6,G4)+rep(14,i=>{const x=180+i*50,y=66+Math.sin(i*1.1)*34;return g(`translate(${x},${y}) rotate(${i*40})`,rep(5,k=>g(`rotate(${k*72})`,e(0,-11,6,11,i%3?W:G2,3,G4)))+c(0,0,5,G4,0))})+rep(16,i=>g(`translate(${200+rnd(i)*1300-T*9},${110+(rnd(i,7)*420+T*52.5)%420}) rotate(${i*50+T*45})`,e(0,0,14,7,W,4,G3))),
 trainnight:()=>carriage(1)+g(`rotate(${sw*2.5} 800 0)`,p('M800 0V46','none',5,G3)+p('M560 430L770 74H830L1040 430Z','#444',0)+p('M768 46h64l12 30h-88Z',G2,5,K))+p('M600 52Q610 220 588 360H646Q664 200 654 52ZM946 52Q936 200 954 360H1012Q990 220 1000 52Z',G4,5,G3),
 stnight:()=>r(0,0,1600,740,K,0)+stars(120,400)+smoke(780,250,G4)+p('M900 150L1600 90V130L900 186Z',G5,4,G4)+p('M980 180V740M1300 150V740','none',14,G4)+train(-60,300,1,6)+[1060,1390,700].map((x,i)=>c(x,250+i%2*10,(T+i)%4?64:54,'#333',0)+c(x,250+i%2*10,38,'#666',0)+p(`M${x} 740V270`,'none',9,G4)+p(`M${x-16} 230h32l6 40h-44Z`,W,4,G3)).join('')+floor(476,G5),
 station:(sign)=>r(0,0,1600,740,W,0)+p('M0 0H1600V60L0 110Z',G3,5,G4)+rep(10,i=>p(`M${i*170} ${106-i*5}l84 -70l84 64`,'none',5,G4))+[250,1350].map(x=>p(`M${x} 90V740`,'none',18,G4)).join('')+train(60,230,0,10)+
  (sign?r(620,110,360,96,W,8,K)+`<text x="800" y="180" text-anchor="middle" font-size="68" font-weight="700" font-family="Hind Siliguri" fill="${K}">${sign}</text>`:c(800,130,44,W,7,G4)+p('M800 130V102','none',5,G4)+g(`rotate(${T*45} 800 130)`,p('M800 130V96','none',4,G4)))+people(330,sign?9:16,G2)+floor(470,G2)+[[60,90],[1440,110],[1330,70]].map(([x,w])=>r(x,400,w,70,G3,5,G4,6)+p(`M${x} 424h${w}`,'none',4,G4)).join(''),
 trainday:()=>carriage(0),
 kanpur:()=>BG.station('কানপুর'),
 school:()=>r(0,0,1600,740,G1,0)+r(470,50,660,300,G5,14,G3)+`<text x="800" y="150" text-anchor="middle" font-size="72" fill="#fff" font-family="Hind Siliguri">অ আ ক খ</text>`+win(90,70,240,280,W,p('M92 300Q200 250 328 290V348H92Z',G2,0)+palm(200,330,.9,G2))+win(1270,70,240,280,W,p('M1272 290Q1380 250 1508 300V348H1272Z',G2,0))+floor(420,G2)+[60,1180].map(x=>r(x,440,360,26,G3,5,G4)+p(`M${x+30} 466V740M${x+330} 466V740`,'none',10,G4)).join('')
};
const jew=p('M-60 -40Q0 60 60 -40M-44 -44Q0 30 44 -44','none',9)+rep(5,i=>c(-34+i*17,6+Math.sin(i/4*3.14)*14,7,W,4));
const bala=(s=1)=>g(`scale(${s})`,c(0,0,56,'none',26)+c(0,0,56,'none',16,W)+rep(12,i=>g(`rotate(${i*30})`,p('M0 -64V-48','none',4)))+p('M-22 -78Q-6 -58 -20 -36L-48 -46L-66 -64Q-44 -84 -22 -78Z',W)+p('M22 -78Q6 -58 20 -36L48 -46L66 -64Q44 -84 22 -78Z',W)+c(-34,-64,4,K,0)+c(34,-64,4,K,0));
const PROP={
 makal:()=>g('translate(-62,0)',rep(5,i=>g(`rotate(${i*72})`,p('M0 0C-30 -30 -18 -74 0 -80C18 -74 30 -30 0 0Z',W)))+rep(7,i=>p(`M0 0L${-18+i*6} -34`,'none',3))+c(0,0,9,K,0))+g('translate(66,10)',p('M0 -48C60 -56 66 50 0 60C-66 50 -60 -56 0 -48Z',G3)+p('M0 -48Q4 -70 20 -78M0 -56Q-24 -80 -40 -62Q-24 -46 0 -56','none',5)+p('M-26 -20Q-34 6 -22 30','none',6,W)),
 hookah:()=>g('translate(-66,10)',p('M-34 72Q-44 30 0 22Q44 30 34 72Z',G3)+p('M0 22V-52M-16 -52h32l-7 -26h-18ZM0 -10C60 -30 74 10 44 40S60 90 84 60','none',6))+g('translate(80,20)',e(0,34,30,34,K)+p('M0 0V-50M-13 -50h26l-6 -22h-14ZM24 16L62 -20','none',6)),
 goyna:()=>p('M-120 30Q-60 88 0 84T120 30L96 92H-96Z','url(#chk)')+g('translate(-6,-10)',jew)+g('translate(-76,20)',bala(.5))+g('translate(80,20)',bala(.5)),
 bala:()=>bala(1.15),
 earring:()=>[-48,48].map(x=>g(`translate(${x},-20)`,p('M0 -30Q-18 -58 0 -60Q16 -58 6 -36','none',5)+c(0,-16,15,W)+p('M-30 52Q-30 6 0 4Q30 6 30 52Z',G2)+rep(4,i=>p(`M${-24+i*16} 54v14`,'none',4)+c(-24+i*16,74,5,K,0)))).join(''),
 photo:()=>r(-66,-88,132,176,W,6)+r(-52,-74,104,128,G2,3)+`<svg x="-52" y="-74" width="104" height="128" viewBox="-104 -200 208 256">${person('anupam','neutral')}</svg>`,
 shap:()=>p('M-90 78C-10 96 90 84 70 50S-70 40 -56 4S30 0 20 -40','none',26)+p('M20 -20C-26 -40 -14 -92 20 -92S66 -40 20 -20Z',K)+c(8,-64,5,W,0)+c(32,-64,5,W,0)+p('M20 -36v18l-8 10M20 -18l8 10','none',3,G4),
 hash:()=>p('M-84 20C-60 84 70 84 92 6C60 26 30 4 -8 14C-40 20 -30 -20 -44 -44C-50 -78 -96 -76 -90 -40C-70 -50 -66 -30 -72 -10C-78 4 -86 10 -84 20Z',W)+p('M-90 -44L-116 -34L-88 -28','none',5)+c(-72,-50,4,K,0)+p('M-20 36Q30 50 66 26M-110 88H110','none',4),
 lonthon:()=>p('M-24 -62Q0 -100 24 -62M-34 -58H34L44 -36H-44ZM-46 74H46','none',6)+r(-40,-36,80,106,K,5)+c(0,16,27,W,5)+p('M40 0L108 -26M44 16H112M40 34L108 58','none',5),
 camera:()=>r(-62,-50,124,82,G4,6,K,8)+c(0,-8,30,W,6)+c(0,-8,14,K,0)+r(-20,-70,40,20,K,0)+p('M-30 34L-60 90M30 34L60 90M0 34V92','none',7),
 chana:()=>p('M-60 -30L0 88L60 -30Z','url(#str)')+rep(17,i=>c(-52+(i%9)*13,-36-Math.floor(i/9)*13-rnd(i)*9,8,i%3?W:G3,3)),
 ticket:()=>r(-96,-44,192,88,W,6,K,8)+p('M-52 -44v88','none',4)+p('M-34 -16H74M-34 6H60M-34 26H30','none',5,G3)+p('M0 -44V-86','none',4),
 tornticket:()=>g('translate(-46,8) rotate(-14)',p('M-50 -42H36L24 -20L38 0L22 20L34 42H-50Z',W)+p('M-34 -12H14M-34 10H10','none',5,G3))+g('translate(52,-6) rotate(16)',p('M-34 -42H50V42H-36L-22 20L-38 0L-20 -20Z',W)+p('M-6 -12H36M-6 10H30','none',5,G3))
};
const MOVE={cover:8,trainnight:8,trainday:8,dream:8,stnight:6,parlour:12,station:8,kanpur:8};
window.ART={defs,SLOT,frames:n=>MOVE[n]||4,fast:n=>/train|cover/.test(n),
 bg(n,t){T=t;sw=[0,1,0,-1][t%4];return (BG[n]||BG.study)()},
 person,scale:id=>((LOOK[id]||{}).s||1)*1.06,drop:id=>(LOOK[id]||{}).dy||0,
 card:n=>r(-142,-122,284,244,W,9,K)+PROP[n](),has:n=>!!PROP[n],
 // for art files that add to this one (see art-village.js): the tables and the drawing helpers
 kit:{LOOK,BG,PROP,MOVE,BODY,HB,HF,SH,K,W,G1,G2,G3,G4,G5,p,r,c,e,g,rep,rnd,arms,stars,palm,banana,floor,people,get T(){return T},get sw(){return sw}}};
})();
