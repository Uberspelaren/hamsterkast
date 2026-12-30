// Hampus, his gliders, his boosters, and the shop icons.
import {WINGS2,BOOST2} from './galaxy.js';
import { C, poly, rect, rrect, circ, ell, line, text } from './kit.js';

const F = { fur:'#eea23c', dark:'#cf7c27', light:'#f9c266', cream:'#fff1d6', creamDark:'#f0d3a4', pink:'#f39a8f', pinkDark:'#dd7168', eye:'#241a1c', mouth:'#7d2430' };
const TAU = Math.PI*2, sin = Math.sin, cos = Math.cos;
const frac = v => v-Math.floor(v);
const at = (c,x,y,r,s,fn) => { c.save(); c.translate(x,y); if(r)c.rotate(r); if(s!==1)c.scale(s,s); fn(); c.restore(); };
const alpha = (c,a,fn) => { c.save(); c.globalAlpha*=a; fn(); c.restore(); };
function curve(c,x0,y0,cx,cy,x1,y1,w,col){ c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo(cx,cy,x1,y1); c.lineWidth=w; c.lineCap='round'; c.strokeStyle=col; c.stroke(); }
function star(c,x,y,r,fill,n=5,inner=.45,rot=-Math.PI/2){ const p=[]; for(let i=0;i<n*2;i++){const q=i%2?r*inner:r,a=rot+i*Math.PI/n;p.push(x+cos(a)*q,y+sin(a)*q);} poly(c,p,fill); }
function ring(c,x,y,rx,ry,w,col,rot=0){ c.beginPath(); c.ellipse(x,y,rx,ry,rot,0,TAU); c.lineWidth=w; c.strokeStyle=col; c.stroke(); }
// teardrop flame pointing to -x from (x,y)
function flame(c,x,y,len,wid,col){ if(len<=0)return; c.beginPath(); c.moveTo(x,y-wid); c.quadraticCurveTo(x-len*.45,y-wid*1.25,x-len,y); c.quadraticCurveTo(x-len*.45,y+wid*1.25,x,y+wid); c.closePath(); c.fillStyle=col; c.fill(); }

