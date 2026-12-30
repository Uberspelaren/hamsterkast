import {C} from './art/kit.js';
import {drawHamster} from './art/hamster.js';
import LAUNCH1 from './art/launchers.js';
import EARTHLY from './art/things.js';
import SPACEY from './art/space.js';
import PROPS1 from './art/props.js';
import SWE from './art/sweden.js'; import EUR from './art/europe.js'; import AFR from './art/africa.js';
import {LANDS,PROPS2,THINGS2,LAUNCH2} from './art/galaxy.js';
import {WORLD,LANDMARKS,SIGNS,THINGS} from './data.js';
import {backFx,chargeFx,blast,meter,jet,rush} from './art/power.js';
import {screen} from './gfx.js';
import {cloud,hillTexture,tuft} from './art/scenery.js';
import {relief,TILE,sprite,emboss,crush,still,pxSize,groundTile,frameOf} from './pixel.js';
import {biomes,palette,css,mix,hill,biomeIndex} from './world.js';
const LAUNCH={...LAUNCH1,...LAUNCH2},PROPS={...PROPS1,...PROPS2};
export const LMART={...SWE,...EUR,...AFR,...LANDS};
const DISP='"Jersey 10",Impact,sans-serif';
const hash=n=>{n=Math.imul(n^0x9E3779B9,0x85EBCA6B);n^=n>>>13;n=Math.imul(n,0xC2B2AE35);return((n^n>>>16)>>>0)/4294967296;};
const reducedMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
const THING={...EARTHLY,...SPACEY,...THINGS2};
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

