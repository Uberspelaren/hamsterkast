// Pure rules: stats, prices, income. No DOM, shared with tools/balance.mjs.
import {WORLD,LANDMARKS,LAUNCHERS,LEVELS,GLIDERS,BOOSTERS,GEAR,PERKS,MISSIONS,SPACE,SPACE_GOALS,TIER0,setTables} from './data.js';
import {COSTS as EARTH_COSTS} from './costs.js';
import {COSTS as GALAXY_COSTS} from './costs2.js';
export let COSTS=EARTH_COSTS;

// what belongs to one world. The other world's copy waits in save.other
const fresh = w => ({kr:0,launchers:{[w?'g_seesaw':'hand']:0},launcher:w?'g_seesaw':'hand',glider:0,booster:0,own:{glider:[0],booster:[0]},goal:null,
  gear:Object.fromEntries(GEAR.map(g=>[g.id,0])),best:0,bestThrow:0,cards:[],space:[],sg:0,missions:[0,1,2],nextMission:3,missionsDone:0,finished:false,finishTime:0});
export const newSave = () => ({v:1,world:0,other:null,seeds:0,wings:1,...fresh(0),perks:Object.fromEntries(PERKS.map(p=>[p.id,0])),
  life:{seals:0,aliens:0,smoose:0,robots:0,whales:0,stars:0,cows:0,comets:0,teapots:0,holes:0,asteroids:0,planets:0,rockets:0,throws:0,coins:0,perfect:0,smash:0,golfers:0,moose:0,gulls:0,camels:0,elephants:0,earned:0,km:0},
  streak:0,dry:0,time:0,
  opt:{sound:true,music:true,shake:true,speed:1},seen:{}});

// monotone interpolation of real km in log space, so speed never jumps backwards
let XS,LG,M;
const slopes=()=>{const n=XS.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((LG[i+1]-LG[i])/(XS[i+1]-XS[i]));m[0]=1/180;m[n-1]=d[n-2];
  for(let i=1;i<n-1;i++)m[i]=2*d[i-1]*d[i]/(d[i-1]+d[i]);return m;};
export function kmAt(x){
  if(x<=0)return x/1000; const n=XS.length; if(x>=XS[n-1])return LANDMARKS[n-1].km*Math.exp((x-XS[n-1])*.0004);
  let i=0;while(x>XS[i+1])i++; const h=XS[i+1]-XS[i],t=(x-XS[i])/h,t2=t*t,t3=t2*t;
  const y=(2*t3-3*t2+1)*LG[i]+(t3-2*t2+t)*h*M[i]+(-2*t3+3*t2)*LG[i+1]+(t3-t2)*h*M[i+1];
  return Math.max(0,Math.exp(y)-.18);
}
// height gets the same exponential treatment: 260 units up is 100 km, the edge of space
export const altKm = y => y*Math.exp(y/43.7)/1000;
export let SKY;
const sky=()=>SPACE.map(m=>{let a=0,b=2000;for(let i=0;i<50;i++){const c=(a+b)/2;altKm(c)<m.km?a=c:b=c;}return {...m,y:a};});
// switch every table and curve to the world this save is in
export function enter(s){ setTables(s.world);COSTS=WORLD?GALAXY_COSTS:EARTH_COSTS;XS=LANDMARKS.map(l=>l.x);LG=LANDMARKS.map(l=>Math.log(l.km+.18));M=slopes();SKY=sky(); } // .18 km offset keeps the first metres close to 1:1
enter({world:0});
export const canTravel=s=>s.world===1||s.finished;
export function travel(s){ if(!canTravel(s))return false;const w=s.world?0:1,next=s.other||fresh(w),mine={};for(const k in fresh(w)){mine[k]=s[k];s[k]=next[k];}s.other=mine;s.world=w;enter(s);return true; }
export const income = x => Math.max(1,x*.55*Math.exp(x/520));
export const coinValue = x => Math.max(1,income(x)*.018);

