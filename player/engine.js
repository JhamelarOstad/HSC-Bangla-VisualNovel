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
let at=0,ans={},timer=0,left=null;
try{const o=JSON.parse(localStorage[KEY]||'{}');at=Math.min(o.at|0,steps.length-1);ans=o.ans||{};for(const k in ans)if(k.startsWith('NCTB ')){ans[k.replace('NCTB','বোর্ড বই')]=ans[k];delete ans[k]}}catch{}
const save=()=>{try{localStorage[KEY]=JSON.stringify({at,ans})}catch{}};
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
  timer=setInterval(()=>{n+=jump;if(n<=0)return;if(beat++%2===0)sfx('type');const k=a.slice(0,n).join('').length;put(vis,s,0,k);put(off,s,k);if(n>=a.length)finish()},60)}
function noise(s,p){ // what a step sounds like, given the step before it
  if(!p||p.sc!==s.sc)return sfx(fx[s.sc.id]||'scene');
  if(s.q)return sfx('next');
  if(s.prop&&s.prop!==p.prop)return sfx(fx['*'+s.prop]||'pop');
  sfx(s.by&&s.by!==p.by&&fx['@'+s.by]||'next')}
function show(typed,wait){const s=steps[at];save();
  document.querySelector('#bar i').style.width=(at+1)/steps.length*100+'%';
  $('place').textContent=s.sc.title+(s.sc.page?' | বোর্ড বই, পৃ. '+s.sc.page:'');$('mcq').hidden=!s.q;$('box').hidden=!!s.q;clearInterval(timer);timer=0;STAGE.talk(null);
  if(s.q){place();mcq(s)}else{
    STAGE.set(s.sc.bg,s.cast,s.prop);$('who').textContent=s.who;$('note').textContent=s.note;$('text').className=(s.bn?'bn':'')+(S.verse?' verse':'');left=s;if(S.retold){$('box').classList.toggle('orig',!!s.src);$('src').textContent=s.src?'মূল বইয়ের লাইন, পৃ. '+s.src:''}
    finish();place();typed&&!calm&&type(s,wait)}
  for(const n of steps.slice(at+1,at+4))n.q||STAGE.preload(n.sc.bg,n.cast,n.prop)}
// screen change for MCQ breaks: big blocks spread from the middle in countable frames, then clear the same way
let wiping=false;
function wipe(swap,into){if(calm)return swap();wiping=true;const c=$('wipe'),g=c.getContext('2d'),H=20,W=Math.ceil(H*$('stage').clientWidth/$('stage').clientHeight),F=8;
  c.width=W*4;c.height=H*4;c.hidden=false;sfx(into?'wipein':'wipeout');
  const when=(x,y)=>{const r=Math.sin(x*12.9898+y*78.233)*43758.5453;return Math.min(F-1,Math.floor((Math.hypot((x+.5-W/2)/W,(y+.5-H/2)/H)*1.25+(r-Math.floor(r))*.25)*F*.95))};
  let f=0;const id=setInterval(()=>{f++;const open=f>F+1,k=open?f-F-1:f;
    if(f===F+1)return swap(); // fully covered for this one frame
    if(open&&k>F){clearInterval(id);c.hidden=true;wiping=false;return}
    g.clearRect(0,0,c.width,c.height);g.fillStyle='#141414';
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const w=when(x,y),full=open?w>=k:w<k,half=w===(open?k-1:k);
      if(full)g.fillRect(x*4,y*4,4,4);else if(half)for(let i=0;i<8;i++)g.fillRect(x*4+(i%4),y*4+((i>>2)*2+(i%2)),1,1)}},60)}
const go=d=>{if(wiping)return;if(timer&&d>0)return finish();const n=at+d;if(n<0){sfx('back');return title()}if(n>=steps.length){sfx('end');return end()}
  const p=steps[at],q=steps[n].q;if(!p.q!==!q)return wipe(()=>{at=n;show(d>0,true);if(q)sfx('quiz')},!!q);at=n;d>0?noise(steps[n],p):sfx('back');if(d>0&&p.sc!==steps[n].sc&&!calm){const c=$('art');c.classList.remove('in');void c.offsetWidth;c.classList.add('in')}show(d>0)};
