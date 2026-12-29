// Landmarks: Tunis to the Cape of Good Hope.
import {C,poly,rect,rrect,circ,ell,line,text,person,tree} from './kit.js';
import T from './things.js';
const S=Math.sin,K=Math.cos,PI=Math.PI;
const P=(c,d,fill)=>{c.fillStyle=fill;c.fill(new Path2D(d));};
const Q=(c,d,w,col)=>{c.lineWidth=w;c.lineCap=c.lineJoin='round';c.strokeStyle=col;c.stroke(new Path2D(d));};
const at=(c,x,y,s,f,flip=1)=>{c.save();c.translate(x,y);c.scale(s*flip,s);f(c);c.restore();};
const put=(c,kind,x,y,s=1,flip=1,t=0)=>at(c,x,y,s,()=>T[kind].draw(c,t,0),flip);
const arch=(c,x,y,w,h,fill)=>{c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-w/2,y-h+w/2);c.arc(x,y-h+w/2,w/2,PI,0);c.lineTo(x+w/2,y);c.closePath();c.fillStyle=fill;c.fill();};
const dome=(c,x,y,r,col,dark)=>{c.beginPath();c.arc(x,y,r,PI,0);c.fillStyle=col;c.fill();c.beginPath();c.arc(x,y,r,-PI/2,0);c.quadraticCurveTo(x+r*.45,y-r*.3,x,y-r);c.fillStyle=dark;c.fill();};
const palm=(c,x,y,h,lean=.12)=>{
  const tx=x+h*lean,ty=y-h;c.beginPath();c.moveTo(x-h*.045,y);c.quadraticCurveTo(x,y-h*.5,tx-h*.02,ty);c.lineTo(tx+h*.02,ty);c.quadraticCurveTo(x+h*.07,y-h*.5,x+h*.045,y);c.closePath();c.fillStyle=C.woodDark;c.fill();
  [[-1,-.05,.5],[-.85,-.55,.45],[.9,-.5,.45],[1,0,.5],[-.6,.45,.4],[.65,.45,.4],[.1,-.75,.35]].forEach(([dx,dy,l],i)=>{const ex=tx+dx*l*h,ey=ty+(dy+.25)*l*h;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+dx*l*h*.5,ty+(dy-.45)*l*h,ex,ey);c.quadraticCurveTo(tx+dx*l*h*.45,ty+(dy-.05)*l*h,tx,ty);c.fillStyle=i%2?C.leafDark:C.leaf;c.fill();});
  circ(c,tx-h*.02,ty+h*.03,h*.03,C.mustardDark);circ(c,tx+h*.03,ty+h*.03,h*.03,C.mustardDark);
};
const acacia=(c,x,h,col=C.leafDark,dark=C.pine)=>{
  line(c,[x,0,x+h*.02,-h*.45],h*.07,C.woodDark);line(c,[x+h*.02,-h*.4,x-h*.3,-h*.78],h*.04,C.woodDark);line(c,[x+h*.02,-h*.45,x+h*.32,-h*.75],h*.04,C.woodDark);
  ell(c,x+h*.08,-h*.8,h*.62,h*.11,dark);ell(c,x-h*.1,-h*.87,h*.45,h*.11,col);ell(c,x+h*.35,-h*.75,h*.3,h*.07,col);
};
const sign=(c,s,x,y,size,max,col)=>{c.font='40px "Bowlby One",Impact,sans-serif';text(c,s,x,y,Math.min(size,max*40/c.measureText(s).width),col);};
// sagging cloth banner with letters following the curve
const banner=(c,x0,y0,x1,y1,h,sag,s,size,cloth,dark,ink)=>{
  const mx=(x0+x1)/2,my=(y0+y1)/2+sag*2;
  c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);c.lineTo(x1,y1+h);c.quadraticCurveTo(mx,my+h,x0,y0+h);c.closePath();c.fillStyle=cloth;c.fill();
  c.beginPath();c.moveTo(x0,y0+h*.86);c.quadraticCurveTo(mx,my+h*.86,x1,y1+h*.86);c.lineTo(x1,y1+h);c.quadraticCurveTo(mx,my+h,x0,y0+h);c.closePath();c.fillStyle=dark;c.fill();
  c.font='40px "Bowlby One",Impact,sans-serif';const gap=4,ws=[...s].map(k=>c.measureText(k).width+gap),tot=ws.reduce((a,b)=>a+b),sz=Math.min(size,(x1-x0)*.93*40/tot),used=tot*sz/40/(x1-x0);let q=(1-used)/2;
  [...s].forEach((ch,i)=>{const du=ws[i]/tot*used,u=q+du/2,v=1-u;q+=du;const x=v*v*x0+2*u*v*mx+u*u*x1,y=v*v*y0+2*u*v*my+u*u*y1,a=Math.atan2(2*v*(my-y0)+2*u*(y1-my),2*v*(mx-x0)+2*u*(x1-mx));c.save();c.translate(x,y+h*.45);c.rotate(a);text(c,ch,0,0,sz,ink);c.restore();});
};
const bunting=(c,x0,y0,x1,y1,sag,n,s=.8,t=null)=>{
  const mx=(x0+x1)/2,my=(y0+y1)/2+sag*2,cols=[C.red,C.mustard,C.teal,C.white,C.pink];
  c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);c.lineWidth=.12;c.strokeStyle=C.ink;c.stroke();
  for(let i=0;i<n;i++){const u=(i+.5)/n,v=1-u,x=v*v*x0+2*u*v*mx+u*u*x1,y=v*v*y0+2*u*v*my+u*u*y1;poly(c,[x-s*.45,y,x+s*.45,y,x+(t===null?0:S(t*4+i)*.2*s),y+s],cols[i%5]);}
};
const confetti=(c,t,n,x0,w,top,h)=>{const cols=[C.red,C.mustard,C.teal,C.white,C.plasmaHot];for(let i=0;i<n;i++){const p=(t*(.1+i%5*.025)+i*.381)%1,x=x0+(i*.618%1)*w+S(t*2+i)*.6;c.save();c.translate(x,top+p*h);c.rotate(t*3+i);rect(c,-.25,-.13,.5,.26*K(t*4+i),cols[i%5]);c.restore();}};
const flag=(c,x,y,w,h,t,col)=>{c.beginPath();c.moveTo(x,y);const y2=k=>y+S(t*5-k*4)*h*.14*k;for(let i=1;i<=6;i++)c.lineTo(x+w*i/6,y2(i/6));for(let i=6;i>=0;i--)c.lineTo(x+w*i/6,y2(i/6)+h);c.closePath();c.fillStyle=col;c.fill();};
const giraffe=(c,x,s,flip=1,y=0)=>at(c,x,y,s,()=>{
  const b='#e0a24a',d='#a8622c';
  for(const[a,k]of[[-1,1],[1,1],[-1.35,0],[.7,0]])line(c,[a,-3.2,a,-.1],.32,k?C.mustardDark:b);
  P(c,'M-1.7 -3.4 Q-1.7 -4.3 -.7 -4.5 L.8 -5.2 L2 -9.1 L2.6 -8.9 L1.5 -4 Q1.3 -2.9 .6 -2.9 L-1.2 -2.8 Q-1.7 -2.8 -1.7 -3.4 Z',b);
  P(c,'M1.85 -8.9 Q1.9 -9.6 2.5 -9.5 L3.5 -8.95 Q3.6 -8.5 3.2 -8.5 L2.3 -8.55 Z',b);line(c,[2.15,-9.4,2.1,-9.95],.14,d);line(c,[2.4,-9.4,2.42,-9.95],.14,d);circ(c,2.6,-9.1,.11,C.ink);poly(c,[1.95,-9.2,1.45,-9.4,1.9,-8.95],d);
  for(const[a,e,r]of[[-1.2,-3.9,.32],[-.5,-3.5,.36],[-.3,-4.2,.28],[.35,-3.7,.38],[.5,-4.6,.3],[1,-4.2,.28],[1.2,-5.4,.25],[1.4,-6.2,.23],[1.65,-7,.2],[1.95,-7.8,.18],[-1.1,-3.2,.25],[1,-3.3,.22]])poly(c,[a-r,e-r*.3,a+r*.2,e-r,a+r,e,a+r*.3,e+r*.9,a-r*.7,e+r*.7],d);
  line(c,[-1.65,-3.9,-2,-2.5],.13,d);
},flip);
const robe=(c,x,y,h,col,wrap=C.white)=>{poly(c,[x-h*.13,y-h*.8,x+h*.13,y-h*.8,x+h*.23,y,x-h*.23,y],col);circ(c,x,y-h*.87,h*.12,C.woodDark);P(c,`M${x-h*.15} ${y-h*.87} Q${x} ${y-h*1.12} ${x+h*.15} ${y-h*.87} Z`,wrap);};
const partyHat=(c,x,y,s,col)=>{poly(c,[x-s*.4,y,x+s*.1,y-s*1.3,x+s*.45,y],col);circ(c,x+s*.1,y-s*1.3,s*.17,C.white);};

