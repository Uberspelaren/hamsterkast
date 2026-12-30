import {LANDMARKS,LAUNCHERS,LEVELS,GLIDERS,BOOSTERS,GEAR,PERKS,MISSIONS,SPACE_GOALS,THINGS,WORLD,UNIT,TIER0} from './data.js';
import * as E from './economy.js';
import {Run} from './engine.js';
import {View,LMART,THING,still,icon,launcherIcon,launcherHero,LAUNCH} from './render.js';
import {drawHamster,drawGliderIcon,drawBoosterIcon,drawGearIcon} from './art/hamster.js';
import {palette,css} from './world.js';
import {C} from './art/kit.js';
import {sprite} from './pixel.js';
import * as snd from './audio.js';

const $=id=>document.getElementById(id),KEY='hamsterkast.v1';
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
let save=load(),run,phase='idle',angle=.6,power=0,pt=0,fireP=0,screen='ready',paused=false,happy=false,endT=0,scare=0,lastCard=-1,lastSky=0,smashAt=.9;
function load(){const n=E.newSave();try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1){E.enter(s);const own=s.own;if(s.dry===undefined)s.kr=Math.round(s.kr*2.5);if(!s.wings)s.kr=Math.round(s.kr*12); // the wings and boost version pays far more and has higher prices, so savings follow
    // the bouncier version pays more and has higher prices, so savings follow
    for(const k in n)if(n[k]&&typeof n[k]==='object'&&!Array.isArray(n[k]))s[k]={...n[k],...s[k]};if(!own){const upto=n=>Array.from({length:Math.max(1,n|0)},(_,i)=>i);s.own={glider:upto(s.gliders),booster:upto(s.boosters)};} // saves from before skipping existed
  delete s.gliders;delete s.boosters;if(WORLD)delete s.launchers.hand;if(!LAUNCHERS.some(l=>l.id===s.launcher)){s.launcher=LAUNCHERS[0].id;s.launchers[s.launcher]??=0;}const out={...n,...s};if(out.other)out.other.gear={...n.gear,...out.other.gear};E.enter(out);return out;}}catch{}E.enter(n);n.opt.shake=!reduced;return n;}
function store(){try{localStorage.setItem(KEY,JSON.stringify(save));}catch{}}
const view=new View($('game'));snd.setOpt(save.opt);

function reset(){ run=new Run(E.stats(save),(Date.now()^save.life.throws*7919)>>>0);phase='angle';pt=0;power=0;angle=.6;happy=false;smashAt=.74+Math.random()*.2;screen='ready';lastCard=0;lastSky=0;view.parts=[];view.pops=[];
  meter=null;smashed=false;
  $('sheet').hidden=true;$('ready').hidden=false;$('fly').hidden=true;$('boost').hidden=true;purse();hint(); }
let meter=null,smashed=false;const SMASH=.03;
function title(){ const n=LANDMARKS.find(l=>l.x>save.best),t=$('title');t.hidden=screen!=='ready'||phase!=='angle';
  t.innerHTML=save.life.throws?`<b>${LAUNCHERS.find(l=>l.id===save.launcher).name}</b><span>Best ${E.dist(E.kmAt(save.best))}</span>${n?`<span>Next stop ${n.name}, ${E.dist(n.km)}</span>`:''}${goalBar()}`:'<h1>Hamsterkast</h1><span>Kullavik to Africa, one throw at a time</span>';
  const b=$('worldBtn');b.hidden=!E.canTravel(save)||t.hidden;b.textContent=WORLD?'Go back to Earth':save.other?'Fly to the galaxy':'Leave Earth!';b.className='btn'+(save.other?'':' red'); }
function hint(){ title(); const n=save.life.throws;let h='';
  if(screen==='ready'){ if(phase==='angle')h=n<3?'Tap to set the angle':'';else if(phase==='power')h=n<3?'Tap again near the top':''; }
  $('hint').innerHTML=h; }
function purse(){speedLabel();$('kr').textContent=E.kr(save.kr);$('seeds').textContent=save.seeds;$('shopBtn').querySelector('.dot').hidden=!anyBuy();}
// what the player is saving for, if anything
const goalOffer=()=>save.goal?E.offers(save).find(o=>E.sameOffer(o,save.goal)):null;
const offerName=o=>o.k==='launcher'?LAUNCHERS[o.i].name:o.k==='level'?LAUNCHERS[o.i].up:o.k==='glider'?GLIDERS[o.i].name:o.k==='booster'?BOOSTERS[o.i].name:GEAR.find(g=>g.id===o.id).name;
function goalBar(){const g=goalOffer();if(!g)return'';const p=Math.min(1,save.kr/g.cost);return `<div class="goalbar"><i style="transform:scaleX(${p})"></i><b>${p>=1?`You can afford: ${offerName(g)}`:`${offerName(g)}: ${E.kr(save.kr)} of ${E.kr(g.cost)} ${UNIT}`}</b></div>`;}
// while saving for something, only that one lights up the shop
const kronorBuy=()=>{const g=goalOffer();return g?E.canBuy(save,g):E.offers(save).some(o=>!o.low&&E.canBuy(save,o));};
const anyBuy=()=>kronorBuy()||PERKS.some(p=>save.perks[p.id]<p.max&&save.seeds>=p.cost[save.perks[p.id]]);

// ---------- input ----------
let holds=new Map(); // finger -> {y: highest point, dive}
function tap(){ snd.unlock(); if(screen!=='ready'||paused)return;
  if(phase==='angle'){phase='power';pt=0;snd.play('lock');$('ready').hidden=true;const z=run.st.zone;meter={p:0,zone:[.985-z,.985],smash:[smashAt-SMASH/2,smashAt+SMASH/2],result:null,rt:0};hint();}
  else if(phase==='power'){phase='fire';fireP=0;$('hint').innerHTML='';const m=meter;smashed=power>=m.smash[0]&&power<=m.smash[1];run.isPerfect=smashed||power>=m.zone[0]&&power<=m.zone[1];m.result=smashed?'smash':run.isPerfect?'perfect':'ok';snd.play(smashed?'smash':'lock');if(smashed&&!reduced)freeze=.28;} }
