/* Reusable visual novel player. Needs window.STORY, window.QUIZ, window.STAGE (stage.js) and window.SFX (sound.js). */
{
const $=i=>document.getElementById(i),S=window.STORY,Q=window.QUIZ,KEY='vn-'+S.key,COVER=S.cover||'cover',LINK=location.origin+location.pathname;
const esc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const steps=[],scenes=[];
{ let sc={},cast=[],prop='',note='';
  for(const raw of S.script.trim().split('\n')){ let l=raw.trim(),src=''; if(!l)continue;
    if(S.retold&&l[0]==='='){const i=l.indexOf('|');src=l.slice(1,i).trim();l=l.slice(i+1).trim()} // a line in the writer's own words, with its book page
    const c=l[0],rest=l.slice(1).trim();
    if(c==='#'){const[id,bg,title,page]=rest.split('|').map(x=>x.trim());sc={id,bg,title,page};cast=[];prop='';scenes.push({title,at:steps.length});}
    else if(c==='@')cast=rest?rest.split(/\s+/).map(x=>{const[id,mood='neutral',slot='c',v='']=x.split(':');return{id,mood,slot,v}}):[];
    else if(c==='*')prop=rest;
    else if(c==='>')note=rest;
    else if(c==='?'){scenes.push({title:'MCQ break',at:steps.length,quiz:rest});Q[rest].forEach((q,i)=>steps.push({sc,q,i,n:Q[rest].length,set:rest}));}
    else{ let who='',by='',text=l,bn=false; const m=l.match(/^(\w+):\s*(.+)$/);
      if(c==='~'){who=S.names[by=S.me||'anupam'];text='“'+rest+'”';bn=true}
      else if(m&&S.names[m[1]]){who=S.names[by=m[1]];text=S.retold&&!src?m[2]:'“'+m[2]+'”';bn=true}
      else if(src)text='“'+l+'”';
      const marks=[];if(S.retold)for(let i;(i=text.indexOf('['))>=0;){const j=text.indexOf(']',i);marks.push([i,j-1]);text=text.slice(0,i)+text.slice(i+1,j)+text.slice(j+1)} // [the writer's key words]
      if(S.verse)text=text.replace(/ \/ /g,'\n'); // poems keep their line breaks
      steps.push({sc,cast,prop,note,who,by,text,bn,src,marks});note='';}
  }}
let at=0,far=0,ans={},timer=0,left=null,paused=false;
try{const o=JSON.parse(localStorage[KEY]||'{}');at=Math.min(o.at|0,steps.length-1);far=Math.max(at,o.far|0);ans=o.ans||{};for(const k in ans)if(k.startsWith('NCTB ')){ans[k.replace('NCTB','বোর্ড বই')]=ans[k];delete ans[k]}}catch{}
const save=()=>{try{localStorage[KEY]=JSON.stringify({at,far,ans})}catch{}};
const seg=self.Intl&&Intl.Segmenter?new Intl.Segmenter('bn',{granularity:'grapheme'}):null;
const cut=t=>seg?[...seg.segment(t)].map(x=>x.segment):[...t];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sfx=k=>SFX.play(k),fx=S.sfx||{},on=(s,id)=>s.cast.some(c=>c.id===id);
// who the box points at: {ids, at} on screen, {off:true} for someone out of view, null for narration
function target(s){
  if(s.by){const l=[(S.as||{})[s.by]||s.by].flat(),ids=l.filter(i=>i==='*'?s.prop:on(s,i));
    return ids.length?{ids,at:ids.map(i=>STAGE.x(i,s.cast,s.prop)).reduce((a,b)=>a+b)/ids.length}:{off:true}}
  return null}
// sizes the box to its text, moves it beside the speaker and draws the pointer, all in whole pixels of the scene
function place(){const s=steps[at],box=$('box'),tail=$('tail'),st=$('stage');if(s.q||box.hidden){tail.hidden=true;return}
  const W=st.clientWidth,H=st.clientHeight,px=H/260,snap=v=>Math.round(v/px)*px,t=target(s),edge=px*4+8,side=t&&t.off?px*12:0,room=W-edge*2-side;
  box.style.left='0';box.style.width='';box.style.minWidth=s.who?$('who').offsetWidth+px*(t&&!t.off?30:10)+'px':''; // measure from the left edge, then fix the width before moving
  for(const f of [.42,.56,.7,.85,1]){box.style.maxWidth=room*f+'px';if(box.offsetHeight<H*.3)break}
  const w=box.offsetWidth,max=edge+side+room-w,tag=$('who').offsetWidth+px*17,mid=t?(t.off?0:t.at):W/2,left=snap(Math.max(edge+side,Math.min(max,mid-(t&&!t.off?Math.max(w/2,tag):w/2))));box.style.width=w+1+'px';box.style.left=left+'px';
  const who=$('who');who.style.left='';who.style.right='';tail.hidden=!t;if(!t)return;
  const g=tail.getContext('2d'),B='#141414',set=(cw,ch)=>{tail.width=cw;tail.height=ch;tail.style.width=cw*px+'px';tail.style.height=ch*px+'px'};
  if(t.off){ // points out of the picture, to the left
    set(12,13);for(let i=0;i<10;i++){const h=Math.max(1,Math.round((10-i)*.9)),x=11-i,y=6-(h>>1);g.fillStyle=B;g.fillRect(x-1,y-2,2,h+4);}
    for(let i=0;i<10;i++){const h=Math.max(1,Math.round((10-i)*.9));g.fillStyle='#fff';g.fillRect(11-i,6-(h>>1),1,h)}
    tail.style.left=left-px*12+'px';tail.style.top=box.offsetTop+box.offsetHeight/2-px*6+'px';return}
  let x=Math.max(left+px*10,Math.min(left+w-px*10,t.at));
  // the name sits at whichever end leaves room for the pointer
  const L=left+tag,Rt=left+w-tag,atLeft=x>=L||(x>Rt&&L-x<x-Rt)||(!!S.nameLeft&&L-x<px*40&&t.at<W/2);x=atLeft?Math.max(x,L):Math.min(x,Rt);
  if(!atLeft){who.style.left='auto';who.style.right=px*4+'px'}
  const lean=Math.max(-1,Math.min(1,(t.at-x)/(px*20)));
  set(36,20);
  const row=i=>{const n=Math.max(1,Math.round((i+1)*.8));return[Math.round(18+lean*(17-i)*.8-n/2),n]}; // 18 rows, widest at the box
  g.fillStyle=B;for(let i=0;i<18;i++){const[X,n]=row(i);g.fillRect(X-2,i,n+4,i>15?1:2)}
  g.fillStyle='#fff';for(let i=2;i<18;i++){const[X,n]=row(i);g.fillRect(X,i,n,1)}g.fillRect(row(17)[0],18,row(17)[1],2);
  tail.style.left=snap(x)-px*18+'px';tail.style.top=box.offsetTop-px*20+'px'}
// puts letters a to b of a line on screen, with the key words highlighted
function put(el,s,a=0,b=s.text.length){if(!s.marks.length){el.textContent=s.text.slice(a,b);return}
  const out=[];let at=a;for(const[i,j]of s.marks){const x=Math.max(i,a),y=Math.min(j,b);if(x>=y)continue;out.push(s.text.slice(at,x));const m=document.createElement('mark');m.textContent=s.text.slice(x,y);out.push(m);at=y}
  el.replaceChildren(...out,s.text.slice(at,b))}
function finish(){clearInterval(timer);timer=0;STAGE.talk(null);put($('text'),left);$('note').style.visibility=$('more').style.visibility=''}
// text arrives in small jumps, a few letters per beat
function type(s,wait){const t=s.text,a=cut(t),jump=a.length>120?3:2,who=target(s);let n=wait?-jump*7:0,beat=0;left=s;clearInterval(timer);$('note').style.visibility=$('more').style.visibility='hidden';
  const vis=document.createElement('span'),off=document.createElement('s');put(off,s);$('text').replaceChildren(vis,off);STAGE.talk(who&&who.ids||null);
  timer=setInterval(()=>{if(paused)return;n+=jump;if(n<=0)return;if(beat++%2===0)sfx('type');const k=a.slice(0,n).join('').length;put(vis,s,0,k);put(off,s,k);if(n>=a.length)finish()},60)}
function noise(s,p){ // what a step sounds like, given the step before it
  if(!p||p.sc!==s.sc)return sfx(fx[s.sc.id]||'scene');
  if(s.q)return sfx('next');
  if(s.prop&&s.prop!==p.prop)return sfx(fx['*'+s.prop]||'pop');
  sfx(s.by&&s.by!==p.by&&fx['@'+s.by]||'next')}
function show(typed,wait){const s=steps[at];far=Math.max(far,at);save();
  document.querySelector('#bar i').style.width=(at+1)/steps.length*100+'%';
  $('place').textContent=s.sc.title+(s.sc.page?' | বোর্ড বই, পৃ. '+s.sc.page:'');$('mcq').hidden=!s.q;$('box').hidden=!!s.q;clearInterval(timer);timer=0;STAGE.talk(null);
  if(s.q){place();mcq(s)}else{
    STAGE.set(s.sc.bg,s.cast,s.prop);$('who').textContent=s.who;$('note').textContent=s.note;$('text').className=(s.bn?'bn':'')+(S.verse?' verse':'');left=s;if(S.retold){$('box').classList.toggle('orig',!!s.src);$('src').textContent=s.src?'মূল বইয়ের লাইন, পৃ. '+s.src:''}
    finish();place();typed&&!calm&&type(s,wait)}
  for(const n of steps.slice(at+1,at+4))n.q||STAGE.preload(n.sc.bg,n.cast,n.prop)}
// screen change for MCQ breaks: big blocks spread from the middle in countable frames, then clear the same way
let wiping=false;
function wipe(swap,into,color='#141414'){if(calm)return swap();wiping=true;const c=$('wipe'),g=c.getContext('2d'),H=20,W=Math.ceil(H*$('stage').clientWidth/$('stage').clientHeight),F=8;
  c.width=W*4;c.height=H*4;c.hidden=false;sfx(into?'wipein':'wipeout');
  const when=(x,y)=>{const r=Math.sin(x*12.9898+y*78.233)*43758.5453;return Math.min(F-1,Math.floor((Math.hypot((x+.5-W/2)/W,(y+.5-H/2)/H)*1.25+(r-Math.floor(r))*.25)*F*.95))};
  let f=0;const id=setInterval(()=>{f++;const open=f>F+1,k=open?f-F-1:f;
    if(f===F+1)return swap(); // fully covered for this one frame
    if(open&&k>F){clearInterval(id);c.hidden=true;wiping=false;return}
    g.clearRect(0,0,c.width,c.height);g.fillStyle=color;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const w=when(x,y),full=open?w>=k:w<k,half=w===(open?k-1:k);
      if(full)g.fillRect(x*4,y*4,4,4);else if(half)for(let i=0;i<8;i++)g.fillRect(x*4+(i%4),y*4+((i>>2)*2+(i%2)),1,1)}},60)}
