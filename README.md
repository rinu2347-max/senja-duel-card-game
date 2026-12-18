# Senja Duel — Lanterns & Ledgers

Entry for the make.fun bounty **best-card-game-20261218-0000**
("Make the best card game", $100 USDC, 50 places paid, ends
2026-12-19 00:00 UTC).

An original, complete card battler that plays **offline in a desktop
browser** from static files — no network request, no account, no build
step. You are **Rani, the lantern keeper**, duelling **Pak Bram**, keeper
of the dusk inn, across a green felt table lit by hanging lanterns.
First hero to fall from 30 ♥ loses the house.

![Senja Duel title screen](screenshots/1-title.jpg)

## Play

- Open `game/index.html` in desktop Chrome (works from `file://`, fully
  offline), or serve the repo: `node serve.ts` then open
  http://localhost:8080
- Pick a difficulty on the title screen — ☕ Santai (Bram 26 ♥, gentler
  play), 🏮 Normal (30 ♥), 🔥 Sengit (34 ♥, sharpest play) — then
  **Sit at the Table**.

### Rules

- Each round your **embers ◆** refill and grow by 1 (max 8); you draw a
  card, play any cards you can afford, then attack, then **End Turn**.
- Creatures go on your **bench** (max 4). A new creature rests until next
  round unless it has **Rush**. Click a green-glowing creature, then its
  target: an enemy creature or Pak Bram himself. Combat is simultaneous —
  the defender hits back.
- **Keywords:** **Guard** must be attacked first · **Rush** attacks at
  once · **Siphon** heals your hero for the damage dealt · **Splash**
  also singes the target's neighbours for 1 · **Aegis** shrugs off the
  first damage it takes.
- **Spells** (violet) deal damage, heal, buff +2/+2, draw cards, rain
  chili on the whole enemy bench, or grant armor that soaks damage
  before ♥. Targeted spells ask you to click a glowing target.
- Hand limit 8; a dry deck deals growing **fatigue** damage each draw,
  so every duel ends. Win/loss screens report rounds, damage dealt,
  cards played and foes felled, with Rematch and a running score.
- Pak Bram is a real AI opponent: he plays his biggest affordable
  creatures, answers threats with removal and board wipes, heals and
  armors when low, buffs his Guard, trades up, respects your Guard, and
  takes lethal the moment it is offered.

### Controls

Mouse for everything; keyboard too: `1`–`8` play a hand card, `Enter`
end turn, `Esc` cancel targeting, `H` help, `M` mute. Sound effects are
synthesized with WebAudio — there are no audio or image files at all;
every lantern, card and portrait is original CSS/DOM art.

## Hand in / test

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/game, out/screenshots, out/dossier.json
```

`main.ts` (Node 22+) copies `game/` and `screenshots/` to the output
folder and writes `dossier.json` with the vendored
`vendor/makefun-game.ts` library, copied unchanged from the official
make.fun kit.

Screenshots in `screenshots/` are real headless-Chrome renders of the
game's own code (title, a mid-duel table with both benches and hands,
win screen, loss screen), captured via the game's `?shot=title|table|win|lose`
states. The game was also play-tested end to end by an automated driver
clicking real cards and targets through a full 19-round duel to a
decided result, with zero console errors and zero network requests.

## Troubleshooting

- **A card is greyed out** — it costs more embers than you have, or your
  bench is full (4 creatures). Trade something off or end the turn.
- **A creature won't attack** — it just arrived (only Rush attacks at
  once) or it already attacked this round; ready creatures glow green.
- **Can't hit Pak Bram** — an enemy **Guard** is standing in the way;
  remove it first. The hint line above your hand always says what the
  game is waiting for.
- **No sound** — browsers unlock audio after the first click; press `M`
  to toggle. Sound is decoration only, never required.
- **Blank page** — use a current desktop Chrome/Edge/Firefox and open
  `game/index.html` itself, not the repo root; or run `node serve.ts`.
  Nothing needs installing and nothing phones home.
- **`node main.ts` refuses the dossier** — it prints the file and cap it
  broke (screenshot count/size, game tree size); fix that file and rerun.
  Outside the grader, set `MAKEFUN_OUTPUT_DIR` to a writable folder.

## License

MIT (see `LICENSE`), an OSI-approved license.

[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/rinu2347-max/senja-duel-card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/rinu2347-max/senja-duel-card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