export function stats(s){
  const i=LAUNCHERS.findIndex(l=>l.id===s.launcher),L=LAUNCHERS[i],nx=LAUNCHERS[i+1],lvl=s.launchers[L.id]||0;
  const v=(L.v+((nx?nx.v:L.v*1.2)-L.v)*.15*lvl)*(1+.015*s.perks.tail);
  const g=GLIDERS[s.glider],b=BOOSTERS[s.booster],q=s.gear;
  return {launcher:L.id,tier:i+TIER0,v,glider:g.id,ld:g.ld||0,vs:g.ld?g.vs+.2*Math.max(0,v-20):0,booster:b.id,thrust:b.a+.12*v*Math.min(1,s.booster/3),fuel:b.T*(1+.06*q.fuel),
    cd:.0013*Math.pow(.965,q.aero),rest:.6+.017*q.ball,fric:.79+.008*q.ball,roll:9-.5*q.ball,
    mul:(1+.12*q.sponsor)*(1+(s.cards.length+s.space.length+(s.other?s.other.cards.length+s.other.space.length:0))*(.02+.005*s.perks.cards)),coinMul:1+.25*s.perks.coins,
    magnet:q.magnet*1.5,luck:q.luck,dry:s.dry||0,slam:q.slam,ball:q.ball,winds:s.perks.wind,refuel:.1*s.perks.refuel,
    zone:.07+.025*s.perks.aim};
}
export const costOf = { launcher:i=>COSTS.launcher[i], level:(i,l)=>COSTS.level[i][l], glider:i=>COSTS.glider[i], booster:i=>COSTS.booster[i], gear:(id,l)=>COSTS.gear[id][l] };

// Everything kronor can buy. Nothing is locked: any launcher, wing or booster can be bought straight away by saving up.
// low = weaker than something already owned, so it is never recommended.
export const topLauncher = s => LAUNCHERS.reduce((a,l,i)=>s.launchers[l.id]!==undefined?i:a,0);
export function offers(s){
  const o=[],top=topLauncher(s);
  LAUNCHERS.forEach((L,i)=>{ if(s.launchers[L.id]===undefined)o.push({k:'launcher',i,cost:costOf.launcher(i),low:i<top});
    else if(L.id===s.launcher&&s.launchers[L.id]<LEVELS)o.push({k:'level',i,cost:costOf.level(i,s.launchers[L.id])}); });
  for(const [k,list] of [['glider',GLIDERS],['booster',BOOSTERS]])list.forEach((g,i)=>{if(!s.own[k].includes(i))o.push({k,i,cost:costOf[k](i),low:i<Math.max(...s.own[k])});});
  for(const g of GEAR)if(s.gear[g.id]<g.max&&!(g.id==='fuel'&&s.own.booster.length<2))o.push({k:'gear',id:g.id,cost:costOf.gear(g.id,s.gear[g.id])});
  return o;
}
export const sameOffer=(a,b)=>!!a&&!!b&&a.k===b.k&&a.i===b.i&&a.id===b.id;
export const canBuy=(s,o)=>s.kr>=o.cost;
export function buy(s,o,free){
  if(!free){ if(!canBuy(s,o))return false; s.kr-=o.cost; }
  if(sameOffer(s.goal,o))s.goal=null;
  if(o.k==='launcher'){const id=LAUNCHERS[o.i].id;if(o.i>topLauncher(s))s.launcher=id;s.launchers[id]=0;}
  else if(o.k==='level')s.launchers[LAUNCHERS[o.i].id]++;
  else if(o.k==='gear')s.gear[o.id]++;
  else{if(o.i>Math.max(...s.own[o.k]))s[o.k]=o.i;s.own[o.k].push(o.i);}
  return true;
}
export function buyPerk(s,id){const p=PERKS.find(p=>p.id===id),l=s.perks[id];if(l>=p.max||s.seeds<p.cost[l])return false;s.seeds-=p.cost[l];s.perks[id]++;return true;}

