// European landmarks, Köpenhamn to the Mediterranean. See tools/ART.md for the contract.
import { C, poly, rect, rrect, circ, ell, line, windows, text, spruce, person } from './kit.js';

// ---- local helpers ----
const at = (c, x, y, s, f, rot = 0) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(s, Math.abs(s)); f(); c.restore(); };
// water strip with a few painted wave dashes
function water(c, x, w, top = -1, col = C.sea, dark = C.seaDark) {
  rrect(c, x, top, w, 1 - top, Math.min(.9, (1 - top) / 2), col);
  c.save(); c.beginPath(); c.roundRect(x, top, w, 1 - top, Math.min(.9, (1 - top) / 2)); c.clip();
  rect(c, x, .35, w, .7, dark);
  for (let i = 0; i < w / 5; i++) rrect(c, x + 1.6 + i * 5 + (i % 2) * 1.2, top + .45 + (i % 3) * .3, 2.1, .2, .1, C.sky);
  c.restore();
}
// round-topped opening, x = centre, y = bottom
function arch(c, x, y, w, h, fill) { c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h + w / 2); c.arc(x, y - h + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w / 2, y); c.closePath(); c.fillStyle = fill; c.fill(); }
// two-tone cone / spire
function spire(c, x, y, w, h, a, b) { poly(c, [x - w / 2, y, x, y - h, x + w / 2, y], a); poly(c, [x + w * .08, y, x, y - h, x + w / 2, y], b); }
// two-tone onion/half dome
function dome(c, x, y, r, hh, a, b) {
  const p = (x0, k, f) => { c.beginPath(); c.moveTo(x0, y); c.bezierCurveTo(x + k * r * 1.18, y - hh * .55, x + k * r * .55, y - hh * .92, x, y - hh * 1.1); c.lineTo(x, y); c.closePath(); c.fillStyle = f; c.fill(); };
  p(x - r, -1, a); p(x + r, 1, b);
}
function umbrella(c, x, h, s = 1) {
  line(c, [x, 0, x + .15 * h * .3, -h * .8], h * .05, C.woodDark, 'butt'); line(c, [x + h * .03, -h * .55, x - h * .2, -h * .8], h * .03, C.woodDark, 'butt'); line(c, [x + h * .03, -h * .55, x + h * .24, -h * .8], h * .03, C.woodDark, 'butt');
  ell(c, x + h * .02, -h * .8, h * .42 * s, h * .12, C.pineDark); ell(c, x - h * .03, -h * .86, h * .36 * s, h * .13, C.pine); ell(c, x - h * .1, -h * .9, h * .2 * s, h * .06, C.leafDark);
}
function cypress(c, x, h) { ell(c, x, -h * .5, h * .12, h * .5, C.pine); c.beginPath(); c.ellipse(x, -h * .5, h * .12, h * .5, 0, -Math.PI / 2, Math.PI / 2); c.fillStyle = C.pineDark; c.fill(); }
const puffs = (c, list, col) => { for (const [x, y, r] of list) circ(c, x, y, r, col); };