$('game').addEventListener('pointerdown',e=>{e.preventDefault();if(screen==='ready')tap();else if(screen==='fly'){holds.set(e.pointerId,{y:e.clientY,dive:false});snd.unlock();}});
addEventListener('pointermove',e=>{const h=holds.get(e.pointerId);if(!h)return;h.y=Math.min(h.y,e.clientY);h.dive=e.clientY-h.y>55;});
const up=e=>holds.delete(e.pointerId);addEventListener('pointerup',up);addEventListener('pointercancel',up);
const bb=$('boost');let boostHeld=false;
bb.addEventListener('pointerdown',e=>{e.preventDefault();boostHeld=true;bb.classList.add('on');try{bb.setPointerCapture(e.pointerId);}catch{}});for(const k of['pointerup','pointercancel','lostpointercapture'])bb.addEventListener(k,()=>{boostHeld=false;bb.classList.remove('on');});
document.addEventListener('contextmenu',e=>{if(e.target.tagName!=='TEXTAREA')e.preventDefault();});
const keys={};
addEventListener('keydown',e=>{ if(e.repeat||e.target.tagName==='TEXTAREA')return; if(e.key==='Escape'){if(screen==='menu')closeMenu();else if(screen==='shop'||screen==='album'||screen==='goals')reset();else if(!paused&&(screen==='ready'||screen==='fly'))menu();return;}
  if(document.activeElement&&document.activeElement.tagName==='BUTTON'&&screen!=='fly'&&screen!=='ready')return;
  if(e.key==='f'||e.key==='F'){toggleSpeed();return;}
  if([' ','ArrowUp','ArrowDown','ArrowRight','Shift','w','s','d'].includes(e.key)){e.preventDefault();if(document.activeElement)document.activeElement.blur();keys[e.key]=1;if(e.key===' '&&screen==='ready')tap();} });
addEventListener('keyup',e=>{delete keys[e.key];});
addEventListener('blur',()=>{for(const k in keys)delete keys[k];holds.clear();boostHeld=false;});
document.addEventListener('visibilitychange',()=>{if(document.hidden){store();if(screen==='fly'&&!paused)menu();}});
addEventListener('resize',()=>view.resize());

// ---------- in-flight events ----------
const THINGNAME={trampoline:'BOING!',mega:'MEGA BOING!',trolley:'WHEEE!',golfer:'FORE!',moose:'MOOSE!',epa:'EPA!',parasol:'PARASOL!',vespa:'CIAO!',bratwurst:'WURST!',dolphin:'SPLASH!',camel:'HUMP!',elephant:'TRUNK!',ostrich:'ZOOM!',penguin:'PENGUIN!',balloon:'UP!',plane:'BOARDING!',satellite:'BEEP!',ufo:'ABDUCTED!',stork:'SPECIAL DELIVERY!',hotair:'HOT AIR!',zeppelin:'AIR SINGAN!',weather:'BLIP!',astronaut:'HIGH FIVE!',cow:'MOOO!',cheese:'SPACE CHEESE!',comet:'COMET RIDE!',teapot:'THE TEAPOT!',iss:'DOCKED!',orbitshop:'SINGAN IN SPACE!',moon:'MOON BOUNCE!',venus:'HOT HOT HOT!',mars:'MARS BOUNCE!',jupiter:'BIG BOUNCE!',saturn:'RING TOSS!',pluto:'STILL A PLANET!',wheel:'SPIN THE GALAXY!',seal:'BOING! SEAL!',gpenguin:'PENGUIN!',moonbed:'MOON BOING!',rover:'BEEP BEEP!',alien:'GREETINGS!',smoose:'SPACE MOOSE!',robot:'VACUUMED!',jelly:'WOBBLE!',whale:'STAR WHALE!'};
const BAD={mud:'Mud',cactus:'Ouch',lion:'Lion!',gull:'Seagull!',storm:'Zap',asteroid:'Clonk',goo:'Goo',spikes:'Ouch'};
function events(){ for(const e of run.ev){ switch(e.k){
  case'launch':snd.play('launch',{tier:run.st.tier});view.shake=reduced?0:.5+run.st.tier*.06;view.burst(run.x,run.y,14+run.st.tier*2,run.st.tier>10?[C.plasma,C.glow,C.white]:[C.white,C.sand],10+run.st.tier*2,{r:.4});if(e.smash){view.pop('PERFECT SMASH!',C.mustard,38);view.shake=reduced?0:1.6;view.burst(run.x,run.y,70,[C.mustard,C.white,C.red],26,{conf:1,r:.32,T:1.5});}else if(e.perfect){snd.play('perfect');view.pop('PERFECT!',C.mustard,34);}break;
  case'coin':snd.play('coin',{n:e.n});if(e.n%10===0)view.pop(e.n+' coins',C.mustard,20);view.burst(e.x,e.y,3,C.mustard,5,{r:.16,T:.35});break;
  case'seed':snd.play('seed');view.pop('+1 golden seed',C.mustard,22);view.burst(e.x,e.y,12,[C.mustard,C.white],9,{r:.2});break;
  case'star':snd.play('star',{n:e.n});if(e.n%10===0)view.pop(e.n+' stars',C.mustard,20);view.burst(e.x,e.y,4,['#ffe45c',C.white],7,{r:.18,T:.4,g:3});break;
  case'sky':snd.play(e.pay?'seed':'helper');view.pop(THINGNAME[e.thing]||'BOING!',e.pay?C.mustard:C.white,24);view.squash=.7;view.burst(e.x,e.y,14,[C.white,C.mustard,C.glow],11,{r:.22,conf:1,g:6});break;
  case'planet':snd.play('planet');view.pop(THINGNAME[e.thing],C.mustard,36);view.squash=1;if(!reduced)view.shake=1.1;view.burst(e.x,e.y,50,[C.white,C.mustard,'#b79dff','#5fd0ff'],22,{r:.3,conf:1,T:1.3,g:4});break;
  case'hole':snd.play('overdrive');view.pop('SLINGSHOT!',C.plasmaHot,34);if(!reduced)view.shake=1;view.burst(e.x,e.y,36,['#b03cff','#ff5fb0','#ffe9a0'],24,{r:.24,T:.9,g:0});break;
  case'megaseen':snd.play('ring');break;
  case'rocketseen':view.pop('A ROCKET!',C.white,28);break;
  case'rocket':snd.play('rocket');view.pop('TO SPACE!',C.mustard,44);if(!reduced)view.shake=1.3;view.burst(e.x,.5,50,[C.white,C.steel,C.mustard],16,{r:.6,T:1.4,g:2});break;
  case'rocketend':snd.play('ignite',{b:8});view.pop('Off you go!',C.white,26);view.burst(e.x,e.y,24,[C.red,C.white,C.mustard],14,{r:.3,conf:1});break;
  case'fuel':snd.play('fuel');view.pop('Fuel!',C.glow,20);break;
  case'ring':snd.play('ring');view.pop('Tailwind!',C.white,20);break;
  case'bounce':snd.play('bounce',{imp:e.imp});view.squash=Math.min(1,e.imp/30);if(e.imp>25&&!reduced)view.shake=Math.max(view.shake,Math.min(.6,e.imp/120));view.burst(e.x,.3,Math.min(14,3+e.imp/5),css(palette(e.x).gd),4+e.imp*.12,{r:.3});scare=0;break;
  case'helper':snd.play(e.slam?'slam':'helper');view.pop(e.slam?'BELLY FLOP! '+(THINGNAME[e.thing]||''):THINGNAME[e.thing]||'BOING!',e.slam?C.mustard:C.white,e.slam?26:24);view.squash=.9;view.burst(e.x,e.y,e.slam?20:9,[C.white,C.mustard,C.red],e.slam?14:9,{r:.22,conf:1});if((e.slam||e.thing==='mega')&&!reduced)view.shake=.7;if(e.thing==='mega'){snd.play('slam');view.burst(e.x,1,26,['#ffe45c','#ff7af0',C.white],18,{r:.28,conf:1});}break;
  case'bad':snd.play('bad');view.pop(BAD[e.thing]||'Ouch',C.pink,20);scare=.8;break;
  case'flap':snd.play('ring');view.squash=-.6;view.burst(e.x,e.y,8,[C.white,C.sand],7,{r:.2});break;
  case'ignite':snd.play('ignite',{b:save.booster});view.thump(run,save.booster);if(!reduced)view.shake=Math.max(view.shake,.35+save.booster*.05);break;
  case'overdrive':snd.play('overdrive');view.pop('OVERDRIVE!',C.mustard,34);view.thump(run,save.booster+2);if(!reduced)view.shake=.9;break;
  case'crash':snd.play('slam');view.pop('SMASHED THROUGH!',C.mustard,26);view.burst(e.x,e.y,26,[C.white,C.mustard,C.red],18,{r:.25,conf:1});if(!reduced)view.shake=.7;break;
  case'lucky':snd.play('slam');view.pop('LUCKY BOUNCE!',C.glow,30);view.squash=1;view.burst(e.x,1,24,[C.leaf,C.glow,C.white],13,{r:.25,conf:1});break;
  case'jackpot':snd.play('jackpot');view.pop('JACKPOT!',C.mustard,44);view.squash=1;if(!reduced)view.shake=1;view.burst(e.x,e.y+1,60,[C.mustard,C.white,C.red,C.glow],20,{r:.3,conf:1,T:1.4});break;
  case'wind':snd.play('wind');view.pop('Second wind!',C.glow,26);break;
  case'end':snd.play('end');endT=0;break; } } run.ev.length=0; }
