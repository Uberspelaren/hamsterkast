// Simulated player used for balancing.
import {Run,rng} from '../js/engine.js';
const R=rng(7);
export function bot(st,skill=1){
  const r=new Run(st,Math.floor(R()*1e9)),z=st.zone*4*skill;
  const pf=R()<z;r.launch(.78+(R()-.5)*.35,.6+R()*.4,pf,3,R()<.1*skill);let hold=0;
  while(r.mode!=='end'&&r.t<600){ const v=Math.hypot(r.vx,r.vy);
    const h=r.things.find(o=>o.d.g&&!o.d.bad&&o.hit<0&&o.x>r.x&&o.x-r.x<r.y*1.3+6);
    if(--hold<=0){hold=8;const vs=st.ld?st.vs:16;r.climb=R()<.55+.35*skill&&!(h&&r.y<14)&&(r.y<10&&r.vy<0&&v>vs*.8||v>vs*1.7);}
    r.boost=r.fuel>0&&(r.boost||r.fuel>st.fuel*.25)&&((r.y<9&&r.vy<0&&!h)||(r.t>1&&v<Math.max(st.vs,14)*1.1)||(r.boost&&R()<.97));
    r.step(1/60);r.ev.length=0; }
  return r;
}