export default {
  kopenhamn: { w: 58, h: 18.5,
    draw(c) {
      const H = [[C.mustard, C.mustardDark, 5.6, 11, C.redDark], [C.red, C.redDark, 5, 13, C.inkSoft], [C.sky, '#7fb4bf', 5.4, 10.4, C.redDark], [C.peach, '#dd9d6c', 4.8, 12.6, C.inkSoft], [C.teal, C.tealDark, 5.6, 11.4, C.redDark], [C.white, '#d8cfba', 4.8, 13.4, C.redDark], [C.pink, '#cf7c68', 5.6, 10.8, C.inkSoft]];
      let x = -28.5;
      H.forEach(([a, b, w, h, r], i) => {
        // roof: gable front or eaves with dormer
        if (i % 2) { poly(c, [x, -h, x + w / 2, -h - 4, x + w, -h], a); poly(c, [x + w * .55, -h, x + w / 2, -h - 4, x + w, -h], b); line(c, [x - .1, -h, x + w / 2, -h - 4.1, x + w + .1, -h], .5, r); circ(c, x + w / 2, -h - 1.5, .6, C.ink); }
        else { poly(c, [x - .2, -h, x + .7, -h - 3, x + w - .7, -h - 3, x + w + .2, -h], r); rect(c, x + w / 2 - .9, -h - 2.4, 1.8, 2, a); rect(c, x + w / 2 - .5, -h - 2, 1, 1.4, C.ink); poly(c, [x + w / 2 - 1.2, -h - 2.4, x + w / 2, -h - 3.5, x + w / 2 + 1.2, -h - 2.4], C.ink); rect(c, x + w - 1.7, -h - 4.2, .8, 1.8, C.faluDark); }
        rect(c, x, -h, w, h, a); rect(c, x + w * .84, -h, w * .16, h, b);
        const rows = Math.round((h - 4) / 2.6), gx = (w - 1) / 3;
        windows(c, x + .55, -h + .8, 3, rows, 1.05, 1.6, gx, 2.5, C.white); windows(c, x + .73, -h + .98, 3, rows, .7, 1.24, gx, 2.5, C.ink);
        // café awnings
        rect(c, x + .5, -3, w - 1, 2.4, C.ink); poly(c, [x + .3, -3.3, x + w - .3, -3.3, x + w, -2.2, x, -2.2], i % 2 ? C.white : C.red); for (let k = 0; k < 3; k++) rect(c, x + .6 + k * w / 3, -3.2, w / 7, 1, i % 2 ? C.red : C.white);
        x += w;
      });
      rect(c, -28.8, -1.4, 39.5, 1.6, C.stoneDark); rect(c, -28.8, -1.5, 39.5, .5, C.stone);
      water(c, -29, 58, -.6);
      // old wooden boats with bare masts
      const boat = (x, s, col, m) => at(c, x, 0, s, () => { rect(c, -.15, -m, .35, m, C.woodDark); line(c, [0, -m, -4.2, -1.8], .1, C.ink); line(c, [0, -m, 4.4, -1.8], .1, C.ink); line(c, [0, -2.8, 3.6, -3.4], .5, C.white); line(c, [-1.2, -m * .7, 1.3, -m * .7], .2, C.woodDark); poly(c, [-4.6, -2, 5, -2.2, 3.8, .3, -3.6, .3], col); rect(c, -4.4, -2, 9.1, .45, C.white); rect(c, -2.6, -3, 2, 1, C.wood); });
      boat(-19, 1, C.ink, 13); boat(-4, 1.05, C.redDark, 14.5);
      c.save(); c.translate(0, -1.4); person(c, -12, 2.4, C.teal); person(c, 5.6, 2.4, C.mustard); person(c, 7, 2.3, C.red); c.restore();
      // The Little Mermaid on her boulder
      ell(c, 20.5, -.4, 6.4, 1.4, C.stoneDark); poly(c, [15.6, .2, 16.6, -2.6, 19, -4.1, 22.4, -4, 24.6, -2.2, 26, .2], C.stone); poly(c, [22.4, -4, 24.6, -2.2, 26, .2, 21.4, .2, 21.8, -2.2], C.stoneDark);
      const b = '#4f9a86', d = '#2f6f66';
      c.lineCap = 'round'; c.beginPath(); c.moveTo(20.2, -4.7); c.quadraticCurveTo(24.4, -6, 24.4, -3.6); c.quadraticCurveTo(24.4, -2, 26.4, -1.7); c.lineWidth = 1.5; c.strokeStyle = d; c.stroke();
      poly(c, [25.6, -2.3, 28.4, -3.2, 27.6, -1.6, 28.2, -.2, 25.7, -1.1], d);
      poly(c, [18.9, -4, 19.1, -7.6, 21.2, -7.8, 21.6, -4], b); line(c, [19.4, -7.2, 18, -5.6, 17.8, -4], .6, b); line(c, [21, -7.3, 22.4, -6, 23, -4.9], .6, d);
      circ(c, 20.5, -9, 1.05, b); poly(c, [19.9, -10.1, 18.9, -9.4, 18.4, -7, 19.8, -7.4, 20, -9], d); circ(c, 19.7, -9.4, .75, d);
      rect(c, 9.6, -13, .3, 11.6, C.white); circ(c, 9.75, -13.1, .28, C.mustard);
    },
    live(c, t) { // Dannebrog
      for (let i = 0; i < 6; i++) { const x = 9.9 + i * .8, y = -12.8 + Math.sin(t * 5 - i * .7) * .045 * i; rect(c, x, y, .84, 3.5, i === 1 ? C.white : C.red); rect(c, x, y + 1.35, .84, .75, C.white); }
    } },

  oresund: { w: 60, h: 34,
    draw(c) {
      // Turning Torso: nine stacked cubes, each turned a bit further
      for (let i = 0; i < 9; i++) {
        const y = -1 - i * 3.45, k = i / 8, xl = -26.6 + k * 1.2, edge = xl + 6 * (.86 - k * .66), xr = xl + 6 - .3 * Math.sin(k * 3);
        const s = .25, e2 = edge - .45;
        poly(c, [xl, y, xl + s, y - 3.1, e2, y - 3.1, edge, y], C.white); poly(c, [edge, y, e2, y - 3.1, xr + s * .4, y - 3.1, xr, y], C.steel);
        rect(c, xl + .5, y - 3.5, 5, .5, C.greyDark);
        for (let r = 0; r < 4; r++) { const yy = y - 2.7 + r * .68; rect(c, xl + .55, yy, Math.max(0, edge - xl - 1.1), .3, C.steelDark); rect(c, edge + .3, yy, Math.max(0, xr - edge - .6), .3, C.inkSoft); }
      }
      line(c, [-20.2, -1, -19.4, -31], .35, C.steelDark); for (let i = 0; i < 9; i++) line(c, [-20.1 + i * .09, -2.6 - i * 3.4, -21, -1.5 - i * 3.4], .2, C.steelDark);
      rect(c, -29.5, -4.2, 5, 4.2, C.falu); rect(c, -25.5, -4.2, 1, 4.2, C.faluDark); poly(c, [-29.8, -4.2, -27, -6, -24.2, -4.2], C.ink); windows(c, -28.9, -3.4, 3, 1, .7, 1.2, 1.1, 1, C.white);
      rect(c, -30, -1.2, 14.5, 1.6, C.stoneDark); rect(c, -30, -1.3, 14.5, .5, C.leafDark);
      water(c, -30, 60, -.7);
      // cables (harp)
      const P = [-3, 16.7], top = -29;
      for (const p of P) for (let i = 0; i < 8; i++) { const y = top + 1.5 + i * 2.25, dx = 13.2 - i * 1.55; line(c, [p - dx, -9.2, p, y, p + Math.min(dx, 30 - p), p + dx > 30 ? y + (30 - p) * (-9.2 - y) / dx : -9.2], .16, C.inkSoft, 'butt'); }
      // approach piers, deck in two levels
      for (const x of [-15.6, 6.8, 28.6]) { poly(c, [x - .7, -5, x + .7, -5, x + 1, .3, x - 1, .3], C.stone); rect(c, x + .2, -5, .7, 5.2, C.stoneDark); }
      rect(c, -18, -9.4, 48, 1, C.inkSoft); rect(c, -18, -9.6, 48, .35, C.white); rect(c, -18, -5.7, 48, .7, C.ink);
      for (let x = -18; x < 30; x += 3) line(c, [x, -5.4, x + 1.5, -8.6, x + 3, -5.4], .28, C.greyDark, 'butt');
      for (const p of P) { poly(c, [p - 1.1, .3, p - .55, top, p + .55, top, p + 1.1, .3], C.white); poly(c, [p + .1, .3, p + .1, top, p + .55, top, p + 1.1, .3], C.steel); rect(c, p - 1.5, -10, 3, 1.3, C.stone); ell(c, p, .1, 3, .7, C.stoneDark); }
      // cars and the train
      [[-15, C.red], [-7, C.mustard], [6, C.white], [12, C.teal], [25, C.red]].forEach(([x, k]) => { rrect(c, x, -10.7, 2.2, .8, .25, k); rrect(c, x + .45, -11.3, 1.2, .8, .3, C.ink); circ(c, x + .5, -9.9, .26, C.ink); circ(c, x + 1.7, -9.9, .26, C.ink); });
      rrect(c, -15.6, -8.1, 11.5, 2.2, .7, C.steel); rect(c, -15, -7.7, 9.6, .8, C.ink); rect(c, -15.4, -6.5, 11, .3, C.red); for (const x of [-11.6, -8.2]) rect(c, x, -8.1, .25, 2.2, C.greyDark);
      // little sail
      poly(c, [9, -.2, 9.4, -4, 12, -.6], C.white); poly(c, [8, -.4, 12.6, -.4, 11.8, .4, 8.8, .4], C.redDark);
    },
    live(c, t) { if (Math.sin(t * 3) > 0) { circ(c, -3, -29.3, .4, C.red); circ(c, 16.7, -29.3, .4, C.red); } } },

  berlin: { w: 60, h: 42,
    draw(c) {
      // city slabs behind
      rect(c, -29, -8, 7, 8, C.stone); rect(c, -24, -8, 2, 8, C.stoneDark); windows(c, -28.4, -7.2, 4, 3, .7, 1.1, 1.1, 2, C.inkSoft);
      // Fernsehturm
      poly(c, [-20, 0, -18.7, -25, -17.3, -25, -16, 0], C.white); poly(c, [-17.8, 0, -17.8, -25, -17.3, -25, -16, 0], C.steel);
      poly(c, [-18.4, -29, -18.2, -34, -17.8, -34, -17.6, -29], C.steel); rect(c, -18.25, -36, .5, 2.5, C.red); rect(c, -18.18, -38, .36, 2, C.white); rect(c, -18.14, -40, .28, 2, C.red); rect(c, -18.08, -41.5, .16, 1.6, C.white);
      circ(c, -18, -27, 3.1, C.steel); c.beginPath(); c.arc(-18, -27, 3.1, -1.1, 1.9); c.quadraticCurveTo(-16.4, -26.5, -16.6, -29.8); c.fillStyle = C.steelDark; c.fill();
      rect(c, -21.05, -27.4, 6.1, .9, C.ink); circ(c, -19.1, -28.5, .55, C.white); rect(c, -19, -23.9, 2, .6, C.steelDark);
      // Brandenburg Gate
      const S = '#e3c48e', D = '#b98f55', K = '#7d5f3e';
      rect(c, -13, -1, 26, 1, D); rect(c, -11, -11, 22, 11, K);
      for (const x of [-11.6, -7.4, -3, 1.7, 6.2, 10.2]) { rect(c, x, -10, 1.6, 9.2, S); rect(c, x + 1.05, -10, .55, 9.2, D); rect(c, x - .25, -10.4, 2.1, .7, S); rect(c, x - .25, -1.4, 2.1, .6, S); }
      rect(c, -12.4, -12, 24.8, 1.8, S); for (let i = 0; i < 12; i++) rect(c, -11.8 + i * 2, -11.7, .9, 1.1, D); rect(c, -13, -12.7, 26, .8, S); rect(c, -13, -12.1, 26, .25, D);
      rect(c, -8, -15, 16, 2.4, S); rect(c, 4.5, -15, 3.5, 2.4, D); rect(c, -8.6, -15.5, 17.2, .7, S); rect(c, -3.4, -16.4, 6.8, 1, D);
      // side pavilions
      for (const x of [-15.6, 12.6]) { rect(c, x, -6, 3, 6, S); rect(c, x + 2.2, -6, .8, 6, D); poly(c, [x - .3, -6, x + 1.5, -7.4, x + 3.3, -6], D); }
      // quadriga
      const g = '#3f8f7c', gd = '#28685f';
      for (let i = 3; i >= 0; i--) { const x = -3.2 + i * 1.15, k = i % 2 ? gd : g; ell(c, x + .3, -18.3, .95, .55, k); line(c, [x - .4, -18.5, x - 1, -19.9, x - 1.5, -19.6], .45, k); line(c, [x - .4, -18.1, x - .9, -17.2, x - .5, -16.4], .24, k); line(c, [x + .9, -18.1, x + .9, -16.4], .26, k); }
      poly(c, [1.8, -16.6, 1.6, -18.5, 3.4, -18.3, 3.6, -16.6], gd); poly(c, [2, -18, 2.2, -20.6, 3, -20.6, 3.3, -18], g); circ(c, 2.6, -21, .5, g); poly(c, [2.8, -20.5, 4.4, -21.4, 4, -19.2], gd); line(c, [2.2, -20, 1.2, -20.6, 1.2, -22.6], .22, gd); circ(c, 1.2, -23, .5, g);
      // the club: a grim concrete box
      rect(c, 18.5, -17, 11.3, 17, C.greyDark); rect(c, 27, -17, 2.8, 17, C.inkSoft); rect(c, 18, -17.8, 12, 1, C.inkSoft);
      for (let i = 0; i < 4; i++) { rect(c, 19.4 + i * 1.9, -15.8, 1.1, 6.4, C.ink); rect(c, 19.4 + i * 1.9, -12.6, 1.1, .25, C.greyDark); } rect(c, 21.3, -14.4, 1.1, 1.8, C.plasmaHot); rect(c, 25.1, -11.6, 1.1, 2.1, C.plasma);
      rect(c, 21.4, -5.2, 3.6, 5.2, C.ink); rect(c, 21.1, -5.8, 4.2, .6, C.plasmaHot); text(c, 'NEIN', 23.2, -7.6, 2.1, C.white);
      // bouncer, arms crossed
      rect(c, 17.7, -1.9, .85, 1.9, C.ink); rect(c, 19, -1.9, .85, 1.9, C.ink); rrect(c, 17.1, -4.9, 3.3, 3.3, .8, C.ink); line(c, [17.5, -3.7, 19.8, -3.3], .7, C.inkSoft); circ(c, 18.75, -5.6, .85, C.peach); rect(c, 18, -5.9, 1.4, .4, C.ink);
      // rope and a very long queue in black
      rect(c, 15.9, -2, .25, 2, C.mustard); circ(c, 16, -2.1, .28, C.mustard);
      const sh = [C.ink, C.inkSoft, '#111b26', C.ink, C.greyDark, C.ink];
      for (let i = 0; i < 26; i++) { const x = 14.6 - i * 1.65, h = 2.5 + (i * 7 % 5) * .12; person(c, x, h, i === 11 ? C.mustard : sh[i % 6], i === 11 ? C.red : C.ink); if (i % 4 === 1) rect(c, x - .32, -h * 1.02, .64, .22, [C.plasmaHot, C.glow, C.red][i % 3]); if (i % 7 === 3) { circ(c, x, -h * .92, .3, C.ink); } }
    },
    live(c, t) { const a = .5 + .5 * Math.sin(t * 7); c.save(); c.globalAlpha = a; rect(c, 21.1, -5.8, 4.2, .6, C.glow); rect(c, 23.2, -14.4, 1.1, 1.8, C.glow); c.restore(); if (Math.sin(t * 2) > 0) circ(c, -18, -41.4, .4, C.red); } },

  prag: { w: 60, h: 31,
    draw(c) {
      const S = '#d9bd8d', D = '#a98656', K = '#6b553f', R = '#b5502f', RD = '#87351f', G = '#3d7f6f', GD = '#285a52';
      // castle hill
      c.beginPath(); c.moveTo(-14, 0); c.quadraticCurveTo(-8, -9, 2, -12); c.lineTo(28, -12); c.quadraticCurveTo(30, -8, 30, 0); c.closePath(); c.fillStyle = C.leafDark; c.fill();
      for (const [x, y, r] of [[-7, -5, 2], [-3, -8, 2], [2, -7, 2.4], [8, -8, 2.3], [14, -7.4, 2.5], [20, -8, 2.4], [26, -7.4, 2.6]]) { circ(c, x, y, r, C.leafDark); circ(c, x - .5, y - .6, r * .7, C.leaf); }
      // St Vitus: big south tower, twin west spires, nave
      rect(c, 8, -20, 15, 8, D); poly(c, [7.6, -20, 9, -23, 22, -23, 23.4, -20], K); for (let i = 0; i < 6; i++) { arch(c, 10 + i * 2.3, -14, 1, 4.6, K); spire(c, 8.8 + i * 2.3, -20, .6, 2.2, D, K); }
      for (const x of [6.8, 10.2]) { rect(c, x - 1.2, -23, 2.4, 11, S); rect(c, x + .4, -23, .8, 11, D); arch(c, x - .1, -17, .9, 4, K); spire(c, x, -23, 2.6, 7.4, K, C.ink); }
      rect(c, 14.6, -23.6, 3.8, 11.6, S); rect(c, 17.2, -23.6, 1.2, 11.6, D); arch(c, 16.2, -17, 1.4, 4.2, K); circ(c, 16.3, -21.6, .75, C.white); dome(c, 16.5, -23.6, 2, 2.4, G, GD); rect(c, 15.9, -27, 1.2, 1.2, S); spire(c, 16.5, -27, 1.7, 3.5, G, GD);
      // palace ranges along the ridge
      rect(c, -1, -15, 7, 4, C.white); poly(c, [-1.4, -15, 0, -17, 5.6, -17, 6.6, -15], R); windows(c, -.4, -14.2, 6, 2, .5, .8, 1.05, 1.5, K);
      rect(c, 19, -15.4, 10, 4.6, C.peach); rect(c, 27, -15.4, 2, 4.6, '#d99a6a'); poly(c, [18.6, -15.4, 19.6, -17.4, 28.4, -17.4, 29.4, -15.4], R); windows(c, 19.8, -14.6, 7, 2, .55, .85, 1.1, 1.7, K);
      // Lesser Town roofs
      [[-9, 4.6, 6, C.white], [15, 5, 7.6, C.mustard], [20, 4.4, 6.8, C.pink], [24.4, 5, 7.4, C.white]].forEach(([x, w, h, k]) => { rect(c, x, -h, w, h, k); rect(c, x + w * .8, -h, w * .2, h, D); poly(c, [x - .3, -h, x + w / 2, -h - 2.8, x + w + .3, -h], R); poly(c, [x + w * .55, -h, x + w / 2, -h - 2.8, x + w + .3, -h], RD); });
      water(c, -30, 60, -1.2);
      // Charles Bridge
      rect(c, -30, -4.8, 60, 4.8, S); for (let i = 0; i < 6; i++) { const x = -16.5 + i * 8.6; c.beginPath(); c.ellipse(x, 0, 3.1, 3.7, 0, Math.PI, 0); c.fillStyle = C.seaDark; c.fill(); c.beginPath(); c.ellipse(x, 0, 3.1, 3.7, 0, Math.PI, Math.PI * 1.5); c.ellipse(x + .7, 0, 3.1, 3.7, 0, Math.PI * 1.5, Math.PI, true); c.fillStyle = K; c.fill(); if (i < 5) poly(c, [x + 3.3, .3, x + 4.3, -2.6, x + 5.3, .3], D); }
      rect(c, -30, -5.6, 60, .9, S); rect(c, -30, -4.9, 60, .3, D);
      // saints on the parapet, one gull volunteer
      for (let i = 0; i < 5; i++) { const x = -12.2 + i * 8.6; rect(c, x - .7, -6.6, 1.4, 1.1, D); poly(c, [x - .7, -6.6, x - .4, -9, x + .4, -9, x + .8, -6.6], C.inkSoft); circ(c, x, -9.4, .42, C.inkSoft); if (i % 2) { rect(c, x + .8, -10.4, .2, 3.8, C.inkSoft); rect(c, x + .4, -9.7, 1, .2, C.inkSoft); } else line(c, [x - .3, -8.6, x - 1.1, -9.6], .3, C.inkSoft); }
      [[-9, C.red], [-1.2, C.teal], [1, C.mustard], [8, C.red], [16.8, C.white]].forEach(([x, k]) => { c.save(); c.translate(0, -5.5); person(c, x, 2.4, k); c.restore(); });
      // Old Town bridge tower
      rect(c, -28, -18, 8, 18, S); rect(c, -22, -18, 2, 18, D); arch(c, -24.3, -4.9, 3.6, 6, K); rect(c, -28.4, -11.8, 8.8, .5, D); for (const x of [-26, -23.4]) arch(c, x, -13, 1.1, 3.4, K); rect(c, -28.5, -18.6, 9, .9, S);
      poly(c, [-28, -18.6, -25.6, -26.6, -22.4, -26.6, -20, -18.6], K); poly(c, [-23.6, -18.6, -23.6, -26.6, -22.4, -26.6, -20, -18.6], C.ink); for (const x of [-25.4, -22.6]) spire(c, x, -26.4, .8, 2.6, C.mustard, C.mustardDark);
      for (const x of [-28.2, -19.8]) { rect(c, x - .9, -20.6, 1.8, 3.6, S); rect(c, x + .3, -20.6, .6, 3.6, D); spire(c, x, -20.6, 2.2, 5, K, C.ink); circ(c, x, -25.7, .28, C.mustard); }
    },
    live(c, t) { const x = 3 + Math.sin(t * .25) * 7; ell(c, x, -.1, 1.5, .5, C.white); line(c, [x + 1.1, -.2, x + 1.4, -1.5, x + 1.9, -1.5], .3, C.white); } },

  alperna: { w: 60, h: 45,
    draw(c) {
      const N = '#5f7f95', ND = '#3f5d74', F = '#8fb0c0', FD = '#6d90a3', SS = '#cfe0e4';
      poly(c, [-30, 0, -26, -9, -22.5, -19, -18, -14, -10, -30, -2, -20, 0, 0], F); poly(c, [-10, -30, -2, -20, 0, 0, -6, 0, -8, -14], FD); poly(c, [-10, -30, -12.6, -24.8, -11, -26, -9.4, -23.4, -7.6, -25.4, -5.6, -24.5], C.white); poly(c, [-22.5, -19, -23.9, -15, -22.6, -16.4, -21.4, -14.9, -20, -16.2], C.white);
      poly(c, [12, 0, 22, -29, 26, -17, 30, 0], F); poly(c, [22, -29, 26, -17, 30, 0, 24, 0, 23.4, -14], FD); poly(c, [22, -29, 19.6, -22, 21.2, -23.6, 22.2, -20.6, 23.2, -23.4, 24.3, -22], C.white);
      // the big one, hooked like the Matterhorn
      poly(c, [-20, 0, -8, -17, -3, -26, 3, -37, 6.4, -44.5, 9, -42, 12, -31, 18, -20, 27, 0], N);
      poly(c, [6.4, -44.5, 9, -42, 12, -31, 18, -20, 27, 0, 6, 0, 9.4, -12, 5.6, -22, 8.4, -31, 6, -37], ND);
      poly(c, [6.4, -44.5, 3, -37, -3, -26, -5.4, -21.7, -1.6, -24.4, -.6, -20.6, 2, -25.6, 4, -21.8, 5.6, -24, 8.4, -31, 6, -37], C.white);
      poly(c, [6.4, -44.5, 9, -42, 12, -31, 14.8, -25.8, 11.6, -28, 10.4, -23.6, 7.6, -27.6, 8.4, -31, 6, -37], SS);
      poly(c, [-8, -17, -11, -12.7, -8.4, -13.8, -7, -11, -4.6, -15.6, -5.6, -18], C.white); poly(c, [-2, -14, 1, -18, 0, -9], ND); poly(c, [13, -12, 16, -17, 17, -9], C.inkSoft);
      // forest belt and alp meadow
      for (let i = 0; i < 17; i++) { const x = -25.6 + i * 3.2; c.save(); c.translate(0, -2.4 - (i % 3) * .5); spruce(c, x, 5 + (i * 5 % 4) * .7); c.restore(); }
      c.beginPath(); c.moveTo(-30, .6); c.quadraticCurveTo(-27, -4.6, -18, -5); c.quadraticCurveTo(-8, -5.2, 0, -3); c.quadraticCurveTo(8, -1.6, 18, -2.8); c.quadraticCurveTo(27, -3.8, 30, .6); c.closePath(); c.fillStyle = C.leaf; c.fill();
      c.beginPath(); c.moveTo(-10, .6); c.quadraticCurveTo(12, -3, 30, .6); c.closePath(); c.fillStyle = C.leafDark; c.fill();
      // cable car
      line(c, [-26, -6.4, -5, -20, 21.8, -26.4], .24, C.ink); poly(c, [-5.8, -4, -5.3, -20.2, -4.7, -20.2, -4.2, -4], C.greyDark); rect(c, -28, -6.6, 3.6, 4.2, C.stone); rect(c, -28.4, -7.2, 4.4, .8, C.red); rect(c, -27.4, -5.6, 1.6, 1.4, C.ink); rect(c, 20.5, -27.4, 3, 2.8, C.greyDark); rect(c, 20.1, -28, 3.8, .7, C.red); line(c, [-6.6, -20.2, -3.4, -20.2], .5, C.ink);
      // chalet
      at(c, -18, -1.6, 1, () => { rect(c, -5, -3, 10, 3, C.white); rect(c, 3, -3, 2, 3, '#d8cfba'); rect(c, -5, -7, 10, 4, C.wood); rect(c, 3, -7, 2, 4, C.woodDark); poly(c, [-5, -7, 0, -10, 5, -7], C.wood); poly(c, [-6.8, -6, 0, -10.4, 6.8, -6, 6.8, -7.1, 0, -11.6, -6.8, -7.1], C.woodDark); poly(c, [-6.8, -7.1, 0, -11.6, 6.8, -7.1, 6.3, -7.9, 0, -12.2, -6.3, -7.9], C.white); rect(c, -5.6, -4.3, 11.2, .4, C.woodDark); for (let i = 0; i < 11; i++) rect(c, -5.4 + i * 1.05, -4, .4, 1.1, C.woodDark); for (const x of [-3.6, -.7, 2.2]) { rect(c, x, -6.4, 1.4, 1.6, C.mustard); rect(c, x - .1, -4.7, 1.6, .5, C.red); } rect(c, -.8, -2.4, 1.7, 2.4, C.redDark); for (const x of [-3.7, 2]) rect(c, x, -2.2, 1.4, 1.2, C.ink); circ(c, 0, -8.7, .5, C.ink); });
      // the cow, properly large, with bell
      at(c, 14, 0, 1.25, () => { const B = '#8b5a3a', BD = '#64402b'; for (const [x, k] of [[-1.7, BD], [2.3, BD], [-2.5, B], [1.6, B]]) rect(c, x, -1.9, .6, 1.9, k); rrect(c, -2.9, -4.3, 6, 2.8, 1, B); rrect(c, -2.6, -2.4, 5.6, .9, .4, BD); poly(c, [-1, -4.3, 1.6, -4.3, 1, -2.6, -.4, -2.8], C.white); rrect(c, .7, -1.9, 1.1, .7, .3, C.pink); line(c, [3, -3.9, 3.5, -2.9, 3.4, -1.6], .22, BD); circ(c, 3.4, -1.5, .3, C.ink);
        poly(c, [-2.2, -4.2, -3.9, -5.6, -4.3, -4.2, -2.6, -2.6], B); rrect(c, -5.4, -5.9, 2.3, 1.9, .7, B); rrect(c, -5.9, -4.9, 1.5, 1.2, .5, C.pink); poly(c, [-4.6, -5.9, -4, -5.9, -4.7, -4.3, -5.1, -4.4], C.white); circ(c, -4.1, -5.2, .17, C.ink); line(c, [-4.7, -5.9, -5.1, -6.8], .28, C.white); line(c, [-3.6, -5.9, -3.2, -6.8], .28, C.white); ell(c, -2.7, -5.4, .7, .3, BD, -.3); poly(c, [-3.7, -3.6, -2.8, -3.6, -2.5, -2.4, -4, -2.4], C.mustard); circ(c, -3.25, -2.3, .22, C.mustardDark); });
      for (const x of [-8, -4.6, 1, 22, 26]) { rect(c, x, -1.3, .16, 1.1, C.leafDark); circ(c, x + .1, -1.4, .34, x % 2 ? C.red : C.white); }
    },
    live(c, t) { const u = .5 + .5 * Math.sin(t * .22), x = u * 22 - 3, y = -20 - (x + 5) * 6.4 / 26.8; line(c, [x, y, x, y + 1.7], .22, C.ink); rrect(c, x - 1.9, y + 1.6, 3.8, 2.8, .6, C.red); rect(c, x + 1, y + 1.7, .8, 2.5, C.redDark); rect(c, x - 1.5, y + 2, 2.9, 1, C.ink); } },

  venedig: { w: 54, h: 34,
    draw(c) {
      const S = '#e9d9b8', D = '#c2a67a', B = '#b9593a', BD = '#8c3d28', G = '#7fa9a0', GD = '#557f7c', K = '#4e3f3a';
      // Doge's palace
      rect(c, 13.5, -10.4, 13, 9.4, C.pink); rect(c, 24, -10.4, 2.5, 9.4, '#cf7c68'); for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) poly(c, [14.7 + i * 2.1 + j, -7.7 - j * 1.4, 15.3 + i * 2.1 + j, -8.3 - j * 1.4, 15.9 + i * 2.1 + j, -7.7 - j * 1.4, 15.3 + i * 2.1 + j, -7.1 - j * 1.4], C.white);
      rect(c, 13.5, -6.2, 13, 5.2, C.white); for (let i = 0; i < 9; i++) arch(c, 14.35 + i * 1.42, -4, .95, 1.8, K); for (let i = 0; i < 6; i++) arch(c, 14.75 + i * 2.12, -1, 1.5, 2.6, K); for (let i = 0; i < 10; i++) poly(c, [13.5 + i * 1.3, -10.4, 14.15 + i * 1.3, -11.8, 14.8 + i * 1.3, -10.4], C.white);
      // St Mark's basilica
      dome(c, -4, -11.5, 2.4, 3.6, G, GD); dome(c, 9.4, -11.5, 2.4, 3.6, G, GD);
      rect(c, -7.6, -8, 21, 7, S); rect(c, 11.4, -8, 2, 7, D);
      for (const x of [-5.6, -1.4, 7.2, 11.4]) { c.beginPath(); c.moveTo(x - 2, -8); c.quadraticCurveTo(x - 1.4, -10, x, -11.6); c.quadraticCurveTo(x + 1.4, -10, x + 2, -8); c.fillStyle = S; c.fill(); arch(c, x, -7.7, 2.2, 1.9, C.mustard); circ(c, x, -11.7, .3, C.mustard); }
      dome(c, 2.8, -14.8, 3.2, 4.8, G, GD); rect(c, .1, -14.9, 5.4, 3, S); rect(c, 4.1, -14.9, 1.4, 3, D); for (let i = 0; i < 4; i++) arch(c, .8 + i * 1.33, -13.2, .5, 1.2, K);
      rect(c, .3, -12.6, 5.2, 5, S); c.beginPath(); c.moveTo(0, -11.2); c.quadraticCurveTo(1.6, -12.2, 2.9, -14); c.quadraticCurveTo(4.2, -12.2, 5.8, -11.2); c.fillStyle = S; c.fill(); arch(c, 2.9, -8, 3.6, 4, K); arch(c, 2.9, -8, 2.4, 2.6, C.mustardDark);
      for (const [x, y] of [[-4, -15.4], [2.8, -19.8], [9.4, -15.4]]) { rect(c, x - .1, y - 1.7, .22, 1.8, C.mustard); rect(c, x - .5, y - 1.2, 1, .22, C.mustard); circ(c, x, y, .4, C.mustard); }
      rect(c, -7.8, -7.9, 21.4, .6, C.white); for (const x of [-5.6, -1.4, 7.2, 11.4]) { arch(c, x, -1, 3.3, 5.6, D); arch(c, x, -1, 2.3, 4.6, K); } arch(c, 2.9, -1, 4.6, 7, C.mustard); arch(c, 2.9, -1, 3.2, 5.4, K);
      // campanile
      rect(c, -17, -21, 5.6, 20, B); rect(c, -12.9, -21, 1.5, 20, BD); for (const x of [-16, -14.6]) rect(c, x, -20, .45, 18, BD); rect(c, -17.5, -21.6, 6.6, .9, C.white);
      rect(c, -17, -24.6, 5.6, 3.2, C.white); for (let i = 0; i < 4; i++) arch(c, -16.2 + i * 1.33, -21.7, .85, 2.4, K); rect(c, -17.4, -25.2, 6.4, .8, C.white); rect(c, -16.7, -27, 5, 1.9, B); rect(c, -12.9, -27, 1.2, 1.9, BD); rect(c, -17, -27.4, 5.6, .5, C.white);
      spire(c, -14.2, -27.4, 5.4, 5, '#5d9484', '#3b6a64'); rect(c, -14.35, -33.6, .35, 1.5, C.mustard); circ(c, -14.2, -32.4, .4, C.mustard);
      // pink houses at the left edge
      rect(c, -26.5, -9, 7.5, 8, C.mustard); rect(c, -20.6, -9, 1.6, 8, C.mustardDark); poly(c, [-26.9, -9, -25.6, -10.6, -19.9, -10.6, -18.7, -9], BD); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { arch(c, -25 + i * 2, -5.6 + j * 3.6, .95, 2, K); rect(c, -25.7 + i * 2, -7 + j * 3.6, .24, 1.3, C.teal); rect(c, -24.5 + i * 2, -7 + j * 3.6, .24, 1.3, C.teal); }
      rect(c, -27, -1.7, 54, 1.2, C.stone); rect(c, -27, -1.1, 54, .6, C.stoneDark);
      water(c, -27, 54, -.75);
      // mooring poles
      for (const x of [-22, -19.4, 9.6, 23.4]) { rect(c, x, -5, .6, 5.3, C.white); for (let k = 0; k < 4; k++) poly(c, [x, -4.7 + k * 1.3, x + .6, -5 + k * 1.3, x + .6, -4.4 + k * 1.3, x, -4.1 + k * 1.3], C.red); circ(c, x + .3, -5.2, .42, C.mustard); }
    },
    live(c, t) { // gondola, rocking slightly
      at(c, -5 + Math.sin(t * .2) * 6, Math.sin(t * 1.3) * .1, 1.15, () => {
        c.beginPath(); c.moveTo(-7.2, -3.4); c.quadraticCurveTo(-6.6, -1, -4, -.9); c.lineTo(4, -.9); c.quadraticCurveTo(6.6, -1.2, 7.4, -2.8); c.quadraticCurveTo(6.6, .5, 3.4, .5); c.lineTo(-3.6, .5); c.quadraticCurveTo(-7, .4, -7.2, -3.4); c.fillStyle = C.ink; c.fill();
        poly(c, [-7.5, -4.1, -6.5, -4, -6.9, -2.2, -7.3, -2.2], C.steel); rrect(c, -1.6, -2, 3.4, 1.4, .4, C.red);
        circ(c, -.6, -2.7, .4, C.peach); rrect(c, -1.1, -2.3, 1, 1.2, .3, C.white); circ(c, .8, -2.8, .4, C.woodDark); rrect(c, .3, -2.4, 1, 1.3, .3, C.mustard);
        line(c, [5.6, -4.2, 2.2, .4], .18, C.wood); c.translate(4.6, -1); person(c, 0, 3, C.white, C.ink); for (let k = 0; k < 3; k++) rect(c, -.42, -2.2 + k * .38, .84, .16, C.red); ell(c, 0, -2.9, .75, .17, C.mustard); rect(c, -.35, -3.2, .7, .3, C.mustard);
      }, Math.sin(t * 1.1) * .02); } },

  pisa: { w: 48, h: 27,
    draw(c) {
      const S = C.white, M = '#e6dac0', D = '#bdb09a', K = '#66706f', R = '#b5644a';
      rrect(c, -24, -.7, 48, 1.5, .7, C.leaf); rect(c, -23.4, .1, 46.8, .7, C.leafDark);
      // cathedral, façade left, nave running behind
      rect(c, -15, -10, 15, 10, M); rect(c, -15, -13, 13, 3, M); poly(c, [-15, -13, -14, -15, -3.4, -15, -2, -13], R); poly(c, [-15, -9.7, -15, -10.4, 0, -10.4, 1, -9], D); for (let i = 0; i < 8; i++) { arch(c, -13.2 + i * 1.75, -1, 1.1, 5, D); arch(c, -13.1 + i * 1.5, -11, .6, 1.5, K); } for (let i = 0; i < 4; i++) rect(c, -15, -8.8 + i * .55, 15, .2, D);
      rect(c, -6.4, -15.6, 5, 2.4, M); dome(c, -3.9, -15.4, 2.7, 3.4, '#a9b7ae', '#7c8d88'); circ(c, -3.9, -19.4, .35, C.mustard);
      poly(c, [-23, 0, -23, -8.4, -20.8, -10, -20.8, -13, -18, -15.8, -15.2, -13, -15.2, -10, -13, -8.4, -13, 0], S); poly(c, [-14.2, 0, -14.2, -9.2, -13, -8.4, -13, 0], D);
      for (let i = 0; i < 7; i++) arch(c, -22.1 + i * 1.33, -5.7, .85, 2, K); for (let i = 0; i < 4; i++) { arch(c, -20 + i * 1.33, -8.5, .8, 2, K); arch(c, -20 + i * 1.33, -11.2, .8, 1.6, K); } for (const [x, w] of [[-20.7, 1.5], [-18, 2.1], [-15.3, 1.5]]) arch(c, x, 0, w, w * 2.1, C.woodDark);
      rect(c, -23.2, -5.6, 10.4, .35, D); rect(c, -20.9, -8.4, 5.8, .3, D); rect(c, -20.9, -11.1, 5.8, .3, D); rect(c, -18.12, -17.4, .25, 1.7, C.mustard); rect(c, -18.5, -16.9, 1, .25, C.mustard);
      // the tower: leaning rather a lot
      ell(c, 7.6, -.2, 5.4, .7, C.stoneDark);
      at(c, 7.4, .3, 1, () => {
        const tier = (y, w, h, n) => { rect(c, -w / 2, y - h, w, h, K); rect(c, -w / 2, y - h, w, h * .22, S); rect(c, -w / 2, y - .3, w, .35, S); for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1, x = Math.sin(u * 1.45) / Math.sin(1.45) * (w / 2 - .2); rect(c, x - .17, y - h, .36, h, i > n * .68 ? D : S); } rect(c, w * .3, y - h, w * .2, h * .22, D); rect(c, -w / 2 - .25, y - h - .1, w + .5, .4, S); rect(c, w * .3, y - h - .1, w * .2 + .25, .4, D); };
        rect(c, -4, -5, 8, 5, S); rect(c, 2.2, -5, 1.8, 5, D); for (let i = 0; i < 5; i++) arch(c, -3 + i * 1.5, -.2, 1.05, 3.9, i > 3 ? '#a3977f' : M); arch(c, -.6, 0, 1.2, 2.8, C.woodDark); rect(c, -4.25, -5.2, 8.5, .45, S); rect(c, 2.4, -5.2, 1.85, .45, D);
        for (let i = 0; i < 6; i++) tier(-5.1 - i * 2.75, 7.6, 2.65, 11);
        rect(c, -2.9, -24.4, 5.8, 2.9, S); rect(c, 1.6, -24.4, 1.3, 2.9, D); for (const x of [-1.8, 0, 1.7]) arch(c, x, -21.7, 1, 2, K); rect(c, -3.15, -24.8, 6.3, .5, S);
        line(c, [-2.2, -24.8, -2.2, -26.2], .15, C.ink); rect(c, -2.2, -26.2, 1.4, .8, C.red);
      }, .135);
      // the tourist "holding it up", and the friend with the camera
      const px = 16.7; rect(c, px - .1, -1.6, .55, 1.6, C.inkSoft); line(c, [px + .6, -1.6, px + 1.5, 0], .55, C.inkSoft); rrect(c, px - .3, -3.5, 1.3, 2.1, .4, C.mustard); line(c, [px + .1, -3.1, px - 1.7, -4], .4, C.peach); line(c, [px + .3, -2.8, px - 1.6, -3.1], .4, C.peach); circ(c, px + .4, -4.05, .52, C.peach); ell(c, px + .4, -4.45, .95, .2, C.white); rrect(c, px, -4.9, .8, .5, .2, C.white); rrect(c, px + .8, -3.4, .8, 1.3, .3, C.red);
      person(c, 21.4, 2.8, C.teal, C.ink); line(c, [21.2, -1.9, 20.4, -2.3], .32, C.peach); rect(c, 20, -2.75, .7, .55, C.ink);
      cypress(c, 23, 6); person(c, 1.8, 2.5, C.red); person(c, -10, 2.5, C.mustard);
    },
    live(c, t) { if (t % 4 < .12) circ(c, 20.1, -2.5, 1, C.white); } },

  rom: { w: 60, h: 21,
    draw(c) {
      const S = '#e8c793', M = '#c99c62', D = '#a5753f', K = '#5f4029';
      umbrella(c, -24.5, 13); umbrella(c, 24, 13);
      rect(c, -21, -.8, 42, 1.4, M); rect(c, -21, -.1, 42, .7, D);
      // far inner wall seen through the broken side
      poly(c, [2, -14.5, 13, -13.2, 19, -11, 19, -6, 2, -6], D); for (let i = 0; i < 7; i++) arch(c, 4.4 + i * 2.1, -9.6 + i * .16, 1.1, 2.4, K);
      // curved façade; arches squeeze toward the edges for roundness
      const bays = 17, X = i => Math.sin((i / bays * 2 - 1) * 1.42) / Math.sin(1.42) * 19.5;
      const T = [[0, 5.6, 0, bays], [-5.6, 5.2, 0, bays], [-10.8, 4.9, 0, 11], [-15.7, 4.9, 0, 9]];
      T.forEach(([y, h, a, b], r) => {
        const x0 = X(a), x1 = X(b), bend = 0;
        rect(c, x0, y - h, x1 - x0, h + bend, S);
        for (let i = a; i < b; i++) { const l = X(i), w = X(i + 1) - l; const shade = i > 12 ? D : i > 9 ? M : null; if (shade) rect(c, l, y - h, w + .03, h, shade);
          if (r < 3) { arch(c, l + w / 2, y - .5, w * .64, h * .74, K); rect(c, l - w * .05, y - h, w * .1, h, i > 12 ? K : M); } else { rect(c, l - w * .06, y - h, w * .12, h, M); if (i % 2) rect(c, l + w * .32, y - h * .62, w * .36, h * .28, K); } }
        rect(c, x0 - .3, y - h - .1, x1 - x0 + .6, .55, r === 3 ? C.white : S); rect(c, X(Math.min(b, 10)), y - h - .1, Math.max(0, x1 - X(Math.min(b, 10)) + .3), .55, M);
      });
      // the jagged break
      const e3 = X(9), e2 = X(11); poly(c, [e3 - .1, -20.6, e3 + 1.2, -18.6, e3 + .7, -17.4, e3 + 2.4, -15.6, e3 - .1, -15.6], M); poly(c, [e2 - .1, -15.8, e2 + 1.4, -13.8, e2 + .9, -12.8, e2 + 3, -10.7, e2 - .1, -10.7], M); poly(c, [X(17) - .1, -10.8, X(17) + .5, -5, X(17) + .5, 0, X(17) - .1, 0], D);
      umbrella(c, -17.6, 8.6); umbrella(c, 19.6, 9.5);
      // fallen column, visitors, gladiator, Vespa
      rect(c, 26, -5.4, 1.3, 5.4, C.white); rect(c, 26.9, -5.4, .4, 5.4, C.stone); rect(c, 25.6, -6, 2.1, .7, C.white); rrect(c, 21.4, -1.2, 3.4, 1.2, .3, C.stone);
      [[-11, C.red], [-9.6, C.teal], [4, C.white], [6, C.mustard], [12.4, C.red]].forEach(([x, k]) => person(c, x, 2.5, k));
      person(c, -3.4, 2.8, C.mustardDark, C.redDark); poly(c, [-3.9, -2.7, -3.4, -3.5, -2.8, -2.7], C.red); circ(c, -4.1, -1.6, .6, C.redDark); circ(c, -4.1, -1.6, .25, C.mustard); line(c, [-2.8, -1.8, -1.9, -3], .18, C.steel);
      at(c, -23, 0, 1.2, () => { circ(c, -1.3, -.5, .5, C.ink); circ(c, 1.4, -.5, .5, C.ink); circ(c, -1.3, -.5, .2, C.steel); circ(c, 1.4, -.5, .2, C.steel); ell(c, 1, -1.15, 1.1, .7, C.red); poly(c, [-1.5, -.7, -1.1, -2.2, -.7, -2.2, -.5, -.6, 1, -.6, 1, -.9], C.red); rect(c, .1, -2, 1.7, .35, C.ink); line(c, [-1.3, -2.3, -.5, -2.5], .2, C.ink); });
    } },

  vesuvius: { w: 60, h: 35,
    draw(c) {
      const V = '#6f7f95', VD = '#4d5c76', G = '#5f8a5a', GD = '#456b4c';
      // static smoke, drifting right
      puffs(c, [[6, -26.5, 1.8], [8.4, -28.6, 2.4], [12, -30.4, 3], [17, -31, 3.4], [22, -30.6, 2.6], [25.6, -30.2, 1.7]], C.stone); puffs(c, [[5.4, -27, 1.3], [7.6, -29.4, 1.8], [11.2, -31.4, 2.3], [16, -32, 2.4], [21.2, -31.4, 1.7]], C.paper);
      // Monte Somma shoulder on the left, the cone on the right
      poly(c, [-30, 0, -22, -8, -15.6, -14.6, -12, -17.6, -9.4, -17, -7, -14, -3.6, -16.6, 1.6, -23.6, 4, -25.2, 5.2, -24.2, 7.6, -24.8, 9.4, -23.4, 14, -16, 20, -9, 30, 0], V);
      poly(c, [7.6, -24.8, 9.4, -23.4, 14, -16, 20, -9, 30, 0, 9, 0, 11, -8, 7.4, -15], VD); poly(c, [-9.4, -17, -7, -14, -6, -13, -4, -6, -9.6, -9], VD); poly(c, [1.6, -23.6, 4, -25.2, 5.2, -24.2, 7.6, -24.8, 9.4, -23.4, 6, -22.7], C.ink); ell(c, 5.5, -23.6, 3, .55, C.red);
      for (const p of [[2, -20, 0, -14], [4.6, -20, 4, -12.6], [-13, -14, -16, -9]]) line(c, p, .5, VD);
      poly(c, [-30, 0, -26, -4.6, -20, -7, -12, -6, -3, -8.2, 6, -6.4, 14, -7.4, 22, -5.6, 27, -3.6, 30, 0], G); poly(c, [8, 0, 11, -6.8, 14, -7.4, 22, -5.6, 27, -3.6, 30, 0], GD);
      // Naples stacked round the bay
      const cols = [C.peach, C.white, C.pink, C.mustard, C.paper, C.red];
      for (let i = 0; i < 17; i++) { const x = -29.4 + i * 2.5, h = 3.2 + (i * 7 % 5) * .55; rect(c, x, -h, 2.4, h, cols[i % 6]); rect(c, x + 1.9, -h, .5, h, C.sandDark); windows(c, x + .35, -h + .5, 2, 3, .4, .55, .8, 1.05, C.inkSoft); if (i % 4 === 1) rect(c, x - .1, -h - .3, 2.6, .4, C.redDark); }
      dome(c, -13.2, -5.4, 1.7, 2.2, C.mustard, C.mustardDark); rect(c, -14.7, -5.6, 3, 2, C.white);
      water(c, -30, 45, -1.3);
      for (const [x, k] of [[-25, C.red], [-17, C.teal], [-9.4, C.white]]) { poly(c, [x - 1.7, -1.2, x + 1.7, -1.2, x + 1.1, -.2, x - 1.1, -.2], k); rect(c, x - .1, -2.6, .15, 1.4, C.ink); }
      // pizza stand
      poly(c, [-3, 1, 1, -.7, 29.4, -.7, 30, 1], C.sandDark);
      rect(c, 12, -4.6, 9, 4, C.red); rect(c, 19.4, -4.6, 1.6, 4, C.redDark); rect(c, 12.6, -4.2, 6.4, 2, C.ink); rect(c, 11.6, -2.6, 9.8, .5, C.wood); rect(c, 12, -7.6, .35, 3.2, C.woodDark); rect(c, 20.6, -7.6, .35, 3.2, C.woodDark);
      for (let i = 0; i < 6; i++) poly(c, [11.6 + i * 1.65, -8.6, 13.25 + i * 1.65, -8.6, 13.2 + (i - .15) * 1.78, -6.6, 11.4 + (i - .1) * 1.78, -6.6], [C.pine, C.white, C.red][i % 3]);
      rect(c, 12.35, -6.6, 8.3, 2, K0); person2(c, 15, -2.6);
      text(c, 'PIZZA', 15.9, -1.3, 1.6, C.white);
      // the oven
      rect(c, 22.6, -2.8, 6.4, 2.2, C.stone); rect(c, 27.6, -2.8, 1.4, 2.2, C.stoneDark); arch(c, 25.6, -2.8, 5.8, 3.4, C.peach); c.beginPath(); c.moveTo(26.6, -2.8); c.quadraticCurveTo(28, -4.6, 26, -6.1); c.arc(25.6, -3.3, 2.9, -1.2, .1); c.lineTo(28.5, -2.8); c.fillStyle = '#d3936a'; c.fill(); arch(c, 25, -2.8, 2.6, 1.9, C.ink); arch(c, 25, -2.8, 1.7, 1.1, C.mustard); rect(c, 26.6, -7.6, .9, 2.4, C.stoneDark);
      line(c, [18.6, -3.7, 23.3, -3.2], .2, C.wood); ell(c, 22.6, -3.4, 1.1, .3, C.mustard); ell(c, 22.6, -3.5, .7, .16, C.red);
      person(c, 9.6, 2.6, C.teal); person(c, 7.9, 2.5, C.mustard); umbrella(c, 3.4, 9);
    },
    live(c, t) { c.save(); for (let i = 0; i < 4; i++) { const u = (t * .12 + i / 4) % 1; c.globalAlpha = .75 * Math.sin(u * Math.PI); circ(c, 5.6 + u * u * 14, -25 - u * 6.4, .9 + u * 1.9, C.paper); const v = (t * .3 + i / 4) % 1; c.globalAlpha = .6 * (1 - v); circ(c, 27 + v * .9, -7.8 - v * 3.4, .35 + v * .6, C.paper); } c.restore(); } },

  etna: { w: 60, h: 40,
    draw(c) {
      const V = '#4a3f47', VD = '#2f2a35', SS = '#c9d6dc';
      // one tall dark ash column, straight up and flattening out
      puffs(c, [[1, -29, 2.6], [2.4, -32, 3.2], [-1.8, -34.4, 3.6], [4.6, -35.4, 4], [-7, -36.4, 3.2], [10.6, -36.6, 3], [15, -37.2, 1.9], [-11.4, -37.2, 1.9]], C.greyDark); puffs(c, [[-.4, -30, 1.7], [.4, -32.8, 2.2], [-3, -35.4, 2.6], [3, -36.8, 2.7], [-7.6, -37.4, 1.9], [9.4, -37.5, 1.7]], C.stoneDark);
      line(c, [-.6, -26, -2.4, -31], .5, C.mustard); line(c, [.4, -26, .4, -32], .6, C.red); line(c, [1.2, -26, 3.4, -30.4], .5, C.mustard); puffs(c, [[-3, -30.6, .45], [4, -29.8, .4], [-3.4, -28, .35], [2.6, -31.8, .4]], C.mustard);
      // very broad black shield with a stepped, flat summit
      const S = [-30, 0, -26, -5.4, -22, -8, -14, -13.6, -10.4, -18.4, -7.4, -20.6, -5, -23, -2.2, -26.6, 2.6, -26.8, 4.6, -23.8, 7, -23.4, 8.4, -21, 12.4, -17.4, 17, -12, 24, -7.4, 27, -4.8, 30, 0];
      poly(c, S, V); poly(c, [2.6, -26.8, 4.6, -23.8, 7, -23.4, 8.4, -21, 12.4, -17.4, 17, -12, 24, -7.4, 27, -4.8, 30, 0, 8, 0, 9, -9, 4.6, -16], VD);
      poly(c, [-14, -13.6, -10.4, -18.4, -7.4, -20.6, -5, -23, -2.2, -26.6, 2.6, -26.8, 4.6, -16, 3, -13.4, 1, -17, -1.6, -11.6, -4, -16, -7.4, -11, -9, -14.4, -11.6, -11.6], C.white);
      poly(c, [2.6, -26.8, 4.6, -23.8, 7, -23.4, 8.4, -21, 12.4, -17.4, 15.4, -13.9, 13, -14.6, 11.6, -11.4, 9.4, -15.6, 7.4, -12.4, 6, -16.6, 4.6, -15], SS);
      ell(c, .2, -26.5, 2.7, .6, VD); ell(c, .2, -26.4, 1.9, .35, C.mustard);
      // lava streaks
      const lava = (pts, w) => { line(c, pts, w, C.red); line(c, pts, w * .4, C.mustard); };
      lava([.6, -26.2, 1.6, -22, .2, -18, 2.2, -13.6, 1.4, -9.4, 3.4, -5.6], 1.25); lava([.2, -18, -3, -14, -4, -10, -7.4, -6.8], .9); lava([1, -24, 5.4, -19.6, 7, -14, 11, -10.4, 12, -7], .9);
      // side craters
      for (const [x, s] of [[-19, 1], [20, 1.1]]) { poly(c, [x - 3.4 * s, -6, x - 1 * s, -10.8 * s, x + 1 * s, -10.8 * s, x + 3.8 * s, -6], VD); ell(c, x, -10.8 * s, 1 * s, .25, C.red); }
      // terraced lemon grove
      poly(c, [-30, .6, -27, -4.4, -18, -6.6, 0, -5, 16, -6, 27, -4.4, 30, .6], C.leafDark); poly(c, [-30, .6, -28, -2.2, -10, -3.2, 12, -2.2, 28, -2.6, 30, .6], C.leaf); rect(c, -30, -.7, 60, 1.4, C.sandDark); for (let i = 0; i < 20; i++) rrect(c, -29.8 + i * 3, -.7 + (i % 2) * .1, 2.6, .55, .2, C.sand);
      const lemon = (x, s, y = -.6) => at(c, x, y, s, () => { rect(c, -.35, -2.6, .7, 2.6, C.woodDark); circ(c, 1, -4, 2.1, C.pineDark); circ(c, -1, -4, 2.2, C.pine); circ(c, .1, -5.4, 2, C.pine); for (const [a, b] of [[-2.1, -3.7], [-.7, -5.6], [.9, -4.5], [-.6, -3], [1.6, -3.1], [.9, -6.3], [2.1, -4.8]]) ell(c, a, b, .46, .36, '#ffd84a', .5); });
      lemon(-25, .75, -3); lemon(-14, .7, -3.2); lemon(8, .68, -2.6); lemon(26, .75, -2.8); lemon(-19.6, 1.1); lemon(-9, 1.15); lemon(17, 1.2);
      // farmhouse, Ape van with lemons
      rect(c, -3, -5.4, 8, 4.8, C.peach); rect(c, 3.4, -5.4, 1.6, 4.8, '#dd9d6c'); poly(c, [-3.6, -5.4, -2.2, -7, 4.4, -7, 5.6, -5.4], C.redDark); arch(c, -1, -.6, 1.4, 2.8, C.tealDark); rect(c, 1.2, -4.2, 1.3, 1.5, C.tealDark);
      at(c, 24, -.5, 1, () => { rrect(c, -3, -2.7, 2.2, 2.2, .6, C.teal); rect(c, -2.6, -2.3, 1.2, .8, C.ink); rect(c, -.8, -1.6, 4.2, 1.1, C.tealDark); puffs(c, [[0, -1.8, .5], [.9, -1.9, .55], [1.9, -1.9, .5], [2.8, -1.8, .45], [1.4, -2.4, .5]], '#ffd84a'); circ(c, -2, -.4, .5, C.ink); circ(c, 2.4, -.4, .5, C.ink); });
      person(c, 12.2, 2.6, C.white, C.inkSoft); ell(c, 12.2, -2.6, .7, .16, C.mustard);
    },
    live(c, t) { for (let i = 0; i < 6; i++) { const u = (t * .7 + i / 6) % 1, d = (i % 3 - 1) * (2 + i % 2); circ(c, .2 + d * u, -26.6 - 12 * u * (1 - u) * 1.9, .42 * (1 - u * .5), i % 2 ? C.mustard : C.red); } } },

  medelhavet: { w: 60, h: 30,
    draw(c) {
      // cruise ship, absurdly large
      c.beginPath(); c.moveTo(-23, -9.4); c.lineTo(27.6, -9.4); c.quadraticCurveTo(25.4, -4, 21, .4); c.lineTo(-20, .4); c.quadraticCurveTo(-23.4, -3, -23, -9.4); c.fillStyle = C.white; c.fill();
      c.beginPath(); c.moveTo(-22.4, -3); c.lineTo(23.7, -3); c.lineTo(21, .4); c.lineTo(-20, .4); c.quadraticCurveTo(-21.8, -1.2, -22.4, -3); c.fillStyle = C.ink; c.fill(); rect(c, -22.5, -3.5, 46.6, .55, C.red);
      for (let i = 0; i < 24; i++) circ(c, -20.6 + i * 1.8, -5, .36, C.inkSoft);
      text(c, 'GRANDE BUFFÉ', -10.4, -7.4, 2, C.seaDark);
      // decks of balconies
      const deck = [[-21, 41], [-20, 38], [-19, 35], [-18, 32]];
      deck.forEach(([x, w], i) => { const y = -9.4 - i * 2.4; rect(c, x, y - 2.4, w, 2.4, C.white); poly(c, [x + w, y, x + w, y - 2.4, x + w + 1.1, y], C.steel); rect(c, x, y - .4, w, .4, C.steel); for (let k = 0; k < (w - 2) / 1.6; k++) { rect(c, x + .8 + k * 1.6, y - 1.9, 1.1, 1.3, (k * 5 + i * 3) % 7 === 0 ? C.mustard : C.seaDark); } });
      for (let i = 0; i < 6; i++) { rrect(c, -17 + i * 5.4, -11.1, 4, 1.3, .6, C.mustardDark); rrect(c, -17 + i * 5.4, -11.4, 4, .9, .4, C.mustard); }
      // bridge, funnel, slide, radar
      rect(c, 6, -21.6, 9, 2.7, C.white); poly(c, [15, -18.9, 15, -21.6, 16.6, -21.6, 15.9, -18.9], C.steel); rect(c, 8, -21, 8, 1.1, C.ink); rect(c, 9.6, -25.6, .4, 4, C.steelDark); rect(c, 8.3, -25, 3, .4, C.steelDark); circ(c, 13, -22.4, .9, C.white);
      poly(c, [-13.6, -19, -14.6, -26.6, -8.4, -26.6, -7, -19], C.red); poly(c, [-9.4, -19, -10.2, -26.6, -8.4, -26.6, -7, -19], C.redDark); poly(c, [-14.8, -27.6, -8.6, -27.6, -8.4, -25.8, -14.5, -25.8], C.ink); circ(c, -11.4, -22.8, 1.4, C.white); poly(c, [-12.2, -22.4, -11.4, -24, -10.6, -22.4], C.mustard);
      c.beginPath(); c.moveTo(-4, -24); c.bezierCurveTo(1.6, -24.6, -4.6, -21.6, 2, -21.4); c.quadraticCurveTo(4.4, -21, 4.4, -19.3); c.lineWidth = .9; c.lineCap = 'round'; c.strokeStyle = C.mustard; c.stroke(); rect(c, -4.4, -24, .4, 5, C.steelDark); rect(c, -1, -21.9, .3, 3, C.steelDark);
      // passengers all filming
      for (const [x, k] of [[-17, C.red], [-15.6, C.teal], [-5.8, C.mustard], [.6, C.red]]) { c.save(); c.translate(0, -19); person(c, x, 1.9, k); rect(c, x + .3, -2.1, .32, .55, C.ink); c.restore(); }
      for (const [x, k] of [[20.6, C.teal], [22, C.red], [23.4, C.mustard], [24.8, C.pink]]) { c.save(); c.translate(0, -9.3); person(c, x, 2, k); rect(c, x + .3, -2.2, .32, .55, C.ink); c.restore(); }
      water(c, -30, 60, -1.1); poly(c, [19.4, -.8, 23.2, -.8, 26.4, .1, 18.6, .1], C.white);
      // small sailboat
      at(c, -26, -.2, 1, () => { rect(c, -.1, -8.4, .22, 7.6, C.woodDark); poly(c, [.3, -8.2, .3, -1.7, 3.3, -1.7], C.red); poly(c, [-.3, -7.6, -.3, -1.7, -2.4, -1.7], C.white); poly(c, [-2.8, -1.3, 3.5, -1.3, 2.5, .3, -2, .3], C.wood); rect(c, -2.8, -1.4, 6.3, .3, C.white); });
      dolphin(c, 12, -2.6, 1, -.35); dolphin(c, 4.6, -1.6, .8, .3);
    },
    live(c, t) { c.save(); for (let i = 0; i < 3; i++) { const u = (t * .16 + i / 3) % 1; c.globalAlpha = .6 * Math.sin(u * Math.PI); circ(c, -12 - u * 5, -28 - u * .4, .6 + u * .7, C.stone); } c.restore(); const u = t * .35 % 1; if (u < .5) { const a = u * 2; c.save(); c.beginPath(); c.rect(-30, -30, 60, 30.1); c.clip(); dolphin(c, -15 + a * 10, 2.2 - Math.sin(a * Math.PI) * 6.6, 1, -.9 + a * 1.8); c.restore(); } } },
};

