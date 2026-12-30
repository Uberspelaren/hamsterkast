// Turns the smooth vector art into late-90s PC platformer pixels: low resolution, dark outlines, lit edges, 256-ish dithered colours.
export const pxSize=(w,h)=>Math.max(2,Math.round(Math.min(w,h)/210));
const INK=[26,14,44],clip=v=>v<0?0:v>255?255:v;
// lookup per dither cell: value -> one of a few VGA-like steps
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);
const table=n=>BAY.map(b=>Uint8ClampedArray.from({length:256},(_,v)=>Math.round(Math.max(0,Math.min(n-1,Math.round(((v-128)*1.07+130)/255*(n-1)+b*.6)))*255/(n-1))));
const LR=table(9),LG=table(10),LB=table(8);
export function crush(img,sat=1.32){ const D=img.data,w=img.width,h=img.height,s=Math.round(sat*256);let i=0;const lr=[-1,-1,-1,-1],lg=[0,0,0,0],lb=[0,0,0,0],oR=[0,0,0,0],oG=[0,0,0,0],oB=[0,0,0,0];
  // neighbours four pixels apart share a dither cell and very often a colour, so remember the last answer per cell
  for(let y=0;y<h;y++){const q=(y&3)<<2;lr[0]=lr[1]=lr[2]=lr[3]=-1;for(let x=0;x<w;x++,i+=4){ if(!D[i+3])continue;const u=x&3,r=D[i],g=D[i+1],b=D[i+2];
    if(r!==lr[u]||g!==lg[u]||b!==lb[u]){const k=q|u,l=(r*77+g*150+b*29)>>8;lr[u]=r;lg[u]=g;lb[u]=b;oR[u]=LR[k][clip(l+((r-l)*s>>8))];oG[u]=LG[k][clip(l+((g-l)*s>>8))];oB[u]=LB[k][clip(l+((b-l)*s>>8))];}
    D[i]=oR[u];D[i+1]=oG[u];D[i+2]=oB[u]; }} return img; }
