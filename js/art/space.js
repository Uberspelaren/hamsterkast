// Everything Hampus meets high up: clouds level, stratosphere, orbit, planets. Same contract as things.js: draw(ctx, t, hit 0..1), centre at 0,0
import {C,poly,rect,rrect,circ,ell,line,text} from './kit.js';
const S=Math.sin,K=Math.cos,PI=Math.PI,TAU=PI*2;
const P=(c,d,f)=>{c.fillStyle=f;c.fill(new Path2D(d));};
const bump=h=>h>0?S(PI*Math.min(1,h)):0,wob=(h,n=5)=>h>0?S(h*PI*n)*(1-h):0;
const at=(c,x,y,rot,sx,sy,f)=>{c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(sx,sy);f();c.restore();};
const eye=(c,x,y,r)=>{circ(c,x,y,r,C.white);circ(c,x+r*.25,y,r*.6,C.ink);};
const starP=(c,x,y,r,n,k,rot,col)=>{const p=[];for(let i=0;i<n*2;i++){const a=rot+i*PI/n-PI/2,d=i%2?r*k:r;p.push(x+K(a)*d,y+S(a)*d);}poly(c,p,col);};
// ---------- between the clouds ----------
const stork={draw(c,t,h){const f=S(t*6);at(c,0,wob(h)*.4,wob(h,4)*.4,1,1,()=>{
  at(c,-.3,-.2,0,1,f>0?.3+f*.8:-.3+f*.8,()=>P(c,'M.5 0 Q0 -1.6 -1.3 -1.9 Q-1 -.6 -.6 0 Z',C.steel));
  line(c,[-1,.1,-2.3,.35],.1,C.red);line(c,[-1,.2,-2.2,.55],.1,C.redDark);
  P(c,'M-1.4 0 Q-.4 -.7 .7 -.35 Q1.2 -.6 1.5 -.8 L1.7 -.45 Q1 .4 0 .4 Q-1 .4 -1.4 0 Z',C.white);P(c,'M-1.5 -.1 L-.5 0 L-1.3 .3 Z',C.ink);circ(c,1.65,-.75,.34,C.white);poly(c,[1.9,-.9,2.9,-.55,1.85,-.55],C.red);circ(c,1.72,-.8,.08,C.ink);
  at(c,.1,-.2,0,1,f>0?.35+f*.9:-.35+f*.9,()=>{P(c,'M.6 0 Q.2 -1.7 -1 -2.1 Q-.8 -.6 -.5 0 Z',C.white);P(c,'M-.4 -1.75 L-1 -2.1 L-.85 -1 Z',C.ink);});
  if(!h){line(c,[2.6,-.55,2.6,.2],.06,C.woodDark);rrect(c,2.15,.2,.9,.75,.1,C.wood);rect(c,2.52,.2,.16,.75,C.red);}else at(c,2.6,.5+h*3,h*5,1,1,()=>{rrect(c,-.45,-.4,.9,.75,.1,C.wood);rect(c,-.08,-.4,.16,.75,C.red);});
});}};
const hotair={draw(c,t,h){const q=bump(h);at(c,0,S(t*1.2)*.12+q*.8,S(t*.8)*.04+wob(h)*.2,1+q*.12,1-q*.2,()=>{
  for(let i=0;i<5;i++){const w=[2.5,2.05,1.45,.75,0],cs=[C.red,C.mustard,'#fffaf0',C.teal,C.red];if(i<4){c.beginPath();c.ellipse(0,-1.1,w[i],2.35,0,0,TAU);c.fillStyle=cs[i];c.fill();}}
  poly(c,[-1.75,.55,1.75,.55,.6,1.75,-.6,1.75],C.redDark);poly(c,[-.6,.55,.6,.55,.25,1.75,-.25,1.75],C.mustardDark);ell(c,-1.1,-2,.35,.7,'#ffffff88',.4);
  line(c,[-.55,1.7,-.5,2.4],.07,C.woodDark);line(c,[.55,1.7,.5,2.4],.07,C.woodDark);if((t*2|0)%2||h)poly(c,[-.2,2,0,1.3,.2,2],C.mustard);
  rrect(c,-.65,2.35,1.3,.85,.12,C.wood);rect(c,-.65,2.6,1.3,.12,C.woodDark);circ(c,-.2,2.15,.24,C.peach);circ(c,.3,2.18,.22,C.peach);rect(c,-.45,1.85,.5,.16,C.ink);
});}};
const zeppelin={draw(c,t,h){at(c,0,S(t)*.1,wob(h,4)*.12,1,1-bump(h)*.12,()=>{
  poly(c,[-3.6,-.3,-4.9,-1.7,-3.9,-1.6,-2.8,-.7],C.redDark);poly(c,[-3.6,.3,-4.9,1.6,-3.9,1.5,-2.8,.6],C.redDark);
  ell(c,0,0,4.4,1.65,C.red);ell(c,.2,-.5,3.7,.95,'#e2604d');ell(c,.5,-.95,2.4,.3,'#ffb0a0');text(c,'SINGAN',.1,.1,1.15,C.white);
  rrect(c,-1.1,1.5,2.4,.75,.2,C.ink);for(let i=0;i<4;i++)rect(c,-.85+i*.52,1.65,.32,.3,C.mustard);
  at(c,-1.5,1.75,t*20,1,1,()=>line(c,[0,-.5,0,.5],.12,C.steel));});}};
