// Swedish west coast landmarks, Kullavik to Helsingborg.
import { C, poly, rect, rrect, circ, ell, line, block, windows, text, spruce, tree, person } from './kit.js';

const TAU = Math.PI * 2;
const GRAN = '#c9b3a2', GRAN_D = '#a48c7e', GRAN_L = '#dccabb';   // pinkish Bohus granite
const GLASS = '#bfe0e2', GLASS_D = '#8fc1c8', TILE = '#b5563c', TILE_D = '#8c3d2b';

// ---------- local helpers ----------
function path(c, fill, f){ c.beginPath(); f(c); c.fillStyle = fill; c.fill(); }
// sea / river strip along the base, top edge at y
function water(c, x, w, y = -.7, col = C.sea, dark = C.seaDark){
  rect(c, x, y, w, 1 - y, col); rect(c, x, .35, w, .65, dark);
  for(let i = 0; i * 5 + 3 < w; i++) rect(c, x + 1 + i * 5 + (i % 3) * .7, y + .5 + (i % 2) * .35, 2, .18, C.white);
}
// smooth granite skerry, lit left, shaded right
function skerry(c, x, w, h, base = 1){
  path(c, GRAN, c => { c.moveTo(x, base); c.bezierCurveTo(x + w * .08, -h * .9, x + w * .3, -h, x + w * .48, -h); c.bezierCurveTo(x + w * .75, -h, x + w * .9, -h * .45, x + w, base); });
  path(c, GRAN_D, c => { c.moveTo(x + w * .55, base); c.bezierCurveTo(x + w * .7, -h * .5, x + w * .5, -h * .8, x + w * .56, -h * .995); c.bezierCurveTo(x + w * .78, -h * .96, x + w * .9, -h * .45, x + w, base); });
}
// wind-shaped coastal pine
function pine(c, x, h, lean = .18){
  const tx = x + h * lean, clump = (dx, y, r) => { ell(c, tx + h * dx, -h * y, h * r, h * r * .6, C.pineDark); ell(c, tx + h * (dx - r * .16), -h * (y + r * .12), h * r * .78, h * r * .44, C.pine); };
  line(c, [x, .2, x + h * .02, -h * .4, tx, -h * .85], h * .05, '#a5603a');
  line(c, [x + h * .03, -h * .42, tx + h * .15, -h * .55], h * .028, '#a5603a'); line(c, [x + h * .03, -h * .5, tx - h * .14, -h * .62], h * .028, '#a5603a');
  clump(.16, .54, .13); clump(-.15, .62, .14); clump(.14, .69, .17); clump(-.06, .76, .19); clump(.05, .87, .17); clump(.02, .95, .1);
}
// sign lettering that never outgrows its board, whatever font has loaded
function sign(c, s, x, y, size, maxW, fill){ c.save(); c.font = '40px "Bowlby One",Impact,sans-serif'; const w = c.measureText(s).width * size / 40; c.restore(); text(c, s, x, y, Math.min(size, size * maxW / w), fill); }
function birch(c, x, h){
  ell(c, x + h * .05, -h * .68, h * .2, h * .3, C.leafDark); ell(c, x - h * .02, -h * .7, h * .17, h * .27, '#9dbb55');
  ell(c, x - h * .13, -h * .5, h * .09, h * .13, '#9dbb55'); ell(c, x + h * .15, -h * .46, h * .09, h * .13, C.leafDark);
  poly(c, [x - h * .028, 0, x - h * .01, -h * .8, x + h * .01, -h * .8, x + h * .028, 0], C.white);
  for(let i = 0; i < 6; i++) rect(c, x + (i % 2 ? -.004 : -.022) * h, -h * (.08 + i * .1), h * .024, h * .016, C.ink);
}
function bush(c, x, r, col = C.leafDark, hi = C.leaf){ path(c, col, c => { c.arc(x, 0, r, Math.PI, 0); }); path(c, hi, c => { c.arc(x - r * .22, 0, r * .72, Math.PI, 0); }); }
// boxy Volvo estate, about 7.4 long. dir 1 = nose to the right
function estate(c, x, col, dark, dir = 1, s = 1){
  c.save(); c.translate(x, 0); c.scale(dir * s, s);
  poly(c, [-3.6, -1.3, -3.35, -2.75, .7, -2.75, 1.7, -1.6, 1.7, -1.3], col);
  poly(c, [-3.1, -1.6, -2.95, -2.45, -1.6, -2.45, -1.6, -1.6], C.ink); poly(c, [-1.35, -1.6, -1.35, -2.45, -.35, -2.45, -.35, -1.6], C.ink); poly(c, [-.1, -1.6, -.1, -2.45, .55, -2.45, 1.3, -1.6], C.ink);
  rrect(c, -3.7, -1.65, 7.4, 1.15, .18, col); rect(c, -3.7, -.95, 7.4, .4, dark);
  rect(c, 3.35, -1.5, .35, .4, C.mustard); rect(c, -3.7, -1.65, .28, .7, C.redDark);
  line(c, [-2.9, -2.95, .2, -2.95], .12, C.ink);
  for(const wx of [-2.3, 2.25]){ circ(c, wx, -.55, .62, C.ink); circ(c, wx, -.55, .28, C.steel); }
  c.restore();
}
function sunshade(c, x, h, a, b, tilt = 0){
  c.save(); c.translate(x, 0); c.rotate(tilt);
  line(c, [0, 0, 0, -h], .16, C.white);
  const r = h * .62;
  path(c, a, c => { c.moveTo(-r, -h * .72); c.quadraticCurveTo(-r * .7, -h * 1.12, 0, -h * 1.12); c.quadraticCurveTo(r * .7, -h * 1.12, r, -h * .72); });
  path(c, b, c => { c.moveTo(-r * .4, -h * .72); c.quadraticCurveTo(-r * .3, -h * 1.05, 0, -h * 1.12); c.quadraticCurveTo(r * .3, -h * 1.05, r * .4, -h * .72); });
  c.restore();
}
function grass(c, x, h, col = C.leaf){ for(let i = -2; i <= 2; i++) poly(c, [x + i * .22 - .12, .1, x + i * .22 + .12, .1, x + i * h * .24 + .1, -h * (1 - Math.abs(i) * .16)], col); }
function tuft(c, x, y, h, col){ c.save(); c.translate(x, y); grass(c, 0, h, col); c.restore(); }
function gull(c, x, y, s){ c.beginPath(); c.moveTo(x - s, y - s * .25); c.quadraticCurveTo(x - s * .4, y - s * .6, x, y); c.quadraticCurveTo(x + s * .4, y - s * .6, x + s, y - s * .25); c.lineWidth = s * .2; c.strokeStyle = C.white; c.lineCap = 'round'; c.stroke(); }
// Swedish flag from pole top (x,y), waving in t
function flag(c, x, y, w, t = 0){
  const h = w * .62, n = 8, yy = i => Math.sin(t * 5 - i * .85) * w * .045 * (i / n) + i * w * .008;
  const band = (y0, y1, i0, i1, col) => path(c, col, c => { for(let i = i0; i <= i1; i++) c.lineTo(x + w * i / n, y + y0 * h + yy(i)); for(let i = i1; i >= i0; i--) c.lineTo(x + w * i / n, y + y1 * h + yy(i)); });
  band(0, 1, 0, n, '#2c6aa0'); band(.4, .6, 0, n, C.mustard); band(0, 1, 2.6, 3.6, C.mustard);
}
function pole(c, x, h, base = 0){ line(c, [x, base, x, base - h], .2, C.white); circ(c, x, base - h, .24, C.mustard); }
// gable-end house: x = left edge, base = ground
function gable(c, x, w, h, rh, front, side, roof, base = 0, over = .35){
  poly(c, [x, base, x, base - h, x + w / 2, base - h - rh, x + w, base - h, x + w, base], front);
  poly(c, [x + w * .5, base, x + w * .5, base - h - rh, x + w, base - h, x + w, base], side);
  line(c, [x - over, base - h + over * .8, x + w / 2, base - h - rh, x + w + over, base - h + over * .8], .42, roof, 'butt');
}
function sailboat(c, x, s, hull, dark, sail){
  c.save(); c.translate(x, -.35); c.scale(s, s);
  line(c, [0, -1, 0, -12], .18, C.white); line(c, [0, -11.6, 3.4, -1.5], .06, C.inkSoft, 'butt'); line(c, [0, -11.6, -3.2, -1.7], .06, C.inkSoft, 'butt');
  if(sail){ poly(c, [.25, -11, 3, -2.3, .25, -2.3], C.white); poly(c, [-.25, -10, -2.8, -2, -.25, -2], sail); }
  else { line(c, [0, -2.5, -3, -2.5], .4, '#2f6f9a'); }
  rrect(c, -1.6, -1.9, 2.8, .9, .3, C.white); rect(c, -1.1, -1.65, .6, .35, C.ink); rect(c, 0, -1.65, .6, .35, C.ink);
  poly(c, [-3.4, -1.35, 3.9, -1.5, 2.9, .35, -2.9, .35], hull); poly(c, [-3.05, -.45, 3.4, -.5, 2.9, .35, -2.9, .35], dark);
  c.restore();
}
function onion(c, x, y, r, col, dark){ // sits with its base at y
  const p = (s0, s1) => c => { c.moveTo(x + s0 * r * .7, y); c.bezierCurveTo(x + s0 * r * 1.45, y - r * .75, x + s0 * r * .55, y - r * 1.35, x, y - r * 2.1); c.bezierCurveTo(x + s1 * r * .55, y - r * 1.35, x + s1 * r * 1.45, y - r * .75, x + s1 * r * .7, y); };
  path(c, dark, p(-1, 1));
  path(c, col, c => { c.moveTo(x - r * .7, y); c.bezierCurveTo(x - r * 1.45, y - r * .75, x - r * .55, y - r * 1.35, x, y - r * 2.1); c.bezierCurveTo(x + r * .1, y - r * 1.2, x + r * .45, y - r * .7, x + r * .15, y); });
  line(c, [x, y - r * 2, x, y - r * 2.6], .16, C.mustard); circ(c, x, y - r * 2.65, .24, C.mustard);
}
function arch(c, x, y, w, h, fill){ path(c, fill, c => { c.moveTo(x, y); c.lineTo(x, y - h + w / 2); c.arc(x + w / 2, y - h + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y); }); }
function salmon(c, x, y, s, rot){
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  poly(c, [-2.2, 0, -3.7, -1.1, -3.3, 0, -3.7, 1.1], '#34566b');
  path(c, '#47708a', c => { c.moveTo(3, .1); c.quadraticCurveTo(1.2, -1.45, -2.5, -.15); c.lineTo(-2.5, .2); c.quadraticCurveTo(1, 1.4, 3, .1); });
  path(c, C.white, c => { c.moveTo(3, .1); c.quadraticCurveTo(1, .45, -2.5, .05); c.lineTo(-2.5, .2); c.quadraticCurveTo(1, 1.4, 3, .1); });
  poly(c, [.4, -.85, -.9, -1.6, -.9, -.65], '#34566b'); poly(c, [1.6, .22, -2.3, .02, -2.3, .2, .4, .5], C.pink); circ(c, 2.1, -.15, .2, C.ink);
  for(let i = 0; i < 4; i++) circ(c, 1.1 - i * .75, -.4 + i * .05, .12, C.ink);
  c.restore();
}

