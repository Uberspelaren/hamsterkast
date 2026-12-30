// Every bounceable, collectable and hazardous thing. draw(ctx, t seconds, hit 0..1 reaction, 0 = idle)
import {C,poly,rect,rrect,circ,ell,line,text} from './kit.js';
const S=Math.sin,PI=Math.PI,cache=new Map();
// fill an SVG path string (parsed once, then cached)
const P=(c,d,fill)=>{let p=cache.get(d);if(!p)cache.set(d,p=new Path2D(d));c.fillStyle=fill;c.fill(p);};
const Q=(c,d,w,col)=>{let p=cache.get(d);if(!p)cache.set(d,p=new Path2D(d));c.lineWidth=w;c.lineCap=c.lineJoin='round';c.strokeStyle=col;c.stroke(p);};
const bump=h=>h>0?S(PI*Math.min(1,h)):0;             // 0 -> 1 -> 0
const wob=(h,n=5)=>h>0?S(h*PI*n)*(1-h):0;            // decaying wobble
const at=(c,x,y,rot,sx,sy,f)=>{c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(sx,sy);f();c.restore();};
const eye=(c,x,y,r,wide=0)=>{if(wide>.05)circ(c,x,y,r*(1+wide*1.1),C.white);circ(c,x+r*.15,y,r*(wide>.05?.7:1),C.ink);};
const wheel=(c,x,y,r,hub=C.steel)=>{circ(c,x,y,r,C.ink);circ(c,x,y,r*.5,hub);};
const fade=(c,h)=>{c.globalAlpha*=Math.max(0,1-h);};
const star=(c,x,y,r,col)=>poly(c,[x,y-r,x+r*.22,y-r*.22,x+r,y,x+r*.22,y+r*.22,x,y+r,x-r*.22,y+r*.22,x-r,y,x-r*.22,y-r*.22],col);

const trampoline={draw(c,t,h){
  const d=h?S(h*PI*5)*(1-h)*.75:0;
  line(c,[-1.6,-1.05,-1.75,0],.16,C.steelDark);line(c,[1.6,-1.05,1.75,0],.16,C.steelDark);
  line(c,[-.7,-.95,-.8,-.05],.14,C.greyDark);line(c,[.7,-.95,.8,-.05],.14,C.greyDark);
  c.beginPath();c.moveTo(-1.7,-1.15);c.quadraticCurveTo(0,-1.15+d*2,1.7,-1.15);c.lineTo(1.7,-1);c.quadraticCurveTo(0,-.8+d*2,-1.7,-1);c.closePath();c.fillStyle=C.ink;c.fill();
  rrect(c,-2,-1.4,.75,.42,.18,C.red);rrect(c,1.25,-1.4,.75,.42,.18,C.redDark);
  rrect(c,-1.45,-1.36,.5,.34,.12,C.mustard);rrect(c,.95,-1.36,.5,.34,.12,C.mustardDark);
}};

// the giant one: gold frame, springs, a star in the middle and arrows that run upwards
const mega={draw(c,t,h){
  const d=h?S(h*PI*5)*(1-h)*1.5:0,up=(t*1.6)%1;
  if(!h)for(let i=0;i<3;i++){const k=(up+i)/3,y=-3-k*5;c.save();c.globalAlpha*=.85*(1-k);poly(c,[-1.5,y+.9,0,y-.5,1.5,y+.9,1.5,y+1.8,0,y+.4,-1.5,y+1.8],'#ffe45c');c.restore();}
  for(const x of[-4.2,-1.5,1.5,4.2]){line(c,[x,-1.7,x*1.06,0],.34,C.ink);line(c,[x,-1.7,x*1.06,0],.2,'#ffb31a');}
  for(let i=0;i<6;i++){const x=-3.6+i*1.44;line(c,[x,-1.7,x+.25,-1.35,x-.25,-1,x+.25,-.65,x,-.3],.13,'#9fe8ff');}
  c.beginPath();c.moveTo(-4.4,-2.05);c.quadraticCurveTo(0,-2.05+d*2,4.4,-2.05);c.lineTo(4.4,-1.6);c.quadraticCurveTo(0,-1.5+d*2,-4.4,-1.6);c.closePath();c.fillStyle='#7a2ad8';c.fill();
  c.beginPath();c.moveTo(-4.4,-2.1);c.quadraticCurveTo(0,-2.1+d*2,4.4,-2.1);c.lineWidth=.2;c.strokeStyle='#ff7af0';c.stroke();
  for(let i=0;i<4;i++)rrect(c,-5+i*.42,-2.4,.42,.95,.08,i%2?C.white:C.red),rrect(c,3.32+i*.42,-2.4,.42,.95,.08,i%2?C.red:C.white);
  const on=Math.floor(t*6);for(let i=0;i<9;i++)circ(c,-4+i,-1.32,.17,(i+on)%3?'#ffb31a':'#fff6cf');
}};

const trolley={draw(c,t,h){
  at(c,0,0,wob(h,6)*.09,1,1,()=>{
    const j=bump(h)*1.1;
    // groceries: milk, baguette, melon
    rrect(c,-.55,-2.35-j,.55,.95,.05,C.white);rect(c,-.55,-2.05-j,.55,.28,C.red);
    line(c,[.25,-1.6-j*.7,.75,-2.35-j*.7],.24,C.wood);circ(c,.95,-1.75-j*.5,.38,C.leafDark);
    poly(c,[-1.05,-1.8,1.4,-1.62,1.15,-.8,-.85,-.7],C.steel);poly(c,[.75,-1.67,1.4,-1.62,1.15,-.8,.62,-.77],C.steelDark);
    for(let i=0;i<4;i++)line(c,[-.6+i*.48,-1.7,-.5+i*.42,-.8],.07,C.white,'butt');
    line(c,[-.95,-1.25,1.25,-1.18],.07,C.white,'butt');
    line(c,[-1.3,-2.1,-1.05,-1.8,-.8,-.7,-.95,-.4,1.15,-.4],.13,C.greyDark);
    line(c,[-1.42,-2.12,-1.1,-2.12],.24,C.red);
    wheel(c,-.85,-.2,.2);wheel(c,1.05+S(t*9)*.02,-.2,.2);
  });
}};

