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
  bad:t=>{tone(230,t,.25,{type:'sawtooth',v:.12,to:90});}, wind:t=>[0,5,9].forEach((n,i)=>tone(392*2**(n/12),t+i*.07,.25,{v:.16})),
  end:t=>[7,4,0].forEach((n,i)=>tone(262*2**(n/12),t+i*.13,.3,{v:.15})),
  buy:t=>{tone(988,t,.09,{type:'square',v:.06});tone(1319,t+.08,.35,{type:'square',v:.06});hiss(t,.08,5000,3000,.1,'highpass');},
  card:t=>[0,4,7,12,7,12].forEach((n,i)=>tone(523*2**(n/12),t+[0,.09,.18,.27,.4,.49][i],.35,{v:.16})),
  africa:t=>{[0,4,7,12,16,19,24].forEach((n,i)=>{tone(392*2**(n/12),t+i*.11,.9,{v:.17});tone(196*2**(n/12),t+i*.11,.9,{type:'sine',v:.14});});},
};
export function play(k,o={}){if(A&&opt.sound&&A.state==='running'&&S[k])S[k](now()+.001,o);}
export function flight(v,boost,on){if(!A)return;const t=now();windG.gain.setTargetAtTime(on?Math.min(.22,v/600):0,t,.12);windF.frequency.setTargetAtTime(250+v*9,t,.12);boostG.gain.setTargetAtTime(boost?.4:0,t,.03);boostF.frequency.setTargetAtTime(600+v*8,t,.1);}
// Three little tunes: a Swedish polska in 3, a continental oompah in 2, a marimba groove in 6.
const _=null,SONGS=[
 {bpm:112,step:2,bar:6,root:146.83,bass:[0,_,7,_,7,_, 5,_,9,_,9,_, 0,_,7,_,7,_, -2,_,5,_,7,_],mel:[12,_,14,15,14,12, 17,_,15,14,12,_, 7,_,10,12,14,15, 14,_,10,_,7,_, 12,14,15,17,19,17, 15,_,17,15,14,_, 12,15,14,12,10,7, 12,_,_,_,_,_],w:'triangle'},
 {bpm:104,step:2,bar:4,root:130.81,bass:[0,7,4,7, 5,9,7,9, 7,11,5,11, 0,7,4,7],mel:[16,_,19,16, 21,19,17,_, 19,17,14,11, 16,12,_,_, 16,17,19,24, 21,_,17,21, 19,17,14,17, 12,_,12,_],w:'sawtooth',v:.35},
 {bpm:126,step:3,bar:6,root:130.81,bass:[0,_,_,0,_,7, 5,_,_,5,_,0, 9,_,_,9,_,4, 7,_,_,7,_,2],mel:[12,_,16,_,19,16, 21,_,19,_,16,_, 24,_,21,19,_,16, 19,_,14,_,16,_, 12,16,_,19,_,21, 24,_,21,_,17,_, 16,_,16,19,21,_, 19,14,_,12,_,_],w:'sine',per:1},
];
let next=0,i=0,song=0,want=0,calm=0;
export function mood(k,c=0){want=k;calm=c;}
function sched(){ if(!A||A.state!=='running'){return;} if(next<now())next=now()+.05;
  while(next<now()+.25){ let s=SONGS[song];if(i%s.bar===0&&want!==song){song=want;i=0;s=SONGS[song];}const d=60/s.bpm/s.step;
    if(opt.music){const b=s.bass[i%s.bass.length],m=s.mel[i%s.mel.length],loop=Math.floor(i/s.mel.length)%4,v=(s.v||1);
      if(b!==_)tone(s.root/2*2**(b/12)*(s.root<140?1:1),next,d*1.7,{type:'triangle',v:.32,dest:mus});
      if(m!==_&&loop!==3&&!calm)tone(s.root*2**(m/12),next,s.per?.35:d*1.9,{type:s.w,v:.2*v,dest:mus,at:s.per?.003:.012});
      if(m!==_&&(loop===1||loop===3))tone(s.root*2**((m+(loop===3?0:-5))/12),next,s.per?.3:d*1.6,{type:'sine',v:.13,dest:mus});
      if(!calm){if(i%s.bar===0)tone(110,next,.12,{type:'sine',v:.35,to:45,dest:mus});if(i%2)hiss(next,.04,7000,6000,.05,'highpass',mus);} }
    i++;next+=d; } }