const weather={draw(c,t,h){if(h){c.globalAlpha*=1-h;c.scale(1+h*1.5,1+h*1.5);}const w=S(t*1.5)*.1;
  c.beginPath();c.moveTo(0,.8);c.quadraticCurveTo(.4+w,1.4,0,2);c.lineWidth=.07;c.strokeStyle=C.ink;c.stroke();ell(c,0,-.6,1.5,1.6,'#e8f4ff');ell(c,.4,-.3,1.05,1.25,'#c4dcf2');ell(c,-.6,-1.1,.3,.5,'#ffffff');poly(c,[-.2,1.15,0,.9,.2,1.15],C.steel);
  rrect(c,-.5,1.95,1,.8,.1,C.white);rect(c,-.5,2.3,1,.15,C.red);circ(c,.25,2.13,.09,(t*3|0)%2?C.red:C.redDark);line(c,[.3,2,.6,1.5],.06,C.steelDark);}};
// ---------- orbit ----------
const star={draw(c,t,h){if(h){c.globalAlpha*=1-h;c.scale(1+h,1+h);}const r=S(t*3)*.18;starP(c,0,0,1.15,5,.5,r,'#ff9d2e');starP(c,-.05,-.08,.92,5,.5,r,'#ffe45c');starP(c,-.12,-.16,.45,5,.5,r,'#fffde0');}};
const asteroid={draw(c,t,h){if(h){for(let i=0;i<7;i++){const a=i*.9+1,d=h*4;at(c,K(a)*d,S(a)*d,h*6+i,1-h*.6,1-h*.6,()=>poly(c,[-.5,-.3,.2,-.6,.6,.1,0,.5],i%2?'#8b7a90':'#5f5170'));}return;}
  at(c,0,0,t*.7,1,1,()=>{poly(c,[-1.9,-.4,-1.2,-1.5,.1,-1.85,1.4,-1.3,1.9,-.1,1.5,1.2,.3,1.8,-1.1,1.5],'#8b7a90');poly(c,[1.4,-1.3,1.9,-.1,1.5,1.2,.3,1.8,-1.1,1.5,.2,1,1,.1],'#5f5170');circ(c,-.6,-.5,.5,'#5f5170');circ(c,-.53,-.42,.36,'#463a58');circ(c,.6,-.8,.28,'#5f5170');circ(c,-.4,.7,.35,'#463a58');});}};
const comet={draw(c,t,h){for(const[l,w,col]of[[8,1.5,'#4a7dff66'],[6.4,1.1,'#62d8ff99'],[4.4,.7,'#d8fbffcc']]){const z=S(t*18+l)*.25;poly(c,[0,-w,-l,-.3+z,-l*.8,z,-l*1.05,.35+z,0,w],col);}circ(c,0,0,1.5,'#62d8ff');circ(c,.15,-.1,1.15,'#c9f7ff');circ(c,.35,-.35,.55,'#ffffff');if(h)starP(c,0,0,2+h*3,8,.4,h*3,`rgba(255,255,255,${1-h})`);}};
const astronaut={draw(c,t,h){at(c,0,S(t)*.15,S(t*.7)*.25+h*PI*2,1,1,()=>{rrect(c,-1.15,-1,.7,1.7,.2,C.steelDark);
  line(c,[-.25,.7,-.45,1.75],.5,C.stone);line(c,[.3,.7,.55,1.7],.5,C.white);line(c,[-.45,-.4,-1.1,.4],.42,C.stone);rrect(c,-.7,-.85,1.4,1.7,.4,C.white);rect(c,-.3,-.15,.6,.4,C.steel);circ(c,-.1,.05,.09,C.red);circ(c,.15,.05,.09,C.leaf);rect(c,.3,-.6,.3,.09,'#ffcc33');rect(c,.3,-.51,.3,.09,'#2a63b0');
  line(c,[.5,-.4,1.15,-1.1-S(t*5)*.25-bump(h)*.3],.42,C.white);circ(c,1.2,-1.25-S(t*5)*.25,.27,C.red);circ(c,.05,-1.45,.85,C.white);ell(c,.2,-1.42,.62,.56,'#22304f');ell(c,.02,-1.6,.22,.14,'#9fd8ff');ell(c,.35,-1.25,.2,.1,'#ffb347');});}};
