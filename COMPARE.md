# Skyswell first race review

Reviewed five ranked entries from the 2023, 2024 and 2025 editions of js13kGames. Each column links to the event write-up. Opened all five browser demos to their live canvas and inspected the linked source and README. No embedded videos found on the entry pages. Kept audio silent and did not complete the reference games. Rankings are evidence of placement, not reasons for winning.

| Question | [Drive](https://js13kgames.com/2024/games/dr1v3n-wild) | [Triska](https://js13kgames.com/2025/games/triska-the-ninja-cat) | [Bubble](https://js13kgames.com/2024/games/bubble-burst) | [Knight](https://js13kgames.com/2023/games/knight-dreams) | [Non-Mewtonian](https://js13kgames.com/2025/games/non-mewtonian-cat) | Skyswell after revision |
|---|---|---|---|---|---|---|
| Problem and user | Short arcade race | Swing to exit | Protect bubble | Runner survival | Solve spatial puzzle | Equal on immediate goal. Beat Maya over 1 km |
| Idea | Reach garden | Grapple dots | Balance pressure | Run and fight | Change shape | Behind on novelty. Surfing needs the crowd payoff |
| Build | [Clock](https://github.com/KilledByAPixel/Drive13K/blob/HEAD/code/game.js) | [Swing](https://github.com/johnedvard/js13kgames2025/blob/HEAD/src/Player.ts) | [Collisions](https://github.com/johnedvard/js13kgames2024/blob/HEAD/src/main.ts) | [Jump](https://github.com/jani-nykanen/knight-dreams/blob/HEAD/src/game/player.ts) | [Undo](https://github.com/rottencandy/js13k2025/blob/HEAD/src/player.ts) | Behind on size. A self-contained browser file with baked poses |
| Working scope | Ten stages described | Multiple levels | Obstacle levels | Endless run | Puzzle series | Behind on range. One complete race and rematch |
| Hard part | Deadline extension | Swing speed | Pressure vs contact | Ledge timing | Reversible movement | Equal on visible timing. Shared physics and changing takeoff windows |
| Proof | 8th overall | 4th | 9th | 9th | 7th | Behind. Automated checks only, no crowd trial |
| Ease | Road arrows | Single hold | Hold and release | Jump and attack | Move and undo | Equal on input count with Triska and Bubble. First-time human ease unknown |
| Demo | Animated road | Two canvases | Three canvases | 192×144 canvas | Title screen | Equal on direct browser access. No edited video yet |
| Write-up | Stage goal | Optional clovers | Pressure rule | Runner premise | Undo keys | Behind. Short README only |
| JetBrains use | Unverified | Unverified | Unverified | Unverified | Unverified | Behind contest target. Editor setup alone is insufficient |
| Design | Depth cues | Clear anchors | Pressure limit | Pixel contrast | Strong silhouette | Improved to equal on cues. Gold track, moving layers and visible opponent |
| Impact | Records | Collectibles | Risk | Survival | Retry | Behind on repeat play. Rematch only |
| Quality of idea | Staged challenge | Optional targets | Overfill hazard | Mixed actions | Puzzle depth | Behind. Race now requires timing but spans one course |
| Presentation | Moving title | Control text | Control text | Play link | Title and keys | Behind overall. Clear opening, no film |

## Fixes in priority order

1. Design and impact. The old idle run scored 1,150 m. A tap now stalls and loses. Holding forever also loses. Eight uneven valleys replace the repeating hill. Landing on a descent preserves speed. Mist, distant hills and sky move at separate rates.
2. Idea and readability. The previous first run was empty. Both riders now start together. Progress bars show the real gap even when the camera compresses it. First review caught feedback covering Maya's name. Moved it left and reran the race.
3. Evidence and presentation. Still need human timing feedback, physical touch checks and real JetBrains work. No numerical judging weights assumed. Hold further scope for approval.

None of these five opening demos showed a paired cloud race with a scripted rider using the same launch rules. Avoid copying their characters, courses, code or branding. Do not import multi-key combat, tiny targets or long level sets into a booth test.

## Retest
An early scripted browser run lost at 942 m. Long frames could skip a cue. Capped time advanced per frame and gave Maya a second missed launch. The next browser run sampled visible cues about every 140 ms and won in 1,640 simulation steps with seven launches and six clean landings. Maya reached 851 m. This is a scripted check, not human validation. On very slow devices the simulation may run slower than real time. A single click on the preceding tuning pass stopped at 3 m. The final automated idle test covers a 67 ms tap, a constant hold, no input and 200 input patterns.