const golfer={draw(c,t,h){
  const a=h?(h<.25?-.5+h*4*2.6:2.1-4.6*Math.min(1,(h-.25)*3.2)):-.5+S(t*2)*.06, up=bump(h);
  rect(c,-.5,-.5,.24,.42,C.white);rect(c,.2,-.5,.24,.42,C.white);
  rrect(c,-.62,-.16,.5,.16,.07,C.ink);rrect(c,.1,-.16,.5,.16,.07,C.ink);
  P(c,'M-.52 -1.4 L.45 -1.4 L.56 -.55 Q.3 -.38 .1 -.55 L-.03 -1 L-.2 -.55 Q-.45 -.38 -.62 -.55 Z',C.mustardDark);
  rrect(c,-.52,-2.2,1,.95,.25,C.teal);
  for(const[x,y]of[[-.22,-1.85],[.18,-1.85],[-.02,-1.55]])poly(c,[x,y-.17,x+.15,y,x,y+.17,x-.15,y],C.paper);
  circ(c,.02,-2.5,.34,C.peach);eye(c,.2,-2.52,.05,up*1.4);line(c,[.13,-2.32,.32,-2.32-up*.04],.09,C.wood);
  at(c,0,-up*.3,0,1,1,()=>P(c,'M-.4 -2.6 Q-.35 -3 .05 -2.98 Q.4 -2.95 .38 -2.68 L.62 -2.6 Q.4 -2.55 -.4 -2.6 Z',C.red));
  at(c,0,-1.95,a,1,1,()=>{line(c,[0,.7,0,1.85],.08,C.steelDark);P(c,'M-.06 1.72 L.36 1.8 Q.4 1.98 .2 1.98 L-.06 1.95 Z',C.ink);line(c,[0,0,0,.75],.26,C.tealDark);circ(c,0,.78,.14,C.white);});
  if(!h)circ(c,1.05,-.1,.1,C.white);
}};

const moose={draw(c,t,h){
  const u=bump(h),y=-u*.5,e=u*.35;
  line(c,[-1.25,-2+y,-1.35-e,-.9,-1.3-e*1.8,-.1],.27,C.stoneDark);line(c,[.75,-2+y,.8+e,-.9,.75+e*1.8,-.1],.27,C.stoneDark);
  line(c,[-1.6,-2.1+y,-1.7-e*1.4,-1,-1.65-e*2.2,-.1],.3,C.stone);line(c,[.35,-2+y,.4+e,-1,.35+e*1.2,-.1],.3,C.stone);
  at(c,0,y,0,1,1,()=>{
    P(c,'M-2 -2.5 Q-1.9 -3.1 -.9 -2.95 Q.2 -3.6 1 -3.05 L1.35 -2.4 Q.9 -1.55 .1 -1.6 L-1.4 -1.65 Q-2 -1.8 -2 -2.5 Z',C.woodDark);
    P(c,'M-2 -2.35 Q-1 -1.95 .4 -2.1 Q1 -2.2 1.3 -2.5 Q.9 -1.55 .1 -1.6 L-1.4 -1.65 Q-2 -1.8 -2 -2.35 Z','#57351f');
    line(c,[-1.95,-2.7,-2.2,-2.35],.16,C.woodDark);
    at(c,1.05,-2.95,-u*.35+S(t*1.3)*.03,1,1,()=>{
      // antlers, muzzle, beard
      P(c,'M0 -.35 Q-.9 -.4 -1.15 -1.4 L-.78 -1.05 L-.7 -1.45 L-.4 -1 L-.2 -1.4 L-.02 -.9 L.2 -.35 Z',C.sandDark);
      P(c,'M.3 -.35 Q.75 -.4 1.2 -1.3 L.78 -1.02 L.72 -1.4 L.45 -1 L.3 -1.2 Z',C.sand);
      P(c,'M-.35 -.3 Q.1 -.65 .6 -.35 L1.2 .15 Q1.5 .5 1.2 .68 Q.85 .78 .6 .5 L.1 .4 Z','#8a5730');
      P(c,'M.95 0 L1.2 .15 Q1.5 .5 1.2 .68 Q.85 .78 .75 .55 Z',C.sandDark);circ(c,1.2,.32,.07,C.ink);
      poly(c,[.15,.35,.5,.45,.25,.95],'#57351f');P(c,'M-.2 -.3 L-.62 -.42 L-.25 -.05 Z','#8a5730');
      eye(c,.42,-.12,.09,u*1.6);if(h)ell(c,1.05,.72,.16,.2*u,C.ink);
    });
  });
}};