const cow={draw(c,t,h){at(c,0,S(t*1.4)*.2,S(t*.6)*.3+wob(h,4)*.6,1,1,()=>{c.save();c.globalAlpha*=.25;circ(c,0,0,2.3,'#9fe8ff');c.restore();
  for(const[x,r]of[[-1,.5],[-.6,.2],[.5,-.2],[.9,-.5]]){line(c,[x,.4,x+r*.6,1.4],.32,C.white);line(c,[x+r*.52,1.25,x+r*.64,1.5],.34,C.ink);}
  line(c,[-1.4,-.3,-2,-.8+S(t*4)*.3],.12,C.ink);rrect(c,-1.5,-.8,2.7,1.45,.6,C.white);ell(c,-.75,-.3,.5,.4,C.ink);ell(c,.25,.15,.4,.3,C.ink);ell(c,.6,-.6,.32,.2,C.ink);ell(c,-.35,.68,.32,.22,C.pink);
  at(c,1.45,-.75,S(t*1.5)*.12-bump(h)*.4,1,1,()=>{poly(c,[-.35,-.5,-.75,-.75,-.3,-.2],C.ink);line(c,[-.1,-.55,-.2,-.95],.14,C.sand);line(c,[.3,-.55,.45,-.95],.14,C.sand);rrect(c,-.4,-.6,.95,1,.3,C.white);ell(c,.32,.25,.5,.32,C.pink);circ(c,.2,.22,.06,C.ink);circ(c,.5,.22,.06,C.ink);eye(c,-.05,-.2,.16);eye(c,.35,-.2,.16);if(h)ell(c,.35,.42,.18,.14,C.redDark);});
  circ(c,-.9,-1.25,.0,C.white);});c.save();c.lineWidth=.12;c.strokeStyle='#d7f7ff';c.globalAlpha*=.8;c.beginPath();c.arc(0,0,2.35,3.5,4.6);c.stroke();c.restore();}};
const cheese={draw(c,t,h){if(h){c.globalAlpha*=1-h;c.scale(1+h,1+h);}at(c,0,0,S(t*1.7)*.2,1,1,()=>{poly(c,[-1.4,.2,.6,-1.1,1.5,.05,1.5,.9,-1.4,.95],'#ffb52e');poly(c,[-1.4,.2,.6,-1.1,1.5,.05],'#ffe06a');circ(c,-.6,.6,.24,'#d9851a');circ(c,.5,.45,.3,'#d9851a');circ(c,1.1,.7,.16,'#d9851a');ell(c,.35,-.35,.26,.14,'#e8a62a');});circ(c,-1,-.8,.1+.08*S(t*6),C.white);circ(c,1.3,-.9,.1+.08*K(t*5),C.white);}};
const teapot={draw(c,t,h){at(c,0,0,S(t*.8)*.35+h*TAU,1,1,()=>{c.lineWidth=.32;c.strokeStyle='#4a7fc4';c.beginPath();c.arc(-1.3,0,.65,1.2,5.1);c.stroke();poly(c,[1,.3,2.1,-.9,2.4,-.75,1.6,.75,.9,.8],'#d6e4f5');ell(c,0,.1,1.45,1.15,C.white);ell(c,.3,.4,1.05,.75,'#d6e4f5');ell(c,0,-.92,.85,.24,'#4a7fc4');circ(c,0,-1.25,.22,'#4a7fc4');starP(c,-.1,.1,.55,6,.45,0,'#4a7fc4');circ(c,-.1,.1,.18,C.mustard);});for(let i=0;i<3;i++){const p=(t*.5+i*.33)%1;circ(c,2.4+p*.7,-1-p*1.3,.12+p*.2,`rgba(255,255,255,${.7*(1-p)})`);}}};
const blackhole={draw(c,t,h){const s=1+bump(h)*.4;c.scale(s,s);c.rotate(-.25);
  for(let i=0;i<5;i++){c.save();c.rotate(t*(.5+i*.25));c.lineWidth=.34;c.strokeStyle=['#6a2cff','#b03cff','#ff5fb0','#ff9d4a','#ffe9a0'][i];c.beginPath();c.ellipse(0,0,4-i*.42,1.7-i*.16,0,i,i+4.6);c.restore();c.save();c.beginPath();c.ellipse(0,0,4-i*.42,1.65-i*.17,0,0,TAU);c.setLineDash([2.2,.5,1,.4]);c.lineDashOffset=-t*(5+i*2);c.lineWidth=.34;c.strokeStyle=['#6a2cff','#b03cff','#ff5fb0','#ff9d4a','#ffe9a0'][i];c.stroke();c.restore();}
  circ(c,0,0,1.75,'#ffd9a0');circ(c,0,0,1.55,'#0a0418');c.lineWidth=.3;c.strokeStyle='#ffe9a0';c.beginPath();c.ellipse(0,.15,2.6,.75,0,.1,PI-.1);c.stroke();}};
