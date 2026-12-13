// Post-battle rewards: gold, a choice of 1 card from 3 (rarity-weighted,
// elites and the boss guarantee better), sometimes a potion or relic.

import { rewardPool } from './cards.js';
import { RELICS } from './relics.js';
import { POTIONS } from './potions.js';
import { gainGold, unownedRelics } from './run-state.js';

function rollRarity(rng, kind) {
  if (kind === 'boss') return 'rare';
  if (kind === 'elite') return rng.weighted([['uncommon', 55], ['rare', 45]]);
  return rng.weighted([['common', 62], ['uncommon', 30], ['rare', 8]]);
}

export function rollCardChoices(run, kind) {
  const choices = [];
  const seen = new Set();
  let guard = 0;
  while (choices.length < 3 && guard++ < 60) {
    const rarity = rollRarity(run.rng, kind);
    const card = run.rng.pick(rewardPool(rarity));
    if (seen.has(card.id)) continue;
    seen.add(card.id);
    choices.push({ id: card.id, upgraded: false });
  }
  return choices;
}

export function buildReward(run, kind) {
  const goldBase = kind === 'boss' ? 120 : kind === 'elite' ? run.rng.int(45, 70) : run.rng.int(18, 34);
  const reward = {
    kind,
    gold: gainGold(run, goldBase),
    cards: rollCardChoices(run, kind),
    potion: null,
    relic: null,
    taken: false,
  };
  if (run.rng.chance(kind === 'elite' ? 0.6 : 0.35) && run.potions.some((p) => !p)) {
    reward.potion = run.rng.pick(POTIONS).id;
  }
  if (kind === 'elite' || kind === 'boss') {
    const pool = unownedRelics(run, RELICS);
    if (pool.length) reward.relic = run.rng.pick(pool).id;
  }
  return reward;
}

export function claimRewardExtras(run, reward) {
  if (reward.potion) {
    const slot = run.potions.findIndex((p) => !p);
    if (slot >= 0) run.potions[slot] = reward.potion;
  }
  return reward.relic;
}