const BL='#2f6fb0',BLD='#235689',WH='#fffaf0',WS='#d5dbdc';
const house=(c,x,y,w,h,o={})=>{
  rect(c,x,y-h,w,h,WH);rect(c,x+w*.78,y-h,w*.22,h,WS);rect(c,x-.15,y-h-.3,w+.3,.45,o.trim||WH);
  if(o.dome)dome(c,x+w*.45,y-h-.2,w*o.dome,WH,WS);
  if(o.door!==undefined){const dx=x+w*o.door;arch(c,dx,y,2,3.3,C.sand);arch(c,dx,y,1.55,3,BL);rect(c,dx-.05,y-2.8,.1,2.8,BLD);circ(c,dx+.3,y-1.3,.1,C.mustard);}
  for(const[a,b]of o.win||[]){const X=x+w*a,Y=y-h*b;arch(c,X,Y,1.1,1.6,BL);line(c,[X-.65,Y+.05,X+.65,Y+.05],.2,BLD,'butt');line(c,[X,Y-1.3,X,Y],.08,WH,'butt');}
};
const TUNIS={w:58,h:40,draw(c){
  P(c,'M-28.5 1 L-28 -3 Q-24 -9 -16 -11 Q0 -17 12 -11 Q22 -8 27 0 L28.5 1 Z',C.sandDark);P(c,'M12 -11 Q22 -8 27 0 L28.5 1 L4 1 Z','#b98f55');
  // back terrace
  palm(c,-7,-12,8,-.1);palm(c,17,-7,10,.12);
  house(c,-13,-9,8,6,{win:[[.25,.45],[.55,.45]],dome:.24});house(c,-4.5,-11,8.5,5.5,{win:[[.3,.4],[.58,.4]],dome:.36});house(c,4.5,-9.5,7.5,5.5,{win:[[.25,.4],[.55,.4]]});
  // the minaret
  rect(c,-22.4,-29,5,24,WH);rect(c,-18.8,-29,1.4,24,WS);
  for(const y of[-26.5,-20,-13.5]){arch(c,-20.6,y+2.6,1.7,3.6,C.sand);arch(c,-20.6,y+2.6,1.1,2.9,BL);}
  rect(c,-22.4,-22.2,5,.6,C.teal);rect(c,-22.4,-15.7,5,.6,C.teal);rect(c,-23,-29.8,6.2,1,WH);rect(c,-18.8,-29.8,2,1,WS);
  for(let i=0;i<4;i++)poly(c,[-23+i*1.65,-29.7,-22.4+i*1.65,-31,-21.8+i*1.65,-29.7],WH);
  rect(c,-21.4,-33.5,3,4,WH);rect(c,-19.3,-33.5,.9,4,WS);arch(c,-20.2,-30,1.1,2.4,BL);poly(c,[-22,-33.4,-19.9,-37,-17.8,-33.4],C.leafDark);poly(c,[-19.9,-37,-17.8,-33.4,-19.2,-33.4],C.pine);line(c,[-19.9,-37,-19.9,-39.6],.16,C.mustardDark);circ(c,-19.9,-37.6,.35,C.mustard);
  // front terrace
  house(c,-27.5,-2,9,6.5,{door:.32,win:[[.65,.42]]});house(c,-19,0,8.5,8,{door:.3,win:[[.25,.62],[.6,.62]],trim:BL});
  house(c,11.5,-1,8,7.5,{door:.38,win:[[.25,.63],[.6,.63]]});house(c,19.3,0,7.5,5.5,{win:[[.3,.45]],dome:.38});
  house(c,-11,0,12,6.8,{dome:.4,win:[[.13,.4],[.68,.4]]});house(c,1.5,0,10.5,8.3,{door:.32,win:[[.2,.67],[.45,.67],[.68,.3]],trim:BL});
  arch(c,-5.6,0,3.6,5.2,C.sand);arch(c,-5.6,0,2.9,4.7,BL);rect(c,-5.68,-4.5,.16,4.5,BLD);for(let i=0;i<3;i++)for(const s of[-1,1])circ(c,-5.6+s*.7,-1-i*1.1,.13,C.mustard);
  // steps, bougainvillea, cafe awning
  for(let i=0;i<3;i++)rect(c,-8.2-i*.6,-.6+i*.5,5.2+i*1.2,.55,i%2?WS:WH);
  for(const[x,y,r]of[[1.7,-7.6,1.1],[.7,-6.6,1.2],[1.6,-5.5,.9],[.6,-4.6,.8],[-18.6,-7.6,1],[-19.5,-6.6,.9],[20,-5.4,.9]]){circ(c,x,y,r,C.plasmaHot);circ(c,x+.3,y+.3,r*.55,'#c43a86');}
  for(let i=0;i<5;i++)poly(c,[12+i*.95,-4.2,12.95+i*.95,-4.2,13.1+i*1.05,-2.9,12+i*1.05,-2.9],i%2?WH:C.red);
  robe(c,-13,1,2.8,C.teal);person(c,8,2.6,C.mustard,C.ink);robe(c,10,1,2.6,C.paper,C.red);put(c,'camel',22.5,1,1.05,-1);
  line(c,[25.2,1,25.2,-34],.55,C.woodDark);circ(c,25.2,-34.3,.6,C.mustard);
  line(c,[-17.4,-27.8,-15,-26.4],.2,C.ink);line(c,[25.2,-31.8,23.6,-29.8],.2,C.ink);line(c,[25.2,-22.5,23.6,-22.1],.2,C.ink);
  banner(c,-16,-28,24,-30.3,8,1.4,'AFRIKA!',7,C.red,C.redDark,C.white);
},live(c,t){flag(c,-19.9,-39.6,4,2.2,t,C.red);circ(c,-18,-38.5+S(t*5-2)*.12,.6,C.white);flag(c,25.2,-38,3.4,2.2,t+1,C.mustard);line(c,[25.2,-34,25.2,-38],.2,C.wood);confetti(c,t,26,-15,40,-38,36);}};

const ELJEM={w:54,h:28,draw(c){
  const R=24,sx=a=>R*S(a*PI/180),tone=a=>a<-25?'#ecc583':a<28?'#dfae62':'#b98544',tiers=[[0,8.2,85],[-8.2,7.6,55],[-15.8,7.2,15]];
  rect(c,-25.5,-.6,51,1.6,C.sandDark);
  // far inner wall seen through the collapse
  poly(c,[4,-20.5,9,-19.6,11,-17.5,15,-17.8,18,-14.5,21,-14,22,-8,3,-8],'#94652f');for(let i=0;i<5;i++)arch(c,6+i*3.3,-10+i*.3,1.7,4,'#6b4520');
  for(const[y0,h,max]of tiers){
    for(let a=-85;a<max;a+=10){
      const x0=sx(a),x1=sx(a+10),m=(x0+x1)/2,w=x1-x0;rect(c,x0-.05,y0-h,w+.1,h,tone(a));
      arch(c,m,y0-.4,w*.62,h*.74,'#5e3a1c');if(w>2)arch(c,m+w*.08,y0-.4,w*.44,h*.66,'#7a4e26');
      rect(c,x0-w*.07,y0-h+.9,w*.14,h-.9,a<28?'#f6d9a0':'#cf9c57');
    }
    const X=sx(max);rect(c,-24.4,y0-h,X+24.4,.55,'#f6d9a0');rect(c,-24.2,y0-h+.55,X+24.2,.4,'#a87437');
  }
  // broken edges
  P(c,'M6.1 -23 L6.1 -15.8 L9.6 -15.8 L8.6 -17.6 L7.6 -18.2 L7.8 -20.6 L6.9 -21.4 Z','#cf9c57');P(c,'M19.6 -15.8 L19.6 -8.2 L23.4 -8.2 L22.6 -10 L21.4 -10.8 L21.2 -13.4 L20.4 -14 Z','#a87437');
  P(c,'M-24.2 -23 L-24.2 -26.6 L-18 -26.6 L-17.4 -25.4 L-12.6 -25.4 L-12 -24.4 L-7.4 -24.4 L-6.8 -23 Z','#ecc583');for(const x of[-22.4,-19.8,-16])rect(c,x,-25.2,1,1.3,'#5e3a1c');
  for(const[x,y,w,h]of[[19,-1.2,3,2.2],[22.3,-.8,2.6,1.8],[17,-.3,2,1.3],[20.3,-2.7,2,1.6],[24.6,-.2,1.6,1.2]]){rect(c,x,y,w,h,C.sand);rect(c,x+w*.7,y,w*.3,h,'#b98544');}
  palm(c,-21.6,1,10,.04);palm(c,14.2,1,8,.12);put(c,'camel',-14,1,.95);robe(c,-10.6,1,2.6,C.red);person(c,-2,2.6,C.white,C.seaDark);person(c,-.5,2.4,C.mustard,C.ink);
  rect(c,3.5,-4.2,.35,5.2,C.woodDark);rrect(c,.8,-5.6,6.8,2.2,.2,C.paper);sign(c,'INTE ROM',4.2,-4.45,1.25,6,C.redDark);
}};

