// Run flow: what happens when the keeper enters a room, wins a
// battle, rests, shops or answers an event. Pure state transitions;
// main.js renders after each one.

import { createBattle } from './battle.js';
import { encounterFor } from './enemies.js';
import { buildReward, claimRewardExtras } from './rewards.js';
import { rollEvent } from './events.js';
import { buildShop, REMOVE_PRICE } from './shop.js';
import { RELICS } from './relics.js';
import { gainGold, gainRelic, healKeeper, unownedRelics } from './run-state.js';

export function enterNode(run, node) {
  node.visited = true;
  run.currentNodeId = node.id;
  run.floor = node.floor;
  run.stats.floorsClimbed = Math.max(run.stats.floorsClimbed, node.floor);
  run.message = '';
  switch (node.kind) {
    case 'battle':
    case 'elite':
    case 'boss': {
      const group = encounterFor(run.rng, node.floor, node.kind);
      run.battle = createBattle(run, group, node.kind);
      run.screen = 'battle';
      break;
    }
    case 'rest': run.screen = 'rest'; break;
    case 'shop': run.shopStock = buildShop(run); run.screen = 'shop'; break;
    case 'event':
      run.eventState = { event: rollEvent(run), result: null };
      run.screen = 'event';
      break;
    case 'treasure': {
      const pool = unownedRelics(run, RELICS);
      run.pendingRelic = pool.length ? run.rng.pick(pool).id : null;
      if (!run.pendingRelic) {
        gainGold(run, 80);
        run.message = 'The chest held 80 gold.';
        run.screen = 'map';
      } else run.screen = 'treasure';
      break;
    }
    default: run.screen = 'map';
  }
}

export function afterBattle(run) {
  const battle = run.battle;
  if (battle.over === 'lost') {
    run.stats.result = 'lost';
    run.screen = 'end';
    return 'lost';
  }
  if (battle.kind === 'elite') run.stats.elitesWon += 1;
  run.pendingReward = buildReward(run, battle.kind);
  run.screen = 'reward';
  return 'won';
}

export function takeRewardCard(run, index) {
  const reward = run.pendingReward;
  if (index >= 0 && reward.cards[index]) run.deck.push(reward.cards[index]);
  const relicId = claimRewardExtras(run, reward);
  if (relicId) gainRelic(run, relicId);
  run.pendingReward = null;
  if (reward.kind === 'boss') {
    run.stats.result = 'won';
    run.screen = 'end';
  } else {
    run.screen = 'map';
  }
}

export function restHeal(run) {
  healKeeper(run, Math.round(run.maxHp * 0.3) + (run.relics.includes('star-chart') ? 10 : 0));
  if (run.relics.includes('moon-chart')) upgradeRandomCard(run);
  run.screen = 'map';
  run.message = 'You rest by the lantern fire.';
}

export function upgradeRandomCard(run) {
  const candidates = run.deck.filter((c) => !c.upgraded);
  if (!candidates.length) return null;
  const card = run.rng.pick(candidates);
  card.upgraded = true;
  return card;
}

export function restUpgrade(run) {
  const card = upgradeRandomCard(run);
  run.screen = 'map';
  run.message = card ? 'A card in your deck gleams sharper now.' : 'Every card is already upgraded.';
}

export function shopBuyCard(run, index) {
  const item = run.shopStock.cards[index];
  if (!item || item.sold || run.gold < item.price) return false;
  run.gold -= item.price;
  item.sold = true;
  run.deck.push(item.entry);
  return true;
}

export function shopBuyRelic(run) {
  const item = run.shopStock.relic;
  if (!item || item.sold || run.gold < item.price) return false;
  run.gold -= item.price;
  item.sold = true;
  gainRelic(run, item.id);
  return true;
}

export function shopBuyPotion(run, index) {
  const item = run.shopStock.potions[index];
  const slot = run.potions.findIndex((p) => !p);
  if (!item || item.sold || run.gold < item.price || slot < 0) return false;
  run.gold -= item.price;
  item.sold = true;
  run.potions[slot] = item.id;
  return true;
}

export function shopRemoveCard(run) {
  if (run.shopStock.removed || run.gold < REMOVE_PRICE || run.deck.length <= 5) return false;
  run.gold -= REMOVE_PRICE;
  run.shopStock.removed = true;
  // Remove the weakest starter card first — the usual deckbuilding goal.
  const idx = run.deck.findIndex((c) => !c.upgraded);
  run.deck.splice(idx >= 0 ? idx : 0, 1);
  return true;
}

export function chooseEvent(run, index) {
  run.eventState.result = run.eventState.event.resolve(run, index);
}

export function takeTreasure(run) {
  if (run.pendingRelic) gainRelic(run, run.pendingRelic);
  run.pendingRelic = null;
  run.screen = 'map';
}
