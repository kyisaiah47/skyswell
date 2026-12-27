# Skyswell
[MIT license](LICENSE)

[Play the first race on staging](https://skyswell-staging.kyisaiah47.workers.dev/)

Beat Maya to 1,000 metres. Hold Space or press the game to dive. Release over gold to fly. Wait for the descent before pressing again. Catch the downhill face for a boost. Press again after the result for a rematch.

## Local checks and offline play
Run `npm ci --ignore-scripts`, `node test.js` and `node bundle.js`. Open Skyswell.html in a WebGL 2 browser. The file includes the art and Three.js. No server is needed for play.

## Preview scope
Both riders use the same fixed-step simulation. Maya follows scripted timings. Position on screen is compressed to keep her in view. The progress bars show actual distance. The course is fixed so a rematch is fair. This silent test excludes the event leaderboard, learning rival and crowd.

Three.js (MIT) renders poses from original geometry. Canvas composites them with a static sky asset generated from our concept using OpenAI ImageGen, rolling terrain and moving cloud layers.