const epa={draw(c,t,h){
  const y=-Math.abs(wob(h,4))*.45+S(t*22)*.012;
  at(c,0,y,wob(h,4)*.05,1,1,()=>{
    if(h)circ(c,-2.3-h*.8,-.6-h*.6,.2+h*.35,'rgba(126,138,146,.5)');
    // cab, glass, Volvo nose, flatbed
    P(c,'M-.55 -1.25 L-.45 -2.3 Q-.42 -2.45 -.2 -2.45 L.6 -2.45 Q.78 -2.45 .9 -2.3 L1.4 -1.45 L2.3 -1.32 Q2.45 -1.28 2.45 -1.05 L2.45 -.45 L-.55 -.45 Z',C.red);
    P(c,'M-.22 -2.22 L.55 -2.22 L1.05 -1.45 L-.3 -1.45 Z',C.sky);rect(c,.28,-2.24,.1,.8,C.red);
    rect(c,-2.45,-1.3,1.95,.8,C.wood);rect(c,-2.45,-1.02,1.95,.09,C.woodDark);rect(c,-2.45,-1.4,1.95,.14,C.woodDark);
    rect(c,-2.45,-.62,4.9,.2,C.redDark);
    for(let i=0;i<3;i++)circ(c,-.1+i*.32,-2.53,.13,i%2?C.white:C.mustard);
    circ(c,2.33,-1,.15,C.mustard);rrect(c,2.1,-.56,.4,.16,.06,C.steel);line(c,[.5,-1.2,.72,-1.2],.08,C.steel);
    // slow vehicle triangle
    at(c,-1.5,-1.35,wob(h,8)*.6,1,1,()=>{poly(c,[0,-.98,.62,.08,-.62,.08],C.red);poly(c,[0,-.62,.33,-.08,-.33,-.08],'#ffd23c');});
    line(c,[-2.3,-1.4,-2.3,-2.35],.05,C.ink);poly(c,[-2.3,-2.5,-2.3,-2.05,-1.75+S(t*7)*.08,-2.28],C.mustard);
  });
  wheel(c,-1.55,-.42,.42);wheel(c,1.55,-.42,.42);
}};

const parasol={draw(c,t,h){
  const s=wob(h,4)*.4;
  poly(c,[-1.7,-.12,.1,-.12,.35,0,-1.95,0],C.teal);rect(c,-1.3,-.12,.3,.12,C.white);
  circ(c,1.45,-.36,.36,C.white);P(c,'M1.45 -.72 A.36 .36 0 0 1 1.81 -.36 L1.45 -.36 Z M1.45 0 A.36 .36 0 0 1 1.09 -.36 L1.45 -.36 Z',C.red);
  line(c,[.15,0,0,-2.6],.13,C.wood);
  at(c,0,-1.9,S(t*1.1)*.02+.04,1+s*.25,1-s,()=>{
    P(c,'M-2 .1 Q-1.7 -1.2 0 -1.22 Q1.7 -1.2 2 .1 Q1.6 -.12 1.25 .1 Q.8 -.14 .42 .1 Q0 -.14 -.42 .1 Q-.8 -.14 -1.25 .1 Q-1.6 -.12 -2 .1 Z',C.mustard);
    P(c,'M-1.25 .1 Q-1.1 -.9 0 -1.22 Q-.42 -.8 -.42 .1 Q-.8 -.14 -1.25 .1 Z M.42 .1 Q.42 -.8 0 -1.22 Q1.1 -.9 1.25 .1 Q.8 -.14 .42 .1 Z',C.white);
    P(c,'M1.25 .1 Q1.1 -.9 0 -1.22 Q1.7 -1.2 2 .1 Q1.6 -.12 1.25 .1 Z',C.mustardDark);circ(c,0,-1.24,.1,C.red);
  });
}};

const vespa={draw(c,t,h){
  at(c,0,-Math.abs(wob(h,3))*.4,-bump(h)*.18+S(t*25)*.004,1,1,()=>{
    wheel(c,-.95,-.36,.36,C.white);wheel(c,1.15,-.36,.36,C.white);
    line(c,[1.12,-.45,.78,-1.95],.17,C.steel);
    P(c,'M-1.6 -.55 Q-1.55 -1.35 -.6 -1.35 L-.1 -1.2 Q.05 -.45 .4 -.42 L.62 -.42 L.55 -1.75 L.85 -1.8 L1.02 -.5 Q.9 -.2 .55 -.2 L-.35 -.2 Q-.4 -.75 -.95 -.75 Q-1.4 -.75 -1.45 -.4 Z','#8cc9b5');
    P(c,'M-1.6 -.55 Q-1.55 -1 -.9 -1.02 Q-.35 -1 -.25 -.2 L-.35 -.2 Q-.4 -.75 -.95 -.75 Q-1.4 -.75 -1.45 -.4 Z',C.teal);
    P(c,'M.72 -.75 Q1.2 -.95 1.62 -.45 Q1.2 -.6 .8 -.5 Z','#8cc9b5');
    rrect(c,-1,-1.55,1.05,.24,.12,C.wood);rrect(c,.6,-2.05,.42,.34,.14,'#8cc9b5');circ(c,1.02,-1.88,.13,C.mustard);
    line(c,[.55,-2.1,.75,-2.02],.12,C.ink);line(c,[.7,-2.05,.55,-2.32],.05,C.steelDark);circ(c,.53,-2.33,.1,C.steel);
    at(c,-1.05,-1.55-bump(h)*1.1,wob(h,4)*.7,1,1,()=>{rect(c,-.5,-.34,1,.17,C.white);rect(c,-.5,-.17,1,.17,C.paper);rect(c,-.5,-.23,1,.08,C.red);rect(c,-.5,-.5,1,.16,C.white);rect(c,-.5,-.39,1,.06,C.leafDark);});
  });
}};