// waits on the ground, one tap of the paw and he is off
const rocket={draw(c,t,h,fly){if(!h||fly){c.save();
  P(c,'M-1.1 -2.6 L-2.3 -.4 L-2.2 0 L-1 -.9 Z',C.redDark);P(c,'M1.1 -2.6 L2.3 -.4 L2.2 0 L1 -.9 Z',C.redDark);
  P(c,'M-1.25 -.7 L-1.35 -5 Q-1.1 -7.6 0 -8.8 Q1.1 -7.6 1.35 -5 L1.25 -.7 Z',C.white);P(c,'M.35 -.7 L.45 -5 Q.45 -7.4 0 -8.8 Q1.1 -7.6 1.35 -5 L1.25 -.7 Z','#c9d6e4');P(c,'M-.95 -6.9 Q-.6 -8.1 0 -8.8 Q.6 -8.1 .95 -6.9 Z',C.red);
  circ(c,0,-5.3,.75,C.steelDark);circ(c,0,-5.3,.55,'#5fd0ff');ell(c,-.18,-5.5,.17,.12,C.white);rect(c,-1.3,-3.4,2.6,.4,C.mustard);text(c,'SPACE',0,-2.4,.62,C.red);poly(c,[-.35,-2,.35,-2,.3,0,-.3,0],C.red);rect(c,-.9,-.75,1.8,.45,C.steelDark);c.restore();if(fly)return;}
  line(c,[2.3,0,2.3,-7],.25,C.red);line(c,[3,0,3,-7],.25,C.red);for(let i=0;i<6;i++)line(c,[2.3,-i*1.15,3,-1.15-i*1.15],.14,C.redDark);line(c,[h?2:1.3,-5.8,2.6,-5.8],.18,C.steelDark);circ(c,2.65,-7.2,.28,(t*3|0)%2?C.red:C.mustard);if(!h)for(let i=0;i<3;i++){const p=(t*.6+i*.33)%1;circ(c,(i-1)*1.2,-p*.7,.3+p*.4,`rgba(255,255,255,${.6*(1-p)})`);}
  else for(let i=0;i<8;i++)circ(c,(i-3.5)*.9*(1+h*2),-.4,.5+h*1.4,`rgba(240,235,250,${.8*(1-h)})`);}};
