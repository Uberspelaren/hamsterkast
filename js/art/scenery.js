// Painted backdrops: clouds with volume, textures for far hills, tufts of grass. Everything is made once and reused.
const clip=v=>v<0?0:v>255?255:v,hash=(x,y=0)=>{let n=Math.imul(x*374761393+y*668265263,1274126177);n^=n>>>13;return((Math.imul(n,1103515245)^n>>>16)>>>0)/4294967296;};
const canvas=(w,h)=>{const m=document.createElement('canvas');m.width=w;m.height=h;return m;};
const TONES=[[255,255,255],[236,246,255],[203,222,247],[164,186,228],[132,152,208]];
// a cumulus made of balls, lit from the upper left, flat below
export function cloud(seed,w){ const h=Math.round(w*.5),m=canvas(w,h),c=m.getContext('2d'),I=c.createImageData(w,h),D=I.data,B=[];const n=7+Math.floor(hash(seed)*4);
  for(let i=0;i<n;i++){const u=(i+.5)/n,r=w*(.09+.11*Math.sin(u*Math.PI)*(.6+.7*hash(seed,i+1)));B.push([w*(.1+.8*u),h*.86-r*(.35+.75*hash(seed,i+30)*Math.sin(u*Math.PI)),r]);}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){ if(y>h*.88)continue;let best=-1,nx=0,ny=0;for(const[bx,by,r]of B){const dx=(x-bx)/r,dy=(y-by)/r,q=1-dx*dx-dy*dy;if(q>0){const z=Math.sqrt(q)*r;if(z>best){best=z;nx=dx;ny=dy;}}else if(y>by&&Math.abs(dx)<1&&best<0){best=0;nx=dx;ny=.9;}}
    if(best<0)continue;const l=.5-nx*.34-ny*.52-(y/h-.5)*.55+((x+y&1)?.05:-.05),t=l>.78?0:l>.52?1:l>.28?2:l>.05?3:4,p=(y*w+x)*4;D[p]=TONES[t][0];D[p+1]=TONES[t][1];D[p+2]=TONES[t][2];D[p+3]=255; }
  c.putImageData(I,0,0);return m; }
// shading laid over a hill: clumps of growth, or slanted rock
export function hillTexture(kind){ const n=96,m=canvas(n,n),c=m.getContext('2d'),I=c.createImageData(n,n),D=I.data;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){ const p=(y*n+x)*4;let v=0;
    if(kind==='rock'){const s=(y+Math.round(3*Math.sin(x*Math.PI/24)+2*Math.sin(x*Math.PI/12+1)))&31,o=hash((x>>4)+1,(y>>4)+2);v=s<2&&o>.35?.8:s<6?-.7:s>15&&s<19&&o>.5?-.45:hash(x>>1,y>>1)>.93?.4:0;}
    else for(const[g,a]of[[16,.9],[8,.5]]){const cx=Math.floor(x/g),cy=Math.floor(y/g);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const gx=(cx+i+n/g)%(n/g),gy=(cy+j+n/g)%(n/g);if(hash(gx+g,gy*7)<.45)continue;const ox=(cx+i+.2+.6*hash(gx,gy+3))*g-x,oy=(cy+j+.2+.6*hash(gx+9,gy))*g-y,r=g*.34;if(ox*ox+oy*oy<r*r)v=oy>r*.2?a:oy<-r*.35?-a:0;}}
    if(v>0){D[p]=D[p+1]=D[p+2]=255;D[p+3]=v*44;}else if(v<0){D[p]=20;D[p+1]=14;D[p+2]=66;D[p+3]=-v*52;} }
  c.putImageData(I,0,0);return m; }
// grass that stands in front of things. k picks the look
export function tuft(top,shade,k,kind){ const w=22,h=14,m=canvas(w,h),c=m.getContext('2d'),dot=(x,y,col)=>{c.fillStyle=col;c.fillRect(x,y,1,1);},css=(a,f=0)=>`rgb(${a.map(v=>clip(v+f)|0)})`;
  if(kind==='star'){for(let i=0;i<4;i++){const x=3+Math.round(hash(k,i)*15),y=3+Math.round(hash(k,i+9)*8),s=hash(k,i+4)>.5?2:1,col=i%2?'#ffffff':css(top,60);for(let j=-s;j<=s;j++){dot(x+j,y,col);dot(x,y+j,col);}dot(x,y,'#ffffff');}return m;}
  if(kind==='sand'){for(let i=0;i<5;i++)for(let j=0;j<3+hash(k,i)*4;j++)dot(8+i+Math.round((i-2)*j*.3),h-1-j,css(j>2?[222,196,110]:[150,118,58]));if(k%3===0){c.fillStyle='#fff0d0';c.fillRect(15,h-2,3,2);c.fillRect(14,h-1,5,1);}return m;}
  for(let i=0;i<11;i++){const x=3+i*1.5+hash(k,i),l=3+hash(k,i+20)*7,b=(hash(k,i+40)-.5)*.6;for(let j=0;j<l;j++)dot(Math.round(x+b*j*j*.12),h-1-j,j<1?css([26,40,40]):j>l-2?css(top,70):j>l*.5?css(top,12):css(shade));}
  const F=['#ffffff','#ff5a8a','#ffd23c','#7ab8ff','#ff8a3c'][k%5];if(k%2===0)for(const[x,y]of[[6,3+k%3],[14,5]]){dot(x,y+2,css(shade));dot(x,y+3,css(shade));c.fillStyle=F;c.fillRect(x-1,y,3,1);c.fillRect(x,y-1,1,3);dot(x,y,k%4?'#ffd23c':'#ff8a1e');}
  return m; }
