// Valley Wings — The Ring Courier, a best-flight-game entry for make.fun.
// The game itself is plain static files under game/ (one self-contained
// index.html: canvas flight over a valley, keyboard and mouse, no network).
// This program hands it in: it copies game/ and screenshots/ beside this file
// into the output directory and writes dossier.json there with the vendored
// make.fun library, so the judge reads exactly what a browser would play.
//
// Local check (MAKEFUN_OUTPUT_DIR stands in for the grader's /output):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: dossier text budget, at most 4 screenshots of 256 KiB,
// and generous file/byte/path limits for the static game tree.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Valley Wings handed in: game/, screenshots/ and dossier.json are in ' + out);
} catch (err) {
  // A refusal here means the scorer would refuse the entry too; say why and
  // fail loudly so it gets fixed before submitting, not after.
  if (err instanceof DossierError) {
    console.error('buildDossier refuses this entry: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