const SAHARA={w:60,h:25,draw(c){
  // far dunes
  P(c,'M-30 1 Q-22 -19 -13 -22 Q-4 -20 4 -13 Q16 -7 24 1 Z','#f3d79f');P(c,'M-13 -22 Q-4 -20 4 -13 Q9 -10 14 -9.4 L6 1 L-6 1 Q-14 -7 -11 -13 Q-10 -18 -13 -22 Z','#d3a052');
  P(c,'M2 1 Q8 -12 19 -17.5 Q26 -13 30 1 Z','#efcb8a');P(c,'M19 -17.5 Q26 -13 30 1 L21 1 Q16 -5 18.8 -10 Q20.4 -14 19 -17.5 Z','#c58f42');
  // main dune with the caravan on its crest
  P(c,'M-30 1 Q-19 -10 -6 -11 Q6 -11 14 -5 Q20 -1 30 0 L30 1 Z','#e6b566');P(c,'M-6 -11 Q6 -11 14 -5 Q20 -1 30 0 L30 1 L-8 1 Q-13 -4 -7 -7 Q-3 -9 -6 -11 Z','#b97b35');
  for(let i=0;i<4;i++)Q(c,`M${-23+i*2} ${-4+i*.9} q4 -2 8 -2.2`,.22,'#d6a04e');
  const cs=[[-21,-6.4],[-14.6,-9.2],[-8,-10.7],[-1.2,-10.8]];
  cs.forEach(([x,y],i)=>{put(c,'camel',x,y+.3,1.15);if(i%2)robe(c,x-.55,y-3.6,2.5,i==1?BL:C.teal,C.white);else{rrect(c,x-1.9,y-4.8,2.8,1.3,.3,C.paper);rect(c,x-1.1,y-4.8,.35,1.3,C.wood);}if(i)line(c,[cs[i-1][0]+2.2,cs[i-1][1]-4.2,x-2.2,y-2.6],.1,C.woodDark);});
  robe(c,4,-10.1,3,BL,BL);line(c,[5,-9.7,5.3,-13.4],.16,C.woodDark);
  // oasis
  ell(c,18.5,0,10.5,1.6,C.leafDark);ell(c,18.5,.1,8.6,.95,C.sea);ell(c,16.5,-.1,5,.4,C.sky);
  palm(c,11.5,0,9,-.14);palm(c,14,-.6,12.5,.05);palm(c,21.5,-.4,11,.1);palm(c,24.5,0,7.5,.1);
  for(const x of[10,12.5,24.8,27])P(c,`M${x-1} .6 Q${x-.9} -1.4 ${x-1.3} -2 Q${x} -1.4 ${x} -2.8 Q${x+.2} -1.4 ${x+1.3} -2 Q${x+.8} -1 ${x+1} .6 Z`,C.leaf);
  poly(c,[-26.5,1,-22.5,-4.6,-18.5,1],C.red);poly(c,[-22.5,-4.6,-18.5,1,-21,1],C.redDark);poly(c,[-23.6,1,-22.5,-2.6,-21.4,1],C.ink);
}};

const TIMBUKTU={w:50,h:30,draw(c){
  const M='#d49a5c',L='#e8b678',D='#a86f3a',X='#6b4423',beam=(x,y,l=1)=>{rect(c,x-l*.5,y,l,.34,X);rect(c,x-l*.5,y+.34,l*1.1,.18,D);};
  P(c,'M-24.5 1 Q-10 -1 10 -.6 Q20 -.6 24.5 1 Z',C.sandDark);
  const butt=(x,h,w)=>{P(c,`M${x-w} 0 L${x-w*.65} ${-h*.8} Q${x-w*.5} ${-h} ${x} ${-h*1.06} Q${x+w*.5} ${-h} ${x+w*.65} ${-h*.8} L${x+w} 0 Z`,L);P(c,`M${x+w*.1} 0 L${x+w*.1} ${-h*1.05} Q${x+w*.5} ${-h} ${x+w*.65} ${-h*.8} L${x+w} 0 Z`,D);};
  // second small conical tower
  P(c,'M10.5 -7 L12.6 -18.5 Q14 -20.5 15.4 -18.5 L17.5 -7 Z',L);P(c,'M14.4 -7 L14.4 -20 Q15 -19.6 15.4 -18.5 L17.5 -7 Z',D);for(let j=0;j<3;j++)for(let i=0;i<3;i++)beam(12.6+i*1.4,-17+j*3.2,.8);line(c,[14,-20,14,-21.4],.2,X);ell(c,14,-21.7,.35,.45,C.white);
  // wall with buttresses
  rect(c,-22,-9,42,9,M);rect(c,8.5,-9,11.5,9,'#bd8449');for(let i=0;i<14;i++)P(c,`M${-22+i*3} -8.9 l.4 -1.5 q.6 -.8 1.2 0 l.4 1.5 Z`,i<10?L:D);
  // great minaret
  P(c,'M-10.8 0 L-7.8 -23.4 Q-3.3 -25.6 1.2 -23.4 L4.2 0 Z',M);P(c,'M-10.8 0 L-7.8 -23.4 Q-6.6 -24.2 -5.6 -24.4 L-7.4 0 Z',L);P(c,'M-.6 0 L-1.2 -24.4 Q.4 -24.1 1.2 -23.4 L4.2 0 Z',D);
  for(const x of[-7.4,-4.7,-2,.7])P(c,`M${x-.7} -23.6 L${x-.35} -26 Q${x} -27 ${x+.35} -26 L${x+.7} -23.6 Z`,x<0?L:D);line(c,[-3.3,-25,-3.3,-28],.25,X);ell(c,-3.3,-28.3,.55,.7,C.white);
  for(let j=0;j<6;j++){const y=-21.5+j*3,s=1+j*.09;for(let i=0;i<5;i++)beam(-3.3+(i-2)*1.75*s,y,1.05);}
  for(const x of[-21,-16.2,8.2,13,18.6])butt(x,10,1.5);
  for(let i=0;i<4;i++){beam(-19.6+i*1.1+(i>1?2.4:0),-6.2,.8);beam(10-.4+i*1.1+(i>1?2.4:0),-6.2,.8);}
  arch(c,-3.3,0,3.4,4,X);arch(c,-3.3,0,2.7,3.6,C.woodDark);rect(c,-3.4,-3.4,.2,3.4,X);
  arch(c,-13.6,0,2,3.2,X);arch(c,10.6,0,1.9,3.2,X);arch(c,15.8,0,1.9,3.2,X);
  // signpost, traders, books
  rect(c,22,-6,.4,7,C.woodDark);poly(c,[17,-6.4,23.4,-6.4,23.4,-4.4,17,-4.4,16,-5.4],C.paper);sign(c,'KULLAVIK',20,-5.72,.95,5.6,C.ink);sign(c,'4690 km',20,-4.84,.7,5,C.redDark);
  robe(c,3.4,1,2.9,BL,BL);robe(c,5.4,1,2.6,C.paper,C.mustard);put(c,'camel',-11,1,1);
  rect(c,6.6,-.1,2.4,1.1,C.wood);rect(c,6.8,-.5,1.6,.4,C.red);rect(c,7,-.9,1.4,.4,C.teal);rect(c,6.9,-1.3,1.5,.4,C.mustard);tree(c,-23,6,C.leaf,C.leafDark);
}};

