// Shared palette and drawing helpers. Style: flat mid-century travel poster.
// Units: 1 = one world unit. Ground is y=0, UP IS NEGATIVE Y. Light comes from the upper left.
export const C = {
  ink:'#1c2b3a', inkSoft:'#3b4d5e', paper:'#f6ecd6', white:'#fffaf0',
  red:'#c8402f', redDark:'#93291f', falu:'#a63a2b', faluDark:'#7c281e',
  mustard:'#efb23a', mustardDark:'#c88a1c', sand:'#ead0a0', sandDark:'#cfa86c',
  teal:'#2f8f8b', tealDark:'#1f6568', sea:'#3f9fb0', seaDark:'#2b7488',
  leaf:'#6f9f4a', leafDark:'#4c7a3a', pine:'#2f5d4a', pineDark:'#214537',
  stone:'#b9b3a4', stoneDark:'#8d877b', grey:'#7e8a92', greyDark:'#566069',
  pink:'#f0a08c', peach:'#f7c59a', sky:'#a9d6de', wood:'#a06a3c', woodDark:'#74492a',
  steel:'#a9b7bf', steelDark:'#6f7f8a', glow:'#8ff7d2', plasma:'#7a5cff', plasmaHot:'#ff5fb0',
};
export function poly(c, pts, fill){ c.beginPath(); c.moveTo(pts[0],pts[1]); for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]); c.closePath(); c.fillStyle=fill; c.fill(); }
export function rect(c,x,y,w,h,fill){ c.fillStyle=fill; c.fillRect(x,y,w,h); }          // y = TOP edge (negative above ground)
export function rrect(c,x,y,w,h,r,fill){ c.beginPath(); c.roundRect(x,y,w,h,r); c.fillStyle=fill; c.fill(); }
export function circ(c,x,y,r,fill){ c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fillStyle=fill; c.fill(); }
export function ell(c,x,y,rx,ry,fill,rot=0){ c.beginPath(); c.ellipse(x,y,rx,ry,rot,0,Math.PI*2); c.fillStyle=fill; c.fill(); }
export function line(c,pts,w,stroke,cap='round'){ c.beginPath(); c.moveTo(pts[0],pts[1]); for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]); c.lineWidth=w; c.lineCap=cap; c.lineJoin='round'; c.strokeStyle=stroke; c.stroke(); }
// a flat building: lit front face + darker right-hand strip
export function block(c,x,w,h,front,side,sideFrac=.22){ rect(c,x,-h,w,h,front); rect(c,x+w*(1-sideFrac),-h,w*sideFrac,h,side); }
export function windows(c,x,yTop,cols,rows,w,h,gx,gy,fill){ c.fillStyle=fill; for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)c.fillRect(x+i*gx,yTop+j*gy,w,h); }
export function text(c,s,x,y,size,fill,align='center',font='"Bowlby One",Impact,sans-serif'){ c.save(); c.translate(x,y); c.scale(size/40,size/40); c.font='40px '+font; c.textAlign=align; c.textBaseline='middle'; c.fillStyle=fill; c.fillText(s,0,0); c.restore(); }
export function spruce(c,x,h,col=C.pine,dark=C.pineDark){ rect(c,x-h*.03,-h*.15,h*.06,h*.15,C.woodDark); for(let i=0;i<3;i++){const b=-h*(.1+i*.25),t=b-h*.42,w=h*(.24-i*.055);poly(c,[x-w,b,x,t,x+w,b],col);poly(c,[x,t,x+w,b,x+w*.15,b],dark);} }
export function tree(c,x,h,col=C.leaf,dark=C.leafDark){ rect(c,x-h*.035,-h*.45,h*.07,h*.45,C.woodDark); circ(c,x,-h*.68,h*.32,dark); circ(c,x-h*.05,-h*.72,h*.27,col); }
export function person(c,x,h,shirt=C.red,pants=C.ink){ rect(c,x-h*.1,-h*.42,h*.2,h*.42,pants); rrect(c,x-h*.14,-h*.78,h*.28,h*.4,h*.06,shirt); circ(c,x,-h*.89,h*.11,C.peach); }
