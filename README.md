# Skyswell
[MIT license](LICENSE)

A cloud surfing game in development. This milestone renders one still for visual review. The clock, distance and ghost riders are sample data. There are no controls yet.

Run `npm ci --ignore-scripts` once, then `python3 -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000 in a WebGL 2 browser. All runtime assets load locally.

The rider, scarf and board are modeled in code using Three.js (MIT). The sky is a static background generated with OpenAI ImageGen from our concept. The crowd uses tinted copies of the rendered rider.
