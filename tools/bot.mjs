// Simulated player used for balancing.
import {Run,rng} from '../js/engine.js';
const R=rng(7);
export function bot(st,skill=1){
  const r=new Run(st,Math.floor(R()*1e9)),z=st.zone*4*skill;
  const pf=R()<z;r.launch(.78+(R()-.5)*.35,.6+R()*.4,pf,3,R()<.1*skill);let hold=0;
  while(r.mode!=='end'&&r.t<600){ const v=Math.hypot(r.vx,r.vy);
    const h=r.things.find(o=>o.d.g&&!o.d.bad&&o.hit<0&&o.x>r.x&&o.x-r.x<r.y*1.3+6);
    r.dive=!!h&&r.y<22&&r.y>1&&R()<.8*skill; r.boost=(r.y<9&&r.vy<0&&!h)||(r.t>1&&v<st.vs*.9);
    r.step(1/60);r.ev.length=0; }
  return r;
}
