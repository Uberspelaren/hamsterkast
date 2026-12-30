// The 18 launchers. seat(o) = where Hampus sits (rot is a canvas rotation, clockwise positive).
// Optional front(ctx,o): bits that look best drawn AFTER the hamster (fingers, lips, basket fronts).
import { C, poly, rect, rrect, circ, ell, line, text, spruce, person } from './kit.js';

const TAU=Math.PI*2, PI=Math.PI, sin=Math.sin, cos=Math.cos;
const frac=v=>v-Math.floor(v), lerp=(a,b,k)=>a+(b-a)*k, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=k=>k*k*(3-2*k), easeIn=k=>k*k, easeOut=k=>1-(1-k)*(1-k);
const st=o=>{ const p=clamp(o.p||0), a=o.angle==null?.7:o.angle; return { t:o.t||0, a, ch:o.phase==='charge'?p:o.phase==='fire'?1-clamp(p*2.5):0, f:o.phase==='fire'?p:0, fire:o.phase==='fire', charge:o.phase==='charge', full:o.phase==='charge'?p:o.phase==='fire'?1:0 }; };
const at=(c,x,y,r,s,fn)=>{ c.save(); c.translate(x,y); if(r)c.rotate(r); if(s!==1)c.scale(s,s); fn(); c.restore(); };
const alpha=(c,a,fn)=>{ if(a<=0)return; c.save(); c.globalAlpha*=Math.min(1,a); fn(); c.restore(); };
const ring=(c,x,y,rx,ry,w,col,rot=0,a0=0,a1=TAU)=>{ c.beginPath(); c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot,a0,a1); c.lineWidth=w; c.lineCap='round'; c.strokeStyle=col; c.stroke(); };
const curve=(c,x0,y0,cx,cy,x1,y1,w,col)=>{ c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo(cx,cy,x1,y1); c.lineWidth=w; c.lineCap='round'; c.strokeStyle=col; c.stroke(); };
const star=(c,x,y,r,col,n=5,inner=.45,rot=-PI/2)=>{ const p=[]; for(let i=0;i<n*2;i++){const q=i%2?r*inner:r,a=rot+i*PI/n;p.push(x+cos(a)*q,y+sin(a)*q);} poly(c,p,col); };
const glow=(c,x,y,r,col,a=.5)=>{ if(r<=.01||a<=0)return; const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,col); g.addColorStop(.45,col+'99'); g.addColorStop(1,col+'00'); alpha(c,a,()=>circ(c,x,y,r,g)); };
const rnd=n=>frac(sin(n*127.1+3.7)*43758.5453);
const bolt=(c,x0,y0,x1,y1,seed,w,col,amp=.35)=>{ const p=[x0,y0],n=6,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1; for(let i=1;i<n;i++){const k=i/n,j=(rnd(seed+i*7.3)-.5)*2*amp; p.push(x0+dx*k-dy/l*j,y0+dy*k+dx/l*j);} p.push(x1,y1); line(c,p,w,col); };
const puff=(c,x,y,r,k,col=C.white)=>alpha(c,(1-k)*.9,()=>{ circ(c,x,y,r,col); circ(c,x+r*.8,y+r*.25,r*.7,col); circ(c,x-r*.75,y+r*.3,r*.65,col); });
const wheel=(c,x,y,r,rim,hub,rot=0,n=6)=>{ circ(c,x,y,r,rim); circ(c,x,y,r*.76,hub); for(let i=0;i<n;i++){const a=rot+i*TAU/n; line(c,[x,y,x+cos(a)*r*.8,y+sin(a)*r*.8],r*.13,rim);} circ(c,x,y,r*.24,rim); };
const xy=(ox,oy,a,s,n=0)=>({x:ox+cos(a)*s-sin(a)*n,y:oy-sin(a)*s-cos(a)*n}); // s along the shot, n above it
// muzzle flash in barrel frame (+x = out)
const flash=(c,x,r,k,cols)=>{ if(k<=0||k>=1)return; const s=sin(k*PI)*r; star(c,x+s*.55,0,s*1.25,cols[0],11,.55,k); star(c,x+s*.45,0,s*.85,cols[1],9,.55,-k); circ(c,x+s*.3,0,s*.42,cols[2]); };
// standard barrel: retracts a little while charging, exits at p=1
const barrel=(ox,oy,len,back=.5,out=1)=>o=>{ const q=st(o), s=q.fire?lerp(len-back*.8+.35,len+out,easeIn(q.f)):len-back*q.ch*.8+.35; return {...xy(ox,oy,q.a,s),rot:-q.a}; };

const L={};

/* 1 ------------------------------------------------ the kid in the yellow raincoat */
const handArm=q=>q.fire?lerp(PI*.92,q.a+.55,easeOut(q.f)):lerp(.5,PI*.92,smooth(q.ch));
const handPos=q=>{ const a=handArm(q); return {a,x:-.05+cos(a)*1.02,y:-1.78-sin(a)*1.02}; };
L.hand={ w:6,h:5.2,
  seat(o){ const q=st(o),h=handPos(q),tr=q.charge?.03*sin(q.t*40)*q.ch:0; return {x:h.x+cos(h.a)*.62+tr,y:h.y-sin(h.a)*.62-.42*(1-Math.abs(cos(h.a))*.2),rot:q.fire?lerp(-.7,-q.a,q.f):lerp(-.05,-.7,q.ch)}; },
  draw(c,o){ const q=st(o),h=handPos(q),lean=q.fire?.2*easeOut(q.f):-.17*q.ch, Y='#f4c430',YD='#d59f1d';
    // legs and red wellies
    const step=q.fire?.35*easeOut(q.f):0; line(c,[-.22,-.85,-.36,-.3],.26,C.seaDark); line(c,[.2,-.85,.32+step,-.3],.26,C.sea);
    for(const [x,k] of [[-.36,0],[.32+step,1]]){ rrect(c,x-.17,-.5,.34,.5,.07,k?C.red:C.redDark); rrect(c,x-.17,-.2,.56,.2,.09,k?C.red:C.redDark); }
    at(c,0,-.75,lean,1,()=>{
      line(c,[.2,-1.0,.62+(q.fire?-.9*q.f:q.ch*.35),-.62-q.ch*.55],.27,YD); circ(c,.68+(q.fire?-.95*q.f:q.ch*.36),-.56-q.ch*.62,.13,C.peach);
      c.beginPath(); c.moveTo(-.34,-1.3); c.lineTo(.34,-1.3); c.quadraticCurveTo(.55,-.5,.72,.12); c.quadraticCurveTo(0,.32,-.72,.12); c.quadraticCurveTo(-.55,-.5,-.34,-1.3); c.fillStyle=Y; c.fill();
      c.beginPath(); c.moveTo(.1,-1.3); c.lineTo(.34,-1.3); c.quadraticCurveTo(.55,-.5,.72,.12); c.quadraticCurveTo(.5,.2,.26,.23); c.closePath(); c.fillStyle=YD; c.fill();
      for(let i=0;i<3;i++) circ(c,.14,-1+i*.35,.055,C.ink); rrect(c,-.42,-.42,.34,.3,.05,YD);
      // hood + face
      circ(c,.02,-1.65,.56,Y); poly(c,[-.42,-1.95,-.72,-2.05,-.35,-1.45],Y); c.beginPath(); c.arc(.02,-1.65,.56,-.2,1.9); c.fillStyle=YD; c.fill(); circ(c,.14,-1.63,.41,C.peach);
      poly(c,[-.22,-1.85,-.1,-2.02,.2,-2.06,.46,-1.92,.2,-1.85,.05,-1.76,-.05,-1.84],'#b8622b');
      const e=q.charge&&q.ch>.15; if(e){ line(c,[.08,-1.72,.2,-1.66],.05,C.ink); line(c,[.46,-1.72,.36,-1.66],.05,C.ink); } else { circ(c,.14,-1.68,.055,C.ink); circ(c,.4,-1.68,.055,C.ink); }
      circ(c,.0,-1.53,.08,C.pink); circ(c,.48,-1.53,.07,C.pink); if(q.fire){ ell(c,.29,-1.45,.12,.13,C.redDark); } else { ring(c,.28,-1.54,.11,.1,.045,C.redDark,0,.2,PI-.2); if(e) ell(c,.38,-1.42,.06,.05,C.red); }
    });
    // throwing arm
    line(c,[-.05,-1.78,h.x,h.y],.33,Y); line(c,[lerp(-.05,h.x,.75),lerp(-1.78,h.y,.75),h.x,h.y],.36,YD); circ(c,h.x+cos(h.a)*.12,h.y-sin(h.a)*.12,.17,C.peach);
    if(q.fire&&q.f>.1) alpha(c,1-q.f*.6,()=>{ for(let i=0;i<3;i++) ring(c,-.05,-1.78,1.5+i*.33,1.5+i*.33,.06,C.white,0,-PI*.85,-PI*.85+(PI*.85-h.a)*.85*q.f+.05); });
  }};

/* 2 ------------------------------------------------ slingshot */
const slingC={x:.3,y:-3.35};
const slingS=q=>q.fire?lerp(-2.5,1.1,easeIn(q.f)):-.15-2.35*q.ch;
L.sling={ w:7,h:5.6,
  seat(o){ const q=st(o),s=slingS(q); return {...xy(slingC.x,slingC.y,q.a,s,.0),rot:-q.a*(q.fire?1:Math.max(.25,q.ch))}; },
  draw(c,o){ const q=st(o),s=slingS(q),p=xy(slingC.x,slingC.y,q.a,Math.min(s,.35)),tw=q.fire&&q.f>.7?.12*sin(q.t*60):0, tip=[slingC.x+.55,slingC.y-.1],tip2=[slingC.x-.55,slingC.y+.1];
    const b=xy(p.x,p.y,q.a,-.95); 
    line(c,[...tip,b.x+.1,b.y+tw],.17,'#5a2a2a');
    const birch=(x0,y0,cx,cy,x1,y1,w,dk)=>{ curve(c,x0,y0,cx,cy,x1,y1,w,dk?'#d3cbb8':C.white); };
    birch(.1,-1.6,.85,-2.2,...tip,.42,1); birch(.1,-1.6,-.45,-2.3,...tip2,.42,0); line(c,[.02,-.2,.1,-1.7],.62,C.white); line(c,[.22,-.12,.27,-1.65],.24,'#d3cbb8');
    for(const [x,y,l] of [[-.2,-.5,.24],[.12,-.85,.3],[-.18,-1.25,.2],[.05,-1.55,.26],[-.42,-2.4,.2],[.65,-2.35,.22],[-.4,-2.85,.18]]) line(c,[x,y,x+l,y+.03],.07,C.ink,'butt');
    line(c,[tip[0]-.15,tip[1]+.18,tip[0]+.17,tip[1]+.22],.12,C.red); line(c,[tip2[0]-.2,tip2[1]+.2,tip2[0]+.17,tip2[1]+.22],.12,C.red);
    for(const [x,y,r] of [[-.75,-2.35,.6],[1.1,-2,-.4]]) { ell(c,x,y,.24,.14,C.leaf,r); }
    line(c,[...tip2,b.x-.1,b.y-tw],.2,C.ink); 
    at(c,b.x,b.y,-q.a,1,()=>{ c.beginPath(); c.arc(.5,0,.72,PI*.62,PI*1.38); c.lineWidth=.26; c.lineCap='round'; c.strokeStyle=C.wood; c.stroke(); });
    ell(c,-.45,-.06,.7,.22,C.leafDark); ell(c,.55,-.05,.55,.2,C.leaf); circ(c,.75,-.28,.09,C.mustard); circ(c,-.75,-.32,.09,C.white);
    if(q.charge) for(let i=0;i<3;i++) alpha(c,q.ch,()=>line(c,[tip2[0]-.6-i*.12,tip2[1]-.5+i*.34,tip2[0]-.95-i*.15,tip2[1]-.6+i*.36],.07,C.white));
  }};