// ---------- 1 Singan ----------
const singan = { w: 58, h: 16, draw(c){
  rect(c, -29, -.12, 58, 1.1, '#9a958c'); rect(c, -28, .35, 56, .16, C.paper);
  spruce(c, -25.3, 15); spruce(c, -22, 12.4); tree(c, 3, 11.5); tree(c, -8, 13.5, '#83ab4e');
  // store body
  rect(c, -25, -8, 31, 8, C.paper); rect(c, 1.6, -8, 4.4, 8, '#d9c7a3');
  rect(c, -25, -8, 7, 8, C.falu); for(let i = 0; i < 9; i++) rect(c, -24.6 + i * .78, -8, .14, 8, C.faluDark);   // red board cladding
  rect(c, -25.8, -9.1, 32.6, 1.25, C.ink); rect(c, 1.6, -9.1, 5.2, 1.25, '#121d29');
  rect(c, 2.2, -10.2, 2.4, 1.1, C.steelDark); rect(c, -23.6, -10, 1.8, .9, C.steel);
  // shop windows with goods
  rect(c, -17, -5.4, 10.6, 5.1, C.ink); rect(c, -16.7, -5.1, 10, 4.5, '#ffe3a1');
  rect(c, -16.7, -2.9, 10, .2, C.woodDark); rect(c, -16.7, -.9, 10, .3, C.woodDark);
  const g = [C.red, C.leaf, C.mustard, C.teal, C.pink];
  for(let i = 0; i < 9; i++){ circ(c, -16 + i * 1.08, -3.3, .46, g[i % 5]); rect(c, -16.4 + i * 1.08, -1.9 - (i % 3) * .2, .8, 1 + (i % 3) * .2, g[(i * 3 + 1) % 5]); }
  for(let i = 1; i < 3; i++) rect(c, -16.7 + i * 3.34 - .1, -5.1, .2, 4.8, C.ink);
  for(let i = 0; i < 8; i++) poly(c, [-17.4 + i * 1.42, -6.3, -15.98 + i * 1.42, -6.3, -16.08 + i * 1.42, -4.9, -17.6 + i * 1.42, -4.9], i % 2 ? C.white : C.red); // awning
  // entrance
  rect(c, -5.4, -6, 6, 6, C.ink); rect(c, -5, -5.5, 2.5, 5.5, GLASS); rect(c, -2.3, -5.5, 2.5, 5.5, GLASS_D);
  poly(c, [-5, -2.5, -5, -4.5, -2.5, -5.5, -2.5, -4.1], C.white);
  rect(c, -6.2, -6.6, 7.6, .8, C.red); person(c, -3.4, 2.6, C.teal);
  rrect(c, 2.6, -4.8, 2.4, 3, .15, C.white); sign(c, 'KORV', 3.8, -4.1, .75, 2, C.red); ell(c, 3.8, -2.9, .85, .3, C.falu, -.2); // hot dog poster
  // the sign
  rect(c, -15.8, -10, .4, 1, C.ink); rect(c, -3.2, -10, .4, 1, C.ink);
  rrect(c, -18.2, -14.6, 17.8, 5, .5, C.redDark); rrect(c, -18.2, -14.9, 17.4, 4.9, .5, C.red);
  sign(c, 'SINGAN', -9.5, -12.35, 3.9, 15.4, C.white);
  // trolley shed / trolleys
  for(let i = 0; i < 4; i++){ const x = 8.4 + i * .85; poly(c, [x, -2.1, x + 2.5, -1.9, x + 2.1, -.8, x + .5, -.8], i === 3 ? C.steelDark : C.steel); poly(c, [x + .3, -1.85, x + 2.1, -1.7, x + 1.9, -1.05, x + .6, -1.05], C.ink); line(c, [x - .35, -2.4, x, -2.1, x + .5, -.45, x + 2.2, -.45], .14, C.steelDark); circ(c, x + .7, -.2, .22, C.ink); circ(c, x + 2, -.2, .22, C.ink); }
  line(c, [8.1, -2.45, 8.6, -2.35], .26, C.red);
  // car, person, bikes
  estate(c, 18.6, '#3f7f9c', '#2b5c74');
  person(c, 14, 2.5, C.mustard); rect(c, 14.4, -1.1, .7, .8, C.red);
  line(c, [23.2, -.9, 28.2, -.9], .16, C.greyDark); for(const x of [24, 26.4]){ for(const d of [0, 1.7]){ c.beginPath(); c.arc(x + d, -.7, .62, 0, TAU); c.lineWidth = .16; c.strokeStyle = C.ink; c.stroke(); } const b = x < 25 ? C.red : C.mustard; line(c, [x, -.7, x + .5, -1.65, x + 1.35, -1.65, x + .8, -.7, x, -.7], .18, b); line(c, [x + 1.7, -.7, x + 1.3, -2.05, x + 1.65, -2.1], .16, b); line(c, [x + .25, -1.95, x + .7, -1.95], .22, C.ink); }
  birch(c, -20.6, 8.6); bush(c, 6.7, 1.1);
}, live(c, t){ // neon OPEN sign in the window, with a tired tube
  const on = Math.sin(t * 1.7) < .9 || Math.sin(t * 41) > 0;
  rrect(c, -16.4, -4.8, 3, 1.15, .2, C.ink); sign(c, 'ÖPPET', -14.9, -4.2, .8, 2.6, on ? C.glow : C.tealDark);
} };

// ---------- 2 Kullaviks hamn ----------
const hamn = { w: 56, h: 20, draw(c){
  skerry(c, -28, 26, 4.6); skerry(c, -14, 20, 2.6);
  water(c, -4, 32);
  // boathouses on the rock
  const house = (x, w, h, base, col, dark) => { gable(c, x, w, h, w * .48, col, dark, C.white, base); for(let i = 1; i < 6; i++) rect(c, x + w * i / 6, base - h, .08, h, C.faluDark); rect(c, x + w * .27, base - h * .74, w * .46, h * .74, C.white); rect(c, x + w * .32, base - h * .68, w * .36, h * .68, '#33554d'); rect(c, x + w * .49, base - h * .68, .1, h * .68, C.white); rect(c, x + w * .4, base - h - w * .16, w * .2, w * .16, C.white); };
  house(-25, 6.4, 5.2, -3.1, C.falu, '#8c3125'); house(-17.6, 6, 4.6, -3, C.falu, '#8c3125');
  house(-10.8, 5.4, 4.4, -1.8, C.mustard, C.mustardDark);
  pole(c, -11.8, 14, -2.5);
  // ice cream kiosk on the quay
  rect(c, -5.4, -1, 34 - .6, .55, C.wood); rect(c, -5.4, -.5, 33.4, .3, C.woodDark); for(let i = 0; i < 9; i++) rect(c, -4 + i * 3.8, -.5, .5, 1.5, C.woodDark);
  rect(c, -3.8, -5.2, 5.8, 4.2, C.white); rect(c, .6, -5.2, 1.4, 4.2, '#e2d6bc'); rect(c, -3.1, -4, 3.2, 1.6, C.ink); rect(c, -3.5, -2.4, 4, .3, C.wood);
  for(let i = 0; i < 6; i++) poly(c, [-4.2 + i * 1.1, -6.2, -3.1 + i * 1.1, -6.2, -3.1 + i * 1.1, -4.9, -4.2 + i * 1.1, -4.9], i % 2 ? C.white : C.pink);
  sign(c, 'GLASS', -1.7, -1.6, .95, 3.9, C.red);
  poly(c, [-1.9, -8.2, .3, -8.2, -.8, -5.6], C.mustardDark); circ(c, -1.4, -8.7, .95, C.pink); circ(c, -.2, -8.7, .95, C.white); circ(c, -.8, -9.8, .95, '#8a5a3c');
  c.save(); c.translate(0, -1); person(c, 3.3, 2.6, C.teal); person(c, 5.1, 1.9, C.mustard, C.redDark); c.restore();
  // boats
  sailboat(c, 10.6, 1.12, C.white, C.red); sailboat(c, 17.6, 1.42, '#2c5f86', '#1f4562', C.red); sailboat(c, 24, .95, C.white, C.teal);
  rect(c, -4, .1, 32, .9, C.seaDark); for(let i = 0; i < 6; i++) rect(c, -2 + i * 5.2, .35, 2.2, .18, C.white);
  gull(c, 4, -15, 1.3); gull(c, 7, -12.6, .9);
  circ(c, 7.4, -.1, .55, C.red); rect(c, 6.85, -.2, 1.1, .22, C.white);
}, live(c, t){ flag(c, -11.7, -16.3, 4.2, t); } };

