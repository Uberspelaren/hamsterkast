// Small repeated scenery between landmarks. draw(ctx,h): base centre at origin, h = wanted height (defaults to natural size).
import { C, poly, rect, rrect, circ, ell, line, windows, spruce as kSpruce } from './kit.js';

// f draws at natural height H; other heights are scaled
const P = (H, f) => ({ h: H, draw(c, h = H) { c.save(); if (h !== H) c.scale(h / H, h / H); f(c); c.restore(); } });
const blob = (c, list, col) => { for (const [x, y, rx, ry] of list) ell(c, x, y, rx, ry === undefined ? rx : ry, col); };
const arch = (c, x, y, w, h, fill) => { c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h + w / 2); c.arc(x, y - h + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w / 2, y); c.closePath(); c.fillStyle = fill; c.fill(); };
// gabled wall + roof slab, seen end-on
function gable(c, w, h, r, wall, side, roof, roofD, over = .5) {
  rect(c, -w / 2, -h, w, h, wall); rect(c, w * .3, -h, w * .2, h, side); poly(c, [-w / 2, -h, 0, -h - r, w / 2, -h], wall);
  const k = r / (w / 2), e = w / 2 + over, y = -h + over * k, t = .55;
  poly(c, [-e, y, 0, -h - r, 0, -h - r - t, -e, y - t], roof); poly(c, [e, y, 0, -h - r, 0, -h - r - t, e, y - t], roofD);
}
function frond(c, x, y, a, L, col) { // drooping palm leaf
  const dx = Math.cos(a) * L, dy = Math.sin(a) * L;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx * .55, y + dy - L * .3, x + dx, y + dy + L * .3); c.quadraticCurveTo(x + dx * .45, y + dy * .5 + L * .06, x, y); c.fillStyle = col; c.fill();
}