// ---------- the big ones ----------
const ball=(c,r,base,fn,dark='#12063a')=>{c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.fillStyle=base;c.fill();c.clip();if(fn)fn();c.globalAlpha*=.2;circ(c,-r*.28,-r*.32,r*.72,'#ffffff');c.globalAlpha*=2.4;c.fillStyle=dark;c.beginPath();c.arc(0,0,r*1.02,-1.1,2.67);c.arc(-r*.34,-r*.34,r*1.02,2.25,-.68,true);c.fill();c.restore();};
const halo=(c,r,col,t)=>{for(let i=3;i>0;i--){c.save();c.globalAlpha*=.12;circ(c,0,0,r*(1.03+i*.06+S(t*2)*.01),col);c.restore();}};
const crater=(c,x,y,r)=>{ell(c,x,y,r,r*.86,'#8f93ad');ell(c,x+r*.12,y+r*.14,r*.8,r*.66,'#b9bed4');};
const sq=(c,h,f)=>{const b=bump(h);c.save();c.scale(1+b*.1,1-b*.14);f();c.restore();};
const iss={draw(c,t,h){at(c,0,S(t*.6)*.2,-.12+wob(h,4)*.1,1,1,()=>{rect(c,-7.6,-.22,15.2,.44,C.steelDark);for(let i=-7;i<8;i++)line(c,[i,-.2,i+.5,.2],.08,C.steel);
  for(const x of[-7.6,-5,3.2,5.8])for(const s of[-1,1]){const y=s<0?-4.2:.5;rect(c,x,y,1.9,3.7,'#c98a1c');rect(c,x+.12,y+.12,1.66,3.46,'#26356f');for(let i=1;i<5;i++)rect(c,x,y+i*.74,1.9,.09,'#d9a441');rect(c,x+.9,y,.1,3.7,'#d9a441');}
  rrect(c,-2.2,-1,4.4,2,.6,C.white);rect(c,-2.2,.25,4.4,.6,C.stone);rrect(c,-.8,-2.6,1.6,5,.5,C.white);rrect(c,.1,-2.6,.7,5,.3,C.stone);for(let i=0;i<3;i++)circ(c,-1.5+i*1.5,-.2,.3,i===1&&(t%4)<2?C.mustard:'#3f77c9');rrect(c,-.55,2.3,1.1,.8,.2,C.steelDark);circ(c,0,-2.9,.35,C.red);});}};
const orbitshop={draw(c,t,h){at(c,0,S(t*.8)*.2,wob(h,4)*.12,1,1,()=>{ell(c,0,2.1,5.6,1.7,'#4a5578');ell(c,0,1.7,5.6,1.6,'#aab6d6');ell(c,0,1.5,5,1.2,'#7f8bb0');rrect(c,-3.6,-1.9,7.2,3.4,.4,C.paper);rect(c,2.2,-1.9,1.4,3.4,C.sandDark);
  for(let i=0;i<8;i++)poly(c,[-3.4+i*.72,-.9,-2.68+i*.72,-.9,-2.6+i*.72,-.25,-3.42+i*.72,-.25],i%2?C.white:C.red);rect(c,-3,-.2,2.1,1.5,'#7fe0ff');rect(c,-2.8,.5,1.7,.8,C.mustard);rect(c,.1,-.2,1.5,1.7,'#3f77c9');rrect(c,-4.2,-4.1,8.4,2.1,.5,C.redDark);rrect(c,-4.2,-4.25,8.4,2,.5,C.red);text(c,'SINGAN',0,-3.25,1.5,C.white);
  text(c,'OPEN 24H',-.1,-1.4,.55,C.red);line(c,[3,-4.2,3,-5.6],.14,C.steel);circ(c,3,-5.7,.3,(t*2|0)%2?C.glow:C.leaf);for(let i=0;i<7;i++)circ(c,-4.4+i*1.47,2.4+K((i-3)*.5)*.65-.3,.22,(t*4+i|0)%3?C.mustard:C.white);for(const x of[-3,3]){poly(c,[x-.5,3.1,x+.5,3.1,x+S(t*30+x)*.2,4.6],'#5fd0ff');}});}};
const moon={draw(c,t,h){sq(c,h,()=>{halo(c,8,'#dfe6ff',t);ball(c,8,'#c9cee2',()=>{crater(c,-3,-3,1.7);crater(c,2.4,-4.6,1);crater(c,1.4,.6,2.3);crater(c,-4.8,2.2,1.2);crater(c,-1.4,4.7,1.5);crater(c,5.2,-.8,1);crater(c,4,4,1.3);});
  line(c,[-1,-7.8,-1,-10.4],.18,C.steel);rect(c,-1,-10.4,2.2,1.4,'#2a63b0');rect(c,-.35,-10.4,.35,1.4,'#ffcc33');rect(c,-1,-9.87,2.2,.32,'#ffcc33');});}};
