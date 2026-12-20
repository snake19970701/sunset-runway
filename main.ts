// Sunset Runway — make.fun entry point.
// Copies the game and screenshots into the output directory, then writes
// dossier.json with the vendored make.fun helper. Deterministic, no network.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
cpSync("game", join(outputDir, "game"), { recursive: true });
cpSync("screenshots", join(outputDir, "screenshots"), { recursive: true });

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log("Sunset Runway dossier written to", outputDir);
