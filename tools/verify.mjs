// Plays the whole game with the real rules and real prices, several player types.
import * as E from '../js/economy.js';import {rng} from '../js/engine.js';import {LANDMARKS,PERKS,LAUNCHERS} from '../js/data.js';import {bot} from './bot.mjs';
const OVER=13;const res=[];
for(const [name,skill,seed] of [['average',1,1],['average',1,2],['average',1,5],['skilled',1.8,3],['casual',.4,4]]){
  const s=E.newSave();let time=0,n=0,dry=0,maxDry=0,hist=[],africa=0;const R=rng(seed);
  while(!s.finished&&time<20*3600){ const r=bot(E.stats(s),skill);s.time=time+=r.t+OVER;n++;const q=E.settle(s,r);q.newCards.forEach(l=>{hist.push([l.id,(time/3600).toFixed(2),n]);if(l.id==='tunis')africa=time;});
    let b=0;for(;;){const o=E.offers(s).filter(o=>E.canBuy(s,o));if(!o.length)break;const w={launcher:9,glider:5,booster:5,level:3,gear:1};o.sort((a,b)=>w[b.k]-w[a.k]+(R()-.5)*4);E.buy(s,o[0]);b++;}
    for(const p of PERKS)E.buyPerk(s,p.id); if(b)dry=0;else{maxDry=Math.max(maxDry,++dry);if(process.env.DRY&&dry%10===0)console.log('  dry',dry,(time/3600).toFixed(2)+'h',s.launcher,'best',s.best|0,'kr',E.kr(s.kr),E.offers(s).map(o=>(o.id||o.k)+' '+E.kr(o.cost)+(E.reached(s,o.need)?'':' LOCKED '+o.need)).join(', '));} }
  console.log(`${name}: finish ${(time/3600).toFixed(2)}h, ${n} throws, Africa ${(africa/3600).toFixed(2)}h, longest gap without a purchase ${maxDry} throws, launcher ${s.launcher}, missions ${s.missionsDone}, seeds left ${s.seeds}`);
  if(process.env.LOG&&seed===1)console.log(hist.map(h=>h.join(' ')).join(' | '));
}
