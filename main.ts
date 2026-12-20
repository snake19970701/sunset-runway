// Sunset Runway — make.fun entry point.
// Builds the dossier: copies the game and its screenshots into the output
// directory and writes dossier.json via the vendored make.fun helper.
import { buildDossier } from "./vendor/makefun-game.ts";

await buildDossier({
  title: "Sunset Runway",
  tagline: "Thread the rings, ride the thermals, land before dark.",
  description:
    "A golden-hour flight game over a sunset archipelago. " +
    "Steer a little prop plane through 10 glowing rings before night falls: " +
    "each ring buys precious seconds and builds your combo, warm thermals lift " +
    "you and save fuel, and evening birds punish careless lines. Clear all ten " +
    "rings and the runway lights up — centre the plane, descend, brake, and " +
    "touch down at dusk. Fuel, hull and the fading light are always ticking, " +
    "so every run is a small negotiation between greed and a safe landing.",
  instructions:
    "Click Take off (or press Enter). Thread 10 rings before the dusk timer " +
    "runs out, then land: stay centred, descend low, and hold Space to brake " +
    "below landing speed. Avoid birds and the sea, ride thermals to save fuel.",
  controls: [
    { input: "Arrow keys / WASD", action: "Steer, climb and dive" },
    { input: "Shift", action: "Boost (burns extra fuel)" },
    { input: "Space", action: "Brake for landing" },
    { input: "Drag", action: "Steer on touch screens" },
    { input: "P", action: "Pause" },
    { input: "M", action: "Mute" },
    { input: "R", action: "Restart" },
  ],
  entry: "game/index.html",
  outputDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  copy: [
    { from: "game", to: "game" },
    { from: "screenshots", to: "screenshots" },
  ],
  screenshots: [
    { path: "screenshots/01-menu.jpg", caption: "Title screen over the sunset archipelago" },
    { path: "screenshots/02-flight.jpg", caption: "Chasing the next ring at golden hour" },
    { path: "screenshots/03-rings.jpg", caption: "Combo building through the glowing rings" },
    { path: "screenshots/04-landing.jpg", caption: "Final approach to the lit runway" },
  ],
});
