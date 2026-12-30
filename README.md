# Hamsterkast

Throw Hampus the hamster from Singan in Kullavik, past Särö, Kungsbacka, Åsa and Varberg, all the way to the Cape of Good Hope.
A mobile web game: plain JavaScript modules and canvas, no build step, no dependencies, no server.

**Play locally:** `python3 -m http.server` in this folder, then open http://localhost:8000

**Publish on GitHub Pages:** Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

| Where | What |
|---|---|
| `js/data.js` | All content: places, launchers, gear, goals, jokes |
| `js/economy.js` | Stats, income, buying |
| `js/galaxy.js` | The second half: South Pole to the middle of the Milky Way. Same tables as `data.js` |
| `js/costs.js`, `js/costs2.js` | Prices for Earth and the galaxy, generated |
| `js/engine.js` | Flight physics, no drawing |
| `js/render.js`, `js/world.js` | Camera, scenery, biomes |
| `js/pixel.js` | Turns the drawings into pixel art: low resolution, outlines, few colours |
| `js/gfx.js` | last step of each frame on the graphics chip (glow, colour, dithering, vignette). Falls back to a simpler version without WebGL |
| `js/art/galaxy.js` | All art for the galaxy: stops, launchers, wings, boosters, creatures |
| `js/art/scenery.js` | clouds, hill textures and grass tufts, painted once at start |
| `js/art/` | Everything drawn in code. `space.js` is all that floats high up, `power.js` has launcher effects and the power meter |
| `js/audio.js` | Synthesised sound and music |

**Changing the length or balance:** edit `js/data.js`, then
`HOURS=13 K=21 node tools/balance.mjs` (writes `js/costs.js`; for the galaxy `GALAXY=1 HOURS=11 K=15`, writes `js/costs2.js`, and `GALAXY=1` works for verify too) and `node tools/verify.mjs` (simulated players finish the whole game and report hours) `node tools/wings.mjs` (each wing must beat the one before, also for players who never touch the screen) and `node tools/feel.mjs` (bounces and luck per throw).

Fonts: Bowlby One and Jersey 10, both SIL Open Font License.
Add `?dev` to the address for a debug handle (`__g`) in the console.