let toastT=0;
function skyPassing(){ while(lastSky<E.SKY.length&&run.y>=E.SKY[lastSky].y){const m=E.SKY[lastSky++],fresh=!save.space.includes(m.id),t=$('toast');
  if(!fresh&&m.id!=='space'&&m.id!=='moon')continue;t.className=fresh?'':'old';t.innerHTML=fresh?`<strong>${m.name}</strong><p>${m.say}</p>`:`<strong>${m.name}</strong>`;t.hidden=true;void t.offsetWidth;t.hidden=false;toastT=fresh?5:1.3;
  if(fresh){snd.play('africa');if(m.id==='space')view.pop('SPACE!',C.mustard,46);view.burst(run.x,run.y+3,40,['#b79dff','#5fd0ff',C.mustard,C.white],16,{conf:1,r:.28,T:1.5,g:4});}} }
function passing(){ // landmarks passed during this throw
  while(lastCard<LANDMARKS.length&&run.x>=LANDMARKS[lastCard].x){const l=LANDMARKS[lastCard++];if(!l.x&&save.cards.length)continue;if(!l.x)continue;const fresh=!save.cards.includes(l.id),t=$('toast');
    t.className=fresh?'':'old';t.innerHTML=fresh?`<strong>${l.name}</strong><p>${l.say}</p>`:`<strong>${l.name}</strong>`;t.hidden=true;void t.offsetWidth;t.hidden=false;toastT=fresh?(l.big?6:4):1.3;
    if(fresh){snd.play(l.big?'africa':'card');view.burst(run.x,run.y+4,l.big?70:26,[C.red,C.mustard,C.white,C.teal],16,{conf:1,r:.3,T:1.5,g:10});if(l.id==='tunis')view.pop('AFRICA!',C.mustard,46);} } }