/* ---------------------------------------------------------------- gliders */
// Drawn in Hampus' frame: he is at the origin, the wing lives above him.
const G = {
  none(){},
  bag(c,t){
    const w=.07*sin(t*9);
    line(c,[.42,-.75,.95,-1.75],.07,C.stone); line(c,[.42,-.75,-.75,-1.75],.07,C.stone);
    c.beginPath(); c.moveTo(-1,-1.55); c.bezierCurveTo(-1.95+w,-2.2,-1.75,-3.35-w,-.7,-3.4); c.bezierCurveTo(.1,-3.6+w,1.1,-3.55,1.55,-3); c.bezierCurveTo(2-w,-2.45,1.6,-1.95,1.2,-1.55);
    c.quadraticCurveTo(.7,-1.95,.1,-1.65); c.quadraticCurveTo(-.5,-1.95,-1,-1.55); c.fillStyle=C.white; c.fill();
    c.beginPath(); c.moveTo(1.55,-3); c.bezierCurveTo(2-w,-2.45,1.6,-1.95,1.2,-1.55); c.quadraticCurveTo(1,-1.72,.78,-1.76); c.quadraticCurveTo(1.35,-2.3,1.1,-3.34); c.closePath(); c.fillStyle='#dccfb4'; c.fill();
    line(c,[-1.15,-2.95,-1.02,-2.05],.05,'#dccfb4');
    at(c,.02,-2.55,-.05,1,()=>{ rrect(c,-1,-.36,1.95,.72,.12,C.red); text(c,'SINGAN',-.02,.03,.38,C.white); });
  },
  umbrella(c,t){
    const f=.06*sin(t*11);
    line(c,[.42,-.45,.0,-2.35],.11,C.woodDark); curve(c,.42,-.5,.5,-.1,.75,-.38,.13,C.woodDark);
    // blown inside out: a bowl with ribs sticking up
    const P=[-2.35,-3.1+f,-1.35,-3.5,-.1,-3.62,1.2,-3.45,2.3,-2.95-f], cols=[C.red,C.white,C.red,C.white];
    ell(c,0,-3.2,2.15,.36,C.redDark,.03);
    for(let i=0;i<4;i++){ const x0=P[i*2],y0=P[i*2+1]+.35,x1=P[i*2+2],y1=P[i*2+3]+.35;
      c.beginPath(); c.moveTo(0,-1.95); c.quadraticCurveTo(x0*.85,-2.1,x0,y0); c.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+.32,x1,y1); c.quadraticCurveTo(x1*.85,-2.1,0,-1.95); c.fillStyle=i===3?'#e3d5b8':cols[i]; c.fill(); }
    for(let i=0;i<5;i++) line(c,[P[i*2],P[i*2+1]+.4,P[i*2]*1.04,P[i*2+1]+.05],.06,C.ink);
    circ(c,0,-1.95,.13,C.ink);
  },
  kite(c,t){
    const f=.12*sin(t*5);
    line(c,[.4,-.7,.55,-2.2],.045,C.ink); 
    curve(c,-2.3,-2,-3,-1.5+f*2,-2.75,-.7,.05,C.ink); 
    [[-2.72,-1.5,C.teal],[-2.86,-1.05,C.mustard],[-2.75,-.6,C.red]].forEach(([x,y,col],i)=>at(c,x+f*(.6-i*.1),y,.3+f*2,1,()=>{poly(c,[0,0,-.27,-.16,-.27,.16],col);poly(c,[0,0,.27,-.16,.27,.16],col);}));
    const a=[2.6,-3.1],b=[.75,-3.65],d=[-2.3,-2],e=[1,-1.75],m=[.88,-2.72];
    poly(c,[...a,...b,...m],C.mustard); poly(c,[...b,...d,...m],C.red); poly(c,[...d,...e,...m],C.tealDark); poly(c,[...e,...a,...m],C.mustardDark);
    circ(c,.35,-2.95,.13,C.white); circ(c,.4,-2.93,.07,C.ink);
    line(c,[...a,...d],.06,C.woodDark); line(c,[...b,...e],.06,C.woodDark);
  },
  paper(c,t){
    const f=.05*sin(t*7);
    poly(c,[2.9,-1.55,-2.6,-3.3+f,-1.9,-1.75],C.white);
    poly(c,[2.9,-1.55,-1.9,-1.75,-1.5,-.95],'#b4c1c5');
    poly(c,[2.9,-1.55,-1.5,-.95,-2.7,-1.35-f,-1.9,-1.75],'#d3dcda');
    // the unread newsletter
    at(c,-1.75,-2.62,.265,1,()=>{ rrect(c,-.35,-.12,1.5,.2,.03,C.teal); for(let i=0;i<3;i++)rect(c,-.2,.17+i*.16,1.75+i*.12,.07,C.stone); rrect(c,1.7,.13,.42,.36,.03,C.red); });
    line(c,[-1.9,-1.75,2.9,-1.55],.04,C.stone);
  },
  wingsuit(c,t){
    const f=.07*sin(t*16);
    poly(c,[.75,-.55,.2,-2.35-f,-1.55,-1.75+f,-2.1,-.35],C.tealDark);
    poly(c,[.75,-.35,-.05,-2.05-f,-1.4,-1.5+f,-1.9,-.1],C.teal);
    poly(c,[.42,-1.05,.1,-1.72-f*.8,-1.45,-1.2+f,-1.6,-.72],C.mustard);
    c.beginPath(); c.moveTo(.5,.3); c.lineTo(.15,1.75+f); c.quadraticCurveTo(-.6,1.2,-1.6,1.45-f); c.lineTo(-2,.2); c.fillStyle=C.tealDark; c.fill();
    c.beginPath(); c.moveTo(-1.1,.05); c.lineTo(-2.55,-.42+f); c.quadraticCurveTo(-2.2,0,-2.5,.62-f); c.lineTo(-1.1,.5); c.fillStyle=C.teal; c.fill();
  },
  hang(c,t){
    const f=.05*sin(t*8);
    line(c,[-.2,-2.3,1.1,-.78],.08,C.steelDark); line(c,[-.2,-2.3,-.75,-.6],.06,C.steelDark);
    poly(c,[3,-2.35,-.3,-3.7,-2.85,-2.75+f,-1.7,-2.55,-2.1,-2.05],C.mustard);
    poly(c,[1.9,-2.8,-.3,-3.7,-1.3,-3.34,1.1,-2.53],C.red);
    poly(c,[1.1,-2.53,-1.3,-3.34,-2.1,-3.03+f*.6,.3,-2.4],C.white);
    poly(c,[3,-2.35,-2.1,-2.05,-1.7,-2.55],C.mustardDark);
    line(c,[3,-2.35,-2,-2.18],.09,C.ink);
    line(c,[.72,-.78,1.3,-.78],.1,C.ink);
    // cup holder, with cup
    ring(c,1.62,-.86,.2,.07,.06,C.ink); line(c,[1.3,-.78,1.42,-.84],.06,C.ink); poly(c,[1.42,-1.2,1.82,-1.2,1.76,-.68,1.48,-.68],C.white); poly(c,[1.66,-1.2,1.82,-1.2,1.76,-.68,1.65,-.68],'#dccfb4'); rect(c,1.38,-1.28,.48,.1,C.redDark);
  },
  jetwing(c,t){
    for(const [x,y] of [[-1.15,-1.2],[-.85,-2.25]]){ const l=.75+.16*sin(t*40+x*9); flame(c,x-.55,y,l,.17,'#5fc8ff'); flame(c,x-.55,y,l*.55,.09,C.white); }
    poly(c,[.95,-1.05,-.6,-3.2,-1.35,-3.3,-1.55,-1.05],'#26313c');
    poly(c,[.95,-1.05,-.6,-3.2,-.75,-3.22,-.3,-1.05],'#3d4c5a');
    for(let i=0;i<4;i++) line(c,[-1.4,-1.35-i*.45,-.9,-1.18-i*.5],.05,'#51606d');
    poly(c,[1.15,-.72,.75,-1.12,-1.65,-1.22,-1.85,-.62],'#1b242d');
    line(c,[.95,-1.05,-.6,-3.2],.09,C.red);
    for(const [x,y] of [[-1.15,-1.2],[-.85,-2.25]]){ rrect(c,x-.6,y-.23,1.25,.46,.2,C.steel); rrect(c,x-.6,y+.02,1.25,.21,.1,C.steelDark); rect(c,x-.65,y-.17,.14,.34,C.ink); circ(c,x+.5,y,.13,C.ink); }
    rrect(c,-.72,-1.78,.42,.42,.05,C.red); rect(c,-.56,-1.73,.1,.32,C.white); rect(c,-.67,-1.62,.32,.1,C.white);
  },
  solar(c,t){
    line(c,[0,-.7,-.2,-2.6],.07,C.steelDark); line(c,[.35,-.7,2.6,-1.8],.035,C.steel); line(c,[-.35,-.7,-2.9,-2.05],.035,C.steel);
    const A=[-2.95,-2.05],B=[-2,-4.2],D=[2.9,-3.8],E=[2.55,-1.75], q=(u,v)=>{const x=(A[0]*(1-u)+E[0]*u)*(1-v)+(B[0]*(1-u)+D[0]*u)*v,y=(A[1]*(1-u)+E[1]*u)*(1-v)+(B[1]*(1-u)+D[1]*u)*v+sin(u*Math.PI)*-.25;return[x,y];};
    for(let i=0;i<5;i++)for(let j=0;j<3;j++){ const s=.5+.5*sin(t*2.2-i*.9-j*.6), col=s>.8?'#fff3b8':(i+j)%2?'#f3bd45':'#e0982b'; poly(c,[...q(i/5+.008,j/3+.012),...q((i+1)/5-.008,j/3+.012),...q((i+1)/5-.008,(j+1)/3-.012),...q(i/5+.008,(j+1)/3-.012)],col); }
    line(c,[...A,...D],.05,C.steelDark); line(c,[...B,...E],.05,C.steelDark); circ(c,...q(.5,.5),.2,C.white); circ(c,...q(.5,.5),.11,C.steelDark);
  },
  aurora(c,t){
    const cols=['#7a5cff','#4bd6c4','#8ff7a8','#d6ffe0'];
    for(let side=0;side<2;side++) for(let k=0;k<4;k++){
      const L=3.1-k*.5, w=.16*sin(t*2.6+k*.8+side);
      alpha(c,side?.62:.36,()=>{
        const sx=side?0:.75; c.beginPath(); c.moveTo(sx+.35,-.6); c.bezierCurveTo(sx+.55-k*.06,-1.8,sx+.3-k*.25,-L-.55+w,sx-1.1-k*.18+(side?0:.8),-L-.85+w);
        for(let i=0;i<4;i++){ const u=(i+1)/4, px=sx-1.1-k*.18+(side?0:.8)-u*(1.25-k*.2), py=-L-.85+w+u*(L*.78); c.quadraticCurveTo(px-.55,py-.5+.12*sin(t*4+i+k),px+.12,py); }
        c.quadraticCurveTo(-1,-.7,-.5,-.5); c.closePath(); c.fillStyle=cols[k]; c.fill(); });
    }
    for(let i=0;i<5;i++){ const a=i*1.9; star(c,-1.2+cos(a)*1.25,-2.4+sin(a*1.7)*1,.1+.05*sin(t*5+i),C.white,4,.3); }
  },
};
Object.assign(G,WINGS2);
const HOLD = { bag:[.42,-.85], umbrella:[.38,-.72], kite:[.4,-.8], hang:[.98,-.8], paper:[.7,-.95] };

