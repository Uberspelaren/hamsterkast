// Plays the whole game with the real rules and real prices, several player types.
import * as E from '../js/economy.js';import {rng} from '../js/engine.js';import {LANDMARKS,PERKS,LAUNCHERS} from '../js/data.js';import {bot} from './bot.mjs';
const OVER=13;const res=[];
// how a player spends: buy whatever is affordable, or skip ahead and save for something bigger
function pick(style,s){ const all=E.offers(s).filter(o=>!o.low),ok=all.filter(o=>E.canBuy(s,o));if(style==='all')return ok;
  const n=+style.slice(4),L=all.filter(o=>o.k==='launcher');const goal=L[Math.min(n,L.length)-1];if(goal){if(E.canBuy(s,goal))return[goal];return style.startsWith('only')?[]:ok.filter(o=>o.cost<goal.cost*.06);}return ok; }
const WHO=[['average',1,1,'all'],['average',1,2,'all'],['average',1,5,'all'],['skilled',1.8,3,'all'],['casual',.4,4,'all'],['only next launcher',1,1,'only1'],['skip 1, save',1,1,'save2'],['skip 2, save',1,2,'save3'],['skip 4, save',1,1,'save5'],['skilled skip 2',1.8,3,'save3'],['only skip 2',1,1,'only3']];
for(const [name,skill,seed,style] of WHO.filter((_,i)=>!process.env.PART||i%4===+process.env.PART)){
  const s=E.newSave();E.enter(s);if(process.env.GALAXY){for(const l of LANDMARKS)s.cards.push(l.id);s.space=['space','iss','orbitshop','moon'];s.finished=true;Object.assign(s.perks,{aim:2,wind:1,tail:3,cards:2,coins:2,refuel:1});s.seeds=20;E.travel(s);}let two=0,time=0,n=0,dry=0,maxDry=0,hist=[],africa=0;const R=rng(seed);
  while(!s.finished&&time<30*3600){ const r=bot(E.stats(s),skill);s.time=time+=r.t+OVER;two+=r.t/2+OVER-4;n++;const q=E.settle(s,r);q.newCards.forEach(l=>{hist.push([l.id,(time/3600).toFixed(2),n]);if(l.id==='tunis'||l.id==='proxima')africa=time;});
    let b=0;for(;;){const o=pick(style,s);if(!o.length)break;const w={launcher:9,glider:5,booster:5,level:3,gear:1};o.sort((a,b)=>w[b.k]-w[a.k]+(R()-.5)*4);E.buy(s,o[0]);b++;}
    for(const p of PERKS)E.buyPerk(s,p.id); if(b)dry=0;else{maxDry=Math.max(maxDry,++dry);if(process.env.DRY&&dry%10===0)console.log('  dry',dry,(time/3600).toFixed(2)+'h',s.launcher,'best',s.best|0,'kr',E.kr(s.kr),E.offers(s).map(o=>(o.id||o.k)+' '+E.kr(o.cost)).join(', '));} }
  console.log(`${name}: finish ${(time/3600).toFixed(2)}h (${(two/3600).toFixed(1)}h at 2x), ${n} throws, Africa ${(africa/3600).toFixed(2)}h, longest gap without a purchase ${maxDry} throws, launcher ${s.launcher}, missions ${s.missionsDone}, seeds left ${s.seeds}`);
  if(process.env.LOG&&seed===1)console.log(hist.map(h=>h.join(' ')).join(' | '));
}