const bratwurst={draw(c,t,h){
  const s=wob(h,4);
  rect(c,-1.35,-1.3,2.7,1.3,C.paper);for(let i=0;i<3;i++)rect(c,-1.35+i*.9,-1.3,.45,1.3,C.red);rect(c,.95,-1.3,.4,1.3,'rgba(28,43,58,.18)');
  rect(c,-1.6,-1.45,3.2,.2,C.wood);rrect(c,-.62,-1,1.24,.5,.08,C.ink);text(c,'WURST',0,-.74,.27,C.mustard);
  at(c,0,-1.45,S(t*1.5)*.015,1+s*.12,1-s*.35,()=>{
    P(c,'M-1.75 -.75 Q-1.8 0 -1 0 L1 0 Q1.8 0 1.75 -.75 Z',C.sandDark);
    P(c,'M-2.2 -.95 Q-2.15 -.5 -1.5 -.42 Q0 -.15 1.5 -.42 Q2.15 -.5 2.2 -.95 Q2.15 -1.2 1.75 -1.02 Q0 -.75 -1.75 -1.02 Q-2.15 -1.2 -2.2 -.95 Z',C.redDark);
    P(c,'M-2.2 -.95 Q-2 -.72 -1.5 -.68 Q0 -.42 1.5 -.68 Q2 -.72 2.2 -.95 Q2.15 -1.2 1.75 -1.02 Q0 -.75 -1.75 -1.02 Q-2.15 -1.2 -2.2 -.95 Z','#b8562f');
    Q(c,'M-1.4 -.92 L-1.05 -.62 L-.7 -.85 L-.35 -.56 L0 -.8 L.35 -.56 L.7 -.85 L1.05 -.62 L1.4 -.92',.15,C.mustard);
    P(c,'M-1.75 -.35 Q-1.8 0 -1 0 L1 0 Q1.8 0 1.75 -.35 Q0 -.02 -1.75 -.35 Z',C.sand);
  });
}};

const dolphin={draw(c,t,h){
  const y=S(t*2)*.12-bump(h)*.7;
  ell(c,-.2,0,2.2,.22,C.seaDark);
  for(let i=0;i<5;i++){const x=-1.7+i*.7;circ(c,x,-.15-Math.abs(S(t*3+i*1.7))*.25-bump(h)*.8*(i%2?1:.6),.16,i%2?C.white:C.sky);}
  at(c,0,-1.65+y,-.12+bump(h)*-.35+wob(h,3)*.3,1,1,()=>{
    P(c,'M-1.9 1 Q-1.5 -.6 .1 -1 Q1.2 -1.15 1.6 -.5 L2.15 -.3 Q2.25 -.12 2.05 -.08 L1.45 -.05 Q.9 .3 0 .1 Q-1 .1 -1.62 1.15 Z',C.grey);
    P(c,'M1.55 -.18 L2.1 -.12 L1.45 -.05 Q.9 .3 0 .1 Q-.6 .08 -1.05 .45 Q-.4 -.25 .5 -.1 Q1.1 0 1.55 -.18 Z',C.white);
    P(c,'M-.3 -.92 Q-.65 -1.45 -1 -1.4 Q-.75 -1.1 -.75 -.68 Z',C.greyDark);
    P(c,'M.3 0 Q.1 .6 -.35 .72 Q-.3 .3 -.05 -.05 Z',C.greyDark);
    P(c,'M-1.7 .9 Q-2.25 .75 -2.35 .4 Q-2.45 1.1 -1.95 1.2 Q-1.85 1.45 -1.35 1.5 Q-1.35 1.15 -1.6 .95 Z',C.greyDark);
    eye(c,1.25,-.42,.08,bump(h));
  });
}};

const camel={draw(c,t,h){
  const u=bump(h),w=wob(h,4);
  for(const[x,d]of[[-1.15,1],[1.15,1],[-1.5,0],[.8,0]])line(c,[x,-2,x+.08,-1.05,x+(d?.1:-.05)+w*.2,-.1],d?.24:.27,d?C.woodDark:C.wood);
  at(c,0,0,0,1,1-u*.08,()=>{
    line(c,[-1.85,-2.6,-2.1+S(t*3)*.1,-1.8],.1,C.wood);
    P(c,'M-1.95 -2.1 Q-2 -2.95 -1.2 -2.95 Q-.5 -4.3 .3 -2.95 Q1 -2.95 1.3 -2.45 Q1 -1.55 .2 -1.6 L-1.4 -1.65 Q-1.9 -1.7 -1.95 -2.1 Z',C.sandDark);
    P(c,'M-1.95 -2.1 Q-.4 -1.75 1.28 -2.5 Q1 -1.55 .2 -1.6 L-1.4 -1.65 Q-1.9 -1.7 -1.95 -2.1 Z','#b3854a');
    at(c,0,-u*.35,0,1,1,()=>{P(c,'M-1.12 -3.05 Q-.5 -4.4 .2 -3.05 L.35 -2.15 L-1.2 -2.15 Z',C.red);rect(c,-1.17,-2.5,1.48,.16,C.mustard);for(let i=0;i<4;i++)circ(c,-1.02+i*.4,-2.1,.1,C.teal);});
    at(c,1.05,-2.45,w*.3-u*.12,1,1,()=>{
      Q(c,'M-.05 .1 Q.75 .3 .75 -1.2',.46,C.sandDark);
      P(c,'M.45 -1.35 Q.5 -1.75 .95 -1.68 L1.35 -1.45 Q1.42 -1.1 1.1 -1.12 L.6 -1.05 Z',C.sandDark);poly(c,[.55,-1.6,.5,-1.9,.75,-1.68],C.wood);
      line(c,[1.02,-1.27,1.32,-1.27+u*.12],.06,C.woodDark);eye(c,.86,-1.48,.07,u*1.5);line(c,[.55,-1.02,.98,-1.12],.08,C.red);
    });
  });
}};