// ---------- loop ----------
let last=performance.now(),acc=0,playAcc=0;const H=1/120;
let hudT=0,freeze=0;
function loop(now){ requestAnimationFrame(loop); let dt=Math.min(.05,(now-last)/1000);last=now;if(document.hidden)return; if(window.__speed)dt*=window.__speed;
  if(!paused)save.time+=dt; const spd=save.opt.speed===2?2:1,sim=paused?0:screen==='fly'||phase==='fire'?dt*spd:dt; pt+=sim; // aiming keeps its normal speed
  if(screen==='ready'&&!paused){ if(phase==='angle')angle=.72-.6*Math.cos(pt*2.5);
    else if(phase==='power'){const q=(pt*.95)%2;power=q<1?q:2-q;power=power*power*.35+power*.65;meter.p=power;}
    else if(phase==='fire'){if(freeze>0)freeze-=dt;else fireP=Math.min(1,fireP+sim/.35);meter.rt+=dt;if(fireP>=1){const o=LAUNCH[save.launcher].seat({t:now/1000,phase:'fire',p:1,angle});const k=view.fit(save.launcher,run.st.tier);run.launch(angle,power,run.isPerfect,Math.max(1.5,Math.min(16,-o.y*k)),smashed);run.x=Math.max(-3,Math.min(10,o.x*k));meter=null;view.fire(angle,run.st.tier,smashed);screen='fly';phase='idle';$('fly').hidden=false;$('boost').hidden=!run.st.thrust;
      if(!save.seen.climb){save.seen.climb=save.seen.dive=1;$('hint').innerHTML='Hold the screen to climb<small>Let go to drop onto bouncers</small>';setTimeout(()=>{if(screen==='fly'||phase!=='angle')$('hint').innerHTML='';},3500);}
      else if(run.st.thrust&&!save.seen.boost2){save.seen.boost2=1;$('hint').innerHTML='Hold BOOST<small>Coins refill it. Gulls bounce off.</small>';setTimeout(()=>{$('hint').innerHTML='';},3000);}
      else if(run.st.ld&&!save.seen.glide){save.seen.glide=1;$('hint').innerHTML='Pull up when he is fast<small>Let go to glide far</small>';setTimeout(()=>{$('hint').innerHTML='';},3000);}
      else if(save.life.throws===3){$('hint').innerHTML='Go for the bright zone on the meter';setTimeout(()=>{$('hint').innerHTML='';},2500);} } } }
  if(screen==='fly'&&!paused){ run.dive=[...holds.values()].some(h=>h.dive)||!!keys.ArrowDown||!!keys.s;run.climb=!run.dive&&(holds.size>0||!!keys[' ']||!!keys.ArrowUp||!!keys.w);run.boost=boostHeld||!!keys.ArrowRight||!!keys.Shift||!!keys.d;
    acc+=sim;while(acc>=H){run.step(H);acc-=H;} events();passing();skyPassing();scare-=dt;
    hudT-=dt;if(hudT<=0){hudT=.07;hud();}
    if(run.mode==='end'){endT+=dt;if(endT>.75)finish();} }
  if(toastT>0&&(toastT-=dt)<=0)$('toast').hidden=true;
  const fly=screen==='fly'&&!paused&&run.mode!=='end';snd.flight(Math.hypot(run.vx,run.vy),fly&&run.boosting,fly);
  const mx=run.x;snd.mood(WORLD?(mx<2350?3:4):screen==='fly'&&run.y>250?3:mx<2660?0:mx<4320?1:2,screen!=='fly'&&screen!=='ready'||paused?1:0);
  view.frame({run,phase,angle,power,fireP,t:now/1000,dt:sim,save,scare,happy,meter,smashed}); }
function hud(){ $('dist').textContent=E.dist(E.kmAt(Math.max(0,run.x)));
  const e=.5,ms=(E.kmAt(run.x+e)-E.kmAt(Math.max(0,run.x-e)))*1000*run.vx,kh=ms*3.6;$('speed').textContent=ms>3e8?(ms<3e11?(ms/299792458).toFixed(0):E.kr(ms/299792458))+' x light speed':ms>3e6?(ms/299792458*100).toFixed(1)+'% of light speed':ms>3e4?'Mach '+E.kr(ms/343):E.kr(kh)+' km/h';
  $('alt').textContent=E.far(E.altKm(run.y))+' up';
  const nx=LANDMARKS.find((l,i)=>i&&l.x>run.x);if(nx){const p=LANDMARKS[LANDMARKS.indexOf(nx)-1];$('routeFill').style.transform=`scaleX(${(run.x-p.x)/(nx.x-p.x)})`;$('routeTxt').textContent=`${nx.name} in ${E.dist(nx.km-E.kmAt(run.x))}`;}else{$('routeFill').style.transform='';$('routeTxt').textContent=WORLD?'Past the middle':'Beyond the map';}
  if(run.y>235&&!WORLD){const i=E.SKY.findIndex(m=>m.y>run.y),m=E.SKY[i];if(m){const a=i?E.SKY[i-1].y:200;$('routeFill').style.transform=`scaleX(${Math.max(0,(run.y-a)/(m.y-a))})`;$('routeTxt').textContent=`${m.name}, ${E.far(m.km-E.altKm(run.y))} up`;}else{$('routeFill').style.transform='';$('routeTxt').textContent='Beyond the solar system';}}
  $('fuel').style.transform=`scaleY(${run.st.fuel?Math.min(1,run.fuel/run.st.fuel):0})`;bb.classList.toggle('dry',run.fuel<=0); }

// ---------- sheets ----------
function sheet(html,still){const s=$('sheet'),b=s.querySelector('.body'),y=still&&b?b.scrollTop:0;s.className=still?'still':'';s.innerHTML=`<div class="card" role="dialog">${html}</div>`;s.hidden=false;if(y)s.querySelector('.body').scrollTop=y;$('ready').hidden=true;$('fly').hidden=true;$('boost').hidden=true;$('hint').innerHTML='';purse();return s;}
const on=(s,sel,f)=>s.querySelectorAll(sel).forEach(b=>b.addEventListener('click',e=>{snd.unlock();f(b,e);}));
function finish(){ const st=run,km=E.kmAt(st.x),res=E.settle(save,st);store();screen='result';happy=res.rec||res.newCards.length>0;$('toast').hidden=true;toastT=0;holds.clear();boostHeld=false;
  if(res.newCards.length&&res.first)res.newCards=res.newCards.filter(l=>l.x);
  if(res.won)return win(res);
  const cards=res.newCards.filter(l=>l.x),rows=[['Distance',res.dist],[`${st.n.coins} coins`,res.coins]];if(res.cards)rows.push([cards.length>1?`${cards.length} new postcards`:'New postcard: '+cards[0].name,res.cards]);
  const b=anyBuy(),nx=LANDMARKS.find(l=>l.x>save.best);
  const s=sheet(`<div class="body" style="padding-top:16px">${res.rec&&!res.first?'<div class="rec">New record!</div>':''}<div class="big" id="resKm">${E.dist(km)}</div><p class="sub">${place(st.x)}</p>
   <table class="sum">${rows.map(r=>`<tr><td>${r[0]}</td><td>${E.kr(r[1])} ${UNIT}</td></tr>`).join('')}${res.seeds?`<tr><td>Golden seeds found</td><td>${res.seeds}</td></tr>`:''}<tr class="tot"><td>Earned</td><td id="resKr">${E.kr(res.total)} ${UNIT}</td></tr></table>
   ${res.newSky.map(m=>`<div class="note sky">Space postcard: ${m.name} <b>+3 golden seeds</b></div>`).join('')}${res.sky.map(g=>`<div class="note sky">Space goal: ${g.txt} <b>+${g.s} golden seed${g.s>1?'s':''}</b></div>`).join('')}
   ${res.done.map(i=>`<div class="note">Goal done: ${MISSIONS[i].txt} <b>+${MISSIONS[i].s} golden seed${MISSIONS[i].s>1?'s':''}</b></div>`).join('')}
   ${nx&&!cards.length?`<p class="sub" style="margin:10px 0 0">Next stop: ${nx.name}, ${E.dist(nx.km)} from ${WORLD?'Earth':'Singan'}</p>`:''}${goalBar()}</div>
   <div class="foot"><button class="btn ${b?'':'red'}" data-a="again">Throw again</button><button class="btn ${b?'red':''}" data-a="shop">${b?'Buy upgrades':'Shop'}</button></div>`);
  if(!reduced){const a=performance.now(),k=s.querySelector('#resKm'),q=s.querySelector('#resKr'),step=()=>{const u=Math.min(1,(performance.now()-a)/700),e=1-(1-u)**3;if(!k.isConnected)return;k.textContent=E.dist(km*e);q.textContent=E.kr(Math.round(res.total*e))+' '+UNIT;if(u<1)requestAnimationFrame(step);};step();}
  if(res.done.length||res.newSky.length||res.sky.length)snd.play('seed');
  on(s,'[data-a=again]',reset);on(s,'[data-a=shop]',()=>shop('throw')); }