// ---------- 3 Särö ----------
const saro = { w: 56, h: 23, draw(c){
  skerry(c, -28, 20, 2.2); skerry(c, 6, 22, 2);
  pine(c, 22.2, 15.5, .06); pine(c, -24, 14, .02);
  path(c, C.leafDark, c => { c.moveTo(-23, 1); c.quadraticCurveTo(-19, -.9, -8, -.7); c.lineTo(20, -.7); c.quadraticCurveTo(26, -.6, 28, 1); }); path(c, C.leaf, c => { c.moveTo(-21, 1); c.quadraticCurveTo(-10, -.4, 8, -.3); c.quadraticCurveTo(20, -.2, 24, 1); });
  // great oak behind
  rect(c, 11.8, -9, 1.5, 9, C.woodDark); line(c, [12.5, -6, 9.4, -9.5], .8, C.woodDark); line(c, [12.5, -5, 16, -9], .8, C.woodDark);
  for(const [x, y, r] of [[8.6, -10, 3.4], [12.8, -13, 4.4], [16.8, -10, 3.4], [12.8, -9.2, 3.2]]) circ(c, x, y, r, C.leafDark);
  for(const [x, y, r] of [[8, -10.7, 2.5], [11.8, -14, 3.3], [15.8, -10.9, 2.2]]) circ(c, x, y, r, C.leaf);
  // main villa
  const W = C.white, S = '#dccfb4', R = '#6c7d83', RD = '#4e5f68';
  poly(c, [-18, -10.4, -15.2, -14.8, 1.6, -14.8, 4.4, -10.4], R); poly(c, [-1, -10.4, -1, -14.8, 1.6, -14.8, 4.4, -10.4], RD);
  rect(c, -13, -17, 1.3, 2.8, C.falu); rect(c, -1, -17, 1.3, 2.8, C.falu);
  rect(c, -17, -10.4, 20.4, 10.4, W); rect(c, -1, -10.4, 4.4, 10.4, S);
  gable(c, -11.6, 8, 10.4, 5, W, '#efe5cf', R, 0, .7); circ(c, -7.6, -12.3, 1, C.ink); circ(c, -7.6, -12.3, .72, GLASS_D);
  // tower with cap
  rect(c, 2.6, -14.4, 5, 14.4, W); rect(c, 5.8, -14.4, 1.8, 14.4, S); poly(c, [1.9, -14.3, 5.1, -20.2, 8.3, -14.3], R); poly(c, [5.1, -20.2, 8.3, -14.3, 6, -14.3], RD);
  line(c, [5.1, -20, 5.1, -21.8], .18, C.mustard); 
  const win = (x, y, w, h, dk) => { rect(c, x - .2, y - .2, w + .4, h + .4, dk || '#d3c39f'); rect(c, x, y, w, h, '#48707c'); rect(c, x + w / 2 - .07, y, .14, h, W); rect(c, x, y + h * .38, w, .14, W); };
  for(const x of [-15.8, -9.9, -6.7, -.3]) win(x, -9.4, 1.5, 2.5); win(3.9, -13, 1.6, 2.4); win(3.9, -8.6, 1.6, 2.6); win(3.9, -4, 1.6, 2.6);
  // two-storey veranda across the front
  rect(c, -17.6, -6.3, 19, .55, S); rect(c, -17.6, -5.8, 19, 5.1, '#6f8a88');
  for(const x of [-15.3, -11.9, -5.2, -1.8]) { rect(c, x, -4.6, 1.8, 3.9, '#a8c8c4'); rect(c, x + .82, -4.6, .14, 3.9, W); } rect(c, -8.6, -4.8, 2, 4.1, '#4a7d6c');
  for(let i = 0; i < 8; i++){ const x = -17.5 + i * 2.66; rect(c, x, -5.9, .34, 5.4, W); if(i < 7) { path(c, W, c => { c.moveTo(x, -5.9); c.lineTo(x + 2.8, -5.9); c.lineTo(x + 2.8, -4.9); c.quadraticCurveTo(x + 1.5, -5.9, x + .2, -4.9); }); if(i !== 3) for(let k = 1; k < 5; k++) rect(c, x + k * .55, -2.1, .16, 1.5, W); } }
  for(const a of [[-17.5, 8], [-6.9, 8.3]]) rect(c, a[0], -2.2, a[1], .22, W);
  for(let i = 0; i < 24; i++) rect(c, -17.4 + i * .8, -7.4, .16, 1.1, W); rect(c, -17.6, -7.5, 19, .2, W);
  rect(c, -18, -.7, 20, .7, C.stone); rect(c, -9.8, -.45, 4.4, .45, C.stoneDark);
  // little neighbour
  gable(c, 15.6, 7, 5.2, 3.6, C.white, '#e6dac1', C.falu, 0, .6); win(16.8, -4.4, 1.5, 2); win(19.8, -4.4, 1.5, 2); rect(c, 18.4, -2, 1.4, 2, '#4a7d6c'); circ(c, 19.1, -6.8, .5, '#48707c');
  bush(c, 9.2, 1.6); bush(c, 12, 1.2, C.pine, C.leafDark); bush(c, -19.6, 1.5); circ(c, 8.6, -.9, .3, C.pink); circ(c, 9.6, -.7, .3, C.pink); circ(c, -19.8, -.8, .3, C.pink);
  // king and parasol on the lawn
  person(c, 25, 2.6, C.white, C.white); poly(c, [24.65, -2.55, 24.6, -3.1, 24.85, -2.85, 25, -3.2, 25.15, -2.85, 25.4, -3.1, 25.35, -2.55], C.mustard);
} };

// ---------- 4 Särö GK ----------
const sarogk = { w: 58, h: 16, draw(c){
  // rolling green
  path(c, C.leafDark, c => { c.moveTo(-29, 1); c.lineTo(-29, -.5); c.quadraticCurveTo(-8, -2, 2, -.8); c.quadraticCurveTo(14, -3.6, 29, -1); c.lineTo(29, 1); });
  path(c, '#8dbb57', c => { c.moveTo(3, .4); c.quadraticCurveTo(8, -2.8, 17, -2.5); c.quadraticCurveTo(25, -2.2, 27.5, .4); });
  path(c, '#a9cf68', c => { c.moveTo(8, -.7); c.quadraticCurveTo(12, -2.4, 17, -2.3); c.quadraticCurveTo(21, -2.2, 23.5, -.9); c.quadraticCurveTo(16, -.1, 8, -.7); });
  pine(c, -24.6, 15, .03); c.save(); c.translate(0, -1); tree(c, -4.5, 12); c.restore(); pine(c, 25, 12, .02);
  // clubhouse
  c.save(); c.translate(0, -.8);
  rect(c, -24, -6.8, 21, 6.8, C.falu); for(let i = 0; i < 24; i++) rect(c, -23.6 + i * .88, -6.8, .1, 6.8, C.faluDark); rect(c, -7.2, -6.8, 4.2, 6.8, C.faluDark);
  poly(c, [-25.2, -6.5, -22, -11.4, -5, -11.4, -1.8, -6.5], C.inkSoft); poly(c, [-8, -6.5, -8, -11.4, -5, -11.4, -1.8, -6.5], C.ink);
  rect(c, -20, -13.4, 1.6, 2.8, C.stone); rect(c, -19, -13.4, .6, 2.8, C.stoneDark);
  gable(c, -18.4, 9.4, 7, 5.4, C.white, '#eadfc6', C.ink, 0, .8);
  rrect(c, -17.7, -7.6, 8, 2.3, .25, '#2c6b4a'); sign(c, 'SÄRÖ GK', -13.7, -6.4, 1.5, 7, C.white);
  circ(c, -13.7, -9.6, 1.1, C.ink); circ(c, -13.7, -9.6, .85, C.white); line(c, [-13.7, -9.6, -13.7, -10.2], .12, C.ink); line(c, [-13.7, -9.6, -13.3, -9.4], .12, C.ink);
  rect(c, -17.3, -4.5, 7.2, 4.5, C.ink); for(let i = 0; i < 4; i++) rect(c, -17.1 + i * 1.75, -4.3, 1.5, 4.3, i % 2 ? GLASS_D : GLASS);
  for(const x of [-22.8, -20.8, -7.6, -5.6]){ rect(c, x, -4.6, 1.4, 2.4, C.white); rect(c, x + .18, -4.4, 1.04, 2, GLASS_D); }
  rect(c, -25, -.7, 24, .9, C.wood); rect(c, -25, -.1, 24, .3, C.woodDark);
  c.restore();
  sunshade(c, -6.5, 4.6, C.white, '#2c6b4a');
  // bunker
  path(c, C.sandDark, c => { c.moveTo(.2, .2); c.quadraticCurveTo(0, -1.5, 3, -1.3); c.quadraticCurveTo(5, -2.1, 7, -1.2); c.quadraticCurveTo(9.4, -.9, 8.4, .3); });
  path(c, '#f4dfb2', c => { c.moveTo(.8, .2); c.quadraticCurveTo(1, -1, 3.2, -.8); c.quadraticCurveTo(5, -1.5, 6.8, -.7); c.quadraticCurveTo(8.4, -.4, 7.6, .3); });
  // golfer mid-swing and ball
  c.save(); c.translate(0, -1.8); person(c, 12.4, 2.7, C.mustard); rrect(c, 12, -2.95, 1.1, .35, .1, C.red); line(c, [12.5, -1.7, 11.5, -2.4, 9.8, -4.2], .18, C.greyDark); line(c, [9.8, -4.2, 9.4, -3.9], .3, C.ink); c.restore();
  // flag pole and hole
  ell(c, 18.6, -1.5, .8, .24, C.ink); line(c, [18.6, -1.5, 18.6, -13.4], .26, C.white); circ(c, 16.6, -1.75, .32, C.white);
  // cart
  c.save(); c.translate(-.6, -.2); rect(c, 22.4, -4.9, .16, 3, C.ink); rect(c, 26, -4.9, .16, 3, C.ink); rrect(c, 21.9, -5.2, 4.7, .5, .2, C.white); poly(c, [21.9, -2.2, 24.2, -2.2, 24.6, -1.5, 25.6, -1.5, 25.9, -2.3, 27, -1.7, 27, -.6, 21.9, -.6], C.red); rect(c, 21.9, -1, 5.1, .4, C.redDark); rect(c, 22.6, -3.2, .5, 1.1, C.ink); line(c, [21.6, -1.2, 21.3, -4], .5, C.teal); for(const x of [23, 26]){ circ(c, x, -.45, .6, C.ink); circ(c, x, -.45, .25, C.white); } c.restore();
}, live(c, t){ path(c, C.red, c => { c.moveTo(18.7, -13.3); c.quadraticCurveTo(20.6, -13.1 + Math.sin(t * 5) * .5, 22.8, -11.7 + Math.sin(t * 5 - 1.2) * .5); c.quadraticCurveTo(20.6, -10.9 + Math.sin(t * 5) * .35, 18.7, -10.2); }); } };

