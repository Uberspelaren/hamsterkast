// Flight simulation. Pure logic: feed input flags, call step(dt), read events.
import {THINGS,WORLD} from './data.js';
import {LAYERS as GALAXY_LAYERS} from './galaxy.js';
import {coinValue,SKY} from './economy.js';
const HX=300,DOWN=.1,SWOOP=.5,FLOAT=.35,LEVEL=1.6; // the air gets thicker and hotter the further south he is
export const G=22;const DA=.002,DH=.0002,GA=.3; // up in space both climbing and drifting south get slower with height

export function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const ON=g=>Object.entries(THINGS).filter(([,d])=>d.g&&!!d.gal===g),GROUND=[ON(false),ON(true)];
// what floats where: [from height, helpful things, nuisances]
const LAYERS=[[-1e9,['balloon','balloon','stork'],['gull']],[60,['hotair','plane','balloon','stork'],['storm','gull']],[150,['zeppelin','weather','plane','hotair'],['storm']],
  [260,['satellite','astronaut','cow','ufo','cheese','cheese'],['asteroid']],[600,['comet','ufo','cow','blackhole','cheese','teapot','comet','astronaut'],['asteroid']]];
export const SPACE_Y=260;
// gravity fades a little above the edge of space
export const grav=y=>WORLD?G:G*(1-GA*Math.max(0,Math.min(1,(y-SPACE_Y)/120)));
export class Run{
  constructor(st,seed=Date.now()){
    this.st=st;this.R=rng(seed);this.x=0;this.y=2;this.vx=0;this.vy=0;this.t=0;this.mode='wait';this.climb=false;this.dive=false;this.boost=false;this.burn=0;this.over=false;this.flaps=2;this.up=false;
    this.fuel=st.fuel;this.winds=st.winds;this.top=0;this.air=0;this.airBest=0;this.coinKr=0;this.boosting=false;
    this.n={coins:0,fuel:0,seeds:0,bounces:0,helpers:0,slams:0,rings:0,gulls:0,golfers:0,moose:0,camels:0,elephants:0,lucky:0,jackpot:0,stars:0,cows:0,comets:0,teapots:0,holes:0,asteroids:0,planets:0,rockets:0,seals:0,aliens:0,smoose:0,robots:0,whales:0};
    this.ride=0;this.hot=false;this.apex=0;this.met={};this.rocket=!WORLD&&this.R()<.07+.012*Math.min(8,st.dry);this.mega=this.R()<(.8+.04*Math.min(5,st.dry))*Math.min(1,st.v/50)?1+Math.floor(this.R()*2.5):0;
    this.ev=[];this.things=[];this.gx=14;this.sx=22;this.ahead=60;this.fillGround(80);
  }
  launch(angle,p,perfect,y=2,smash=false){ this.smash=smash;const v=this.st.v*(smash?1.35:perfect?1.1:.62+.38*p);this.perfect=perfect;this.y=y;this.vx=Math.cos(angle)*v;this.vy=Math.sin(angle)*v;this.mode='fly';this.emit('launch',{perfect,smash}); }
  emit(k,d){this.ev.push({k,x:this.x,y:this.y,...d});}
  add(k,x,y){this.things.push({k,x,y,hit:-1,d:THINGS[k],ph:this.R()*6});}
  // densest close to home, where throws are short
  fillGround(to){
    while(this.gx<to){ const x=this.gx,list=GROUND[WORLD].filter(([,d])=>x>=d.zone[0]&&x<=d.zone[1]),good=list.filter(e=>!e[1].bad),bad=list.filter(e=>e[1].bad);
      const wantBad=this.R()<.15&&bad.length,l=wantBad?bad:good; if(l.length)this.add(l[Math.floor(this.R()*l.length)][0],x,0);
      this.gx+=(34+this.R()*34)*Math.min(.7,.44+x*.00013)/(1+.1*this.st.luck); }
  }
  fillSky(){
    const st=this.st,R=this.R;
    while(this.sx<this.x+this.ahead){ const X=Math.max(this.sx,this.x+this.ahead*.8),T=(X-this.x)/Math.max(8,this.vx);
      const glide=st.ld&&this.vy<st.vs*.5; let y=glide?this.y+this.vy*T*.6:this.y+this.vy*T-.5*G*T*T; y=Math.max(4,y+(R()-.5)*Math.min(30,10+this.y*.3));
      const r=R(),hi=this.y,L=st.luck*.012,layer=(WORLD?GALAXY_LAYERS:LAYERS).reduce((a,l)=>hi>=l[0]?l:a),any=a=>a[Math.floor(R()*a.length)],line=(WORLD||hi>SPACE_Y)&&R()<(WORLD?.35:.6)?'star':'coin';
      // moons, planets and the space station stand right in the flight path when he is at their height
      const m=SKY.find(m=>THINGS[m.id]&&this.x>(this.met[m.id]??-1)&&Math.abs(y-m.y)<45);
      if(m&&r<.6){this.met[m.id]=this.met[m.id]===undefined?X+30:1e9;this.add(m.id,X+12,y-3);this.sx=X+44;continue;}
      if(r<.5){const n=4+Math.floor(R()*4)+(st.tier>6?2:0),a=(R()-.4)*5,sl=Math.max(-.5,Math.min(.5,this.vy/Math.max(8,this.vx)));for(let i=0;i<n;i++)this.add(line,X+i*2.3,Math.max(1.4,y+sl*i*2.3+Math.sin(i/(n-1)*Math.PI)*a));}
      else if(r<.518+L*.6)this.add('seed',X,y);
      else if(r<.62+L)this.add(st.thrust?'fuel':'coin',X,y);
      else if(r<.74+L)this.add('ring',X,y);
      else if(r<.87+L)this.add(any(layer[1]),X,y);
      else if(r<.96)this.add(any(layer[2]),X,y);
      this.sx=X+(20+R()*22)*(hi>150?.8:1)*(1+Math.min(1,this.vx/140)); }
  }
  // Hampus gets dizzy: every kick in a throw is weaker than the last, so chains always end
  tired(){return Math.pow(.87,this.n.helpers+this.n.rings*.4);}
  kick(){return (9+.16*this.st.v)*this.tired();}
  // Luck. Both chances grow for every throw in a row without any (st.dry), so a bad streak always ends.
  luckyBounce(){ if(this.n.lucky>=2||this.R()>.07+.012*this.st.luck+.03*Math.min(8,this.st.dry))return false;this.n.lucky++;const k=9+.16*this.st.v;
    this.vy=Math.max(this.vy,k*(1.1+this.R()*.5));this.vx+=k*(.5+this.R()*.5);this.emit('lucky');return true; }
  jackpot(){ if(this.n.jackpot||this.R()>(.04+.004*this.st.luck+.012*Math.min(8,this.st.dry))/(1+.12*this.n.helpers))return false;this.n.jackpot++;const v=this.st.v*(.75+this.R()*.35)+6,a=.6+this.R()*.35;
    this.vx=Math.max(this.vx,Math.cos(a)*v);this.vy=Math.max(this.vy,Math.sin(a)*v);for(let i=0;i<16;i++){const T=.25+i*.09;this.add('coin',this.x+this.vx*T,Math.max(1.5,this.y+this.vy*T-.5*G*T*T));}this.fuel=this.st.fuel;this.emit('jackpot');return true; }
  hitThing(o){
    const d=o.d,st=this.st,k=this.kick(),v=Math.hypot(this.vx,this.vy);o.hit=0;
    // at full burn nothing stops him: gulls, clouds and cacti become a bonus
    if(d.bad&&this.boosting){const c=coinValue(o.x)*3;this.coinKr+=c;this.vx*=1.03;if(o.k==='gull')this.n.gulls++;if(o.k==='asteroid')this.n.asteroids++;this.emit('crash',{thing:o.k});return;}
    const refuel=()=>{this.fuel=Math.min(st.fuel,this.fuel+st.fuel*st.refuel*Math.pow(.85,this.n.helpers));};
    if(o.k==='rocket'){this.ride=.01;this.mode='fly';this.y=Math.max(this.y,2);this.n.rockets++;this.n.helpers++;this.emit('rocket');return;}
    if(d.g){
      if(d.bad){this.vx*=.6;this.vy*=.4;this.emit('bad',{thing:o.k});return;}
      // belly flop: come down hard without holding, or dive on purpose
      const slam=this.dive&&this.vy<-6||!this.climb&&this.vy<-(9+.07*st.v),m=slam?1.35+.12*st.slam:1;
      const soft=Math.min(1,.4+st.v/80),f=(1+((d.spring||1.12)-1)*soft)*(slam?1+(.12+.02*st.slam)*soft:1); // always leaves faster than he came, trampolines most of all
      const cap=Math.max(st.v*1.05,26),grow=(a,b)=>Math.max(a*1.1,Math.min(cap,Math.max(a*f,b))),ivx=this.vx;
      this.vy=grow(Math.abs(this.vy),Math.abs(this.vy)*.55+d.up*k*m);this.vx=grow(ivx,ivx+d.fw*k*m*.8);this.y=Math.max(this.y,.1);
      if(o.k==='mega'){const q=st.v*(.62+.1*this.R())*this.tired()+Math.min(6,st.v*.08);this.vy=Math.max(this.vy,q*.75);this.vx=Math.max(this.vx,q*.8);}
      if(this.mode==='roll')this.mode='fly';this.n.helpers++;if(slam)this.n.slams++;if(d.stat)this.n[d.stat]++;refuel();if(!this.jackpot())this.emit('helper',{thing:o.k,slam,gain:Math.hypot(this.vx,this.vy)/v});return;
    }
    switch(o.k){
      case'coin':this.n.coins++;{const c=coinValue(o.x);this.coinKr+=c;this.fuel=Math.min(st.fuel,this.fuel+st.fuel*.012*Math.pow(.98,this.n.coins));this.emit('coin',{n:this.n.coins});}break;
      case'star':this.n.stars++;this.n.coins++;this.coinKr+=coinValue(o.x)*3;this.fuel=Math.min(st.fuel,this.fuel+st.fuel*.01);this.emit('star',{n:this.n.stars});break;
      case'seed':this.n.seeds++;this.emit('seed');break;
      case'fuel':this.fuel=Math.min(st.fuel*1.2,this.fuel+st.fuel*.3*Math.pow(.75,this.n.fuel++));this.emit('fuel');break;
      case'ring':{const f=1+Math.min(.4,(.07*st.v+2)*this.tired()/Math.max(8,v));this.vx*=f;this.vy*=this.vy>0?f:1;this.n.rings++;this.emit('ring');break;}
      case'balloon':this.vy=Math.max(this.vy,0)*.6+k*.75;this.n.helpers++;this.emit('helper',{thing:o.k});break;
      case'plane':this.vy=Math.max(this.vy,0)*.6+k*.7;this.vx+=k*.35;this.n.helpers++;refuel();this.emit('helper',{thing:o.k});break;
      case'gull':this.vx*=.86;this.vy*=.86;this.n.gulls++;this.emit('bad',{thing:o.k});break;
      case'asteroid':this.vx*=.82;this.emit('bad',{thing:o.k});break;
      case'storm':this.vx*=.8;this.vy-=6;this.emit('bad',{thing:o.k});break;
      default:{ // everything else up there, straight from its numbers in data.js
        if(d.pay){this.coinKr+=coinValue(o.x)*d.pay;}
        if(d.stat)this.n[d.stat]++;
        if(d.big){this.n.planets++;this.met[o.k]=1e9;refuel();this.fuel=Math.min(st.fuel,this.fuel+st.fuel*.35);this.vy=Math.max(this.vy*.4,k*.95);this.vx+=k*.2;this.emit('planet',{thing:o.k});}
        else{if(d.up){this.vy=Math.max(this.vy,0)*.6+k*d.up;this.vx+=k*(d.fw||0);refuel();}this.emit(o.k==='blackhole'?'hole':'sky',{thing:o.k,pay:d.pay});}
        this.n.helpers+=d.up||d.big?1:0; }
    }
  }
  step(dt){
    if(this.mode==='wait'||this.mode==='end')return; const st=this.st;this.t+=dt;
    const was=this.boosting;this.boosting=false;
    let v=Math.hypot(this.vx,this.vy)||.001,ux=this.vx/v,uy=this.vy/v;
    if(this.boost&&this.fuel>0&&st.thrust){ this.boosting=true;this.burn+=dt; let a=Math.atan2(this.vy,this.vx);a=this.dive?a:Math.max(a,this.climb?.85:.3);
      // a fresh press kicks at once and costs a sip of fuel; holding on goes into overdrive
      if(!was){this.burn=0;this.over=false;if(this.fuel>=st.fuel*.12){this.fuel-=st.fuel*.1;const k=st.thrust*.3;this.vx+=Math.cos(a)*k;this.vy=Math.max(this.vy,this.dive?this.vy:0)+Math.sin(a)*k;this.emit('ignite');}}
      if(this.burn>.55&&!this.over){this.over=true;this.emit('overdrive');}
      const F=st.thrust*(this.over?1.35:1);this.fuel=Math.max(0,this.fuel-dt);
      this.vx+=Math.cos(a)*F*dt;this.vy+=Math.sin(a)*F*dt+(this.dive?0:G*.9*dt);if(this.mode==='roll'){this.mode='fly';this.y=.05;this.vy=Math.max(this.vy,4);} }
    // no wings: the first two pulls are a real flap, so holding always sends him up
    if(this.climb&&!this.up&&!st.ld&&this.flaps>0&&this.mode==='fly'&&this.vy<12){this.flaps--;this.vy=Math.max(this.vy,0)+6.5+.03*st.v;this.emit('flap');}this.up=this.climb;
    if(this.ride>0){ // strapped to the rocket, straight up until space
      this.ride+=dt;this.vy+=(150-this.vy)*Math.min(1,dt*2.5);this.vx+=(Math.max(24,st.v*.5)-this.vx)*Math.min(1,dt*2);this.x+=this.vx*dt;this.y+=this.vy*dt;this.air+=dt;this.top=Math.max(this.top,this.y);this.airBest=Math.max(this.airBest,this.air);
      if(this.y>SPACE_Y+15||this.ride>5){this.ride=0;this.hot=true;this.vy=46;this.fuel=st.fuel;this.emit('rocketend');}
    }else if(this.mode==='fly'){
      const g=grav(this.y),air=Math.exp(-this.y/350);let drag=st.cd*(1+this.x/HX)*v*v*air*(this.vy<0?DOWN:this.dive?.6:1),aN=0;
      if(this.dive)aN=-G*1.1;
      else if(v>3&&(st.ld||this.climb)&&!this.hot){ // after a rocket trip he falls home with his wings folded
        // Wings only ever help: turning is almost free, so height becomes distance. Holding pulls up for height, letting go glides flat.
        const vs=st.ld?st.vs:15,L=st.ld||1.2,th=Math.atan2(this.vy,this.vx),lift=(v/(vs*(this.climb?.72:1)))**2,flat=-.35/L,swoop=this.vy<0&&v<this.apex*1.7+Math.min(12,st.v*.15)?-(this.climb?FLOAT:SWOOP):flat; // on the way down he picks up speed first, then stretches it into distance
        const want=this.climb?(v>vs*LEVEL&&(this.vy>=0||v>this.apex*1.6)?.5+.12*L:swoop):v>vs*1.3&&this.vy>=0?.06:swoop;
        aN=Math.max(0,Math.min(G*lift,G*(st.ld?this.climb?1.6+.6*L:1.1+.35*L:.4),G*Math.cos(th)+(want-th)*v*(this.climb?2.6:1.4)));
        if(!this.climb&&th>.02)aN=0;drag=drag*(1-.07*L)+aN/L*.25*(st.ld?1+this.air*.02:1.4); }
      // lift only turns the velocity, it must not add energy, so rotate instead of adding a sideways push
      const w=aN*dt/v,cw=Math.cos(w),sw=Math.sin(w),nx=this.vx*cw-this.vy*sw,ny=this.vx*sw+this.vy*cw;
      const rising=this.vy>0;this.vx=nx-ux*drag*dt;this.vy=ny-(uy*drag+g)*dt;if(this.vx<.5)this.vx=.5;if(rising&&this.vy<=0)this.apex=v;
      const roof=WORLD?130:SPACE_Y; // the Milky Way pulls harder, so out there he bounces more
      if(this.vy>0&&this.y>roof){const k=(this.y-roof)*dt;this.vy*=1-Math.min(.9,(WORLD?.006:DA)*k);}if(this.y>roof)this.vx*=1-Math.min(.9,DH*(this.y-roof)*dt); // Earth always wants him back
      this.x+=this.vx*dt;this.y+=this.vy*dt;this.air+=dt;this.top=Math.max(this.top,this.y);this.airBest=Math.max(this.airBest,this.air);
    }else{ this.vx-=st.roll*dt;this.y=0;this.x+=Math.max(0,this.vx)*dt; }
    this.fillGround(this.x+Math.max(160,this.ahead*1.6));this.fillSky();
    if(this.rocket&&this.mode==='fly'&&this.vy<0&&this.x>25&&this.y>3&&this.y<-this.vy*1.15){this.rocket=false;this.add('rocket',this.x+this.vx*this.y/-this.vy+1,0);this.emit('rocketseen');}
    // most throws have one giant trampoline waiting right where he is about to come down
    if(this.mega===1&&!this.ride&&this.mode==='fly'&&this.vy<-5&&this.x>25&&this.y>2&&this.y<-this.vy*.9){this.mega=0;const x=this.x+this.vx*this.y/-this.vy+1;this.things=this.things.filter(o=>!o.d.g||Math.abs(o.x-x)>9||o.k==='rocket');this.add('mega',x,0);this.emit('megaseen');}
    // collisions
    const sweep=Math.abs(this.vx)*dt*.5;
    for(const o of this.things){ if(o.hit>=0){o.hit+=dt;continue;} const d=o.d;
      if(d.g){ if(!this.ride&&Math.abs(o.x-this.x)<d.w*.5+(d.bad?.3:1.3)+sweep&&this.y<d.h*.85&&(this.vy<=0||this.mode==='roll'||o.k==='rocket'))this.hitThing(o); }
      else if(this.ride>0)continue;
      else{ if(o.k==='blackhole'){const ax=o.x-this.x,ay=o.y-this.y,q=Math.hypot(ax,ay);if(q<30&&ax>-6){this.vx+=ax/q*28*dt;this.vy+=ay/q*60*dt;}}
        const good=!d.bad,mg=(o.k==='coin'||o.k==='star'||o.k==='seed'||o.k==='fuel')?st.magnet:0,dx=o.x-this.x,dy=o.y-this.y,rr=d.r+1+(good?.5:-.2);
        if(mg&&dx*dx+dy*dy<(rr+mg*2)**2){const pull=Math.min(1,dt*12);o.x-=dx*pull;o.y-=dy*pull;}
        if(Math.abs(dx)<rr+mg*.4+sweep&&Math.abs(dy)<rr+mg*.4)this.hitThing(o); } }
    if(this.things.length>40&&this.things[0].x<this.x-140)this.things=this.things.filter(o=>o.x>this.x-140&&(o.d.g||o.hit<0||o.hit<.6));
    if(this.mode==='fly'&&this.y<=0&&this.vy<0){
      this.y=0;const imp=-this.vy;this.n.bounces++;this.air=0;if(this.mega>1)this.mega--;
      this.vy=Math.min(imp*st.rest*(this.dive?.8:1),this.hot?18+st.v*.45:1e9);this.hot=false;this.vx*=st.fric;this.emit('bounce',{imp});if(imp>4)this.luckyBounce();
      if(this.vy<2.4){this.mode='roll';this.vy=0;}
    }
    if(this.mode==='roll'&&this.vx<=.8){
      if(this.winds>0){this.winds--;this.mode='fly';this.y=.1;this.vx=8+st.v*.25;this.vy=8+st.v*.25;this.emit('wind');}
      else{this.vx=0;this.mode='end';this.emit('end');}
    }
  }
}