/* ---------------------------------------------------------------- boosters */
// Local frame: origin = strap point on his back, exhaust to -x. b = 0..1 thrust.
const B = {
  none(){},
  soda(c,t,b){
    if(b>0){ for(let i=0;i<11;i++){ const u=frac(t*2.6+i*.31), y=sin(i*2.4)*.55*u; circ(c,-1.05-u*2.3*b,y,(.13+.24*u)*(.5+.5*b),i%3?'#f3dcc0':C.white); } flame(c,-.95,0,1.6*b,.2,'#e9c9a4'); }
    rrect(c,-.62,-.36,1.3,.72,.26,'#6b3423'); rrect(c,-.62,.02,1.3,.34,.16,'#4b2318'); poly(c,[-.5,-.33,-.92,-.14,-.92,.14,-.5,.33],'#6b3423'); rect(c,-1.03,-.15,.14,.3,C.white);
    rect(c,-.28,-.37,.62,.74,C.red); rect(c,-.28,.1,.62,.27,C.redDark); curve(c,-.24,.12,.02,-.3,.3,-.05,.12,C.white); rect(c,-.5,-.26,.95,.07,'#9a5a3f');
  },
  firework(c,t,b){
    line(c,[-1.75,.3,.4,.3],.09,C.wood);
    if(b>0){ flame(c,-.7,-.02,1.5*b+.2*sin(t*45),.22,C.mustard); flame(c,-.7,-.02,.9*b,.12,C.white); for(let i=0;i<8;i++){const u=frac(t*2.2+i*.37);star(c,-.9-u*2.2*b,sin(i*4.1)*u*.85,.17*(1-u*.6),[C.red,C.mustard,C.white,C.pink][i%4],4,.35,t*3+i);} }
    rect(c,-.72,-.34,1.15,.64,C.seaDark); rect(c,-.72,.05,1.15,.25,'#1d5164'); poly(c,[.38,-.48,1.05,-.02,.38,.44],C.red); poly(c,[.38,-.02,1.05,-.02,.38,.44],C.redDark);
    rect(c,-.72,-.34,.13,.64,C.mustard); star(c,-.15,-.05,.24,C.mustard); 
  },
  leaf(c,t,b){
    if(b>0){ for(let i=0;i<4;i++){const u=frac(t*2+i*.25);alpha(c,(1-u)*.7,()=>line(c,[-1.3-u*1.5*b,-.1+(i-1.5)*.22,-1.9-u*1.8*b,-.1+(i-1.5)*.34],.07,C.white));} for(let i=0;i<7;i++){const u=frac(t*1.7+i*.29);ell(c,-1.35-u*2.1*b,-.1+sin(i*2.2+u*5)*.6*u,.17,.09,[C.leaf,C.mustard,C.red,'#d9772c'][i%4],t*8+i);} }
    poly(c,[-.3,-.24,-1.15,-.3,-1.5,-.42,-1.5,.2,-1.15,.1,-.3,.16],C.ink); poly(c,[-1.35,-.36,-1.5,-.42,-1.5,.2,-1.35,.15],C.greyDark);
    circ(c,.12,0,.5,'#e8762c'); c.beginPath(); c.arc(.12,0,.5,-.3,2.6); c.fillStyle='#b9541a'; c.fill(); circ(c,.12,0,.27,C.ink); for(let i=0;i<3;i++){const a=t*(4+b*30)+i*TAU/3;line(c,[.12,0,.12+cos(a)*.21,sin(a)*.21],.05,C.steel);}
    curve(c,-.3,-.42,.0,-.95,.5,-.42,.12,C.ink);
  },
  jetpack(c,t,b){
    for(const y of [-.38,.16]){ if(b>0){const l=1.7*b+.22*sin(t*50+y*20);flame(c,-.72,y,l,.24,'#ea6a2b');flame(c,-.72,y,l*.66,.15,C.mustard);flame(c,-.72,y,l*.35,.08,C.white);} 
      poly(c,[-.42,y-.12,-.8,y-.23,-.8,y+.23,-.42,y+.12],C.ink); rrect(c,-.55,y-.24,1.15,.48,.24,y<0?C.steel:C.steelDark); c.beginPath(); c.arc(.36,y,.24,-Math.PI/2,Math.PI/2); c.fillStyle=y<0?C.red:C.redDark; c.fill(); rect(c,-.3,y-.24,.1,.48,C.mustard); }
    rrect(c,-.1,-.3,.36,.36,.06,C.ink); circ(c,.08,-.12,.09,b>0?C.red:C.glow);
  },
  epa(c,t,b){
    if(b>0){ for(let i=0;i<7;i++){const u=frac(t*1.5+i*.143);alpha(c,.75*(1-u),()=>circ(c,-1.15-u*2*b,-.65-u*.55+sin(i*3)*.12,.16+u*.35,i%2?C.inkSoft:C.greyDark));} for(let i=0;i<3;i++)flame(c,-.95,-.66+i*.17,.8*b+.2*sin(t*40+i*2),.12,i%2?C.mustard:'#ea6a2b'); }
    rrect(c,-.62,-.32,1.35,.72,.08,C.greyDark); rect(c,-.62,.12,1.35,.28,C.inkSoft); rrect(c,-.5,-.56,1.05,.3,.06,C.red); for(let i=0;i<4;i++)rect(c,-.4+i*.25,-.62,.12,.1,C.steel);
    for(let i=0;i<3;i++){curve(c,-.35+i*.28,-.1+i*.03,-.6,-.35+i*.1,-1.05,-.66+i*.17,.12,C.steel);} circ(c,.6,.05,.25,C.ink); circ(c,.6,.05,.13,C.steel); line(c,[.6,.05,.6+cos(t*20)*.1,.05+sin(t*20)*.1],.05,C.red);
    // the mandatory slow-vehicle triangle
    poly(c,[-.95,.5,-.6,-.12,-.25,.5],C.red); poly(c,[-.79,.41,-.6,.07,-.41,.41],'#f7a83a');
  },
  ion(c,t,b){
    if(b>0){ const l=2.6*b; alpha(c,.3,()=>flame(c,-.7,0,l*1.05,.42,'#4aa8ff')); alpha(c,.65,()=>flame(c,-.7,0,l,.24,'#6fd0ff')); flame(c,-.7,0,l*.85,.09,C.white); for(let i=0;i<3;i++){const u=frac(t*2.5+i/3);alpha(c,1-u,()=>ring(c,-.9-u*l*.8,0,.1,.36*(1-u*.5),.06,'#9fe4ff'));} }
    poly(c,[.8,0,.35,-.42,-.45,-.42,-.75,-.27,-.75,.27,-.45,.42,.35,.42],C.white); poly(c,[.8,0,-.75,.05,-.75,.27,-.45,.42,.35,.42],'#c9d4da'); 
    for(let i=0;i<3;i++) rrect(c,-.5+i*.27,-.48,.12,.96,.05,'#3f8fe0'); ell(c,-.75,0,.09,.27,b>0?'#d5f6ff':'#2b5f93'); poly(c,[.1,-.42,-.35,-.85,-.5,-.42],'#3f8fe0');
  },
  nuclear(c,t,b){
    const pul=.5+.5*sin(t*6);
    alpha(c,.18+.12*pul,()=>circ(c,0,-.05,.95+.1*pul,'#8dff5a'));
    if(b>0){ alpha(c,.4,()=>flame(c,-.7,.05,2.7*b,.45,'#5fdc3c')); flame(c,-.7,.05,2*b+.2*sin(t*38),.27,'#a8ff5e'); flame(c,-.7,.05,1.1*b,.13,C.white); for(let i=0;i<5;i++){const u=frac(t*1.9+i*.2);circ(c,-1-u*2*b,.05+sin(i*3.3)*.6*u,.09*(1.3-u),'#d8ff9a');} }
    // tiny cooling tower
    c.beginPath(); c.moveTo(.2,-.4); c.quadraticCurveTo(.36,-.75,.24,-1); c.lineTo(.7,-1); c.quadraticCurveTo(.58,-.75,.78,-.4); c.fillStyle=C.stone; c.fill(); rect(c,.24,-1,.46,.09,C.red); const s=frac(t*.7); alpha(c,.8*(1-s),()=>circ(c,.45-s*.35,-1.15-s*.3,.14+s*.12,C.white));
    rrect(c,-.72,-.45,1.5,.95,.2,C.mustard); rrect(c,-.72,.15,1.5,.35,.16,C.mustardDark); rect(c,-.84,-.3,.16,.66,C.ink); circ(c,.05,.02,.36,C.ink); for(let i=0;i<3;i++){c.beginPath();c.moveTo(.05,.02);c.arc(.05,.02,.3,i*TAU/3-Math.PI/2-.5,i*TAU/3-Math.PI/2+.5);c.fillStyle=C.mustard;c.fill();} circ(c,.05,.02,.09,C.ink); circ(c,.05,.02,.06,C.mustard);
  },
  warp(c,t,b){
    if(b>0){ for(let i=0;i<5;i++){const u=frac(t*1.8+i*.2);alpha(c,(1-u)*.9,()=>ring(c,-.8-u*2.3*b,0,.12+u*.18,.3+u*.75,.09,i%2?C.plasma:C.plasmaHot));} alpha(c,.5,()=>flame(c,-.6,0,2.4*b,.4,C.plasma)); flame(c,-.6,0,2.1*b,.15,'#ffd3f0'); }
    for(const y of [-.52,.36]){ rrect(c,-.95,y-.15,1.8,.3,.15,y<0?'#dfe4ef':'#a9b0c8'); rect(c,-.75,y-.05,1.1,.09,C.plasmaHot); circ(c,.75,y,.14,'#ff4f7b'); }
    poly(c,[-.3,-.42,.2,-.42,.38,.28,-.1,.28],C.inkSoft); alpha(c,.35,()=>circ(c,.05,-.05,.5+.06*sin(t*8),C.plasma)); circ(c,.05,-.05,.3,C.plasma); circ(c,.02,-.09,.17,'#e6d6ff'); ring(c,.05,-.05,.46,.14,.06,C.plasmaHot,t*2);
  },
};

