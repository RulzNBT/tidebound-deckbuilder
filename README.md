# 🌊 TIDEBOUND — Roguelike Deckbuilder of the Sunken Lighthouse

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/RulzNBT/tidebound-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/RulzNBT/tidebound-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

Built for the [make.fun bounty: Make the best roguelike deckbuilder game](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600).

You are the keeper of a lighthouse the sea swallowed a century ago.
Pick 1 of **3 keepers** (Keeper / Diver / Warden — different HP, decks
and passives), set **Ascension 0–5**, then climb 11 branching floors —
battles, elites, rests, shops, strange events — chain your cards into
**COMBO** bursts, read every sea monster's telegraphed intent, and
relight the lamp by sinking the **Mother of the Drowned Light**, who
enrages into **PHASE 2** below half HP. Runs auto-save on the map:
**Continue** and **Daily Seed** live on the title screen.

## Play

Serve the `game/` folder with any static server and open `index.html`
in desktop Chrome. No network, no build step, no dependencies.

- **Mouse:** click cards, enemies (to target), potions, map rooms.
- **Keyboard:** `1`–`9` play cards, `Space`/`E` end turn, `D` deck, `M` mute.
- `?seed=<text>` for a deterministic run; `?scene=cover|title|map|reward`
  stages the screenshot scenes.

## What's inside

- **80 original cards** with upgrades: soak payoff, 0-cost combo
  cantrips, Block/**Thorns**, Powers/stances, gold & draw engines
- **30 foes**: 24 sea creatures + 5 elites + a summoning, telegraphing
  boss with a PHASE 2 enrage; tiered encounter pools per floor
- **3 playable keepers** with distinct decks/passives, **Ascension 0–5**
- COMBO chain: every 3rd card in a turn fires a TIDE BURST
- Soaked / Weak / Vulnerable / Strength / Block / Thorns statuses
- **30 relics** with real effects, **10 potions**, 3-slot belt, gold economy
- Branching 11-floor map, card rewards (1 of 3), rest, shop with card
  removal, **12 events**, treasure rooms
- Save-and-continue (localStorage), Daily Seed, seeded RNG (`?seed=`)
- Synthesized WebAudio sound, victory/defeat statistics

## Structure

`game/src/` — one job per file: `rng`, `heroes`, `cards`, `enemies`, `relics`,
`potions`, `map-gen`, `battle`, `run-state`, `rewards`, `events`,
`shop`, `flow`, `art`, `audio`, `render-*`, `scenes`, `main`.

`main.ts` hands the game in: copies `game/` + `screenshots/` to
`/output` and writes `dossier.json` via the kit's `buildDossier`.

MIT licensed. All names, art (inline SVG/emoji medallions) and sounds
(synthesized) are original to this entry.
