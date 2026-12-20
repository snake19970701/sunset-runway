# Sunset Runway

[![make.fun](https://img.shields.io/badge/make.fun-best--flight--game-ff9d5c)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Thread the rings, ride the thermals, land before dark.**

![Sunset Runway gameplay](screenshots/02-flight.jpg)

A golden-hour flight game over a sunset archipelago, built for the
[make.fun "Make the best flight game" bounty](https://make.fun/bounty/best-flight-game-20261219-1200).

Steer a little prop plane through **10 glowing rings** before night falls.
Each ring buys precious seconds and builds your combo; warm thermals lift
you and save fuel; evening birds punish careless lines. Clear all ten rings
and the runway lights up — centre the plane, descend, brake, and touch down
at dusk. Fuel, hull and the fading light are always ticking, so every run is
a small negotiation between greed and a safe landing.

## How to play

Open `game/index.html` in any modern browser — no build step, no dependencies.

| Input | Action |
| --- | --- |
| Arrow keys / WASD | Steer, climb and dive |
| Shift | Boost (burns extra fuel) |
| Space | Brake for landing |
| Drag | Steer on touch screens |
| P | Pause |
| M | Mute |
| R | Restart |

**Win:** thread 10 rings, then land centred, low and slow.
**Lose:** night falls, fuel runs dry, the hull gives out, or you overshoot the strip.

## Screenshots

![Title screen](screenshots/01-menu.jpg)
![Building a combo through the rings](screenshots/03-rings.jpg)
![Final approach to the lit runway](screenshots/04-landing.jpg)

## Build the make.fun dossier

```sh
node main.ts   # writes the dossier to /output (or $MAKEFUN_OUTPUT_DIR)
```

`main.ts` copies `game/` and `screenshots/` into the output directory and
writes `dossier.json` via the vendored `vendor/makefun-game.ts` helper from
the competition kit. A GitHub Actions workflow refreshes the vendor helper
and screenshots from the kit and verifies the build on every push.

## License

MIT — see [LICENSE](LICENSE).