const elephant={draw(c,t,h){
  const u=bump(h);
  line(c,[-2.85,-3.3,-3.05+S(t*2)*.08,-2.1],.12,C.greyDark);
  rrect(c,-1.75,-2.3,.85,2.3,.2,C.greyDark);rrect(c,.75,-2.3,.85,2.3,.2,C.greyDark);
  P(c,'M-2.95 -2.9 Q-2.9 -4.75 -.8 -4.8 Q1.3 -4.75 1.6 -3 L1.4 -1.5 L-2.7 -1.5 Z',C.grey);P(c,'M-2.93 -2.4 Q-.8 -1.6 1.55 -2.4 L1.4 -1.4 L-2.7 -1.4 Z',C.greyDark);
  rrect(c,-2.72,-2.3,.92,2.3,.2,C.grey);rrect(c,-.25,-2.3,.92,2.3,.2,C.grey);
  for(let i=0;i<3;i++){circ(c,-2.55+i*.29,-.1,.1,C.paper);circ(c,-.08+i*.29,-.1,.1,C.paper);}
  at(c,0,0,-u*.05,1,1,()=>{
    circ(c,1.7,-3.75,1.15,C.grey);
    const ex=2.95+u*.2,ey=-.75-u*4.2,s=S(t*1.6)*.12;
    c.beginPath();c.moveTo(2.4,-3.4);c.bezierCurveTo(3.1,-3-u*.2,2.75-u*.1+s,-1.9-u*1.2,ex-.1+s,ey);c.lineWidth=.55;c.lineCap='round';c.strokeStyle=C.grey;c.stroke();
    P(c,'M2.05 -2.95 Q2.5 -2.2 3.15 -2.4 Q2.8 -2.7 2.5 -3.1 Z',C.white);
    at(c,1.1,-3.8,S(t*1.8)*.05+u*.25,1-u*.15,1,()=>P(c,'M.35 -.85 Q-.9 -1.3 -1.05 -.1 Q-1.05 .9 -.25 1.25 Q.4 .9 .45 .2 Z',C.greyDark));
    eye(c,2.15,-3.95,.1,u);
  });
  if(h)for(let i=0;i<4;i++)circ(c,2.2+i*.3,-5-u*(.5+i%2*.4),.12,C.sky);
}};

const ostrich={draw(c,t,h){
  const u=bump(h),r=h?h*PI*8:0,a=h?S(r)*.7:0;
  for(const s of[1,-1])line(c,[-.2+s*.15,-1.7,-.1+s*.2+a*s*.5,-.95,-.25+s*.22+a*s,-.08-Math.max(0,a*s)*.5],.15,s>0?'#c97b69':C.pink);
  P(c,'M-.9 -2.6 Q-1.5 -3 -1.45 -2.3 Q-1.7 -2 -1.3 -1.85 L-.8 -1.8 Z',C.white);
  P(c,'M-1.2 -2.2 Q-1 -2.85 0 -2.75 Q.85 -2.7 .85 -2.1 Q.6 -1.4 -.3 -1.4 Q-1.1 -1.5 -1.2 -2.2 Z',C.ink);
  at(c,-.1,-2.25,-u*.8+S(t*2)*.03,1,1,()=>P(c,'M.4 -.3 Q-.5 -.5 -1 .1 Q-.9 .4 -.6 .35 Q.2 .6 .4 -.3 Z',C.inkSoft));
  at(c,.65,-2.2,S(t*1.4)*.05-u*.2,1,1,()=>{Q(c,'M0 0 Q.45 -.5 .2 -1.55',.2,C.pink);ell(c,.25,-1.66,.27,.23,C.pink);poly(c,[.42,-1.76,.82,-1.6-u*.05,.42,-1.55],C.mustard);if(h)poly(c,[.4,-1.56,.76,-1.46,.4,-1.44],C.mustardDark);eye(c,.3,-1.73,.08,u*1.4);line(c,[.08,-1.86,0,-2],.05,C.ink);line(c,[.2,-1.88,.18,-2],.05,C.ink);});
}};

const penguin={draw(c,t,h){
  const u=bump(h),f=h?S(h*PI*10)*.8:S(t*3)*.06;
  at(c,0,-u*.5,S(t*2.2)*.03+wob(h,3)*.25,1,1,()=>{
    ell(c,-.28,-.07,.27,.1,C.ink);ell(c,.32,-.07,.27,.1,C.ink);
    at(c,-.55,-1.45,.35+Math.abs(f),1,1,()=>P(c,'M0 0 Q-.4 .5 -.18 1 Q.1 .7 .15 .1 Z',C.inkSoft));
    P(c,'M-.72 -.75 Q-.72 -2.4 .05 -2.4 Q.75 -2.4 .72 -.75 Q.6 -.05 0 -.05 Q-.6 -.05 -.72 -.75 Z',C.ink);
    P(c,'M-.4 -.8 Q-.4 -1.75 .15 -1.75 Q.62 -1.7 .6 -.8 Q.5 -.15 .08 -.15 Q-.35 -.15 -.4 -.8 Z',C.white);
    Q(c,'M-.24 -.5 Q-.22 -1.45 .15 -1.45 Q.48 -1.45 .46 -.5',.12,C.ink);
    P(c,'M-.2 -1.75 Q-.4 -2.3 .15 -2.27 Q.05 -1.95 .4 -1.72 Z',C.white);
    ell(c,.3,-2.08,.15,.09,C.pink);eye(c,.33,-1.98,.07,u);poly(c,[.55,-2.08,1,-1.92-u*.08,.55,-1.82],C.inkSoft);if(h)poly(c,[.55,-1.88,.92,-1.76,.52,-1.75],C.red);
    at(c,.6,-1.45,-.35-Math.abs(f),1,1,()=>P(c,'M0 0 Q.4 .5 .18 1 Q-.1 .7 -.15 .1 Z',C.inkSoft));
  });
}};

const mud={draw(c,t,h){
  P(c,'M-3 -.02 Q-2.7 -.3 -1.8 -.24 Q-1 -.45 .1 -.33 Q1.2 -.42 1.9 -.24 Q2.8 -.28 3 -.02 Q2 .14 0 .12 Q-2 .14 -3 -.02 Z','#5b3b25');
  P(c,'M-2.3 -.1 Q-1 -.32 .5 -.24 Q1.6 -.28 2.2 -.1 Q1 .02 -.5 0 Q-1.6 .02 -2.3 -.1 Z','#7d5535');ell(c,-1.1,-.2,.55,.045,'#a87d55');
  const b=(t*.7)%1;circ(c,.9,-.2,.05+.13*b,'#8f6644');
  if(h)for(let i=0;i<8;i++){const x=(i-3.5)*.45*(1+h*1.6),y=-4*h*(1-h)*(1.6+(i*7%4)*.45);ell(c,x,y,.24*(1.1-h),.3*(1.1-h),i%2?'#5b3b25':'#7d5535');}
}};

