// Do wings pay off? Median distance per wing for a player who never touches the screen, one who always holds, and one who plays well.
import {GLIDERS,LAUNCHERS} from '../js/data.js';import * as E from '../js/economy.js';import {Run} from '../js/engine.js';import {bot} from './bot.mjs';
const N=+process.env.N||80,HOLD=process.env.OLD?'dive':'climb';
const run=(st,k,hold)=>{const r=new Run(st,k*7919+1);r.launch(.5+(k%9)*.06,.6+(k%5)*.1,false,3);while(r.mode!=='end'&&r.t<900){r[HOLD]=hold;r.step(1/60);r.ev.length=0;}return r.x;};
for(const id of (process.env.L||'sling,catapult,cannon,volvo,railgun,wormhole').split(',')){const i=LAUNCHERS.findIndex(l=>l.id===id);for(const [who,f] of [['idle',(s,k)=>run(s,k,false)],['holds',(s,k)=>run(s,k,true)],['plays',s=>bot(s).x]]){
  const o=GLIDERS.map((g,j)=>{const s=E.newSave();s.launcher=id;s.launchers={[id]:2};s.glider=j;s.gear.ball=Math.round(i/2);s.gear.aero=Math.round(i/2);const st=E.stats(s);const xs=Array.from({length:N},(_,k)=>f(st,k)).sort((a,b)=>a-b);return Math.round(xs[N>>1]);});
  console.log(id.padEnd(9),who.padEnd(6),o.map(v=>(v+'').padStart(6)).join(''),'  x'+(o[1]/o[0]).toFixed(2),'..x'+(o[8]/o[0]).toFixed(2)); } }
