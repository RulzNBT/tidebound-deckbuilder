// Run state: one climb of the sunken lighthouse. Holds the keeper's
// HP, gold, deck, relics, potion belt and statistics across rooms.

import { makeRng } from './rng.js';
import { starterDeck } from './cards.js';
import { generateMap } from './map-gen.js';

export function createRun(seed) {
  const rng = makeRng(seed);
  return {
    seed,
    rng,
    hp: 72,
    maxHp: 72,
    gold: 60,
    deck: starterDeck(),
    relics: [],
    potions: ['heal', 'blast', null],
    map: generateMap(rng),
    currentNodeId: null,
    floor: 0,
    screen: 'title', // title | map | battle | reward | rest | shop | event | treasure | end
    battle: null,
    pendingReward: null,
    shopStock: null,
    eventState: null,
    message: '',
    stats: {
      battlesWon: 0, elitesWon: 0, cardsPlayed: 0,
      bestCombo: 0, goldEarned: 0, floorsClimbed: 0, result: null,
    },
  };
}

export function gainGold(run, amount) {
  const total = run.relics.includes('golden-compass')
    ? Math.round(amount * 1.25) : amount;
  run.gold += total;
  run.stats.goldEarned += total;
  return total;
}

export function gainRelic(run, relicId) {
  if (run.relics.includes(relicId)) return false;
  run.relics.push(relicId);
  if (relicId === 'keepers-ring') {
    run.maxHp += 12;
    run.hp = Math.min(run.maxHp, run.hp + 12);
  }
  return true;
}

export function unownedRelics(run, allRelics) {
  return allRelics.filter((r) => !run.relics.includes(r.id));
}

export function healKeeper(run, amount) {
  const before = run.hp;
  run.hp = Math.min(run.maxHp, run.hp + amount);
  return run.hp - before;
}
