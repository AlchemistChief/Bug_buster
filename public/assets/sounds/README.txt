Background music asset
======================

Place the background music file in this folder and name it exactly:

    background.mp3

The game loads it from assets/sounds/background.mp3 and loops it during gameplay.
All short sound effects (jump, collect, power-up, hit, boss stomp, success)
are generated in code with the Web Audio API; no separate effect files are needed.

The original uploaded ZIP did not contain background.mp3, so this is a documented
asset location rather than a bundled audio track. The game continues normally
when the file is absent.