function place(x){let l=LANDMARKS[0];for(const q of LANDMARKS)if(q.x<=x)l=q;const n=LANDMARKS[LANDMARKS.indexOf(l)+1];if(x<20)return WORLD?'Still on the South Pole':'Still on the Singan car park';if(!n)return WORLD?'Out on the other side':'Past the Cape, into the penguins';return x-l.x<40?`Landed at ${l.name}`:n.x-x<40?`So close to ${n.name}`:`Somewhere between ${l.name.split(',')[0]} and ${n.name}`;}
function pips(n,m){return `<div class="pips">${Array.from({length:m},(_,i)=>`<i class="${i<n?'f':''}"></i>`).join('')}</div>`;}
function price(o){ if(!o)return '';const ok=save.kr>=o.cost,g=E.sameOffer(save.goal,o);return ok?`<button class="buy" data-buy='${JSON.stringify(o)}'>${E.kr(o.cost)} ${UNIT}</button>`
  :`<button class="buy off${g?' goal':''}" data-goal='${JSON.stringify(o)}' aria-pressed="${g}">${E.kr(o.cost)} ${UNIT}<small>${g?'Saving':'Save for it'}</small></button>`; }
let tab='throw';
function shop(t,still){ if(t)tab=t;screen='shop';const of=E.offers(save),row=(ic,h,p,btn,extra='')=>`<div class="row"><canvas data-i="${ic}" data-w="60"></canvas><div class="tx"><h3>${h}</h3><p>${p}</p>${extra}</div>${btn||''}</div>`;let b='';
  const use=(k,v)=>`<button class="buy use" data-use="${k}:${v}">Use</button>`,inUse='<span class="lab">In use</span>';
  if(tab==='throw'){ const cur=LAUNCHERS.findIndex(l=>l.id===save.launcher),L=LAUNCHERS[cur],up=of.find(o=>o.k==='level'),now=E.stats({...save,perks:{...save.perks,tail:0}}).v;
    const line=i=>{const N=LAUNCHERS[i],own=save.launchers[N.id]!==undefined,o=of.find(o=>o.k==='launcher'&&o.i===i),d=Math.round((N.v/now-1)*100);return row('L:'+N.id,N.name,own?`Power ${save.launchers[N.id]} of ${LEVELS}`:N.txt,own?use('launcher',N.id):price(o),own||d<=0?'':`<div class="lab">${d}% more power</div>`);};
    b+=`<canvas class="gun" data-hero="${L.id}" data-tier="${cur+TIER0}" data-lv="${save.launchers[L.id]}"></canvas>`+row('L:'+L.id,L.name,L.txt,up?price(up):'<span class="lab">Maxed</span>',(up?`<div class="lab">Next: ${L.up}</div>`:'')+pips(save.launchers[L.id],LEVELS));
    if(cur<LAUNCHERS.length-1)b+=`<div class="sec">Bigger launchers</div><p class="tip">Buy in any order. Too expensive? Tap the price to save for it.</p>`+LAUNCHERS.map((_,i)=>i>cur?line(i):'').join('');
    if(cur)b+=`<div class="sec">Smaller launchers</div>`+LAUNCHERS.map((_,i)=>i<cur?line(i):'').reverse().join(''); }
  if(tab==='gear'){
    b+='<div class="sec">Equipment</div>'+GEAR.map(g=>{const o=of.find(o=>o.id===g.id),l=save.gear[g.id];return row('G:'+g.id,g.name,g.txt,o?price(o):l>=g.max?'<span class="lab">Maxed</span>':'<button class="buy off" data-no="1"><small>Needs a</small>booster</button>',pips(l,g.max));}).join('');
    const all=(k,list,ic,ttl,info)=>{b+=`<div class="sec">${ttl}</div>`+list.map((q,i)=>i?row(ic+':'+q.id,q.name,q.txt,save[k]===i?inUse:save.own[k].includes(i)?use(k,i):price(of.find(o=>o.k===k&&o.i===i)),`<div class="lab">${info(q)}</div>`):'').join('');};
    all('glider',GLIDERS,'W','Wings',q=>`Glides ${q.ld} for every 1 down`);all('booster',BOOSTERS,'B','Boosters',q=>`Thrust ${q.a}, burns ${q.T} s`); }
  if(tab==='perks')b+=`<p class="sub" style="margin:4px 0">Golden seeds come from goals and from the sky.</p>`+PERKS.map(p=>{const l=save.perks[p.id],c=p.cost[l];return row('G:'+p.id,p.name,p.txt,l>=p.max?'<span class="lab">Maxed</span>':`<button class="buy ${save.seeds>=c?'':'off'}" data-perk="${p.id}">${c}<small>golden seeds</small></button>`,pips(l,p.max));}).join('');
  const can=k=>k==='perks'?PERKS.some(p=>save.perks[p.id]<p.max&&save.seeds>=p.cost[save.perks[p.id]]):of.some(o=>!o.low&&E.canBuy(save,o)&&(!goalOffer()||E.sameOffer(o,save.goal))&&(k==='throw')===(o.k==='launcher'||o.k==='level'));
  const s=sheet(`<div class="head"><h2>Shop</h2><span class="kr">${E.kr(save.kr)}</span><span class="seeds">${save.seeds}</span></div>${goalBar()}
   <div class="tabs" role="tablist">${[['throw','Launcher'],['gear','Gear'],['perks','Training']].map(([k,n])=>`<button role="tab" aria-selected="${tab===k}" data-tab="${k}">${n}${can(k)&&tab!==k?'<span class="dot"></span>':''}</button>`).join('')}</div>
   <div class="body">${b}</div><div class="foot"><button class="btn red" data-a="go">Throw</button></div>`,still);
  s.querySelectorAll('canvas[data-i]').forEach(cv=>{const[k,id]=cv.dataset.i.split(':');if(k==='L')launcherIcon(cv,id);else icon(cv,c=>(k==='W'?drawGliderIcon:k==='B'?drawBoosterIcon:drawGearIcon)(c,id),6.4,6.4);});
  s.querySelectorAll('[data-hero]').forEach(cv=>launcherHero(cv,cv.dataset.hero,+cv.dataset.tier,+cv.dataset.lv));if(still==='pow'){const h=s.querySelector('.gun');if(h)h.classList.add('pow');}
  on(s,'[data-tab]',b=>{snd.play('click');shop(b.dataset.tab);});on(s,'[data-a=go]',reset);
  on(s,'[data-buy]',b=>{const of=JSON.parse(b.dataset.buy);if(E.buy(save,of)){const big=of.k==='launcher'||of.k==='level';snd.play(big?'upgrade':'buy');store();shop(null,big?'pow':true);if(of.k==='launcher')$('sheet').querySelector('.body').scrollTop=0;}else{snd.play('no');}});
  on(s,'[data-perk]',b=>{if(E.buyPerk(save,b.dataset.perk)){snd.play('buy');store();shop(null,true);}else snd.play('no');});
  on(s,'[data-goal]',b=>{const o=JSON.parse(b.dataset.goal);save.goal=E.sameOffer(save.goal,o)?null:o;snd.play('click');store();shop(null,true);});
  on(s,'[data-no]',()=>snd.play('no'));
  on(s,'[data-use]',b=>{const[k,v]=b.dataset.use.split(':');save[k]=k==='launcher'?v:+v;snd.play('click');store();shop(null,true);}); }