/* 3 ------------------------------------------------ shopping trolley ramp */
const trP=(q,u)=>{ const E=[3.1,-(.75+1.75*sin(q.a))],P=[-3.3,-3.1,-1.7,-.35,E[0]-cos(q.a)*2.5,Math.min(-.1,E[1]+sin(q.a)*2.5),...E],v=1-u,B=[v*v*v,3*v*v*u,3*v*u*u,u*u*u],D=[3*v*v,6*v*u,3*u*u];
  const x=B[0]*P[0]+B[1]*P[2]+B[2]*P[4]+B[3]*P[6],y=B[0]*P[1]+B[1]*P[3]+B[2]*P[5]+B[3]*P[7],dx=D[0]*(P[2]-P[0])+D[1]*(P[4]-P[2])+D[2]*(P[6]-P[4]),dy=D[0]*(P[3]-P[1])+D[1]*(P[5]-P[3])+D[2]*(P[7]-P[5]); return {x,y,r:Math.atan2(dy,dx)}; };
const trU=q=>q.fire?lerp(.06,1,easeIn(q.f)*.6+q.f*.4):.2-.14*q.ch;
L.trolley={ w:10,h:6.8,
  seat(o){ const q=st(o),p=trP(q,trU(q)),w=q.fire?0:.03*sin(q.t*7); return {x:p.x+sin(p.r)*1.62+w,y:p.y-cos(p.r)*1.62,rot:p.r}; },
  draw(c,o){ const q=st(o);
    // scaffold of planks and Singan crates
    line(c,[-3.9,0,-3.6,-2.9],.22,C.woodDark); line(c,[-2.4,0,-2.7,-2.1],.22,C.woodDark); line(c,[-3.85,-.4,-2.55,-1.9],.14,C.wood); 
    const e=trP(q,1); line(c,[e.x-.35,0,e.x-.35,e.y+.15],.24,C.woodDark); line(c,[e.x-1.5,0,e.x-.4,e.y+.35],.16,C.wood);
    const g=(x,y,s,col,dk)=>{ rect(c,x,y-s,s*1.35,s,col); rect(c,x+s*1.05,y-s,s*.3,s,dk); rect(c,x,y-s*.6,s*1.35,s*.09,dk); }; g(-.9,0,.62,C.teal,C.tealDark); g(.05,0,.5,C.mustard,C.mustardDark);
    const top=[],bot=[]; for(let i=0;i<=16;i++){ const p=trP(q,i/16); top.push(p.x,p.y); bot.unshift(p.x-sin(p.r)*.26,p.y+cos(p.r)*.26); } poly(c,[...top,...bot],C.woodDark); line(c,top,.16,C.wood,'butt');
    for(let i=1;i<9;i++){ const p=trP(q,i/9); line(c,[p.x,p.y,p.x-sin(p.r)*.22,p.y+cos(p.r)*.22],.05,C.sandDark); }
    line(c,[e.x,e.y,e.x,e.y-1.5],.07,C.woodDark); poly(c,[e.x,e.y-1.5,e.x-.8+.06*sin(q.t*6),e.y-1.25,e.x,e.y-1],C.red);
    const p=trP(q,trU(q)); at(c,p.x,p.y,p.r,1,()=>{ if(q.fire) for(let i=0;i<4;i++) alpha(c,.8,()=>line(c,[-1.3,-.4-i*.4,-2.1-.3*(i%2),-.4-i*.4],.08,C.white)); trolleyBack(c,q); });
  },
  front(c,o){ const q=st(o),p=trP(q,trU(q)); at(c,p.x,p.y,p.r,1,()=>trolleyFront(c,q)); }};
function trolleyBack(c,q){ const wob=.5*sin(q.t*21)*(q.fire?1:.3+q.ch);
  line(c,[-.95,-.35,.85,-.35],.1,C.steelDark); line(c,[-.95,-.35,-1.15,-1.9],.1,C.steelDark); line(c,[.75,-.35,.95,-.7],.1,C.steelDark);
  poly(c,[-1.12,-1.75,1.35,-1.55,1.05,-.68,-1,-.68],'#dbe5e8'); circ(c,-.85,-.2,.2,C.ink); circ(c,-.85,-.2,.08,C.steel); at(c,.75,-.38,wob,1,()=>{ circ(c,0,.18,.2,C.ink); circ(c,0,.18,.08,C.steel); });
  line(c,[-1.15,-1.9,-1.5,-2.05],.12,C.steelDark); line(c,[-1.55,-2.15,-1.42,-1.92],.2,C.red); }
function trolleyFront(c){ alpha(c,.9,()=>{ for(let i=0;i<8;i++){ const u=i/7; line(c,[lerp(-1.08,1.3,u),lerp(-1.5,-1.32,u),lerp(-.98,1.05,u),-.7],.055,C.steel); } }); for(let i=0;i<3;i++) line(c,[-1.09+i*.04,-1.5+i*.4,1.31-i*.12,-1.32+i*.31],.075,C.steelDark); rrect(c,-.62,-1.33,1.35,.46,.08,C.red); text(c,'SINGAN',.05,-1.08,.26,C.white); }

/* 4 ------------------------------------------------ midsummer catapult */
const catA=q=>q.fire?lerp(PI+.42,PI/2+q.a,easeIn(q.f)):PI-.12+.54*smooth(q.ch);
const frog=(c,x,y,s,j)=>at(c,x,y-Math.max(0,j)*.5,0,s,()=>{ ell(c,0,-.3,.42,.3,C.leaf); ell(c,.05,-.2,.25,.17,'#cfe0a0'); circ(c,.18,-.6,.15,C.leaf); circ(c,.38,-.56,.13,C.leaf); circ(c,.2,-.62,.09,C.white); circ(c,.4,-.58,.08,C.white); circ(c,.22,-.61,.045,C.ink); circ(c,.42,-.57,.045,C.ink); line(c,[-.3,-.2,-.48,-.03,-.2,-.03],.13,C.leafDark); line(c,[.25,-.12,.4,-.03],.1,C.leafDark); });
const flowers=(c,pts)=>pts.forEach(([x,y,k])=>{ circ(c,x,y,.13,[C.white,C.mustard,C.pink,'#6f8fd6'][k%4]); circ(c,x,y,.05,k%4===1?C.red:C.mustard); });
L.catapult={ w:10,h:8,
  seat(o){ const q=st(o),a=catA(q); return {x:.2+cos(a)*3.55-cos(a-PI/2)*-.75,y:-2.7-sin(a)*3.55-sin(a-PI/2)*.75,rot:q.fire?lerp(.25,-q.a,q.f):.05}; },
  draw(c,o){ const q=st(o),a=catA(q);
    line(c,[1.1,-.15,.2,-2.7],.28,C.woodDark); line(c,[-.9,-.15,.2,-2.7],.28,C.woodDark);
    const w=q.t*1.1; // wreaths hang from a crossbar behind
    line(c,[.2,-2.4,.2,-4.9],.26,C.leafDark); line(c,[-1.3,-4.35,1.7,-4.35],.24,C.leaf); 
    for(const x of [-1.15,1.55]){ const s=.07*sin(q.t*2+x)+(q.fire?.35*sin(q.f*PI)*Math.sign(x):0); at(c,x,-4.3,s,1,()=>{ line(c,[0,0,0,.35],.05,C.ink); ring(c,0,.95,.55,.6,.25,C.leaf); ring(c,0,.95,.55,.6,.09,C.leafDark); flowers(c,[0,1,2,3,4,5].map(i=>[cos(i*1.05)*.55,.95+sin(i*1.05)*.6,i])); }); }
    ell(c,.2,-5.05,.25,.34,C.leaf); flowers(c,[[.2,-5.15,1],[-.5,-4.35,0],[.85,-4.35,2]]);
    at(c,.2,-5.35,0,1,()=>{ const f=.1*sin(q.t*6); rect(c,-.03,-.6,.06,.75,C.woodDark); poly(c,[.03,-.6,.95,-.55+f,.95,-.08+f,.03,-.12],'#2f6fb0'); poly(c,[.03,-.42,.95,-.37+f,.95,-.25+f,.03,-.3],C.mustard); poly(c,[.28,-.59,.4,-.585,.4,-.1,.28,-.105],C.mustard); });
    // base
    rrect(c,-2.5,-.42,4.9,.34,.1,C.wood); rect(c,-2.5,-.2,4.9,.14,C.woodDark); for(const x of [-2,1.9]) wheel(c,x,-.38,.42,C.woodDark,C.sandDark,w*0);
    // arm: the ex-maypole
    at(c,.2,-2.7,-a,1,()=>{ line(c,[-1.25,0,3.7,0],.3,C.wood); for(let i=0;i<6;i++){ const x=.3+i*.55; line(c,[x-.12,-.17,x+.14,.17],.17,i%2?C.leafDark:C.leaf,'butt'); } flowers(c,[[.6,-.12,0],[1.7,.12,1],[2.6,-.1,2]]);
      rrect(c,-1.95,-.6,.95,1.2,.16,C.stoneDark); rrect(c,-1.95,-.6,.55,1.2,.16,C.stone); });
    const tip={x:.2+cos(a)*3.6,y:-2.7-sin(a)*3.6}; at(c,tip.x,tip.y,-a+PI,1,()=>{ c.beginPath(); c.moveTo(-.85,-.32); c.quadraticCurveTo(-.7,.42,0,.42); c.quadraticCurveTo(.7,.42,.85,-.32); c.quadraticCurveTo(0,.1,-.85,-.32); c.fillStyle=C.mustard; c.fill(); c.beginPath(); c.moveTo(.1,.42); c.quadraticCurveTo(.7,.42,.85,-.32); c.quadraticCurveTo(.5,-.08,.2,-.06); c.closePath(); c.fillStyle=C.mustardDark; c.fill(); });
    circ(c,.2,-2.7,.26,C.ink); circ(c,.2,-2.7,.11,C.mustard);
    if(!q.fire) curve(c,-1.6,-.4,(tip.x-1.6)/2-.3,(tip.y-.4)/2,tip.x,tip.y+.3,.08,C.sandDark);
    frog(c,3.2,0,.95,sin(q.t*7)*(q.charge||q.fire?1:.25)); frog(c,4.2,0,.75,sin(q.t*7+1.5)*(q.charge||q.fire?1:.25));
  }};

