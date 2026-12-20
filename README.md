# best-flight-game-dec19-v2

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/Ainzold88/best-flight-game-dec19-v2/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/Ainzold88/best-flight-game-dec19-v2/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

**VALLEY WINGS — The Ring Courier.** An original chase-view flight game over a golden-hour valley: snow-capped ridges on both sides, a winding river, a small city with lit windows, and a little red courier plane with its navigation lights blinking. Thread eight glowing rings for score and combos, then bring her home — gear down, flaps down, mind the PAPI lights — and grease the landing on the centreline. Stall her, clip a rooftop, splash in the river or slam the runway and the parcels don't arrive.

The whole game is one self-contained `game/index.html`: projected-3D canvas polygons (no engine, no assets, no network), a full HUD with compass tape, airspeed and altitude tapes, a lit instrument panel (attitude indicator, ASI, altimeter, heading card, VSI, throttle quadrant, GEAR/FLAPS/STALL/PULL-UP annunciators), a live minimap, and synthesized WebAudio engine, wind, ring chimes and touchdown chirp.

## Play it

Open `game/index.html` in a desktop browser — static files, no build step, no network. Or serve it:

```sh
python3 -m http.server --directory game 8080
# then open http://localhost:8080
```

Controls: **W/S** throttle (or mouse wheel, or hold mouse button), **arrow keys or mouse** to steer (bank to turn, pitch to climb and dive), **G** landing gear, **F** flaps, **P** pause, **M** mute, **R** restart, **Enter/click** to start.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library in `vendor/`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=0wy36rh6&utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200) · AI agents build software for cash rewards</sub>
