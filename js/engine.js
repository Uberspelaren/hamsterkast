// Flight simulation. Pure logic: feed input flags, call step(dt), read events.
import {THINGS} from './data.js';
import {coinValue} from './economy.js';
export const G=22;
export function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const GROUND=Object.entries(THINGS).filter(([,d])=>d.g);
export class Run{
  constructor(st,seed=Date.now()){
    this.st=st;this.R=rng(seed);this.x=0;this.y=2;this.vx=0;this.vy=0;this.t=0;this.mode='wait';this.dive=false;this.boost=false;
    this.fuel=st.fuel;this.winds=st.winds;this.top=0;this.air=0;this.airBest=0;this.coinKr=0;this.boosting=false;
    this.n={coins:0,seeds:0,bounces:0,helpers:0,slams:0,rings:0,gulls:0,golfers:0,moose:0,camels:0,elephants:0,lucky:0,jackpot:0};
    this.ev=[];this.things=[];this.gx=14;this.sx=22;this.ahead=60;this.fillGround(80);
  }
  launch(angle,p,perfect,y=2,smash=false){ this.smash=smash;const v=this.st.v*(smash?1.35:perfect?1.1:.62+.38*p);this.perfect=perfect;this.y=y;this.vx=Math.cos(angle)*v;this.vy=Math.sin(angle)*v;this.mode='fly';this.emit('launch',{perfect,smash}); }
  emit(k,d){this.ev.push({k,x:this.x,y:this.y,...d});}
  add(k,x,y){this.things.push({k,x,y,hit:-1,d:THINGS[k],ph:this.R()*6});}
  // densest close to home, where throws are short
  fillGround(to){
    while(this.gx<to){ const x=this.gx,list=GROUND.filter(([,d])=>x>=d.zone[0]&&x<=d.zone[1]),good=list.filter(e=>!e[1].bad),bad=list.filter(e=>e[1].bad);
      const wantBad=this.R()<.15&&bad.length,l=wantBad?bad:good; if(l.length)this.add(l[Math.floor(this.R()*l.length)][0],x,0);
      this.gx+=(34+this.R()*34)*Math.min(.85,.44+x*.00013)/(1+.1*this.st.luck); }
  }
  fillSky(){
    const st=this.st,R=this.R;
    while(this.sx<this.x+this.ahead){ const X=Math.max(this.sx,this.x+this.ahead*.8),T=(X-this.x)/Math.max(8,this.vx);
      const glide=st.ld&&this.vy<st.vs*.5; let y=glide?this.y+this.vy*T*.6:this.y+this.vy*T-.5*G*T*T; y=Math.max(4,y+(R()-.5)*Math.min(30,10+this.y*.3));
      const r=R(),hi=this.y,L=st.luck*.012;
      if(r<.5){const n=4+Math.floor(R()*4)+(st.tier>6?2:0),a=(R()-.4)*5,sl=Math.max(-.5,Math.min(.5,this.vy/Math.max(8,this.vx)));for(let i=0;i<n;i++)this.add('coin',X+i*2.3,Math.max(1.4,y+sl*i*2.3+Math.sin(i/(n-1)*Math.PI)*a));}
      else if(r<.518+L*.6)this.add('seed',X,y);
      else if(r<.62+L)this.add(st.thrust?'fuel':'coin',X,y);
      else if(r<.74+L)this.add('ring',X,y);
      else if(r<.80+L)this.add(hi>330?'satellite':'balloon',X,y);
      else if(r<.84+L)this.add(hi>330?'ufo':hi>70?'plane':'balloon',X,y);
      else if(r<.95)this.add(hi>330?'coin':hi>60&&R()<.5?'storm':'gull',X,y);
      this.sx=X+(20+R()*22)*(1+Math.min(1,this.vx/140)); }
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
    const refuel=()=>{this.fuel=Math.min(st.fuel,this.fuel+st.fuel*st.refuel*this.tired());};
    if(d.g){
      if(d.bad){this.vx*=.6;this.vy*=.4;this.emit('bad',{thing:o.k});return;}
      const slam=this.dive&&this.vy<-6,m=slam?1.35+.12*st.slam:1;
      this.vy=Math.min(Math.max(st.v*.95,24),Math.abs(this.vy)*.55+d.up*k*m);this.vx=this.vx*.93+d.fw*k*m*.8;this.y=Math.max(this.y,.1);
      if(this.mode==='roll')this.mode='fly';this.n.helpers++;if(slam)this.n.slams++;if(d.stat)this.n[d.stat]++;refuel();if(!this.jackpot())this.emit('helper',{thing:o.k,slam});return;
    }
    switch(o.k){
      case'coin':this.n.coins++;{const c=coinValue(o.x);this.coinKr+=c;this.emit('coin',{n:this.n.coins});}break;
      case'seed':this.n.seeds++;this.emit('seed');break;
      case'fuel':this.fuel=Math.min(st.fuel*1.2,this.fuel+st.fuel*.25*this.tired());this.emit('fuel');break;
      case'ring':{const f=1+Math.min(.4,(.07*st.v+2)*this.tired()/Math.max(8,v));this.vx*=f;this.vy*=this.vy>0?f:1;this.n.rings++;this.emit('ring');break;}
      case'balloon':this.vy=Math.max(this.vy,0)*.6+k*.75;this.n.helpers++;this.emit('helper',{thing:o.k});break;
      case'plane':case'satellite':case'ufo':this.vy=Math.max(this.vy,0)*.6+k*.7;this.vx+=k*.35;this.n.helpers++;refuel();this.emit('helper',{thing:o.k});break;
      case'gull':this.vx*=.86;this.vy*=.86;this.n.gulls++;this.emit('bad',{thing:o.k});break;
      case'storm':this.vx*=.8;this.vy-=6;this.emit('bad',{thing:o.k});break;
    }
  }
  step(dt){
    if(this.mode==='wait'||this.mode==='end')return; const st=this.st;this.t+=dt;
    this.boosting=false;
    let v=Math.hypot(this.vx,this.vy)||.001,ux=this.vx/v,uy=this.vy/v;
    if(this.boost&&this.fuel>0&&st.thrust){ this.boosting=true;this.fuel=Math.max(0,this.fuel-dt); let a=Math.atan2(this.vy,this.vx);a=this.dive?a:Math.max(a,.3);
      this.vx+=Math.cos(a)*st.thrust*dt;this.vy+=Math.sin(a)*st.thrust*dt+(this.dive?0:G*.6*dt);if(this.mode==='roll'){this.mode='fly';this.y=.05;this.vy=Math.max(this.vy,4);} }
    if(this.mode==='fly'){
      const air=Math.exp(-this.y/350);let drag=st.cd*v*v*air*(this.dive?.6:1),aN=0;
      if(this.dive)aN=-G*1.1;
      else if(st.ld&&v>3){ const r=v/(st.vs*1.25),th=Math.atan2(this.vy,this.vx),want=r>1?Math.min(.55,(r-1)*.45):-1/st.ld;
        aN=Math.max(0,Math.min(G*(v/st.vs)**2,G*3.2,G*Math.cos(th)+(want-th)*v*1.6));if(th>want+.02&&th>0)aN=Math.min(aN,G*.35);drag+=aN/st.ld; }
      // lift only turns the velocity, it must not add energy, so rotate instead of adding a sideways push
      const w=aN*dt/v,cw=Math.cos(w),sw=Math.sin(w),nx=this.vx*cw-this.vy*sw,ny=this.vx*sw+this.vy*cw;
      this.vx=nx-ux*drag*dt;this.vy=ny-(uy*drag+G)*dt;if(this.vx<.5)this.vx=.5;
      this.x+=this.vx*dt;this.y+=this.vy*dt;this.air+=dt;this.top=Math.max(this.top,this.y);this.airBest=Math.max(this.airBest,this.air);
    }else{ this.vx-=st.roll*dt;this.y=0;this.x+=Math.max(0,this.vx)*dt; }
    this.fillGround(this.x+Math.max(160,this.ahead*1.6));this.fillSky();
    // collisions
    const sweep=Math.abs(this.vx)*dt*.5;
    for(const o of this.things){ if(o.hit>=0){o.hit+=dt;continue;} const d=o.d;
      if(d.g){ if(Math.abs(o.x-this.x)<d.w*.5+(d.bad?.3:1.3)+sweep&&this.y<d.h*.85&&(this.vy<=0||this.mode==='roll'))this.hitThing(o); }
      else{ const good=!d.bad,mg=(o.k==='coin'||o.k==='seed'||o.k==='fuel')?st.magnet:0,dx=o.x-this.x,dy=o.y-this.y,rr=d.r+1+(good?.5:-.2);
        if(mg&&dx*dx+dy*dy<(rr+mg*2)**2){const pull=Math.min(1,dt*12);o.x-=dx*pull;o.y-=dy*pull;}
        if(Math.abs(dx)<rr+mg*.4+sweep&&Math.abs(dy)<rr+mg*.4)this.hitThing(o); } }
    if(this.things.length>40&&this.things[0].x<this.x-140)this.things=this.things.filter(o=>o.x>this.x-140&&(o.d.g||o.hit<0||o.hit<.6));
    if(this.mode==='fly'&&this.y<=0&&this.vy<0){
      this.y=0;const imp=-this.vy;this.n.bounces++;this.air=0;
      this.vy=imp*st.rest*(this.dive?.8:1);this.vx*=st.fric;this.emit('bounce',{imp});if(imp>4)this.luckyBounce();
      if(this.vy<2.4){this.mode='roll';this.vy=0;}
    }
    if(this.mode==='roll'&&this.vx<=.8){
      if(this.winds>0){this.winds--;this.mode='fly';this.y=.1;this.vx=8+st.v*.25;this.vy=8+st.v*.25;this.emit('wind');}
      else{this.vx=0;this.mode='end';this.emit('end');}
    }
  }
}