// Applies a finished run to the save and returns what to show on the result card.
export function settle(s,r){
  const st=r.st,first=s.life.throws===0,rec=r.x>s.best;
  s.life.throws++; for(const k of ['coins','golfers','moose','gulls','camels','elephants','stars','cows','comets','teapots','holes','asteroids','planets','rockets','seals','aliens','smoose','robots','whales'])s.life[k]+=r.n[k]||0;
  s.dry=r.n.lucky||r.n.jackpot?0:(s.dry||0)+1; // unlucky throws make the next one luckier
  if(r.smash)s.life.smash++;
  if(r.perfect){s.life.perfect++;s.streak++;}else s.streak=0;
  const newCards=LANDMARKS.filter(l=>r.x>=l.x&&!s.cards.includes(l.id)); newCards.forEach(l=>s.cards.push(l.id));
  const dist=Math.round(income(r.x)*st.mul),coins=Math.round(r.coinKr*st.mul*st.coinMul),cards=Math.round(newCards.reduce((a,l)=>a+(l.x?income(l.x)*.8:0),0)*st.mul);
  const total=dist+coins+cards; s.kr+=total; s.life.earned+=total; s.life.km+=kmAt(r.x); s.seeds+=r.n.seeds||0;
  if(rec){s.best=r.x;s.bestThrow=s.life.throws;}
  const done=[],vals={dist:r.x,perfect:r.perfect?1:0,coins:r.n.coins,bounces:r.n.bounces,height:r.top,helpers:r.n.helpers,air:r.airBest,slams:r.n.slams,rings:r.n.rings,streak:s.streak};
  s.missions=s.missions.map(i=>{const m=MISSIONS[i];if(!m)return -1;const v=m.t.startsWith('L_')?s.life[m.t.slice(2)]:vals[m.t];
    if(v>=m.n){s.seeds+=m.s;s.missionsDone++;done.push(i);return s.nextMission<MISSIONS.length?s.nextMission++:-1;}return i;});
  const newSky=SKY.filter(m=>r.top>=m.y&&!s.space.includes(m.id));for(const m of newSky){s.space.push(m.id);s.seeds+=3;}
  const sky=[];for(let g;(g=SPACE_GOALS[s.sg])&&(g.t.startsWith('L_')?s.life[g.t.slice(2)]:vals[g.t])>=g.n;s.sg++){s.seeds+=g.s;sky.push(g);}
  const won=!s.finished&&r.x>=LANDMARKS[LANDMARKS.length-1].x; if(won){s.finished=true;s.finishTime=s.time;}
  return {dist,coins,cards,total,newCards,newSky,sky,done,rec,first,won,seeds:r.n.seeds||0};
}
const U=['','k','M','B','T','Q','Qi','Sx','Sp'],sp=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0');
export function kr(n){ n=Math.floor(n); if(n<10000)return String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0'); let i=0;while(n>=1000&&i<U.length-1){n/=1000;i++;} return (n>=100?Math.floor(n):n>=10?(Math.floor(n*10)/10):(Math.floor(n*100)/100))+U[i]; }
export function dist(km){ if(km>=1e6)return far(km); if(km<1)return Math.floor(km*1000)+'\u00a0m'; if(km<10)return km.toFixed(2)+'\u00a0km'; if(km<100)return km.toFixed(1)+'\u00a0km'; return String(Math.floor(km)).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0km'; }
export function far(km){ if(km<1e6)return dist(km); const f=(v,u)=>(v<10?v.toFixed(2):v<100?v.toFixed(1):sp(Math.floor(v)))+'\u00a0'+u; return km<1e9?f(km/1e6,'million km'):km<9e11?f(km/1e9,'billion km'):f(km/9.4607e12,'light years'); }