// ---------- 5 Vallda Sandö ----------
const vallda = { w: 56, h: 15, draw(c){
  water(c, 8, 20, -1.2);
  // dunes
  path(c, C.sandDark, c => { c.moveTo(-28, 1); c.lineTo(-28, -4.4); c.quadraticCurveTo(-22, -7.6, -16, -4.6); c.quadraticCurveTo(-11, -2.4, -5, -2); c.lineTo(0, 1); });
  path(c, C.sand, c => { c.moveTo(-28, 1); c.lineTo(-28, -3.4); c.quadraticCurveTo(-22.6, -6.9, -17.4, -4.8); c.quadraticCurveTo(-20, -1.5, -11, -1.4); c.quadraticCurveTo(4, -1.3, 13, 1); });
  for(const [x, y, h, k] of [[-26.4, -4, 3, 0], [-25, -4.8, 3.8, 1], [-22.6, -5.5, 4.2, 0], [-20.4, -5.4, 3.4, 1], [-18, -4.9, 3, 0], [-15, -3.8, 2.4, 1], [-12.4, -2.9, 2, 0]]) tuft(c, x, y, h, k ? C.leafDark : C.leaf);
  // bathing huts
  const hut = (x, col, d) => { gable(c, x, 3.6, 4, 2, col, d, C.white, -1.3, .3); rect(c, x + 1.1, -4.2, 1.4, 2.9, C.white); rect(c, x + 1.25, -4, 1.1, 2.7, '#3a6a74'); };
  hut(-13.4, C.red, C.redDark); hut(-9.2, C.mustard, C.mustardDark); hut(-5, C.teal, C.tealDark);
  // parasols and towels
  c.save(); c.translate(0, -.2); sunshade(c, 1.6, 6.2, C.red, C.white, -.12); sunshade(c, -16.6, 5, C.mustard, C.white, .1);
  rect(c, 2.8, -.2, 3.6, .35, C.teal); ell(c, 4.4, -.5, 1.5, .34, C.peach); circ(c, 6.1, -.65, .42, C.peach); rect(c, 3.6, -.86, 1, .5, C.red);
  circ(c, -2.4, -.5, .75, C.white); path(c, C.red, c => { c.moveTo(-2.4, -.5); c.arc(-2.4, -.5, .75, -1.5, -.4); }); path(c, C.teal, c => { c.moveTo(-2.4, -.5); c.arc(-2.4, -.5, .75, .6, 1.8); });
  poly(c, [-19.6, .3, -18.9, -1.4, -18.4, -.9, -18, -1.6, -17.5, -.9, -17.1, -1.4, -16.5, .3], C.sandDark); c.restore();
  // jetty with ladder and diving tower
  rect(c, 9, -2.7, 18.4, .5, C.white); rect(c, 9, -2.25, 18.4, .3, C.stone); for(let i = 0; i < 7; i++) rect(c, 9.8 + i * 2.8, -2, .42, 3, C.stoneDark);
  for(let i = 0; i < 5; i++) rect(c, 9.4 + i * 2, -4.1, .16, 1.5, C.white); rect(c, 9.4, -4.1, 8.2, .18, C.white);
  line(c, [20.4, -2.6, 21.2, -10], .32, C.white); line(c, [23.6, -2.6, 23, -10], .32, C.white); line(c, [20.8, -6.4, 23.4, -6.4], .26, C.white); line(c, [20.5, -4, 23.4, -6.2], .18, C.white); line(c, [20.9, -7.6, 23.1, -9.8], .18, C.white);
  rect(c, 20.3, -10.3, 6.2, .5, C.red); rect(c, 23, -6.6, 3.2, .4, C.red); line(c, [20.6, -10.3, 20.6, -11.8, 22.8, -11.8], .16, C.white);
  c.save(); c.translate(0, -10.3); person(c, 24.8, 2.5, C.peach, C.teal); c.restore(); c.save(); c.translate(0, -2.7); person(c, 14, 2.4, C.mustard, C.peach); c.restore();
  gull(c, 9, -11, 1.3); gull(c, 12.4, -13, .9);
}, live(c, t){ for(let i = 0; i < 3; i++) rect(c, 12 + i * 5 + Math.sin(t * 1.2 + i) * .7, -.3 + (i % 2) * .4, 2, .18, C.white); } };

// ---------- 6 Kungsmässan ----------
const kungsmassan = { w: 60, h: 24, draw(c){
  rect(c, -30, -.1, 60, 1.1, '#9a958c'); for(let i = 0; i < 10; i++) rect(c, -28.5 + i * 6.2, .2, .2, .7, C.paper);
  // wings
  rect(c, -28, -10, 20, 10, '#d9684a'); for(let i = 0; i < 6; i++) rect(c, -28 + i * 3.4, -10, .16, 6, '#b84f36'); rect(c, -28.4, -10.6, 20.4, .8, C.redDark);
  rect(c, 9, -11.6, 19, 11.6, C.teal); rect(c, 22, -11.6, 6, 11.6, C.tealDark); rect(c, 9, -12.2, 19.4, .8, C.ink);
  rect(c, 12, -13.6, 3, 1.4, C.steelDark); rect(c, -24, -12, 3.4, 1.4, C.steelDark);
  // shop fronts
  const cols = [C.mustard, C.pink, C.glow, C.white, C.mustard];
  for(let i = 0; i < 4; i++){ rect(c, -27.2 + i * 4.6, -4, 4, 4, C.ink); rect(c, -26.9 + i * 4.6, -3.1, 3.4, 3.1, '#ffe3a1'); rect(c, -27.2 + i * 4.6, -4.3, 4, 1, cols[i]); rrect(c, -26.3 + i * 4.6, -1.9, .8, 1.9, .3, [C.red, C.teal, C.ink, C.falu][i]); circ(c, -25.9 + i * 4.6, -2.2, .3, C.ink); }
  for(let i = 0; i < 3; i++){ const p = [C.mustard, C.red, C.white][i]; poly(c, [11 + i * 3.6, -10.2, 13.6 + i * 3.6, -10.2, 13.6 + i * 3.6, -5.4, 12.3 + i * 3.6, -4.6, 11 + i * 3.6, -5.4], p); circ(c, 12.3 + i * 3.6, -7.8, .75, C.ink); }
  rect(c, 9.6, -3.6, 17.8, 3.6, C.ink); for(let i = 0; i < 6; i++) rect(c, 9.9 + i * 2.95, -3.3, 2.6, 3.3, i > 3 ? GLASS_D : GLASS);
  // glazed atrium entrance
  rect(c, -9, -13.6, 18, 13.6, C.ink); 
  for(let i = 0; i < 6; i++) for(let j = 0; j < 3; j++) rect(c, -8.6 + i * 2.9, -8.6 + j * 2.9, 2.6, 2.6, (i + j) % 4 === 1 ? C.white : i > 3 ? GLASS_D : GLASS);
  rect(c, -3.2, -4.6, 6.4, 4.6, C.ink); rect(c, -2.8, -4.2, 2.7, 4.2, '#ffe3a1'); rect(c, .1, -4.2, 2.7, 4.2, '#f3cd83'); rect(c, -4.4, -5.2, 8.8, .8, C.red);
  // sign, wide across atrium roof
  rrect(c, -15.8, -15.9, 32, 5, .5, C.ink); rrect(c, -16, -16.3, 32, 5, .5, C.red); sign(c, 'KUNGSMÄSSAN', 0, -13.65, 3.1, 28, C.white);
  // crown
  c.save(); c.translate(0, .45); poly(c, [-4, -17.2, -5, -21.6, -2.4, -19.6, 0, -22.8, 2.4, -19.6, 5, -21.6, 4, -17.2], C.mustard); poly(c, [1.4, -17.2, 1.7, -20.5, 2.4, -19.6, 5, -21.6, 4, -17.2], C.mustardDark); rect(c, -4, -17.6, 8, 1.1, C.mustardDark);
  for(const [x, y] of [[-5, -21.8], [0, -23], [5, -21.8]]) circ(c, x, y, .6, C.white); circ(c, 0, -18.6, .55, C.red); circ(c, -2.3, -18.4, .4, C.teal); circ(c, 2.3, -18.4, .4, C.teal); c.restore();
  // people and cars
  person(c, -5.6, 2.6, C.teal); rect(c, -5.2, -1.2, .8, .9, C.mustard); person(c, -1.2, 2.6, C.red); person(c, 5.4, 2.6, C.mustard, C.falu); person(c, 6.5, 1.7, C.pink);
  estate(c, -21.6, C.white, '#d8ccb2', 1, .95); estate(c, -13, C.mustard, C.mustardDark, -1, .95); estate(c, 14.4, C.red, C.redDark, 1, .95); estate(c, 23.4, C.ink, '#0f1a25', -1, .95);
  tree(c, 9, 5.6); tree(c, -8.6, 5.2);
} };

// ---------- 7 Tjolöholm ----------
const tjoloholm = { w: 60, h: 27, draw(c){
  const S = '#b4b0a6', SD = '#8c887f', L = '#cbc7bb', R = '#96503c', RD = '#743a2b', W = '#33485a';
  tree(c, -25.4, 13, C.leafDark, C.pine); tree(c, 25.4, 12, C.leafDark, C.pine); spruce(c, 21.8, 17);
  const win = (x, y, n, m, w = .8, h = 1.3) => { rect(c, x - .25, y - .25, n * (w + .2) + .3, m * (h + .2) + .3, L); windows(c, x, y, n, m, w, h, w + .2, h + .2, W); };
  const chim = (x, y, h, n = 2) => { for(let i = 0; i < n; i++){ rect(c, x + i * 1.15, y - h, .9, h, i === n - 1 ? RD : R); rect(c, x + i * 1.15 - .12, y - h, 1.14, .5, L); } rect(c, x - .3, y - h * .3, n * 1.15 + .35, h * .3, SD); };
  const gab = (x, w, h, rh, a = S, b = SD) => { // stepped-shoulder stone gable with coping and finial
    rect(c, x, -h, w, h, a); poly(c, [x, -h, x + w / 2, -h - rh, x + w, -h], a); poly(c, [x + w * .74, 0, x + w * .74, -h - rh * .52, x + w, -h, x + w, 0], b);
    line(c, [x - .3, -h - .1, x + .4, -h - .3, x + w / 2, -h - rh, x + w - .4, -h - .3, x + w + .3, -h - .1], .5, L, 'butt'); line(c, [x + w / 2, -h - rh, x + w / 2, -h - rh - 1.3], .3, L); };
  // back roofs + chimneys
  chim(-17.6, -14, 9, 3); chim(-4.6, -17, 9.5, 3); chim(6.4, -16, 9, 2); chim(16.4, -13, 7.6, 2);
  poly(c, [-22, -11, -19.6, -17.2, 17.4, -17.2, 20.4, -11], R); poly(c, [6, -11, 6, -17.2, 17.4, -17.2, 20.4, -11], RD);
  rect(c, -21.4, -11.2, 41.4, 11.2, S); rect(c, 13, -11.2, 7, 11.2, SD); rect(c, -21.4, -11.5, 41.4, .5, L);
  // great tower block
  rect(c, 7.2, -21, 7, 21, S); rect(c, 11.8, -21, 2.4, 21, SD); for(let i = 0; i < 4; i++) rect(c, 6.9 + i * 2.08, -22.4, 1.3, 1.6, i > 2 ? SD : L); rect(c, 6.9, -21.2, 7.6, .6, L);
  win(8.7, -19.4, 3, 1, .75, 2); win(8.7, -14.6, 3, 2, .75, 1.3); win(8.7, -8.4, 3, 2, .75, 1.3);
  // gables
  gab(-22, 8, 11.5, 7); win(-20, -13.6, 4, 1, .8, 1.6); win(-20.6, -9.4, 5, 2, .8, 1.3);
  gab(-7.4, 11.4, 13.4, 9.4); win(-3.6, -17.4, 4, 1, .8, 1.8); 
  rect(c, -5.8, -13, 8, 12, L); rect(c, .8, -13, 1.4, 12, S); windows(c, -5.4, -12.4, 6, 4, .95, 2, 1.22, 2.4, W); rect(c, -6.1, -13.6, 8.6, .8, S); // great hall oriel
  gab(15, 6.2, 9.4, 5.6, '#a5a197', SD); win(16.4, -10.6, 3, 1, .8, 1.5); win(16.4, -7.2, 3, 2, .8, 1.3);
  // small dormers
  for(const x of [-13.4, -10.2]){ rect(c, x, -14, 2.4, 2.8, S); poly(c, [x - .3, -14, x + 1.2, -16.2, x + 2.7, -14], L); rect(c, x + .5, -13.6, .6, 1.4, W); rect(c, x + 1.3, -13.6, .6, 1.4, W); }
  win(-13, -9.6, 5, 1, .8, 1.6);
  // porch
  rect(c, -13.8, -6.2, 5.6, 6.2, L); rect(c, -9.6, -6.2, 1.4, 6.2, S); for(let i = 0; i < 4; i++) rect(c, -13.8 + i * 1.55, -7, .95, 1, L); arch(c, -12.7, 0, 2.8, 4.4, C.woodDark); 
  win(4.2, -9.6, 2, 2, .8, 1.5);
  // ivy, hedge, terrace
  path(c, C.leafDark, c => { c.moveTo(-22, 0); c.lineTo(-22, -6); c.quadraticCurveTo(-20.8, -7.4, -20.4, -4.4); c.quadraticCurveTo(-18.4, -3.6, -17.6, 0); });
  rect(c, -28, -.8, 56, 1.8, C.leafDark); rect(c, -28, -.8, 56, .5, C.leaf); poly(c, [-14, -.8, -8.6, -.8, -6, 1, -17, 1], C.sand);
  for(const x of [-24.6, -5, 4, 13, 23]) poly(c, [x - 1, -.7, x, -4.2, x + 1, -.7], C.pine);
  person(c, 8.4, 2.6, C.red); person(c, 9.8, 2.5, C.ink, C.mustard);
} };