/* 5 ------------------------------------------------ the Long Driver */
const GI=-.68, GB=-4.4, GH=-.42; // address, top of the backswing, impact
const golfA=q=>q.fire?(q.f<.42?lerp(GB,GH,easeIn(q.f/.42)):lerp(GH,1.5,easeOut((q.f-.42)/.58))):lerp(GI,GB,smooth(q.ch));
const TEE={x:3,y:-1.75};
L.golf={ w:12,h:6.8,
  seat(o){ const q=st(o),k=q.fire?clamp((q.f-.42)/.58):0; return {...xy(TEE.x,TEE.y,q.a,k*2),rot:-q.a*(q.fire?Math.min(1,q.f*3):.15)+(q.charge?.03*sin(q.t*45)*q.ch:0)}; },
  draw(c,o){ const q=st(o),a=golfA(q),S={x:-.35,y:-2.45},len=2.65,tw=q.fire?lerp(-.18,.2,q.f):-.18*q.ch;
    ell(c,1.2,.05,3.4,.2,C.leaf); 
    // tee: a gold trophy-sized peg, the plate tips with the aim
    poly(c,[TEE.x-.12,-.5,TEE.x+.12,-.5,TEE.x,.1],C.red); line(c,[TEE.x,-.1,TEE.x,-.62],.16,C.red); at(c,TEE.x,-.72,-q.a*.35,1,()=>{ poly(c,[-.62,-.1,.62,-.1,.16,.18,-.16,.18],C.red); ell(c,0,-.1,.62,.12,C.redDark); });
    const club=()=>{ at(c,S.x+cos(a)*.75,S.y-sin(a)*.75,-a,1,()=>{ line(c,[-.25,0,len-.75,0],.1,C.steel); line(c,[-.3,0,.35,0],.17,C.ink); }); };
    const head=()=>{ at(c,S.x+cos(a)*len,S.y-sin(a)*len,-a-PI/2,1,()=>{ c.scale(1,-1); /* ridiculous driver head */ c.beginPath(); c.moveTo(.55,-.5); c.lineTo(.62,.55); c.quadraticCurveTo(-.2,.78,-.85,.5); c.quadraticCurveTo(-1.35,.1,-.95,-.35); c.quadraticCurveTo(-.3,-.85,.55,-.5); c.fillStyle=C.red; c.fill(); c.beginPath(); c.moveTo(.6,.15); c.lineTo(.62,.55); c.quadraticCurveTo(-.2,.78,-.85,.5); c.quadraticCurveTo(-1.1,.3,-1.12,.1); c.closePath(); c.fillStyle=C.redDark; c.fill(); line(c,[.58,-.42,.64,.48],.14,C.steel); star(c,-.22,-.12,.3,C.mustard); }); };
    if(q.fire){ const e=a,s0=Math.max(GB,a-1.1); alpha(c,.75*(1-q.f*.6),()=>{ ring(c,S.x,S.y,len,len,.5,C.white,0,-e,-s0); }); }
    // golfer
    const hx=S.x+cos(a)*.75,hy=S.y-sin(a)*.75;
    line(c,[-.55,-1.5,-.95,-.75,-.9,-.15],.36,C.sandDark); line(c,[-.2,-1.5,.2,-.75,.15,-.15],.36,C.sand); line(c,[-.93,-.72,-.9,-.2],.27,C.white); line(c,[.19,-.72,.15,-.2],.27,C.white); line(c,[-.93,-.5,-.91,-.42],.29,C.red,'butt'); line(c,[.18,-.5,.17,-.42],.29,C.red,'butt'); rrect(c,-1.08,-.2,.55,.2,.09,C.woodDark); rrect(c,-.02,-.2,.6,.2,.09,C.woodDark);
    club();
    at(c,-.4,-1.4,tw,1,()=>{ rrect(c,-.48,-1.35,.96,1.5,.3,C.teal); c.save(); c.beginPath(); c.roundRect(-.48,-1.35,.96,1.5,.3); c.clip(); for(let i=0;i<4;i++) for(let j=0;j<2;j++){ const x=-.24+j*.48,y=-1.1+i*.42; poly(c,[x,y-.21,x+.2,y,x,y+.21,x-.2,y],j?C.mustardDark:C.mustard); } c.restore();
      circ(c,.05,-1.72,.4,C.peach); ell(c,.38,-1.68,.12,.09,C.pink); line(c,[.06,-1.5,.4,-1.5],.13,C.white); circ(c,.2,-1.82,.05,C.ink); c.beginPath(); c.arc(.03,-1.86,.42,PI,0); c.fillStyle=C.red; c.fill(); rrect(c,-.02,-1.96,.75,.13,.06,C.redDark); circ(c,.03,-2.3,.1,C.white); });
    line(c,[-.72,-2.45,hx,hy],.27,C.tealDark); line(c,[-.1,-2.45,hx,hy],.27,C.teal); circ(c,hx,hy,.17,C.white); head();
    if(q.fire&&q.f>.4){ const k=(q.f-.4)/.6; alpha(c,1-k,()=>star(c,TEE.x-.6,TEE.y+.3,.9+k,C.white,8,.4,.3)); for(let i=0;i<5;i++) circ(c,TEE.x-.3+(i-2)*.5*k+i*.1,-.2-sin(k*PI)*(.6+.25*(i%3)),.09,C.leafDark); }
    line(c,[4.9,0,4.9,-2.4],.07,C.white); poly(c,[4.9,-2.4,5.4+.05*sin(q.t*5),-2.12,4.9,-1.84],C.mustard);
  }};

/* 6 ------------------------------------------------ trebuchet, counterweight: one freezer */
const TB={x:.4,y:-5.4,l:4.6,s:1.9};
const trebA=q=>q.fire?lerp(PI+.92,PI/2+q.a,easeIn(q.f)):PI+.5+.42*smooth(q.ch);
const trebTip=q=>{ const a=trebA(q); return {a,x:TB.x+cos(a)*TB.l,y:TB.y-sin(a)*TB.l}; };
const trebSeat=q=>{ const T=trebTip(q), ang=q.fire?lerp(PI*1.5,PI/2+q.a,smooth(q.f)):PI*1.5, r=q.fire?lerp(.5,1.5,q.f):lerp(1.3,.5,q.ch); return {T,x:T.x+cos(ang)*r,y:Math.min(-1,T.y-sin(ang)*r)}; };
L.trebuchet={ w:13.4,h:12.6,
  seat(o){ const q=st(o),s=trebSeat(q); return {x:s.x,y:s.y,rot:q.fire?lerp(0,-q.a,q.f):.05*sin(q.t*2)}; },
  draw(c,o){ const q=st(o),s=trebSeat(q),a=s.T.a;
    line(c,[TB.x+2.5,-.3,TB.x+.35,TB.y],.36,C.woodDark); line(c,[TB.x-2.2,-.3,TB.x-.2,TB.y],.36,C.woodDark); line(c,[TB.x-1.4,-2.3,TB.x+1.7,-2.3],.26,C.woodDark);
    // rope and pouch
    line(c,[s.T.x,s.T.y,s.x-.75,s.y+.1],.07,C.sandDark); line(c,[s.T.x,s.T.y,s.x+.75,s.y+.1],.07,C.sandDark);
    c.beginPath(); c.moveTo(s.x-.95,s.y-.05); c.quadraticCurveTo(s.x-.8,s.y+1.02,s.x,s.y+1.02); c.quadraticCurveTo(s.x+.8,s.y+1.02,s.x+.95,s.y-.05); c.quadraticCurveTo(s.x,s.y+.45,s.x-.95,s.y-.05); c.fillStyle=C.falu; c.fill();
    at(c,TB.x,TB.y,-a,1,()=>{ poly(c,[-TB.s,-.27,TB.l,-.13,TB.l,.13,-TB.s,.27],C.wood); poly(c,[-TB.s,.02,TB.l,.02,TB.l,.13,-TB.s,.27],C.woodDark); for(const x of [-.9,.9,2,3.1]) rect(c,x,-.24,.18,.48,C.sandDark); });
    // front frame
    line(c,[TB.x+2.05,-.3,TB.x,TB.y],.42,C.wood); line(c,[TB.x-2.75,-.3,TB.x,TB.y],.42,C.wood); line(c,[TB.x-1.6,-2.7,TB.x+1.2,-2.7],.24,C.wood); rrect(c,-4.2,-.62,8.6,.42,.1,C.wood); rect(c,-4.2,-.36,8.6,.16,C.woodDark); for(const x of [-3.4,3.6]) wheel(c,x,-.55,.62,C.woodDark,C.sandDark);
    circ(c,TB.x,TB.y,.36,C.ink); circ(c,TB.x,TB.y,.17,C.steel);
    // freezer
    const fx=TB.x-cos(a)*TB.s,fy=TB.y+sin(a)*TB.s,sw=q.fire?.35*sin(q.f*5):.04*sin(q.t*1.6);
    at(c,fx,fy,sw,1,()=>{ line(c,[0,0,-.7,.6],.09,C.ink); line(c,[0,0,.7,.6],.09,C.ink); rrect(c,-1.15,.55,2.3,2.05,.18,C.white); rrect(c,.6,.55,.55,2.05,.18,'#d9d2c0'); rect(c,-1.15,1.02,2.3,.07,C.stone); rrect(c,.25,.7,.6,.12,.05,C.steelDark); text(c,'FRYS',-.15,1.52,.55,C.sea); for(const [x,y] of [[-.75,2.2],[.05,2.2]]) for(let i=0;i<3;i++){ const b=i*PI/3; line(c,[x-cos(b)*.2,y-sin(b)*.2,x+cos(b)*.2,y+sin(b)*.2],.05,C.sea); } rrect(c,-.85,.67,.55,.22,.04,C.red); });
    line(c,[TB.x,TB.y,TB.x,TB.y-1.1],.08,C.woodDark); poly(c,[TB.x,TB.y-1.1,TB.x+1+.1*sin(q.t*5),TB.y-.85,TB.x,TB.y-.6],C.red);
  }};

/* 7 ------------------------------------------------ circus cannon */
const CN={x:-.9,y:-2.35,l:4.6};
L.cannon={ w:12,h:9, seat:barrel(CN.x,CN.y,CN.l,.55,1.1),
  draw(c,o){ const q=st(o),rec=q.fire?-.55*sin(q.f*PI):-.12*q.ch*Math.abs(sin(q.t*18));
    // starry podium
    poly(c,[-3.3,0,-2.9,-.75,1.7,-.75,2.1,0],C.seaDark); poly(c,[1,0,.9,-.75,1.7,-.75,2.1,0],'#1d5164'); for(let i=0;i<5;i++) star(c,-2.5+i*.95,-.36,.24,C.mustard); rrect(c,-3.05,-.92,4.9,.22,.08,C.red);
    at(c,CN.x,CN.y,-q.a,1,()=>{ c.translate(rec,0);
      circ(c,-1.75,0,.28,C.mustard); c.beginPath(); c.moveTo(-.4,-1.2); c.quadraticCurveTo(-1.75,-1.15,-1.75,0); c.quadraticCurveTo(-1.75,1.15,-.4,1.2); c.fillStyle=C.redDark; c.fill();
      const N=6; for(let i=0;i<N;i++){ const x0=-.5+i*(CN.l+.3)/N,x1=x0+(CN.l+.3)/N,r0=1.2-(i/N)*.12+(i===N-1?.0:0),r1=1.2-((i+1)/N)*.12; poly(c,[x0,-r0,x1,-r1,x1,r1,x0,r0],i%2?C.white:C.red); poly(c,[x0,r0*.35,x1,r1*.35,x1,r1,x0,r0],i%2?'#dccfb4':C.redDark); }
      star(c,.3,-.15,.62,C.mustard); star(c,2.75,-.12,.42,C.mustard);
      rrect(c,CN.l-.42,-1.32,.5,2.64,.16,C.mustard); rrect(c,CN.l-.42,.45,.5,.87,.16,C.mustardDark); ell(c,CN.l+.1,0,.26,1.05,C.ink);
      if(q.fire){ flash(c,CN.l+.1,3,q.f*1.15,[C.mustard,C.white,C.red]); for(let i=0;i<10;i++){ const v=q.f*(2+2.2*rnd(i)),b=(rnd(i+9)-.5)*1.7; at(c,CN.l+.2+cos(b)*v*1.1,sin(b)*v*1.2,i+q.f*9,1,()=>rect(c,-.13,-.07,.26,.14,[C.teal,C.red,C.mustard,C.white][i%4])); } for(let i=0;i<4;i++) puff(c,CN.l+.3-q.f*.2,(i-1.5)*(.6+q.f*1.1),.35+q.f*.55,q.f); }
    });
    // fuse
    const fu=xy(CN.x,CN.y,q.a,-.7+rec,1.15); curve(c,fu.x,fu.y,fu.x-.4,fu.y-.8,fu.x-.95,fu.y-.55,.08,C.ink); if(q.charge){ star(c,fu.x-.95*(1-q.ch),fu.y-.6*(1-q.ch)-.25*sin(q.ch*PI),.34+.1*sin(q.t*30),C.mustard,7,.4,q.t*9); star(c,fu.x-.95*(1-q.ch),fu.y-.6*(1-q.ch)-.25*sin(q.ch*PI),.17,C.white,7,.4,q.t*9); }
    wheel(c,CN.x,-1.75,1.12,C.mustard,C.redDark,q.fire?-q.f:0,8); circ(c,CN.x,-1.75,.3,C.white); star(c,CN.x,-1.75,.24,C.red);
    // bunting
    line(c,[3.2,0,3.2,-3],.12,C.woodDark); curve(c,3.2,-3,4,-2.4,5.1,-2.8,.05,C.ink); line(c,[5.1,0,5.1,-2.8],.12,C.woodDark); for(let i=0;i<4;i++){ const x=3.4+i*.44,y=-2.8+sin((i+.5)/4*PI)*.28; poly(c,[x,y,x+.36,y,x+.18,y+.45+.03*sin(q.t*5+i)],[C.red,C.white,C.teal,C.mustard][i]); }
  }};