export default {
  spruce: P(8, c => kSpruce(c, 0, 8.8)),
  birch: P(8, c => {
    line(c, [0, 0, .1, -4, .3, -7], .5, C.white, 'butt'); line(c, [.05, -3, -1.1, -4.6], .22, C.white); line(c, [.15, -3.6, 1.3, -5], .22, C.stone); for (const [x, y] of [[-.23, -.6], [.02, -1.4], [-.2, -2.3], [.05, -3.1]]) rect(c, x, y, .26, .16, C.ink);
    blob(c, [[1, -5, 1.2, 1.5], [.7, -6.4, 1.1, 1.4]], C.leafDark); blob(c, [[-1, -4.8, 1.1, 1.4], [-.2, -6, 1.4, 1.8], [.1, -7, .8, 1]], '#93b85a');
  }),
  pine: P(9, c => {
    line(c, [0, 0, .1, -4, -.2, -8], .55, '#a8623a', 'butt'); line(c, [.1, -5, 1.7, -6.2], .25, '#a8623a'); line(c, [0, -4.4, -1.5, -5.6], .25, '#a8623a'); rect(c, -.28, -2.2, .56, 2.2, C.woodDark);
    blob(c, [[1.7, -6.1, 1.3, .7], [-1.6, -5.6, 1.1, .6], [.4, -7.3, 1.8, 1]], C.pineDark); blob(c, [[1.4, -6.4, .9, .45], [-1.8, -5.8, .8, .4], [-.1, -7.7, 1.6, .9], [-.3, -8.4, .9, .6]], C.pine);
  }),
  redhouse: P(6.2, c => {
    rect(c, -4.2, -.4, 8.4, .4, C.stoneDark); rect(c, -4, -3.6, 8, 3.2, C.falu); rect(c, 2.6, -3.6, 1.4, 3.2, C.faluDark); for (let i = 1; i < 10; i++) rect(c, -4 + i * .8, -3.6, .08, 3.2, C.faluDark);
    rect(c, 1.7, -6.2, .8, 1.6, C.faluDark); poly(c, [-4.6, -3.5, -3.4, -5.6, 3.4, -5.6, 4.6, -3.5], C.inkSoft); poly(c, [3, -3.5, 2.4, -5.6, 3.4, -5.6, 4.6, -3.5], C.ink); rect(c, -4.4, -3.6, 8.8, .28, C.white);
    for (const x of [-4.05, 3.7]) rect(c, x, -3.6, .35, 3.2, C.white);
    for (const x of [-3, 1.8]) { rect(c, x, -2.9, 1.4, 1.5, C.white); rect(c, x + .2, -2.7, 1, 1.1, C.ink); rect(c, x + .62, -2.7, .14, 1.1, C.white); } rect(c, -.8, -2.9, 1.6, 2.5, C.white); rect(c, -.6, -2.7, 1.2, 2.3, C.tealDark);
  }),
  boathouse: P(5, c => {
    for (const x of [-1.8, 0, 1.6]) rect(c, x, -.8, .3, 1, C.woodDark); c.translate(0, -.6); gable(c, 4, 2.4, 1.5, C.falu, C.faluDark, C.stoneDark, C.greyDark, .35); rect(c, -1.1, -2, 2.2, 2, C.white); rect(c, -.9, -1.8, 1.8, 1.8, C.ink); rect(c, -2.02, -2.4, .25, 2.4, C.white); rect(c, 1.77, -2.4, .25, 2.4, C.white); rect(c, -2.8, 0, 5.6, .25, C.wood); circ(c, 0, -2.8, .32, C.mustard); circ(c, 0, -2.8, .15, C.falu);
  }),
  rock: P(1.8, c => {
    c.beginPath(); c.moveTo(-3.2, 0); c.quadraticCurveTo(-2.8, -1.3, -1.2, -1.6); c.quadraticCurveTo(.8, -2.1, 1.8, -1.1); c.quadraticCurveTo(3, -.9, 3.3, 0); c.closePath(); c.fillStyle = '#c4a79a'; c.fill();
    c.beginPath(); c.moveTo(.2, 0); c.quadraticCurveTo(1.4, -.7, .9, -1.65); c.quadraticCurveTo(1.5, -1.5, 1.8, -1.1); c.quadraticCurveTo(3, -.9, 3.3, 0); c.closePath(); c.fillStyle = '#97796f'; c.fill(); line(c, [-2, -.4, -.8, -.9, .2, -.8], .1, '#97796f'); ell(c, -1.3, -1.35, .55, .15, C.mustard, -.15);
  }),
  windmill: P(24, c => {
    poly(c, [-.55, 0, -.28, -16, .28, -16, .55, 0], C.white); poly(c, [.1, 0, .08, -16, .28, -16, .55, 0], C.steel); rrect(c, -.5, -16.6, 1.7, .9, .35, C.steel);
    c.translate(0, -16.1); for (const a of [0, 2.094, 4.189]) { c.save(); c.rotate(a); poly(c, [-.12, 0, -.48, -1.6, -.05, -7.9, .2, 0], C.white); poly(c, [.02, 0, -.05, -7.9, .3, -1.4, .2, 0], C.steel); c.restore(); } circ(c, 0, 0, .5, C.steelDark);
  }),
  flagpole: P(9, c => { rect(c, -.12, -8.8, .24, 8.8, C.white); circ(c, 0, -8.8, .24, C.mustard); rect(c, -.45, -.4, .9, .4, C.stoneDark); c.beginPath(); c.moveTo(.12, -8.4); c.quadraticCurveTo(1.6, -8.9, 2.6, -8.4); c.quadraticCurveTo(3.4, -8, 4.4, -8.3); c.lineTo(4.4, -5.7); c.quadraticCurveTo(3.4, -5.4, 2.6, -5.8); c.quadraticCurveTo(1.6, -6.3, .12, -5.8); c.closePath(); c.fillStyle = '#2b6ca3'; c.fill(); c.save(); c.clip(); rect(c, 1.3, -9, .6, 4, C.mustard); line(c, [.1, -7.1, 1.6, -7.55, 2.6, -7.1, 4.5, -7], .6, C.mustard, 'butt'); c.restore(); }),
  beech: P(9, c => { poly(c, [-.6, 0, -.3, -4.5, .3, -4.5, .6, 0], C.grey); blob(c, [[1.6, -4.6, 1.9, 1.6], [1, -6.5, 2.2, 2]], '#3f6b34'); blob(c, [[-1.7, -4.6, 1.8, 1.6], [-.4, -5.6, 2.6, 2], [-.3, -7.3, 1.9, 1.7]], C.leafDark); blob(c, [[-1.2, -6.4, 1.4, 1]], C.leaf); }),
  linden: P(8, c => { rect(c, -.3, -3, .6, 3, C.woodDark); const heart = (s, col, dx) => { c.beginPath(); c.moveTo(dx, -8); c.bezierCurveTo(dx + 3.2 * s, -6.4, dx + 3 * s, -1.6, dx, -1.9); c.bezierCurveTo(dx - 3 * s, -1.6, dx - 3.2 * s, -6.4, dx, -8); c.fillStyle = col; c.fill(); }; heart(1, C.leafDark, 0); heart(.72, C.leaf, -.45); for (const [x, y] of [[-1.2, -4], [.2, -5.6], [-.6, -3], [.6, -3.8]]) circ(c, x, y, .18, '#d9d77a'); }),
  farmhouse: P(8.4, c => {
    const B = C.woodDark; gable(c, 8, 4.4, 3.4, C.white, '#ddd0b4', C.redDark, '#6d2018', .6); for (const x of [-4, -1.5, 1.2, 3.65]) rect(c, x, -4.4, .35, 4.4, B); for (const y of [-4.5, -2.4, -.3]) rect(c, -4, y, 8, .32, B); line(c, [-3.7, -.3, -1.6, -2.2], .3, B, 'butt'); line(c, [3.8, -.3, 1.6, -2.2], .3, B, 'butt'); line(c, [-1.9, -4.4, 0, -7, 1.9, -4.4], .28, B, 'butt'); rect(c, -.15, -7.2, .3, 2.8, B);
    for (const x of [-3, 2]) { rect(c, x - .1, -3.9, 1.4, 1.3, C.ink); rect(c, x - .1, -2.7, 1.4, .3, C.red); } rect(c, -1, -2.2, 1.9, 2.2, C.pine); rect(c, -.55, -3.9, 1.1, 1.2, C.ink);
  }),
  chalet: P(7, c => { rect(c, -3.6, -2, 7.2, 2, C.white); rect(c, 2.4, -2, 1.2, 2, C.stone); c.save(); c.translate(0, -2); gable(c, 7.2, 1.9, 2.3, C.wood, C.woodDark, C.woodDark, '#57351f', 1.1); poly(c, [-4.7, -1.75, 0, -4.75, 4.7, -1.75, 4.3, -2.25, 0, -5, -4.3, -2.25], C.white); c.restore(); rect(c, -4, -2.6, 8, .22, C.woodDark); for (let i = 0; i < 9; i++) rect(c, -3.9 + i * .95, -2.6, .2, .8, C.woodDark); for (const x of [-2.6, -.6, 1.4]) { rect(c, x, -3.8, 1.1, 1, C.mustard); rect(c, x - .1, -2.95, 1.3, .35, C.red); } rect(c, -.6, -1.6, 1.2, 1.6, C.redDark); }),
  cypress: P(8, c => { rect(c, -.2, -1, .4, 1, C.woodDark); const f = (k, col) => { c.beginPath(); c.moveTo(0, -8); c.bezierCurveTo(k * 1, -5.6, k * 1.35, -1, 0, -.6); c.closePath(); c.fillStyle = col; c.fill(); }; f(-1, C.pine); f(1, C.pineDark); }),
  olive: P(4.6, c => { line(c, [-.3, -.3, .2, -1, -.3, -1.8, -1, -2.8], .6, C.woodDark); line(c, [0, -1.2, 1, -2.8], .45, C.woodDark); blob(c, [[1.3, -3, 1.3, .9], [.6, -3.7, 1.2, .8]], '#6d8266'); blob(c, [[-1.3, -3.1, 1.4, .9], [-.3, -3.7, 1.3, .85]], '#93a787'); for (const [x, y] of [[-1.6, -2.9], [-.4, -3.4], [.9, -2.8], [1.6, -3.2]]) ell(c, x, y, .13, .18, C.ink); }),
  umbrellapine: P(9, c => { line(c, [0, 0, .3, -4, .1, -7], .45, C.woodDark, 'butt'); line(c, [.2, -5, -1.8, -7.2], .25, C.woodDark); line(c, [.2, -5.2, 2, -7.2], .25, C.woodDark); blob(c, [[.2, -7.2, 3.8, .95]], C.pineDark); blob(c, [[-.3, -7.8, 3.2, 1.1]], C.pine); blob(c, [[-1, -8.2, 1.8, .5]], C.leafDark); }),
  villa: P(7.6, c => { const W = '#e8bd85', D = '#c08c55'; rect(c, -4.6, -4, 6.6, 4, W); rect(c, 1.4, -4, .8, 4, D); poly(c, [-5, -4, -4.2, -5.2, 1.6, -5.2, 2.2, -4], C.falu); rect(c, 1.8, -6.2, 2.9, 6.2, W); rect(c, 3.8, -6.2, .9, 6.2, D); poly(c, [1.4, -6.2, 3.25, -7.6, 5.1, -6.2], C.falu); poly(c, [3.4, -6.2, 3.25, -7.6, 5.1, -6.2], C.faluDark); for (const x of [-3.7, -1.9, -.1]) { rect(c, x, -3.3, .7, 1, C.ink); rect(c, x - .3, -3.3, .28, 1, C.tealDark); rect(c, x + .72, -3.3, .28, 1, C.tealDark); } arch(c, 2.9, -4.2, .9, 1.4, C.ink); arch(c, -1.6, 0, 1.3, 2, C.woodDark); arch(c, -3.5, 0, 1, 1.5, D); arch(c, .3, 0, 1, 1.5, D); }),
  palm: P(8, c => { c.beginPath(); c.moveTo(-.4, 0); c.quadraticCurveTo(.1, -3.4, .7, -6); c.lineTo(1.05, -6); c.quadraticCurveTo(.6, -3, .4, 0); c.closePath(); c.fillStyle = C.wood; c.fill(); for (let i = 1; i < 6; i++) rect(c, -.36 + i * .185 + i * i * .004, -i, .58 - i * .025, .16, C.woodDark); for (const [a, k] of [[-.15, 1], [-.75, 1], [.25, 1], [3.3, 0], [3.9, 0], [2.9, 0], [-1.9, 0], [-1.25, 1]]) frond(c, .85, -6, a, a < -1 ? 2 : 3, k ? C.pine : C.leafDark); circ(c, .6, -5.7, .3, C.mustardDark); circ(c, 1.1, -5.6, .3, C.woodDark); }),
  dune: P(4, c => { c.beginPath(); c.moveTo(-11, 0); c.quadraticCurveTo(-4, -.6, 1, -4); c.quadraticCurveTo(5, -1, 10, 0); c.closePath(); c.fillStyle = C.sand; c.fill(); c.beginPath(); c.moveTo(1, -4); c.quadraticCurveTo(5, -1, 10, 0); c.lineTo(-1, 0); c.quadraticCurveTo(2.4, -1.6, 1, -4); c.closePath(); c.fillStyle = C.sandDark; c.fill(); }),
  cactusbush: P(3, c => { const G = '#7c9a52', D = C.leafDark; blob(c, [[1.2, -.8, .6, .8], [.3, -.7, .7, .75]], D); blob(c, [[-.9, -.8, .65, .8], [-1.4, -1.8, .5, .65], [-.4, -1.7, .55, .7]], G); blob(c, [[.7, -1.8, .5, .7], [1.7, -1.7, .45, .6]], D); blob(c, [[0, -2.4, .4, .5]], G); for (const [x, y] of [[-1.5, -2.5], [-.1, -2.85], [.8, -2.5], [1.8, -2.3], [-1, -2.35]]) circ(c, x, y, .17, C.red); }),
  mudhouse: P(5, c => { const W = '#c88d57', D = '#9a6337'; poly(c, [-3.2, 0, -2.9, -3.4, 2.9, -3.4, 3.2, 0], W); poly(c, [1.7, 0, 1.6, -3.4, 2.9, -3.4, 3.2, 0], D); for (const x of [-2.9, -1.1, .7, 2.4]) { poly(c, [x - .3, -3.3, x, -4.4, x + .4, -3.3], x > 1 ? D : W); } poly(c, [-1.9, -3.4, -1.7, -4.9, -.3, -4.9, -.1, -3.4], W); poly(c, [-.7, -3.4, -.7, -4.9, -.3, -4.9, -.1, -3.4], D); for (let i = 0; i < 6; i++) rect(c, -2.5 + i * .95, -2.9, .55, .2, C.woodDark); arch(c, -.8, 0, 1.1, 2, K); rect(c, .7, -1.9, .6, .6, K); rect(c, -2.4, -1.9, .5, .6, K); }),
  acacia: P(7, c => { line(c, [0, 0, .1, -2.6], .5, C.woodDark, 'butt'); line(c, [.1, -2.2, -2.4, -5.4], .3, C.woodDark); line(c, [.1, -2.6, .5, -5.4], .3, C.woodDark); line(c, [.2, -2.8, 2.8, -5.2], .26, C.woodDark); blob(c, [[2.2, -5.2, 2.6, .6], [0, -5.5, 4, .7]], '#4f6b33'); blob(c, [[-1.5, -5.8, 2.9, .65], [.8, -6.3, 2.4, .6]], '#7f9445'); }),
  baobab: P(10, c => { const W = '#a88a72', D = '#7d6252'; c.beginPath(); c.moveTo(-2.4, 0); c.quadraticCurveTo(-1.7, -3, -1.7, -6); c.lineTo(1.7, -6); c.quadraticCurveTo(1.7, -3, 2.5, 0); c.closePath(); c.fillStyle = W; c.fill(); c.beginPath(); c.moveTo(.8, 0); c.quadraticCurveTo(.5, -3, .8, -6); c.lineTo(1.7, -6); c.quadraticCurveTo(1.7, -3, 2.5, 0); c.closePath(); c.fillStyle = D; c.fill();
    for (const [p, w, k] of [[[-1.1, -5.6, -2.6, -7.2, -4.2, -7.4], .8, W], [[-.6, -5.8, -1.2, -8, -2.2, -9], .7, W], [[.4, -5.8, .7, -8, .3, -9.3], .6, W], [[1.1, -5.7, 2, -7.6, 3, -8.8], .7, D], [[1.3, -5.6, 3, -6.8, 4.4, -7], .7, D]]) line(c, p, w, k); blob(c, [[-4.4, -7.7, 1.1, .5], [-2.4, -9.1, 1.2, .5], [.3, -9.5, 1.1, .45], [3.2, -9, 1.2, .5], [4.6, -7.2, 1, .5]], C.leafDark); blob(c, [[-4.6, -7.9, .7, .25], [-2.6, -9.3, .8, .25], [.1, -9.6, .7, .25], [3, -9.2, .7, .25]], C.leaf); }),
  jungletree: P(12, c => { poly(c, [-1.3, 0, -.4, -2.4, -.35, -9, .4, -9, .45, -2.4, 1.5, 0, .5, -.7, 0, 0, -.5, -.7], C.woodDark); line(c, [0, -6, -2, -8], .3, C.woodDark); line(c, [0, -6.4, 2.2, -8], .3, C.woodDark); blob(c, [[2.4, -8.4, 2, 1.2], [.8, -10, 2.9, 1.7]], C.pineDark); blob(c, [[-2.4, -8.3, 2, 1.2], [-.6, -10.2, 2.7, 1.6]], '#2f7046'); blob(c, [[-1.4, -10.8, 1.5, .8], [-2.8, -8.7, 1.1, .5]], C.leafDark); for (const [x, y] of [[-3, 2.2], [-1.4, 3], [1.8, 2.6], [3.2, 1.8]]) line(c, [x, -8, x + .2, -8 + y], .14, C.leafDark); }),
  hut: P(4.6, c => { rect(c, -1.9, -2.2, 3.8, 2.2, '#c08551'); rect(c, .9, -2.2, 1, 2.2, '#925c34'); for (let i = 0; i < 4; i++) poly(c, [-1.9 + i * .95, -1.2, -1.4 + i * .95, -1.6, -.95 + i * .95, -1.2, -1.4 + i * .95, -.8], i > 2 ? C.woodDark : C.white); poly(c, [-2.8, -1.9, 0, -4.6, 2.8, -1.9, 1.4, -1.65, 0, -1.8, -1.4, -1.65], C.mustardDark); poly(c, [.5, -1.8, 0, -4.6, 2.8, -1.9, 1.4, -1.65], '#96651c'); line(c, [-1.9, -2.5, 0, -4.1], .1, C.mustard); arch(c, -.1, 0, 1, 1.6, K); }),
  termite: P(3.4, c => { const W = '#b4623a', D = '#85412a'; poly(c, [-1.5, 0, -1.3, -1.3, -.9, -1.9, -.8, -1.2, -.4, -2.8, 0, -3.4, .3, -2.6, .5, -1.6, .8, -2.2, 1.1, -1, 1.6, 0], W); poly(c, [.2, 0, .1, -1.6, 0, -3.4, .3, -2.6, .5, -1.6, .8, -2.2, 1.1, -1, 1.6, 0], D); for (const [x, y] of [[-.5, -1.2], [-.9, -.6], [-.2, -2]]) circ(c, x, y, .11, C.ink); }),
  protea: P(2.6, c => { for (const [x, y] of [[-1, -1.6], [.1, -2], [1.1, -1.4]]) line(c, [0, 0, x, y], .14, C.leafDark); for (const [x, y, r] of [[-1.2, -.5, .5], [-.4, -.7, .3], [.6, -.6, -.4], [1.3, -.4, -.5]]) ell(c, x, y, .6, .2, x > 0 ? C.pine : C.leaf, r); for (const [x, y, s] of [[-1, -1.5, .9], [.1, -1.75, 1.1], [1.1, -1.2, .8]]) { poly(c, [x - .5 * s, y - .5 * s, x - .3 * s, y + .1, x + .3 * s, y + .1, x + .5 * s, y - .5 * s, x + .25 * s, y - .35 * s, x, y - .75 * s, x - .25 * s, y - .35 * s], '#e0607f'); poly(c, [x + .05, y + .1, x + .3 * s, y + .1, x + .5 * s, y - .5 * s, x + .2 * s, y - .3 * s], '#a83d5e'); ell(c, x, y - .32 * s, .22 * s, .2 * s, C.white); } }),
  fence: P(1.5, c => { rect(c, -3, -1.15, 6, .2, C.stone); rect(c, -3, -.6, 6, .2, C.stone); for (let i = 0; i < 7; i++) { const x = -2.8 + i * .87; poly(c, [x, 0, x, -1.3, x + .2, -1.5, x + .4, -1.3, x + .4, 0], C.white); } }),
  bush: P(1.8, c => { blob(c, [[.9, -.6, .9, .6], [.3, -1, .8, .75]], C.leafDark); blob(c, [[-.8, -.6, .9, .6], [-.2, -1, .85, .75]], C.leaf); rect(c, -1.5, -.25, 3, .25, C.leafDark); }),
};
const K = '#4a3024';
