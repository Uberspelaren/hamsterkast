# Art contract (Hamsterkast)
Mobile web game, plain ES modules, Canvas 2D, no dependencies, no images. Style: flat mid-century Scandinavian travel poster.
Bold simple silhouettes, 2-3 tones per surface, light from upper left (right sides darker), NO outlines, no gradients unless for glow, confident detail
where it makes a place recognisable. Warm, funny, handmade. Import helpers and colours from `./kit.js` (read it first; do not edit it). You may use extra colours that sit well with it.

Coordinates: 1 = 1 world unit. Ground y=0, up is NEGATIVE y, origin at the horizontal centre of the base. The caller has already scaled the context.
A person is about 2.6 units tall. The hamster hero is about 2 units across. Always leave the ctx state as you found it (save/restore if you transform or set alpha/clip).
Never use shadowBlur or filter (slow on phones). Functions must be deterministic (no Math.random). Things are viewed from 12px to 300px wide, so silhouettes first.

## Landmark files (sweden.js, europe.js, africa.js)
`export default { [landmarkId]: { w, h, draw(ctx), live?(ctx,t) }, ... }`
- w,h: bounding box in units (everything must be drawn inside x in [-w/2,w/2], y in [-h,+1]); w 24-60, h 12-45. The box is cached to a bitmap.
- draw: the static scene: the hero building/feature plus a few supporting bits (trees, people, boats). Transparent background; no sky, no ground plane (the game draws ground), though small base shapes (water strip, rock, plaza) up to y=+1 are fine.
- live (optional, cheap, few shapes): animation drawn on top each frame, t in seconds (flag, smoke, light sweep, waves).
See `LANDMARKS` in js/data.js for ids, names, jokes.

Verify visually: write a small contact-sheet html in /home/user/scratch-<yourfile>/ and screenshot with google-chrome headless
(`google-chrome --headless=new --no-sandbox --screenshot=out.png --window-size=1600,1200 --allow-file-access-from-files file.html`; modules need http, so run `python3 -m http.server <port>` from the game dir's parent and stop it by pid after),
then look at the PNG with Read and improve what is weak. Do at least two improvement passes. Test at small size too. Only edit your own file(s). Do not run git. Do not spawn further agents.
