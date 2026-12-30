// Turns the smooth vector art into late-90s PC platformer pixels: low resolution, dark outlines, lit edges, 256-ish dithered colours.
// one game pixel in css px: about 1.5 on a phone, always a whole number of real screen dots so pixels stay even
export const pxSize=(w,h,low)=>{const r=window.devicePixelRatio||1,t=Math.min(w,h)/(low?195:260);return Math.max(1,Math.round(t*r))/r;};
const INK=[26,14,44],clip=v=>v<0?0:v>255?255:v;
// lookup per dither cell: value -> one of a few VGA-like steps
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);
const table=n=>BAY.map(b=>Uint8ClampedArray.from({length:256},(_,v)=>Math.round(Math.max(0,Math.min(n-1,Math.round(((v-128)*1.07+130)/255*(n-1)+b*.6)))*255/(n-1))));
const LR=table(16),LG=table(18),LB=table(14);
export function crush(img,sat=1.32){ const D=img.data,w=img.width,h=img.height,s=Math.round(sat*256);let i=0;const lr=[-1,-1,-1,-1],lg=[0,0,0,0],lb=[0,0,0,0],oR=[0,0,0,0],oG=[0,0,0,0],oB=[0,0,0,0];
  // neighbours four pixels apart share a dither cell and very often a colour, so remember the last answer per cell
  for(let y=0;y<h;y++){const q=(y&3)<<2;lr[0]=lr[1]=lr[2]=lr[3]=-1;for(let x=0;x<w;x++,i+=4){ if(!D[i+3])continue;const u=x&3,r=D[i],g=D[i+1],b=D[i+2];
    if(r!==lr[u]||g!==lg[u]||b!==lb[u]){const k=q|u,l=(r*77+g*150+b*29)>>8;lr[u]=r;lg[u]=g;lb[u]=b;oR[u]=LR[k][clip(l+((r-l)*s>>8))];oG[u]=LG[k][clip(l+((g-l)*s>>8))];oB[u]=LB[k][clip(l+((b-l)*s>>8))];}
    D[i]=oR[u];D[i+1]=oG[u];D[i+2]=oB[u]; }} return img; }
let mask=new Uint8Array(0);
// hard edges, a dark outline, light on top edges, shadow on lower right edges and a soft top-to-bottom falloff
// flat colour areas get depth: a soft shadow under every overhang, a bright rim where a surface starts, and a touch of grain
export function relief(img){ const D=img.data,w=img.width,h=img.height,L=new Int16Array(w*h);for(let i=0,p=0;i<L.length;i++,p+=4)L[i]=D[p+3]>132?(D[p]*77+D[p+1]*150+D[p+2]*29)>>8:-1;
  for(let y=2;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,l=L[i];if(l<0)continue;const u=L[i-w],u2=L[i-w*2],e=L[i-1],dn=L[i+w];let f=1;
    if(u>=0&&u<l-26)f=.76;else if(u2>=0&&u2<l-26&&u>=0)f=.88;else if(u>l+26&&u>=0)f=1.1;else if(dn>=0&&dn<l-26)f=1.13;if(e>=0&&e<l-26)f*=1.1;else if(e>l+26)f*=.9;
    f*=.965+.07*hash(x,y)-(hash(x>>2,y>>2)>.86?.035:0);const p=i*4;D[p]=clip(D[p]*f);D[p+1]=clip(D[p+1]*f);D[p+2]=clip(D[p+2]*f);}return img; }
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
export function still(cv,edges=true){const c=cv.getContext('2d'),i=relief(c.getImageData(0,0,cv.width,cv.height));if(edges)emboss(i);c.putImageData(crush(i),0,0);}
const hash=(x,y)=>{let n=Math.imul(x*374761393+y*668265263,1274126177);n^=n>>>13;return((Math.imul(n,1103515245)^n>>>16)>>>0)/4294967296;};
const TEETH=[0,1,2,3,3,2,1,0,1,3,5,4,2,1,0,0,2,4,3,1,0,1,2,4,6,4,2,1,0,2,3,2];
// One chunk of platform: turf or sand on top, chiselled blocks fading into the dark below
const FIND=[ // small things buried in the ground, drawn with one character per pixel
  ['.w...w.','wwwwwww','.w...w.'],['..c..','.cCc.','cCCCc','.cCc.','..c..'],['.oooo.','oOOOOo','oOooOo','oOoOOo','oOOOOo','.oooo.'],['.gggg.','gGGGGg','gGggGg','gGGGGg','.gggg.'],['r.....r','.r...r.','..rRr..','.r...r.'],['.wwww.','wkwwkw','wwwwww','.wkkw.']];