// ---------- 8 Åsa ----------
const asa = { w: 58, h: 18, draw(c){
  // sinking sun over the water on the right
  path(c, '#f6a45c', c => { c.arc(18, -.8, 9.2, Math.PI, 0); }); path(c, C.mustard, c => { c.arc(18, -.8, 6.6, Math.PI, 0); });
  water(c, 5, 24, -1.1, '#4a93a6'); for(let i = 0; i < 4; i++) rect(c, 18 - 4 + i * .8, -.9 + i * .45, 8 - i * 1.6, .24, C.mustard);
  path(c, C.leaf, c => { c.moveTo(-29, 1); c.lineTo(-29, -.6); c.lineTo(-4, -.6); c.quadraticCurveTo(3, -.6, 7, 1); }); path(c, C.sand, c => { c.moveTo(-7, 1); c.quadraticCurveTo(-3, -.9, 4, -.5); c.lineTo(9.5, 1); });
  c.save(); c.translate(0, -.8); pine(c, -23.6, 16.4, .02); pine(c, -8.6, 14, .05); spruce(c, -18, 12); c.restore();
  c.save(); c.translate(0, -.5);
  // caravans
  const van = (x, band) => { rrect(c, x, -5.4, 9.4, 4.7, 1.3, C.white); path(c, '#dccfb4', c => { c.roundRect(x + 7.2, -5.4, 2.2, 4.7, [0, 1.3, 1.3, 0]); }); rect(c, x, -2.5, 9.4, .8, band); rrect(c, x + .8, -4.6, 2.4, 1.6, .3, '#48707c'); rrect(c, x + 6.8, -4.6, 1.8, 1.6, .3, '#48707c'); rect(c, x + 4, -4.6, 1.8, 3.9, C.stone); rrect(c, x + 4.3, -4.3, 1.2, 1.2, .2, '#48707c'); line(c, [x + 9.2, -.9, x + 10.8, -.7], .26, C.greyDark); circ(c, x + 4.9 - 1.6, -.6, .85, C.ink); circ(c, x + 3.3, -.6, .4, C.steel); };
  van(-26.4, C.teal); 
  // awning
  poly(c, [-17.4, -5, -12.4, -4, -12.4, -3.5, -17.4, -4.4], C.mustard); line(c, [-12.6, -3.8, -12.6, 0], .16, C.white);
  for(let i = 0; i < 6; i++) circ(c, -17 + i * .85, -4 + i * .16, .2, i % 2 ? C.red : C.white);
  van(-10.4, C.red);
  // tent
  poly(c, [-15.4, 0, -12.8, -3.2, -10.6, 0], C.mustardDark); 
  // grill man
  person(c, -16.2, 2.7, C.white, C.red); line(c, [-14.9, 0, -14.2, -1.3, -13.5, 0], .16, C.ink); path(c, C.ink, c => { c.arc(-14.2, -1.5, .95, 0, Math.PI); }); ell(c, -14.2, -1.6, .8, .2, C.red);
  c.restore();
  // beach huts
  [[C.pink, '#d5806c'], [C.teal, C.tealDark], [C.mustard, C.mustardDark]].forEach(([a, b], i) => { const x = 1 + i * 3.7; gable(c, x, 3.1, 3.8, 1.9, a, b, C.white, -.3, .3); rect(c, x + .85, -3.2, 1.4, 2.9, C.white); rect(c, x + 1.02, -3, 1.06, 2.7, C.ink); });
  // pier
  rect(c, 12, -2.2, 16.6, .5, C.woodDark); for(let i = 0; i < 6; i++) rect(c, 12.8 + i * 3, -2, .45, 3, '#573619'); 
  c.save(); c.translate(0, -2.2); person(c, 21.4, 2.6, C.redDark); person(c, 22.6, 2.4, C.ink, C.ink); line(c, [26.6, 0, 26.6, -4.6], .22, C.ink); circ(c, 26.6, -4.8, .5, C.paper); c.restore();
  gull(c, 9, -13, 1.2); gull(c, 12, -15, .9);
}, live(c, t){ c.save(); for(let i = 0; i < 4; i++){ const p = (t * .28 + i / 4) % 1; c.globalAlpha = .5 * (1 - p); circ(c, -14.2 + Math.sin(p * 5 + i) * .6, -2.8 - p * 6, .45 + p * .8, C.white); } c.restore(); } };

// ---------- 9 Ringhals ----------
const turb = [[-26, 21, 6.4], [25.6, 17, 5]];
const ringhals = { w: 66, h: 29, draw(c){
  const K = '#cfcabd', KD = '#a19c90', KL = '#e2ddd0';
  for(const [x, h] of turb) poly(c, [x - .42, 0, x - .2, -h, x + .2, -h, x + .42, 0], C.white);
  // stacks
  const stack = (x, h, w) => { poly(c, [x - w, 0, x - w * .7, -h, x + w * .7, -h, x + w, 0], K); poly(c, [x + w * .2, 0, x + w * .15, -h, x + w * .7, -h, x + w, 0], KD); for(let i = 0; i < 3; i++) rect(c, x - w * .75, -h + i * 2, w * 1.5, 1, C.red); };
  stack(-11.4, 27, .95); stack(4.4, 22, .7); stack(14.6, 22, .7);
  // boxy reactor 1
  rect(c, -20.4, -14.4, 11, 14.4, K); rect(c, -12.4, -14.4, 3, 14.4, KD); rect(c, -20.4, -14.4, 11, .8, KL); rect(c, -18.4, -17, 5.6, 2.6, K); rect(c, -14.4, -17, 1.6, 2.6, KD); for(let i = 0; i < 4; i++) rect(c, -20.4 + i * 2, -13.6, .14, 13, KD);
  // domed containments
  const dome = (x, r, h) => { path(c, K, c => { c.moveTo(x - r, 0); c.lineTo(x - r, -h); c.bezierCurveTo(x - r * .9, -h - r * .85, x + r * .9, -h - r * .85, x + r, -h); c.lineTo(x + r, 0); });
    path(c, KD, c => { c.moveTo(x + r * .38, 0); c.lineTo(x + r * .38, -h); c.quadraticCurveTo(x + r * .3, -h - r * .5, x, -h - r * .637); c.bezierCurveTo(x + r * .45, -h - r * .637, x + r * .93, -h - r * .5, x + r, -h); c.lineTo(x + r, 0); });
    rect(c, x - r, -h - .1, r * 1.4, .55, KL); rect(c, x - r * .72, -h + 1, r * .2, h, KL); for(let i = 1; i < 4; i++) rect(c, x - r, -h + i * 3, r * 2, .12, KD); };
  dome(-3.6, 5, 13.2); dome(9.4, 4.3, 12); dome(19.4, 4.3, 12);
  // turbine halls in front
  rect(c, -22.6, -6.4, 47, 6.4, '#5f8791'); rect(c, 17, -6.4, 7.4, 6.4, '#46707b'); rect(c, -22.6, -6.9, 47.4, .7, C.ink); windows(c, -21.6, -5.4, 15, 1, 1.9, .9, 2.56, 1, '#ffe3a1'); for(let i = 0; i < 24; i++) rect(c, -22 + i * 1.95, -4, .1, 4, '#46707b');
  rect(c, -8, -3.4, 3.4, 3.4, C.ink); rect(c, 6, -3.4, 3.4, 3.4, C.ink);
  rrect(c, -2.4, -3.9, 5.6, 3, .2, C.mustard); circ(c, .4, -2.4, .3, C.ink); for(let i = 0; i < 3; i++) path(c, C.ink, c => { const a = -Math.PI / 2 - Math.PI / 6 + i * TAU / 3 - Math.PI / 3 + Math.PI / 3; c.arc(.4, -2.4, .5, a, a + Math.PI / 3); c.arc(.4, -2.4, 1.2, a + Math.PI / 3, a, true); });
  // shore
  water(c, -33, 66, -.2); for(const [x, w, h] of [[-33, 9, 1.6], [-19, 8, 1.1], [13, 9, 1.2], [24, 9, 1.8]]) skerry(c, x, w, h);
  person(c, -27, 2.4, C.mustard); line(c, [-26.6, -1.5, -24.8, -3.4, -23.4, -.2], .1, C.ink); // angler, unbothered
}, live(c, t){
  for(let k = 0; k < 2; k++){ const [x, h, r] = turb[k]; for(let i = 0; i < 3; i++){ const a = t * (1 + k * .3) + i * TAU / 3 + k, dx = Math.cos(a), dy = Math.sin(a); poly(c, [x - dy * .3, -h + dx * .3, x + dx * r, -h + dy * r, x + dy * .25, -h - dx * .25], C.white); } circ(c, x, -h, .45, C.steel); }
  if(t % 1.6 < .8) circ(c, -11.4, -27.4, .5, C.red);
  c.save(); c.globalAlpha = .35 + .25 * Math.sin(t * 2); ell(c, 29.5, .3, 2.4, .35, C.glow); c.restore();
} };

