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

  {
    id: 'tide-altar', glyph: '🌊', title: 'The Tide Altar',
    text: 'An altar of black stone hums when the waves hit the tower.',
    choices: [
      { label: 'Pray to the tide', hint: 'Gain a random relic, lose 6 HP' },
      { label: 'Take the offerings', hint: 'Gain 55 gold' },
    ],
    resolve(run, idx) {
      if (idx === 0) {
        run.hp = Math.max(1, run.hp - 6);
        const pool = unownedRelics(run, RELICS);
        if (pool.length) { const r = run.rng.pick(pool); gainRelic(run, r.id); return `The tide answers with the ${r.name}.`; }
        return `The tide answers with ${gainGold(run, 50)} gold.`;
      }
      return `Old coins, still bright: ${gainGold(run, 55)} gold.`;
    },
  },
  {
    id: 'flooded-vault', glyph: '🏦', title: 'The Flooded Vault',
    text: 'A vault door hangs open. Something inside is still counting.',
    choices: [
      { label: 'Grab and run', hint: 'Gain 80 gold, lose 10 HP' },
      { label: 'Read the ledger', hint: 'Upgrade 2 random cards' },
    ],
    resolve(run, idx) {
      if (idx === 0) { run.hp = Math.max(1, run.hp - 10); return `You escape with ${gainGold(run, 80)} gold and a limp.`; }
      let n = 0;
      for (const c of run.deck) { if (!c.upgraded && n < 2) { c.upgraded = true; n++; } }
      return n ? 'The ledger teaches your hands new tricks. Cards upgraded.' : `Nothing to learn. You take ${gainGold(run, 35)} gold.`;
    },
  },
  {
    id: 'siren-choir', glyph: '🎶', title: 'The Siren Choir',
    text: 'Three sirens harmonize on a drowned balcony. They invite you to sing.',
    choices: [
      { label: 'Sing with them', hint: 'Gain a rare card, lose 8 HP' },
      { label: 'Cover your ears', hint: 'Heal 14 HP' },
    ],
    resolve(run, idx) {
      if (idx === 0) { run.hp = Math.max(1, run.hp - 8); run.deck.push(rollCardChoices(run, 'boss')[0]); return 'Your voice cracks. Theirs does not. A rare card is yours.'; }
      return `Silence, blessed silence. You heal ${healKeeper(run, 14)} HP.`;
    },
  },
  {
    id: 'wrecked-ship', glyph: '🚢', title: 'The Wrecked Ship',
    text: 'A ship rests inside the tower, impossibly, sails still set.',
    choices: [
      { label: 'Search the captain cabin', hint: 'Gain a relic or 60 gold' },
      { label: 'Strip the sails', hint: 'Heal 20 HP, gain 30 gold' },
    ],
    resolve(run, idx) {
      if (idx === 0) {
        const pool = unownedRelics(run, RELICS);
        if (pool.length) { const r = run.rng.pick(pool); gainRelic(run, r.id); return `In a dry drawer: the ${r.name}.`; }
        return `In a dry drawer: ${gainGold(run, 60)} gold.`;
      }
      healKeeper(run, 20);
      return `Warm canvas, dry rest, and ${gainGold(run, 30)} gold of fittings.`;
    },
  },
  {
    id: 'pearl-oyster', glyph: '🦪', title: 'The Giant Oyster',
    text: 'An oyster the size of a door breathes slowly. Inside, a pearl like a moon.',
    choices: [
      { label: 'Reach for the pearl', hint: 'Gain 70 gold, lose 12 HP' },
      { label: 'Leave it be', hint: '+8 Max HP' },
    ],
    resolve(run, idx) {
      if (idx === 0) { run.hp = Math.max(1, run.hp - 12); return `It snaps shut on your arm — but the pearl is worth ${gainGold(run, 70)} gold.`; }
      run.maxHp += 8; healKeeper(run, 8);
      return 'Some treasures are better left sleeping. +8 Max HP.';
    },
  },
  {
    id: 'storm-spirit', glyph: '⛈️', title: 'The Storm Spirit',
    text: 'Lightning walks the stair in the shape of a keeper.',
    choices: [
      { label: 'Accept its spark', hint: 'Fill potion belt, gain a card' },
      { label: 'Ground the lightning', hint: 'Gain 50 gold, heal 10 HP' },
    ],
    resolve(run, idx) {
      if (idx === 0) {
        run.potions = run.potions.map((p) => p || run.rng.pick(['thorn', 'vuln', 'soak', 'focus', 'rage']));
        run.deck.push(rollCardChoices(run, 'elite')[0]);
        return 'Your hair stands on end. Your belt is full.';
      }
      healKeeper(run, 10);
      return `The charge drains into the sea. ${gainGold(run, 50)} gold of fused sand remains.`;
    },
  },
  {
    id: 'keeper-graves', glyph: '🪦', title: 'The Keeper Graves',
    text: 'Eleven small graves, one per floor. The twelfth plot is empty.',
    choices: [
      { label: 'Read every name', hint: 'Upgrade a card, heal 12 HP' },
      { label: 'Dig where X marks', hint: 'Gain 65 gold, lose 8 HP' },
    ],
    resolve(run, idx) {
      if (idx === 0) {
        const c = run.deck.find((x) => !x.upgraded);
        if (c) c.upgraded = true;
        healKeeper(run, 12);
        return 'You will not be the twelfth. Not today.';
      }
      run.hp = Math.max(1, run.hp - 8);
      return `A keeper savings jar: ${gainGold(run, 65)} gold. The graves disapprove.`;
    },
  },
];

export function rollEvent(run) {
  return run.rng.pick(EVENTS);
}
