// The loud stuff: what each power level bolts onto a launcher, charging glow, muzzle blast and the power meter.
import {C,poly,rect,rrect,circ,ell,line} from './kit.js';
const TAU=Math.PI*2,DISP='"Jersey 10",Impact,sans-serif';
// [main, hot, dark] per launcher family: fire, powder, electric, cosmic
export const fxCol=t=>t<6?['#ff8a2b','#ffe07a','#7a2b12']:t<10?['#ff4a2e','#ffc93c','#5e1420']:t<13?['#33c9ff','#dcfbff','#12386b']:['#b25cff','#ff8fe0','#34146b'];
const rays=(c,x,y,r,n,rot,col,a)=>{c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(rot);c.fillStyle=col;c.beginPath();for(let i=0;i<n;i++){const q=i*TAU/n,w=TAU/n*.26;c.moveTo(0,0);c.lineTo(Math.cos(q-w)*r,Math.sin(q-w)*r);c.lineTo(Math.cos(q+w)*r,Math.sin(q+w)*r);}c.fill();c.restore();};
export const glow=(c,x,y,r,col,a)=>{if(a<=.01||r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(.4,col+'88');g.addColorStop(1,col+'00');c.save();c.globalAlpha*=Math.min(1,a);circ(c,x,y,r,g);c.restore();};
const flame=(c,x,y,w,h,t,col,hot)=>{for(const[k,q]of[[1,col],[.58,hot]]){const s=Math.sin(t*23+x*3)*.12*w,H=h*k*(1+.14*Math.sin(t*31+x*5));c.beginPath();c.moveTo(x-w*k,y);c.quadraticCurveTo(x-w*k*1.15,y-H*.45,x+s,y-H);c.quadraticCurveTo(x+w*k*1.15,y-H*.45,x+w*k,y);c.closePath();c.fillStyle=q;c.fill();}};
const zig=(c,x0,y0,x1,y1,seed,w,col)=>{const p=[x0,y0],n=6,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1;for(let i=1;i<n;i++){const j=Math.sin(seed*13.7+i*78.2)*l*.09;p.push(x0+dx*i/n-dy/l*j,y0+dy*i/n+dx/l*j);}p.push(x1,y1);line(c,p,w,col);};
// Drawn behind the launcher. w,h = the launcher's own box, lv = power level 0..5, ch = charge 0..1
export function backFx(c,w,h,lv,tier,t,ch){
  const [a,b,d]=fxCol(tier),u=w/10,cy=-h*.46,R=Math.max(w,h)*.62;
  if(lv>=5)rays(c,0,cy,R*(1.75+ch*.5),16,t*(.25+ch*1.4),C.mustard,.5+.3*ch);
  if(lv>=3||ch>.02)glow(c,0,cy,R*(1.05+ch*.7),lv>=5?'#ffcf4a':a,(lv>=3?.45:0)+ch*.55);
  if(lv>=4){for(let i=0;i<6;i++){const q=t*(1.3+ch*5)+i*TAU/6,x=Math.cos(q)*R*1.02,y=cy+Math.sin(q)*R*.32;if(Math.sin(q)<0)circ(c,x,y,u*.24,b);}
    const s=Math.floor(t*9);if(s%3!==0||ch>.3)for(const k of[-1,1])zig(c,k*w*.47,-.1*u,k*w*.2,-h*(.7+.2*Math.sin(s*5)),s+k,u*.13,b);}
  // steel deck: gets thicker, gains exhausts, always shows five level lamps
  const H=u*(.75+.13*lv),W=w*(.53+.012*lv);
  if(lv>=2)for(const k of[-1,1]){const x=k*W*.93;flame(c,x,-u*.75,u*.42,u*(1.1+.35*lv+ch*3.2),t+k,a,b);poly(c,[x-u*.42,0,x-u*.55,-u*.95,x+u*.55,-u*.95,x+u*.42,0],C.greyDark);rect(c,x-u*.66,-u*1.12,u*1.32,u*.32,C.steel);}
  poly(c,[-W,0,W,0,W*.94,H,-W*.94,H],lv>=5?C.mustardDark:C.ink);rect(c,-W,-u*.07,W*2,u*.26,lv>=5?C.mustard:lv?C.steel:C.inkSoft);
  if(lv>=1){c.save();c.beginPath();c.rect(-W*.94,H*.72,W*1.88,H*.28);c.clip();for(let x=-W;x<W;x+=u)poly(c,[x,H,x+u*.5,H,x+u*.85,H*.7,x+u*.35,H*.7],a);c.restore();}
  for(let i=0;i<5;i++){const x=(i-2)*u*1.15,y=H*.46;circ(c,x,y,u*.25,C.ink);circ(c,x,y,u*.18,i<lv?b:'#46535f');if(i<lv)glow(c,x,y,u*.55,a,.5+.3*Math.sin(t*5+i));}
}
// Drawn in front, around the hamster, while charging
export function chargeFx(c,x,y,tier,t,ch,r){ if(ch<=.02)return;const[a,b]=fxCol(tier);
  c.save();c.lineCap='round';for(let i=0;i<14;i++){const k=(t*(1.4+ch*2)+i*.382)%1,q=i*2.399,d=r*(3.4-2.6*k);c.globalAlpha=k*ch;c.strokeStyle=i%2?a:b;c.lineWidth=r*.1;c.beginPath();c.moveTo(x+Math.cos(q)*d,y+Math.sin(q)*d);c.lineTo(x+Math.cos(q)*(d+r*.7*ch),y+Math.sin(q)*(d+r*.7*ch));c.stroke();}c.restore();
  if(tier>=6&&ch>.45){const s=Math.floor(t*18);for(let i=0;i<3;i++){const q=s*1.7+i*2.1;zig(c,x,y,x+Math.cos(q)*r*2*ch,y+Math.sin(q)*r*2*ch,s+i,r*.09,b);}} }
// Booster exhaust behind Hampus. ang = flight direction, r = his size in pixels, lv = booster 0..8, burn = seconds held
const JET=[['#f0dcae','#ffffff'],['#4fb8ff','#e6fbff'],['#ff5a2e','#ffe07a'],['#7bd65a','#f4ffcf'],['#ff8a2b','#ffe07a'],['#ff4a2e','#ffc93c'],['#33c9ff','#dcfbff'],['#7dff6a','#f2ffd9'],['#b25cff','#ff8fe0']];
export function jet(c,x,y,ang,r,t,lv,burn,over){ const[a,b]=JET[lv]||JET[0],n=Math.min(1,burn*7),len=r*(2.6+lv*.3)*n*(over?1.7:1),wd=r*(.6+lv*.04)*(over?1.25:1);
  c.save();c.translate(x,y);glow(c,0,0,r*(1.9+(over?.9:0)),a,.55);c.rotate(-ang-Math.PI/2);c.translate(0,-r*.55);
  for(const k of[-1,0,1])flame(c,k*wd*.75,0,wd*(k?.7:1),len*(k?.62:1),t*1.6+k,a,b);
  if(over)for(let i=1;i<4;i++){const q=(i/4+t*3)%1;ell(c,0,-len*q,wd*(1.3-q),wd*.3*(1-q*.6),b);}
  c.restore(); }
// streaks that rush past while boosting
export function rush(c,W,H,t,k,col){ c.save();c.fillStyle=col;for(let i=0;i<14;i++){const q=(t*(3.2+i%4*.7)+i*.377)%1,y=H*((i*.6180339)%1)*.8,l=W*(.12+.2*((i*.37)%1));c.globalAlpha=k*.5*Math.sin(q*Math.PI);c.fillRect(W*1.25-q*W*1.7,y,l,2+i%3);}c.restore(); }
// k = 0..1 progress after the shot; r = size in pixels
export function blast(c,x,y,ang,tier,k,r,smash){ const[a,b]=smash?['#ffb31a','#fff6c8']:fxCol(tier),e=1-(1-k)*(1-k);c.save();c.translate(x,y);c.rotate(-ang);
  for(let i=0;i<(smash?3:2);i++){const q=e-i*.16;if(q<=0)continue;c.globalAlpha=(1-k)*.9;c.strokeStyle=i%2?b:a;c.lineWidth=r*.16*(1-k)+1;c.beginPath();c.ellipse(r*.5*q,0,r*1.1*q,r*2.3*q,0,0,TAU);c.stroke();}
  if(k<.55){const s=Math.sin(Math.min(1,k/.55)*Math.PI)*r;c.globalAlpha=1;for(const[m,col,n]of[[1.5,a,13],[1.05,b,11],[.55,'#fffaf0',9]]){c.beginPath();for(let i=0;i<n*2;i++){const q=i*Math.PI/n,d=s*m*(i%2?.5:1)*(1+.75*Math.max(0,Math.cos(q)));c.lineTo(Math.cos(q)*d,Math.sin(q)*d*.8);}c.closePath();c.fillStyle=col;c.fill();}}
  c.restore(); }
// ---------- power meter, in screen pixels ----------
// m = {p, zone:[from,to], smash:[from,to], result:null|'smash'|'perfect'|'ok', rt: seconds since the tap}
export function meter(c,W,H,x,y,w,h,m,t,tier){
  const[a,b,d]=fxCol(tier),p=m.p,hot=Math.max(0,(p-.6)/.4),sk=h*.22;c.save();
  const j=m.result?0:hot*hot*2.6;c.translate(x+Math.sin(t*91)*j,y+Math.cos(t*77)*j);
  if(m.result==='smash')c.scale(1+.07*Math.max(0,1-m.rt*4),1+.16*Math.max(0,1-m.rt*4));
  const bar=(x0,x1,y0,y1,col)=>{c.beginPath();c.moveTo(x0+sk*(1-y0/h),y0);c.lineTo(x1+sk*(1-y0/h),y0);c.lineTo(x1+sk*(1-y1/h),y1);c.lineTo(x0+sk*(1-y1/h),y1);c.closePath();c.fillStyle=col;c.fill();};
  // flames lick over the top when it is nearly full
  if(p>.35)for(let i=0;i<12;i++){const fx=(i+.5)/12;if(fx<p)flame(c,sk+fx*w,4,w/20,h*(.25+.75*hot)*(.45+.55*fx)*(1+.3*Math.sin(t*17+i*2)),t+i,a,b);}
  bar(-9,w+9,-9,h+9,C.ink);bar(-5,w+5,-5,h+5,m.result==='smash'?C.mustard:C.steelDark);bar(-1,w+1,-1,h+1,'#0f1a25');
  const n=26,g=w/n,ramp=q=>q<.5?mixc('#2fae8b','#f2c230',q*2):mixc('#f2c230','#ff3b22',q*2-1);
  for(let i=0;i<n;i++){const q=(i+.5)/n,lit=q<=p;c.globalAlpha=lit?1:.2;bar(i*g+1.5,(i+1)*g-1.5,3,h-3,ramp(q));if(lit){c.globalAlpha=.35;bar(i*g+1.5,(i+1)*g-1.5,3,h*.36,'#ffffff');}}c.globalAlpha=1;
  // perfect zone: wide bracket. smash: a sliver
  const z0=m.zone[0]*w,z1=m.zone[1]*w;c.globalAlpha=.5+.15*Math.sin(t*8);bar(z0,z1,0,h,'#fffaf0');c.globalAlpha=1;bar(z0,z1,h-6,h,'#fffaf0');bar(z0,z1,0,5,'#fffaf0');
  const s0=m.smash[0]*w,s1=m.smash[1]*w,sc=(s0+s1)/2,sw=Math.max(3,s1-s0),pu=.5+.5*Math.sin(t*14);glow(c,sc+sk*.5,h/2,h*(.75+.2*pu),'#ffd23c',.75);bar(sc-sw/2-2,sc+sw/2+2,-13,h+13,C.ink);bar(sc-sw/2,sc+sw/2,-11,h+11,'#ffd23c');bar(sc-sw/2,sc-sw/2+2,-11,h+11,pu>.5?'#fffaf0':'#ffd23c');
  const tag=(tx,s,col,ty)=>{c.font=`21px ${DISP}`;c.textAlign='center';c.textBaseline='middle';c.lineWidth=5;c.lineJoin='round';c.strokeStyle=C.ink;c.strokeText(s,tx,ty);c.fillStyle=col;c.fillText(s,tx,ty);};
  tag(sc,'SMASH','#ffd23c',h+28);if((z0+z1)/2-sc>88)tag((z0+z1)/2-6,'PERFECT',C.white,h+28);
  // needle
  const nx=p*w;bar(nx-6,nx+6,-14,h+14,C.ink);bar(nx-3,nx+3,-11,h+11,'#fffaf0');poly(c,[nx+sk-12,-22,nx+sk+12,-22,nx+sk,-8],C.red);
  c.restore(); }
const hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),mixc=(a,b,t)=>{const A=hx(a),B=hx(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t))})`;};