function mcq(s){const q=s.q,L='কখগঘ',done=ans[q.no],B=$('mcq');
  B.innerHTML=`<header><b>MCQ ${s.i+1}/${s.n}</b><span>${esc(q.tag)}</span></header><div class="body"><div>${q.stem?`<p class="stem">${esc(q.stem)}</p>`:''}<h2>${esc(q.q)}</h2>${q.ro?`<ol>${q.ro.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>নিচের কোনটি সঠিক?`:''}
  </div>
  <div>${q.o.map((o,i)=>`<button class="opt ${done==null?'':i===q.a?'ok':i===done?'no':''}" data-i="${i}">${L[i]}. ${esc(o)}</button>`).join('')}${done!=null?`<p class="why"><b>${done===q.a?'Correct!':'Correct answer: '+L[q.a]+'.'}</b> ${esc(q.why)}</p>${q.flag?`<p class="flag">${esc(q.flag)}</p>`:''}`:''}<span class="tag">${q.no.startsWith('বোর্ড')?'NCTB book, question '+q.no.slice(9):'Test Paper, question '+q.no}</span></div></div>
  <footer><button data-d="-1">Back</button><button data-d="1">${done==null?'Skip':'Next'}</button></footer>`;}
$('mcq').onclick=e=>{const b=e.target.closest('button');if(!b||wiping)return;const s=steps[at];
  if(b.dataset.d)return go(+b.dataset.d);
  if(ans[s.q.no]==null){ans[s.q.no]=+b.dataset.i;save();sfx(+b.dataset.i===s.q.a?'right':'wrong');mcq(s)}};
const all=Object.values(Q).flat(),score=l=>`${l.filter(q=>ans[q.no]===q.a).length}/${l.length}`;
function over(html,cls){clearInterval(timer);timer=0;STAGE.talk(null);const o=$('over');o.className=cls||'';o.innerHTML=html;o.hidden=false;$('tools').hidden=cls==='title';if(cls==='title'){$('box').hidden=$('mcq').hidden=$('tail').hidden=true;$('place').textContent=S.by}}
function shut(){$('over').hidden=true;$('tools').hidden=false}
// who made it, for stories with credits: true
const CREDITS=`<div class="credits">Directed by: Zamee<br><b>Built with Claude Opus 5.6</b><br>Beta tested by:<br>Zaima Khanam Warda, Radon'26<br>Fabliha Tasnim, Markup'26<br>Rehnuma Tarannum Prova, Nexus'26<br><small>${S.retold?'Retold from the':'Text:'} NCTB Bangla book, ${S.book||'সাহিত্যপাঠ'}</small></div>`;
function title(){const n=steps[at];if(!n.q)STAGE.preload(n.sc.bg,n.cast,n.prop);STAGE.set(COVER,[],'');over(`<a class="home" href="../">${S.home||'All stories'}</a><h1>${S.title}</h1><p>Tap the right side for next, the left side for back.</p><div>${at?'<button data-a="go">Continue</button><button data-a="new">Start over</button>':'<button data-a="new">Start</button>'}</div>${S.credits?CREDITS:''}`,'title');$('over').classList.toggle('cred',!!S.credits);$('over').classList.toggle('long',S.title.length>12)}
// retold stories say so before they start
function warn(){over(`<div class="warn"><h2>Before you start</h2><p>${S.warn||"The original is still under copyright, so it's retold here in our own words, with every event and detail kept. Read the original in your NCTB book, and don't quote this narration as the writer's words in exams."}</p><p><mark>Highlighted words</mark> are key words from the book. Lines with a page number are quoted from it.</p><button data-a="ok">OK, start the story</button></div>`)}
function end(){STAGE.set(COVER,[],'');over(`<h1>সমাপ্ত</h1><p>MCQ score: ${score(all)}</p><div><button data-a="last">Back</button><button data-a="retry">Clear answers and restart</button></div>`,'title')}
function menu(){if(wiping)return;if(timer)finish();sfx('open');over(`<button class="close" data-a="x">Close</button><h2>Scenes</h2><div class="list">${scenes.map((s,i)=>{const now=at>=s.at&&(!scenes[i+1]||at<scenes[i+1].at);return`<button data-s="${s.at}" class="${s.quiz?'q':''} ${now?'now':''}">${esc(s.title)}${s.quiz?' ('+score(Q[s.quiz])+')':''}</button>`}).join('')}</div>`)}
$('over').onclick=e=>{const b=e.target.closest('button');if(!b||wiping)return;if(b.dataset.s&&steps[+b.dataset.s].q)return wipe(()=>{at=+b.dataset.s;shut();show();sfx('quiz')},true);const a=b.dataset.a;if(a==='copy'){sfx('tap');const done=t=>b.textContent=t;try{navigator.clipboard.writeText(LINK).then(()=>done('Copied'),()=>done('Copy it from above'))}catch{done('Copy it from above')}return}sfx(a==='x'||a==='last'?'close':b.dataset.s?'tap':'start');
  if(a==='new'&&S.retold)return warn();if(a==='ok')at=0;
  if(b.dataset.s)at=+b.dataset.s;if(a==='new')at=0;if(a==='retry'){at=0;ans={}}if(a==='last')at=steps.length-1;
  shut();show(a!=='x'&&a!=='last')};
$('next').onclick=()=>go(1);$('back').onclick=()=>go(-1);$('menu').onclick=menu;
const label=()=>$('sound').textContent=SFX.on?'Sound on':'Sound off';label();$('sound').onclick=()=>{SFX.toggle();label()};
addEventListener('keydown',e=>{if(wiping)return;if(!$('over').hidden){if(e.key==='Escape'&&!$('over').className){sfx('close');shut();show()}return}
  if(e.key==='ArrowRight'||(e.key===' '&&!steps[at].q)){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
// full screen: some apps block it, so check that it really happened and otherwise say what to do
const D=document,isFull=()=>D.fullscreenElement||D.webkitFullscreenElement,relabel=()=>$('full').textContent=isFull()?'Exit full':'Full screen';
D.addEventListener('fullscreenchange',relabel);D.addEventListener('webkitfullscreenchange',relabel);
function noFull(){if(isFull()||!$('over').hidden)return;if(timer)finish();
  over(`<button class="close" data-a="x">Close</button><h2>Full screen is blocked here</h2><p>${/iPhone|iPod/.test(navigator.userAgent)?'iPhone may not allow it for websites. Open this link in Safari, tap Share, then Add to Home Screen, and start the story from the new icon.':"The app you opened this in doesn't allow it. Copy the link, paste it in Chrome, then tap Full screen there."}</p><p id="url">${esc(LINK)}</p><button class="copy" data-a="copy">Copy link</button>`)}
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
