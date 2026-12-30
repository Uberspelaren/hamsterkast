import {C} from './art/kit.js';
import {drawHamster} from './art/hamster.js';
import LAUNCH from './art/launchers.js';
import THING from './art/things.js';
import PROPS from './art/props.js';
import SWE from './art/sweden.js'; import EUR from './art/europe.js'; import AFR from './art/africa.js';
import {LANDMARKS,SIGNS,THINGS} from './data.js';
import {BIOMES,palette,css,mix,hill,biomeIndex} from './world.js';
export const LMART={...SWE,...EUR,...AFR};
const DISP='"Bowlby One",Impact,sans-serif';
const hash=n=>{n=Math.imul(n^0x9E3779B9,0x85EBCA6B);n^=n>>>13;n=Math.imul(n,0xC2B2AE35);return((n^n>>>16)>>>0)/4294967296;};
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

export class View{
  constructor(cv){this.cv=cv;this.c=cv.getContext('2d',{alpha:false});this.z=20;this.parts=[];this.pops=[];this.shake=0;this.rm=new Map();this.pm={};this.squash=0;this.resize();}
  resize(){ const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,2);if(w===this.W&&h===this.H&&d===this.d)return;this.W=w;this.H=h;this.d=d;this.cv.width=Math.round(w*d);this.cv.height=Math.round(h*d);
    this.port=h>w;this.z0=this.port?w/23:Math.min(w/42,h/22);this.hx0=w*(this.port?.3:.28);this.gy=Math.round(h*(this.port?.74:.8));this.z=this.z0;this.rm.clear();this.pm={}; }
  // props are measured once on a tiny canvas, then kept as bitmaps
  prop(k){ if(this.pm[k])return this.pm[k]; const P=PROPS[k],t=document.createElement('canvas');t.width=240;t.height=240;const q=t.getContext('2d',{willReadFrequently:true}),s=4;q.translate(120,220);q.scale(s,s);P.draw(q,P.h);
    const D=q.getImageData(0,0,240,240).data;let x0=240,x1=0,y0=240,y1=0;for(let y=0;y<240;y++)for(let x=0;x<240;x++)if(D[(y*240+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
    const bx=(x0-121)/s,by=(y0-221)/s,bw=(x1-x0+3)/s,bh=(y1-y0+3)/s,S=Math.min(this.z0*this.d,60),m=document.createElement('canvas');m.width=Math.ceil(bw*S);m.height=Math.ceil(bh*S);const g=m.getContext('2d');g.scale(S,S);g.translate(-bx,-by);P.draw(g,P.h);
    return this.pm[k]={m,bx,by,bw,bh}; }
  landmark(id,zg){ const A=LMART[id],full=Math.min(this.z0*this.d,1700/A.w),need=zg*this.d;let S=full;while(S/2>need*1.05)S/=2;const key=id+S.toFixed(2);let e=this.rm.get(key);
    if(!e){const m=document.createElement('canvas');m.width=Math.ceil((A.w+2)*S);m.height=Math.ceil((A.h+3)*S);const g=m.getContext('2d');g.scale(S,S);g.translate(A.w/2+1,A.h+1.5);A.draw(g);e={m,A};if(this.rm.size>7)this.rm.delete(this.rm.keys().next().value);}else this.rm.delete(key);
    this.rm.set(key,e);return e; }
  burst(x,y,n,col,sp=8,o={}){ if(this.parts.length>140)n=Math.ceil(n/3);for(let i=0;i<n;i++){const a=Math.random()*6.28,s=sp*(.3+Math.random());this.parts.push({x,y,vx:Math.cos(a)*s+(o.vx||0),vy:Math.abs(Math.sin(a))*s*(o.up||1),g:o.g??18,r:(o.r||.3)*(.5+Math.random()),t:0,T:(o.T||.6)*(.6+Math.random()*.7),col:Array.isArray(col)?col[i%col.length]:col,conf:o.conf,sky:o.sky});} }
  pop(text,col=C.white,size=22){this.pops.push({text,col,size,t:0});if(this.pops.length>4)this.pops.shift();}
  // s: {run, phase, angle, power, t, dt, save, fireP}
  frame(s){
    const c=this.c,{W,H,d}=this,r=s.run,t=s.t,dt=s.dt,flying=r.mode==='fly'||r.mode==='roll';
    const v=Math.hypot(r.vx,r.vy),yy=Math.max(0,r.y),tz=flying||r.mode==='end'?this.z0/(1+Math.min(1.7,Math.max(0,v-18)/105+yy/260)):this.z0*(s.launchZoom||1);
    this.z+=(tz-this.z)*Math.min(1,dt*(tz<this.z?3.2:1.6)); const z=this.z,cap=H*(this.port?.36:.40),gy=this.gy;
    const rawY=gy-yy*z,hy=rawY>cap?rawY:cap; let zg=z;if(rawY<cap)zg=z*Math.max(.3,Math.sqrt((gy-cap)/(yy*z)));
    const hx=this.hx0,X=r.x;r.ahead=(W-hx)/z+6;this.hx=hx;this.hy=hy;this.zg=zg;
    let sx=0,sy=0;if(this.shake>.01&&s.save.opt.shake){sx=(Math.random()-.5)*this.shake*14;sy=(Math.random()-.5)*this.shake*14;}this.shake*=Math.exp(-dt*7);
    c.setTransform(d,0,0,d,sx*d,sy*d);
    const P=palette(X),space=clamp((yy-130)/260,0,1),top=space<.5?mix(P.top,'#2c62a6',space*2):mix('#2c62a6','#0b1230',space*2-1),bot=mix(P.bot,mix('#3f78b8',P.bot,.3),space*.8);
    const g=c.createLinearGradient(0,0,0,gy);g.addColorStop(0,css(top));g.addColorStop(1,css(bot));c.fillStyle=g;c.fillRect(-10,-10,W+20,H+20);
    if(space>.45){c.fillStyle='#fffaf0';for(let i=0;i<70;i++){const px=((hash(i)*W*1.3-X*.04*(1+i%3))%(W+20)+W+20)%(W+20)-10,py=hash(i+99)*gy*.85;c.globalAlpha=(space*1.8-.8)*(.35+.65*hash(i+7))*(1-py/gy*.7);const q=i%9===0?2.4:1.4;c.fillRect(px,py,q,q);}c.globalAlpha=1;}
    // sun
    const sunR=Math.min(W,H)*.085,sunX=W*.76-X*.01%40,sunY=gy*(.24+.1*Math.sin(P.i*1.7));c.globalAlpha=.35;c.fillStyle='#fff3cf';c.beginPath();c.arc(sunX,sunY,sunR*1.35,0,7);c.fill();c.globalAlpha=1;c.fillStyle=P.i===10?'#f6643c':'#fff0c2';c.beginPath();c.arc(sunX,sunY,sunR,0,7);c.fill();
    // clouds drift past at the height where they live
    c.fillStyle='#fffaf0';const cz=z*.8;for(let i=-1;i<9;i++){const cell=Math.floor(X*.5/26)+i,cx=hx+(cell*26+hash(cell)*14-X*.5)*cz,h=16+hash(cell+5)*95,cy=hy+(yy-h)*cz*.8,w=(4+hash(cell+3)*6)*cz;if(cy<-60||cy>gy-20||cx>W+w*2||cx<-w*2)continue;c.globalAlpha=.72;c.beginPath();c.ellipse(cx,cy,w,w*.26,0,0,7);c.ellipse(cx-w*.25,cy-w*.2,w*.42,w*.3,0,0,7);c.ellipse(cx+w*.25,cy-w*.13,w*.36,w*.22,0,0,7);c.fill();}c.globalAlpha=1;
    // hills
    const hills=(par,amp,seed,col,sc,sh)=>{const hh=amp*H*.09*(.45+.55*zg/z);c.fillStyle=css(col);c.beginPath();c.moveTo(-10,gy+2);for(let px=-10;px<=W+14;px+=sh?7:12){const u=(px-hx)/(sc*(.55+.45*zg/z))+X*par/12;c.lineTo(px,gy-hh*hill(u,seed,sh)-4);}c.lineTo(W+14,gy+2);c.fill();};
    hills(.35,P.hf*2.1,1.3,P.far,Math.max(120,W*.2),P.sharp);
    if(P.seaA>.02){c.globalAlpha=P.seaA;c.fillStyle='#4aa3b3';const sh=H*.035;c.fillRect(-10,gy-sh,W+20,sh+2);c.fillStyle='#d9f1ea';for(let i=0;i<7;i++){const wx=((i*173-X*2.4+Math.sin(t+i)*6)%(W+80)+W+80)%(W+80)-40;c.fillRect(wx,gy-sh*(.3+.55*hash(i)),26,1.5);}c.globalAlpha=1;}
    hills(.8,P.hm*1.35,4.2,P.mid,Math.max(80,W*.13),P.sharp*.6);
    // ground
    c.fillStyle=css(P.gr);c.fillRect(-10,gy-1,W+20,H-gy+20);
    const xl=X-hx/zg,xr=X+(W-hx)/zg,sp=9;c.fillStyle=css(P.gd);
    if(P.water){for(let row=0;row<6;row++){const wy=gy+6+row*row*3.4+row*9;for(let i=Math.floor(xl/sp)-1;i<xr/sp+1;i++){const px=hx+(i*sp+hash(i*7+row)*sp-X)*zg*(1+row*.12)+Math.sin(t*1.5+i)*4;c.fillRect(px,wy,20+row*7,2.4);}}}
    else{const st=zg<4?sp*3:sp;for(let i=Math.floor(xl/st)-1;i<xr/st+1;i++){const h=hash(i),px=hx+(i*st+h*st-X)*zg,py=gy+8+hash(i+31)*(H-gy)*.8;c.beginPath();c.ellipse(px,py,(1+h*2.2)*zg+6,2.2+h*2,0,0,7);c.fill();}
      c.fillRect(-10,gy-1,W+20,3);}
    // props: one per cell, skipped where a landmark stands
    const cell=zg<5?18:11;for(let i=Math.floor(xl/cell)-1;i<=xr/cell+1;i++){const h=hash(i*13+cell),wx=i*cell+h*cell*.8,B=BIOMES[biomeIndex(Math.max(0,wx))];if(!B.props.length||hash(i+77)<.2)continue;
      let near=false;for(const l of LANDMARKS)if(Math.abs(l.x-wx)<LMART[l.id].w*.55+3){near=true;break;}if(near||wx<40&&wx>-34)continue;
      const p=this.prop(B.props[Math.floor(hash(i*3+5)*B.props.length)]),px=hx+(wx-X)*zg;c.drawImage(p.m,px+p.bx*zg,gy+p.by*zg,p.bw*zg,p.bh*zg);}
    // landmarks
    for(const l of LANDMARKS){const A=LMART[l.id],lx=l.id==='singan'?9:l.x,ps=hx+(lx-X)*zg,hw=A.w*.5*zg;if(ps+hw<-20||ps-hw>W+20)continue;const e=this.landmark(l.id,zg);
      c.drawImage(e.m,ps-(A.w/2+1)*zg,gy-(A.h+1.5)*zg,(A.w+2)*zg,(A.h+3)*zg);if(A.live&&zg>2.2){c.save();c.translate(ps,gy);c.scale(zg,zg);A.live(c,t);c.restore();}}
    // signs and the record flag
    const sign=(wx,txt,col)=>{const px=hx+(wx-X)*zg;if(px<-90||px>W+90)return;const k=Math.max(.75,Math.min(1,zg/14));c.fillStyle=C.woodDark;c.fillRect(px-1.5*k,gy-34*k,3*k,34*k);c.font=`600 ${11*k}px "Familjen Grotesk",sans-serif`;const w=c.measureText(txt).width+14*k;c.fillStyle=col;c.beginPath();c.roundRect(px-w/2,gy-50*k,w,20*k,4);c.fill();c.fillStyle=C.white;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,px,gy-39.5*k);};
    for(const q of SIGNS)sign(q[0],q[1],C.seaDark); if(s.save.best>8)sign(s.save.best,'Your best',C.red);
    // launcher
    const LA=LAUNCH[r.st.launcher],o={t,phase:s.phase==='fire'?'fire':s.phase==='power'?'charge':flying||r.mode==='end'?'fire':'idle',p:s.phase==='fire'?s.fireP:s.phase==='power'?s.power:1,angle:s.angle};
    if(!flying&&s.phase==='idle')o.phase='idle';let held=null;const lx=hx+(0-X)*zg;
    if(lx>-LA.w*zg*1.5){ c.save();c.translate(lx,gy);c.scale(zg,zg);LA.draw(c,o);c.restore();if(!flying&&r.mode!=='end')held=LA.seat(o); }
    // ground things
    for(const e of r.things){if(!e.d.g)continue;const px=hx+(e.x-X)*zg;if(px<-80||px>W+80)continue;c.save();c.translate(px,gy);c.scale(zg,zg);const hh=e.hit>=0?clamp(e.hit/.7,0,1):0;THING[e.k].draw(c,t+e.ph,hh);c.restore();}
    // sky things share the hamster's own scale
    for(const e of r.things){if(e.d.g)continue;if(e.hit>=0&&(e.k==='coin'||e.k==='seed'||e.k==='fuel'||e.hit>.6))continue;const px=hx+(e.x-X)*z,py=hy+(yy-e.y)*z;if(px<-90||px>W+90||py<-90||py>gy+4)continue;const k=Math.max(z,9.5);c.save();c.translate(px,py);c.scale(k,k);if(e.hit>=0)c.globalAlpha=1-e.hit/.6;THING[e.k].draw(c,t+e.ph,e.hit>=0?e.hit/.6:0);c.restore();}
    // trail
    if(flying&&v>26){const n=Math.min(12,(v-20)/9),a=Math.atan2(r.vy,r.vx);c.strokeStyle=v>150?C.plasma:v>95?C.mustard:C.white;c.lineCap='round';for(let i=0;i<n;i++){const q=(hash(i+Math.floor(t*22))-.5)*z*2.2,L=(20+v*.55)*(.4+hash(i+3+Math.floor(t*22)));c.globalAlpha=.3;c.lineWidth=2;const bx=hx-Math.cos(a)*z*1.4+Math.sin(a)*q,by=hy+Math.sin(a)*z*1.4+Math.cos(a)*q;c.beginPath();c.moveTo(bx,by);c.lineTo(bx-Math.cos(a)*L,by+Math.sin(a)*L);c.stroke();}c.globalAlpha=1;}
    // Hampus
    const st=r.st,hs=Math.max(z*1.25,17);let px=hx,py=hy-hs*.8,rot=0,pose='fly';
    if(held){px=lx+held.x*zg;py=gy+held.y*zg;rot=held.rot||0;pose=s.phase==='fire'?'scared':s.phase==='power'?(s.power>.7?'scared':'idle'):'idle';}
    else if(r.mode==='fly'){rot=-Math.atan2(r.vy,r.vx);if(st.glider==='none'&&!r.boosting&&!r.dive&&r.st.v<60)rot=this.spin=(this.spin||0)+dt*Math.min(9,v*.35);else this.spin=0;pose=r.dive?'dive':s.scare>0?'scared':v>120?'happy':'fly';}
    else if(r.mode==='roll'){this.spin=(this.spin||0)+r.vx*dt*.7;rot=this.spin;pose='dizzy';}
    else if(r.mode==='end')pose=s.happy?'happy':'dizzy';
    const helmet=st.tier>=13?3:st.tier>=6?2:st.tier>=2?1:0;
    this.squash*=Math.exp(-dt*9);c.save();c.translate(px,py);if(r.mode==='fly'&&!held&&yy>2){}
    c.scale(1+this.squash*.35,1-this.squash*.35);c.rotate(rot);const hs2=held?zg*1.05:hs;c.scale(hs2,hs2);
    drawHamster(c,{t,pose,glider:held||r.mode!=='fly'||r.dive?'none':st.glider,booster:st.booster,boosting:r.boosting?1:0,ball:st.ball,helmet,blink:(t%3.7)<.12});c.restore();
    if(held&&LA.front){c.save();c.translate(lx,gy);c.scale(zg,zg);LA.front(c,o);c.restore();}
    // shadow on the ground tells how high he is
    if(flying&&yy>1){c.globalAlpha=clamp(.3-yy*.0008,.08,.3);c.fillStyle=C.ink;c.beginPath();c.ellipse(hx,gy+5,Math.max(5,hs*.8*zg/z),3.5,0,0,7);c.fill();c.globalAlpha=1;}
    // particles live in world space
    this.parts=this.parts.filter(p=>(p.t+=dt)<p.T);for(const p of this.parts){p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const qx=hx+(p.x-X)*z,qy=hy+(yy-p.y)*z;c.globalAlpha=1-p.t/p.T;c.fillStyle=p.col;const q=p.r*Math.max(z,10);if(p.conf){c.save();c.translate(qx,qy);c.rotate(p.t*9+p.r*30);c.fillRect(-q,-q*.5,q*2,q);c.restore();}else{c.beginPath();c.arc(qx,qy,q*(1-.5*p.t/p.T),0,7);c.fill();}}c.globalAlpha=1;
    // floating words
    c.textAlign='center';c.textBaseline='middle';this.pops=this.pops.filter(p=>(p.t+=dt)<1);this.pops.forEach((p,i)=>{const k=Math.min(1,p.t*9),e=1+.35*(1-k);c.globalAlpha=p.t>.65?(1-p.t)/.35:1;c.font=`${p.size*e}px ${DISP}`;const tx=clamp(hx+30,W*.32,W*.7),ty=hy-hs*2.6-p.t*34-(this.pops.length-1-i)*24;c.lineWidth=5;c.strokeStyle=C.ink;c.lineJoin='round';c.strokeText(p.text,tx,ty);c.fillStyle=p.col;c.fillText(p.text,tx,ty);});c.globalAlpha=1;
    if((s.phase==='angle'||s.phase==='power')&&held)this.aim(s,px,py);
  }
  aim(s,px,py){ const c=this.c,R=Math.min(this.W*.42,this.H*.3),a=s.angle; c.save();c.translate(px,py);
    c.lineWidth=10;c.lineCap='butt';c.strokeStyle='rgba(28,43,58,.35)';c.beginPath();c.arc(0,0,R,-1.4,-.09);c.stroke();c.strokeStyle=C.mustard;c.beginPath();c.arc(0,0,R,-.98,-.62);c.stroke();
    c.rotate(-a);const L=s.phase==='power'?R*(.35+.65*s.power):R;c.strokeStyle=C.white;c.lineWidth=5;c.setLineDash([9,8]);c.beginPath();c.moveTo(34,0);c.lineTo(L-8,0);c.stroke();c.setLineDash([]);c.fillStyle=s.phase==='power'?C.red:C.white;c.beginPath();c.moveTo(L+16,0);c.lineTo(L-6,-12);c.lineTo(L-6,12);c.fill();c.restore(); }
}
export function icon(cv,fn,w,h,oy=0){const d=Math.min(devicePixelRatio||1,2),W=+cv.dataset.w||60;cv.width=cv.height=W*d;const c=cv.getContext('2d'),s=Math.min(W*d/w,W*d/h)*.94;c.translate(W*d/2,W*d/2+oy*s);c.scale(s,s);fn(c);}
// launchers are drawn in boxes with lots of air, so crop to what is really there
const crops={};
export function launcherIcon(cv,id){ const A=LAUNCH[id],S=6;if(!crops[id]){const t=document.createElement('canvas');t.width=t.height=40*S;const q=t.getContext('2d',{willReadFrequently:true});q.translate(20*S,32*S);q.scale(S,S);A.draw(q,{t:1,phase:'idle',p:0,angle:.7});
  const D=q.getImageData(0,0,240,240).data;let a=240,b=0,e=240,f=0;for(let y=0;y<240;y++)for(let x=0;x<240;x++)if(D[(y*240+x)*4+3]>90){a=Math.min(a,x);b=Math.max(b,x);e=Math.min(e,y);f=Math.max(f,y);}crops[id]=[a/S-20,e/S-32,(b-a)/S,(f-e)/S];}
  const [x,y,w,h]=crops[id],m=Math.max(w,h);icon(cv,c=>{c.translate(-x-w/2,-y-h/2);A.draw(c,{t:1,phase:'idle',p:0,angle:.7});},m*1.08,m*1.08); }
export {LAUNCH,THING,THINGS,drawHamster};
