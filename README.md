# Hamsterkast

Throw Hampus the hamster from Singan in Kullavik, past Särö, Kungsbacka, Åsa and Varberg, all the way to the Cape of Good Hope.
A mobile web game: plain JavaScript modules and canvas, no build step, no dependencies, no server.

**Play locally:** `python3 -m http.server` in this folder, then open http://localhost:8000

**Publish on GitHub Pages:** Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

| Where | What |
|---|---|
| `js/data.js` | All content: places, launchers, gear, goals, jokes |
| `js/economy.js` | Stats, income, buying |
| `js/costs.js` | Prices, generated |
| `js/engine.js` | Flight physics, no drawing |
| `js/render.js`, `js/world.js` | Camera, scenery, biomes |
| `js/art/` | Everything drawn in code |
| `js/audio.js` | Synthesised sound and music |

**Changing the length or balance:** edit `js/data.js`, then
`HOURS=9 K=21 node tools/balance.mjs` (writes `js/costs.js`) and `node tools/verify.mjs` (simulated players finish the whole game and report hours) and `node tools/feel.mjs` (bounces and luck per throw).

Fonts: Bowlby One and Familjen Grotesk, both SIL Open Font License.
Add `?dev` to the address for a debug handle (`__g`) in the console.
