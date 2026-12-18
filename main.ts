// Senja Duel — hand-in program for the make.fun "best card game" bounty
// (best-card-game-20261218-0000). Node 22+, standard library only.
//
// The game itself is the static site under game/ (game/index.html plays
// offline in desktop Chrome, no network requests, no build step). This
// program copies game/ and screenshots/ beside this file into the output
// directory (/output in the grader, $MAKEFUN_OUTPUT_DIR elsewhere) and
// writes dossier.json there with the vendored make.fun library, copied
// unchanged from the official kit into vendor/makefun-game.ts.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && ls out
// Play locally:
//   node serve.ts        # then open http://localhost:8080

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

console.log('Packing Senja Duel — Lanterns & Ledgers for make.fun');
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps, as in the kit starter: at most 4 screenshots of at
// most 256 KiB each, a bounded game tree, and a bounded dossier text.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`Wrote ${join(out, 'dossier.json')} plus game/ and screenshots/.`);
} catch (err) {
  if (err instanceof DossierError) {
    // The grader keeps a run's output from the entrant, so this local run
    // is where a refusal must be read and fixed before submitting.
    console.error(`dossier refused: ${err.message}`);
    console.error('Fix the named file (count, size, or path) and run again.');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