// ---------- 10 Varberg ----------
const varberg = { w: 66, h: 25, draw(c){
  water(c, -33, 66, -.5);
  const S = C.stone, SD = C.stoneDark, SL = '#d2ccbd';
  // rock
  path(c, C.leafDark, c => { c.moveTo(-33, 1); c.lineTo(-32, -2.4); c.quadraticCurveTo(-16, -5, 4, -2.4); c.lineTo(8, 1); });
  // castle ranges within the walls
  const range = (x, w, h, rh, wall, side, base) => { rect(c, x, base - h, w, h, wall); rect(c, x + w * .78, base - h, w * .22, h, side); poly(c, [x - .5, base - h, x + rh * .55, base - h - rh, x + w - rh * .55, base - h - rh, x + w + .5, base - h], TILE); poly(c, [x + w * .78, base - h, x + w * .78, base - h - rh, x + w - rh * .55, base - h - rh, x + w + .5, base - h], TILE_D); };
  range(-27, 11, 3.6, 3.2, C.mustard, C.mustardDark, -9.6); windows(c, -26, -12.4, 6, 1, .8, 1.3, 1.6, 1, C.ink);
  range(-9.6, 10, 3.2, 3, '#efe2c4', '#cdbb95', -9.6); windows(c, -8.6, -12, 5, 1, .8, 1.3, 1.7, 1, C.ink);
  range(-18, 11, 6.6, 4, '#efe2c4', '#cdbb95', -9.6); windows(c, -16.8, -15.2, 6, 2, .8, 1.3, 1.6, 2.5, C.ink);
  rect(c, -13.6, -23, 2.6, 7, '#efe2c4'); rect(c, -11.8, -23, .8, 7, '#cdbb95'); rect(c, -14, -21.8, 0, 0, S);
  poly(c, [-14.1, -21.8, -12.3, -24.8, -10.5, -21.8], TILE); poly(c, [-12.3, -24.8, -10.5, -21.8, -11.8, -21.8], TILE_D); rect(c, -12.8, -20.6, .9, 1.4, C.ink);
  // curtain wall and angular bastions, battered
  poly(c, [-29, .2, -27.6, -10, 1.6, -10, 3, .2], S);
  const bast = (x, w, h) => { poly(c, [x - w / 2 - .9, 0, x - w / 2, -h, x + w * .12, -h, x + w * .2, 0], S); poly(c, [x + w * .2, 0, x + w * .12, -h, x + w / 2, -h, x + w / 2 + .9, 0], SD); rect(c, x - w / 2 - .25, -h - .5, w + .5, .7, SL); rect(c, x + w * .12, -h - .5, w * .38 + .25, .7, S); poly(c, [x - w / 2 + .3, -h - .4, x - w / 2 + .9, -h - 1.2, x + w / 2 - .9, -h - 1.2, x + w / 2 - .3, -h - .4], C.leaf); };
  rect(c, -28, -10.4, 30, .7, SL); poly(c, [-27.4, -10.3, -26.8, -11, 1, -11, 1.6, -10.3], C.leaf);
  bast(-27, 9.4, 8.6); bast(-1.6, 11, 9); bast(-14.4, 9, 7.4);
  for(const [x, y] of [[-30, -4], [-28.4, -6.4], [-20.6, -7], [-17.4, -4.6], [-15.6, -2.4], [-7.4, -7.6], [-5, -4], [-3, -6.4], [-21.4, -3.8], [-9, -4]]) rect(c, x, y, 1.5, .28, SD);
  arch(c, -8.9, -1, 2.2, 4, C.ink); // gate
  for(const x of [-26.4, -13.6, -.6]) { line(c, [x, x < -20 ? -10.1 : x < -5 ? -8.9 : -10.5, x - 2, (x < -20 ? -10.1 : x < -5 ? -8.9 : -10.5) - .6], .55, C.ink); }
  skerry(c, -33, 12, 1.4); skerry(c, -17, 14, 1);
  // ---- cold bath house on stilts ----
  const P = C.white, PD = '#e0d2b6', A = C.pink;
  for(let i = 0; i < 12; i++) rect(c, 10.9 + i * 1.86, -2.4, .4, 3.4, C.woodDark); rect(c, 10, -3, 22, .8, C.wood); rect(c, 10, -2.5, 22, .3, C.woodDark);
  line(c, [3, -2.8, 10.4, -2.8], .4, C.wood, 'butt'); for(let i = 0; i < 4; i++) rect(c, 3.8 + i * 1.9, -4.2, .15, 4.6, P); rect(c, 3.6, -4.3, 7, .16, P);
  rect(c, 11.4, -8.4, 19.2, 5.4, P); rect(c, 26.8, -8.4, 3.8, 5.4, PD); rect(c, 11, -9, 20, .7, A); 
  for(let i = 0; i < 18; i++) poly(c, [11.1 + i * 1.1, -9, 11.65 + i * 1.1, -9.8, 12.2 + i * 1.1, -9], P);
  for(let i = 0; i < 7; i++) if(i !== 2 && i !== 3 && i !== 4){ arch(c, 12.1 + i * 2.7, -4, 1.5, 3.2, A); arch(c, 12.35 + i * 2.7, -4, 1, 2.8, C.ink); }
  const tower = (x, w, h, r) => { rect(c, x - w / 2, -h, w, h - 3, P); rect(c, x + w * .2, -h, w * .3, h - 3, PD); rect(c, x - w / 2 - .3, -h - .3, w + .6, .7, A); onion(c, x, -h - .2, r, C.teal, C.tealDark); };
  tower(12.9, 3.2, 11.4, 1.9); tower(29.1, 3.2, 11.4, 1.9); tower(21, 6, 14, 3.3);
  arch(c, 12.2, -8.8, 1.4, 2.2, C.ink); arch(c, 28.4, -8.8, 1.4, 2.2, C.ink);
  arch(c, 19, -3, 4, 6.2, A); arch(c, 19.5, -3, 3, 5.5, C.ink); arch(c, 20.1, -3, 1.8, 4, C.mustard); for(let i = 0; i < 3; i++) arch(c, 18.7 + i * 1.7, -10.5, 1.1, 2.3, C.ink);
  c.save(); c.translate(0, -2.9); person(c, 8, 2.5, C.white, C.peach); c.restore(); circ(c, 7.4, .1, .4, C.peach);
}, live(c, t){ for(let i = 0; i < 4; i++) rect(c, 12 + i * 5 + Math.sin(t + i * 1.7) * .8, .1 + (i % 2) * .35, 2.2, .18, C.white); } };

// ---------- 11 Falkenberg ----------
const falkenberg = { w: 60, h: 25, draw(c){
  const S = '#c2b6a3', SD = '#958a7a', SL = '#d8cebc';
  // old town behind on both banks
  path(c, C.leafDark, c => { c.moveTo(-30, 1); c.lineTo(-30, -5); c.quadraticCurveTo(-22, -7, -12, -3); c.lineTo(-8, 1); }); path(c, C.leaf, c => { c.moveTo(30, 1); c.lineTo(30, -4); c.quadraticCurveTo(24, -5.4, 18, -3); c.lineTo(15, 1); });
  // church St Laurentii
  rect(c, -22, -11, 11, 7, C.white); rect(c, -13.4, -11, 2.4, 7, '#dccfb4'); poly(c, [-23, -10.8, -21, -15, -12.4, -15, -10.4, -10.8], TILE); poly(c, [-13.6, -10.8, -13.6, -15, -12.4, -15, -10.4, -10.8], TILE_D);
  rect(c, -26.4, -16.4, 5.4, 12, C.white); rect(c, -22.6, -16.4, 1.6, 12, '#dccfb4'); path(c, C.inkSoft, c => { c.moveTo(-26.9, -16.2); c.quadraticCurveTo(-25.4, -19.4, -23.7, -19.6); c.quadraticCurveTo(-22, -19.4, -20.5, -16.2); }); rect(c, -24.5, -21.2, 1.6, 2, C.white); poly(c, [-24.9, -21, -23.7, -24.2, -22.5, -21], C.inkSoft);
  arch(c, -24.5, -12.6, 1.4, 2.4, C.ink); for(let i = 0; i < 3; i++) arch(c, -19.8 + i * 2.6, -6, 1.2, 3, C.ink);
  // wooden town houses right
  const hs = (x, w, h, a, b) => { rect(c, x, -h - 3, w, h, a); rect(c, x + w * .75, -h - 3, w * .25, h, b); poly(c, [x - .4, -h - 3, x + 1.4, -h - 5.6, x + w - 1.4, -h - 5.6, x + w + .4, -h - 3], TILE); windows(c, x + .8, -h - 2.2, Math.floor((w - 1) / 1.9), 1, 1, 1.4, 1.9, 1, C.white); };
  hs(16.6, 6.4, 5.4, C.mustard, C.mustardDark); hs(22.6, 7, 4.4, C.falu, C.faluDark); tree(c, -8.4, 12.5);
  water(c, -30, 60, -.9);
  // Tullbron: hump of granite with four arches
  const top = x => -5.6 - 2.2 * (1 - (x / 23) * (x / 23)), ar = [[-14, 5.4], [-4.8, 6.6], [5, 6.6], [14.4, 5.4]];
  const outline = (c, off) => { c.moveTo(-24, 1); c.lineTo(-24, top(-23) + off); for(let x = -22; x <= 22; x += 2) c.lineTo(x, top(x) + off); c.lineTo(24, top(23) + off); c.lineTo(24, 1); for(let i = 3; i >= 0; i--){ const [x, w] = ar[i], r = w / 2; c.closePath(); c.moveTo(x + r, 1); c.lineTo(x + r, -1.2); c.ellipse(x, -1.2, r, r * 1.18, 0, 0, Math.PI, true); c.lineTo(x - r, 1); } c.closePath(); };
  c.beginPath(); outline(c, 0); c.fillStyle = S; c.fill('evenodd');
  for(const [x, w] of ar){ const r = w / 2; c.beginPath(); c.ellipse(x, -1.2, r + .38, r * 1.18 + .38, 0, Math.PI, TAU); c.lineWidth = .76; c.strokeStyle = SL; c.stroke(); c.beginPath(); c.ellipse(x, -1.2, r - .2, r * 1.18 - .2, 0, Math.PI, Math.PI * 1.45); c.lineWidth = .5; c.strokeStyle = SD; c.stroke(); }
  for(const x of [-9.7, .1, 10]) { poly(c, [x - 1, .6, x - .8, -3.2, x, -4, x, .6], S); poly(c, [x, .6, x, -4, x + .8, -3.2, x + 1, .6], SD); }
  for(let x = -23; x < 23; x += 2) poly(c, [x, top(x) - .7, x + 2, top(x + 2) - .7, x + 2, top(x + 2) + .3, x, top(x) + .3], x > 8 ? S : SL);
  for(const [x, y] of [[-20, -3], [-18.6, -4.6], [-9.6, -5.6], [.2, -5.8], [18.8, -4.4], [20.6, -2.6], [-21.6, -1.4], [9.8, -5.4], [19.4, -1.2]]) rect(c, x - .7, y, 1.4, .26, SD);
  for(const x of [-9.7, 10]){ line(c, [x, top(x) - .6, x, top(x) - 4.4], .2, C.ink); circ(c, x, top(x) - 4.6, .55, C.mustard); }
  c.save(); c.translate(0, top(1)); person(c, 1.4, 2.6, C.teal); line(c, [1.8, -1.6, 4.6, -4.2], .1, C.ink); person(c, -3.6, 2.5, C.red); c.restore();
  // hero salmon leaping in front
  rect(c, -30, .3, 60, .7, C.seaDark); salmon(c, 5.8, -4.6, 1.5, -.75); for(const [x, y, r] of [[2.6, -.7, .4], [1.7, -1.4, .28], [3.8, -.6, .3], [1.2, -.4, .3]]) circ(c, x, y, r, C.white); ell(c, 2.7, 0, 2, .3, C.white);
}, live(c, t){ const p = (t % 4) / 1.3; if(p < 1){ const x = -11.5 - p * 6, y = .2 - Math.sin(p * Math.PI) * 5; c.save(); c.beginPath(); c.rect(-30, -26, 60, 26); c.clip(); c.translate(x, y); c.scale(-1, 1); salmon(c, 0, 0, .75, -1 + p * 2); c.restore(); } } };