const K0 = '#5a3a2a';
function person2(c, x, y) { c.save(); c.translate(0, y); rrect(c, x - .7, -2.1, 1.4, 1.9, .3, C.white); circ(c, x, -2.55, .5, C.peach); rect(c, x - .42, -2.75 - .7, .84, .55, C.white); circ(c, x, -3.5, .55, C.white); rect(c, x - .35, -2.45, .7, .16, C.ink); line(c, [x + .5, -1.6, x + 3.6, -1.1], .32, C.peach); c.restore(); }
function dolphin(c, x, y, s, rot) {
  at(c, x, y, s, () => {
    c.beginPath(); c.moveTo(3.6, .3); c.quadraticCurveTo(2.6, -.3, 2.2, -.8); c.quadraticCurveTo(0, -2.2, -3, .5); c.lineTo(-4.4, .3); c.lineTo(-3.8, 1); c.lineTo(-4.2, 2); c.lineTo(-2.9, 1.2); c.quadraticCurveTo(0, .2, 2.4, .8); c.closePath(); c.fillStyle = C.steel; c.fill();
    c.beginPath(); c.moveTo(3.4, .45); c.quadraticCurveTo(0, -.5, -2.4, 1); c.quadraticCurveTo(0, .3, 2.4, .8); c.closePath(); c.fillStyle = C.white; c.fill();
    poly(c, [-.6, -1.2, -1, -2.4, .7, -1.35], C.steelDark); poly(c, [.8, .2, -.2, 1.5, 1.6, .5], C.steelDark); circ(c, 2.1, -.2,   .17, C.ink);
  }, rot);
}
