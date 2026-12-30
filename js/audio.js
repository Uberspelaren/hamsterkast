// Everything is synthesised, there are no sound files.
let A=null,master,sfx,mus,noise,windG,windF,boostG,boostF,opt={sound:true,music:true};
export function setOpt(o){opt=o;if(!A)return;sfx.gain.setTargetAtTime(o.sound?.8:0,A.currentTime,.05);mus.gain.setTargetAtTime(o.music?.34:0,A.currentTime,.1);}
export function unlock(){ if(A){if(A.state!=='running'&&!document.hidden)A.resume();return;} const K=window.AudioContext||window.webkitAudioContext;if(!K)return;
  A=new K();const comp=A.createDynamicsCompressor();master=A.createGain();master.gain.value=.7;master.connect(comp);comp.connect(A.destination);sfx=A.createGain();mus=A.createGain();sfx.connect(master);mus.connect(master);
  noise=A.createBuffer(1,A.sampleRate,A.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const loop=(type,f)=>{const s=A.createBufferSource();s.buffer=noise;s.loop=true;const fl=A.createBiquadFilter();fl.type=type;fl.frequency.value=f;const g=A.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(sfx);s.start();return[g,fl];};
  [windG,windF]=loop('bandpass',400);[boostG,boostF]=loop('lowpass',700);setOpt(opt);next=A.currentTime+.1;setInterval(sched,90); }
document.addEventListener('visibilitychange',()=>{if(A)document.hidden?A.suspend():A.resume();});
const now=()=>A.currentTime;
function tone(f,t,d,{type='triangle',v=.2,to,dest=sfx,at=.005}={}){const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(dest);o.start(t);o.stop(t+d+.02);}
function hiss(t,d,f0,f1,v=.3,type='bandpass',dest=sfx){const s=A.createBufferSource();s.buffer=noise;s.loop=true;const f=A.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);const g=A.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(f);f.connect(g);g.connect(dest);s.start(t,Math.random()*.5);s.stop(t+d);}
const P=[0,2,4,7,9];
const S={
  click:t=>tone(620,t,.06,{v:.12}), no:t=>tone(170,t,.16,{type:'square',v:.06,to:120}),
  lock:t=>{tone(440,t,.08,{v:.16});tone(660,t+.05,.1,{v:.16});},
  launch:(t,o)=>{const k=o.tier/17;hiss(t,.5+k*.6,300+k*500,2600+k*3000,.4);tone(160-60*k,t,.3+k*.7,{type:k>.55?'sawtooth':'triangle',v:.26,to:k>.55?900:60});if(k>.4)tone(50,t,.8,{type:'sine',v:.5,to:28});tone(900,t+.03,.25,{type:'sine',v:.12,to:1700});},
  perfect:t=>[0,4,7,12].forEach((n,i)=>tone(660*2**(n/12),t+i*.05,.25,{v:.14})),
  coin:(t,o)=>{const n=Math.min(o.n||0,40)%15;const f=784*2**((P[n%5]+12*Math.floor(n/5))/12);tone(f,t,.12,{type:'square',v:.045});tone(f*1.5,t+.04,.16,{type:'square',v:.035});},
  seed:t=>[0,7,12,16,19].forEach((n,i)=>tone(880*2**(n/12),t+i*.06,.4,{type:'sine',v:.13})),
  fuel:t=>{hiss(t,.35,3000,900,.2,'highpass');tone(300,t,.2,{to:700,v:.12});},
  ring:t=>{hiss(t,.4,600,3200,.25);tone(500,t,.3,{type:'sine',to:1100,v:.12});},
  bounce:(t,o)=>{const k=Math.min(1,(o.imp||10)/50);tone(190+80*k,t,.16+.1*k,{type:'sine',v:.18+.25*k,to:70});tone(700,t+.02,.09,{type:'sine',v:.06,to:1250});},
  helper:t=>{tone(180,t,.32,{type:'sine',v:.4,to:640});tone(270,t,.32,{v:.13,to:960});},
  slam:t=>{hiss(t,.35,900,120,.5,'lowpass');tone(90,t,.4,{type:'sine',v:.55,to:40});tone(240,t+.05,.4,{v:.2,to:1100});},
  jackpot:t=>{[0,4,7,12,16,19,24,28].forEach((n,i)=>{tone(523*2**(n/12),t+i*.055,.35,{type:'square',v:.07});});hiss(t,.7,400,5000,.35);tone(80,t,.5,{type:'sine',v:.5,to:320});},
  ignite:(t,o)=>{const k=(o.b||0)/8;hiss(t,.35+k*.2,5000,300,.55,'lowpass');tone(120+40*k,t,.3,{type:'square',v:.16,to:45});tone(260,t,.35,{type:'sawtooth',v:.12,to:900+700*k});tone(60,t,.4,{type:'sine',v:.6,to:30});},
  overdrive:t=>{hiss(t,.6,800,7000,.4);[0,7,12].forEach((n,i)=>tone(330*2**(n/12),t+i*.05,.4,{type:'sawtooth',v:.1,to:660*2**(n/12)}));},
  star:(t,o)=>{const n=Math.min(o.n||0,60)%15,f=1047*2**((P[n%5]+12*Math.floor(n/5))/12);tone(f,t,.22,{type:'sine',v:.1});tone(f*2,t+.03,.3,{type:'triangle',v:.05});},
  planet:t=>{tone(55,t,.9,{type:'sine',v:.8,to:30});hiss(t,.5,300,3000,.35);[0,7,12,16,19,24].forEach((n,i)=>tone(262*2**(n/12),t+i*.05,.7,{type:'square',v:.06}));},
  rocket:t=>{hiss(t,3.2,300,2600,.8,'lowpass');tone(45,t,3,{type:'sawtooth',v:.25,to:140});tone(220,t+.1,2.6,{type:'sine',v:.12,to:1500});},
  smash:t=>{hiss(t,.5,6000,90,.7,'lowpass');tone(70,t,.7,{type:'sine',v:.8,to:26});tone(1400,t,.5,{type:'square',v:.07,to:180});[0,7,12,19,24].forEach((n,i)=>tone(392*2**(n/12),t+.22+i*.05,.5,{type:'sawtooth',v:.07}));},
  upgrade:t=>{hiss(t,.12,3000,900,.35);tone(110,t,.25,{type:'square',v:.16,to:70});tone(220,t+.14,.4,{type:'sawtooth',v:.09,to:880});[0,4,7,12].forEach((n,i)=>tone(784*2**(n/12),t+.25+i*.05,.3,{v:.13}));},
  bad:t=>{tone(230,t,.25,{type:'sawtooth',v:.12,to:90});}, wind:t=>[0,5,9].forEach((n,i)=>tone(392*2**(n/12),t+i*.07,.25,{v:.16})),
  end:t=>[7,4,0].forEach((n,i)=>tone(262*2**(n/12),t+i*.13,.3,{v:.15})),
  buy:t=>{tone(988,t,.09,{type:'square',v:.06});tone(1319,t+.08,.35,{type:'square',v:.06});hiss(t,.08,5000,3000,.1,'highpass');},
  card:t=>[0,4,7,12,7,12].forEach((n,i)=>tone(523*2**(n/12),t+[0,.09,.18,.27,.4,.49][i],.35,{v:.16})),
  africa:t=>{[0,4,7,12,16,19,24].forEach((n,i)=>{tone(392*2**(n/12),t+i*.11,.9,{v:.17});tone(196*2**(n/12),t+i*.11,.9,{type:'sine',v:.14});});},
};
export function play(k,o={}){if(A&&opt.sound&&A.state==='running'&&S[k])S[k](now()+.001,o);}
export function flight(v,boost,on){if(!A)return;const t=now();windG.gain.setTargetAtTime(on?Math.min(.22,v/600):0,t,.12);windF.frequency.setTargetAtTime(250+v*9,t,.12);boostG.gain.setTargetAtTime(boost?.75:0,t,.03);boostF.frequency.setTargetAtTime(600+v*8,t,.1);}
// Three original tunes in the spirit of 90s tracker modules: fast pulse arpeggios, octave bass, a pulse lead with echo and a noise kit.
// One character is a sixteenth note. Lead digits are scale steps (a = 10, b = 11 ...), "-" holds, "." rests. Drums: k kick, s snare, h hat, o open hat.
const MIN=[0,2,3,5,7,8,10],DOR=[0,2,3,5,7,9,10],MAJ=[0,2,4,5,7,9,10],PHR=[0,1,4,5,7,8,10];
const SONGS=[
 {bpm:138,root:50,sc:DOR,form:'AABA',A:{ch:[0,6,3,4],l:['4-.4-.7-4.2-4---','6-.6-.8-6.5-4---','5-.5-.7-9-7-5-7-','8-6-4-6-8---6-4-']},B:{ch:[5,6,0,3],l:['7-7.9---7-5-7---','8-8.a---8-6-8---','b---9-7-9-7-4---','7-5-3-5-7-8-9-8-']},
  bass:'0.0707.00.070707',dr:'k.h.s.hkk.h.s.hh',arp:[0,2,4,7],duty:.25},
 {bpm:148,root:48,sc:MAJ,form:'ABAB',A:{ch:[0,3,6,3],l:['7-9-b-9-7.7.4---','a-a-7-5-7---5-3-','8-8.6-8-a---8-6-','7-5-7-9-a-9-7-5-']},B:{ch:[5,3,0,4],l:['9---7-5-9-7-9---','7---5-3-7-5-7-a-','b-9-7-4-7-9-b---','8-8.9-8-6-4-6-8-']},
  bass:'0.7.0.700.7.0707',dr:'k.h.s.h.k.k.s.ho',arp:[0,4,2,7],duty:.5},
 {bpm:128,root:45,sc:PHR,form:'AABA',A:{ch:[0,0,1,0],l:['7.77.7.8-7.4-2--','4.44.4.5-4.2-0--','5.55.8-7.5.8-9--','7-8-7-5-4-5-4---']},B:{ch:[3,1,5,0],l:['7--a--9-7--5--7-','8--5--7-8--9--8-','9--7--9-c--a--9-','b-9-7-8-7-4-7---']},
  bass:'0..0..7.0..70.7.',dr:'k..hk.h.s..hk.sh',arp:[0,4,7,2],duty:.125},
 // space: slow, wide and glittering
 {bpm:112,root:45,sc:MIN,form:'AABA',A:{ch:[0,5,3,6],l:['b-------9---7---','c-----b---9-----','a-------7---9---','8---9---b-------']},B:{ch:[5,6,0,4],l:['e---c---b-------','d---b---a-------','b---9---7---4---','6---8---b---d---']},
  bass:'0.....0...7.....',dr:'k.....h.s..h..h.',arp:[0,4,7,9],duty:.5},
 // deep in the galaxy: driving and proud
 {bpm:134,root:47,sc:MIN,form:'AABA',A:{ch:[0,5,2,6],l:['7---b---a-9-7---','5---9---8-7-5---','9-9.b---9-7-9---','8-a-d---b-a-8---']},B:{ch:[3,5,0,4],l:['a-a.c-a-8-a-c---','c---e---c-9-7---','b-9-b-e-b-9-7-9-','b---a---8-6-8-b-']},
  bass:'0.7.0.7.0.7.0077',dr:'k.h.s.h.k.khs.ho',arp:[0,2,4,7],duty:.25},
];
let next=0,i=0,song=0,want=0,calm=0,echo=null,waves={};
export function mood(k,c=0){want=k;calm=c;}
const pulse=d=>{if(!waves[d]){const n=24,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++){re[k]=2/(k*Math.PI)*Math.sin(2*Math.PI*k*d);im[k]=2/(k*Math.PI)*(1-Math.cos(2*Math.PI*k*d));}waves[d]=A.createPeriodicWave(re,im);}return waves[d];};
const hz=(s,deg,oct=0)=>440*2**((s.root+s.sc[((deg%7)+7)%7]+12*(Math.floor(deg/7)+oct)-69)/12);
function chip(f,t,d,duty,v,{vib=0,dest=mus}={}){const o=A.createOscillator(),g=A.createGain();o.setPeriodicWave(pulse(duty));o.frequency.setValueAtTime(f,t);if(vib&&d>.2)for(let q=.14;q<d;q+=.045)o.frequency.linearRampToValueAtTime(f*(1+vib*Math.sin(q*40)),t+q);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.linearRampToValueAtTime(v*.55,t+Math.min(d*.6,.12));g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(dest);o.start(t);o.stop(t+d+.01);}
function sched(){ if(!A||A.state!=='running'){return;} if(next<now())next=now()+.05;
  if(!echo){echo=A.createGain();const d=A.createDelay(1),fb=A.createGain();d.delayTime.value=.32;fb.gain.value=.32;echo.connect(mus);echo.connect(d);d.connect(fb);fb.connect(d);fb.connect(mus);}
  while(next<now()+.25){ let s=SONGS[song];if(i%16===0&&want!==song){song=want;i=0;s=SONGS[song];}
    const d=60/s.bpm/4,t=next,n=i%16,bar=Math.floor(i/16),part=s[s.form[Math.floor(bar/4)%s.form.length]],ch=part.ch[bar%4],line=part.l[bar%4],pass=Math.floor(bar/16)%2;
    if(opt.music){
      const b=s.bass[n];if(b!=='.')tone(hz(s,ch+ +b,-1),t,d*1.5,{type:'triangle',v:calm?.3:.5,dest:mus});
      if(!calm||n%2===0)chip(hz(s,ch+s.arp[(calm?n/2:n)%4],1),t,d*(calm?1.8:.8),s.duty,calm?.05:.045+.03*(n%4===0));
      if(!calm){ const q=line[n];
        if(q!=='-'&&q!=='.'){let L=1;while(n+L<16&&line[n+L]==='-')L++;const deg=parseInt(q,16);chip(hz(s,deg,1),t,d*L*.94,.25,.17,{vib:.007,dest:echo});if(pass)chip(hz(s,deg-2,1),t,d*L*.9,.5,.06);}
        const r=bar%4===3&&n>11?(n%2?'s':'k'):s.dr[n];
        if(r==='k')tone(150,t,.13,{type:'sine',v:.75,to:42,dest:mus});else if(r==='s'){hiss(t,.13,2600,1500,.42,'bandpass',mus);tone(210,t,.08,{v:.28,to:120,dest:mus});}else if(r==='h')hiss(t,.035,8000,7000,.13,'highpass',mus);else if(r==='o')hiss(t,.14,8000,6500,.13,'highpass',mus);} }
    i++;next+=d; } }
if(SONGS.some(s=>s.bass.length!==16||s.dr.length!==16||[...s.A.l,...s.B.l].some(l=>l.length!==16)))console.error('bad pattern');