/* 8 ------------------------------------------------ surströmming cannon */
const HR={x:-1.3,y:-3.3,l:4.4};
const fish=(c,x,y,r,s=1)=>at(c,x,y,r,s,()=>{ ell(c,0,0,.5,.18,C.steel); ell(c,.02,.06,.44,.1,C.white); poly(c,[-.4,0,-.75,-.2,-.75,.2],C.steelDark); circ(c,.32,-.04,.045,C.ink); });
L.herring={ w:12,h:10.2, seat:barrel(HR.x,HR.y,HR.l,.5,1.1),
  draw(c,o){ const q=st(o),bul=q.fire?.55*(1-q.f)+.1:.3+.55*q.ch+.05*sin(q.t*(3+q.ch*30))*(1+q.ch),shake=q.charge?.05*q.ch*sin(q.t*55):0;
    // cart
    line(c,[-3.4,-.95,1.9,-.95],.42,C.woodDark); line(c,[-3.4,-1.02,1.9,-1.02],.25,C.wood); poly(c,[-2.6,-1,-1.3,-3.6,.0,-1],C.woodDark); poly(c,[-2.35,-1,-1.3,-3.2,-1.1,-1],C.wood); 
    // smell
    for(let i=0;i<4;i++){ const u=frac(q.t*.45+i*.25),x=-3.5+i*1.05; alpha(c,sin(u*PI)*(.4+.4*q.full),()=>{ c.beginPath(); for(let k=0;k<=8;k++){ const y=-5.6-u*1.7-k*.17,xx=x+.17*sin(k*1.1+q.t*3+i); k?c.lineTo(xx,y):c.moveTo(xx,y); } c.lineWidth=.17; c.lineCap='round'; c.strokeStyle='#9cb83c'; c.stroke(); }); }
    at(c,HR.x+shake,HR.y,-q.a,1,()=>{ c.translate(q.fire?-.4*sin(q.f*PI):0,0);
      // drainpipe
      rect(c,.6,-1.02,HR.l-.6,2.04,C.steel); rect(c,.6,.3,HR.l-.6,.72,C.steelDark); for(const x of [1.7,2.9]) { rect(c,x,-1.13,.22,2.26,C.steelDark); } rrect(c,HR.l-.3,-1.2,.4,2.4,.12,C.steelDark); ell(c,HR.l+.1,0,.24,1,C.ink);
      // the tin, bulging at both ends
      c.beginPath(); c.moveTo(-1.35,-2.15); c.quadraticCurveTo(-1.35-bul*2,0,-1.35,2.15); c.closePath(); c.fillStyle='#e9d48c'; c.fill(); c.beginPath(); c.moveTo(1.25,-2.15); c.quadraticCurveTo(1.25+bul*2,0,1.25,2.15); c.closePath(); c.fillStyle=C.mustardDark; c.fill();
      const b=bul*.35; c.beginPath(); c.moveTo(-1.35,-2.15); c.quadraticCurveTo(0,-2.15-b,1.25,-2.15); c.lineTo(1.25,2.15); c.quadraticCurveTo(0,2.15+b,-1.35,2.15); c.closePath(); c.fillStyle=C.mustard; c.fill(); rect(c,-1.35,1,2.6,1.15,C.mustardDark); rect(c,-1.35,-1.5,2.6,.32,C.red); rect(c,-1.35,1.25,2.6,.32,C.redDark);
      rrect(c,-1.5,-2.28,.26,4.56,.1,C.steel); rrect(c,1.14,-2.28,.26,4.56,.1,C.steelDark);
      at(c,-.07,0,PI/2,1,()=>{ text(c,'SURSTRÖMMING',0,-.62,.29,C.redDark); fish(c,0,.08,0,1.5); });
      if(q.fire){ for(let i=0;i<14;i++){ const v=q.f*(2+2.4*rnd(i)),y=(rnd(i+5)-.5)*2.8*q.f; circ(c,HR.l+v,y,.12+.2*rnd(i+2),i%2?'#c9d46a':'#e6e7a8'); } for(let i=0;i<3;i++) alpha(c,1-q.f*.4,()=>fish(c,HR.l+.4+q.f*(1.8+i*.8),(i-1)*1.5*q.f,q.f*6+i,.8)); for(let i=0;i<4;i++) puff(c,HR.l+.4,(i-1.5)*(.5+q.f),.35+q.f*.5,q.f,'#dbe39a'); }
    });
    for(const x of [-2.7,1]) wheel(c,x,-.72,.72,C.ink,C.steel,0,5);
    // pressure gauge
    line(c,[2.6,0,2.6,-2],.16,C.steelDark); circ(c,2.6,-2.4,.68,C.ink); circ(c,2.6,-2.4,.54,C.white); ring(c,2.6,-2.4,.42,.42,.13,C.red,0,-.6,.5); const g=-PI*1.15+q.full*PI*1.25+.05*sin(q.t*30)*q.full; line(c,[2.6,-2.4,2.6+cos(g)*.4,-2.4+sin(g)*.4],.08,C.ink);
    for(let i=0;i<3;i++){ const a=q.t*(2+i*.6)+i*2; ell(c,-1.4+cos(a)*2.9,-5.2+sin(a*1.7)*.8,.09,.07,C.ink); }
  }};

/* 9 ------------------------------------------------ Volvo 240 sling */
const VR={x:.6,y:-1.1,l:6.2};
L.volvo={ w:17,h:9.4,
  seat(o){ const q=st(o),s=q.fire?lerp(.9,VR.l+.8,easeIn(q.f)):1.3-.4*q.ch; return {...xy(VR.x,VR.y,q.a,s,1.32),rot:-q.a+(q.charge?.02*sin(q.t*50)*q.ch:0)}; },
  draw(c,o){ const q=st(o),s=q.fire?lerp(.9,VR.l,easeIn(q.f)):1.3-.4*q.ch, tip=xy(VR.x,VR.y,q.a,VR.l), sled=xy(VR.x,VR.y,q.a,s,.3), cx=-4.5-(q.fire?1.1*easeIn(q.f):0)+(q.charge?.03*sin(q.t*60)*q.ch:0);
    // quarry rock holding the rail up
    poly(c,[.3,0,1.3,-1.3-sin(q.a)*.5,tip.x*.62,tip.y*.62,tip.x-.35,tip.y+.35,tip.x+.35,tip.y*.45,tip.x+.9,0],C.stone); poly(c,[tip.x-.35,tip.y+.35,tip.x+.35,tip.y*.45,tip.x+.9,0,tip.x-1.1,0,tip.x-.75,tip.y*.45],C.stoneDark); poly(c,[1.3,-1.3-sin(q.a)*.5,tip.x*.62,tip.y*.62,tip.x*.5,tip.y*.25,1.5,-.4],'#cbc5b6');
    // rail
    at(c,VR.x,VR.y,-q.a,1,()=>{ rect(c,-.2,-.05,VR.l+.2,.34,C.woodDark); for(let i=0;i<9;i++) rect(c,i*.7,.05,.2,.42,C.wood); rect(c,-.2,-.16,VR.l+.2,.16,C.steel); });
    // tow rope: car -> pulley at the tip -> sled
    const car=[cx+2.85,-.95]; curve(c,...car,(car[0]+tip.x)/2,(car[1]+tip.y)/2+(q.fire||q.charge?.1:.9),tip.x-.1,tip.y-.75,.1,C.mustard); line(c,[tip.x-.1,tip.y-.75,sled.x,sled.y],.1,C.mustard);
    line(c,[tip.x,tip.y,tip.x-.1,tip.y-.7],.2,C.ink); wheel(c,tip.x-.1,tip.y-.72,.38,C.redDark,C.red,q.fire?q.f*20:0,4);
    const S=xy(VR.x,VR.y,q.a,s); at(c,S.x,S.y,-q.a,1,()=>{ poly(c,[-1,-.38,.85,-.38,1.15,-.75,1.25,-.62,.95,-.14,-1,-.14],C.falu); rect(c,-1,-.42,1.85,.13,C.redDark); });
    // Volvo 240, nose to the left
    at(c,cx,0,0,1,()=>{ const by=q.charge?.03*sin(q.t*50):0; if(q.charge||q.fire) for(let i=0;i<5;i++){ const u=frac(q.t*2+i*.2); puff(c,1.75+u*1.4,-.15-u*.45,.16+u*.34,u,C.stone); }
      c.translate(0,by); const V='#d8c27a',VD='#b89d54';
      poly(c,[-2.75,-.45,-2.8,-1.25,-1.25,-1.35,-.62,-2.12,1.9,-2.12,2.62,-1.35,2.75,-1.28,2.75,-.45],V); rect(c,-2.78,-.86,5.53,.42,VD);
      poly(c,[-1.02,-1.36,-.5,-1.97,.22,-1.97,.22,-1.36],'#35505f'); poly(c,[.34,-1.36,.34,-1.97,1.2,-1.97,1.2,-1.36],'#35505f'); poly(c,[1.32,-1.36,1.32,-1.97,1.8,-1.97,2.35,-1.36],'#35505f'); poly(c,[-.5,-1.97,-.25,-1.97,-.7,-1.36,-1.02,-1.36],'#6f97a5');
      circ(c,-.18,-1.6,.2,C.peach); rrect(c,-.4,-1.84,.4,.12,.05,C.ink); // driver with cap
      rect(c,-2.95,-.68,.32,.22,C.ink); rect(c,2.62,-.68,.32,.22,C.ink); rect(c,-2.6,-.9,5.2,.06,C.ink); rect(c,-2.86,-1.17,.16,.3,C.white); rect(c,2.62,-1.2,.16,.36,C.red); line(c,[-2.8,-1.2,-2.8,-.9],.05,C.ink); rect(c,.26,-1.32,.05,.8,VD); rect(c,.45,-1.2,.22,.06,C.ink); text(c,'TURBO',1.55,-1.09,.26,C.redDark);
      line(c,[-.4,-2.2,1.7,-2.2],.07,C.ink); rrect(c,.2,-2.5,1.1,.28,.06,C.wood);
      const sp=q.fire?-q.f*18:q.charge?-q.t*14*q.ch:0; for(const x of [-1.75,1.7]){ c.beginPath(); c.arc(x,-.45,.55,PI,0); c.fillStyle=C.ink; c.fill(); circ(c,x,-.42,.44,C.ink); circ(c,x,-.42,.25,C.steel); for(let i=0;i<5;i++) circ(c,x+cos(sp+i*TAU/5)*.15,-.42+sin(sp+i*TAU/5)*.15,.045,C.ink); } });
  }};

