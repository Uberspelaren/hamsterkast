import {C} from './art/kit.js';
import {drawHamster} from './art/hamster.js';
import LAUNCH from './art/launchers.js';
import THING from './art/things.js';
import PROPS from './art/props.js';
import SWE from './art/sweden.js'; import EUR from './art/europe.js'; import AFR from './art/africa.js';
import {LANDMARKS,SIGNS,THINGS} from './data.js';
import {backFx,chargeFx,blast,meter,jet,rush} from './art/power.js';
import {sprite,emboss,crush,still,pxSize,groundTile} from './pixel.js';
import {BIOMES,palette,css,mix,hill,biomeIndex} from './world.js';
export const LMART={...SWE,...EUR,...AFR};
const DISP='"Jersey 10",Impact,sans-serif';
const hash=n=>{n=Math.imul(n^0x9E3779B9,0x85EBCA6B);n^=n>>>13;n=Math.imul(n,0xC2B2AE35);return((n^n>>>16)>>>0)/4294967296;};
const reducedMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

function bake(x,y,w,h,S,fn){const m=document.createElement('canvas');m.width=Math.max(2,Math.ceil(w*S)+2);m.height=Math.max(2,Math.ceil(h*S)+2);const g=m.getContext('2d',{willReadFrequently:true});g.translate(1,1);g.scale(S,S);g.translate(-x,-y);g.save();fn(g);g.restore();g.setTransform(1,0,0,1,0,0);g.putImageData(emboss(g.getImageData(0,0,m.width,m.height),S>2.4),0,0);return{m,x:x-1/S,y:y-1/S,w:m.width/S,h:m.height/S};}
export class View{
  constructor(cv){this.cv=cv;this.out=cv.getContext('2d',{alpha:false});this.low=document.createElement('canvas');this.c=this.low.getContext('2d',{alpha:false,willReadFrequently:true});this.gt={};this.z=20;this.parts=[];this.pops=[];this.shake=0;this.rm=new Map();this.pm={};this.squash=0;this.stage=0;this.fx=[];this.hsz=0;this.resize();}
  // every launcher fills a good part of the screen, and later ones fill more
  fit(id,tier){const A=LAUNCH[id],fw=(this.port?.54:.30)+(this.port?.24:.10)*tier/17;return Math.min(2.6,fw*this.W/A.w/this.z0,this.gy*.58/A.h/this.z0);}
  fire(angle,tier,smash){this.fx.push({t:0,T:smash?.75:.5,angle,tier,smash,x:null});}
  thump(r,lv){this.fx.push({t:0,T:.38,angle:Math.atan2(r.vy,r.vx),tier:Math.min(17,lv*2),mini:1,x:null});this.squash=-.5;}
  resize(){ const w=innerWidth,h=innerHeight,ps=pxSize(w,h),d=1/ps;if(w===this.W&&h===this.H)return;this.W=w;this.H=h;this.d=d;const cw=Math.ceil(w*d),chh=Math.ceil(h*d);for(const q of[this.cv,this.low]){q.width=cw;q.height=chh;}this.cv.style.width=cw*ps+'px';this.cv.style.height=chh*ps+'px';this.c.imageSmoothingEnabled=false;
    this.port=h>w;this.z0=this.port?w/23:Math.min(w/42,h/22);this.hx0=w*(this.port?.3:.28);this.hxa=w*(this.port?.42:.34);this.hxc=this.hxa;this.gy=Math.round(h*(this.port?.74:.8));this.z=this.z0;this.rm.clear();this.pm={};this.gt={}; }
  // props and landmarks become pixel sprites at a few fixed sizes
  bucket(zg){return Math.pow(2,Math.round(Math.log2(zg*this.d)*2.5)/2.5);}
  prop(k,zg){ const P=PROPS[k];let m=this.pm[k];if(!m){const t=document.createElement('canvas');t.width=240;t.height=240;const q=t.getContext('2d',{willReadFrequently:true}),s=4;q.translate(120,220);q.scale(s,s);P.draw(q,P.h);
      const D=q.getImageData(0,0,240,240).data;let x0=240,x1=0,y0=240,y1=0;for(let y=0;y<240;y++)for(let x=0;x<240;x++)if(D[(y*240+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
      m=this.pm[k]={x:(x0-121)/s,y:(y0-221)/s,w:(x1-x0+3)/s,h:(y1-y0+3)/s,at:{}};}
    const S=this.bucket(zg),key=S.toFixed(3);return m.at[key]||(m.at[key]=bake(m.x,m.y,m.w,m.h,S,g=>P.draw(g,P.h))); }
  landmark(id,zg){ const A=LMART[id],S=this.bucket(zg),key=id+S.toFixed(3);let e=this.rm.get(key);if(!e){e=bake(-A.w/2-1,-A.h-1.5,A.w+2,A.h+3,S,g=>A.draw(g));if(this.rm.size>9)this.rm.delete(this.rm.keys().next().value);}else this.rm.delete(key);this.rm.set(key,e);return e; }
  tile(i){ const B=BIOMES[i];return this.gt[i]||(this.gt[i]=groundTile(mix(B.gr,B.gr,0),mix(B.gd,B.gd,0),mix(B.dirt,B.dirt,0),Math.ceil((this.H-this.gy)*this.d)+2,B.kind)); }
  // blit a baked sprite so its pixels line up with the screen's
  put(e,x,zg){const c=this.c,d=this.d,x0=Math.round((x+e.x*zg)*d),y0=Math.round((this.gy+e.y*zg)*d),x1=Math.round((x+(e.x+e.w)*zg)*d),y1=Math.round((this.gy+(e.y+e.h)*zg)*d);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(e.m,x0,y0,x1-x0,y1-y0);c.restore();}
  burst(x,y,n,col,sp=8,o={}){ if(this.parts.length>140)n=Math.ceil(n/3);for(let i=0;i<n;i++){const a=Math.random()*6.28,s=sp*(.3+Math.random());this.parts.push({x,y,vx:Math.cos(a)*s+(o.vx||0),vy:Math.abs(Math.sin(a))*s*(o.up||1),g:o.g??18,r:(o.r||.3)*(.5+Math.random()),t:0,T:(o.T||.6)*(.6+Math.random()*.7),col:Array.isArray(col)?col[i%col.length]:col,conf:o.conf,sky:o.sky});} }
  pop(text,col=C.white,size=22){this.pops.push({text,col,size,t:0});if(this.pops.length>4)this.pops.shift();}
  // s: {run, phase, angle, power, t, dt, save, fireP}
  frame(s){
    const c=this.c,{W,H,d}=this,r=s.run,t=s.t,dt=s.dt,flying=r.mode==='fly'||r.mode==='roll';
    const v=Math.hypot(r.vx,r.vy),yy=Math.max(0,r.y),tz=flying||r.mode==='end'?this.z0/(1+Math.min(1.7,Math.max(0,v-18)/105+yy/260)):this.z0;
    this.z+=(tz-this.z)*Math.min(1,dt*(tz<this.z?3.2:1.6)); const z=this.z,cap=H*(this.port?.36:.40),gy=this.gy;
    const rawY=gy-yy*z,hy=rawY>cap?rawY:cap; let zg=z;if(rawY<cap)zg=z*Math.max(.3,Math.sqrt((gy-cap)/(yy*z)));
    const aiming=!flying&&r.mode!=='end',st0=r.st;this.hxc+=((aiming?this.hxa:this.hx0+(r.boosting?W*(r.over?.17:.1):0))-this.hxc)*Math.min(1,dt*(aiming?30:r.boosting?5:2.2));const hx=this.hxc,X=r.x;r.ahead=(W-hx)/z+6;this.hx=hx;this.hy=hy;this.zg=zg;
    let sx=0,sy=0;if(this.shake>.01&&s.save.opt.shake){sx=(Math.random()-.5)*this.shake*14;sy=(Math.random()-.5)*this.shake*14;}if(r.boosting&&!reducedMotion&&s.save.opt.shake)this.shake=Math.max(this.shake,r.over?.3:.16);this.shake*=Math.exp(-dt*7);
    c.setTransform(d,0,0,d,Math.round(sx*d),Math.round(sy*d));
    const P=palette(X),space=clamp((yy-130)/260,0,1),top=space<.5?mix(P.top,'#2c62a6',space*2):mix('#2c62a6','#0b1230',space*2-1),bot=mix(P.bot,mix('#3f78b8',P.bot,.3),space*.8);
    const g=c.createLinearGradient(0,0,0,gy);g.addColorStop(0,css(top));g.addColorStop(1,css(bot));c.fillStyle=g;c.fillRect(-10,-10,W+20,H+20);
    if(space>.45){c.fillStyle='#fffaf0';for(let i=0;i<70;i++){const px=((hash(i)*W*1.3-X*.04*(1+i%3))%(W+20)+W+20)%(W+20)-10,py=hash(i+99)*gy*.85;c.globalAlpha=(space*1.8-.8)*(.35+.65*hash(i+7))*(1-py/gy*.7);const q=i%9===0?2.4:1.4;c.fillRect(px,py,q,q);}c.globalAlpha=1;}
    // sun
    const sunR=Math.min(W,H)*.085,sunX=W*.76-X*.01%40,sunY=gy*(.24+.1*Math.sin(P.i*1.7));c.globalAlpha=.35;c.fillStyle='#fff3cf';c.beginPath();c.arc(sunX,sunY,sunR*1.35,0,7);c.fill();c.globalAlpha=1;c.fillStyle=P.i===10?'#f6643c':'#fff0c2';c.beginPath();c.arc(sunX,sunY,sunR,0,7);c.fill();
    // clouds drift past at the height where they live
    c.fillStyle='#fffaf0';const cz=z*.8;for(let i=-1;i<9;i++){const cell=Math.floor(X*.5/26)+i,cx=hx+(cell*26+hash(cell)*14-X*.5)*cz,h=16+hash(cell+5)*95,cy=hy+(yy-h)*cz*.8,w=(4+hash(cell+3)*6)*cz;if(cy<-60||cy>gy-20||cx>W+w*2||cx<-w*2)continue;c.globalAlpha=.72;c.beginPath();c.ellipse(cx,cy,w,w*.26,0,0,7);c.ellipse(cx-w*.25,cy-w*.2,w*.42,w*.3,0,0,7);c.ellipse(cx+w*.25,cy-w*.13,w*.36,w*.22,0,0,7);c.fill();}c.globalAlpha=1;
    // hills
    const hills=(par,amp,seed,col,sc,sh)=>{const hh=amp*H*.105*(.45+.55*zg/z),q=1/d,pts=[];for(let px=-10;px<=W+14;px+=sh?q*2:q*3){const u=(px-hx)/(sc*(.55+.45*zg/z))+X*par/12;pts.push(px,gy-hh*hill(u,seed,sh)-4);}
      for(const[o,m,k]of[[0,'#ffffff',.42],[q*2,'#ffffff',0],[hh*.22+q*4,'#1b1450',.13],[hh*.5+q*6,'#1b1450',.27]]){c.fillStyle=css(mix(col,m,k));c.beginPath();c.moveTo(-10,gy+2);for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],Math.min(gy+2,pts[i+1]+o));c.lineTo(W+14,gy+2);c.fill();}};
    hills(.35,P.hf*2.1,1.3,P.far,Math.max(120,W*.2),P.sharp);
    if(P.seaA>.02){c.globalAlpha=P.seaA;c.fillStyle='#4aa3b3';const sh=H*.035;c.fillRect(-10,gy-sh,W+20,sh+2);c.fillStyle='#d9f1ea';for(let i=0;i<7;i++){const wx=((i*173-X*2.4+Math.sin(t+i)*6)%(W+80)+W+80)%(W+80)-40;c.fillRect(wx,gy-sh*(.3+.55*hash(i)),26,1.5);}c.globalAlpha=1;}
    hills(.8,P.hm*1.35,4.2,P.mid,Math.max(80,W*.13),P.sharp*.6);
    // ground: platform tiles, each belonging to the biome it stands in
    const xl=X-hx/zg,xr=X+(W-hx)/zg,tw=64/d/Math.pow(2,Math.round(Math.log2(zg)));c.save();c.setTransform(1,0,0,1,0,0);for(let i=Math.floor(xl/tw);i<=xr/tw;i++){const T=this.tile(biomeIndex(Math.max(0,(i+.5)*tw))),x0=Math.round((hx+(i*tw-X)*zg)*d),x1=Math.round((hx+((i+1)*tw-X)*zg)*d),bob=P.water?Math.round(Math.sin(t*2+i)*1.2):0;c.drawImage(T,x0,Math.round(gy*d)+bob,x1-x0,T.height);}c.restore();
    // props: one per cell, skipped where a landmark stands
    const cell=zg<5?18:11;for(let i=Math.floor(xl/cell)-1;i<=xr/cell+1;i++){const h=hash(i*13+cell),wx=i*cell+h*cell*.8,B=BIOMES[biomeIndex(Math.max(0,wx))];if(!B.props.length||hash(i+77)<.2)continue;
      let near=false;for(const l of LANDMARKS)if(Math.abs(l.x-wx)<LMART[l.id].w*.55+3){near=true;break;}if(near||wx<40&&wx>-34)continue;
      this.put(this.prop(B.props[Math.floor(hash(i*3+5)*B.props.length)],zg),hx+(wx-X)*zg,zg);}
    // landmarks
    for(const l of LANDMARKS){const A=LMART[l.id],lx=l.id==='singan'?9:l.x,ps=hx+(lx-X)*zg,hw=A.w*.5*zg;if(ps+hw<-20||ps-hw>W+20)continue;this.put(this.landmark(l.id,zg),ps,zg);if(A.live&&zg>2.2){c.save();c.translate(ps,gy);c.scale(zg,zg);A.live(c,t);c.restore();}}
    // signs and the record flag
    const sign=(wx,txt,col)=>{const px=hx+(wx-X)*zg;if(px<-90||px>W+90)return;const k=Math.max(.75,Math.min(1,zg/14));c.fillStyle=C.woodDark;c.fillRect(px-1.5*k,gy-34*k,3*k,34*k);c.font=`${17*k}px ${DISP}`;const w=c.measureText(txt).width+14*k;c.fillStyle=col;c.beginPath();c.rect(px-w/2,gy-56*k,w,24*k);c.fill();c.fillStyle=C.white;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,px,gy-43.5*k);};
    for(const q of SIGNS)sign(q[0],q[1],C.seaDark); if(s.save.best>8)sign(s.save.best,'Your best',C.red);
    // ground things
    for(const e of r.things){if(!e.d.g)continue;const px=hx+(e.x-X)*zg;if(px<-80||px>W+80)continue;const hh=e.hit>=0?clamp(e.hit/.7,0,1):0,q=e.d,m=zg*1.5;sprite(c,d,px,gy,q.w*.6*zg+m,q.h*zg+m*1.6,q.w*.6*zg+m,m*.5,g=>{g.scale(zg,zg);THING[e.k].draw(g,t+e.ph,hh);});}
    // sky things share the hamster's own scale
    for(const e of r.things){if(e.d.g)continue;if(e.hit>=0&&(e.k==='coin'||e.k==='seed'||e.k==='fuel'||e.hit>.6))continue;const px=hx+(e.x-X)*z,py=hy+(yy-e.y)*z;if(px<-90||px>W+90||py<-90||py>gy+4)continue;const k=Math.max(z,9.5);const R=e.d.r*k*1.5+4;sprite(c,d,px,py,R,R*1.15,R,R*1.4,g=>{g.scale(k,k);THING[e.k].draw(g,t+e.ph,e.hit>=0?e.hit/.6:0);});}
    // launcher, on a darkened stage so nothing competes with it
    const LA=LAUNCH[r.st.launcher],lk=this.fit(r.st.launcher,st0.tier),L=zg*lk,ch=s.phase==='power'?s.power:s.phase==='fire'?1-s.fireP:0,lv=s.save.launchers[r.st.launcher]||0;
    const o={t,phase:s.phase==='fire'?'fire':s.phase==='power'?'charge':'idle',p:s.phase==='fire'?s.fireP:s.phase==='power'?s.power:0,angle:s.angle};if(flying||r.mode==='end'){o.phase='fire';o.p=1;}
    let held=null;const lx=hx+(0-X)*zg;this.stage+=((aiming?.3+.38*ch:0)-this.stage)*Math.min(1,dt*(aiming?7:4));
    if(this.stage>.01){const g2=c.createRadialGradient(lx,gy-LA.h*L*.45,10,lx,gy-LA.h*L*.45,Math.max(W,H)*.75),q=this.stage;g2.addColorStop(0,`rgba(18,28,44,${q*.75})`);g2.addColorStop(1,`rgba(12,18,34,${Math.min(.92,q*1.35)})`);c.fillStyle=g2;c.fillRect(-20,-20,W+40,H+40);}
    if(lx>-LA.w*L*1.5){ const sh=reducedMotion?0:ch*ch*ch*L*.13,kick=s.phase==='fire'?Math.sin(Math.min(1,s.fireP*1.3)*Math.PI)*L*.55:0;c.save();c.translate(lx+(Math.random()-.5)*sh-Math.cos(s.angle)*kick,gy+(Math.random()-.5)*sh+Math.sin(s.angle)*kick*.4);c.scale(L,L);
      backFx(c,LA.w,LA.h,lv,st0.tier,t,ch);c.restore();const kx=Math.cos(s.angle)*kick,jx=(Math.random()-.5)*sh;sprite(c,d,lx+jx-kx,gy,LA.w*L*.75+30,LA.h*L*1.12+30,LA.w*L*.75+30,L*.6,g=>{g.scale(L,L);LA.draw(g,o);});if(aiming)held=LA.seat(o); }
    // trail
    if(flying&&v>26){const n=Math.min(12,(v-20)/9),a=Math.atan2(r.vy,r.vx);c.strokeStyle=s.smashed&&r.t<4?'#ffb31a':v>150?C.plasma:v>95?C.mustard:C.white;c.lineCap='round';for(let i=0;i<n;i++){const q=(hash(i+Math.floor(t*22))-.5)*z*2.2,L=(20+v*.55)*(.4+hash(i+3+Math.floor(t*22)));c.globalAlpha=.3;c.lineWidth=2;const bx=hx-Math.cos(a)*z*1.4+Math.sin(a)*q,by=hy+Math.sin(a)*z*1.4+Math.cos(a)*q;c.beginPath();c.moveTo(bx,by);c.lineTo(bx-Math.cos(a)*L,by+Math.sin(a)*L);c.stroke();}c.globalAlpha=1;}
    // Hampus
    const st=r.st,hs=Math.max(z*1.25,17);let px=hx,py=hy-hs*.8,rot=0,pose='fly';
    if(held){px=lx+held.x*L;py=gy+held.y*L;rot=held.rot||0;pose=s.phase==='fire'?'scared':s.phase==='power'?(s.power>.7?'scared':'idle'):'idle';}
    else if(r.mode==='fly'){rot=-Math.atan2(r.vy,r.vx);if(st.glider==='none'&&!r.boosting&&!r.dive&&!r.climb&&r.st.v<60)rot=this.spin=(this.spin||0)+dt*Math.min(9,v*.35);else this.spin=0;pose=r.dive?'dive':s.scare>0?'scared':v>120?'happy':'fly';}
    else if(r.mode==='roll'){this.spin=(this.spin||0)+r.vx*dt*.7;rot=this.spin;pose='dizzy';}
    else if(r.mode==='end')pose=s.happy?'happy':'dizzy';
    const helmet=st.tier>=13?3:st.tier>=6?2:st.tier>=2?1:0;
    this.squash*=Math.exp(-dt*9);if(held)this.hsz=L*1.12;else this.hsz+=(hs-this.hsz)*Math.min(1,dt*3.5);const hs2=this.hsz,room=hs2*(held||r.mode!=='fly'?2.3:4.4);
    this.rush=(this.rush||0)+((r.boosting?1:0)-(this.rush||0))*Math.min(1,dt*8);if(this.rush>.03&&!reducedMotion)rush(c,W,H,t,this.rush,r.over?'#ffe07a':'#ffffff');
    if(r.boosting)jet(c,px,py,Math.atan2(r.vy,r.vx),hs2,t,s.save.booster,r.burn,r.over);
    sprite(c,d,px,py,room,room,room,room,g=>{g.scale((1+this.squash*.35)*hs2,(1-this.squash*.35)*hs2);g.rotate(rot);drawHamster(g,{t,pose,glider:held||r.mode!=='fly'||r.dive?'none':st.glider,booster:st.booster,boosting:r.boosting?1:0,ball:st.ball,helmet,blink:(t%3.7)<.12});});
    if(held&&LA.front){sprite(c,d,lx,gy,LA.w*L*.7,LA.h*L*1.1,LA.w*L*.7,L*.6,g=>{g.scale(L,L);LA.front(g,o);});}
    if(held&&s.phase==='power')chargeFx(c,px,py,st0.tier,t,ch,L*1.5);
    this.fx=this.fx.filter(f=>(f.t+=dt)<f.T);for(const f of this.fx){if(f.x===null){f.x=X;f.y=yy;}blast(c,hx+(f.x-X)*zg,gy-f.y*zg,f.angle,f.tier,f.t/f.T,f.mini?hs*(1.3+f.tier*.06):L*(2.2+f.tier*.13)*(f.smash?1.6:1),f.smash);
      if(!reducedMotion&&!f.mini){c.globalAlpha=Math.max(0,.45-f.t*2.4);c.fillStyle=f.smash?'#fff0b0':'#fffaf0';if(c.globalAlpha>0)c.fillRect(-20,-20,W+40,H+40);c.globalAlpha=1;}}
    // shadow on the ground tells how high he is
    if(flying&&yy>1){c.globalAlpha=clamp(.3-yy*.0008,.08,.3);c.fillStyle=C.ink;c.beginPath();c.ellipse(hx,gy+5,Math.max(5,hs*.8*zg/z),3.5,0,0,7);c.fill();c.globalAlpha=1;}
    // particles live in world space
    this.parts=this.parts.filter(p=>(p.t+=dt)<p.T);for(const p of this.parts){p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const qx=hx+(p.x-X)*z,qy=hy+(yy-p.y)*z;c.globalAlpha=1-p.t/p.T;c.fillStyle=p.col;const q=p.r*Math.max(z,10);if(p.conf){c.save();c.translate(qx,qy);c.rotate(p.t*9+p.r*30);c.fillRect(-q,-q*.5,q*2,q);c.restore();}else{c.beginPath();c.arc(qx,qy,q*(1-.5*p.t/p.T),0,7);c.fill();}}c.globalAlpha=1;
    // floating words
    c.textAlign='center';c.textBaseline='middle';this.pops=this.pops.filter(p=>(p.t+=dt)<1);this.pops.forEach((p,i)=>{const k=Math.min(1,p.t*9),e=1+.35*(1-k);c.globalAlpha=p.t>.65?(1-p.t)/.35:1;c.font=`${p.size*1.3*e}px ${DISP}`;const tx=clamp(hx+30,W*.32,W*.7),ty=hy-hs*2.6-p.t*34-(this.pops.length-1-i)*30;c.lineWidth=5;c.strokeStyle=C.ink;c.lineJoin='round';c.strokeText(p.text,tx,ty);c.fillStyle=p.col;c.fillText(p.text,tx,ty);});c.globalAlpha=1;
    if((s.phase==='angle'||s.phase==='power')&&held)this.aim(s,px,py);
    if(s.meter)this.drawMeter(s.meter,t,st0.tier);
    this.out.putImageData(crush(c.getImageData(0,0,this.low.width,this.low.height)),0,0);
  }
  aim(s,px,py){ const c=this.c,R=Math.max(96,Math.min(this.W-px-26,this.H*.3,this.port?999:150)),a=s.angle; c.save();c.translate(px,py);c.lineCap='butt';
    const arc=(w,col,a0,a1)=>{c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.arc(0,0,R,a0,a1);c.stroke();};
    if(s.phase==='angle'){arc(26,C.ink,-1.45,-.04);arc(18,C.steelDark,-1.42,-.07);arc(18,C.mustard,-1.0,-.6);arc(18,C.red,-.86,-.74);for(let i=0;i<=9;i++){const q=-1.42+i*.15;c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.moveTo(Math.cos(q)*(R-9),Math.sin(q)*(R-9));c.lineTo(Math.cos(q)*(R+9),Math.sin(q)*(R+9));c.stroke();}}
    c.rotate(-a);const pw=s.phase==='power',L=pw?R*(.5+.5*s.power):R;c.fillStyle=C.ink;const ar=(g,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(44,-5-g);c.lineTo(L-16,-7-g);c.lineTo(L-16,-17-g*1.6);c.lineTo(L+18+g*2,0);c.lineTo(L-16,17+g*1.6);c.lineTo(L-16,7+g);c.lineTo(44,5+g);c.fill();};ar(4,C.ink);ar(0,pw?(s.power>.7?C.red:C.mustard):C.white);c.restore();
    }
  drawMeter(m,t,tier){const w=Math.min(this.W*.8,470),h=this.port?54:38,b=this.port?this.gy+(this.H-this.gy)*.36:this.H-h-56;this.c.setTransform(this.d,0,0,this.d,0,0);meter(this.c,this.W,this.H,(this.W-w)/2-h*.1,b,w,h,m,t,tier);}
}
export function icon(cv,fn,w,h,oy=0){const W=(+cv.dataset.w||60)/1.5;cv.width=cv.height=W;const c=cv.getContext('2d',{willReadFrequently:true}),s=Math.min(W/w,W/h)*.92;c.translate(W/2,W/2+oy*s);c.scale(s,s);fn(c);c.setTransform(1,0,0,1,0,0);still(cv);}
// launchers are drawn in boxes with lots of air, so crop to what is really there
const crops={};
export function launcherIcon(cv,id){ const A=LAUNCH[id],S=6;if(!crops[id]){const t=document.createElement('canvas');t.width=t.height=40*S;const q=t.getContext('2d',{willReadFrequently:true});q.translate(20*S,32*S);q.scale(S,S);A.draw(q,{t:1,phase:'idle',p:0,angle:.7});
  const D=q.getImageData(0,0,240,240).data;let a=240,b=0,e=240,f=0;for(let y=0;y<240;y++)for(let x=0;x<240;x++)if(D[(y*240+x)*4+3]>90){a=Math.min(a,x);b=Math.max(b,x);e=Math.min(e,y);f=Math.max(f,y);}crops[id]=[a/S-20,e/S-32,(b-a)/S,(f-e)/S];}
  const [x,y,w,h]=crops[id],m=Math.max(w,h);icon(cv,c=>{c.translate(-x-w/2,-y-h/2);A.draw(c,{t:1,phase:'idle',p:0,angle:.7});},m*1.08,m*1.08); }
export function launcherHero(cv,id,tier,lv){ const A=LAUNCH[id],r=cv.getBoundingClientRect(),W=Math.round((r.width||360)/2),H=Math.round((r.height||170)/2);cv.width=W;cv.height=H;const c=cv.getContext('2d',{willReadFrequently:true});const[g0,g1]=tier<6?['#34506b','#1c2b3a']:tier<10?['#5b2b3c','#1d1a2c']:tier<13?['#1f4d77','#101d33']:['#4a2380','#150f2e'],g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,g0);g.addColorStop(1,g1);c.fillStyle=g;c.fillRect(0,0,W,H);
  const k=Math.min((H-17)/A.h,W*.72/A.w);c.save();c.translate(W/2,H-12);c.scale(k,k);backFx(c,A.w,A.h,lv,tier,1.2,.12);c.restore();sprite(c,1,W/2,H-12,A.w*k,A.h*k*1.1,A.w*k,k,g=>{g.scale(k,k);A.draw(g,{t:1,phase:'idle',p:0,angle:.7});});still(cv,false); }
export {still,LAUNCH,THING,THINGS,drawHamster};
