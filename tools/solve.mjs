// Finds launcher speeds so the typical throw follows the intended route schedule.
import {LAUNCHERS,GLIDERS,BOOSTERS,GEAR,PERKS} from '../js/data.js';import * as E from '../js/economy.js';import {bot} from './bot.mjs';
export const target=[[0,14],[.06,45],[.11,120],[.17,280],[.22,500],[.28,780],[.33,1020],[.39,1330],[.44,1600],[.5,1950],[.56,2280],[.61,2580],[.67,2950],[.72,3380],[.78,3850],[.83,4300],[.89,4800],[.94,5350],[1,6100]];
const at=p=>{let i=0;while(i<target.length-2&&p>target[i+1][0])i++;const[a,b]=[target[i],target[i+1]];return a[1]+(b[1]-a[1])*(p-a[0])/(b[0]-a[0]);};
const span={ball:[.015,.93],aero:[.03,.95],fuel:[.13,.96],sponsor:[.025,.92],magnet:[.05,.8],luck:[.08,.84],slam:[.11,.87]};
const cnt=(n,a,b,p)=>{let c=0;for(let j=0;j<n;j++)if(a+(b-a)*j/(n-1)<p)c++;return c;};
const out=[];
LAUNCHERS.forEach((L,i)=>{const p=(i+.45)/18,s=E.newSave();s.launcher=L.id;s.launchers={[L.id]:0};s.glider=cnt(9,.06,.88,p);s.booster=cnt(8,.1,.9,p);
  for(const g of GEAR)s.gear[g.id]=cnt(g.max,...span[g.id],p);let sd=p*170;for(let k=0;k<30;k++){const c=PERKS.filter(q=>s.perks[q.id]<q.max).sort((a,b)=>a.cost[s.perks[a.id]]-b.cost[s.perks[b.id]])[0];if(!c||c.cost[s.perks[c.id]]>sd)break;sd-=c.cost[s.perks[c.id]];s.perks[c.id]++;}
  const st=E.stats(s);let lo=8,hi=400,t;for(let k=0;k<9;k++){const v=(lo+hi)/2;st.v=v;const rs=[];for(let q=0;q<13;q++)rs.push(bot(st));rs.sort((a,b)=>a.x-b.x);t=rs[6].t;if(rs[6].x>at(p))hi=v;else lo=v;}
  out.push([L.id,+(lo/(1+.015*s.perks.tail)).toFixed(1),L.v,Math.round(at(p)),t.toFixed(0)+'s','gl'+s.glider,'bo'+s.booster]);});
console.log(out.map(o=>o.join('\t')).join('\n'));