/* 10 ----------------------------------------------- carrier catapult */
const JT={x:-3.2,y:-2.5,l:9.2};
L.jet={ w:17,h:13.6,
  seat(o){ const q=st(o),s=q.fire?lerp(1.1,JT.l+.7,easeIn(q.f)):1.5-.4*q.ch; return {...xy(JT.x,JT.y,q.a,s,1.4),rot:-q.a}; },
  draw(c,o){ const q=st(o),s=q.fire?lerp(1.1,JT.l,easeIn(q.f)):1.5-.4*q.ch,tip=xy(JT.x,JT.y,q.a,JT.l);
    // island tower
    rect(c,-7.1,-5.6,2.3,3.4,C.grey); rect(c,-5.5,-5.6,.7,3.4,C.greyDark); rect(c,-7.5,-6.5,3.1,1,C.grey); rect(c,-5.2,-6.5,.8,1,C.greyDark); rect(c,-7.35,-6.25,2.8,.42,'#a9e0e6'); for(let i=0;i<4;i++) rect(c,-6.8+i*.65,-6.25,.1,.42,C.greyDark); text(c,'31',-6.35,-4.4,1.05,C.white); line(c,[-6,-6.5,-6,-8.4],.14,C.greyDark); line(c,[-6.6,-7.6,-5.4,-7.6],.1,C.greyDark); at(c,-6,-8.4,0,1,()=>ell(c,0,0,Math.abs(cos(q.t*2))*.75+.1,.2,C.steel));
    // hull
    poly(c,[-7.9,-2.35,5.9,-2.35,4.6,0,-7.2,0],C.greyDark); poly(c,[-7.9,-2.35,5.9,-2.35,5.5,-1.65,-7.65,-1.65],C.grey); rect(c,-7,-.45,11.85,.45,C.redDark); for(let i=0;i<7;i++) circ(c,-6.2+i*1.5,-1.1,.17,C.ink); rrect(c,-8.1,-2.6,14.2,.3,.08,C.inkSoft);
    // jump ramp
    const m=xy(JT.x,JT.y,q.a,JT.l*.6); line(c,[m.x,-2.4,m.x,m.y],.5,C.steelDark); line(c,[m.x-.13,-2.4,m.x-.13,m.y],.2,C.steel); const m2=xy(JT.x,JT.y,q.a,JT.l*.88); line(c,[Math.min(m2.x,4.6)-1,-2.4,m2.x,m2.y],.32,C.steelDark);
    at(c,JT.x,JT.y,-q.a,1,()=>{ poly(c,[-.3,0,JT.l,0,JT.l-.3,.55,.2,.55],C.greyDark); rect(c,-.3,-.14,JT.l+.3,.2,C.inkSoft); for(let i=0;i<8;i++) poly(c,[.5+i*1.1,.12,.95+i*1.1,.12,.75+i*1.1,.46,.3+i*1.1,.46],C.mustard); for(let i=0;i<6;i++) circ(c,1+i*1.5,-.12,.09,(q.fire&&q.f*6>i)||frac(q.t*1.2)*6>>0===i?C.white:C.glow);
      // steam leaking from the track
      const n=q.fire?9:4; for(let i=0;i<n;i++){ const u=frac(q.t*(.8+q.full)+i/n),x=q.fire?s*(i/n):.3+i*.55; puff(c,x,-.2-u*1.1,.14+u*(.25+.3*q.full),1-(1-u)*(.35+.65*q.full)); }
      // shuttle cradle
      at(c,s,0,0,1,()=>{ poly(c,[-1.05,-.45,.95,-.45,1.3,-.14,-1.05,-.14],C.red); poly(c,[-1.05,-.45,-1.5,-1.35,-1.25,-1.4,-.75,-.45],C.redDark); rect(c,-1.05,-.24,2.3,.1,C.redDark); if(q.fire) for(let i=0;i<3;i++) line(c,[-1.6,-.6-i*.5,-3-.4*(i%2),-.6-i*.5],.1,C.white); }); });
    // blast deflector
    poly(c,[-4,-2.6,-4.9,-4.6,-4.6,-4.7,-3.6,-2.6],C.steelDark); 
    // marshaller with two paddles
    at(c,6.2,0,0,1,()=>{ const w=q.fire?-.2:q.charge?-1.5+.5*sin(q.t*12):-.6+.5*sin(q.t*3); person(c,0,2.4,C.mustard,C.ink); rect(c,-.33,-1.55,.66,.14,C.white); c.beginPath(); c.arc(0,-2.2,.29,PI,0); c.fillStyle=C.mustard; c.fill(); circ(c,-.26,-2.13,.1,C.ink); circ(c,.26,-2.13,.1,C.ink); for(const d of [-1,1]){ const a=d<0?PI-w:w, ex=d*.28+cos(a)*.75,ey=-1.65+sin(a)*.75; line(c,[d*.28,-1.65,ex,ey],.19,C.mustard); ell(c,ex+cos(a)*.35,ey+sin(a)*.35,.33,.24,C.red,a); } });
  }};

/* turret base shared by the big guns */
const turret=(c,x,y,r,col,dk,acc)=>{ poly(c,[x-r*1.75,0,x-r*1.35,-r*.55,x+r*1.35,-r*.55,x+r*1.75,0],dk); poly(c,[x-r*1.75,0,x-r*1.35,-r*.55,x+r*.6,-r*.55,x+r*.75,0],col); rect(c,x-r*1.35,-r*.62,r*2.7,r*.13,acc); poly(c,[x-r*.85,-r*.6,x-r*.55,y,x+r*.55,y,x+r*.85,-r*.6],col); poly(c,[x+r*.15,-r*.6,x+r*.1,y,x+r*.55,y,x+r*.85,-r*.6],dk); };

/* 11 ----------------------------------------------- coilgun */
const CO={x:-2.6,y:-3,l:7.6};
L.coil={ w:15.5,h:12.4, seat:barrel(CO.x,CO.y,CO.l,.4,1),
  draw(c,o){ const q=st(o),CU='#d07a3e',CD='#9c5427',CL='#f0a868';
    // cable drum: eleven kilometres of it
    circ(c,-6,-1.5,1.5,C.woodDark); circ(c,-6.1,-1.5,1.32,C.wood); for(let i=0;i<4;i++) ring(c,-6.1,-1.5,1.05-i*.22,1.05-i*.22,.14,i%2?CU:CD); text(c,'11 km',-6.1,-1.5,.42,C.white); curve(c,-4.9,-.7,-4,.1,CO.x-1,-1.2,.17,CU);
    turret(c,CO.x,CO.y,1.55,C.teal,C.tealDark,C.mustard);
    at(c,CO.x,CO.y,-q.a,1,()=>{ rrect(c,-1.8,-.85,2.2,1.7,.3,C.teal); rrect(c,-1.8,.1,2.2,.75,.25,C.tealDark); rrect(c,-1.95,-.55,.4,1.1,.12,C.ink); alpha(c,.38,()=>rect(c,.3,-.92,CO.l-.3,1.84,'#d9f5ff')); line(c,[.3,-.95,CO.l,-.95],.1,C.steel); line(c,[.3,.95,CO.l,.95],.14,C.steelDark);
      for(let i=0;i<6;i++){ const x=.9+i*1.16,on=q.fire?clamp(1-Math.abs(q.f*7-i-.6)/1.5):q.charge?clamp(q.ch*6-i)*(.75+.25*sin(q.t*25+i)):.12+.1*sin(q.t*2-i), w=.72;
        if(on>.05) alpha(c,on*.45,()=>ell(c,x+w/2,0,.95,2,C.glow)); rrect(c,x,-1.42,w,2.84,.14,CU); rrect(c,x,.35,w,1.07,.14,CD); for(let k=0;k<3;k++) line(c,[x+.12+k*.23,-1.34,x+.12+k*.23,1.34],.06,k===0?CL:CD,'butt'); if(on>.4) alpha(c,on*.42,()=>rrect(c,x,-1.42,w,2.84,.14,C.glow)); rect(c,x+.12,-1.66,w-.24,.2,on>.4?C.glow:C.ink); }
      rrect(c,CO.l-.12,-1.12,.3,2.24,.1,C.mustard); if(q.charge&&q.ch>.5) for(let i=0;i<3;i++) bolt(c,CO.l,-1,CO.l+.1,1,Math.floor(q.t*20)+i*31,.06,C.glow,.5); if(q.fire) { flash(c,CO.l,2.2,q.f,[C.glow,C.white,C.white]); for(let i=0;i<2;i++) alpha(c,1-q.f,()=>ring(c,CO.l+q.f*(1+i),0,.3+q.f*.4,1+q.f*1.6,.12,C.glow)); } });
    circ(c,CO.x,CO.y,.42,C.ink); circ(c,CO.x,CO.y,.2,C.mustard);
    // capacitors
    for(let i=0;i<3;i++){ const x=.6+i*1.05; rrect(c,x,-1.7,.85,1.7,.15,C.steel); rrect(c,x+.5,-1.7,.35,1.7,.12,C.steelDark); rect(c,x+.14,-1.45+(1-q.full)*1.1,.2,.1+q.full*1.1,q.full>.8?C.red:C.glow); line(c,[x+.42,-1.7,x+.42,-1.95],.14,CD); } curve(c,1,-2,2.4,-2.5,3.1,-1.95,.09,CU);
  }};

