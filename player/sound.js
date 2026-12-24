/* Soft Game Boy style effects, made in the browser (no audio files). SFX.play(name), SFX.toggle() */
{
let ac=null,out=null,on=true,held=false;try{on=localStorage['vn-sound']!=='off'}catch{}
function wake(){if(!on||held)return;try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=2400;out=ac.createGain();out.gain.value=.5;out.connect(f);f.connect(ac.destination)}if(ac.state==='suspended')ac.resume()}catch{ac=null}}
// one note: frequency, start, length, volume, wave, slide-to frequency
function n(f,at=0,len=.08,vol=.12,wave='square',to=0){const t=ac.currentTime+.005+at,o=ac.createOscillator(),g=ac.createGain();o.type=wave;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(g);g.connect(out);o.start(t);o.stop(t+len+.02)}
let nb=null;function hiss(at,len,vol,freq=1200){if(!nb){nb=ac.createBuffer(1,ac.sampleRate/2,ac.sampleRate);const d=nb.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){if(i%6===0)v=Math.random()*2-1;d[i]=v}}
  const t=ac.currentTime+.005+at,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;f.type='bandpass';f.frequency.value=freq;f.Q.value=.8;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(f);f.connect(g);g.connect(out);s.start(t);s.stop(t+len+.02)}
const tune=(a,step=.09,vol=.1,w='square')=>a.forEach((f,i)=>f&&n(f,i*step,step*1.5,vol,w));
const FX={
  type:()=>n(520,0,.022,.028,'square'), next:()=>n(660,0,.05,.09,'triangle',880), back:()=>n(560,0,.06,.09,'triangle',400),
  tap:()=>n(740,0,.05,.09,'triangle'), open:()=>tune([523,659,784],.05,.08), close:()=>tune([784,659,523],.05,.08), start:()=>tune([392,523,659,784,0,1047],.09,.1),
  right:()=>tune([659,784,1047],.08,.1), wrong:()=>{n(233,0,.14,.1,'triangle');n(175,.13,.24,.12,'triangle')}, quiz:()=>tune([587,0,587,880],.08,.09), end:()=>tune([523,659,784,1047,784,1047],.13,.1),
  wipein:()=>[196,247,294,370,440,523,587,740].forEach((f,i)=>n(f,i*.06,.06,.07,'triangle')), wipeout:()=>[740,587,523,440,370,294,247,196].forEach((f,i)=>n(f,i*.06,.06,.07,'triangle')),
  scene:()=>hiss(0,.18,.06,900), pop:()=>n(440,0,.07,.09,'triangle',760), ting:()=>{n(1568,0,.3,.09,'triangle');n(2093,.06,.35,.06,'triangle')},
  train:()=>[0,.16,.5,.66,1,1.16].forEach((t,i)=>hiss(t,.1,i%2?.09:.15,420)), whistle:()=>{n(740,0,.5,.06,'triangle',760);n(932,0,.5,.05,'triangle',950)},
  band:()=>tune([523,523,784,784,880,880,784],.12,.09), crash:()=>{hiss(0,.35,.22,1800);[1900,1500,2200,1200].forEach((f,i)=>n(f,.05+i*.07,.09,.05,'triangle'))},
  rip:()=>{hiss(0,.09,.16,2200);hiss(.1,.14,.18,1600)}, snake:()=>hiss(0,.5,.14,2300), swan:()=>tune([784,988,1175],.12,.07,'triangle'), thud:()=>n(140,0,.16,.22,'triangle',60), voice:()=>tune([880,1175,988,1319],.13,.07,'triangle'),
  water:()=>[0,.22,.4].forEach((t,i)=>{hiss(t,.2,.07,700-i*120);n(300-i*40,t,.12,.05,'triangle',420)}), night:()=>[0,.12,.24,.6,.72,.84].forEach(t=>n(2050,t,.05,.03,'triangle')),
  wings:()=>[0,.13,.26,.39].forEach(t=>hiss(t,.09,.12,700)), fire:()=>[0,.07,.18,.24,.37,.45].forEach((t,i)=>hiss(t,.05,.1+i%2*.05,1700)), shout:()=>tune([392,523,392,587],.11,.1,'triangle')};
addEventListener('pointerdown',wake,true);addEventListener('keydown',wake,true);
window.SFX={play(k){if(on&&ac&&!held&&FX[k])try{FX[k]()}catch{}},toggle(){on=!on;try{localStorage['vn-sound']=on?'on':'off'}catch{}wake();if(on)this.play('tap');return on},hold(v){held=v;try{v?ac?.suspend():wake()}catch{}},get on(){return on},names:Object.keys(FX)};
}