const venus={draw(c,t,h){sq(c,h,()=>{halo(c,8,'#ffd98a',t);ball(c,8,'#f0a94a',()=>{for(let i=0;i<9;i++)ell(c,S(i*2.1+t*.2)*3,-7+i*1.8,7.5,.62,i%2?'#ffd98a':'#d97f36',-.12);ell(c,2,1,2.4,.9,'#fff0b8',-.12);});});}};
const mars={draw(c,t,h){sq(c,h,()=>{halo(c,7.4,'#ff9a6a',t);ball(c,7.4,'#d9552e',()=>{ell(c,-2,1.5,4.6,1.3,'#a83a22',.2);ell(c,3.6,-2,2.6,1,'#a83a22',-.3);ell(c,1.4,4,3.3,.9,'#f08a52',.1);ell(c,0,-7,3.6,1.3,'#fff3ea');circ(c,-3.4,-2.6,1,'#b8452a');circ(c,-3.3,-2.5,.7,'#e87344');});at(c,2.6,-7.1,.3,1,1,()=>{rrect(c,-.8,-1.1,1.6,.6,.1,C.white);circ(c,-.6,-.35,.3,C.ink);circ(c,.5,-.35,.3,C.ink);line(c,[.4,-1.1,.4,-1.9],.14,C.steel);rrect(c,.1,-2.3,.7,.45,.1,C.steelDark);});});}};
const jupiter={draw(c,t,h){sq(c,h,()=>{halo(c,11,'#ffd0a0',t);ball(c,11,'#e8c39a',()=>{[['#b8703f',-7.5,1.1],['#f6e2c4',-5.4,1],['#a85a34',-3,1.5],['#f9ead2',-.4,1.1],['#c98250',2,1.2],['#f0d2a8',4.3,1],['#a8663e',6.6,1.2]].forEach(([k,y,q],i)=>{rect(c,-11,y-q,22,q*2,k);for(let j=0;j<7;j++)ell(c,((j*3.6+t*(i%2?.8:-.6)+i)%25+25)%25-12.5,y+q,1.7,.36,k);});ell(c,3.6,3,2.7,1.6,'#c4422a');ell(c,3.6,3,1.7,.9,'#e87a52');});});}};
const saturn={draw(c,t,h){sq(c,h,()=>{c.rotate(-.28);const rg=(a,b)=>{for(const[r,w,k]of[[13.5,1.3,'#c9a16a'],[11.9,1.1,'#f0d9a4'],[10.4,.8,'#a88252']]){c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.ellipse(0,0,r,r*.27,0,a,b);c.stroke();}};rg(PI,TAU);ball(c,7.6,'#e8c274',()=>{for(let i=0;i<6;i++)rect(c,-8,-6.4+i*2.3,16,1,i%2?'#c9974e':'#f7e0a6');});rg(0,PI);circ(c,K(t*.6)*12.4,S(t*.6)*3.3,.5,C.white);});}};
const pluto={draw(c,t,h){sq(c,h,()=>{halo(c,6,'#bfe4ff',t);ball(c,6,'#c8b6a8',()=>{ell(c,-3,-2.6,2.6,1.6,'#8b6f66',.4);P(c,'M.8 4 Q-3 1 -1.4 -.8 Q.2 -1.7 .9 .2 Q2 -1.7 3.6 -.6 Q4.6 1.2 .8 4 Z','#fff3e2');ell(c,3.6,-3.6,1.6,.8,'#8b6f66');});
  line(c,[-1,-5.8,-1,-8.4],.2,C.wood);rrect(c,-3.4,-10,5,1.7,.2,C.wood);text(c,'STILL A PLANET',-.9,-9.1,.58,C.white);});}};
const wheel={draw(c,t,h){c.save();for(const[r,w,k]of[[11,1.2,'#7a5cff'],[11,.5,'#d9c8ff'],[9.4,.3,'#ff8fe0']]){c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();}
  c.rotate(t*.8+h*4);for(let i=0;i<8;i++){const a=i*TAU/8;line(c,[K(a)*1.2,S(a)*1.2,K(a)*10.6,S(a)*10.6],.28,i%2?'#b79dff':'#ff8fe0');starP(c,K(a)*10.9,S(a)*10.9,1.1,5,.5,t,'#ffe45c');}circ(c,0,0,1.5,'#ffe45c');circ(c,0,0,.9,'#fffde0');c.restore();}};
export default {stork,hotair,zeppelin,weather,star,asteroid,comet,astronaut,cow,cheese,teapot,blackhole,rocket,iss,orbitshop,moon,venus,mars,jupiter,saturn,pluto,wheel};