const hippo=(c,x,y,s,flip,yawn)=>at(c,x,y,s,()=>{
  const a='#8a7280',b='#6a5463';P(c,'M-3 0 Q-3 -2 -1 -2.1 Q1 -2.2 1.6 -1.2 L1.6 0 Z',a);P(c,'M-3 0 Q-1 -.9 1.6 -.7 L1.6 0 Z',b);
  if(yawn){P(c,'M1 -1 L3.5 -.3 L3.4 .1 L1 .1 Z',b);P(c,'M1.2 -1 L3 -3.4 L3.2 -.5 Z',C.pink);P(c,'M.7 -1 Q.7 -2.6 1.6 -2.9 L2.7 -4.1 Q3.5 -4.3 3.6 -3.6 L2.4 -1.6 Z',a);rect(c,2.9,-.9,.25,.6,C.white);circ(c,1.35,-2.3,.13,C.ink);circ(c,.9,-2.8,.25,b);}
  else{P(c,'M.8 0 L.9 -1.9 Q1.7 -2.6 2.3 -1.8 L3.4 -1.3 Q3.9 -.5 3.6 0 Z',a);P(c,'M2.5 0 L2.8 -1.55 L3.4 -1.3 Q3.9 -.5 3.6 0 Z',b);circ(c,1.2,-2.2,.26,b);circ(c,1.85,-1.75,.13,C.ink);circ(c,3.3,-1.1,.1,C.ink);}
},flip);
const TCHAD={w:58,h:26,draw(c){
  // low sun, far shore
  c.save();c.beginPath();c.rect(-29,-26,58,22.2);c.clip();circ(c,6,-10,14,'#f8c77e');circ(c,6,-10,11.4,'#f29b4c');circ(c,6,-10,8.6,'#e8663a');c.restore();
  P(c,'M-28.5 -3.6 Q-20 -5.6 -12 -4.6 Q0 -4.2 8 -4.6 Q20 -5.8 28.5 -3.6 Z','#5b3f63');for(const[x,h]of[[-24,5],[-19,4],[21,5.5],[26,4]]){c.save();c.translate(0,-3.8);acacia(c,x,h,'#5b3f63','#472f50');c.restore();}
  rect(c,-28.5,-3.8,57,4.8,'#4a5f8c');rect(c,-28.5,-1.2,57,2.2,'#35466f');
  for(const[x,y,w]of[[-1,-3.6,14],[1,-2.8,10],[-.5,-2,13],[2.5,-1.1,7],[1,-.2,9],[3.6,.4,5]])rrect(c,x,y,w,.45,.2,'#f29b4c');
  for(const[x,y]of[[-22,-2.5],[-13,-.3],[17,-2.8],[22,-.4],[-26,-.2]])rrect(c,x,y,4.5,.25,.1,'#8596bd');
  // reed boats
  const boat=(x,y,s,f)=>at(c,x,y,s,()=>{P(c,'M-6 -3.4 Q-4.4 -.9 0 -.9 Q4.4 -.9 6.2 -4 Q5.4 .5 2.4 .6 L-2.6 .6 Q-5.2 .5 -6 -3.4 Z',C.mustard);P(c,'M-5.6 -1.8 Q-3.6 0 0 0 Q4 0 5.7 -1.9 Q4.8 .5 2.4 .6 L-2.6 .6 Q-4.8 .5 -5.6 -1.8 Z',C.mustardDark);for(const x of[-4,-2,0,2,4])line(c,[x,-1.1-Math.abs(x)*.12,x*1.02,.4-Math.abs(x)*.12],.18,C.woodDark);},f);
  c.save();c.translate(-9.5,-2.6);person(c,-1.6,4,C.redDark,C.ink);person(c,3,3.6,C.teal,C.ink);c.restore();line(c,[-9.6,-5.2,-6.6,-9.6,-3.6,-10.6],.14,C.woodDark);line(c,[-12,-5,-14.8,-8.6,-15.6,1],.18,C.woodDark);
  Q(c,'M-3.6 -10.6 L-3.4 -2.2 M-3.6 -10.6 Q-.9 -7 -.7 -2.2 M-3.6 -10.6 Q-6 -7 -5.9 -3',.1,C.paper);boat(-9.5,-1,1.1,1);
  c.save();c.translate(14.5,-3.2);person(c,0,3,C.white,C.ink);c.restore();line(c,[14.6,-5,17.5,-7.8,17.6,-2.6],.12,C.woodDark);boat(14,-2.6,.75,-1);
  hippo(c,4.5,.2,1.25,1,1);hippo(c,14.4,.8,1,1,0);hippo(c,-19.5,.5,.95,1,0);hippo(c,20,-1.2,.6,-1,0);
  for(const[x,h]of[[-28,8],[-27.1,10],[-26,7],[-25,9],[-23.8,6],[24,6],[25,9],[26,7.5],[27,10],[28,7]]){line(c,[x,1,x+.3,-h],.25,C.pine);line(c,[x+.3,-h+.3,x+.35,-h-1.3],.6,C.woodDark);P(c,`M${x-.2} 1 Q${x-.6} -2 ${x-(x>28?.2:1)<-28.8?-28.8:x-1} ${-h*.6} Q${x} -2 ${x+.2} 1 Z`,C.pineDark);}
  put(c,'gull',-13,-16,1);put(c,'gull',-9.5,-18.5,.7);
}};