Object.assign(B,BOOST2);
/* ---------------------------------------------------------------- Hampus */
function paw(c,x,y,r=.13,a=0){ circ(c,x,y,r,F.pink); for(let i=-1;i<2;i++) circ(c,x+cos(a+i*.65)*r*.95,y+sin(a+i*.65)*r*.95,r*.42,F.pink); }
function limb(c,x0,y0,x1,y1,w,col){ line(c,[x0,y0,x1,y1],w,col); paw(c,x1,y1,w*.42,Math.atan2(y1-y0,x1-x0)); }
function foot(c,x,y,r,s=1){ at(c,x,y,r,s,()=>{ ell(c,.05,0,.27,.13,F.pink); for(let i=0;i<3;i++) circ(c,.26,-.08+i*.08,.065,F.pink); ell(c,-.02,.03,.13,.06,F.pinkDark); }); }

function eyes(c,mood,t,blink){
  const E=[[.0,-.1,.175,.215],[.52,-.1,.15,.205]];
  if(mood==='happy'){ for(const [x,y,w] of E){ c.beginPath(); c.arc(x,y+.08,w*.95,Math.PI*1.08,Math.PI*1.92); c.lineWidth=.085; c.lineCap='round'; c.strokeStyle=F.eye; c.stroke(); } return; }
  if(mood==='sleep'||blink){ for(const [x,y,w] of E){ c.beginPath(); c.arc(x,y-.02,w*.9,Math.PI*.1,Math.PI*.9); c.lineWidth=.075; c.lineCap='round'; c.strokeStyle=F.eye; c.stroke(); } return; }
  if(mood==='dizzy'){ for(const [x,y,w,h] of E){ ell(c,x,y,w*1.12,h*1.05,C.white); c.beginPath(); for(let i=0;i<=22;i++){const a=i*.62+t*5,r=w*.98*i/22; i?c.lineTo(x+cos(a)*r,y+sin(a)*r):c.moveTo(x,y);} c.lineWidth=.045; c.strokeStyle=F.eye; c.stroke(); } return; }
  if(mood==='scared'){ for(const [x,y,w,h] of E){ ell(c,x,y-.05,w*1.3,h*1.28,C.white); circ(c,x+.04+.012*sin(t*37),y-.02,w*.52,F.eye); circ(c,x,y-.07,w*.2,C.white); } line(c,[-.22,-.36,.06,-.47],.06,F.dark); line(c,[.72,-.35,.52,-.47],.06,F.dark); return; }
  for(const [x,y,w,h] of E){ ell(c,x,y,w,h,F.eye); ell(c,x+.01,y+h*.55,w*.6,h*.26,'#6d3f22'); circ(c,x-w*.28,y-h*.38,w*.42,C.white); circ(c,x+w*.38,y+h*.3,w*.17,C.white); }
  if(mood==='dive'){ poly(c,[-.26,-.42,.2,-.21,.2,-.42],F.fur); poly(c,[.74,-.4,.36,-.2,.36,-.42],F.fur); line(c,[-.2,-.36,.16,-.21],.075,F.dark); line(c,[.72,-.35,.4,-.21],.075,F.dark); }
}
function mouth(c,mood,t){
  const x=.3,y=.13; 
  if(mood==='fly'||mood==='happy'){ const w=mood==='happy'?.23:.2,h=mood==='happy'?.3:.25; c.beginPath(); c.moveTo(x-w,y+.02); c.quadraticCurveTo(x,y+.09,x+w,y+.02); c.quadraticCurveTo(x+w*.9,y+h,x,y+h+.02); c.quadraticCurveTo(x-w*.9,y+h,x-w,y+.02); c.fillStyle=F.mouth; c.fill(); ell(c,x,y+h-.045,w*.5,.06,F.pink); rrect(c,x-.075,y+.045,.07,.11,.02,C.white); rrect(c,x+.005,y+.045,.07,.11,.02,C.white); return; }
  if(mood==='scared'){ ell(c,x,y+.19,.17,.19+.02*sin(t*30),F.mouth); ell(c,x,y+.29,.1,.07,F.pink); rrect(c,x-.07,y+.01,.065,.09,.02,C.white); rrect(c,x+.005,y+.01,.065,.09,.02,C.white); return; }
  if(mood==='dizzy'){ c.beginPath(); c.moveTo(x-.2,y+.1); for(let i=1;i<=4;i++)c.lineTo(x-.2+i*.1,y+.1+(i%2?-.04:.04)); c.lineWidth=.05; c.strokeStyle=F.mouth; c.lineCap='round'; c.stroke(); rrect(c,x+.02,y+.1,.14,.22,.07,F.pinkDark); return; }
  if(mood==='dive'){ rrect(c,x-.17,y+.07,.34,.13,.05,C.white); line(c,[x-.15,y+.135,x+.15,y+.135],.02,F.mouth); line(c,[x,y+.08,x,y+.19],.02,F.mouth); return; }
  curve(c,x,y,x-.05,y+.17,x-.2,y+.07,.05,F.mouth); curve(c,x,y,x+.05,y+.17,x+.2,y+.07,.05,F.mouth);
  if(mood!=='sleep'){ rrect(c,x-.066,y+.09,.062,.12,.02,C.white); rrect(c,x+.004,y+.09,.062,.12,.02,C.white); }
}
function helmetBack(c,h){ if(h===3){ rrect(c,-.62,.42,1.4,.3,.14,C.steelDark); } }
function helmetFront(c,h,t){
  if(h===1){ // tin hat
    c.beginPath(); c.arc(.1,-.4,.52,Math.PI,0); c.closePath(); c.fillStyle='#7f8f78'; c.fill(); c.beginPath(); c.moveTo(.1,-.92); c.arc(.1,-.4,.52,-Math.PI/2,0); c.lineTo(.3,-.4); c.closePath(); c.fillStyle='#657560'; c.fill(); ell(c,.1,-.4,.78,.13,'#8f9f88',-.04); ell(c,-.12,-.72,.1,.05,'#b5c2ac',-.5);
    line(c,[-.5,-.36,-.4,.3],.045,C.woodDark);
  } else if(h===2){ // racing helmet, goggles up
    c.beginPath(); c.moveTo(-.6,-.02); c.bezierCurveTo(-.78,-.85,-.1,-.98,.18,-.96); c.bezierCurveTo(.6,-.94,.82,-.65,.78,-.36); c.quadraticCurveTo(.25,-.5,-.25,-.32); c.quadraticCurveTo(-.32,-.1,-.36,.06); c.closePath(); c.fillStyle=C.red; c.fill();
    c.beginPath(); c.moveTo(.18,-.96); c.bezierCurveTo(.6,-.94,.82,-.65,.78,-.36); c.quadraticCurveTo(.65,-.4,.5,-.41); c.quadraticCurveTo(.52,-.8,.18,-.96); c.fillStyle=C.redDark; c.fill();
    c.beginPath(); c.moveTo(-.02,-.94); c.quadraticCurveTo(.12,-.7,.1,-.42); c.lineTo(.34,-.43); c.quadraticCurveTo(.36,-.75,.2,-.96); c.closePath(); c.fillStyle=C.white; c.fill();
    line(c,[-.5,-.5,.75,-.56],.1,C.ink); for(const x of [-.02,.46]){ ell(c,x,-.57,.21,.16,C.ink); ell(c,x,-.57,.15,.11,'#8fd6e6'); line(c,[x-.07,-.54,x,-.63],.035,C.white); }
    circ(c,-.45,-.03,.1,C.ink);
  } else if(h>=3){ // space bubble
    alpha(c,.12,()=>circ(c,.12,-.14,.93,'#bfeaff')); ring(c,.12,-.14,.93,.93,.06,'#e8fbff'); c.beginPath(); c.arc(.12,-.14,.77,Math.PI*1.05,Math.PI*1.4); c.lineWidth=.1; c.lineCap='round'; c.strokeStyle='#ffffffcc'; c.stroke(); circ(c,-.12,-.86,.05,C.white);
    rrect(c,-.6,.58,1.42,.2,.1,C.white); rrect(c,.2,.58,.62,.2,.1,C.steel); rect(c,-.1,.62,.24,.12,C.red); line(c,[-.55,-.75,-.75,-1.12],.05,C.steelDark); circ(c,-.75,-1.14,.09,C.red);
  }
}
function head(c,pose,t,o){
  const h=o.helmet||0, fast=pose==='fly'||pose==='dive', wob=fast?.05*sin(t*22):0, back=pose==='dive'?-.75:pose==='fly'?-.35:pose==='scared'?-.2:0;
  // ears
  const ear=(x,y,s,r)=>at(c,x,y,r+wob,s,()=>{ ell(c,0,-.16,.23,.26,F.dark); ell(c,-.015,-.15,.2,.235,F.fur); ell(c,.02,-.13,.13,.165,F.pink); });
  helmetBack(c,h);
  if(h!==2){ ear(.5,-.52,.92,.35+back*.8); ear(-.32,-.46,1.08,-.35+back); }
  // skull + big soft cheeks
  const puff=fast?.05*sin(t*26):.012*sin(t*3), cheekBack=pose==='fly'?-.08:0;
  ell(c,.12,-.1,.69,.6,F.fur);
  c.beginPath(); c.ellipse(.12,-.1,.69,.6,0,-1.1,.7); c.fillStyle=F.fur; c.fill();
  ell(c,-.02,-.46,.32,.17,F.light,-.32);
  if(h!==1&&h!==2){ curve(c,.14,-.62,.12,-.8,-.02+wob*2,-.86,.1,F.fur); curve(c,.2,-.64,.24,-.8,.17+wob*2,-.92,.1,F.fur); curve(c,.26,-.63,.36,-.74,.36+wob*2,-.82,.08,F.fur); }
  // white face mask
  ell(c,.66,.2,.25+puff,.25,F.creamDark); ell(c,-.16+cheekBack,.22,.38+puff,.32-puff*.4,F.cream); ell(c,.32,.16,.36,.27,F.cream); ell(c,.62,.19,.22+puff,.23,F.cream);
  ell(c,.27,-.3,.075,.2,F.cream,-.04);
  // blush
  ell(c,-.27+cheekBack,.2,.14,.09,'#f7b3a0'); ell(c,.73,.17,.09,.075,'#f7b3a0');
  eyes(c,pose,t,o.blink);
  mouth(c,pose,t);
  // nose
  c.beginPath(); c.moveTo(.2,.03); c.quadraticCurveTo(.3,-.035,.41,.03); c.quadraticCurveTo(.38,.14,.305,.15); c.quadraticCurveTo(.23,.14,.2,.03); c.fillStyle=F.pinkDark; c.fill(); ell(c,.27,.045,.035,.02,'#ffd6cb');
  for(const s of [-1,1]) for(let i=0;i<2;i++) line(c,s<0?[-.06,.12+i*.08,-.46,.04+i*.15+wob]:[.6,.12+i*.07,.98,.04+i*.13-wob],.018,'#b98a55');
  helmetFront(c,h,t);
}
function scarf(c,x,y,t,fast,rot=0){
  const w=sin(t*(fast?14:3)), L=fast?1.2:.34; 
  at(c,x,y,rot,1,()=>{ const dy=fast?-.05:.42; c.beginPath(); c.moveTo(0,-.1); c.bezierCurveTo(-L*.4,-.25+w*.12+dy*.4,-L*.7,.1-w*.12+dy*.6,-L,-.12+w*.1+dy); c.lineTo(-L-.03,.13+w*.1+dy); c.bezierCurveTo(-L*.7,.32-w*.12+dy*.6,-L*.4,0+w*.12+dy*.5,0,.12); c.closePath(); c.fillStyle=fast?C.red:C.redDark; c.fill(); });
}
function ball(c,l,t,front){
  const R=1.42;
  if(!front){ alpha(c,.16,()=>circ(c,0,0,R,l>=8?'#ffe9a0':l>=4?'#9fe6e0':'#d8f2ff')); return; }
  const roll=t*1.6;
  c.save(); c.beginPath(); c.arc(0,0,R,0,TAU); c.clip();
  if(l>=4){ alpha(c,.3,()=>{ for(let i=0;i<4;i++){const a=roll+i*TAU/4; c.beginPath(); c.moveTo(0,0); c.arc(0,0,R,a,a+TAU/8); c.arc(0,0,R*.72,a+TAU/8,a,true); c.fillStyle=l>=8?C.mustard:C.teal; c.fill(); }}); }
  alpha(c,.45,()=>{ for(let i=0;i<3;i++){ const k=cos(roll+i*TAU/6); ring(c,0,0,Math.max(.02,Math.abs(k)*R),R,.035,C.white,.3); } });
  c.restore();
  const n=l>=8?12:8; for(let i=0;i<n;i++){ const a=roll+i*TAU/n; circ(c,cos(a)*R*.86,sin(a)*R*.86,.05,l>=8?'#fff0b0':C.white); }
  ring(c,0,0,R,R,l>=8?.14:l>=4?.11:.075,l>=8?C.mustard:l>=4?C.teal:'#d5eef5');
  if(l>=8){ ring(c,0,0,R+.03,R+.03,.04,'#fff3c4'); for(let i=0;i<5;i++){const a=-roll*.7+i*TAU/5; star(c,cos(a)*R,sin(a)*R,.2,C.white,5,.45,a);} }
  c.beginPath(); c.arc(0,0,R*.82,Math.PI*1.08,Math.PI*1.42); c.lineWidth=.13; c.lineCap='round'; c.strokeStyle='#ffffffd0'; c.stroke(); c.beginPath(); c.arc(0,0,R*.82,Math.PI*1.49,Math.PI*1.54); c.stroke();
}
// joint table per pose: body, head, limbs
const POSE = {
  idle:  { b:[-.1,.33,.82,.62,0],   h:[.03,-.22,0],    seat:1 },
  happy: { b:[-.1,.33,.8,.62,0],    h:[.03,-.24,-.1],  seat:1 },
  fly:   { b:[-.3,.12,.86,.6,-.04], h:[.34,-.08,-.06] },
  dive:  { b:[-.34,.06,.9,.54,0],   h:[.36,.02,.14] },
  scared:{ b:[-.24,.16,.82,.62,.06],h:[.26,-.16,-.12] },
  dizzy: { b:[-.1,.33,.86,.6,0],    h:[.03,-.14,.2],   seat:1 },
  sleep: { b:[-.16,.34,.88,.56,0],  h:[.26,.18,.12],   seat:1 },
};
export function drawHamster(c,o={}){
  const t=o.t||0, pose=POSE[o.pose]?o.pose:'idle', P=POSE[pose], air=!P.seat, gl=G[o.glider]?o.glider:'none', bo=B[o.booster]?o.booster:'none', lvl=o.ball||0;
  const br=pose==='sleep'?.03*sin(t*1.8):P.seat?.014*sin(t*3.2):0, bob=pose==='happy'?-Math.abs(sin(t*7))*.1:0;
  c.save();
  if(gl!=='none'&&gl!=='wingsuit') G[gl](c,t); else if(gl==='wingsuit') G.wingsuit(c,t);
  if(lvl>0) ball(c,lvl,t,false);
  c.translate(pose==='scared'?.02*sin(t*41):0,bob);
  const [bx,by,rx,ry,ra]=P.b,[hx,hy,ha]=P.h, hold=HOLD[gl]&&pose!=='sleep'&&pose!=='dizzy'?HOLD[gl]:null, k=sin(t*(pose==='scared'?24:9));
  // far limbs
  if(hold) limb(c,.35,.05,hold[0]+.28,hold[1]-.02,.23,F.dark);
  else if(pose==='fly') limb(c,.5,.25,1.12,.3+.04*k,.23,F.dark);
  else if(pose==='scared') limb(c,.45,.1,.95,-.68+.14*k,.23,F.dark);
  else if(pose==='happy') limb(c,.4,.2,.93,-.5+.08*k,.23,F.dark);
  if(air){ const kick=bo==='none'&&o.boosting?sin(t*40)*.22*o.boosting:.05*k; line(c,[-.75,.3,-1.12,.42+kick],.3,F.dark); foot(c,-1.2,.45+kick,2.6,.9); }
  // stub tail
  if(pose!=='sleep') ell(c,bx-rx*.97,by+(P.seat?.28:-.05),.14,.1,F.pink,.4+.2*k);
  if(bo!=='none') at(c,P.seat?-.95:-.86,P.seat?.0:-.52,0,.95,()=>B[bo](c,t,Math.max(0,Math.min(1,o.boosting||0))));
  if(air) scarf(c,hx-.42,hy+.02,t,true,pose==='scared'?.55:.42);
  // body: round, two tones, cream belly
  at(c,bx,by,ra,1,()=>{ ell(c,0,0,rx+br,ry+br,F.dark); ell(c,-.03,-.05,rx*.955+br,ry*.94+br,F.fur); ell(c,-.28,-ry*.62,.36,.11,F.light,-.28);
    c.save(); c.beginPath(); c.ellipse(0,0,rx+br,ry+br,0,0,TAU); c.clip(); P.seat?ell(c,.3,.2,.56,.5,F.cream,-.1):ell(c,.16,ry*.92,.85,.42,F.cream,-.1); c.restore(); });
  // near leg
  if(air){ const kick=bo==='none'&&o.boosting?-sin(t*40)*.22*o.boosting:-.05*k; ell(c,-.78,.34,.34,.27,F.dark,.5); ell(c,-.8,.31,.31,.24,F.fur,.5); foot(c,-1.12,.6-kick,2.5); }
  else { ell(c,-.42,.58,.36,.33,F.dark); ell(c,-.44,.56,.33,.3,F.fur); foot(c,-.22,.88,0,1.05); foot(c,.52,.88,0,.95); }
  if(!air) scarf(c,hx-.42,hy+.45,t,false);
  // head
  at(c,hx,hy+br*.5,ha+(pose==='dizzy'?.09*sin(t*4):0),1,()=>{ line(c,[-.4,.44,.02,.56,.45,.5],.2,C.red); line(c,[.12,.565,.45,.51],.2,C.redDark); head(c,pose,t,o); });
  // near arm
  if(hold) limb(c,-.12,.28,hold[0]-.14,hold[1]+.05,.26,F.fur);
  else if(pose==='fly') limb(c,-.02,.5,1.05,.62-.04*k,.27,F.fur);
  else if(pose==='dive') limb(c,-.05,.42,-.78,.12,.26,F.fur);
  else if(pose==='scared') limb(c,-.3,.3,-.62,-.62-.16*k,.26,F.fur);
  else if(pose==='happy') limb(c,-.4,.3,-.85,-.38-.1*k,.26,F.fur);
  else if(pose==='dizzy'){ limb(c,-.35,.42,-.52,.72,.25,F.fur); limb(c,.35,.5,.6,.7,.22,F.fur); }
  else if(pose==='sleep'){ limb(c,-.02,.64,.5,.76,.24,F.fur); }
  else { limb(c,-.3,.4,.06,.54,.24,F.fur); limb(c,.62,.42,.34,.55,.2,F.fur); }
  // little extras
  if(pose==='scared'){ for(let i=0;i<2;i++){const u=frac(t*2.4+i*.5); at(c,-.42-u*.5,-.62-u*.22+i*.2,-.9,1,()=>{ circ(c,0,0,.085*(1-u*.4),'#8fd6e6'); poly(c,[-.07,-.03,0,-.22,.07,-.03],'#8fd6e6'); }); } }
  if(pose==='dizzy'){ for(let i=0;i<4;i++){const a=t*3.4+i*TAU/4; star(c,.1+cos(a)*.88,-.92+sin(a)*.2,.15+.035*sin(a),i%2?C.mustard:C.white,5,.45,a);} }
  if(pose==='happy'){ for(let i=0;i<3;i++){const u=frac(t*.9+i/3),x=[-1.05,.0,1.05][i]; alpha(c,1-u,()=>at(c,x,-.85-u*.45,.15*sin(t*4+i),.8,()=>{ circ(c,-.075,0,.1,C.red); circ(c,.075,0,.1,C.red); poly(c,[-.17,.035,.17,.035,0,.24],C.red); })); } }
  if(pose==='sleep'){ circ(c,.72,.36,.13+.06*sin(t*1.8),'#bfe6efcc'); for(let i=0;i<3;i++){const u=frac(t*.35+i/3); alpha(c,Math.min(1,(1-u)*1.6),()=>at(c,.65+u*.65,-.55-u*1,-.15,.3+u*.45,()=>line(c,[-.3,-.35,.3,-.35,-.3,.35,.3,.35],.16,C.white))); } }
  c.translate(0,-bob);
  if(lvl>0) ball(c,lvl,t,true);
  c.restore();
}

