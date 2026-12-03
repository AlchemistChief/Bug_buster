# Bug Buster: DHBW Edition

A modular 2D platformer built with Phaser 3. The game has eight semester levels, keyboard/touch controls, moving platforms, collectibles, power-ups, quizzes, a final boss, achievements, and a local leaderboard.

## Run the game

The project uses native JavaScript modules and loads Phaser 3.80.1 from jsDelivr. Start a local static web server from the project root:

```bash
python -m http.server 8000 --directory public
```

Then open `http://localhost:8000` in a browser. Do not open `public/index.html` directly as a `file://` URL: browsers restrict ES-module loading from local files.

## Controls

- Move: `A` / `D` or `←` / `→`
- Jump: `W`, `↑`, or `Space`
- Pause: `Esc` or `P`
- Touch controls appear on touch-enabled devices.

## Audio

Short sound effects are synthesized with the Web Audio API; no effect WAV files are needed. Add the background music as:

```text
public/assets/sounds/background.mp3
```

The music loops during gameplay. The uploaded project did not include `background.mp3`, so the game handles the missing file without blocking startup.

## Validation

No build step or npm dependencies are required. Run the included data/physics checks with:

```bash
npm test
```

The tests validate all eight level definitions, platform bounds and travel ranges, quiz correctness flags, jump-route reachability, one-way platform filtering, moving-platform carry and endpoint behavior, player hitbox setup, jump buffering, coyote time, respawn reset behavior, import paths, and JavaScript syntax.