const KONGO={w:58,h:40,draw(c){
  const G=['#1d4638','#2f6a48','#4c8a45','#79a84c'];
  const blob=(x,y,r,a,b)=>{circ(c,x,y,r,a);circ(c,x-r*.25,y-r*.25,r*.72,b);};
  rect(c,-26.5,-27,53,28,'#16382e');for(const[x,y,r]of[[-25.4,-18,3.4],[-25.8,-11,3],[-25.2,-5,3.6],[25.4,-17,3.4],[25.8,-10,3],[25.2,-5,3.6]])circ(c,x,y,r,'#16382e');for(const[x,y,r]of[[-23,-23,5.5],[-15,-26,6],[-6,-24,6],[4,-27,6.5],[13,-24,6],[22,-23,6]])circ(c,x,y,r,'#16382e');
  for(const[x,y,r]of[[-24,-15,4.5],[-16,-17,5],[-7,-15,5],[3,-17,5],[12,-15,5],[20.5,-16,5]])blob(x,y,r,G[0],'#255641');
  // giant trunks with buttress roots
  const giant=(x,h,w)=>{P(c,`M${x-w*2.6} 1 Q${x-w*.9} -3 ${x-w*.6} -9 L${x-w*.5} ${-h} L${x+w*.5} ${-h} L${x+w*.6} -9 Q${x+w*.9} -3 ${x+w*2.6} 1 Z`,'#9a7650');P(c,`M${x+w*.05} 1 L${x+w*.1} ${-h} L${x+w*.5} ${-h} L${x+w*.6} -9 Q${x+w*.9} -3 ${x+w*2.6} 1 Z`,C.woodDark);line(c,[x,-h+3,x-w*2.2,-h-1.5],w*.4,'#9a7650');line(c,[x,-h+4,x+w*2.4,-h],w*.4,C.woodDark);};
  giant(-17,30,1.8);giant(2.5,33,2);giant(19.5,27,1.6);
  for(const[x,y,r]of[[-24,-28,4],[-10.5,-28.5,4.2],[-17,-32,5.4],[-20.5,-29,4],[-3.5,-33,4],[9,-32.5,4.4],[2.8,-35,4.8],[14.5,-27.5,3.6],[24.3,-27,3.9],[19.6,-30.5,4.6]])blob(x,y,r,G[1],G[2]);
  for(const[x,y,r]of[[-18.5,-34,2.2],[1.5,-36.8,2],[18,-32.6,2]])circ(c,x,y,r,G[3]);
  Q(c,'M-14 -28 Q-7 -14 0 -29 M5 -30 Q11 -13 17.5 -25',.28,C.leaf);Q(c,'M-23 -26 L-23.4 -14 M9 -29 L9.5 -18',.25,C.leafDark);
  // parrot and monkey
  at(c,-7,-20.6,1,()=>{ell(c,0,-.9,.55,.95,C.red,.3);line(c,[-.3,-.2,-.9,1.3],.35,BL);circ(c,.25,-1.8,.5,C.red);poly(c,[.6,-2,1.1,-1.7,.65,-1.45],C.ink);circ(c,.35,-1.9,.11,C.white);});
  at(c,11.2,-18.8,1,()=>{line(c,[-.2,-2.6,-.2,-.6],.35,C.woodDark);ell(c,0,0,.75,1,C.woodDark);circ(c,.3,-1.2,.6,C.woodDark);ell(c,.45,-1.1,.36,.38,C.peach);circ(c,.4,-1.2,.09,C.ink);circ(c,.65,-1.2,.09,C.ink);Q(c,'M-.3 .8 Q-.2 2.4 .8 2.2 Q1.3 1.8 .9 1.5',.22,C.woodDark);});
  // undergrowth
  for(const[x,y,r]of[[-27,-3,1.4],[-24.8,-4.8,3],[-11,-3.8,3],[-6,-3,2.6],[25.5,-4,2.4],[10,-3.6,3],[16,-4,3]])blob(x,y,r,G[1],G[2]);
  const fern=(x,s,col)=>{for(let i=-2;i<=2;i++){const ex=x+i*1.5*s,ey=-3.4*s+Math.abs(i)*.9*s;P(c,`M${x-.2} 1 Q${x+i*.4*s} ${ey*.9} ${ex} ${ey} Q${x+i*1.1*s} ${ey*.3} ${x+.3} 1 Z`,col);}};
  fern(-8,1.2,G[3]);fern(-25,1,G[3]);fern(-22,1.3,G[2]);
  // river and steamer
  P(c,'M-5 1 Q-3 -2 4 -2.4 L28.5 -2.4 L28.5 1 Z',C.seaDark);for(const[x,y]of[[0,-.6],[8,.4],[22,.3],[25,-1.4]])rrect(c,x,y,3,.28,.14,C.sea);
  at(c,12.5,-.6,1.25,()=>{
    P(c,'M-7.6 -2.2 L7.4 -2.2 L6.4 .3 L-7 .3 Z',C.red);rect(c,-7.6,-2.2,15,.4,C.white);rect(c,-6,-4.4,10.6,2.2,C.white);rect(c,2.6,-4.4,2,2.2,C.stone);for(let i=0;i<6;i++)rect(c,-5.4+i*1.5,-3.9,.8,1.1,C.seaDark);
    rect(c,-6.6,-4.9,12,.5,C.mustard);rect(c,-3.6,-6.9,6,2,C.white);for(let i=0;i<3;i++)rect(c,-3+i*1.8,-6.5,1.1,1,C.seaDark);rect(c,-4.2,-7.3,7.2,.45,C.mustard);
    rect(c,-1.6,-10,1.4,2.8,C.ink);rect(c,-1.6,-9.4,1.4,.7,C.red);circ(c,-7,-1.2,2.1,C.redDark);circ(c,-7,-1.2,1.5,C.paper);for(let i=0;i<4;i++){const a=i*PI/4;line(c,[-7-K(a)*1.9,-1.2-S(a)*1.9,-7+K(a)*1.9,-1.2+S(a)*1.9],.22,C.redDark);}
    line(c,[6.4,-2.2,6.4,-5.4],.15,C.woodDark);
  });rect(c,3,-.3,20,.7,C.seaDark);
  // gorilla in the foreground
  at(c,-14.6,1,1.25,()=>{const g='#2b333b',l='#465058';
    P(c,'M-3 0 Q-3.8 -3 -2.4 -4.8 Q-.8 -6.8 1.4 -6 L2.6 -4.4 L2.7 0 L1.2 0 L1 -2.4 L-.4 -1.6 L-.2 0 Z',g);P(c,'M-3 -.6 Q-3.7 -3 -2.4 -4.8 Q-1.6 -5.8 -.7 -6.1 Q-2 -4 -1.4 -2 Z',l);
    circ(c,1.9,-6.1,1.45,g);P(c,'M1 -7 Q1.6 -8.3 2.6 -7.1 Z',g);ell(c,2.35,-5.7,.95,.95,l);ell(c,2.5,-5.2,.75,.5,'#5d6870');line(c,[1.7,-6.35,3,-6.35],.25,g);circ(c,2.05,-6.05,.13,C.white);circ(c,2.75,-6.05,.13,C.white);circ(c,2.3,-5.4,.08,g);circ(c,2.7,-5.4,.08,g);line(c,[2.1,-5,2.8,-5.02],.1,g);
    ell(c,2.1,-.15,.8,.32,l);ell(c,-1.4,-.15,1,.32,l);line(c,[3.1,-3.6,3.9,-4.6],.45,C.mustard);line(c,[2.3,-3.8,3.2,-3.4],.95,g);});
},live(c,t){for(let i=0;i<4;i++){const p=(t*.22+i*.25)%1;circ(c,11.3-p*6,-13.4-p*8,.8+p*1.7,`rgba(246,236,214,${.6*(1-p)})`);}flag(c,20.5,-7.4,2,1.2,t,C.mustard);}};

const KILI={w:60,h:31,draw(c){
  P(c,'M-30 1 Q-22 -7 -14 -17 Q-9 -24.5 -5 -27.4 L-2 -28.4 L2 -28 L6 -28.6 L9 -27.4 Q14 -23 18 -16 Q23 -8 30 1 Z','#6d7fa3');
  P(c,'M6 -28.6 L9 -27.4 Q14 -23 18 -16 Q23 -9 30 -6 L30 1 L10 1 Q4 -8 8 -15 Q10 -22 6 -28.6 Z','#4b5b80');
  P(c,'M-9.6 -23.2 Q-7 -26 -5 -27.4 L-2 -28.4 L2 -28 L6 -28.6 L9 -27.4 Q11.4 -25.2 13.4 -22.4 L11.5 -21.6 L10.6 -19 L8.8 -21.6 L7 -17.4 L5 -21 L3 -18.4 L1.4 -21.6 L-1 -17 L-3 -21 L-5 -19.4 L-6.4 -22 Z',C.white);
  P(c,'M6 -28.6 L9 -27.4 Q11.4 -25.2 13.4 -22.4 L11.5 -21.6 L10.6 -19 L8.8 -21.6 L7.6 -18.8 Q9.2 -23.6 6 -28.6 Z','#b9cede');
  P(c,'M-2.6 -27.2 Q2 -26.2 6 -27.3 L5 -25.9 Q2 -25.2 -1.6 -26 Z','#b9cede');
  // cloud belt
  for(const[x,y,rx]of[[-15,-12.5,8],[-6,-11.4,6.5],[17,-12,7.5],[23,-10.8,6]])ell(c,x,y,rx,1.25,C.white);ell(c,5,-10.8,9,1,'#dfe6e4');
  // forest and savannah
  P(c,'M-30 1 Q-20 -8.6 -6 -5.6 Q8 -8.4 18 -5.6 Q25 -5.6 30 1 Z',C.leafDark);P(c,'M-30 1 Q-18 -5.6 2 -3.2 Q20 -5 30 1 Z',C.mustard);P(c,'M-30 1 Q-12 -2.4 8 -.8 Q20 -1.8 30 1 Z',C.mustardDark);
  acacia(c,-21,12);c.save();c.translate(0,-3);acacia(c,4,5);acacia(c,11,4);acacia(c,-7,3.8);c.restore();acacia(c,23,9.5);
  giraffe(c,-10.5,1.12);giraffe(c,-14.6,.75,-1);put(c,'elephant',9.5,.6,1.15);put(c,'elephant',16,.7,.6);
  for(const[x]of[[-27],[-17],[-4],[1],[18.5],[27.5]]){P(c,`M${x-.9} 1 L${x-1.2} -.9 L${x-.3} .2 L${x} -1.5 L${x+.4} .2 L${x+1.2} -.8 L${x+.9} 1 Z`,'#a87418');}
}};

