// Biomes: colours, hills and what grows where.
export const BIOMES=[
 {to:560,name:'coast',top:'#7fc0cf',bot:'#e9f1dc',far:'#8fb9bd',mid:'#5f9a92',gr:'#8fae5d',gd:'#6d8f49',sea:1,hill:[.5,.5],props:['birch','spruce','rock','redhouse','boathouse','pine','flagpole','fence','rock','bush']},
 {to:2060,name:'halland',top:'#86c5d8',bot:'#f8e7bd',far:'#a7c29b',mid:'#7da565',gr:'#a3b758',gd:'#7f9645',sea:1,hill:[.6,.35],props:['birch','beech','redhouse','windmill','fence','spruce','bush','flagpole','redhouse']},
 {to:2660,name:'oresund',top:'#8db7d4',bot:'#f3dfc6',far:'#94aebb',mid:'#6f9680',gr:'#93ad62',gd:'#71904e',sea:1,hill:[.3,.25],props:['beech','windmill','linden','bush','fence','redhouse']},
 {to:3010,name:'germany',top:'#90a9c4',bot:'#efe3d0',far:'#92a3a8',mid:'#64866a',gr:'#86a357',gd:'#668444',hill:[.8,.6],props:['linden','farmhouse','windmill','spruce','beech','farmhouse','bush']},
 {to:3220,name:'alps',top:'#5fa3d6',bot:'#e4f1f5',far:'#c9dbe6',mid:'#8aa6b8',gr:'#7fae5e',gd:'#5f8d4b',hill:[3.2,1.6],sharp:1,props:['spruce','chalet','spruce','rock','fence']},
 {to:4030,name:'italy',top:'#7eb3c9',bot:'#fbcf9d',far:'#d3a98d',mid:'#a69a5b',gr:'#b9ab5a',gd:'#978a43',hill:[1.1,.9],props:['cypress','cypress','olive','villa','umbrellapine','bush']},
 {to:4320,name:'sea',top:'#4fa9c6',bot:'#d9f1e6',far:'#83c0c8',mid:'#4f9fb0',gr:'#3b93aa',gd:'#2b7488',water:1,hill:[.15,.1],props:[]},
 {to:4720,name:'nafrica',top:'#58acc9',bot:'#fbe3b0',far:'#dcb98a',mid:'#c99c63',gr:'#dcb873',gd:'#c29a55',hill:[.8,.6],props:['palm','olive','mudhouse','palm','cactusbush','bush']},
 {to:5230,name:'desert',top:'#6fb0c4',bot:'#ffd48a',far:'#e8b26e',mid:'#dc9a52',gr:'#eabb6c',gd:'#d19e50',hill:[1.4,1.1],props:['dune','cactusbush','palm','dune','rock']},
 {to:5760,name:'jungle',top:'#6fb8ae',bot:'#dff0c0',far:'#6ea386',mid:'#3f7d5d',gr:'#5f9550',gd:'#47783f',hill:[1,.9],props:['jungletree','palm','hut','jungletree','bush','termite']},
 {to:6330,name:'savanna',top:'#e58f5c',bot:'#ffe0a0',far:'#c98256',mid:'#a8723f',gr:'#d1a650',gd:'#b3893d',hill:[.7,.5],props:['acacia','baobab','termite','acacia','hut','bush']},
 {to:6780,name:'namib',top:'#4c9cc4',bot:'#ffd2a8',far:'#e07b45',mid:'#c75a32',gr:'#dd8449',gd:'#bf6635',hill:[2,1.5],sharp:.4,props:['dune','rock','acacia','cactusbush']},
 {to:1e9,name:'cape',top:'#d9849a',bot:'#ffe3bd',far:'#a58fa8',mid:'#6f8f78',gr:'#8fae62',gd:'#6e8f4d',sea:1,hill:[1.6,.8],props:['protea','bush','villa','protea','palm','rock']},
];
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
export const mix=(a,b,t)=>{const A=Array.isArray(a)?a:hex(a),B=Array.isArray(b)?b:hex(b);return A.map((v,i)=>v+(B[i]-v)*t);};
export const css=a=>Array.isArray(a)?`rgb(${a[0]|0},${a[1]|0},${a[2]|0})`:a;
const F=60; // half width of the blend between two biomes
export function biomeIndex(x){let i=0;while(x>BIOMES[i].to)i++;return i;}
export function palette(x){
  const i=biomeIndex(x),b=BIOMES[i];let o=null,t=0;
  if(BIOMES[i+1]&&x>b.to-F){o=BIOMES[i+1];t=(x-b.to+F)/(2*F);} else if(i&&x<BIOMES[i-1].to+F){o=BIOMES[i-1];t=.5-(x-BIOMES[i-1].to)/(2*F);}
  const p={i,water:b.water,sea:b.sea};for(const k of ['top','bot','far','mid','gr','gd'])p[k]=mix(b[k],o?o[k]:b[k],t);
  p.hf=b.hill[0]+((o?o.hill[0]:b.hill[0])-b.hill[0])*t;p.hm=b.hill[1]+((o?o.hill[1]:b.hill[1])-b.hill[1])*t;p.sharp=(b.sharp||0)*(1-t)+(o?(o.sharp||0)*t:0);
  p.seaA=(b.sea?1-t:0)+(o&&o.sea?t:0);return p;
}
const saw=v=>Math.abs(((v%2)+2)%2-1);
export function hill(u,seed,sharp){ const s=.5+.28*Math.sin(u*.9+seed)+.16*Math.sin(u*2.3+seed*2.1)+.06*Math.sin(u*5.1+seed); if(!sharp)return s; const k=.55*saw(u*.7+seed)+.3*saw(u*1.7+seed*1.7)+.15*saw(u*4.3);return s*(1-sharp)+k*sharp; }