let mask=new Uint8Array(0);
// hard edges, a dark outline, light on top edges, shadow on lower right edges and a soft top-to-bottom falloff
export function emboss(img,line=true){ const D=img.data,w=img.width,h=img.height,n=w*h;if(mask.length<n)mask=new Uint8Array(n*2);const A=mask;let y0=h,y1=0;
  for(let i=0,p=3;i<n;i++,p+=4){A[i]=D[p]>132?1:0;if(A[i]){const y=i/w|0;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const H=Math.max(1,y1-y0);
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){ const p=i*4,up=y>0&&A[i-w],dn=y<h-1&&A[i+w],lf=x>0&&A[i-1],rt=x<w-1&&A[i+1];
    if(A[i]){ let f=1.1-.24*(y-y0)/H;if(!up)f*=1.24;else if(!dn||!rt)f*=.7;else if(!lf)f*=1.1;D[p]=clip(D[p]*f+(up?0:14));D[p+1]=clip(D[p+1]*f+(up?0:12));D[p+2]=clip(D[p+2]*f+(up?0:6));D[p+3]=255; }
    else if(line&&(up||dn||lf||rt)){D[p]=INK[0];D[p+1]=INK[1];D[p+2]=INK[2];D[p+3]=255;} }
  return img; }
// scratch canvases by size: browsers copy the whole canvas on every read, so small things must use small ones
const pool={};
const scratch=n=>{let k=48;while(k<n)k*=1.5;k|=0;if(!pool[k]){const S=document.createElement('canvas');S.width=S.height=k;pool[k]=[S,S.getContext('2d',{willReadFrequently:true})];}return pool[k];};
// Draw one animated thing through the pixel treatment. x,y in screen px, box = room around that point, d = canvas px per screen px
export function sprite(c,d,x,y,l,t,r,b,fn){ const ox=Math.round(x*d),oy=Math.round(y*d),L=Math.ceil(l*d)+2,T=Math.ceil(t*d)+2,w=Math.min(700,L+Math.ceil(r*d)+2),h=Math.min(700,T+Math.ceil(b*d)+2);
  if(ox-L>c.canvas.width||ox-L+w<0||oy-T>c.canvas.height||oy-T+h<0)return;
  const[S,X]=scratch(Math.max(w,h));
  X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.clearRect(0,0,w,h);X.translate(L,T);X.scale(d,d);X.save();fn(X);X.restore();
  X.setTransform(1,0,0,1,0,0);X.putImageData(emboss(X.getImageData(0,0,w,h)),0,0);
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(S,0,0,w,h,ox-L,oy-T,w,h);c.restore(); }
// things that come in dozens (coins, stars) keep their finished frames
const kept=new Map();
export function frameOf(key,d,room,fn){ let m=kept.get(key);if(!m){const n=Math.ceil(room*2*d)+4;m=document.createElement('canvas');m.width=m.height=n;const g=m.getContext('2d',{willReadFrequently:true});g.translate(n/2,n/2);g.scale(d,d);g.save();fn(g);g.restore();g.setTransform(1,0,0,1,0,0);g.putImageData(emboss(g.getImageData(0,0,n,n)),0,0);if(kept.size>260)kept.clear();kept.set(key,m);}return m; }
// a finished still picture (icons, postcards): emboss optional, then colours
export function still(cv,edges=true){const c=cv.getContext('2d'),i=c.getImageData(0,0,cv.width,cv.height);if(edges)emboss(i);c.putImageData(crush(i),0,0);}
const hash=(x,y)=>{let n=Math.imul(x*374761393+y*668265263,1274126177);n^=n>>>13;return((Math.imul(n,1103515245)^n>>>16)>>>0)/4294967296;};
const TEETH=[0,1,2,3,3,2,1,0,1,3,5,4,2,1,0,0,2,4,3,1,0,1,2,4,6,4,2,1,0,2,3,2];
// One chunk of platform: turf or sand on top, chiselled blocks fading into the dark below
export function groundTile(top,shade,dirt,h,kind){ const w=64,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),I=c.createImageData(w,h),D=I.data;
  const put=(x,y,col,f)=>{const p=(y*w+x)*4;D[p]=clip(col[0]*f);D[p+1]=clip(col[1]*f);D[p+2]=clip(col[2]*f);D[p+3]=255;};
  for(let x=0;x<w;x++){ const g=kind==='water'?0:kind==='sand'?6+Math.round(1.6*Math.sin(x/w*Math.PI*4)):6+TEETH[x%32];
    for(let y=0;y<h;y++){ const deep=Math.max(.2,1-.72*Math.pow(y/h,.8));
      if(kind==='water'){const wv=Math.sin((x+y*2.6)/w*Math.PI*4+y*.35)+Math.sin((x*2-y)/w*Math.PI*4);put(x,y,wv>1.25&&y%5<2?[214,248,255]:dirt,y<2?1.7:(wv>.4?1.15:.92)*Math.max(.35,deep));continue;}
      if(y<g){put(x,y,y<2?top.map(v=>v+55):y>=g-2?shade.map(v=>v*.8):hash(x,y)>.72?shade:top,1);continue;}
      if(y===g){put(x,y,INK,1);continue;}
      const row=Math.floor((y-6)/11),bx=(x+(row&1)*8+(row%3)*5)%16,by=(y-6)%11,rnd=.86+.28*hash(Math.floor((x+(row&1)*8+(row%3)*5)/16)%4,row);
      let f=rnd;if(bx===0||by===0)f=.36;else if(bx===15||by===10)f*=.68;else if(bx===1||by===1)f*=1.42;else if(hash(x+9,y)>.9)f*=.8;
      if((bx<2&&by<2)||(bx>14&&by>9)||(bx<2&&by>9)||(bx>14&&by<2))f=.36;
      put(x,y,dirt,f*deep*(y<g+4?.72:1)); } }
  c.putImageData(I,0,0);return cv; }