const cactus={draw(c,t,h){
  at(c,0,0,wob(h,6)*.16,1,1,()=>{
    Q(c,'M-.1 -1.3 L-.75 -1.3 Q-.95 -1.3 -.95 -1.5 L-.95 -2.4',.42,C.leaf);Q(c,'M.1 -1.75 L.75 -1.75 Q.92 -1.75 .92 -1.95 L.92 -2.85',.42,C.leafDark);
    rrect(c,-.42,-3.8,.84,3.85,.42,C.leaf);P(c,'M.05 -3.8 Q.42 -3.75 .42 -3.38 L.42 .05 L.1 .05 Z',C.leafDark);
    for(let i=0;i<5;i++){const y=-3.3+i*.65;line(c,[-.2,y,-.2,y+.22],.06,C.paper);line(c,[-.4,y+.3,-.58,y+.2],.05,C.pineDark);line(c,[.4,y+.3,.58,y+.2],.05,C.pineDark);}
    circ(c,-.13,-3.85,.16,C.plasmaHot);circ(c,.13,-3.85,.16,C.red);circ(c,0,-3.95,.13,C.mustard);
  });
  if(h)for(let i=0;i<6;i++){const a=PI+.3+i*.5,d=.8+h*2.2;line(c,[Math.cos(a)*d,-2+S(a)*d,Math.cos(a)*(d+.35),-2+S(a)*(d+.35)],.07,`rgba(33,69,55,${1-h})`);}
}};

const lion={draw(c,t,h){
  const u=bump(h);
  for(const[x,d]of[[-1.2,1],[.85,1],[-1.55,0],[.5,0]]){line(c,[x,-1.3,x,-.15],.36,d?C.mustardDark:'#dda044');ell(c,x+.12,-.1,.26,.12,d?C.mustardDark:'#dda044');}
  at(c,-1.75,-1.75,S(t*2.4)*.2-u*.6,1,1,()=>{Q(c,'M0 0 Q-.6 .1 -.4 -.8',.12,'#dda044');circ(c,-.38,-.85,.17,C.woodDark);});
  P(c,'M-1.9 -1.5 Q-1.85 -2.1 -1.1 -2.05 L.7 -2.15 Q1.2 -1.8 1 -1.1 L.4 -.95 L-1.4 -1 Q-1.9 -1.05 -1.9 -1.5 Z','#dda044');P(c,'M-1.88 -1.45 Q-.3 -1.1 1.05 -1.35 L1 -1.1 L.4 -.95 L-1.4 -1 Q-1.8 -1.05 -1.88 -1.45 Z',C.mustardDark);
  at(c,1.05+u*.15,-1.95,-u*.15,1+u*.2,1+u*.2,()=>{
    for(let i=0;i<9;i++){const a=i*PI*2/9+S(t*1.5+i)*.04;circ(c,Math.cos(a)*.65,S(a)*.65,.35,i<3||i>7?'#8a4a22':'#a55a28');}circ(c,0,0,.75,'#a55a28');
    circ(c,-.12,-.55,.17,'#dda044');circ(c,.45,-.5,.17,C.mustardDark);
    circ(c,.2,0,.55,C.mustard);
    if(h)ell(c,.42,.36,.26,.08+.32*u,C.redDark);
    ell(c,.45,.16-u*.05,.32,.2,C.paper);poly(c,[.32,.02,.66,.02,.5,.2],C.ink);
    eye(c,.08,-.14,.07);eye(c,.5,-.14,.07);line(c,[-.04,-.32,.2,-.24+u*.05],.07,C.woodDark);line(c,[.4,-.24+u*.05,.62,-.32],.07,C.woodDark);
  });
}};

const pop=(c,h,f)=>{c.save();if(h){fade(c,h);c.scale(1+h,1+h);}f();c.restore();};
const coin={draw(c,t,h){pop(c,h,()=>{
  const k=Math.cos(t*3),s=Math.max(.16,Math.abs(k));
  ell(c,.09,0,.75*s,.78,C.mustardDark);
  c.save();c.scale(s,1);circ(c,-.04,0,.74,C.mustard);circ(c,-.04,0,.58,'#ffd166');
  P(c,'M-.4 .28 L-.46 -.2 L-.23 .02 L-.04 -.34 L.15 .02 L.38 -.2 L.32 .28 Z',C.mustardDark);circ(c,-.04,-.36,.08,C.mustardDark);circ(c,-.45,-.22,.06,C.mustardDark);circ(c,.37,-.22,.06,C.mustardDark);c.restore();
});}};
const seed={draw(c,t,h){pop(c,h,()=>{
  c.save();c.rotate(.35+S(t*2)*.12);
  P(c,'M0 -.98 Q.62 -.2 .58 .35 Q.45 .9 0 .92 Q-.45 .9 -.58 .35 Q-.62 -.2 0 -.98 Z',C.mustard);P(c,'M0 -.98 Q.62 -.2 .58 .35 Q.45 .9 0 .92 Q.3 .1 0 -.98 Z',C.mustardDark);
  Q(c,'M0 -.55 L0 .6 M-.26 -.1 Q-.34 .3 -.2 .6 M.26 -.1 Q.34 .3 .2 .6',.1,C.white);c.restore();
  const a=.25+.2*S(t*5);star(c,-.55,-.55,a+.12,C.white);star(c,.62,.35,.4-a*.6,C.white);
});}};
const fuel={draw(c,t,h){pop(c,h,()=>{
  c.save();c.rotate(.18+S(t*2.3)*.1);
  rrect(c,-.6,-1,1.2,2,.2,C.steel);rect(c,-.6,-.75,1.2,1.5,C.red);rect(c,.28,-.75,.32,1.5,C.redDark);rect(c,-.46,-.75,.12,1.5,C.pink);
  ell(c,0,-.98,.46,.09,C.steelDark);poly(c,[.18,-.62,-.36,.1,-.02,.1,-.16,.64,.38,-.12,.04,-.12],C.mustard);c.restore();
  for(let i=0;i<3;i++){const p=(t*.8+i*.33)%1;circ(c,-.2+i*.25,-1.05-p*.5,.09*(1-p)+.02,C.white);}
});}};
const ring={draw(c,t,h){c.save();if(h){fade(c,h);c.scale(1+h*.5,1+h*.5);}
  const a=c.globalAlpha,s=1+S(t*3)*.03;
  c.lineCap='round';c.globalAlpha=a*.2;ell(c,0,0,1.15*s,2.8*s,C.glow);
  c.globalAlpha=a*.55;c.lineWidth=.42;c.strokeStyle=C.white;c.beginPath();c.ellipse(0,0,1.15*s,2.75*s,0,0,PI*2);c.stroke();
  c.globalAlpha=a*.95;c.lineWidth=.2;c.strokeStyle=C.teal;for(let i=0;i<3;i++){c.beginPath();const b=t*2.5+i*PI*2/3;c.ellipse(0,0,1.15*s,2.75*s,0,b,b+1.1);c.stroke();}
  c.globalAlpha=a*.8;for(let i=0;i<3;i++){const p=(t*.9+i*.37)%1,y=-1.3+i*1.3;line(c,[-1.8+p*2.4,y,-.9+p*2.4,y],.13*(1-p)+.02,C.white);}
  c.restore();}};