/* 12 ----------------------------------------------- railgun */
const RG={x:-3,y:-3.3,l:9};
L.railgun={ w:17,h:14, seat:barrel(RG.x,RG.y,RG.l,.5,1),
  draw(c,o){ const q=st(o),S=Math.floor(q.t*18);
    // pylon and power lines: all the electricity in Malmö
    line(c,[-7.6,0,-6.9,-6.2],.13,C.greyDark); line(c,[-6.1,0,-6.8,-6.2],.13,C.greyDark); for(let i=0;i<4;i++) line(c,[-7.5+i*.17,-1-i*1.35,-6.35-i*.1,-2.2-i*1.2],.07,C.greyDark); for(const y of [-5.7,-4.6]){ line(c,[-7.9,y,-5.8,y],.12,C.greyDark); for(const x of [-7.8,-5.9]) circ(c,x,y+.2,.13,C.redDark); } curve(c,-5.9,-5.4,-4.7,-3.6,RG.x-1.4,-3.6,.09,C.ink); curve(c,-5.9,-4.3,-4.7,-2.5,RG.x-1.4,-3,.09,C.ink);
    turret(c,RG.x,RG.y,1.9,C.greyDark,C.inkSoft,C.mustard); for(let i=0;i<5;i++) poly(c,[RG.x-2.4+i*1.05,-.95,RG.x-1.95+i*1.05,-.95,RG.x-2.2+i*1.05,-.25,RG.x-2.65+i*1.05,-.25],i%2?C.inkSoft:C.mustard);
    at(c,RG.x,RG.y,-q.a,1,()=>{ const r=q.fire?-.5*sin(q.f*PI):0; c.translate(r,0);
      if(q.full>.02){ alpha(c,.3*q.full,()=>rect(c,.5,-1,RG.l-.5,2,'#5fc8ff')); } 
      poly(c,[-2.1,-1.3,1.2,-1.55,1.6,-.6,1.6,.6,1.2,1.55,-2.1,1.3],C.grey); poly(c,[-2.1,.25,1.6,.25,1.6,.6,1.2,1.55,-2.1,1.3],C.greyDark); for(let i=0;i<4;i++) rrect(c,-1.7+i*.62,-.85,.36,1.25,.1,q.full*4>i+.3?'#7fdcff':C.ink); poly(c,[-2.1,-.9,-2.7,-.6,-2.7,.6,-2.1,.9],C.ink);
      for(const s of [-1,1]){ poly(c,[1,s*1.02,RG.l,s*1.02,RG.l+.5,s*1.2,RG.l,s*1.6,1,s*1.78],s<0?C.steel:C.steelDark); rect(c,1,s<0?-1.12:1.02,RG.l-1,.1,q.full>.1?'#9fe8ff':C.ink); for(let i=0;i<5;i++) rect(c,2+i*1.4,s<0?-1.9:1.1,.3,.8,C.inkSoft); }
      const n=q.fire?5:Math.round(q.ch*5)+(q.t%1<.12?1:0); for(let i=0;i<n;i++){ const x=q.fire?1.5+q.f*(RG.l-2)+i*.25:1.8+rnd(S+i*3)*(RG.l-2.3); bolt(c,x,-1.02,x+.3*(rnd(S+i)-.5),1.02,S*3+i*11,.14,'#7fdcff',.4); bolt(c,x,-1.02,x+.3*(rnd(S+i)-.5),1.02,S*3+i*11,.055,C.white,.4); }
      if(q.fire){ flash(c,RG.l+.2,3.4,q.f,['#5fc8ff','#d6f6ff',C.white]); alpha(c,.8*(1-q.f),()=>line(c,[1.5,0,RG.l+3,0],.4,C.white)); } });
    circ(c,RG.x,RG.y,.62,C.ink); circ(c,RG.x,RG.y,.36,C.mustard); circ(c,RG.x,RG.y,.16,C.ink);
    spruce(c,5.6,1.9); at(c,4.2,0,0,1,()=>{ rrect(c,-.85,-1.7,1.7,1.7,.1,C.falu); rect(c,.45,-1.7,.4,1.7,C.faluDark); poly(c,[-1,-1.65,0,-2.4,1,-1.65],C.ink); poly(c,[-.1,-1.4,-.4,-.75,-.12,-.75,-.25,-.2,.25,-.95,-.02,-.95,.15,-1.4],C.mustard); });
  }};

/* 13 ----------------------------------------------- supersonic railgun */
const SR={x:-3.4,y:-3.5,l:10};
L.srailgun={ w:19,h:15.4, seat:barrel(SR.x,SR.y,SR.l,.5,1.1),
  draw(c,o){ const q=st(o),S=Math.floor(q.t*20),O='#ec6a2c',OD='#b94a1a';
    // cryo spheres
    for(const x of [-7.4,-5.9]){ line(c,[x-.5,0,x-.3,-1],.13,C.steelDark); line(c,[x+.5,0,x+.3,-1],.13,C.steelDark); circ(c,x,-1.5,.85,'#ccd6d8'); circ(c,x-.08,-1.58,.72,C.white); rect(c,x-.8,-1.58,1.6,.17,O); const u=frac(q.t*.5+x); puff(c,x+.1,-2.4-u*.9,.13+u*.25,u); } curve(c,-5.9,-2.3,-5,-3.6,SR.x-1.2,SR.y+.3,.2,C.steelDark);
    turret(c,SR.x,SR.y,2,C.white,'#cfd6d6',O); 
    at(c,SR.x,SR.y,-q.a,1,()=>{ c.translate(q.fire?-.6*sin(q.f*PI):0,0);
      poly(c,[-1.2,-1,-3.1,-2.7,-2.4,-2.7,.7,-1.3],O); poly(c,[-1.2,1,-2.9,2.05,-2.3,2.05,.7,1.3],OD);
      if(q.full>.02) alpha(c,.5*q.full,()=>poly(c,[-2.6,-.7,-4.4-.4*sin(q.t*40),0,-2.6,.7],C.mustard)); rrect(c,-2.8,-.95,.8,1.9,.2,C.ink);
      // needle barrel
      poly(c,[-2.3,-1.5,1.6,-1.6,SR.l,-1.12,SR.l,1.12,1.6,1.6,-2.3,1.5],C.white); poly(c,[-2.3,.35,SR.l,.3,SR.l,1.12,1.6,1.6,-2.3,1.5],'#c5ced0'); poly(c,[-2.3,-1.5,-.6,-1.54,.9,1.57,-2.3,1.5],O); poly(c,[-2.3,.35,.3,.35,.9,1.57,-2.3,1.5],OD);
      rrect(c,1.7,-.36,SR.l-2.6,.72,.36,C.ink); if(q.fire||q.full>0) alpha(c,Math.max(q.full*.9,.1),()=>rrect(c,1.8,-.24,(SR.l-2.8)*(q.fire?1:q.ch),.48,.24,O)); if(q.full>.5) alpha(c,q.full*.8,()=>rrect(c,1.95,-.08,(SR.l-3.1)*(q.fire?1:q.ch),.16,.08,'#fff0c0'));
      for(let i=0;i<4;i++){ const x=2.6+i*1.75; rrect(c,x,-1.72+i*.1,.42,3.44-i*.2,.12,C.inkSoft); rect(c,x+.1,-1.72+i*.1,.1,3.44-i*.2,q.full*4>i+.5?C.mustard:C.greyDark); }
      text(c,'MACH 9',3.69,-.8,.28,O); rrect(c,SR.l-.25,-1.34,.5,2.68,.16,O); rrect(c,SR.l-.25,.4,.5,.94,.16,OD); ell(c,SR.l+.26,0,.2,.98,C.ink);
      if(q.fire){ for(let i=0;i<4;i++){ const k=clamp(q.f*1.5-i*.13); if(k>0) alpha(c,1-k*.75,()=>{ const x=SR.l+k*(3.4-i*.55),h=k*(2.9-i*.45); line(c,[x-h*.8,-h,x,0,x-h*.8,h],.17,i%2?O:C.white); }); } flash(c,SR.l+.2,2.8,q.f,[O,C.mustard,C.white]); }
      if(q.charge) for(let i=0;i<3;i++){ const u=frac(q.t*2.5+i/3); alpha(c,q.ch*u,()=>ring(c,SR.l+1.6-u*1.3,0,.3*(1-u)+.12,1.5-u*.6,.09,C.white)); } });
    circ(c,SR.x,SR.y,.7,C.ink); circ(c,SR.x,SR.y,.45,O); circ(c,SR.x,SR.y,.2,C.white);
    // ear-defended engineer, because of the bang
    at(c,5.8,0,0,1,()=>{ person(c,0,2.3,C.white,C.inkSoft); line(c,[-.3,-1.5,-.52,-1.95,-.26,-2.1],.17,C.white); line(c,[.3,-1.5,.52,-1.95,.26,-2.1],.17,C.white); circ(c,-.26,-2.05,.13,C.red); circ(c,.26,-2.05,.13,C.red); ring(c,0,-2.05,.29,.3,.07,C.ink,0,PI,TAU); });
  }};

/* 14 ----------------------------------------------- fusion */
const FU={x:-2,y:-4.7,l:7.2};
L.fusion={ w:18,h:14, seat:barrel(FU.x,FU.y,FU.l,.4,1),
  draw(c,o){ const q=st(o),pu=1+.05*sin(q.t*5)+.13*q.full+(q.fire?-.25*q.f:0), T='#aab2b5',TD='#7d868b';
    glow(c,FU.x,FU.y,3.9+1.1*q.full+.15*sin(q.t*4),'#ffb63a',.55+.35*q.full);
    // cradle
    poly(c,[-6.2,0,-5.2,-1,1.2,-1,2.2,0],C.ink); poly(c,[-6.2,0,-5.2,-1,-1,-1,-.8,0],C.inkSoft); for(const d of [-1,1]){ line(c,[FU.x+d*2.4,-.9,FU.x+d*3.1,-3.4,FU.x+d*2.5,-4.6],.5,d<0?C.inkSoft:C.ink); } rect(c,-5.2,-1.12,6.4,.18,C.mustard);
    // sun
    circ(c,FU.x,FU.y,2.15*pu,'#f08a24'); circ(c,FU.x,FU.y,1.9*pu,'#ffb63a'); circ(c,FU.x-.1,FU.y-.1,1.45*pu,'#ffd95e'); circ(c,FU.x-.2,FU.y-.25,.85*pu,'#fff6c9');
    for(let i=0;i<4;i++){ const a=q.t*.7+i*1.57,r=1.95*pu; at(c,FU.x+cos(a)*r,FU.y+sin(a)*r,a+PI/2,1,()=>ring(c,0,0,.42,.45+.15*sin(q.t*3+i),.15,'#ff7a2a',0,PI,TAU)); }
    // small smug face on the sun
    circ(c,FU.x-.5,FU.y+.05,.11,'#a4481a'); circ(c,FU.x+.35,FU.y+.05,.11,'#a4481a'); ring(c,FU.x-.08,FU.y+.2,.26,.2,.09,'#a4481a',0,.3,PI-.3);
    at(c,FU.x,FU.y,-q.a,1,()=>{ 
      // nozzle
      if(q.full>.02) alpha(c,.6*q.full,()=>rect(c,2,-.6,FU.l-2,1.2,'#ffd95e'));
      poly(c,[1.9,-1.75,3.2,-1.15,FU.l,-1.2,FU.l,-.78,3.1,-.72,2.15,-1.1],C.white); poly(c,[1.9,1.75,3.2,1.15,FU.l,1.2,FU.l,.78,3.1,.72,2.15,1.1],C.steelDark); for(let i=0;i<3;i++){ const x=3.4+i*1.25,on=q.fire?clamp(1-Math.abs(q.f*4-i-.5)):q.ch; rrect(c,x,-1.55,.62,3.1,.18,C.red); rrect(c,x,.35,.62,1.2,.16,C.redDark); rect(c,x+.22,-1.55,.16,3.1,on>.4?'#fff6c9':C.mustardDark); } rrect(c,FU.l-.2,-1.4,.42,2.8,.14,C.mustard);
      // magnet rings
      for(const a of [-1.05,1.05]) { ring(c,0,0,2.55,.85,.36,C.steelDark,a); ring(c,0,0,2.55,.85,.15,C.steel,a); }
      if(q.fire){ flash(c,FU.l+.2,3.7,q.f,['#ff7a2a','#ffd95e',C.white]); alpha(c,1-q.f,()=>line(c,[2,0,FU.l+3,0],.9,'#fff6c9')); }
      if(q.charge) for(let i=0;i<5;i++){ const u=frac(q.t*1.8+i/5); alpha(c,q.ch,()=>circ(c,lerp(FU.l+1,2,u),sin(i*2.6)*.6*(1-u),.13,'#fff6c9')); } });
    // gaffer tape
    const tape=(x,y,r,l)=>at(c,x,y,r,1,()=>{ poly(c,[-l,-.24,l,-.24,l-.1,-.08,l+.04,.08,l-.06,.24,-l,.24,-l+.1,.05,-l-.05,-.1],T); rect(c,-l+.05,.06,l*2-.1,.17,TD); }); tape(FU.x-1.9,FU.y+1.5,.75,.85); tape(FU.x-1.7,FU.y+1.6,-.7,.75); tape(FU.x+1.2,FU.y+2,-.4,.85); tape(FU.x-1.2,FU.y-1.95,-.5,.8);
    // the roll, left where someone will need it again
    circ(c,3.6,-.6,.6,TD); circ(c,3.52,-.62,.56,T); circ(c,3.52,-.62,.27,C.wood); circ(c,3.52,-.62,.2,C.ink); poly(c,[3.5,-.08,4.6,-.08,4.7,0,3.5,0],T);
    at(c,-7.4,0,0,1,()=>{ line(c,[0,0,0,-2],.13,C.woodDark); poly(c,[-.95,-1.6,0,-3.2,.95,-1.6],C.mustard); poly(c,[-.62,-1.8,0,-2.85,.62,-1.8],C.ink); circ(c,0,-2.12,.2,C.mustard); for(let i=0;i<6;i++) line(c,[cos(i*TAU/6)*.27,-2.12+sin(i*TAU/6)*.27,cos(i*TAU/6)*.36,-2.12+sin(i*TAU/6)*.36],.06,C.mustard); });
  }};

