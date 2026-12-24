/* Draws the scene in fine pixels and plays its frames. Needs window.ART.
   STAGE.set(bg, cast, prop) shows a scene; STAGE.talk(id or null) moves that person's mouth. */
{
const ROWS=260,SS=3,TICK=250; // 260 pixel rows; 4 ticks a second, so the frames can be counted
const TONE=[20,92,170,212,236,255],BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const cv=document.createElement('canvas'),cx=cv.getContext('2d');cv.id='pix';document.getElementById('art').append(cv);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=0,H=ROWS,s=1,ox=0,cache=new Map(),now=null,tick=0,held=false,talker=null,want=0,gen=0;
function size(){const e=document.getElementById('stage'),px=e.clientHeight/ROWS;W=Math.max(200,Math.ceil(e.clientWidth/px));cv.width=W;cv.height=H;
  s=Math.max(W/1600,H/740);ox=(W-1600*s)/2;cache=new Map();gen++;e.style.setProperty('--px',px+'px');}
// x position of a slot, pulled in a little on narrow screens so nobody is cut off
const slotX=k=>{const d=(ART.SLOT[k]??800)-800,f=Math.min(1,(W/2-50)/(560*s));return Math.round(W/2+d*s*f)};
async function pixels(svg,vb,w,h){
  const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*SS}" height="${h*SS}" viewBox="${vb}" preserveAspectRatio="none">${ART.defs}${svg}</svg>`);
  await im.decode();
  const t=document.createElement('canvas');t.width=w*SS;t.height=h*SS;const x=t.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);
  const d=x.getImageData(0,0,w*SS,h*SS).data,o=document.createElement('canvas');o.width=w;o.height=h;const oc=o.getContext('2d'),out=oc.createImageData(w,h),q=out.data,n=new Uint8Array(17),sum=new Uint16Array(17);
  for(let y=0;y<h;y++)for(let X=0;X<w;X++){let a=0,blk=0;n.fill(0);sum.fill(0);
    for(let j=0;j<SS;j++)for(let i=0;i<SS;i++){const k=((y*SS+j)*w*SS+X*SS+i)*4;if(d[k+3]<128)continue;a++;const v=d[k];if(v<34)blk++;n[v>>4]++;sum[v>>4]+=v}
    if(a<5)continue;let v;
    if(blk>=4)v=20;else{let b=0;for(let i=1;i<16;i++)if(n[i]>n[b])b=i;v=sum[b]/n[b];
      let c=0;while(c<4&&v>TONE[c+1])c++;const lo=TONE[c],hi=TONE[c+1];
      v=v-lo<8?lo:hi-v<8?hi:(v-lo)/(hi-lo)>(BAYER[(y%4)*4+X%4]+.5)/16?hi:lo}
    const k=(y*w+X)*4;q[k]=q[k+1]=q[k+2]=v;q[k+3]=255}
  oc.putImageData(out,0,0);return o}
function get(key,make){let c=cache.get(key);if(!c){c={img:null};c.p=make().then(i=>c.img=i,()=>{});cache.set(key,c)}return c}
const bg=(n,t)=>get('b'+n+t,()=>pixels(ART.bg(n,t),`${-ox/s} 0 ${W/s} ${H/s}`,W,H));
const VB=[-250,-300,500,800];
const who=(c,act)=>{const k=ART.scale(c.id)*s,w=Math.ceil(VB[2]*k),h=Math.ceil(VB[3]*k);return get('p'+[c.id,c.mood,c.v,act],()=>pixels(ART.person(c.id,c.mood,c.v,act),`${VB[0]} ${VB[1]} ${w/k} ${h/k}`,w,h))};
const card=n=>{const w=Math.ceil(300*s),h=Math.ceil(260*s);return get('c'+n,()=>pixels(ART.card(n),`-150 -130 ${w/s} ${h/s}`,w,h))};
const cardSlot=cast=>{const u=new Set(cast.map(c=>c.slot));return ['c','cr','cl','r','l'].find(k=>!u.has(k))||'c'};
function need(o,all){const l=[bg(o.bg,0),...o.cast.map(c=>who(c,''))];if(o.prop&&ART.has(o.prop))l.push(card(o.prop));
  if(all&&!calm){for(let t=1;t<ART.frames(o.bg);t++)l.push(bg(o.bg,t));for(const c of o.cast){l.push(who(c,'talk'));if(c.mood!=='sleep')l.push(who(c,'blink'))}}return Promise.all(l.map(x=>x.p))}
function paint(){if(!now)return;const o=now,F=ART.frames(o.bg),fast=ART.fast(o.bg),t=calm?0:(fast?tick:tick>>1)%F;
  const b=bg(o.bg,t).img||bg(o.bg,0).img;if(!b)return;cx.drawImage(b,0,0);
  const shake=fast&&o.bg!=='cover'&&!calm&&tick%4===1?1:0;
  o.cast.forEach((c,i)=>{const k=ART.scale(c.id)*s;let act='';
    if(!calm){if(talker&&talker.includes(c.id)&&tick%2)act='talk';else if((tick+i*7)%17===3&&c.mood!=='sleep')act='blink'}
    const m=who(c,act).img||who(c,'').img;if(!m)return;const bob=calm?0:((tick+i*3)>>2)%2;
    cx.drawImage(m,Math.round(slotX(c.slot)+VB[0]*k),Math.round((258+ART.drop(c.id))*s+VB[1]*k)+bob+shake)});
  if(o.prop&&ART.has(o.prop)){const m=card(o.prop).img;if(m)cx.drawImage(m,Math.round(slotX(cardSlot(o.cast))-150*s),Math.round(105*s)+(calm?0:[0,0,1,1][(tick>>1)%4]))}}
if(!calm)setInterval(()=>{if(held)return;tick++;if(!document.hidden)paint()},TICK);
window.STAGE={
  async set(b,cast,prop){const o={bg:b,cast,prop},id=++want;await need(o,false);if(id!==want)return;now=o;paint();need(o,true)},
  preload(b,cast,prop){return need({bg:b,cast,prop},false)},
  talk(ids){talker=ids},
  pause(v){held=v},
  // where a speaker stands, in screen pixels from the left; null when off screen
  x(id,cast,prop){const px=document.getElementById('stage').clientHeight/ROWS,c=cast.find(c=>c.id===id);if(c)return slotX(c.slot)*px;return id==='*'&&prop?slotX(cardSlot(cast))*px:null}};
size();let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{size();if(now)STAGE.set(now.bg,now.cast,now.prop);window.VN?.place()},150)});
}