const VIC={w:60,h:34,draw(c){
  const w1='#8fcbd3',w2='#c4e6e8';
  // rainbow behind the lip
  c.save();c.beginPath();c.rect(-29,-34,58,16);c.clip();[C.red,'#ef7f3a',C.mustard,C.leaf,C.sea,C.plasma].forEach((k,i)=>{c.beginPath();c.arc(1,-5,27.5-i*1.05,PI,0);c.lineWidth=1.1;c.strokeStyle=k;c.globalAlpha=.85;c.stroke();});c.restore();
  // plateau, river
  P(c,'M-28.5 -19 Q-20 -21.5 0 -20.8 Q18 -21.6 28.5 -18.6 L28.5 -16 L-28.5 -16 Z',C.leafDark);for(const[x,h]of[[-26,4],[-22.5,3.2],[-9,3],[7.5,3.4],[25,4],[21,3]]){c.save();c.translate(0,-20);tree(c,x,h,C.leaf,C.pine);c.restore();}
  P(c,'M-28.5 -18.4 L28.5 -18.4 L28.5 1 L-28.5 1 Z','#6a4a3a');P(c,'M12 -18.4 L28.5 -18.4 L28.5 1 L14 1 Z','#4d342b');
  for(const x of[-27,-15.6,-3.4,8.4,21])P(c,`M${x-.5} -18.4 L${x+1.4} -18.4 L${x+1} -8 L${x+1.6} 0 L${x-.8} 0 L${x-.2} -9 Z`,x<9?'#87614b':'#5d4034');
  // curtains of water
  for(const[a,b,k]of[[-25,-16.4,0],[-13.8,-4,0],[-1.6,7.8,0],[10.2,20,1],[22.8,27.5,1]]){
    P(c,`M${a} -19.2 Q${(a+b)/2} -20 ${b} -19.2 L${b+.5} 0 L${a-.5} 0 Z`,k?'#74b3c0':w1);for(let x=a+.7;x<b-.8;x+=1.9)P(c,`M${x} -18.8 L${x+.8} -18.8 L${x+1} -1 L${x-.25} -1 Z`,k?w1:w2);rect(c,a,-19.3,b-a,.8,C.white);
  }
  // plunge pool and mist
  rect(c,-28.5,-2.6,57,3.6,C.seaDark);
  for(const[x,y,r]of[[-25.5,-2.6,3],[-20,-3.6,3.8],[-13,-3,3.4],[-6.5,-4.2,4.2],[1,-3.2,3.8],[8,-4.2,4],[15,-3.2,3.8],[21.5,-3.4,3.6],[25.6,-2.4,2.9]])circ(c,x,y,r,'#dbeeed');
  for(const[x,y,r]of[[-24,-1.8,2.2],[-16.5,-2.2,2.8],[-9.5,-2,2.6],[-2.5,-2.4,3],[4.6,-1.8,2.6],[11.6,-2.4,2.9],[18.6,-1.6,2.6],[24.8,-1.2,2.1]])circ(c,x,y,r,C.white);
  rect(c,-28.5,-.4,57,1.4,C.sea);for(let i=0;i<7;i++)rrect(c,-27+i*8,.1,4,.3,.15,C.white);
  for(const[x,y,r]of[[27.6,-16.6,2.4],[27.9,-13.4,2.1],[27.8,-10,2],[27.9,-6.6,2.1],[27.6,-3,2.2],[28.2,-.6,1.6],[-27.6,-16.8,2.4],[-28,-13.4,2],[-27.9,-10.2,1.9],[-28,-6.8,1.8]]){circ(c,x,y,r,C.pine);circ(c,x-r*.25,y-r*.25,r*.65,x<0?C.leaf:C.leafDark);}
  // lookout with tourists in raincoats
  P(c,'M-28.5 1 L-28.5 -5.4 L-21.5 -5.2 L-20 -2.4 L-18 1 Z',C.pine);P(c,'M-28.5 -5.4 L-21.5 -5.2 L-21.8 -4.4 L-28.5 -4.5 Z',C.leaf);c.save();c.translate(0,-5.2);person(c,-26.6,2.8,C.mustard,C.mustardDark);person(c,-24.6,2.4,C.red,C.redDark);line(c,[-28.2,-1.3,-22,-1.3],.16,C.woodDark);for(const x of[-28.2,-25.6,-22])line(c,[x,0,x,-1.5],.16,C.woodDark);c.restore();
},live(c,t){
  for(let i=0;i<14;i++){const p=(t*.75+i*.29)%1,g=[-23,-18,-11.5,-6.5,1,5.2,12.6,17.5,24.6][i%9]+(i%3-1)*.9;rrect(c,g,-18+p*14,.35,2.4,.17,`rgba(255,250,240,${.8*(1-p*.6)})`);}
  for(let i=0;i<7;i++){const p=(t*.13+i*.143)%1;circ(c,-22+i*7.3+S(t+i)*.8,-4-p*13,2+p*2.3,`rgba(255,250,240,${.3*(1-p)})`);}
}};

const oryx=(c,x,s,flip=1)=>at(c,x,.8,s,()=>{
  for(const[a,k]of[[-1.2,1],[1,1],[-1.5,0],[.7,0]]){line(c,[a,-1.9,a,-.1],.24,k?C.stoneDark:C.stone);line(c,[a,-1.8,a,-1.1],.28,C.ink);}
  P(c,'M-1.9 -2.4 Q-1.8 -3 -1 -2.9 L.8 -3 L1.7 -4.1 L2.2 -3.7 L1.4 -2.2 Q1 -1.6 .4 -1.7 L-1.4 -1.6 Q-1.9 -1.7 -1.9 -2.4 Z','#c9b29a');P(c,'M-1.85 -2 Q0 -1.95 1.3 -2.2 Q1 -1.6 .4 -1.7 L-1.4 -1.6 Q-1.75 -1.6 -1.85 -2 Z',C.ink);
  P(c,'M1.6 -4.2 Q2 -4.6 2.4 -4.2 L3 -3.3 L2.6 -3.1 L1.8 -3.6 Z',C.white);poly(c,[1.95,-4.35,2.3,-4.3,2.7,-3.35,2.3,-3.6],C.ink);line(c,[1.9,-4.4,.5,-6.8],.14,C.ink);line(c,[2.1,-4.4,.95,-7],.14,C.ink);line(c,[-1.85,-2.6,-2.2,-1.4],.18,C.ink);
},flip);
const NAMIB={w:60,h:38,draw(c){
  P(c,'M-30 1 Q-25 -16 -17 -21 Q-6 -14 4 -6 L4 1 Z','#ef9a4e');P(c,'M-17 -21 Q-6 -14 4 -6 L4 1 L-14 1 Q-20 -7 -16.6 -12 Q-14.6 -17 -17 -21 Z','#a83c22');
  P(c,'M-12 1 Q0 -20 11 -35 Q22 -24 29.8 1 Z','#e8743a');P(c,'M11 -35 Q22 -24 29.8 1 L16 1 Q8 -6 12 -14 Q16.4 -21 13 -28 Q11.6 -31 11 -35 Z','#93301f');
  for(let i=0;i<5;i++)Q(c,`M${-4+i*2.6} ${-6-i*4} q3 -1.4 5.4 -1`,.25,'#d15f2c');
  P(c,'M-30 1 Q-19 -9 -8 -9 Q4 -5 14 -1.4 L14 1 Z','#f0a657');P(c,'M-8 -9 Q4 -5 14 -1.4 L14 1 L-4 1 Q-11 -3 -7.6 -5.6 Q-6.6 -7.6 -8 -9 Z','#c4532c');
  // clay pan
  P(c,'M-29 1 Q-20 -1.6 0 -1.4 Q20 -1.6 29 1 Z',C.paper);Q(c,'M-16 .2 l3 -.6 l2 .6 M6 -.4 l3 .7 l3 -.5 M18 .3 l2 -.5',.12,C.sandDark);
  const dead=(x,s,f)=>at(c,x,.3,s,()=>{const k='#2a1d1c';P(c,'M-.7 0 Q-.3 -2 -.5 -4 L.4 -4 Q.4 -2 .8 0 Z',k);Q(c,'M0 -3.6 Q-.2 -6 -2.4 -7.6 M-.9 -5.7 Q-2.6 -5.6 -4 -6.6 M-2.4 -7.6 L-2.6 -9.4 M-1.8 -7 L-4 -8.6',.42,k);Q(c,'M0 -3.8 Q.8 -6.4 2.8 -7.2 M1.4 -6.1 Q1.4 -8.4 .6 -9.8 M2.8 -7.2 L4.4 -6.9 M2.8 -7.2 L3.6 -9.2 M1.3 -8 L2.2 -9.8',.36,k);},f);
  dead(-20,1.35,1);dead(20.5,1.2,-1);dead(1.5,.75,1);oryx(c,-8.5,1.25);oryx(c,10,1.1,-1);put(c,'ostrich',26.6,.8,.9,-1);
}};

