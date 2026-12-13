// Events: strange rooms on the climb. Each offers two real choices
// with real consequences — cards, relics, gold, healing, or pain.

import { RELICS } from './relics.js';
import { rollCardChoices } from './rewards.js';
import { gainGold, gainRelic, healKeeper, unownedRelics } from './run-state.js';

export const EVENTS = [
  {
    id: 'drowned-library', glyph: '📚', title: 'The Drowned Library',
    text: 'Waterlogged charts drift between shelves. One page still glows with keeper-script.',
    choices: [
      { label: 'Study the glowing page', hint: 'Gain a random uncommon card' },
      { label: 'Salvage the brass fittings', hint: 'Gain 45 gold' },
    ],
    resolve(run, idx) {
      if (idx === 0) {
        const card = rollCardChoices(run, 'elite')[0];
        run.deck.push(card);
        return 'The page dissolves into memory. A new card joins your deck.';
      }
      return `You pry loose ${gainGold(run, 45)} gold of brass.`;
    },
  },
  {
    id: 'sleeping-whale', glyph: '🐳', title: 'A Sleeping Whale',
    text: 'A whale sleeps across the stair, breathing slow tides. Something glints in its barnacles.',
    choices: [
      { label: 'Take the glinting relic', hint: 'Gain a relic, lose 8 HP' },
      { label: 'Rest against its warm flank', hint: 'Heal 18 HP' },
    ],
    resolve(run, idx) {
      if (idx === 0) {
        run.hp = Math.max(1, run.hp - 8);
        const pool = unownedRelics(run, RELICS);
        if (pool.length) {
          const relic = run.rng.pick(pool);
          gainRelic(run, relic.id);
          return `It rolls in its sleep. You escape with the ${relic.name}, bruised.`;
        }
        return `It rolls in its sleep. You escape with ${gainGold(run, 40)} gold, bruised.`;
      }
      return `Warm as a hearth. You heal ${healKeeper(run, 18)} HP.`;
    },
  },
  {
    id: 'mirror-pool', glyph: '🪞', title: 'The Mirror Pool',
    text: 'Still water shows the keeper you were before the flood — younger, sharper.',
    choices: [
      { label: 'Reach in and trade memories', hint: 'Upgrade a random card' },
      { label: 'Drink deep', hint: '+6 Max HP, heal 6' },
    ],
    resolve(run, idx) {
      if (idx === 0) {
        const candidates = run.deck.filter((c) => !c.upgraded);
        if (candidates.length) {
          const card = run.rng.pick(candidates);
          card.upgraded = true;
          return 'Your reflection nods. One of your cards is sharper now.';
        }
        return `Nothing left to sharpen. You find ${gainGold(run, 30)} gold instead.`;
      }
      run.maxHp += 6;
      healKeeper(run, 6);
      return 'The water tastes of iron and resolve. +6 Max HP.';
    },
  },
  {
    id: 'ghost-keeper', glyph: '👻', title: 'The Previous Keeper',
    text: 'A translucent keeper tends a lamp that is not there. "One more floor," she says. "Always one more."',
    choices: [
      { label: 'Ask for her blessing', hint: 'Fill empty potion slots' },
      { label: 'Ask where she hid her savings', hint: 'Gain 60 gold' },
    ],
    resolve(run, idx) {
      if (idx === 0) {
        run.potions = run.potions.map((p) => p || run.rng.pick(['heal', 'blast', 'energy', 'shield', 'strength']));
        return 'Your belt feels heavier. She smiles and is gone.';
      }
      return `Behind the third step: ${gainGold(run, 60)} gold, still dry.`;
    },
  },
  {
    id: 'coral-shrine', glyph: '🪸', title: 'Coral Shrine',
    text: 'Coral has grown over an old shrine in the shape of an open hand.',
    choices: [
      { label: 'Offer blood to the reef', hint: 'Lose 10 HP, gain a rare card' },
      { label: 'Leave an offering of gold', hint: 'Pay 30 gold, heal 22 HP' },
    ],
    resolve(run, idx) {
      if (idx === 0) {
        run.hp = Math.max(1, run.hp - 10);
        const card = rollCardChoices(run, 'boss')[0];
        run.deck.push(card);
        return 'The coral hand closes — then opens on a rare card.';
      }
      if (run.gold < 30) return 'You have nothing to offer. The reef waits.';
      run.gold -= 30;
      return `The water warms around you. You heal ${healKeeper(run, 22)} HP.`;
    },
  },
];

export function rollEvent(run) {
  return run.rng.pick(EVENTS);
}
