# Skyswell
[MIT license](LICENSE)

Surf a sea of clouds for 20 seconds. Hold Space, a mouse button or a touch on the game to dive downhill. Release near the bottom to launch. Hold again after the score appears to race your previous run.

## Play offline
With Node.js and npm installed, run `npm ci --ignore-scripts`, then `node test.js` and `node bundle.js`. Open the generated Skyswell.html in a WebGL 2 browser. The file includes the art and Three.js. No server is needed for play.

## Prototype scope
The board follows a sampled wave with fixed time steps. Only the previous ride is saved in memory. A local best persists where the browser allows storage. This silent control test does not include a full crowd, AI rival or second-screen scores.

The rider, scarf and board are modeled in code using Three.js (MIT). The sky is a static background generated with OpenAI ImageGen from our concept.
