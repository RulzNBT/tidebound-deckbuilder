// The shop: a hermit crab merchant with cards, a relic, potions and
// a card-removal service, all priced in salvaged gold.

import { rewardPool } from './cards.js';
import { RELICS } from './relics.js';
import { POTIONS } from './potions.js';
import { unownedRelics } from './run-state.js';

export const REMOVE_PRICE = 60;

function priceFor(rarity, rng) {
  const base = { common: 50, uncommon: 85, rare: 150 }[rarity] || 60;
  return Math.round(base * rng.next() * 0.2 + base * 0.9);
}

export function buildShop(run) {
  const rng = run.rng;
  const discount = run.relics.includes('pearl-purse') ? 0.8 : 1;
  const cards = [];
  const seen = new Set();
  while (cards.length < 4) {
    const rarity = rng.weighted([['common', 45], ['uncommon', 40], ['rare', 15]]);
    const card = rng.pick(rewardPool(rarity));
    if (seen.has(card.id)) continue;
    seen.add(card.id);
    cards.push({ entry: { id: card.id, upgraded: rng.chance(0.15) }, price: Math.round(priceFor(rarity, rng) * discount), sold: false });
  }
  const relicPool = unownedRelics(run, RELICS);
  const relic = relicPool.length
    ? { id: rng.pick(relicPool).id, price: Math.round(rng.int(140, 190) * discount), sold: false }
    : null;
  const potions = [0, 1].map(() => ({
    id: rng.pick(POTIONS).id, price: Math.round(rng.int(35, 55) * discount), sold: false,
  }));
  return { cards, relic, potions, removed: false };
}