const bokaap=(c,x,w,h,col,dark,i)=>{
  rect(c,x,-h,w,h,col);rect(c,x+w*.82,-h,w*.18,h,dark);
  if(i%3==0)P(c,`M${x+w*.2} ${-h} Q${x+w*.25} ${-h-1.6} ${x+w*.5} ${-h-1.7} Q${x+w*.75} ${-h-1.6} ${x+w*.8} ${-h} Z`,col);rect(c,x-.12,-h-.1,w+.24,.55,C.white);
  rect(c,x+w*.4,-3,w*.24,3,C.white);rect(c,x+w*.44,-2.8,w*.16,2.8,C.ink);for(const a of[.1,.7]){rect(c,x+w*a-.12,-3.1,w*.18+.24,1.9,C.white);rect(c,x+w*a,-2.95,w*.18,1.6,C.seaDark);}
  if(h>5.4)for(const a of[.1,.42,.7]){rect(c,x+w*a-.12,-h+1.1,w*.18+.24,1.5,C.white);rect(c,x+w*a,-h+1.2,w*.18,1.25,C.seaDark);}
};
const KAPSTADEN={w:60,h:31,draw(c){
  // Devil's Peak, table, Lion's Head
  P(c,'M-30 1 Q-25 -11 -21 -20.5 L-19.4 -23 L-17 -19 L-13 -14 L-13 1 Z','#7d86a0');P(c,'M-19.4 -23 L-17 -19 L-13 -14 L-13 1 L-17 1 Q-21 -10 -19.4 -23 Z','#5e6783');
  P(c,'M-19 1 L-17 -13 L-15.6 -17 L-14.8 -25 L17.4 -25.3 L18.2 -18 L20 -12 L23 1 Z','#8c94ab');P(c,'M8 -25.2 L17.4 -25.3 L18.2 -18 L20 -12 L23 1 L9 1 Q6 -10 9 -16 Z','#626b88');
  for(const[x,h]of[[-9,9],[-5,11],[-.6,8.5],[3.4,10]]){P(c,`M${x-.8} -25 L${x+1} -25 L${x+.6} ${-25+h} L${x-2} ${-25+h+3} Z`,'#6c7590');}Q(c,'M-12.4 -18 L8 -18.4',.3,'#a9b0c2');
  P(c,'M17 1 Q19 -8 21.5 -13.6 L23.4 -16 L25.4 -13 Q27.6 -8 30 1 Z','#7d86a0');P(c,'M23.4 -16 L25.4 -13 Q27.6 -8 30 1 L24 1 Q22 -7 23.4 -16 Z','#5e6783');
  // tablecloth spilling over the edge
  c.save();c.translate(1.3,-24.6);c.scale(.94,.62);c.translate(-1.3,24.6);
  P(c,'M-14 -23 Q-15.6 -27.4 -11 -27.6 Q-8 -30.6 -4 -28.6 Q0 -31.6 4.4 -29 Q9 -31 11.6 -28 Q16.8 -28.4 16.6 -24.4 Q16.6 -21.6 15 -20.6 Q14.4 -23 12.6 -22.6 Q11.6 -19.8 10.4 -19.4 Q9.6 -23.4 7 -22.8 Q5.6 -21 4.6 -20.6 Q4 -23.2 1 -23 Q-.6 -20 -2 -18.8 Q-3 -23 -5.6 -22.8 Q-7.4 -21.4 -8.4 -20.4 Q-9.4 -23.4 -11.6 -22.4 Q-12.6 -20.4 -13.2 -20 Z',C.white);
  P(c,'M12.6 -22.6 Q11.6 -19.8 10.4 -19.4 Q9.6 -23.4 7 -22.8 Q5.6 -21 4.6 -20.6 Q4 -23.2 1 -23 Q-.6 -20 -2 -18.8 Q-3 -23 -5.6 -22.8 Q-7.4 -21.4 -8.4 -20.4 Q-9.4 -23.4 -11.6 -22.4 Q-4 -25 4 -24.6 Q12 -25.4 16.4 -23 Q16 -21.4 15 -20.6 Q14.4 -23 12.6 -22.6 Z','#cfdbe2');
  c.restore();
  P(c,'M-30 1 Q-22 -10.5 -4 -8.6 Q14 -12 30 1 Z',C.leafDark);P(c,'M-30 1 Q-14 -10 6 -6 Q20 -9 30 1 Z',C.pine);
  for(const[x,y]of[[-20,-7],[-3,-8],[12,-8.6],[18.5,-7]]){rect(c,x,y,1.8,1.4,C.paper);rect(c,x+1.2,y,.6,1.4,C.stone);poly(c,[x-.2,y,x+.9,y-.8,x+2,y],C.falu);}
  const cs=[['#f06a9b','#c04a78'],['#46b3a5',C.teal],[C.mustard,C.mustardDark],['#e8603c',C.redDark],['#6fb1e0','#4b86b4'],['#9ac24d',C.leafDark],['#8a6bd1','#6748a8'],['#ffd84a','#d8a81e'],['#f08a5a','#c4623a']],ws=[6.4,6,7,6,6.6,6.2,7,6,6.4],hs=[5.2,6.6,5,7,5.4,6.8,5,6.4,5.2];let x=-28.8;
  cs.forEach((k,i)=>{bokaap(c,x,ws[i],hs[i],k[0],k[1],i);x+=ws[i];});
  rect(c,-29.5,-.2,59,1.2,C.stoneDark);rect(c,-29.5,-.2,59,.35,C.stone);
  // old car, neighbours
  at(c,-8,.8,1,()=>{P(c,'M-2.6 -.5 L-2.5 -1.3 L-1.5 -1.4 L-1 -2.3 L.9 -2.3 L1.5 -1.4 L2.6 -1.2 L2.7 -.5 Z',C.red);poly(c,[-1.1,-1.45,-.75,-2.05,.75,-2.05,1.1,-1.45],C.sky);circ(c,-1.5,-.45,.45,C.ink);circ(c,1.6,-.45,.45,C.ink);circ(c,-1.5,-.45,.2,C.white);circ(c,1.6,-.45,.2,C.white);});
  person(c,3,2.6,C.white,C.ink);person(c,14,2.6,C.mustard,C.seaDark);put(c,'penguin',16,.8,.75);put(c,'penguin',17.6,.8,.65);palm(c,26,.8,8.6,-.1);
}};

