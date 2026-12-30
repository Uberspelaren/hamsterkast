// How a throw feels at each launcher: bounces, bouncers hit, lucky moments, and how much throws vary.
import {LAUNCHERS,GEAR} from '../js/data.js';import * as E from '../js/economy.js';import {bot} from './bot.mjs';
const N=+process.env.N||60,span={ball:[.015,.93],aero:[.03,.95],fuel:[.13,.96],sponsor:[.025,.92],magnet:[.05,.8],luck:[.08,.84],slam:[.11,.87]};
const cnt=(n,a,b,p)=>{let c=0;for(let j=0;j<n;j++)if(a+(b-a)*j/(n-1)<p)c++;return c;};
LAUNCHERS.forEach((L,i)=>{ if(i%2&&i!==17&&i!==3)return;const p=(i+.5)/18,s=E.newSave();s.launcher=L.id;s.launchers={[L.id]:2};s.glider=cnt(9,.06,.88,p);s.booster=cnt(8,.1,.9,p);for(const g of GEAR)s.gear[g.id]=cnt(g.max,...span[g.id],p);s.perks.wind=Math.min(3,Math.floor(p*4));s.perks.tail=Math.floor(p*5);
  const st=E.stats(s),rs=Array.from({length:N},()=>bot(st)),a=f=>(rs.reduce((q,r)=>q+f(r),0)/N).toFixed(1),xs=rs.map(r=>r.x).sort((a,b)=>a-b),q=k=>Math.round(xs[Math.floor(N*k)]);
  console.log(L.id.padEnd(11),'ground',a(r=>r.n.bounces),' bouncers',a(r=>r.n.helpers),' lucky',a(r=>r.n.lucky),'jackpot',a(r=>r.n.jackpot),' x p10/50/90/max',q(.1),q(.5),q(.9),q(.999),' t',a(r=>r.t)); });