const open=()=>{const q=steps[at].q;return q&&ans[q.no]==null}; // an MCQ still waiting for its answer
// how far the Scenes list may jump: up to the first unanswered MCQ, or the furthest screen already reached
const limit=()=>{const i=steps.findIndex(s=>s.q&&ans[s.q.no]==null);return i<0?steps.length:Math.max(i,far)};
const go=d=>{if(wiping||paused)return;if(d>0&&open()){const m=document.querySelector('#mcq .must');sfx('back');m.classList.remove('nudge');void m.offsetWidth;m.classList.add('nudge');return}if(timer&&d>0)return finish();const n=at+d;if(n<0){sfx('back');return title()}if(n>=steps.length){sfx('end');return end()}
  const p=steps[at],q=steps[n].q;if(!p.q!==!q)return wipe(()=>{at=n;show(d>0,true);if(q)sfx('quiz')},!!q);at=n;d>0?noise(steps[n],p):sfx('back');if(d>0&&p.sc!==steps[n].sc&&!calm){const c=$('art');c.classList.remove('in');void c.offsetWidth;c.classList.add('in')}show(d>0)};
function mcq(s){const q=s.q,L='কখগঘ',done=ans[q.no],B=$('mcq');
  B.innerHTML=`<header><b>MCQ ${s.i+1}/${s.n}</b><span>${esc(q.tag)}</span></header><div class="body"><div>${q.stem?`<p class="stem">${esc(q.stem)}</p>`:''}<h2>${esc(q.q)}</h2>${q.ro?`<ol>${q.ro.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>নিচের কোনটি সঠিক?`:''}
  </div>
  <div>${q.o.map((o,i)=>`<button class="opt ${done==null?'':i===q.a?'ok':i===done?'no':''}" data-i="${i}">${L[i]}. ${esc(o)}</button>`).join('')}${done!=null?`<p class="why"><b>${done===q.a?'Correct!':'Correct answer: '+L[q.a]+'.'}</b> ${esc(q.why)}</p>${q.flag?`<p class="flag">${esc(q.flag)}</p>`:''}`:''}<span class="tag">${q.no.startsWith('বোর্ড')?'NCTB book, question '+q.no.slice(9):'Test Paper, question '+q.no}</span></div></div>
  <footer>${done==null?'<p class="must">Choose an answer to go on</p>':'<button data-d="1">Next</button>'}</footer>`;}
// which side of the screen was tapped; on an upright phone the page is turned, so left is up
const upright=matchMedia('(orientation:portrait) and (max-width:700px)'),leftSide=e=>(upright.matches?e.clientY/innerHeight:e.clientX/innerWidth)<.4;
$('mcq').onclick=e=>{if(wiping||paused)return;const b=e.target.closest('button'),s=steps[at];
  if(!b)return go(leftSide(e)?-1:1);if(b.dataset.d)return go(1);
  if(ans[s.q.no]==null){ans[s.q.no]=+b.dataset.i;save();sfx(+b.dataset.i===s.q.a?'right':'wrong');mcq(s)}};
const all=Object.values(Q).flat(),score=l=>`${l.filter(q=>ans[q.no]===q.a).length}/${l.length}`;
function over(html,cls){clearInterval(timer);timer=0;STAGE.talk(null);const o=$('over');o.className=cls||'';o.innerHTML=html;o.hidden=false;$('tools').hidden=!!cls;if(cls==='title'){$('box').hidden=$('mcq').hidden=$('tail').hidden=true;$('place').textContent=S.by}}
function shut(){ended=false;$('over').hidden=true;$('tools').hidden=false}
// who made it, for stories with credits: true
const CREDITS=`<div class="credits">Directed by: Zamee<br><b>Built with Claude Opus 5.6</b><br>Beta tested by:<br>Zaima Khanam Warda, Radon'26<br>Fabliha Tasnim, Markup'26<br>Rehnuma Tarannum Prova, Nexus'26<br><small>Text: NCTB Bangla book, ${S.book||'সাহিত্যপাঠ'}</small></div>`;
function title(){const n=steps[at];if(!n.q)STAGE.preload(n.sc.bg,n.cast,n.prop);STAGE.set(COVER,[],'');over(`<a class="home" href="../">${S.home||'All stories'}</a><h1>${S.title}</h1><p>Tap the right side for next, the left side for back.</p><div>${at?'<button data-a="go">Continue</button><button data-a="new">Start over</button>':'<button data-a="new">Start</button>'}</div>${S.credits?CREDITS:''}`,'title');$('over').classList.toggle('cred',!!S.credits);$('over').classList.toggle('long',S.title.length>12)}
// retold stories say so before they start, on a red screen
const RED='#b8101f';
function warn(){wipe(()=>over(`<div class="warn"><i class="sign"></i><h2>Before you start</h2><p>${S.warn||"The original is still under copyright, so it's retold here in our own words, with every event and detail kept. Read the original in your NCTB book, and don't quote this narration as the writer's words in exams."}</p><p><mark>Highlighted words</mark> are key words from the book. Lines with a page number are quoted from it.</p><button data-a="ok">OK, start the story</button></div>`,'red'),true,RED)}
let ended=false; // the last screen, where a tap on the left goes back into the story
function end(){STAGE.set(COVER,[],'');over(`<h1>${S.next?'পর্ব শেষ':'সমাপ্ত'}</h1>${all.length?`<p>MCQ score: ${score(all)}</p>`:''}<div><button data-a="retry">Clear answers and restart</button><button data-a="on">${S.next?'Next part':'Next'}</button></div>`,'title');ended=true}
// what follows the last screen: the next part of a long story, or the goodbye screen
const onward=()=>{if(S.next){sfx('start');location.href=S.next}else outro()};
/* The goodbye screen is smooth Material You on purpose, unlike the pixel look before it.
   A shape with n round lobes grows from the middle, and the screen appears through a second one just behind it. */
const lobes=(n,d,R,turn=0,x='50%',y='50%',u='px')=>'polygon('+Array.from({length:144},(_,i)=>{const a=i/144*2*Math.PI,q=R*(1+d*Math.cos(n*a))/(1+d);return`calc(${x} + ${(q*Math.cos(a+turn)).toFixed(2)}${u}) calc(${y} + ${(q*Math.sin(a+turn)).toFixed(2)}${u})`}).join()+')';
function outro(){const st=$('stage'),o=document.createElement('section');o.id='outro';
  o.innerHTML='<div class="sheet"></div><div class="bye"><i class="c12"></i><i class="c6"></i><i class="c4"></i><div><b>Visit</b><a href="https://jhamelar-ostad.s.gy" target="_blank" rel="noopener">jhamelar-ostad.s.gy</a><b>for more</b></div></div>';
  [['c12',12,.055],['c6',6,.1],['c4',4,.17]].forEach(([k,n,d])=>o.querySelector('.'+k).style.clipPath=lobes(n,d,50,0,'50%','50%','%'));
  o.onclick=e=>{if(!e.target.closest('a')&&leftSide(e))farewell()};st.append(o);
  if(calm)return;const R=Math.hypot(st.clientWidth,st.clientHeight)/2*1.25,grow=Array.from({length:13},(_,i)=>({clipPath:lobes(9,.075,R*i/12,i/12*.7)}));
  [['.sheet',0],['.bye',70]].forEach(([k,delay])=>o.querySelector(k).animate(grow,{duration:620,delay,easing:'cubic-bezier(.2,0,0,1)',fill:'backwards'}));o.classList.add('go')}
function farewell(){$('outro')?.remove()}
function menu(){if(wiping||paused)return;if(timer)finish();sfx('open');const max=limit(),shut=scenes.some(s=>s.at>max);over(`<button class="close" data-a="x">Close</button><h2>Scenes</h2>${shut?'<p>Answer the MCQs on the way to unlock the rest.</p>':''}<div class="list">${scenes.map((s,i)=>{const now=at>=s.at&&(!scenes[i+1]||at<scenes[i+1].at);const no=s.at>max;return`<button data-s="${s.at}" class="${s.quiz?'q':''} ${now?'now':''}" ${no?`disabled aria-label="${esc(s.title)}, locked"`:''}>${no?LOCK:''}${esc(s.title)}${s.quiz?' ('+score(Q[s.quiz])+')':''}</button>`}).join('')}</div>`)}
const last=()=>{sfx('close');at=steps.length-1;shut();show()};
$('over').onclick=e=>{const b=e.target.closest('button');if(wiping||paused)return;if(!b){if(ended)leftSide(e)?last():onward();return}if(b.dataset.a==='on')return onward();if(b.dataset.s&&steps[+b.dataset.s].q)return wipe(()=>{at=+b.dataset.s;shut();show();sfx('quiz')},true);const a=b.dataset.a;if(a==='copy'){sfx('tap');const done=t=>b.textContent=t;try{navigator.clipboard.writeText(LINK).then(()=>done('Copied'),()=>done('Copy it from above'))}catch{done('Copy it from above')}return}sfx(a==='x'?'close':b.dataset.s?'tap':'start');
  if(a==='new'&&S.retold)return warn();if(a==='ok')return wipe(()=>{at=0;shut();show(true,true)},false,RED);
  if(b.dataset.s)at=+b.dataset.s;if(a==='new')at=0;if(a==='retry'){at=far=0;ans={}}
  shut();show(a!=='x')};
// the corner buttons: pixel icons, one character per pixel
const ICON={
  lock:['....####....','...######...','..##....##..','..##....##..','..##....##..','.##########.','.##########.','.####..####.','.####..####.','.##########.','.##########.','............'],
  full:['####....####','#..........#','#..........#','#..........#','............','............','............','............','#..........#','#..........#','#..........#','####....####'],
  exit:['...#....#...','...#....#...','...#....#...','####....####','............','............','............','............','####....####','...#....#...','...#....#...','...#....#...'],
  sound:['.....#......','....##....#.','...###..#..#','######...#.#','######...#.#','######...#.#','######...#.#','######...#.#','######...#.#','...###..#..#','....##....#.','.....#......'],
  mute:['.....#......','....##......','...###......','######.#...#','######.##.##','######..###.','######...#..','######..###.','######.##.##','...###.#...#','....##......','.....#......'],
  pause:['............','.###....###.','.###....###.','.###....###.','.###....###.','.###....###.','.###....###.','.###....###.','.###....###.','.###....###.','.###....###.','............'],
  play:['..##........','..####......','..######....','..########..','..#########.','..##########','..##########','..#########.','..########..','..######....','..####......','..##........']};
const draw=k=>'<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true"><path d="'+ICON[k].map((r,y)=>[...r].map((c,x)=>c==='#'?`M${x} ${y}h1v1h-1z`:'').join('')).join('')+'"/></svg>',LOCK=draw('lock');
const icon=(b,k,name)=>{b.innerHTML=draw(k);b.setAttribute('aria-label',b.title=name)};
if(!$('hold')){const b=document.createElement('button');b.id='hold';$('menu').before(b)}
const still=document.createElement('div');still.id='still';still.hidden=true;still.innerHTML='<b>Paused</b>';$('tools').before(still);
function hold(){if(wiping)return;if(!paused)sfx('tap');paused=!paused;STAGE.pause(paused);SFX.hold(paused);if(!paused)sfx('tap');still.hidden=!paused;$('stage').classList.toggle('paused',paused);$('menu').disabled=paused;icon($('hold'),paused?'play':'pause',paused?'Play':'Pause')}
icon($('hold'),'pause','Pause');$('hold').onclick=hold;
$('next').onclick=()=>go(1);$('back').onclick=()=>go(-1);$('menu').onclick=menu;
const label=()=>icon($('sound'),SFX.on?'sound':'mute',SFX.on?'Sound is on':'Sound is off');label();$('sound').onclick=()=>{SFX.toggle();label()};
addEventListener('keydown',e=>{if(wiping)return;if($('outro')){if(e.key==='ArrowLeft')farewell();return}if(e.key==='p'&&!$('tools').hidden)return hold();if(paused)return;if(!$('over').hidden){if(ended&&e.key==='ArrowLeft')return last();if(ended&&e.key==='ArrowRight')return onward();if(e.key==='Escape'&&!$('over').className){sfx('close');shut();show()}return}
  if(e.key==='ArrowRight'||(e.key===' '&&!steps[at].q)){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
// full screen: some apps block it, so check that it really happened and otherwise say what to do
const D=document,isFull=()=>D.fullscreenElement||D.webkitFullscreenElement,relabel=()=>icon($('full'),isFull()?'exit':'full',isFull()?'Exit full screen':'Full screen');relabel();
D.addEventListener('fullscreenchange',relabel);D.addEventListener('webkitfullscreenchange',relabel);
function noFull(){if(paused||isFull()||!$('over').hidden)return;if(timer)finish();
  over(`<button class="close" data-a="x">Close</button><h2>Full screen is blocked here</h2><p>${/iPhone|iPod/.test(navigator.userAgent)?'iPhone may not allow it for websites. Open this link in Safari, tap Share, then Add to Home Screen, and start the story from the new icon.':"The app you opened this in doesn't allow it. Copy the link, paste it in Chrome, then tap the full screen icon (four corners) there."}</p><p id="url">${esc(LINK)}</p><button class="copy" data-a="copy">Copy link</button>`)}
async function full(){if(wiping)return;sfx('tap');const e=D.documentElement;
  if(isFull()){try{await(D.exitFullscreen||D.webkitExitFullscreen).call(D)}catch{}return}
  const ask=e.requestFullscreen||e.webkitRequestFullscreen;if(!ask)return noFull();
  const wait=setTimeout(noFull,1200);
  try{await ask.call(e);if(isFull()){clearTimeout(wait);await screen.orientation?.lock?.('landscape')}}catch{if(!isFull()){clearTimeout(wait);noFull()}}}
$('full').onclick=full;$('full').hidden=!!navigator.standalone; // already full screen when opened from an iPhone home screen icon
window.VN={steps,scenes,jump:n=>{at=n;shut();show()},type:()=>show(true),place,target};
document.fonts?.ready.then(place);document.fonts?.addEventListener?.('loadingdone',place); // letters change size when the web font arrives
title();
}