/* 15 ----------------------------------------------- orbital sling */
const OR={x:-.6,y:-7.3,r:4.7};
const orbA=q=>{ const rel=PI/2+q.a; return q.fire?lerp(rel+TAU+.6,rel,q.f*.45+.55*easeIn(q.f)):lerp(PI*1.32,rel+.6,smooth(q.ch)); };
L.orbital={ w:17,h:17,
  seat(o){ const q=st(o),a=orbA(q),R=OR.r+.95; return {x:OR.x+cos(a)*R,y:OR.y-sin(a)*R,rot:-(a-PI/2)*(q.fire?1:smooth(Math.min(1,q.ch*1.5)))}; },
  draw(c,o){ const q=st(o),a=orbA(q);
    // the cable to space and the station on top
    alpha(c,.75,()=>line(c,[OR.x,OR.y,OR.x+2.6,-14.6],.1,C.white)); for(let i=0;i<3;i++){ const u=frac(q.t*.35+i/3); circ(c,OR.x+2.6*u,lerp(OR.y,-14.6,u),.14,C.glow); }
    at(c,OR.x+2.75,-15.1,.18+.04*sin(q.t),1,()=>{ for(const d of [-1,1]){ poly(c,[d*.8,-.5,d*2.5,-.5,d*2.5,.35,d*.8,.35],C.seaDark); for(let i=1;i<3;i++) line(c,[d*(.8+i*.57),-.5,d*(.8+i*.57),.35],.05,C.sky); line(c,[d*.8,-.07,d*2.5,-.07],.05,C.sky); } circ(c,0,0,.9,C.stoneDark); circ(c,-.08,-.06,.82,C.white); rect(c,-.86,.02,1.6,.2,C.red); circ(c,-.1,-.32,.23,'#8fd6e6'); line(c,[0,-.8,.1,-1.35],.06,C.steelDark); circ(c,.1,-1.35,.1,frac(q.t)<.5?C.red:C.redDark); });
    // tower
    poly(c,[OR.x-2.3,0,OR.x-.45,OR.y,OR.x+.45,OR.y,OR.x+2.3,0,OR.x+1.6,0,OR.x,-5.4,OR.x-1.6,0],C.white); poly(c,[OR.x+.1,OR.y,OR.x+.45,OR.y,OR.x+2.3,0,OR.x+1.6,0,OR.x+.1,-5.1],C.stone); for(const [y,w] of [[-1.2,1.82],[-2.7,1.45],[-4.2,1.1]]) { line(c,[OR.x-w,y,OR.x+w,y],.26,C.red); } line(c,[OR.x-1.75,-1.2,OR.x+1.38,-2.7,OR.x-1.05,-4.2],.1,C.stoneDark); 
    poly(c,[OR.x-3.6,0,OR.x-3.1,-.55,OR.x+3.1,-.55,OR.x+3.6,0],C.inkSoft); poly(c,[OR.x+1.4,0,OR.x+1.2,-.55,OR.x+3.1,-.55,OR.x+3.6,0],C.ink);
    // motion rings
    const sp=q.fire?1:q.ch; if(sp>.05){ alpha(c,.2+.4*sp,()=>{ for(let i=0;i<3;i++) ring(c,OR.x,OR.y,OR.r+.95-i*.45,OR.r+.95-i*.45,.13-i*.02,i%2?C.glow:C.white,0,-a-(.5+sp*1.8)+i*.1,-a-.22); }); alpha(c,.13*sp,()=>circ(c,OR.x,OR.y,OR.r,C.glow)); }
    // lasso + counterweight
    at(c,OR.x,OR.y,-a,1,()=>{ line(c,[0,-.1,OR.r-.1,-.35],.09,C.steelDark); line(c,[0,.1,OR.r-.1,.35],.09,C.steel); line(c,[0,0,-2,0],.22,C.steelDark); circ(c,-2.25,0,.62,C.mustardDark); circ(c,-2.3,0,.52,C.mustard); 
      c.beginPath(); c.arc(OR.r+.95,0,1.22,PI*.6,PI*1.4); c.lineWidth=.3; c.lineCap='round'; c.strokeStyle=C.mustard; c.stroke(); circ(c,OR.r-.26,0,.26,C.red); });
    circ(c,OR.x,OR.y,.95,C.ink); circ(c,OR.x,OR.y,.72,C.teal); circ(c,OR.x,OR.y,.3,C.white); for(let i=0;i<6;i++) circ(c,OR.x+cos(i*TAU/6-a)*.53,OR.y+sin(i*TAU/6-a)*.53,.09,C.white);
    if(q.fire&&q.f>.75){ const k=(q.f-.75)*4,x=OR.x+cos(a)*(OR.r+.95),y=OR.y-sin(a)*(OR.r+.95); alpha(c,1-k*.7,()=>ring(c,x,y,.9+k*1.2,.9+k*1.2,.16,C.white)); }
    circ(c,OR.x,-1.2,.42,C.ink); circ(c,OR.x,-1.2,.3,q.full>.9?C.red:C.glow);
  }};

/* 16 ----------------------------------------------- antimatter cannon */
const AM={x:-2.6,y:-4.4,l:8.6};
const antiHam=(c,t,mad)=>{ const P='#4b2d9e',L='#8b6be8',b=.05*sin(t*4); ell(c,0,.3+b,.78,.62,P); circ(c,-.42,-.72+b,.25,P); circ(c,.38,-.75+b,.23,P); circ(c,-.42,-.7+b,.13,'#58e0c4'); circ(c,.38,-.73+b,.12,'#58e0c4'); ell(c,0,-.2+b,.7,.58,P); ell(c,.0,.42+b,.42,.35,L); ell(c,-.02,.08+b,.45,.28,L); for(const x of [-.26,.24]){ ell(c,x,-.24+b,.17,.2,C.glow); ell(c,x,-.22+b,.06,.15,'#1a0f3d'); } line(c,[-.46,-.52+b,-.1,-.4+b],.08,'#1a0f3d'); line(c,[.44,-.52+b,.08,-.4+b],.08,'#1a0f3d'); if(mad){ ell(c,-.02,.16+b,.2,.12,'#1a0f3d'); } else ring(c,-.02,.16+b,.16,.1,.05,'#1a0f3d',0,PI,TAU); rrect(c,-.08,.04+b,.06,.1,.01,C.white); rrect(c,.0,.04+b,.06,.1,.01,C.white); };
L.antimatter={ w:19.5,h:15, seat:barrel(AM.x,AM.y,AM.l,.45,1.1),
  draw(c,o){ const q=st(o),S=Math.floor(q.t*16),D='#2a1c57',M='#49329a',V=C.plasmaHot;
    // containment jar with the anti-hamster
    const jx=-7.55,jy=-2.6; glow(c,jx,jy,2.6+.4*q.full,C.plasma,.6+.3*q.full); rrect(c,jx-1.45,-.75,2.9,.75,.12,D); rrect(c,jx+.6,-.75,.85,.75,.12,'#1a1038'); alpha(c,.35,()=>rrect(c,jx-1.2,-4.5,2.4,3.8,.9,'#cbb8ff')); at(c,jx,jy+(q.charge?.07*sin(q.t*40)*q.ch:0),0,1,()=>antiHam(c,q.t,q.full>.3)); for(const [a0,a1] of [[-4.1,-1.5]]) line(c,[jx-.95,a0+.4,jx-.95,a1],.13,'#ffffff99'); rrect(c,jx-1.35,-4.85,2.7,.55,.18,M); rrect(c,jx-1.35,-.95,2.7,.3,.1,V); text(c,'RÖR EJ',jx,-.38,.42,C.mustard); curve(c,jx+.4,-4.9,-4.6,-6.4,AM.x-1.2,AM.y-.2,.32,M); curve(c,jx+.4,-4.9,-4.6,-6.4,AM.x-1.2,AM.y-.2,.1,V);
    turret(c,AM.x,AM.y,2.2,M,D,V);
    at(c,AM.x,AM.y,-q.a,1,()=>{ c.translate(q.fire?-.6*sin(q.f*PI):0,0);
      // split barrel: matter above, antimatter below
      poly(c,[-2.6,-1.5,1.5,-1.9,AM.l,-1.45,AM.l+.6,-1.05,AM.l,-.95,1.3,-.95,.6,0,-2.9,0],C.white); poly(c,[-2.6,1.5,1.5,1.9,AM.l,1.45,AM.l+.6,1.05,AM.l,.95,1.3,.95,.6,0,-2.9,0],D); poly(c,[-2.6,-1.5,1.5,-1.9,AM.l,-1.45,AM.l,-1.3,1.5,-1.62,-2.6,-1.25],C.mustard); poly(c,[-2.6,1.5,1.5,1.9,AM.l,1.45,AM.l,1.3,1.5,1.62,-2.6,1.25],V);
      for(let i=0;i<4;i++){ const x=2.3+i*1.6; rrect(c,x,-1.98+i*.08,.55,1.12-i*.08,.12,C.mustardDark); rrect(c,x,.86,.55,1.12-i*.08,.12,C.plasma); }
      circ(c,-.6,0,1.45,C.ink); c.beginPath(); c.arc(-.6,0,1.18,PI,0); c.fillStyle=C.mustard; c.fill(); c.beginPath(); c.arc(-.6,0,1.18,0,PI); c.fillStyle=C.plasma; c.fill(); at(c,-.6,0,q.t*(1.5+q.full*9),1,()=>{ circ(c,-.59,0,.59,C.mustard); circ(c,.59,0,.59,C.plasma); circ(c,-.59,0,.2,C.plasma); circ(c,.59,0,.2,C.mustard); });
      // beams meeting in the gap
      const k=q.full; if(k>.03){ alpha(c,.35*k,()=>rect(c,1,-.93,AM.l-1,1.86,V)); for(let i=0;i<4;i++){ const y=(i-1.5)*.42; c.beginPath(); for(let x=1.2;x<=AM.l;x+=.35){ const yy=y*.4+.45*sin(x*2.1-q.t*18+i*1.6)*k; x<1.3?c.moveTo(x,yy):c.lineTo(x,yy); } c.lineWidth=.1; c.strokeStyle=i%2?C.mustard:'#d6c6ff'; c.stroke(); } }
      if(q.fire){ glow(c,AM.l+.6,0,3.6*sin(q.f*PI),V,.9); flash(c,AM.l+.3,3.4,q.f,[C.plasma,C.mustard,C.white]); for(let i=0;i<6;i++) bolt(c,AM.l+.3,0,AM.l+.3+cos(i*1.05)*3.2*q.f,sin(i*1.05)*3.4*q.f,S+i*9,.12,i%2?'#d6c6ff':C.white,.5); alpha(c,1-q.f*.7,()=>ring(c,AM.l+.4,0,3*q.f,3*q.f,.2,C.white)); } });
    circ(c,3.7,-.55,.55,C.mustard); rect(c,3.5,-.55,.4,.55,C.mustardDark); at(c,4.9,0,0,1,()=>{ for(const [x,y] of [[-.4,0],[.45,0],[0,-.62]]) rrect(c,x-.4,y-.6,.8,.58,.08,y?C.redDark:C.red); });
  }};