const balloon={draw(c,t,h){
  if(h){c.save();fade(c,h);for(let i=0;i<9;i++){const a=i*PI*2/9,d=.7+h*1.8;poly(c,[Math.cos(a)*d,S(a)*d-.4,Math.cos(a+.25)*(d+.5),S(a+.25)*(d+.5)-.4,Math.cos(a+.4)*d,S(a+.4)*d-.4],i%2?C.red:C.redDark);}c.restore();return;}
  const w=S(t*1.8)*.12;
  c.beginPath();c.moveTo(0,.75);c.quadraticCurveTo(.3+w,1.1,0,1.35);c.quadraticCurveTo(-.25-w,1.6,.05,1.8);c.lineWidth=.07;c.strokeStyle=C.ink;c.stroke();
  P(c,'M0 .72 Q-1.15 .05 -1.1 -.75 Q-1 -1.8 0 -1.8 Q1 -1.8 1.1 -.75 Q1.15 .05 0 .72 Z',C.red);P(c,'M0 .72 Q1.15 .05 1.1 -.75 Q1 -1.8 .1 -1.8 Q1.1 -.7 0 .72 Z',C.redDark);
  poly(c,[-.2,.88,0,.64,.2,.88],C.redDark);ell(c,-.55,-1.1,.18,.36,C.pink,.45);
}};
const gull={draw(c,t,h){
  const f=S(t*7)*.55+(h?S(h*30)*.6:0);
  at(c,0,0,wob(h,4)*.7,1,1,()=>{
    at(c,-.15,-.2,.1,1,f>0?.35+f:-.35+f,()=>P(c,'M.25 0 Q-.1 -1 -.9 -1.35 Q-.75 -.5 -.45 0 Z',C.steelDark));
    P(c,'M-1.3 -.02 L-.8 -.2 Q-.1 -.55 .5 -.4 Q.9 -.35 .7 .1 Q.2 .55 -.5 .3 L-1.25 .2 Z',C.white);P(c,'M-.95 .22 Q0 .35 .75 0 Q.2 .55 -.5 .3 Z',C.stone);
    circ(c,.65,-.38,.4,C.white);P(c,'M.95 -.5 L1.35 -.38 Q1.4 -.15 1.22 -.12 L.92 -.2 Z',C.mustard);if(h)poly(c,[.92,-.16,1.2,0,.88,-.04],C.mustardDark);
    circ(c,.78,-.42,.1,C.mustard);circ(c,.8,-.41,.055,C.ink);line(c,[.55,-.62,.95,-.48],.1,C.ink);
    at(c,.05,-.15,0,1,f>0?.35+f:-.35+f,()=>{P(c,'M.3 0 Q.1 -1 -.75 -1.4 Q-.8 -.5 -.5 0 Z',C.steel);P(c,'M-.35 -1.18 L-.75 -1.4 L-.77 -.95 Z',C.ink);});
    line(c,[-.4,.32,-.65,.5],.08,C.mustard);
    if(h)for(let i=0;i<3;i++)ell(c,-.5+i*.5,.6+h*1.2+i*.1,.2,.07,`rgba(255,250,240,${1-h})`,i+h*3);
  });
}};
const storm={draw(c,t,h){
  const on=h>0?h<.7:(t%2.2)<.35;
  for(let i=0;i<4;i++){const p=(t*1.6+i*.29)%1,x=-1.9+i*1.2;line(c,[x-p*.3,1.1+p*1.4,x-.15-p*.3,1.6+p*1.4],.1,C.sea);}
  if(on){poly(c,[-.1,.8,-1,2.2,-.25,2.05,-.75,3.35,.75,1.65,0,1.75,.6,.8],C.mustard);poly(c,[1.5,.8,1,1.8,1.4,1.75,1.15,2.6,2,1.45,1.6,1.5,2,.8],'#ffe08a');}
  c.save();if(h)c.translate(wob(h,12)*.2,0);
  circ(c,-1.9,.2,1.1,C.inkSoft);circ(c,-.6,-.9,1.5,C.inkSoft);circ(c,1.1,-.6,1.35,C.ink);circ(c,2.2,.35,.95,C.ink);rrect(c,-3,.05,6.15,1.25,.62,C.ink);circ(c,-.75,-1.1,1.15,'#53687a');circ(c,-2,.05,.75,'#53687a');
  circ(c,-.55,.05,.24,on?C.mustard:C.white);circ(c,.75,.05,.24,on?C.mustard:C.white);line(c,[-1,-.35,-.3,-.05],.18,C.ink);line(c,[1.2,-.35,.5,-.05],.18,C.white);line(c,[-1,-.35,-.3,-.05],.18,C.white);
  Q(c,'M-.3 .8 Q.1 .5 .5 .8',.14,C.white);c.restore();
}};
const plane={draw(c,t,h){
  at(c,0,S(t*1.7)*.08,-.06+wob(h,4)*.18,1,1,()=>{
    P(c,'M-.2 -.4 L-1.1 -1.35 L-.65 -1.35 L.75 -.4 Z',C.steelDark);
    P(c,'M-2.35 -.35 L-3.1 -1.6 L-2.45 -1.6 L-1.4 -.5 Z',C.red);
    P(c,'M-3.1 -.4 Q-1.5 -.7 1.9 -.7 Q2.9 -.6 3.15 0 Q3 .45 1.9 .5 L-1 .5 Q-2.4 .3 -3.1 -.4 Z',C.white);
    P(c,'M-2.6 -.05 L3.15 .02 Q3 .45 1.9 .5 L-1 .5 Q-2 .35 -2.6 -.05 Z',C.stone);
    P(c,'M-2.75 -.2 L3.1 -.12 L3.15 .06 L-2.4 .04 Z',C.red);P(c,'M2.1 -.55 Q2.7 -.5 2.92 -.22 L2.2 -.22 Z',C.ink);
    for(let i=0;i<7;i++)rrect(c,-1.6+i*.5,-.48,.24,.22,.08,C.seaDark);
    at(c,0,0,wob(h,8)*.12,1,1,()=>P(c,'M.9 .12 L-.75 1.5 L-1.35 1.5 L-.55 .12 Z',C.steel));rrect(c,-.35,.62,.85,.36,.17,C.redDark);
    P(c,'M-2.2 -.2 L-3 .25 L-2.65 .28 L-1.5 -.1 Z',C.steel);
    if(h)for(let i=0;i<4;i++)circ(c,-1.4-i*.4-h,1+S(i*2)*.25,.12+h*.2,`rgba(126,138,146,${.6*(1-h)})`);
  });
}};
const satellite={draw(c,t,h){
  at(c,0,0,-.3+S(t*.5)*.1+h*PI*2,1,1,()=>{
    rect(c,-2.2,-.07,4.4,.14,C.steelDark);
    for(const s of[-1,1]){const x=s<0?-2.5:.95;rect(c,x,-.62,1.55,1.24,s<0?C.seaDark:C.tealDark);for(let i=1;i<3;i++)rect(c,x+i*.52-.03,-.62,.06,1.24,C.sky);rect(c,x,-.03,1.55,.06,C.sky);}
    rrect(c,-.62,-.75,1.24,1.5,.12,C.mustard);rect(c,.22,-.75,.4,1.5,C.mustardDark);rrect(c,-.42,-.42,.5,.5,.08,C.ink);circ(c,-.17,-.17,.14,C.glow);
    P(c,'M-.65 .85 Q0 1.75 .65 .85 Z',C.white);line(c,[0,1.2,0,1.75],.08,C.steelDark);circ(c,0,1.78,.11,C.red);line(c,[.3,-.75,.5,-1.4],.07,C.steelDark);circ(c,.5,-1.45,.13,(t%1)<.5||h?C.red:C.redDark);
  });
}};
const ufo={draw(c,t,h){
  at(c,0,S(t*2)*.12,S(t*1.3)*.06+wob(h,5)*.35,1,1,()=>{
    c.save();c.globalAlpha*=.28+.08*S(t*4);poly(c,[-.9,.6,.9,.6,1.7,2.6,-1.7,2.6],C.glow);c.restore();
    // passenger, waving
    line(c,[.4,-.75,.85,-1.15-S(t*6)*.15-bump(h)*.2],.13,C.leaf);ell(c,0,-1.05,.52,.6,C.leaf);ell(c,0,-.4,.45,.35,C.leaf);ell(c,-.2,-1.08,.13,.2,C.ink,-.3);ell(c,.2,-1.08,.13,.2,C.ink,.3);
    Q(c,'M-.17 -.74 Q0 -.6 .17 -.74',.07,C.ink);line(c,[0,-1.6,0,-1.95],.06,C.leafDark);circ(c,0,-2,.12,C.plasmaHot);
    c.save();c.globalAlpha*=.38;P(c,'M-1.3 -.2 Q-1.3 -1.85 0 -1.85 Q1.3 -1.85 1.3 -.2 Z',C.sky);c.restore();Q(c,'M-.95 -.75 Q-.9 -1.3 -.5 -1.55',.12,C.white);
    P(c,'M-2.8 .15 Q-1.6 -.5 0 -.5 Q1.6 -.5 2.8 .15 Q1.6 .85 0 .85 Q-1.6 .85 -2.8 .15 Z',C.steel);P(c,'M-2.8 .15 Q0 .45 2.8 .15 Q1.6 .85 0 .85 Q-1.6 .85 -2.8 .15 Z',C.steelDark);
    for(let i=0;i<5;i++)circ(c,-1.8+i*.9,.26+(i==0||i==4?-.06:.05),.16,(Math.floor(t*4)+i)%2||h?[C.mustard,C.plasmaHot,C.glow,C.plasmaHot,C.mustard][i]:C.white);
  });
}};
export default {trampoline,mega,trolley,golfer,moose,epa,parasol,vespa,bratwurst,dolphin,camel,elephant,ostrich,penguin,mud,cactus,lion,coin,seed,fuel,ring,balloon,gull,storm,plane,satellite,ufo};