function album(){ screen='album';const n=save.cards.length;
  const s=sheet(`<div class="head"><h2>Postcards</h2><b>${n} of ${LANDMARKS.length}</b></div><div class="body"><p class="sub">Every postcard adds ${(2+.5*save.perks.cards).toFixed(1).replace('.0','')}% to everything you earn.</p><div class="grid">${LANDMARKS.map(l=>save.cards.includes(l.id)?`<div class="pc"><canvas data-l="${l.id}"></canvas><b>${l.name}</b><span>${l.sub}</span></div>`:`<div class="pc no"><div>?</div><b>${E.dist(l.km)}</b><span>Not reached yet</span></div>`).join('')}</div>${WORLD?'':`<div class="sec">Space postcards, ${save.space.length} of ${E.SKY.length}</div>`}<div class="grid">${E.SKY.map(m=>save.space.includes(m.id)?`<div class="pc"><canvas data-k="${m.id}"></canvas><b>${m.name}</b><span>${m.sub}</span></div>`:`<div class="pc no"><div>?</div><b>${E.far(m.km)} up</b><span>Not reached yet</span></div>`).join('')}</div></div><div class="foot"><button class="btn red" data-a="go">Back to throwing</button></div>`);
  s.querySelectorAll('canvas[data-l]').forEach(cv=>postcard(cv,cv.dataset.l));s.querySelectorAll('canvas[data-k]').forEach(cv=>spacecard(cv,cv.dataset.k));on(s,'[data-a=go]',reset); }
function spacecard(cv,id){const W=132,H=99;cv.width=W;cv.height=H;const c=cv.getContext('2d',{willReadFrequently:true}),i=E.SKY.findIndex(m=>m.id===id),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#070420');g.addColorStop(1,i>6?'#7a1a5a':i>3?'#4a1a7a':'#1f3f9e');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let k=0;k<46;k++){c.fillStyle=['#ffffff','#bfe0ff','#ffe6b0'][k%3];c.fillRect((k*53.7+i*17)%W,(k*31.3+i*29)%H,k%9?1:2,k%9?1:2);}const k=id==='space'?'astronaut':id,r=THINGS[k].r*(k==='saturn'?1.55:k==='iss'?1.25:1.2),q=40/r;sprite(c,1,W/2,H/2+3,64,48,64,46,g=>{g.scale(q,q);THING[k].draw(g,1.2,0);});still(cv,false);}
function postcard(cv,id){const l=LANDMARKS.find(l=>l.id===id),A=LMART[id],W=132,H=99;cv.width=W;cv.height=H;const c=cv.getContext('2d',{willReadFrequently:true}),p=palette(l.x),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,css(p.top));g.addColorStop(1,css(p.bot));c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#fff0c2';c.beginPath();c.arc(103,23,10,0,7);c.fill();
  c.fillStyle=css(p.gr);c.fillRect(0,85,W,20);const k=Math.min(W*1.02/A.w,81/A.h);sprite(c,1,W/2,86,W/2+2,86,W/2+2,14,g=>{g.scale(k,k);A.draw(g);if(A.live)A.live(g,1.2);});still(cv,false);}
function goals(){ screen='goals';const st=save.life;
  const s=sheet(`<div class="head"><h2>Goals</h2><span class="seeds">${save.seeds}</span></div><div class="body">${save.missions.filter(i=>i>=0).map(i=>{const m=MISSIONS[i],L=m.t.startsWith('L_');return `<div class="row"><canvas data-w="60"></canvas><div class="tx"><h3>${m.txt}</h3>${L?`<p>${Math.min(m.n,st[m.t.slice(2)])} of ${m.n} so far</p>`:''}</div><span class="lab">${m.s} golden<br>seed${m.s>1?'s':''}</span></div>`;}).join('')||'<p class="sub">Every goal here is done. Hampus is very proud of you.</p>'}
   ${SPACE_GOALS[save.sg]?`<div class="sec">Space goal</div><div class="row"><canvas data-sky="1"></canvas><div class="tx"><h3>${SPACE_GOALS[save.sg].txt}</h3>${SPACE_GOALS[save.sg].t.startsWith('L_')?`<p>${st[SPACE_GOALS[save.sg].t.slice(2)]} of ${SPACE_GOALS[save.sg].n} so far</p>`:''}</div><span class="lab">${SPACE_GOALS[save.sg].s} golden<br>seed${SPACE_GOALS[save.sg].s>1?'s':''}</span></div>`:''}
   <div class="sec">So far</div><table class="sum"><tr><td>Best throw</td><td>${E.dist(E.kmAt(save.best))}</td></tr><tr><td>Throws</td><td>${st.throws}</td></tr><tr><td>Total distance flown</td><td>${E.dist(st.km)}</td></tr><tr><td>Perfect smashes</td><td>${st.smash}</td></tr><tr><td>Goals done</td><td>${save.missionsDone} of ${MISSIONS.length}</td></tr><tr><td>Time played</td><td>${hm(save.time)}</td></tr></table></div><div class="foot"><button class="btn red" data-a="go">Back to throwing</button></div>`);
  s.querySelectorAll('.row canvas').forEach(cv=>icon(cv,c=>cv.dataset.sky?THING.star.draw(c,.5,0):drawGearIcon(c,'aim'),cv.dataset.sky?2.8:6.4,cv.dataset.sky?2.8:6.4));on(s,'[data-a=go]',reset); }
