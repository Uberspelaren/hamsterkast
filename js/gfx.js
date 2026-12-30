// Last step of every frame, on the graphics chip: glow around bright things, richer colour, fine dithering, and a soft vignette.
// Returns null where WebGL is missing; render.js then does a simpler version by hand.
const VS='attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D t;uniform vec2 r;uniform float zap,glow;
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec3 hot(vec2 p){vec3 c=texture2D(t,p).rgb;float m=max(c.r,max(c.g,c.b)),n=min(c.r,min(c.g,c.b));return c*smoothstep(.78,1.,m)*(.35+.65*smoothstep(.15,.7,m-n)+.5*smoothstep(.9,1.,n));}
float bay(vec2 p){p=mod(floor(p),4.);float x=p.x,y=p.y;vec2 a=mod(vec2(x,y),2.),b=floor(vec2(x,y)/2.);float m1=mod(a.x*2.+a.y*3.,4.),m2=mod(b.x*2.+b.y*3.,4.);return (m1*4.+m2+.5)/16.-.5;}
void main(){vec2 px=1./r,p=u;
 vec3 c=texture2D(t,p).rgb;
 if(zap>0.){c.r=texture2D(t,p+vec2(px.x*floor(zap*5.+.5),0.)).r;c.b=texture2D(t,p-vec2(px.x*floor(zap*5.+.5),0.)).b;}
 vec3 b=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.7854;vec2 o=vec2(cos(a),sin(a));b+=hot(p+o*px*2.)*.5+hot(p+o*px*5.)*.32+hot(p+o*px*10.)*.18;}
 b/=8.;c+=b*glow*(1.-c*.75);
 float l=lum(c);c=mix(vec3(l),c,1.3);c=(c-.5)*1.06+.515;
 vec2 q=u-.5;c*=1.-dot(q,q)*.34;
 vec3 n=vec3(20.,22.,18.);c=floor(c*n+bay(u*r)*.7+.5)/n;gl_FragColor=vec4(c,1.);}`;
export function screen(cv){
  let g=null;try{g=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});}catch{}if(!g)return null;let U,ok=false;
  const init=()=>{const sh=(k,s)=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)&&!g.isContextLost())console.error(g.getShaderInfoLog(o));return o;},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return false;g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
    g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.NEAREST],[g.TEXTURE_MAG_FILTER,g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
    U=Object.fromEntries(['r','zap','glow'].map(n=>[n,g.getUniformLocation(p,n)]));return true;};
  ok=init();if(!ok)return {failed:true};cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;});cv.addEventListener('webglcontextrestored',()=>{ok=init();});
  return {draw(src,o){if(!ok)return;g.viewport(0,0,cv.width,cv.height);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,src);g.uniform2f(U.r,cv.width,cv.height);g.uniform1f(U.zap,o.zap);g.uniform1f(U.glow,o.glow);g.drawArrays(g.TRIANGLES,0,3);}};
}