const pg=[[-.4,1.65,1,C.red],[3,1.3,1,C.teal],[18.8,1.7,-1,C.mustard],[22.1,1.35,-1,C.plasmaHot]];
const GODA={w:60,h:45,draw(c){
  // sunburst over the sea
  c.save();for(let i=0;i<9;i++){const a=PI+i*PI/8.5+.03;c.globalAlpha=i%2?.55:.8;poly(c,[9,-4.6,9+K(a)*20,-4.6+S(a)*(i>2&&i<6?26:22),9+K(a+.19)*20,-4.6+S(a+.19)*(i>2&&i<6?26:22)],'#ffe2a0');}c.restore();
  c.beginPath();c.arc(9,-4.6,17.6,PI,0);c.fillStyle='#fbd27c';c.fill();c.beginPath();c.arc(9,-4.6,14,PI,0);c.fillStyle='#f7b04a';c.fill();
  P(c,'M8 -4 Q18 -10 23 -9 Q26.6 -7.6 28 -4 L8 -3 Z','#8296a8');P(c,'M-6 1 L-6 -4.6 L28 -4.6 Q29.4 -3 29.5 1 Z',C.sea);P(c,'M-6 1 L-6 -2.6 L29.1 -2.6 L29.5 1 Z','#5fb6bf');for(const[x,y,w]of[[4,-4.4,11],[6,-3.4,8]])rrect(c,x,y,w,.4,.2,'#fbd27c');
  for(const[x,y]of[[8,-4],[15,-3.6],[22,-4.1],[25,-3],[11,-3]])rrect(c,x,y,3,.3,.15,C.white);
  // cliff
  P(c,'M-30 1 L-29.2 -7 L-29.6 -12 L-28.6 -21 Q-26 -24.4 -20 -24 L-13.6 -22 L-12 -18 L-9 -15.4 L-8.6 -11 L-5 -7.6 L-4.4 -3 L-1 1 Z','#b98a5c');P(c,'M-16 -22.7 L-13.6 -22 L-12 -18 L-9 -15.4 L-8.6 -11 L-5 -7.6 L-4.4 -3 L-1 1 L-14 1 L-15.4 -7 L-13 -12 L-16.6 -17 Z','#825a3b');
  for(const[a,b,d,e]of[[-28,-15,-24,3],[-22,-19,-19,6],[-25.5,-7,-21,6],[-19.5,-8,-17,6]])P(c,`M${a} ${b} L${d} ${b-1} L${d-.6} ${b+e} L${a-.6} ${b+e+1} Z`,'#cfa173');
  P(c,'M-28.8 -19.6 L-28.6 -21.2 Q-26 -24.4 -20 -24 L-13.6 -22 L-12.8 -20 L-15 -20.8 L-17 -19.4 L-20 -21.4 L-23 -19.4 L-26 -21 Z',C.leaf);P(c,'M-16.4 -22.8 L-13.6 -22 L-12.8 -20 L-15 -20.8 L-17 -19.4 Z',C.leafDark);
  // lighthouse
  at(c,-21,-23.4,1,()=>{
    rect(c,-6.6,-3,4.4,3,C.white);rect(c,-3.2,-3,1,3,C.stone);poly(c,[-7,-3,-4.4,-5,-1.8,-3],C.red);rect(c,-5.6,-2,1,1.1,C.seaDark);
    P(c,'M-2.6 0 L-1.8 -13 L1.8 -13 L2.6 0 Z',C.white);P(c,'M.9 0 L.7 -13 L1.8 -13 L2.6 0 Z',C.stone);
    for(const y of[-3,-8]){const a=2.6+.0615*y,b=2.6+.0615*(y-2.5);poly(c,[-a,y,-b,y-2.5,b,y-2.5,a,y],C.red);poly(c,[.85,y,.8,y-2.5,b,y-2.5,a,y],C.redDark);}
    arch(c,0,0,1.4,2.4,C.ink);rect(c,-2.6,-13.6,5.2,.7,C.ink);rect(c,-1.4,-16.2,2.8,2.7,'#ffe08a');rect(c,-.1,-16.2,.2,2.7,C.ink);P(c,'M-1.9 -16.2 Q-1.3 -18.4 0 -18.6 Q1.3 -18.4 1.9 -16.2 Z',C.red);P(c,'M.4 -18.4 Q1.3 -18.2 1.9 -16.2 L.8 -16.2 Z',C.redDark);line(c,[0,-18.6,0,-19.8],.2,C.ink);
  });
  // beach
  P(c,'M-13 1 Q-8 -2 0 -2.2 Q14 -2.8 23 -1.2 Q27 -.6 29.5 1 Z',C.sand);P(c,'M-13 1 Q0 -.4 12 -.2 Q24 -.2 29.5 1 Z',C.sandDark);
  for(const[x,y,rx,ry]of[[-10.6,-.6,2.6,1.6],[-7.9,0,1.6,1],[26.6,-.4,2.3,1.4]]){ell(c,x,y,rx,ry,C.stone);ell(c,x+rx*.35,y+ry*.15,rx*.62,ry*.8,C.stoneDark);}rect(c,-14,.95,43.5,.05,C.sandDark);
  // banner on two driftwood poles
  line(c,[-6.4,.4,-6.4,-20],.6,C.woodDark);line(c,[24.6,.2,24.6,-20],.6,C.woodDark);circ(c,-6.4,-20.4,.65,C.mustard);circ(c,24.6,-20.4,.65,C.mustard);
  banner(c,-5.6,-19,23.8,-19,7,1.1,'HAMPUS!',5.6,C.red,C.redDark,C.white);for(const s of[-19,-12.4]){line(c,[-6.4,s-.3,-5.4,s+.2],.2,C.ink);line(c,[24.6,s-.3,23.6,s+.2],.2,C.ink);}
  // parasol and the deck chair that waited all along
  line(c,[12.9,-.3,12.4,-8.6],.3,C.wood);P(c,'M6.8 -6.6 Q7.8 -10.2 12.4 -10.4 Q17 -10.2 18 -6.6 Z',C.red);P(c,'M9.6 -6.6 Q10 -9.6 12.4 -10.4 Q14.8 -9.6 15.2 -6.6 Z',C.white);P(c,'M15.2 -6.6 Q14.8 -9.6 12.4 -10.4 Q17 -10.2 18 -6.6 Z',C.redDark);
  line(c,[6.4,-.2,10.2,-3.4],.32,C.woodDark);line(c,[10.6,-.2,5.4,-4.8],.32,C.wood);line(c,[6.8,-1.6,10.8,-1.6],.3,C.wood);
  P(c,'M5.1 -4.9 Q6.8 -1.4 10.8 -2.2 L10.9 -1.6 Q6.4 -.6 4.6 -4.6 Z',C.teal);P(c,'M6 -3.5 Q7 -2 8.6 -1.9 L8.4 -1.2 Q6.6 -1.4 5.4 -3.2 Z',C.white);ell(c,5.7,-4.7,.8,.45,C.red,.9);
  // cake and drink table
  rect(c,13.6,-2,3,.35,C.wood);line(c,[14,-1.8,13.8,0],.2,C.woodDark);line(c,[16.2,-1.8,16.4,0],.2,C.woodDark);rrect(c,14.1,-3.2,2,1.2,.15,C.pink);rrect(c,14.1,-3.4,2,.5,.2,C.white);for(let i=0;i<3;i++)line(c,[14.5+i*.6,-3.4,14.5+i*.6,-4],.14,[C.red,C.teal,C.red][i]);
  // sign
  rect(c,-3.4,-5.8,.36,1.6,C.woodDark);line(c,[-3.2,-.2,-3.2,-5.4],.36,C.woodDark);rrect(c,-6,-8.2,5.9,2.8,.3,C.wood);sign(c,'KULLAVIK',-3.05,-7.4,.95,5.2,C.paper);sign(c,'10 240 km',-3.05,-6.3,.85,5,C.mustard);
  // colony on the rocks
  put(c,'penguin',-10.8,-2,.8);put(c,'penguin',-7.9,-.8,.65,-1);put(c,'penguin',26.4,-1.6,.75,-1);put(c,'penguin',-4.9,.7,.75);
},live(c,t){
  // sweep of the lamp
  const k=K(t*.8);c.save();c.globalAlpha*=.3*Math.abs(k)+.05;const L=k>0?26:-8;poly(c,[-21,-38.5,-21+L*Math.abs(k),-44,-21+L*Math.abs(k),-35],'#ffe9a8');c.restore();circ(c,-21,-38.3,.85+.35*Math.abs(k),C.white);
  bunting(c,-6.4,-20,-19,-24,1,8,1,t);
  // fireworks
  for(let i=0;i<3;i++){const p=(t*.45+i*.33)%1,n=Math.floor(t*.45+i*.33),x=[2,12,21][(i+n)%3],y=-32-(n*7+i*5)%5,r=5.6*Math.sqrt(p);c.save();c.globalAlpha*=1-p*p;for(let j=0;j<12;j++){const a=j*PI/6;line(c,[x+K(a)*r*.62,y+S(a)*r*.62+p*p,x+K(a)*r,y+S(a)*r+p*p],.36,[C.mustard,C.plasmaHot,C.white][i]);}c.restore();}
  pg.forEach(([x,s,f,col],i)=>{const y=.7-Math.abs(S(t*3.4+i*1.1))*1;put(c,'penguin',x,y,s,f,t*3+i);partyHat(c,x+.05*f,y-2.3*s,s*.85,col);});
  confetti(c,t,22,-6,32,-26,25);
}};

export default {tunis:TUNIS,eljem:ELJEM,sahara:SAHARA,timbuktu:TIMBUKTU,tchad:TCHAD,kongo:KONGO,kilimanjaro:KILI,victoria:VIC,namib:NAMIB,kapstaden:KAPSTADEN,godahopp:GODA};