const hm=t=>`${Math.floor(t/3600)} h ${Math.floor(t/60)%60} min`;
let back='ready';
function menu(){ back=screen;paused=true;screen='menu';const fly=back==='fly',o=save.opt;$('toast').hidden=true;
  const s=sheet(`<div class="head"><h2>${fly?'Paused':'Settings'}</h2></div><div class="body">
   ${[['sound','Sound effects'],['music','Music'],['shake','Screen shake']].map(([k,n])=>`<div class="opt">${n}<button class="sw" role="switch" aria-label="${n}" aria-checked="${o[k]}" data-o="${k}"></button></div>`).join('')}
   <div class="opt">Move your save to another device<button class="buy use" data-a="save">Save code</button></div>
   ${fly?'<div class="opt">Give up on this throw<button class="buy use" data-a="stop">Land now</button></div>':'<div class="opt">Start over from zero<button class="buy use" data-a="wipe">Erase</button></div>'}
   <p class="sub" style="margin-top:12px">Keyboard: Space to throw and climb, down arrow to dive, right arrow to boost, F for 2x speed.<br>Touch: hold to climb, slide your thumb down to dive.<br>No hamsters were harmed. Hampus signed a form.</p></div><div class="foot"><button class="btn red" data-a="close">${fly?'Keep flying':'Back to throwing'}</button></div>`);
  on(s,'[data-o]',b=>{const k=b.dataset.o;o[k]=!o[k];b.setAttribute('aria-checked',o[k]);snd.setOpt(o);snd.play('click');store();});
  on(s,'[data-a=close]',closeMenu);on(s,'[data-a=stop]',()=>{paused=false;screen='fly';finish();});on(s,'[data-a=save]',codeSheet);
  on(s,'[data-a=wipe]',()=>{const q=sheet(`<div class="head"><h2>Erase everything?</h2></div><div class="body"><p>Your ${save.cards.length} postcards, upgrades and ${E.kr(save.kr)} ${UNIT}${save.other?', on Earth and in the galaxy,':''} will be gone. This cannot be undone.</p></div><div class="foot"><button class="btn red" data-a="keep">Keep playing</button><button class="btn" data-a="yes">Erase my save</button></div>`);on(q,'[data-a=keep]',closeMenu);on(q,'[data-a=yes]',()=>{const op=save.opt;save=E.newSave();E.enter(save);view.newWorld();save.opt=op;store();paused=false;reset();});}); }
function closeMenu(){paused=false;if(back==='fly'){screen='fly';$('sheet').hidden=true;$('fly').hidden=false;$('boost').hidden=!run.st.thrust;last=performance.now();}else reset();}
function codeSheet(){ const code=btoa(unescape(encodeURIComponent(JSON.stringify(save))));
  const s=sheet(`<div class="head"><h2>Save code</h2></div><div class="body"><p>Copy this code, open the game on the other device and paste it there.</p><textarea spellcheck="false" aria-label="Save code">${code}</textarea><p id="codeMsg" class="sub"></p></div><div class="foot"><button class="btn" data-a="copy">Copy code</button><button class="btn" data-a="load">Load pasted code</button><button class="btn red" data-a="close">Done</button></div>`);const ta=s.querySelector('textarea'),m=s.querySelector('#codeMsg');
  on(s,'[data-a=copy]',async()=>{try{await navigator.clipboard.writeText(ta.value);m.textContent='Copied.';}catch{ta.select();m.textContent='Could not copy by itself. The code is selected, copy it by hand.';}});
  on(s,'[data-a=load]',()=>{try{const d=JSON.parse(decodeURIComponent(escape(atob(ta.value.trim()))));if(d.v!==1||!d.launchers||!d.gear||!Number.isFinite(d.kr))throw 0;localStorage.setItem(KEY,JSON.stringify(d));save=load();view.newWorld();snd.setOpt(save.opt);paused=false;reset();}catch{m.textContent='That code does not look right. Check that all of it was pasted.';}});
  on(s,'[data-a=close]',closeMenu); }
function win(res){ if(WORLD)return galaxyWin(res);snd.play('africa');view.burst(run.x,8,90,[C.red,C.mustard,C.white,C.teal],22,{conf:1,r:.3,T:2.4,g:8});
  const s=sheet(`<div class="body" style="padding:0 0 10px"><canvas class="hero" width="1040" height="380"></canvas><div style="padding:0 16px"><div class="big" style="font-size:34px">He made it!</div><p style="text-align:center;margin:8px 0">Hampus has landed at the Cape of Good Hope, ${E.dist(LANDMARKS[LANDMARKS.length-1].km)} from Singan. The penguins made cake. He thinks it is a bit warm. South of here there is only the South Pole, and after that the sky.</p>
   <table class="sum"><tr><td>Throws</td><td>${save.life.throws}</td></tr><tr><td>Time played</td><td>${hm(save.finishTime)}</td></tr><tr><td>Total distance flown</td><td>${E.dist(save.life.km)}</td></tr><tr><td>Seagulls offended</td><td>${save.life.gulls}</td></tr><tr class="tot"><td>Earned</td><td>${E.kr(res.total)} ${UNIT}</td></tr></table></div></div><div class="foot"><button class="btn" data-a="go">Stay in Africa</button><button class="btn red" data-a="leave">Go further south</button></div>`);
  const cv=s.querySelector('.hero'),W=cv.width=260,H=cv.height=95,c=cv.getContext('2d',{willReadFrequently:true}),A=LMART.godahopp,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#d9609a');g.addColorStop(1,'#ffe3bd');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#6cc944';c.fillRect(0,88,W,8);
  const k=86/A.h;sprite(c,1,130,88,A.w*k/2+2,88,A.w*k/2+2,7,g=>{g.scale(k,k);A.draw(g);if(A.live)A.live(g,1);});sprite(c,1,217,72,30,30,30,22,g=>{g.scale(15,15);drawHamster(g,{t:1,pose:'happy',glider:'none',booster:'none',boosting:0,ball:0,helmet:0});});still(cv,false);
  on(s,'[data-a=go]',reset);on(s,'[data-a=leave]',depart); }