const FC={w:[240,232,210],c:[60,200,235],C:[190,248,255],o:[150,120,96],O:[205,176,140],g:[206,140,30],G:[255,214,80],r:[120,80,50],R:[160,110,70],k:[60,40,50]};
export const TILE=128;
export function groundTile(top,shade,dirt,h,kind){ const w=TILE,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),I=c.createImageData(w,h),D=I.data;
  const put=(x,y,col,f)=>{if(x<0||x>=w||y<0||y>=h)return;const p=(y*w+x)*4;D[p]=clip(col[0]*f);D[p+1]=clip(col[1]*f);D[p+2]=clip(col[2]*f);D[p+3]=255;},mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const cool=[46,30,96];
  for(let x=0;x<w;x++){ const g=kind==='water'?0:kind==='sand'?8+Math.round(2*Math.sin(x/w*Math.PI*6)+Math.sin(x/w*Math.PI*10)):8+TEETH[x%32]+(hash(x>>2,5)*3|0);
    for(let y=0;y<h;y++){ const deep=Math.max(.24,1-.7*Math.pow(y/h,.75)),far=Math.min(1,y/h*1.1);
      if(kind==='water'){ const a=x/w*Math.PI*2,wv=Math.sin(a*3+y*.33)+Math.sin(a*5-y*.21)+.7*Math.sin(a*2+y*.7),ray=Math.sin(a*4+y*.05)>.72&&y>10?1.22:1;put(x,y,y<1?[240,252,255]:wv>2&&y<34?[226,250,255]:wv>1.45&&y<60?mixc(dirt,[150,230,255],.5):mixc(dirt,[14,34,110],far*.85),(y<4?1.45:1)*ray);continue; }
      if(kind==='star'){ // the Milky Way as a road: glowing dust on top, deep space underneath
        const a=x/w*Math.PI*2,sw=Math.sin(a*2+y*.09)+Math.sin(a*3-y*.13+1)+.6*Math.sin(a*5+y*.21),edge=3+Math.round(1.4*Math.sin(a*4)+Math.sin(a*7)),q=hash(x,y),dust=Math.max(0,1-y/(h*.9));
        if(y<1)put(x,y,top.map(v=>v+95),1);else if(y<edge)put(x,y,q>.8?[255,255,255]:top.map(v=>v+30),1);else if(y<edge+4)put(x,y,q>.6-(y-edge)*.1?top:shade,1);
        else if(q>.994)put(x,y,[255,255,255],1);else if(q>.984)put(x,y,mixc(top,[255,255,255],.35),.9);
        else put(x,y,sw>1.35?mixc(shade,top,.35):sw>.55?mixc(dirt,shade,.55):sw>-.6?dirt:mixc(dirt,[10,4,40],.45),(y<edge+7?.72:1)*(.28+.62*dust));
        continue; }
      if(kind==='sand'&&y<g){const rip=(y*3+Math.round(3*Math.sin(x/w*Math.PI*8)))%9;put(x,y,y<1?top.map(v=>v+70):y<2?top.map(v=>v+38):y>=g-2?shade.map(v=>v*.82):rip===0?shade:hash(x,y)>.94?top.map(v=>v+40):top,1);continue;}
      if(y<g){const bl=hash(x,3)>.5?1:0;put(x,y,y<1?top.map(v=>v+78):y<3?top.map(v=>v+(bl?46:22)):y>=g-2?shade.map(v=>v*.66):y>=g-5?shade.map(v=>v*(bl?.92:.8)):(x+y*3)%7===0?top.map(v=>v+26):hash(x,y)>.7?shade:top,1);continue;}
      if(y===g){put(x,y,INK,1);continue;}
      const row=Math.floor((y-8)/14),off=(row&1)*12+(row%3)*7,X=(x+off)%w,seg=[0,22,38,64,82,104,128],si=seg.findIndex((v,i)=>X>=v&&X<seg[i+1]),bw=seg[si+1]-seg[si],bx=X-seg[si],by=(y-8)%14,id=si+row*7,rnd=.84+.32*hash(id,row);
      let f=rnd,col=mixc(dirt,cool,far*.55);const cor=Math.min(bx,bw-1-bx)+Math.min(by,13-by);
      if(bx===0||by===0||cor<2)f=.3;else if(bx===bw-1||by===13)f*=.58;else if(bx===bw-2||by===12)f*=.78;else if(by===1)f*=1.6;else if(bx===1)f*=1.42;else if(by===2)f*=1.18;
      else{const q=hash(x+9,y);f*=q>.93?1.22:q<.09?.74:1;const cr=hash(id,77);if(cr>.7){const m=(bx-bw*.3)*.8+Math.round(1.5*Math.sin(by*1.7));if(Math.abs(m-by)<.7)f*=.5;else if(Math.abs(m-by-1)<.7)f*=1.25;}if(kind==='turf'&&cr<.3&&row<3&&by<4+3*Math.sin(bx*.5)*hash(id,5))col=mixc(col,shade,.6);}
      put(x,y,col,f*deep*(y<g+5?.62+.07*(y-g):1)); }
    // hanging roots
    if(kind==='turf'&&hash(x,900)>.93)for(let y=g+1;y<g+4+hash(x,901)*9;y++)put(x+Math.round(Math.sin(y*.9)),y,[92,60,40],.9); }
  if(kind!=='water'&&kind!=='star')for(let i=0;i<5;i++){const F=FIND[Math.floor(hash(i,dirt[0]|0)*FIND.length)],x0=8+i*24+(hash(i,31)*8|0),y0=26+(hash(i,32)*Math.max(1,h-60)|0);if(kind==='sand'&&i>3)continue;F.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.')put(x0+x,y0+y,FC[ch],Math.max(.5,1-.5*y0/h));}));}
  c.putImageData(I,0,0);return cv; }