function bake(x,y,w,h,S,fn){const m=document.createElement('canvas');m.width=Math.max(2,Math.ceil(w*S)+2);m.height=Math.max(2,Math.ceil(h*S)+2);const g=m.getContext('2d',{willReadFrequently:true});g.translate(1,1);g.scale(S,S);g.translate(-x,-y);g.save();fn(g);g.restore();g.setTransform(1,0,0,1,0,0);g.putImageData(emboss(relief(g.getImageData(0,0,m.width,m.height)),S>2.4),0,0);return{m,x:x-1/S,y:y-1/S,w:m.width/S,h:m.height/S};}
const hsNow=v=>v.hsz||20;
export class View{
  constructor(cv){this.cv=cv;this.gl=screen(cv);if(this.gl&&this.gl.failed){const n=cv.cloneNode();cv.replaceWith(n);this.cv=cv=n;this.gl=null;}this.out=this.gl?null:cv.getContext('2d',{alpha:false});this.lowq=false;this.zap=0;this.tm=[];this.low=document.createElement('canvas');this.c=this.low.getContext('2d',{alpha:false,willReadFrequently:true});this.gt={};this.z=20;this.parts=[];this.pops=[];this.shake=0;this.rm=new Map();this.pm={};this.squash=0;this.stage=0;this.fx=[];this.hsz=0;this.resize();}
  // every launcher fills a good part of the screen, and later ones fill more
  fit(id,tier){const A=LAUNCH[id],fw=(this.port?.54:.30)+(this.port?.24:.10)*tier/17;return Math.min(2.6,fw*this.W/A.w/this.z0,this.gy*.58/A.h/this.z0);}
  fire(angle,tier,smash){this.zap=smash?1:.35+tier*.02;this.fx.push({t:0,T:smash?.75:.5,angle,tier,smash,x:null});}
  thump(r,lv){this.fx.push({t:0,T:.38,angle:Math.atan2(r.vy,r.vx),tier:Math.min(17,lv*2),mini:1,x:null});this.squash=-.5;}
  resize(){ const w=innerWidth,h=innerHeight,ps=pxSize(w,h,this.lowq),d=1/ps;if(w===this.W&&h===this.H&&d===this.d)return;this.W=w;this.H=h;this.d=d;const cw=Math.ceil(w*d),chh=Math.ceil(h*d);for(const q of[this.cv,this.low]){q.width=cw;q.height=chh;}this.cv.style.width=cw*ps+'px';this.cv.style.height=chh*ps+'px';this.c.imageSmoothingEnabled=false;
    this.port=h>w;this.z0=this.port?w/23:Math.min(w/42,h/22);this.hx0=w*(this.port?.3:.28);this.hxa=w*(this.port?.42:.34);this.hxc=this.hxa;this.gy=Math.round(h*(this.port?.74:.8));this.z=this.z0;this.neb=null;this.rm.clear();this.pm={};this.gt={};this.tf={}; }
  // moving between Earth and the galaxy: nothing painted for one fits the other
  newWorld(){this.gt={};this.tf={};this.parts=[];this.pops=[];this.fx=[];this.wasUp=false;}
  // props and landmarks become pixel sprites at a few fixed sizes
  bucket(zg){return Math.pow(2,Math.round(Math.log2(zg*this.d)*2.5)/2.5);}
  prop(k,zg){ const P=PROPS[k];let m=this.pm[k];if(!m){const t=document.createElement('canvas');t.width=240;t.height=240;const q=t.getContext('2d',{willReadFrequently:true}),s=4;q.translate(120,220);q.scale(s,s);P.draw(q,P.h);
      const D=q.getImageData(0,0,240,240).data;let x0=240,x1=0,y0=240,y1=0;for(let y=0;y<240;y++)for(let x=0;x<240;x++)if(D[(y*240+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
      m=this.pm[k]={x:(x0-121)/s,y:(y0-221)/s,w:(x1-x0+3)/s,h:(y1-y0+3)/s,at:{}};}
    const S=this.bucket(zg),key=S.toFixed(3);return m.at[key]||(m.at[key]=bake(m.x,m.y,m.w,m.h,S,g=>P.draw(g,P.h))); }
  landmark(id,zg){ const A=LMART[id],S=this.bucket(zg),key=id+S.toFixed(3);let e=this.rm.get(key);if(!e){e=bake(-A.w/2-1,-A.h-1.5,A.w+2,A.h+3,S,g=>A.draw(g));if(this.rm.size>9)this.rm.delete(this.rm.keys().next().value);}else this.rm.delete(key);this.rm.set(key,e);return e; }
  tile(i){ const B=biomes()[i];return this.gt[i]||(this.gt[i]=groundTile(mix(B.gr,B.gr,0),mix(B.gd,B.gd,0),mix(B.dirt,B.dirt,0),Math.ceil((this.H-this.gy)*this.d)+2,B.kind)); }
  // blit a baked sprite so its pixels line up with the screen's
  put(e,x,zg){const c=this.c,d=this.d,x0=Math.round((x+e.x*zg)*d),y0=Math.round((this.gyn+e.y*zg)*d),x1=Math.round((x+(e.x+e.w)*zg)*d),y1=Math.round((this.gyn+(e.y+e.h)*zg)*d);const gw=(x1-x0)*.46;c.save();c.setTransform(1,0,0,1,0,0);if(gw>5){c.globalAlpha=.26;c.fillStyle='#140a3a';c.beginPath();c.ellipse((x0+x1)/2+gw*.12,Math.round(this.gyn*d)+2,gw,Math.min(6,2+gw*.07),0,0,7);c.fill();c.globalAlpha=1;}c.drawImage(e.m,x0,y0,x1-x0,y1-y0);c.restore();}
  burst(x,y,n,col,sp=8,o={}){ if(this.parts.length>140)n=Math.ceil(n/3);for(let i=0;i<n;i++){const a=Math.random()*6.28,s=sp*(.3+Math.random());this.parts.push({x,y,vx:Math.cos(a)*s+(o.vx||0),vy:Math.abs(Math.sin(a))*s*(o.up||1),g:o.g??18,r:(o.r||.3)*(.5+Math.random()),t:0,T:(o.T||.6)*(.6+Math.random()*.7),col:Array.isArray(col)?col[i%col.length]:col,conf:o.conf,sky:o.sky});} }
  pop(text,col=C.white,size=22){this.pops.push({text,col,size,t:0});if(this.pops.length>4)this.pops.shift();}
  // s: {run, phase, angle, power, t, dt, save, fireP}
  frame(s){
    const t0=performance.now(),c=this.c,{W,H,d}=this,r=s.run,t=s.t,dt=s.dt,flying=r.mode==='fly'||r.mode==='roll';
    const v=Math.hypot(r.vx,r.vy),yy=Math.max(0,r.y),tz=flying||r.mode==='end'?this.z0*.74/(1+Math.min(1.7,Math.max(0,v-18)/105+yy/260)):this.z0;
    this.z+=(tz-this.z)*Math.min(1,dt*(tz<this.z?3.2:1.6)); const z=this.z,cap=H*(this.port?.36:.40);let gy=this.gy;
    const rawY=gy-yy*z,hy=rawY>cap?rawY:cap; let zg=z;if(rawY<cap)zg=z*Math.max(.3,Math.sqrt((gy-cap)/(yy*z)));
    const aiming=!flying&&r.mode!=='end',st0=r.st;this.hxc+=((aiming?this.hxa:this.hx0+(r.boosting?W*(r.over?.17:.1):0))-this.hxc)*Math.min(1,dt*(aiming?30:r.boosting?5:2.2));const hx=this.hxc,X=r.x;r.ahead=(W-hx)/z+6;this.hx=hx;this.hy=hy;this.zg=zg;
    let sx=0,sy=0;if(this.shake>.01&&s.save.opt.shake){sx=(Math.random()-.5)*this.shake*14;sy=(Math.random()-.5)*this.shake*14;}if(r.boosting&&!reducedMotion&&s.save.opt.shake)this.shake=Math.max(this.shake,r.over?.3:.16);this.shake*=Math.exp(-dt*7);
    c.setTransform(d,0,0,d,Math.round(sx*d),Math.round(sy*d));
    const P=palette(X),gal=WORLD===1,space=gal?0:clamp((yy-90)/190,0,1),deep=clamp((yy-520)/330,0,1),far=clamp((yy-840)/160,0,1),top=gal?P.top:mix(space<.5?mix(P.top,'#1f3f9e',space*2):mix('#1f3f9e','#070420',space*2-1),'#12021f',deep),bot=gal?mix(P.bot,P.top,.25):mix(mix(P.bot,space<.6?'#5a8fe0':'#231a63',clamp(space*1.1,0,1)),mix('#3b0f5c','#5a1040',far),deep);
    // leaving Earth: the ground sinks out of the picture and turns into a planet far below
    const orbit=gal?0:clamp((yy-215)/75,0,1);gy+=orbit*orbit*(H-gy+H*.2);const ground=orbit<.98;this.gyn=gy;
    const g=c.createLinearGradient(0,0,0,orbit>0?Math.min(gy,H):gy);g.addColorStop(0,css(mix(top,'#0a1a5a',.18)));g.addColorStop(.45,css(mix(top,bot,.42)));g.addColorStop(.8,css(mix(bot,top,.12)));g.addColorStop(1,css(gal?mix(P.bot,'#ffffff',.18):mix(bot,'#ffe2a8',.42*(1-space))));c.fillStyle=g;c.fillRect(-10,-10,W+20,H+20);
    if(space>.45){this.cosmos(c,W,H,X,yy,t,space,deep,far);if(orbit>.05)this.earth(c,W,H,X,yy,t,orbit,P);}
    if(gal){this.cosmos(c,W,H,X,yy,t,1,clamp((X-1800)/900,0,1),clamp((X-4300)/500,0,1),.55);this.spiral(c,W,gy,X,t,P);}
    // sun
    const sunR=Math.min(W,H)*.075,sunX=W*.76-X*.01%40,sunY=gy*(.24+.1*Math.sin(P.i*1.7)),sun=gal?0:1-orbit,low=P.i===10||P.i===11||P.i===5;
    if(sun>.1){c.save();c.translate(sunX,sunY);const sg=c.createRadialGradient(0,0,sunR*.6,0,0,sunR*4.2);sg.addColorStop(0,low?'#ffb35ccc':'#fff4c0cc');sg.addColorStop(.35,low?'#ff8a4a55':'#ffeeb055');sg.addColorStop(1,'#ffe9a000');c.globalAlpha=sun;c.fillStyle=sg;c.fillRect(-sunR*4.2,-sunR*4.2,sunR*8.4,sunR*8.4);
      if(!aiming)for(let i=0;i<12;i++){const a=i*.5236+t*.05,l=sunR*(i%2?2.5:3.3)*(1+.06*Math.sin(t*1.3+i)),w=.085;c.globalAlpha=sun*.2;c.fillStyle='#fff6cf';c.beginPath();c.moveTo(Math.cos(a-w)*sunR,Math.sin(a-w)*sunR);c.lineTo(Math.cos(a)*l,Math.sin(a)*l);c.lineTo(Math.cos(a+w)*sunR,Math.sin(a+w)*sunR);c.fill();}
      c.globalAlpha=sun;for(const[k,col]of[[1,low?'#ff7a3c':'#ffcf5a'],[.88,low?'#ffa04a':'#ffe48a'],[.66,low?'#ffc774':'#fff6d2']]){c.fillStyle=col;c.beginPath();c.arc(-sunR*(1-k)*.25,-sunR*(1-k)*.25,sunR*k,0,7);c.fill();}c.restore();}
    // clouds drift past at the height where they live
    if(!this.cl)this.cl=[46,64,84,110,140].map((w,i)=>cloud(i*7+3,w));
    { c.save();c.setTransform(1,0,0,1,Math.round(sx*d),Math.round(sy*d));const cw=this.low.width,gd=gy*d,fade=gal?0:1-clamp((yy-150)/90,0,1);
      if(fade>.02){ // a far bank along the horizon, then a middle layer
        for(const[n,par,yk,sc,al]of[[7,.035,.86,.55,.5],[5,.1,.6,.8,.75]]){c.globalAlpha=al*fade;const span=cw+170;for(let i=0;i<n;i++){const m=this.cl[(i*2+n)%5],x=((hash(i+n*9)*.7+i)/n*span-X*par*d*17-t*(1+par*14))%span;c.drawImage(m,Math.round((x+span)%span-150),Math.round(gd*(yk-.1*hash(i+n))-m.height*sc+yy*par*d*6),Math.round(m.width*sc),Math.round(m.height*sc));}}
      }
      // clouds he can actually fly through
      const cz=z*.8;if(yy<230&&!gal)for(let i=-1;i<8;i++){const cell=Math.floor(X*.5/30)+i,cx=hx+(cell*30+hash(cell)*16-X*.5)*cz,h=20+hash(cell+5)*110,cy=hy+(yy-h)*cz*.8,m=this.cl[Math.floor(hash(cell+3)*5)],k=(.75+.7*hash(cell+8))*cz/9;if(cy<-90||cy>gy-24)continue;c.globalAlpha=.94;c.drawImage(m,Math.round(cx*d),Math.round(cy*d-m.height*k*.5),Math.round(m.width*k),Math.round(m.height*k));}
      c.restore();c.globalAlpha=1; }
    if(ground&&!gal)this.birds(c,W,gy,X,t,space);
    // hills
    const hills=(par,amp,seed,col,sc,sh,trees)=>{const hh=amp*H*.105*(.45+.55*zg/z),q=1/d,pts=[],S=sc*(.55+.45*zg/z),yAt=px=>gy-hh*hill((px-hx)/S+X*par/12,seed,sh)-4;for(let px=-10;px<=W+14;px+=sh?q*2:q*3)pts.push(px,yAt(px));
      const path=o=>{c.beginPath();c.moveTo(-10,gy+2);for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],Math.min(gy+2,pts[i+1]+o));c.lineTo(W+14,gy+2);};
      for(const[o,m,k]of[[0,'#ffffff',.55],[q*1.5,'#ffffff',.12],[hh*.16+q*4,'#ffffff',0],[hh*.38+q*5,'#1b1450',.12],[hh*.68+q*6,'#1b1450',.24]]){c.fillStyle=css(mix(col,m,k));path(o);c.fill();}
      if(sh>.3&&P.i===4&&!gal){c.fillStyle='#ffffff';c.beginPath();c.moveTo(-10,-10);for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);for(let i=pts.length-2;i>=0;i-=2)c.lineTo(pts[i],pts[i+1]+Math.max(0,(gy-hh*.52-pts[i+1])*.62+((i>>1)%4<2?q*4:-q*2)));c.fill();}
      const kd=sh>.15||!gal&&P.i>=7&&P.i!==9&&P.i<12?'rock':'green',T=this.ht=this.ht||{};if(!T[kd])T[kd]=c.createPattern(hillTexture(kd),'repeat');T[kd].setTransform(new DOMMatrix([q,0,0,q,Math.round((-X*par/12*S)*d)*q,Math.round(gy*d)*q]));c.fillStyle=T[kd];path(q*2);c.fill();
      if(trees&&biomes()[P.i].props.length){const list=biomes()[P.i].props.filter(k=>!/flag|fence|rock|dune|bush|berg|shard|flower/.test(k)),step=.34,u0=Math.floor(((-20-hx)/S+X*par/12)/step),u1=((W+20-hx)/S+X*par/12)/step;c.globalAlpha=.8;for(let i=u0;list.length&&i<=u1;i++){if(hash(i+seed*50)<.3)continue;const px=((i+hash(i+3)*.7)*step-X*par/12)*S+hx,e=this.prop(list[Math.floor(hash(i+11)*list.length)],zg*.3),kz=zg*.3,by=yAt(px)+q*4;c.drawImage(this.far(e,css(mix(col,bot,.35))),Math.round((px+e.x*kz)*d)*q,Math.round((by+e.y*kz)*d)*q,Math.max(q*2,Math.round(e.w*kz*d)*q),Math.max(q*2,Math.round(e.h*kz*d)*q));}c.globalAlpha=1;}
      const hz=c.createLinearGradient(0,gy-hh*.8,0,gy);hz.addColorStop(0,css(bot).replace('rgb','rgba').replace(')',',0)'));hz.addColorStop(1,css(mix(bot,'#ffffff',.2)).replace('rgb','rgba').replace(')',',.3)'));c.fillStyle=hz;path(0);c.fill();};
    if(ground){hills(.35,P.hf*2.1,1.3,P.far,Math.max(120,W*.2),P.sharp);
    if(P.seaA>.02){c.globalAlpha=P.seaA;const sh=H*.04,sg=c.createLinearGradient(0,gy-sh,0,gy);sg.addColorStop(0,'#8fe0ee');sg.addColorStop(.25,'#3fa6d8');sg.addColorStop(1,'#1f6fb8');c.fillStyle=sg;c.fillRect(-10,gy-sh,W+20,sh+2);
      for(let i=0;i<26;i++){const row=hash(i+60),wx=((hash(i)*(W+60)-X*(1+row*2)+Math.sin(t*1.4+i)*5)%(W+60)+W+60)%(W+60)-30,on=Math.sin(t*(2+row*3)+i*2)>-.2;if(!on)continue;c.fillStyle=i%3?'#bff2ff':'#ffffff';c.fillRect(wx,gy-sh*(.95-.85*row),5+row*16,1/d);}
      const bx=((W*1.7-X*1.3)%(W*1.8)+W*1.8)%(W*1.8)-W*.3,by=gy-sh*.75+Math.sin(t*1.5)*1;c.fillStyle='#ffffff';c.beginPath();c.moveTo(bx,by-15);c.lineTo(bx+9,by-2);c.lineTo(bx,by-2);c.fill();c.fillStyle='#ffb59a';c.beginPath();c.moveTo(bx-1.5,by-12);c.lineTo(bx-7,by-2);c.lineTo(bx-1.5,by-2);c.fill();c.fillStyle='#8a3a2a';c.fillRect(bx-7,by-1.5,15,3);c.globalAlpha=1;}
    hills(.8,P.hm*1.35,4.2,P.mid,Math.max(80,W*.13),P.sharp*.6,zg>5);
    // ground: platform tiles, each belonging to the biome it stands in
    const xl=X-hx/zg,xr=X+(W-hx)/zg,tw=TILE/d/Math.pow(2,Math.round(Math.log2(zg)));c.save();c.setTransform(1,0,0,1,0,0);for(let i=Math.floor(xl/tw);i<=xr/tw;i++){const T=this.tile(biomeIndex(Math.max(0,(i+.5)*tw))),x0=Math.round((hx+(i*tw-X)*zg)*d),x1=Math.round((hx+((i+1)*tw-X)*zg)*d),bob=P.water?Math.round(Math.sin(t*2+i)*1.2):0;c.drawImage(T,x0,Math.round(gy*d)+bob,x1-x0,T.height);}c.restore();
    // props: one per cell, skipped where a landmark stands
    const cell=zg<5?18:11;for(let i=Math.floor(xl/cell)-1;i<=xr/cell+1;i++){const h=hash(i*13+cell),wx=i*cell+h*cell*.8,B=biomes()[biomeIndex(Math.max(0,wx))];if(!B.props.length||hash(i+77)<.2)continue;
      let near=false;for(const l of LANDMARKS)if(Math.abs(l.x-wx)<LMART[l.id].w*.55+3){near=true;break;}if(near||wx<44&&wx>-34)continue;
      this.put(this.prop(B.props[Math.floor(hash(i*3+5)*B.props.length)],zg),hx+(wx-X)*zg,zg);}
    // landmarks
    for(const l of LANDMARKS){const A=LMART[l.id],lx=l.id==='singan'?9:l.id==='southpole'?16:l.x,ps=hx+(lx-X)*zg,hw=A.w*.5*zg;if(ps+hw<-20||ps-hw>W+20)continue;this.put(this.landmark(l.id,zg),ps,zg);if(A.live&&zg>2.2){c.save();c.translate(ps,gy);c.scale(zg,zg);A.live(c,t);c.restore();}}
    // tufts and flowers in front, swaying a little
    if(zg>4)for(let i=Math.floor(xl/2.6);i<=xr/2.6;i++){const wx=(i+hash(i+500))*2.6;if(hash(i+900)<.42||wx<34&&wx>-20)continue;const bi=biomeIndex(Math.max(0,wx)),B=biomes()[bi];if(B.kind==='water')continue;const k=Math.floor(hash(i+77)*10),m=this.tf[bi+'_'+k]||(this.tf[bi+'_'+k]=tuft(mix(B.gr,B.gr,0),mix(B.gd,B.gd,0),k,B.kind)),kk=Math.max(.6,Math.min(1.3,zg*d/11));c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(m,Math.round((hx+(wx-X)*zg)*d),Math.round((gy+3)*d-m.height*kk),Math.round(m.width*kk),Math.round(m.height*kk));c.restore();}
    // signs and the record flag
    const sign=(wx,txt,col)=>{const px=hx+(wx-X)*zg;if(px<-90||px>W+90)return;const k=Math.max(.75,Math.min(1,zg/14));c.fillStyle=C.woodDark;c.fillRect(px-1.5*k,gy-34*k,3*k,34*k);c.font=`${17*k}px ${DISP}`;const w=c.measureText(txt).width+14*k;c.fillStyle=col;c.beginPath();c.rect(px-w/2,gy-56*k,w,24*k);c.fill();c.fillStyle=C.white;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,px,gy-43.5*k);};
    for(const q of SIGNS)sign(q[0],q[1],C.seaDark); if(s.save.best>8)sign(s.save.best,'Your best',C.red);
    // ground things
    for(const e of r.things){if(!e.d.g)continue;const px=hx+(e.x-X)*zg;if(px<-80||px>W+80)continue;const hh=e.hit>=0?clamp(e.hit/.7,0,1):0,q=e.d,m=zg*1.5;c.globalAlpha=.3;c.fillStyle='#140a3a';c.beginPath();c.ellipse(px+2,gy+2,q.w*.5*zg,Math.max(2,zg*.22),0,0,7);c.fill();c.globalAlpha=1;sprite(c,d,px,gy,q.w*.6*zg+m,q.h*zg+m*1.6,q.w*.6*zg+m,m*.5,g=>{g.scale(zg,zg);THING[e.k].draw(g,t+e.ph,hh);});}
    }
    // sky things share the hamster's own scale
    for(const e of r.things){if(e.d.g)continue;if(e.hit>=0&&(e.k==='coin'||e.k==='seed'||e.k==='fuel'||e.hit>.9))continue;const px=hx+(e.x-X)*z,py=hy+(yy-e.y)*z;const k=e.d.big?z*1.3:Math.max(z,9.5),mg=90+(e.d.big?e.d.r*k:0);if(px<-mg||px>W+mg||py<-mg||py>gy+mg*.5)continue;const R=e.d.r*k*1.5+4;
      if(e.hit<0&&(e.k==='coin'||e.k==='star')){const kk=Math.pow(1.06,Math.round(Math.log(k)/Math.log(1.06))),f=Math.floor((((t+e.ph)*3/6.2832)%1)*16),m=frameOf(e.k+f+'_'+kk.toFixed(2),d,e.d.r*kk*1.3+3,g=>{g.scale(kk,kk);THING[e.k].draw(g,(f+.5)/16*6.2832/3,0);});c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(m,Math.round(px*d-m.width/2),Math.round(py*d-m.height/2));c.restore();continue;}sprite(c,d,px,py,R,R*1.15,R,R*1.4,g=>{g.scale(k,k);THING[e.k].draw(g,t+e.ph,e.hit>=0?e.hit/.6:0);});}
    // launcher, on a darkened stage so nothing competes with it
    const LA=LAUNCH[r.st.launcher],lk=this.fit(r.st.launcher,st0.tier),L=zg*lk,ch=s.phase==='power'?s.power:s.phase==='fire'?1-s.fireP:0,lv=s.save.launchers[r.st.launcher]||0;
    const o={t,phase:s.phase==='fire'?'fire':s.phase==='power'?'charge':'idle',p:s.phase==='fire'?s.fireP:s.phase==='power'?s.power:0,angle:s.angle};if(flying||r.mode==='end'){o.phase='fire';o.p=1;}
    let held=null;const lx=hx+(0-X)*zg;this.stage+=((aiming?.3+.38*ch:0)-this.stage)*Math.min(1,dt*(aiming?7:4));
    if(this.stage>.01){const g2=c.createRadialGradient(lx,gy-LA.h*L*.45,10,lx,gy-LA.h*L*.45,Math.max(W,H)*.75),q=this.stage;g2.addColorStop(0,`rgba(40,22,104,${q*.42})`);g2.addColorStop(.45,`rgba(30,14,84,${q*.95})`);g2.addColorStop(1,`rgba(14,6,48,${Math.min(.92,q*1.45)})`);c.fillStyle=g2;c.fillRect(-20,-20,W+40,H+40);
      for(const k of[-1,1]){const x0=lx+k*W*.62,a=Math.sin(t*.7+k)*.05,g3=c.createLinearGradient(0,0,0,gy);g3.addColorStop(0,'rgba(255,240,190,0)');g3.addColorStop(1,`rgba(255,236,180,${.42*q})`);c.fillStyle=g3;c.beginPath();c.moveTo(x0-6,-10);c.lineTo(x0+6,-10);c.lineTo(lx+W*(.3+a),gy);c.lineTo(lx-W*(.3-a),gy);c.fill();}}
    if(lx>-LA.w*L*1.5){ const sh=reducedMotion?0:ch*ch*ch*L*.13,kick=s.phase==='fire'?Math.sin(Math.min(1,s.fireP*1.3)*Math.PI)*L*.55:0;c.save();c.translate(lx+(Math.random()-.5)*sh-Math.cos(s.angle)*kick,gy+(Math.random()-.5)*sh+Math.sin(s.angle)*kick*.4);c.scale(L,L);
      backFx(c,LA.w,LA.h,lv,st0.tier,t,ch);c.restore();const kx=Math.cos(s.angle)*kick,jx=(Math.random()-.5)*sh;sprite(c,d,lx+jx-kx,gy,LA.w*L*.75+30,LA.h*L*1.12+30,LA.w*L*.75+30,L*.6,g=>{g.scale(L,L);LA.draw(g,o);});if(aiming)held=LA.seat(o); }
    // trail
    if(flying&&v>26){const n=Math.min(12,(v-20)/9),a=Math.atan2(r.vy,r.vx);c.strokeStyle=s.smashed&&r.t<4?'#ffb31a':v>150?C.plasma:v>95?C.mustard:C.white;c.lineCap='round';for(let i=0;i<n;i++){const q=(hash(i+Math.floor(t*22))-.5)*z*2.2,L=(20+v*.55)*(.4+hash(i+3+Math.floor(t*22)));c.globalAlpha=.3;c.lineWidth=2;const bx=hx-Math.cos(a)*z*1.4+Math.sin(a)*q,by=hy+Math.sin(a)*z*1.4+Math.cos(a)*q;c.beginPath();c.moveTo(bx,by);c.lineTo(bx-Math.cos(a)*L,by+Math.sin(a)*L);c.stroke();}c.globalAlpha=1;}
    // a ribbon of light follows him when he is fast
    if(flying){const T=this.tail=this.tail||[];if(T.length&&Math.abs(T[T.length-1][0]-X)>400)T.length=0;T.push([X,yy]);while(T.length>18)T.shift();const p=clamp((v-45)/90,r.boosting?.6:0,1);
      if(p>0&&T.length>3){c.save();c.globalCompositeOperation='lighter';for(const[w,col,al]of[[.62,r.over||s.smashed&&r.t<4?'#ff6a1e':v>150?'#7a4aff':'#2f8cff',.34],[.3,r.over||s.smashed&&r.t<4?'#ffd23c':v>150?'#ff7af0':'#9fe8ff',.4]]){c.fillStyle=col;c.globalAlpha=al*p;c.beginPath();const n=T.length,B=[];for(let i=0;i<n;i++){const x=Math.max(-40,hx+(T[i][0]-X)*z),y=hy-hsNow(this)*.45+(yy-T[i][1])*z,h=hsNow(this)*w*(i/n);c.lineTo(x,y-h);B.push([x,y+h]);}for(let i=n-1;i>=0;i--)c.lineTo(B[i][0],B[i][1]);c.fill();}c.restore();}
    }else if(this.tail)this.tail.length=0;
    // Hampus
    const st=r.st,hs=Math.max(z*1.25,15);let px=hx,py=hy-hs*.8,rot=0,pose='fly';
    if(held){px=lx+held.x*L;py=gy+held.y*L;rot=held.rot||0;pose=s.phase==='fire'?'scared':s.phase==='power'?(s.power>.7?'scared':'idle'):'idle';}
    else if(r.mode==='fly'){rot=-Math.atan2(r.vy,r.vx);if(st.glider==='none'&&!r.boosting&&!r.dive&&!r.climb&&r.st.v<60)rot=this.spin=(this.spin||0)+dt*Math.min(9,v*.35);else this.spin=0;pose=r.dive?'dive':s.scare>0?'scared':v>120?'happy':'fly';}
    else if(r.mode==='roll'){this.spin=(this.spin||0)+r.vx*dt*.7;rot=this.spin;pose='dizzy';}
    else if(r.mode==='end')pose=s.happy?'happy':'dizzy';
    const helmet=gal||yy>225||r.ride>0||st.tier>=13?3:st.tier>=6?2:st.tier>=2?1:0;
    this.squash*=Math.exp(-dt*9);if(held)this.hsz=L*1.12;else this.hsz+=(hs-this.hsz)*Math.min(1,dt*3.5);const hs2=this.hsz,room=hs2*(held||r.mode!=='fly'?2.3:4.4);
    this.rush=(this.rush||0)+((r.boosting?1:0)-(this.rush||0))*Math.min(1,dt*8);if(this.rush>.03&&!reducedMotion)rush(c,W,H,t,this.rush,r.over?'#ffe07a':'#ffffff');
    if(r.ride>0){jet(c,px,py+hs2*3,Math.PI/2,hs2*.8,t,5,1,1);sprite(c,d,px,py+hs2*3.4,hs2*3,hs2*7,hs2*3,hs2,g=>{g.scale(hs2*.62,hs2*.62);THING.rocket.draw(g,t,0,1);});}
    // coming home from space he glows
    const heat=r.vy<-32&&yy<270&&yy>20&&r.mode==='fly'?clamp((-r.vy-32)/40,0,1)*clamp((270-yy)/60,0,1)*(r.hot||this.wasUp?1:0):0;if(yy>262)this.wasUp=true;else if(yy<20)this.wasUp=false;
    if(heat>.05){c.save();c.globalAlpha=heat;jet(c,px,py,Math.atan2(r.vy,r.vx),hs2*1.15,t,5,1,1);c.restore();}
    if(r.boosting)jet(c,px,py,Math.atan2(r.vy,r.vx),hs2,t,s.save.booster,r.burn,r.over);
    sprite(c,d,px,py,room,room,room,room,g=>{g.scale((1+this.squash*.35)*hs2,(1-this.squash*.35)*hs2);g.rotate(rot);drawHamster(g,{t,pose,glider:held||r.mode!=='fly'||r.dive?'none':st.glider,booster:st.booster,boosting:r.boosting?1:0,ball:st.ball,helmet,blink:(t%3.7)<.12});});
    if(held&&LA.front){sprite(c,d,lx,gy,LA.w*L*.7,LA.h*L*1.1,LA.w*L*.7,L*.6,g=>{g.scale(L,L);LA.front(g,o);});}
    if(held&&s.phase==='power')chargeFx(c,px,py,st0.tier,t,ch,L*1.5);
    this.fx=this.fx.filter(f=>(f.t+=dt)<f.T);for(const f of this.fx){if(f.x===null){f.x=X;f.y=yy;}blast(c,hx+(f.x-X)*zg,gy-f.y*zg,f.angle,f.tier,f.t/f.T,f.mini?hs*(1.3+f.tier*.06):L*(2.2+f.tier*.13)*(f.smash?1.6:1),f.smash);
      if(!reducedMotion&&!f.mini){c.globalAlpha=Math.max(0,.45-f.t*2.4);c.fillStyle=f.smash?'#fff0b0':'#fffaf0';if(c.globalAlpha>0)c.fillRect(-20,-20,W+40,H+40);c.globalAlpha=1;}}
    // shadow on the ground tells how high he is
    if(flying&&yy>1&&ground){c.globalAlpha=clamp(.3-yy*.0008,.08,.3);c.fillStyle=C.ink;c.beginPath();c.ellipse(hx,gy+5,Math.max(5,hs*.8*zg/z),3.5,0,0,7);c.fill();c.globalAlpha=1;}
    // particles live in world space
    this.parts=this.parts.filter(p=>(p.t+=dt)<p.T);for(const p of this.parts){p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const qx=hx+(p.x-X)*z,qy=hy+(yy-p.y)*z;c.globalAlpha=1-p.t/p.T;c.fillStyle=p.col;const q=p.r*Math.max(z,10);if(p.conf){c.save();c.translate(qx,qy);c.rotate(p.t*9+p.r*30);c.fillRect(-q,-q*.5,q*2,q);c.restore();}else{const u=1/d,n=Math.max(1,Math.round(q*(1-.6*p.t/p.T)*2*d))*u,X0=Math.round(qx*d)*u,Y0=Math.round(qy*d)*u;c.fillRect(X0-n/2,Y0-n/2,n,n);if(n>u*2){c.fillStyle='#ffffff';c.fillRect(X0-n/2,Y0-n/2,n*.45,n*.45);if((Math.floor(p.t*14)+(p.r*99|0))%3===0){c.fillStyle=p.col;c.fillRect(X0-n*1.2,Y0-u/2,n*2.4,u);c.fillRect(X0-u/2,Y0-n*1.2,u,n*2.4);}}}}c.globalAlpha=1;
    // floating words
    c.textAlign='center';c.textBaseline='middle';this.pops=this.pops.filter(p=>(p.t+=dt)<1);this.pops.forEach((p,i)=>{const k=Math.min(1,p.t*9),e=1+.35*(1-k);c.globalAlpha=p.t>.65?(1-p.t)/.35:1;c.font=`${p.size*1.3*e}px ${DISP}`;const tx=clamp(hx+30,W*.32,W*.7),ty=hy-hs*2.6-p.t*34-(this.pops.length-1-i)*30;c.lineWidth=5;c.strokeStyle=C.ink;c.lineJoin='round';c.strokeText(p.text,tx,ty);c.fillStyle=p.col;c.fillText(p.text,tx,ty);});c.globalAlpha=1;
    if((s.phase==='angle'||s.phase==='power')&&held)this.aim(s,px,py);
    if(s.meter)this.drawMeter(s.meter,t,st0.tier);
    this.zap*=Math.exp(-dt*6);
    if(this.gl)this.gl.draw(this.low,{zap:reducedMotion||this.zap<.08?0:this.zap,glow:.95});else this.out.putImageData(crush(c.getImageData(0,0,this.low.width,this.low.height)),0,0);
    // a phone that cannot keep up gets slightly bigger pixels instead of a slow game
    if(!this.lowq){this.tm.push(performance.now()-t0);if(this.tm.length>150){this.tm.sort((a,b)=>a-b);if(this.tm[75]>13){this.lowq=true;this.resize();}this.tm=[];}}
  }
  // the same tree seen through a lot of air
  far(e,tint){ if(e.far&&e.tint===tint)return e.far;const m=e.far||(e.far=document.createElement('canvas'));e.tint=tint;m.width=e.m.width;m.height=e.m.height;const g=m.getContext('2d');g.drawImage(e.m,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=.42;g.fillStyle=tint;g.fillRect(0,0,m.width,m.height);return m; }
  birds(c,W,gy,X,t,space){ if(space>.5)return;const q=1/this.d;c.fillStyle='#2b2450';c.globalAlpha=.6*(1-space*2);for(let f=0;f<2;f++){const bx=((hash(f+4)*W*2-X*(.5+f*.3)+t*(9+f*5))%(W*2)+W*2)%(W*2)-W*.4,by=gy*(.42+.16*f);for(let i=0;i<5+f*2;i++){const x=bx-Math.abs(i-2)*9-i,y=by+(i-2)*7+Math.sin(t*1.2+i)*2,u=Math.sin(t*9+i*1.3)>0?1:-1;c.fillRect(x,y,q*2,q);c.fillRect(x-q*2,y-q*u,q*2,q);c.fillRect(x+q*2,y-q*u,q*2,q);}}c.globalAlpha=1; }
  // stars in three depths and slow clouds of coloured gas. The gas is painted once and reused
  // the galaxy itself, hanging in the sky and growing the closer he gets to the middle
  spiral(c,W,gy,X,t,P){ const k=clamp(X/5900,0,1),R=W*(this.port?.2:.12)*(.55+k*1.5),q=2/this.d,cx=W*.72-X*.012%50,cy=gy*.3;c.save();c.translate(cx,cy);
    const g=c.createRadialGradient(0,0,0,0,0,R*1.1);g.addColorStop(0,'rgba(255,236,180,.75)');g.addColorStop(.25,'rgba(255,170,220,.32)');g.addColorStop(1,'rgba(120,90,255,0)');c.fillStyle=g;c.fillRect(-R*1.2,-R*1.2,R*2.4,R*2.4);c.rotate(-.35);
    for(let i=0;i<150;i++){const u=i/150,a=(i%3)*2.0944+u*5.2-t*.05,rr=R*(.08+.95*u)*(1+.08*(hash(i)-.5)),x=Math.cos(a)*rr+(hash(i+9)-.5)*R*.09,y=(Math.sin(a)*rr+(hash(i+31)-.5)*R*.09)*.45,z=u<.3?q*1.5:q;c.globalAlpha=(1-u*.65)*(.5+.35*Math.sin(t*2+i));c.fillStyle=u<.22?'#fff6d0':['#ffc4ea','#bfe0ff','#ffffff'][i%3];c.fillRect(x,y,z,z);}
    c.restore();c.globalAlpha=1; }
  cosmos(c,W,H,X,yy,t,space,deep,far,dim=1){ const a=clamp(space*1.8-.8,0,1);
    if(!this.neb)this.neb=[['#2a4bd8','#5a2ad0','#1fa0c8'],['#8a2ad8','#d83a9a','#1fb0a0'],['#ff5a6a','#ffb04a','#b03cff']].map((cols,n)=>{const m=document.createElement('canvas');m.width=128;m.height=128;const g=m.getContext('2d');
      for(let i=0;i<26;i++){const x=hash(i+n*50)*128,y=(.5+.34*Math.sin(x/128*6.28+n))*128+(hash(i*3+n)-.5)*50,r=12+hash(i*7+n)*26,q=cols[i%3];for(const ox of[-128,0,128])for(const oy of[-128,0,128]){const k=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,r);k.addColorStop(0,q+'38');k.addColorStop(1,q+'00');g.fillStyle=k;g.fillRect(x+ox-r,y+oy-r,r*2,r*2);}}return m;}).map(m=>{const n=Math.ceil(Math.max(W,H*.62)*this.d),b=document.createElement('canvas');b.width=b.height=n;const g=b.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=true;g.drawImage(m,0,0,n,n);return b;});
    const N=this.neb[0].width,cw=this.low.width,chh=this.low.height,ox=-Math.round(X*.55*this.d)%N,oy=Math.round(yy*.5*this.d)%N;c.save();c.setTransform(1,0,0,1,0,0);this.neb.forEach((m,n)=>{const q=a*dim*[1-deep,deep*(1-far),far][n];if(q<.03)return;c.globalAlpha=q;for(let x=ox;x<cw;x+=N)for(let y=oy-N;y<chh;y+=N)if(y+N>0&&x+N>0)c.drawImage(m,x,y);});c.restore();
    const q=1/this.d;for(let i=0;i<190;i++){const l=1+i%3,px=((hash(i)*(W+20)-X*.35*l)%(W+20)+W+20)%(W+20)-10,py=((hash(i+99)*(H+20)+yy*.6*l)%(H+20)+H+20)%(H+20)-10,tw=.55+.45*Math.sin(t*(1.5+hash(i+5)*3)+i);c.globalAlpha=a*(.3+.7*hash(i+7))*tw;c.fillStyle=['#ffffff','#bfe0ff','#ffe6b0','#ffc4ea'][i%4];
      if(i%13===0){c.fillRect(px-q*2,py,q*5,q);c.fillRect(px,py-q*2,q,q*5);}else{const s=l===3?q*2:q;c.fillRect(px,py,s,s);}}
    // now and then a shooting star
    const k=t/3.4,n=Math.floor(k),u=(k-n)*3.6;if(u<1&&a>.4){const x0=W*(.2+.9*hash(n)),y0=H*.45*hash(n+8);for(let i=0;i<16;i++){c.globalAlpha=a*(1-i/16)*Math.sin(u*Math.PI);c.fillStyle=i<3?'#ffffff':'#8fd8ff';const v=u*W*.7-i*q*3;c.fillRect(x0-v,y0+v*.45,q*(i<3?3:2),q*(i<3?2:1));}}c.globalAlpha=1; }
  // the curved Earth below, in the colours of whatever he is flying over
  earth(c,W,H,X,yy,t,orbit,P){ const down=clamp((yy-290)/420,0,1),R=Math.max(W,H)*(1.25-.75*down),top=H*(1.14-.36*orbit+.42*down*down),cx=W*.5,cy=top+R;if(top>H+60)return;
    for(const[w,al]of[[46,.1],[28,.16],[14,.26],[6,.5]]){c.globalAlpha=orbit*al;c.fillStyle='#6fc4ff';c.beginPath();c.arc(cx,cy,R+w*(1-.5*down),0,7);c.fill();}
    c.globalAlpha=orbit;c.save();c.beginPath();c.arc(cx,cy,R,0,7);c.clip();const g=c.createLinearGradient(0,top,0,top+R*.5);g.addColorStop(0,'#4fb4f0');g.addColorStop(.35,'#1f6fc4');g.addColorStop(1,'#0a1c5a');c.fillStyle=g;c.fillRect(0,top,W,H);
    const blob=(i,sp,col,sx,sy,yo)=>{const w=W*2.2,px=((hash(i)*w-X*sp)%w+w)%w-W*.6,u=(px-cx)/R,py=cy-Math.sqrt(Math.max(0,1-u*u))*(R-yo);c.fillStyle=col;c.beginPath();for(let k=0;k<=10;k++){const a=k*.628,r=.75+.35*hash(i*11+k%10);c.lineTo(px+Math.cos(a)*sx*r,py+Math.sin(a)*sy*r);}c.fill();};
    for(const[col,k,dy]of[['#7fe0ee',1.12,0],[css(mix(P.gd,'#103a4a',.25)),1,2],[css(P.gr),.93,-1],[css(mix(P.gr,'#fff2a8',.35)),.5,-H*.006]])for(let i=0;i<9;i++)blob(i,.7,col,W*(.12+.12*hash(i+40))*k,H*.035*k,H*(.03+.1*hash(i+20))-dy);
    for(const[col,al,dy]of[['#0a2a6a',.35,H*.008],['#cfe6ff',.9,0],['#ffffff',.95,-H*.003]]){c.globalAlpha=orbit*al;for(let i=30;i<48;i++)blob(i,.95,col,W*(.07+.1*hash(i+3))*(dy<0?.8:1),H*.008*(dy<0?.6:1),H*(.012+.13*hash(i+9))+dy);}
    // night creeps in from the left, the edge of the air glows
    const ng=c.createLinearGradient(0,0,W,0);ng.addColorStop(0,'rgba(8,4,50,.62)');ng.addColorStop(.55,'rgba(8,4,50,0)');c.globalAlpha=orbit;c.fillStyle=ng;c.fillRect(0,top,W,H);
    c.lineWidth=9;c.strokeStyle='rgba(150,225,255,.35)';c.beginPath();c.arc(cx,cy,R-2,0,7);c.stroke();c.lineWidth=3;c.strokeStyle='rgba(235,252,255,.85)';c.beginPath();c.arc(cx,cy,R-1,0,7);c.stroke();c.restore();c.globalAlpha=1; }
  aim(s,px,py){ const c=this.c,R=Math.max(96,Math.min(this.W-px-26,this.H*.3,this.port?999:150)),a=s.angle; c.save();c.translate(px,py);c.lineCap='butt';
    const arc=(w,col,a0,a1)=>{c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.arc(0,0,R,a0,a1);c.stroke();};
    if(s.phase==='angle'){arc(26,C.ink,-1.45,-.04);arc(18,C.steelDark,-1.42,-.07);arc(18,C.mustard,-1.0,-.6);arc(18,C.red,-.86,-.74);for(let i=0;i<=9;i++){const q=-1.42+i*.15;c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.moveTo(Math.cos(q)*(R-9),Math.sin(q)*(R-9));c.lineTo(Math.cos(q)*(R+9),Math.sin(q)*(R+9));c.stroke();}}
    c.rotate(-a);const pw=s.phase==='power',L=pw?R*(.5+.5*s.power):R;c.fillStyle=C.ink;const ar=(g,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(44,-5-g);c.lineTo(L-16,-7-g);c.lineTo(L-16,-17-g*1.6);c.lineTo(L+18+g*2,0);c.lineTo(L-16,17+g*1.6);c.lineTo(L-16,7+g);c.lineTo(44,5+g);c.fill();};ar(4,C.ink);ar(0,pw?(s.power>.7?C.red:C.mustard):C.white);c.restore();
    }
  drawMeter(m,t,tier){const w=Math.min(this.W*.8,470),h=this.port?54:38,b=this.port?this.gy+(this.H-this.gy)*.36:this.H-h-56;this.c.setTransform(this.d,0,0,this.d,0,0);meter(this.c,this.W,this.H,(this.W-w)/2-h*.1,b,w,h,m,t,tier);}
}
export function icon(cv,fn,w,h,oy=0){const W=(+cv.dataset.w||60)/1.5;cv.width=cv.height=W;const c=cv.getContext('2d',{willReadFrequently:true}),s=Math.min(W/w,W/h)*.92;c.translate(W/2,W/2+oy*s);c.scale(s,s);fn(c);c.setTransform(1,0,0,1,0,0);still(cv);}
// launchers are drawn in boxes with lots of air, so crop to what is really there
const crops={};
export function launcherIcon(cv,id){ const A=LAUNCH[id],S=6;if(!crops[id]){const t=document.createElement('canvas');t.width=t.height=40*S;const q=t.getContext('2d',{willReadFrequently:true});q.translate(20*S,32*S);q.scale(S,S);A.draw(q,{t:1,phase:'idle',p:0,angle:.7});
  const D=q.getImageData(0,0,240,240).data;let a=240,b=0,e=240,f=0;for(let y=0;y<240;y++)for(let x=0;x<240;x++)if(D[(y*240+x)*4+3]>90){a=Math.min(a,x);b=Math.max(b,x);e=Math.min(e,y);f=Math.max(f,y);}crops[id]=[a/S-20,e/S-32,(b-a)/S,(f-e)/S];}
  const [x,y,w,h]=crops[id],m=Math.max(w,h);icon(cv,c=>{c.translate(-x-w/2,-y-h/2);A.draw(c,{t:1,phase:'idle',p:0,angle:.7});},m*1.08,m*1.08); }
export function launcherHero(cv,id,tier,lv){ const A=LAUNCH[id],r=cv.getBoundingClientRect(),W=Math.round((r.width||360)/2),H=Math.round((r.height||170)/2);cv.width=W;cv.height=H;const c=cv.getContext('2d',{willReadFrequently:true});const[g0,g1]=tier<6?['#34506b','#1c2b3a']:tier<10?['#5b2b3c','#1d1a2c']:tier<13?['#1f4d77','#101d33']:['#4a2380','#150f2e'],g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,g0);g.addColorStop(1,g1);c.fillStyle=g;c.fillRect(0,0,W,H);
  const k=Math.min((H-17)/A.h,W*.72/A.w);c.save();c.translate(W/2,H-12);c.scale(k,k);backFx(c,A.w,A.h,lv,tier,1.2,.12);c.restore();sprite(c,1,W/2,H-12,A.w*k,A.h*k*1.1,A.w*k,k,g=>{g.scale(k,k);A.draw(g,{t:1,phase:'idle',p:0,angle:.7});});still(cv,false); }
export {still,LAUNCH,THING,THINGS,drawHamster};