// ---------- 12 Halmstad ----------
const halmstad = { w: 60, h: 20, draw(c){
  water(c, 14, 16, -1);
  path(c, C.sandDark, c => { c.moveTo(-30, 1); c.lineTo(-30, -3); c.quadraticCurveTo(-24, -5.4, -17, -3.4); c.quadraticCurveTo(-6, -4.4, 2, -2); c.lineTo(8, 1); });
  // beach club: stacked white decks
  const W = C.white, D = '#ddd0b5';
  const deck = (x, y, w, h) => { rect(c, x, y, w, h, '#48707c'); rect(c, x + w * .72, y, w * .28, h, '#35565f'); for(let i = 0; i * 2.4 < w; i++) rect(c, x + i * 2.4, y, .2, h, W); rect(c, x - .8, y - .7, w + 1.6, .8, W); rect(c, x + w * .72, y - .7, w * .28 + .8, .8, D); };
  rect(c, -24.4, -4.6, 24, 4, D); deck(-23.6, -7.4, 22, 3); deck(-21.4, -11, 17, 3); deck(-18, -14.4, 9, 2.8);
  for(let i = 0; i < 11; i++) rect(c, -24.2 + i * 2.2, -5.6, .14, 1.2, W); rect(c, -24.4, -5.7, 24, .18, W);
  line(c, [-8, -11.6, -8, -13.4], .14, W); sunshadeAt(c, -7, -11.7, 2.8, C.mustard); sunshadeAt(c, -3, -8, 2.8, C.red);
  for(let i = 0; i < 5; i++) rect(c, -18 + i * 2.2, -15.7, .16, .8, C.ink); sign(c, 'TYLÖSAND', -13.5, -16.6, 2.3, 12, C.red);
  // front beach
  path(c, C.sand, c => { c.moveTo(-30, 1); c.lineTo(-30, -1.6); c.quadraticCurveTo(-25, -3.6, -19, -1.6); c.quadraticCurveTo(0, -.6, 10, -.7); c.quadraticCurveTo(15, -.5, 18, 1); });
  for(const [x, y, h] of [[-28.4, -1.9, 3], [-27, -2.6, 3.6], [-24.6, -2.6, 3], [-22, -2, 2.4]]) tuft(c, x, y, h, x === -27 ? C.leafDark : C.leaf);
  // DJ booth with stack
  c.save(); c.translate(-13, -.9); rect(c, -3.6, -4.2, 1.8, 4.2, C.ink); rect(c, 5, -4.2, 1.8, 4.2, C.ink); for(const x of [-2.7, 5.9]){ circ(c, x, -1.3, .66, C.steelDark); circ(c, x, -3, .5, C.steelDark); } person(c, 1.6, 3.6, C.pink); line(c, [1.8, -2.6, 3, -4.2], .34, C.peach); rect(c, -.9, -1.9, 5, 1.9, C.teal); rect(c, 2.8, -1.9, 1.3, 1.9, C.tealDark); c.restore();
  const dance = (x, h, a) => { person(c, x, h, a); line(c, [x - .3, -h * .7, x - .8, -h * 1.08], .24, C.peach); line(c, [x + .3, -h * .7, x + .8, -h * 1.08], .24, C.peach); };
  c.save(); c.translate(0, -.6); dance(-3.4, 2.7, C.red); dance(-1, 2.5, C.mustard); dance(1.4, 2.8, C.teal); c.restore();
  // lifeguard tower, hero of the beach
  line(c, [5.6, 0, 7, -7.4], .5, C.wood); line(c, [13.4, 0, 12, -7.4], .5, C.woodDark); line(c, [6, -1.6, 12.4, -6.6], .3, C.woodDark); line(c, [13, -1.6, 6.6, -6.6], .3, C.wood);
  rect(c, 4.6, -8, 9.8, .8, W); rect(c, 6, -13, 7, 5, C.red); rect(c, 11, -13, 2, 5, C.redDark); rect(c, 7, -12, 3.4, 2.3, '#48707c'); rect(c, 8.6, -12, .2, 2.3, W); poly(c, [4.8, -12.8, 6.4, -15.2, 12.6, -15.2, 14.2, -12.8], W); poly(c, [11, -12.8, 11, -15.2, 12.6, -15.2, 14.2, -12.8], D);
  line(c, [4.9, -8, 4.9, -9.8, 6, -9.8], .18, W); line(c, [14.2, -8, 14.2, -9.8, 13, -9.8], .18, W); line(c, [4.8, -7.8, 2.8, 0], .3, C.wood); line(c, [5.6, -7.8, 3.6, 0], .3, C.woodDark); for(let i = 1; i < 6; i++) line(c, [4.7 - i * .32, -7.4 + i * 1.25, 5.5 - i * .32, -7.4 + i * 1.25], .2, C.wood);
  line(c, [9.5, -15, 9.5, -19], .2, W);
  c.beginPath(); c.arc(11.9, -10.4, .55, 0, TAU); c.lineWidth = .32; c.strokeStyle = W; c.stroke();
  // surfer and board
  ell(c, 16.4, -2.7, .75, 3.2, C.mustard, .12); line(c, [16.7, -5.2, 16.1, 0], .2, C.red); person(c, 18.6, 2.6, C.teal, C.peach);
  poly(c, [22, -.9, 28.4, -.9, 27.6, -.2, 22.8, -.2], C.red); line(c, [25, -1, 25, -8.6], .18, W); poly(c, [25.2, -8.4, 28.6, -2, 25.2, -1.6], W); poly(c, [24.8, -7.8, 22.4, -2, 24.8, -1.6], C.pink);
}, live(c, t){ // red-yellow lifeguard flag, note bounce
  const s = Math.sin(t * 6) * .3; poly(c, [9.6, -19, 13.2, -18.8 + s, 13.2, -17.8 + s, 9.6, -18], C.red); poly(c, [9.6, -18, 13.2, -17.8 + s, 13.2, -16.8 + s, 9.6, -17], C.mustard);
  for(let i = 0; i < 2; i++){ const p = (t * .5 + i * .5) % 1; c.save(); c.globalAlpha = 1 - p; const x = -17 + i * 11, y = -6 - p * 4; circ(c, x, y, .4, C.ink); line(c, [x + .32, y, x + .32, y - 1.5, x + 1, y - 1.2], .18, C.ink); c.restore(); }
} };
function sunshadeAt(c, x, y, h, col){ c.save(); c.translate(x, y); sunshade(c, 0, h, col, C.white); c.restore(); }

