# Sunset Runway — build transcript

Competition: make.fun "Make the best flight game"
(https://make.fun/bounty/best-flight-game-20261219-1200)
Entrant: @77-snake on make.fun, snake19970701 on GitHub
Date: 2026-12-20 (Asia/Hong_Kong)

## Request

User: 用GitHub登入提交飛行遊戲，接受公開repo/transcript。
(Use GitHub login to submit a flight game; public repo and transcript accepted.)

Follow-up direction: 由零建立公開repo Sunset Runway，寫main.ts MIT transcript提交。
(Build the public repo "Sunset Runway" from scratch, write main.ts,
MIT license, transcript, and submit.)

## Design decisions

- Concept: a golden-hour flight game. Thread 10 glowing rings over a
  sunset archipelago before night falls, ride thermals to save fuel,
  dodge evening birds, then land centred, low and slow on a lit runway.
- Single self-contained `game/index.html`: canvas rendering, no
  dependencies, keyboard (arrows/WASD, Shift boost, Space brake, P pause,
  M mute, R restart) and touch-drag steering, WebAudio beeps.
- Deterministic scenery (seeded PRNG) so every pilot flies the same sunset.
- Demo scenes via `?scene=menu|flight|rings|landing` stage deterministic
  frames for the dossier screenshots.
- `main.ts` copies `game/` and `screenshots/` into the output directory
  and writes `dossier.json` with the vendored `vendor/makefun-game.ts`
  helper from the competition kit (caps: text 163840 bytes, screenshots
  max 4 x 262144 bytes, game max 993 files / 50331648 bytes).
- MIT license, README with make.fun and MIT badges, screenshots and
  controls, repo About homepage pointing at the bounty, topics
  `makefun` and `flight-game`.

## Build log

1. Created public repo `snake19970701/sunset-runway` with README and MIT.
2. Wrote `game/index.html` (menu, HUD, rings/combo, thermals, birds,
   fuel/hull/dusk timers, landing phase, win/lose screens).
3. Wrote first `main.ts` guessing a config-object `buildDossier` API.
4. Added `.github/workflows/build.yml`: download the competition kit,
   extract the vendor helper byte-for-byte, syntax-check the game script,
   capture 1280x720 screenshots in headless Chrome, convert to JPEG,
   build and verify the dossier, commit vendor + screenshots.
5. Revisions from CI failures:
   - Kit archive is tar, not zip: workflow now detects zip/tar.gz/tar.
   - `ffmpeg` is absent on the runner: screenshot conversion moved to Pillow.
   - `buildDossier` actually takes `(outputDir, caps)` and returns the
     dossier string: `main.ts` rewritten to copy game/screenshots and
     write `dossier.json` itself.
   - Demo scenes rendered a single frame and photographed blank:
     scene mode now keeps redrawing via requestAnimationFrame, and
     audio is skipped in scene mode.
6. GitHub Actions "Build dossier" succeeded; screenshots verified
   visually (menu, flight, rings, landing at 1280x720).

## Run record

- Workflow: Build dossier (.github/workflows/build.yml), ubuntu-latest,
  Node 24, headless Chrome screenshots, Pillow JPEG conversion.
- Verified locally in CI: `node --check` on the game script,
  `MAKEFUN_OUTPUT_DIR=$PWD/output node main.ts`, output tree and
  `dossier.json` printed in the workflow log.
- Final submission commit is the head of `main` at submission time.