/* 17 ----------------------------------------------- wormhole gun */
const WH={x:-2.7,y:-4.6,l:8.2};
const vortex=(c,x,rx,ry,t,k)=>{ const col=['#1a0f3d','#33217a','#5a3fd0',C.plasmaHot,'#ffc4e4']; ell(c,x,0,rx*1.18,ry*1.18,C.plasma); ell(c,x,0,rx*1.05,ry*1.05,'#1a0f3d'); for(let i=0;i<5;i++){ const s=1-frac(i/5+t*.5*(1+k)); alpha(c,Math.min(1,(1-s)*3+.15),()=>ring(c,x,0,rx*s,ry*s,.13*s+.03,[C.glow,C.plasmaHot,'#a58cff'][i%3],0,t*3+i,t*3+i+4.6)); } };
L.wormhole={ w:19,h:15.5, seat(o){ const q=st(o); return {...barrel(WH.x,WH.y,WH.l,.5,1.2)(o),rot:-q.a+(q.charge?.12*sin(q.t*9)*q.ch:0)}; },
  draw(c,o){ const q=st(o),W='#e9e3f7',WD='#b7acd6';
    // bent geometry on the ground
    alpha(c,.55,()=>{ for(let i=0;i<9;i++){ const x=-8+i*2; c.beginPath(); c.moveTo(x,0); c.quadraticCurveTo(lerp(x,WH.x,.6),-.8-.25*sin(q.t*2+i),WH.x+(x-WH.x)*.25,-1.7); c.lineWidth=.08; c.strokeStyle=C.plasma; c.stroke(); } for(let j=0;j<3;j++) ring(c,WH.x,0,6.4-j*2,.7+j*.35,.08,C.plasma,0,PI,TAU); });
    // rude ruler, tied in a knot
    c.beginPath(); c.moveTo(4,0); c.bezierCurveTo(4.2,-3.4,7.5,-3.2,6.2,-1.3); c.bezierCurveTo(5.4,-.3,4.4,-2.2,8,-2.6); c.lineWidth=.42; c.lineCap='butt'; c.strokeStyle=C.mustard; c.stroke(); c.setLineDash([.06,.24]); c.lineWidth=.42; c.strokeStyle=C.ink; c.stroke(); c.setLineDash([]);
    turret(c,WH.x,WH.y,2.2,W,WD,C.plasmaHot);
    at(c,WH.x,WH.y,-q.a,1,()=>{ c.translate(q.fire?-.5*sin(q.f*PI):0,0); const k=q.full;
      // bubbly raygun body
      poly(c,[-1.8,-.9,-3.2,-2.3,-2.4,-2.5,.2,-1.6],C.plasmaHot); poly(c,[-1.8,.9,-3.2,2.1,-2.4,2.3,.2,1.6],'#b93a80'); ell(c,-.5,0,2.5,1.85,W); c.beginPath(); c.ellipse(-.5,0,2.5,1.85,0,.1,PI-.1); c.fillStyle=WD; c.fill(); circ(c,-.6,0,1.15,C.ink); at(c,-.6,0,0,1,()=>vortex(c,0,.95,.95,q.t,k));
      poly(c,[1.6,-1.05,WH.l-2.2,-.7,WH.l,-2,WH.l,2,WH.l-2.2,.7,1.6,1.05],W); poly(c,[1.6,.3,WH.l-2.2,.2,WH.l,.6,WH.l,2,WH.l-2.2,.7,1.6,1.05],WD);
      for(let i=0;i<4;i++){ const x=2.2+i*.95,b=.25*k*sin(q.t*14-i*1.3); ell(c,x,0,.26,1.5-i*.12+b,i%2?C.plasma:C.plasmaHot); ell(c,x+.05,0,.12,1.3-i*.12+b,i%2?'#a58cff':'#ffb0d8'); }
      const R=2.15+.25*k+(q.fire?.9*sin(q.f*PI):0); glow(c,WH.l,0,R*1.45,C.plasma,.35+.4*k); vortex(c,WH.l,R*.46,R,q.t*1.3,k*2); 
      if(q.fire){ for(let i=0;i<4;i++){ const u=clamp(q.f*1.3-i*.12); if(u>0) alpha(c,1-u*.8,()=>ring(c,WH.l+u*3.6,0,R*.4*(1-u*.5),R*(1-u*.45),.18,[C.glow,C.plasmaHot,C.white,'#a58cff'][i])); } alpha(c,sin(q.f*PI),()=>star(c,WH.l+.3,0,2.4,C.white,4,.16,q.f*2)); }
      if(q.charge) for(let i=0;i<8;i++){ const u=frac(q.t*1.5+i/8),a=i*2.4+u*4,r=(1-u)*3*q.ch+.2; circ(c,WH.l+.3+cos(a)*r*.5,sin(a)*r,.11,i%2?C.glow:'#ffc4e4'); } });
    for(let i=0;i<4;i++){ const a=q.t*.6+i*TAU/4; at(c,WH.x+cos(a)*4.6,WH.y-1+sin(a)*2.6,a*2,1,()=>[()=>rrect(c,-.25,-.25,.5,.5,.05,C.teal),()=>poly(c,[-.3,.25,0,-.3,.3,.25],C.mustard),()=>circ(c,0,0,.26,C.red),()=>ring(c,0,0,.25,.25,.12,C.white)][i]()); }
  }};

/* 18 ----------------------------------------------- the Hand, Ascended */
const HA={x:-.8,y:-1.1,l:5.6};
const bigA=q=>q.fire?lerp(PI*.8,q.a*.45+.8,easeOut(q.f)*.6+q.f*.4):lerp(PI*.5,PI*.8,smooth(q.ch))+.02*sin(q.t*1.5);
const HC='#37298f',HL='#5a45c9',HE='#a996ff';
// one tapered finger: base, bend, tip
const finger=(c,p,w)=>{ curve(c,...p,w+.3,HE); curve(c,...p,w,HL); curve(c,p[0],p[1]+w*.2,p[2],p[3]+w*.22,p[4]-.12,p[5]+w*.2,w*.45,'#4c39b2'); };
L.bighand={ w:20,h:15,
  seat(o){ const q=st(o),a=bigA(q),k=q.fire?easeIn(q.f):0; return {...xy(HA.x,HA.y,a,HA.l+1.35+k*1.2,-.15-k*1.1),rot:q.fire?lerp(-.5,-q.a,q.f):lerp(0,-.5,q.ch)}; },
  draw(c,o){ const q=st(o),a=bigA(q),H=xy(HA.x,HA.y,a,HA.l+1.8);
    c.save(); c.beginPath(); c.rect(-20,-30,40,30); c.clip();
    glow(c,H.x,H.y,5.6+.7*q.full+.25*sin(q.t*2),HE,.75+.25*q.full);
    for(let i=0;i<9;i++){ const b=i*TAU/9+q.t*.25,rr=4.7+.4*(i%2); star(c,H.x+cos(b)*rr,H.y+sin(b)*rr*.85,.24+.09*sin(q.t*4+i),i%3?C.white:C.mustard,4,.3); }
    if(q.fire) for(let i=0;i<5;i++) alpha(c,.75*(1-q.f*.6),()=>ring(c,HA.x,HA.y,HA.l+.4+i*.95,HA.l+.4+i*.95,.4-.05*i,[C.glow,C.plasmaHot,HE,C.white,C.mustard][i],0,-PI*.8,Math.max(-PI*.8+.01,-a-.2)));
    at(c,HA.x,HA.y,-a,1,()=>{ const L0=HA.l,f=q.fire?q.f:0,cl=.12*q.ch, wv=i=>.06*sin(q.t*2+i);
      // four fingers fanned behind him, flicking towards the shot
      const F=[[-1.35,-2.3,3.3],[-.5,-1,4.2],[.42,.25,4.35],[1.3,1.45,3.6]];
      F.forEach(([y0,y1,l],i)=>finger(c,[L0+1.2,y0,L0+l*.62,lerp(y0,y1,.6)-cl,L0+l-f*.5,y1+wv(i)+f*1.7-cl*2],1.02));
      const arm=(g,col)=>{ c.beginPath(); c.moveTo(-.4,-1.75-g); c.bezierCurveTo(2,-2-g,3.4,-1.2-g,L0-.7,-1.35-g); c.bezierCurveTo(L0,-1.9-g,L0+1.6,-2.1-g,L0+2+g,-1.6); c.lineTo(L0+2+g,1.5); c.bezierCurveTo(L0+1.6,2.1+g,L0,1.9+g,L0-.7,1.35+g); c.bezierCurveTo(3.4,1.2+g,2,2+g,-.4,1.75+g); c.closePath(); c.fillStyle=col; c.fill(); };
      arm(.15,HE); arm(0,HC); c.save(); c.beginPath(); c.rect(-1,-3,L0+3.2,2.55); c.clip(); arm(-.02,HL); c.restore();
      ell(c,L0+.75,.1,1.35,1.4,'#241a68');
      // a galaxy in the palm, stars in the arm
      at(c,L0+.75,.1,q.t*.6,1,()=>{ for(let i=0;i<4;i++) ring(c,0,0,.3+i*.3,.24+i*.27,.1,[C.white,C.glow,C.plasmaHot,HE][i],0,i*1.4,i*1.4+3.6); });
      for(let i=0;i<20;i++){ const x=2.5+rnd(i)*3.2,y=(rnd(i+20)-.5)*2.3; circ(c,x,y,.055+.06*rnd(i+3)+.03*sin(q.t*3+i*2),i%4?C.white:C.mustard); } curve(c,2.6,.8,3.9,.1,5.2,.8,.16,C.plasmaHot); curve(c,2.8,1.1,4,.5,5,1.05,.09,C.glow);
      // the yellow raincoat cuff: it was that kid all along
      poly(c,[-1,-2.05,2.1,-2.15,2.2,2.15,-1,2.05],'#f4c430'); poly(c,[-1,.45,2.15,.4,2.2,2.15,-1,2.05],'#d59f1d'); rrect(c,1.75,-2.4,.7,4.8,.28,'#f4c430'); rrect(c,1.75,.4,.7,2,.28,'#d59f1d'); circ(c,1.15,-1.1,.24,C.ink);
    });
    for(const [x,y,rr,cl] of [[-3.9,-.5,1.1,'#cfc4f2'],[2.3,-.55,1.15,'#cfc4f2'],[-2.4,-.75,1.25,C.white],[.8,-.8,1.25,C.white],[-.9,-.5,1.2,C.white],[3.5,-.35,.72,C.white],[-5,-.35,.72,C.white]]) circ(c,x+.08*sin(q.t+x),y,rr*.95,cl);
    rrect(c,-5.6,-.5,9.8,.5,.2,C.white); c.restore();
    if(q.fire&&q.f>.6){ const e=L.bighand.seat(o),k=(q.f-.6)/.4; alpha(c,1-k*.5,()=>{ star(c,e.x,e.y,3.6*k,C.white,8,.3,k); ring(c,e.x,e.y,3*k,3*k,.2,C.glow); }); }
  },
  front(c,o){ const q=st(o),f=q.fire?q.f:0,L0=HA.l; at(c,HA.x,HA.y,-bigA(q),1,()=>finger(c,[L0-.2,1.55,L0+.5,3+f*.5,L0+1.45+f*.6,2.15+f*1.1],1)); }};

export const H={st,at,alpha,ring,curve,star,glow,rnd,bolt,puff,wheel,xy,flash,barrel,turret,lerp,frac,clamp,easeOut,easeIn,smooth};
export default L;