/* ---------------------------------------------------------------- icons */
export function drawGliderIcon(c,id){
  c.save();
  if(!G[id]||id==='none') at(c,-.3,.35,0,2.8,()=>head(c,'happy',.2,{}));
  else if(id==='wingsuit'){ // spread flat, seen from above
    c.rotate(.35); c.scale(.92,.92); poly(c,[0,-1.5,-2.85,-1,-2.5,-.35,-1.5,1,-1.75,2.75,0,1.7,1.75,2.75,1.5,1,2.5,-.35,2.85,-1],C.tealDark); poly(c,[0,-1.5,-2.85,-1,-2.5,-.35,-1.5,1,-1.75,2.75,0,1.7],C.teal);
    poly(c,[-.4,-1,-2.55,-.62,-2.2,-.1,-.4,0],C.mustard); poly(c,[.4,-1,2.55,-.62,2.2,-.1,.4,0],C.mustardDark); rrect(c,-.55,-1.5,1.1,3,.5,C.ink); rect(c,-.08,-1,.16,2.3,C.mustard);
    circ(c,-.55,-2.4,.32,F.fur); circ(c,.55,-2.4,.32,F.fur); circ(c,0,-1.95,.85,F.fur); ell(c,-.2,-2.3,.35,.2,F.light); }
  else { const k={bag:[1.3,0,2.35],umbrella:[1.13,0,2],kite:[1,.05,2.15],paper:[1,0,2.1],wingsuit:[1.18,.9,.3],hang:[.98,-.05,2.2],jetwing:[1.35,.45,2],solar:[.97,0,2.55],aurora:[1.15,.8,2.3]}[id]||[1.12,1.1,1.95]; c.scale(k[0],k[0]); c.translate(k[1],k[2]); G[id](c,.35); }
  c.restore();
}
export function drawBoosterIcon(c,id){
  c.save();
  if(!B[id]||id==='none'){ // vigorous leg movements
    for(let i=0;i<3;i++) line(c,[-2.7,-1.1+i*1.1,-1.5+i*.25,-1.1+i*1.1],.22,C.stone);
    at(c,.3,-1.1,2.5,2.4,()=>foot(c,0,0,-2.1)); at(c,.3,1.1,0,2.8,()=>foot(c,0,0,.35)); line(c,[-.6,-1.9,.1,-1.2],.9,F.fur); line(c,[-.75,.7,.0,1],.9,F.fur); foot(c,.8,-.9,.5,2.6); foot(c,.75,1.25,.15,2.6); }
  else { const y={nuclear:.5,epa:.2,leaf:.15,firework:-.05}[id]||0; c.rotate(-.35); c.translate(.95,y); const s=id==='nuclear'||id==='warp'?1.5:1.62; c.scale(s,s); B[id](c,.35,.55); }
  c.restore();
}
const mini=(c,x,y,s,pose,helmet)=>at(c,x,y,0,s,()=>drawHamster(c,{t:.4,pose,helmet}));
const coin=(c,x,y,r)=>{ circ(c,x+r*.1,y+r*.08,r,C.mustardDark); circ(c,x,y,r*.96,C.mustard); circ(c,x,y,r*.72,'#f8cf6c'); text(c,'kr',x,y,r*.85,C.mustardDark); };
const sparkle=(c,x,y,r)=>star(c,x,y,r,C.white,4,.28);
const I = {
  ball(c){ at(c,0,0,0,1.85,()=>drawHamster(c,{t:.35,pose:'happy',ball:5})); },
  aero(c){ rrect(c,-1.9,-1,3.8,3.2,.45,C.teal); rrect(c,.7,-1,1.2,3.2,.45,C.tealDark); rrect(c,-2.1,-1.7,4.2,1,.3,C.mustard); rrect(c,.9,-1.7,1.2,1,.3,C.mustardDark); circ(c,0,.75,1.02,C.white); circ(c,0,.75,.86,C.woodDark); circ(c,-.06,.7,.62,C.white); curve(c,-1.5,-2.5,-.6,-2.95,.4,-2.4,.2,C.sky); sparkle(c,1.8,-2.3,.65); sparkle(c,-2.3,.1,.4); },
  fuel(c){ at(c,-.25,.3,0,2.7,()=>{ head(c,'idle',0,{}); ell(c,-.33,.3,.44,.38,F.cream); ell(c,.76,.3,.3,.33,F.cream); ell(c,-.42,.3,.15,.1,'#f7b3a0'); for(const [x,y] of [[-.3,.36],[.8,.36]]){ c.beginPath(); c.moveTo(x,y-.25); c.quadraticCurveTo(x+.17,y,x+.12,y+.09); c.arc(x,y+.08,.125,0,Math.PI); c.quadraticCurveTo(x-.17,y,x,y-.25); c.fillStyle='#e8762c'; c.fill(); } }); },
  sponsor(c){ at(c,-.75,-.7,-.2,1,()=>{ rrect(c,-1.7,-1.05,3.4,2.1,.3,C.white); rrect(c,-1.5,-.85,3,1.7,.2,C.red); text(c,'SINGAN',0,.05,.62,C.white); }); at(c,.8,1.1,.15,1,()=>{ circ(c,0,0,1.55,C.white); circ(c,0,0,1.35,C.seaDark); text(c,'KR',0,-.12,1.15,C.mustard); rect(c,-.75,.6,1.5,.16,C.mustard); }); poly(c,[-2.7,.9,-1.9,1.1,-2.2,1.6],C.stone); star(c,-1.4,1.75,.85,C.mustard); star(c,1.95,-1.75,.7,C.teal); },
  magnet(c){ at(c,-.3,-.35,.6,1,()=>{ c.beginPath(); c.arc(0,-.4,1.75,Math.PI,0); c.lineTo(1.75,1.7); c.lineTo(.75,1.7); c.lineTo(.75,-.4); c.arc(0,-.4,.75,0,Math.PI,true); c.lineTo(-.75,1.7); c.lineTo(-1.75,1.7); c.closePath(); c.fillStyle=C.red; c.fill(); c.beginPath(); c.moveTo(0,-2.15); c.arc(0,-.4,1.75,-Math.PI/2,0); c.lineTo(1.75,1.7); c.lineTo(1.3,1.7); c.lineTo(1.3,-.4); c.arc(0,-.4,1.3,0,-Math.PI/2,true); c.fillStyle=C.redDark; c.fill(); rect(c,-1.75,1,1,.8,C.white); rect(c,.75,1,1,.8,C.steel); }); coin(c,-1.9,2,.72); coin(c,.55,2.3,.58); ell(c,1.9,1.35,.28,.48,C.ink,.5); line(c,[1.75,1.1,2.02,1.6],.1,C.white); },
  luck(c){ curve(c,0,.2,.1,1.7,1,2.6,.32,C.leafDark); for(let i=0;i<4;i++) at(c,0,-.35,i*Math.PI/2+Math.PI/4,1,()=>{ circ(c,-.55,-1.35,.72,C.leaf); circ(c,.55,-1.35,.72,i===0||i===1?C.leafDark:C.leaf); poly(c,[-1.15,-.95,0,.1,1.15,-.95,0,-1.45],C.leaf); poly(c,[0,.1,1.15,-.95,.3,-1.4,0,-1.2],C.leafDark); line(c,[0,-.1,0,-1.2],.1,'#a8cc7c'); }); sparkle(c,2.2,-2.3,.5); },
  slam(c){ star(c,0,.9,2.1,C.mustard,9,.62,0); rect(c,-3,2.3,6,.7,C.leafDark); star(c,0,1,1.45,C.white,9,.6,.3); rect(c,-3,2.45,6,.5,C.leaf); at(c,0,.2,.28,1.6,()=>drawHamster(c,{t:.2,pose:'dive'})); for(const x of [-1.6,-.4,.9]) line(c,[x-.3,-2.8,x-.05,-1.75],.2,C.sky); },
  aim(c){ circ(c,0,0,2.6,C.red); circ(c,0,0,1.95,C.white); circ(c,0,0,1.3,C.red); circ(c,0,0,.62,C.white); at(c,.35,.45,-.7,1,()=>{ line(c,[0,2.6,0,1.1],1.15,F.fur); ell(c,0,.5,.82,.72,F.pink); for(const [x,y] of [[-.72,-.25],[0,-.55],[.72,-.25]]) circ(c,x,y,.36,F.pink); ell(c,0,.6,.42,.32,F.pinkDark); }); },
  wind(c){ for(const [y,x,l] of [[-1.3,1.3,3.4],[0,2,4.3],[1.3,.9,3.2]]){ c.beginPath(); c.moveTo(x-l,y); c.lineTo(x,y); c.arc(x,y-.55,.55,Math.PI/2,-Math.PI*.75,true); c.lineWidth=.38; c.lineCap='round'; c.strokeStyle=y?C.sky:C.white; c.stroke(); } mini(c,-.75,1.35,1.2,'happy'); curve(c,-2.4,2.7,-.7,2.4,1.1,2.7,.22,C.leaf); },
  tail(c){ for(let i=0;i<3;i++) poly(c,[-2.7+i*1.65,-1.7,-1.1+i*1.65,0,-2.7+i*1.65,1.7,-1.9+i*1.65,1.7,-.3+i*1.65,0,-1.9+i*1.65,-1.7],[C.sky,C.sea,C.teal][i]); text(c,'+1.5%',.1,2.4,.95,C.mustardDark); curve(c,-2.6,-2.4,-.5,-2.9,1.6,-2.3,.22,C.white); },
  cards(c){ at(c,-.45,.55,-.2,1,()=>{ rrect(c,-2,-1.4,4,2.8,.12,C.sandDark); }); at(c,.1,-.1,.1,1,()=>{ const p=.2; rect(c,-1.9,-2.2,3.8,4.4,C.white); for(let i=0;i<10;i++){ for(const x of [-1.9,1.9]) circ(c,x,-2+i*.445,.13,C.sandDark); } rect(c,-1.45,-1.75,2.9,3.5,C.sky); circ(c,.75,-1,.42,C.mustard); poly(c,[-1.45,.9,-.3,-.5,.6,.4,1.45,-.1,1.45,1.75,-1.45,1.75],C.teal); rect(c,-1,.1,.85,.95,C.red); poly(c,[-1.15,.15,-.57,-.45,0,.15],C.redDark); }); alpha(c,.75,()=>{ ring(c,1.35,1.4,1.05,1.05,.13,C.ink); for(let i=0;i<3;i++) line(c,[.9,1.1+i*.3,1.8,1.1+i*.3],.1,C.ink); }); },
  coins(c){ for(let i=0;i<5;i++){ ell(c,-1.1,2.1-i*.42,1.45,.52,C.mustardDark); ell(c,-1.1,2-i*.42,1.45,.5,C.mustard); } ell(c,-1.1,.32,1,.3,'#f8cf6c'); coin(c,1.1,-.6,1.55); coin(c,-1.35,-1.75,.75); sparkle(c,2.3,-2.35,.55); circ(c,1.75,1.9,.75,C.red); rect(c,1.62,1.45,.26,.9,C.white); rect(c,1.3,1.77,.9,.26,C.white); },
  refuel(c){ // a kanelbulle
    circ(c,0,.15,2.45,C.woodDark); circ(c,-.08,0,2.4,'#c98842'); c.beginPath(); for(let i=0;i<=60;i++){const a=i*.31,r=2*(1-i/62); i?c.lineTo(cos(a)*r-.08,sin(a)*r):c.moveTo(r-.08,0);} c.lineWidth=.36; c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#7c4722'; c.stroke(); for(let i=0;i<14;i++){const a=i*2.4,r=.55+(i%5)*.38; rrect(c,cos(a)*r-.17,sin(a)*r-.12,.32,.24,.06,C.white);} c.beginPath(); c.moveTo(1.2,-2.7); c.arc(2.15,-1.95,1.05,0,TAU); c.fillStyle=C.red; c.fill(); poly(c,[2.35,-2.75,1.65,-1.85,2.12,-1.85,1.95,-1.15,2.68,-2.12,2.2,-2.12],C.white); },
};
export function drawGearIcon(c,id){ c.save(); if(I[id]) I[id](c); else circ(c,0,0,2,C.mustard); c.restore(); }