// a wide picture on top of a sheet: one place, Hampus next to it
function scene(cv,id,x,hx,pose){ const A=LMART[id],p=palette(x),W=cv.width=260,H=cv.height=120,c=cv.getContext('2d',{willReadFrequently:true}),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,css(p.top));g.addColorStop(1,css(p.bot));c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let k=0;k<90;k++){c.fillStyle=['#ffffff','#bfe0ff','#ffe6b0'][k%3];c.fillRect((k*53.7)%W,(k*31.3)%(H-20),k%9?1:2,k%9?1:2);}c.fillStyle=css(p.gr);c.fillRect(0,H-9,W,9);const k=(H-14)/A.h;sprite(c,1,W*.42,H-9,A.w*k/2+2,H-9,A.w*k/2+2,8,g=>{g.scale(k,k);A.draw(g);if(A.live)A.live(g,1);});
  sprite(c,1,hx,H-24,30,30,30,22,g=>{g.scale(15,15);drawHamster(g,{t:1,pose,glider:'none',booster:'none',boosting:0,ball:0,helmet:3});});still(cv,false); }
// Earth is finished: off to the South Pole
function depart(){ if(!E.canTravel(save))return;if(WORLD||save.other)return travel();screen='depart';
  E.enter({world:1});const s=sheet(`<div class="body" style="padding:0 0 10px"><canvas class="hero tall"></canvas><div style="padding:0 16px"><div class="big" style="font-size:34px">Earth ran out!</div><p style="text-align:center;margin:8px 0">Hampus took the penguins’ boat to the South Pole. From there every direction is up, and up there is a road made of stars. In Swedish it is called Vintergatan, the Winter Street. He wants to know where it ends.</p>
   <table class="sum"><tr><td>New stops on the way</td><td>${LANDMARKS.length-1}</td></tr><tr><td>New launchers</td><td>${LAUNCHERS.length}</td></tr><tr><td>To the middle of the galaxy</td><td>${E.dist(LANDMARKS[LANDMARKS.length-1].km)}</td></tr></table>
   <p class="sub" style="margin-top:10px">Out there they pay in stardust, so he starts with new gear. Your training, golden seeds and postcard bonus come along. Earth stays just as you left it, and you can go back whenever you like.</p></div></div><div class="foot"><button class="btn" data-a="stay">Not yet</button><button class="btn red" data-a="fly">To the stars!</button></div>`);
  scene(s.querySelector('.hero'),'southpole',0,222,'happy');E.enter(save);purse();
  on(s,'[data-a=stay]',reset);on(s,'[data-a=fly]',travel); }
function travel(){ if(!E.travel(save))return;save.seen.galaxy=1;store();view.newWorld();tab='throw';snd.play('rocket');reset();view.pop(WORLD?'TO THE STARS!':'HOME!',C.mustard,40); }
function galaxyWin(res){ snd.play('africa');view.burst(run.x,8,90,['#b79dff','#ff8fe0',C.mustard,C.white],22,{conf:1,r:.3,T:2.4,g:8});
  const s=sheet(`<div class="body" style="padding:0 0 10px"><canvas class="hero tall"></canvas><div style="padding:0 16px"><div class="big" style="font-size:34px">The middle of it all!</div><p style="text-align:center;margin:8px 0">${E.dist(LANDMARKS[LANDMARKS.length-1].km)} from Kullavik, Hampus finally finds out what turns the Milky Way. She has been running for 13 billion years, and she is very happy to have a visitor. He offers to take the next shift.</p>
   <table class="sum"><tr><td>Throws in all</td><td>${save.life.throws}</td></tr><tr><td>Time played</td><td>${hm(save.finishTime)}</td></tr><tr><td>Aliens greeted</td><td>${save.life.aliens}</td></tr><tr><td>Star whales ridden</td><td>${save.life.whales}</td></tr><tr class="tot"><td>Earned</td><td>${E.kr(res.total)} ${UNIT}</td></tr></table></div></div><div class="foot"><button class="btn red" data-a="go">Throw him again</button></div>`);
  scene(s.querySelector('.hero'),'centre',LANDMARKS[LANDMARKS.length-1].x,226,'happy');on(s,'[data-a=go]',reset); }
$('worldBtn').onclick=()=>{snd.unlock();snd.play('click');depart();};
$('shopBtn').onclick=()=>{snd.unlock();snd.play('click');shop(save.life.throws<4?'throw':null);};$('albumBtn').onclick=()=>{snd.unlock();snd.play('click');album();};$('goalBtn').onclick=()=>{snd.unlock();snd.play('click');goals();};function speedLabel(){const f=save.opt.speed===2,b=$('speedBtn');b.textContent=f?'2x':'1x';b.classList.toggle('fast',f);b.setAttribute('aria-label',`Game speed ${f?2:1}x, tap to change`);}
function toggleSpeed(){if(screen!=='ready'&&screen!=='fly')return;save.opt.speed=save.opt.speed===2?1:2;snd.play('click');speedLabel();store();}
$('speedBtn').onclick=()=>{snd.unlock();toggleSpeed();$('speedBtn').blur();};
$('menuBtn').onclick=()=>{snd.unlock();if(screen==='ready'||screen==='fly')menu();};
setInterval(store,20000);
if(/[?&]dev\b/.test(location.search))window.__g={get save(){return save;},set save(s){save=s;},get run(){return run;},get screen(){return screen;},get phase(){return phase;},get power(){return power;},get angle(){return angle;},reset,shop,album,goals,menu,store,view,E,finish,depart,travel,win};
// lettering is baked into landmark bitmaps, so wait for the font before the first frame
Promise.race([Promise.all([document.fonts.load('40px "Bowlby One"','SINGAN Ä'),document.fonts.load('20px "Jersey 10"','Åäö')]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}).then(()=>{reset();if(save.finished&&!WORLD&&!save.other&&!save.seen.galaxy)depart();requestAnimationFrame(t=>{last=t;loop(t);});});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