// ---------- 13 Kullens fyr ----------
const LX = -1, LY = -33.4;
const kullen = { w: 60, h: 40, draw(c){
  const G = '#a8988c', GD = '#75675f', GL = '#c4b5a7', GK = '#5a4f4b';
  water(c, 6, 24, -.9);
  // headland dropping into the sea on the right
  path(c, G, c => { c.moveTo(-30, 1); c.lineTo(-30, -10); c.quadraticCurveTo(-22, -17, -12, -19.6); c.lineTo(9, -20.4); c.lineTo(13, -18); c.lineTo(13.6, -13.6); c.lineTo(17, -11); c.lineTo(17.4, -6); c.lineTo(20.6, -4); c.lineTo(22, 1); });
  poly(c, [9, -20.4, 13, -18, 13.6, -13.6, 17, -11, 17.4, -6, 20.6, -4, 22, 1, 10, 1, 12, -5, 8.4, -8.6, 9.4, -14, 6.4, -17], GD);
  poly(c, [-8, -18, -3, -14, -5.4, -8, -1, -3, -3, 1, -15, 1, -12.4, -6, -14.6, -11], GL); poly(c, [2, -18.4, 4.4, -12, 1.6, -7, 5, -2, 4, 1, 9, 1, 11, -5, 7.2, -8.6, 8.2, -14], '#8f8076'); poly(c, [13.6, -13.6, 17, -11, 17.4, -6, 14.4, -8], GK);
  path(c, GK, c => { c.moveTo(13.2, 1); c.lineTo(13.2, -1.4); c.quadraticCurveTo(14.8, -5, 16.6, -1.4); c.lineTo(16.8, 1); }); // sea cave
  // turf cap
  path(c, C.leafDark, c => { c.moveTo(-30, -7); c.lineTo(-30, -10.6); c.quadraticCurveTo(-22, -17.6, -12, -20.2); c.lineTo(9.4, -21); c.lineTo(12, -18.6); c.lineTo(5, -19.2); c.lineTo(0, -17.8); c.lineTo(-6, -19); c.lineTo(-13, -16.4); c.lineTo(-18, -15.6); c.lineTo(-23, -10.6); });
  path(c, C.leaf, c => { c.moveTo(-30, -10.6); c.quadraticCurveTo(-22, -17.6, -12, -20.2); c.lineTo(9.4, -21); c.lineTo(10.4, -20.2); c.lineTo(-11, -19); c.quadraticCurveTo(-21, -16.4, -30, -9); });
  c.save(); c.translate(-26.4, -12); pine(c, 0, 9, .14); c.restore(); c.save(); c.translate(-21, -15.4); bush(c, 0, 1.6); c.restore();
  // keeper's house and tower
  c.save(); c.translate(0, -20.2);
  rect(c, -15, -4.4, 11, 4.8, C.white); poly(c, [-15.8, -4.2, -13.6, -7.4, -4, -7.4, -4, -4.2], TILE); rect(c, -12, -9, 1.2, 2.2, TILE_D); windows(c, -13.8, -3.3, 4, 1, 1.2, 1.7, 2.3, 1, '#48707c');
  rect(c, 2, -3.6, 5, 4, C.white); rect(c, 5.6, -3.6, 1.4, 4, '#d6c8ab'); poly(c, [1.8, -3.4, 2, -5.4, 6, -5.4, 7.6, -3.4], TILE_D);
  poly(c, [-5, .5, -4, -10.4, 2, -10.4, 3, .5], C.white); poly(c, [.8, .5, .4, -10.4, 2, -10.4, 3, .5], '#d6c8ab');
  arch(c, -2, .4, 2, 3.4, C.redDark); rect(c, -1.6, -5.8, 1.1, 1.6, '#48707c'); rect(c, -1.6, -8.8, 1.1, 1.6, '#48707c');
  rect(c, -5, -11, 8, .8, C.ink); for(let i = 0; i < 7; i++) rect(c, -4.8 + i * 1.25, -12.6, .14, 1.7, C.ink); rect(c, -4.9, -12.7, 7.8, .18, C.ink);
  rect(c, -3.2, -15.4, 4.4, 4.6, '#ffe9a8'); for(let i = 0; i < 4; i++) rect(c, -3.3 + i * 1.45, -15.4, .22, 4.6, C.ink);
  path(c, C.red, c => { c.moveTo(-3.8, -15.2); c.quadraticCurveTo(-3.2, -17.8, -1, -18); c.quadraticCurveTo(1.2, -17.8, 1.8, -15.2); }); path(c, C.redDark, c => { c.moveTo(.2, -15.2); c.quadraticCurveTo(.2, -17.4, -1, -18); c.quadraticCurveTo(1.2, -17.8, 1.8, -15.2); }); line(c, [-1, -18, -1, -19.2], .2, C.ink); circ(c, -1, -18.2, .4, C.ink);
  c.restore();
  // hikers, surf, porpoise
  c.save(); c.translate(0, -20.8); person(c, 8.4, 2.4, C.mustard); c.restore();
  for(const [x, r] of [[21, .9], [22.4, .6], [19.4, .6], [12, .5]]) circ(c, x, 0, r, C.white); rect(c, 6, .3, 24, .7, C.seaDark);
  path(c, C.inkSoft, c => { c.moveTo(24, .3); c.quadraticCurveTo(26.4, -2.6, 28.6, .3); }); poly(c, [26, -1, 26.2, -2.2, 27.2, -.8], C.inkSoft);
  gull(c, 17, -22, 1.3); gull(c, 21, -18.6, 1);
}, live(c, t){ const a = t * .9, k = Math.cos(a), front = .5 + .5 * Math.sin(a); c.save(); 
  for(const s of [1, -1]){ const L = 27 * k * s, w = 1 + 3.6 * Math.abs(k); const g = c.createLinearGradient(LX, 0, LX + (Math.abs(L) < .5 ? .5 : L), 0); g.addColorStop(0, 'rgba(255,233,168,.75)'); g.addColorStop(1, 'rgba(255,233,168,0)'); poly(c, [LX, LY - .4, LX + L, LY - w, LX + L, LY + w, LX, LY + .4], g); }
  c.globalAlpha = .35 + .5 * front; circ(c, LX, LY, 1.1 + front * .9, C.white); c.restore(); } };

// ---------- 14 Helsingborg ----------
const helsingborg = { w: 66, h: 40, draw(c){
  const B = '#b9583f', BD = '#8a3c2b', BL = '#cf7154', S = '#d8ccb4', SD = '#b0a38b';
  water(c, 8, 25, -.9);
  // terrace hill
  path(c, C.leafDark, c => { c.moveTo(-33, 1); c.lineTo(-33, -5); c.quadraticCurveTo(-28, -10.4, -22, -11); c.lineTo(-2, -11); c.quadraticCurveTo(5, -9.6, 9.6, 1); }); path(c, C.leaf, c => { c.moveTo(-33, 1); c.lineTo(-33, -5); c.quadraticCurveTo(-28, -10.4, -22, -11); c.lineTo(-18, -11); c.quadraticCurveTo(-24, -6, -23, 1); });
  c.save(); c.translate(-26, -7.6); tree(c, 0, 9); c.restore(); c.save(); c.translate(.8, -9); tree(c, 0, 8.6, C.leafDark, C.pine); c.restore();
  // Kärnan
  rect(c, -19, -31, 12, 20.4, B); rect(c, -10.4, -31, 3.4, 20.4, BD); 
  rect(c, -19.4, -31.6, 12.8, .9, BL); for(let i = 0; i < 5; i++){ rect(c, -19.4 + i * 2.72, -33.6, 1.9, 2.2, i > 3 ? BD : B); }
  rect(c, -10.8, -36, 4.6, 25.4, B); rect(c, -7.9, -36, 1.7, 25.4, BD); for(let i = 0; i < 3; i++) rect(c, -11.1 + i * 1.9, -37.6, 1.3, 1.9, i > 1 ? BD : B); rect(c, -11.1, -36.2, 5.2, .6, BL); // stair turret
  for(const [x, y] of [[-17.4, -28.4], [-13.8, -28.4], [-17.4, -23.6], [-13.8, -23.6], [-15.6, -18.8]]){ arch(c, x, y + 1.6, 1.5, 3, BL); arch(c, x + .25, y + 1.6, 1, 2.6, C.ink); } for(let i = 0; i < 4; i++) rect(c, -9.6, -33.6 + i * 5, .6, 1.6, C.ink);
  for(const [x, y] of [[-18.4, -25.6], [-15.4, -21.6], [-12.4, -26], [-18, -16.4], [-12.8, -15.6], [-12.6, -20]]) rect(c, x, y, 1.3, .3, BD); arch(c, -14.2, -11, 2, 3.4, C.ink);
  line(c, [-17.2, -33, -17.2, -39.4], .2, C.white);
  // Terrasstrapporna: twin turrets + stairs
  rect(c, -22, -11.4, 20, 11.4, S); rect(c, -6, -11.4, 4, 11.4, SD); rect(c, -22.4, -11.9, 20.8, .8, '#eadfca'); 
  arch(c, -15.6, -5.6, 7.2, 5.4, SD); arch(c, -14.8, -5.6, 5.6, 4.6, C.ink);
  for(let i = 0; i < 8; i++) rect(c, -16 - i * .45, -5.6 + i * .7, 8 + i * .9, .72, i % 2 ? '#eadfca' : SD);
  for(const x of [-22.6, -6]){ rect(c, x, -15, 4.6, 15, S); rect(c, x + 3.2, -15, 1.4, 15, SD); for(let i = 0; i < 3; i++) rect(c, x - .2 + i * 1.85, -16.4, 1.3, 1.6, i > 1 ? SD : S); arch(c, x + 1, -10.4, 1.4, 2.6, C.ink); arch(c, x + 1, -5.4, 1.4, 2.6, C.ink); }
  person(c, -13.4, 2.5, C.mustard); person(c, -10.6, 2.5, C.teal); person(c, -24.6, 2.6, C.red);
  rect(c, -33, -.4, 42, 1.4, SD); rect(c, -33, -.4, 42, .4, S);
  // Öresund ferry, double ended
  rect(c, 11.4, -5.6, 19.2, 1.8, C.white); rect(c, 13, -7.8, 16, 2.4, C.white); rect(c, 25.4, -7.8, 3.6, 2.4, '#dccfb4'); rect(c, 16.4, -9.8, 9.2, 2.2, C.white); rect(c, 23.6, -9.8, 2, 2.2, '#dccfb4');
  rect(c, 16.6, -9.3, 8.8, .9, C.ink); windows(c, 13.8, -7.2, 9, 1, 1, .9, 1.65, 1, C.ink); windows(c, 12.4, -5.1, 11, 1, 1, .8, 1.6, 1, '#48707c');
  rect(c, 19.4, -13, 3.2, 3.4, C.red); rect(c, 21.6, -13, 1, 3.4, C.redDark); rect(c, 19.4, -13, 3.2, .7, C.ink); line(c, [17.8, -9.8, 17.8, -13], .18, C.white);
  poly(c, [9.4, -4.2, 32.4, -4.2, 30.6, .3, 11.4, .3], C.teal); poly(c, [9.4, -4.2, 32.4, -4.2, 32, -3.2, 9.85, -3.2], C.white); poly(c, [26, -3.2, 32, -3.2, 30.6, .3, 26, .3], C.tealDark); sign(c, 'HELSINGØR 20 MIN', 19.4, -1.75, 1.15, 12.5, C.white);
  rect(c, 9, .1, 24, .9, C.seaDark); for(let i = 0; i < 4; i++) rect(c, 11 + i * 5.4, .2, 2.4, .2, C.white);
  gull(c, 12, -18, 1.4); gull(c, 16, -21, 1);
}, live(c, t){ flag(c, -17.1, -39.2, 5, t); c.save(); for(let i = 0; i < 3; i++){ const p = (t * .22 + i / 3) % 1; c.globalAlpha = .4 * (1 - p); circ(c, 21 + p * 5, -13.6 - p * 4, .6 + p * 1.2, C.grey); } c.restore(); } };

// The wide scenes are composed on a 66-unit stage, then shrunk to the 60-unit maximum.
function shrink(o, k = 60 / 66){ const f = fn => (c, t) => { c.save(); c.scale(k, k); fn(c, t); c.restore(); }; return { w: o.w * k, h: Math.ceil(o.h * k), draw: f(o.draw), live: f(o.live) }; }

export default { singan, hamn, saro, sarogk, vallda, kungsmassan, tjoloholm, asa, ringhals: shrink(ringhals), varberg: shrink(varberg), falkenberg, halmstad, kullen, helsingborg: shrink(helsingborg) };
