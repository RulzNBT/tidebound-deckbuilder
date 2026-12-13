// Relics: 30 keepsakes from the drowned lighthouse, each with a real
// mechanical effect checked by battle.js / run-state.js hooks.

const R = (id, name, glyph, text) => ({ id, name, glyph, text });

export const RELICS = [
  R('brass-key', 'Brass Keeper Key', '🗝️', 'Start each battle with 6 Block.'),
  R('storm-lantern', 'Storm Lantern', '🏮', 'Combo bonus deals +4 damage.'),
  R('tide-pearl', 'Tide Pearl', '🦪', 'Draw 1 extra card on turn 1.'),
  R('coral-heart', 'Coral Heart', '🪸', 'Heal 4 HP after every battle.'),
  R('golden-compass', 'Golden Compass', '🧭', 'Gain 25% more gold.'),
  R('iron-anchor', 'Iron Anchor', '⚓', 'Enemies start each battle with 1 Weak.'),
  R('sailcloth', 'Sailcloth Cloak', '⛵', 'Block no longer expires at turn start (keeps half).'),
  R('echo-shell', 'Echo Shell', '🐚', 'Every 5th card each battle costs 0.'),
  R('moon-chart', 'Moon Chart', '🌙', 'Rest sites also upgrade a card.'),
  R('kraken-tooth', 'Kraken Tooth', '🦷', 'Attacks deal +2 damage.'),
  R('bottled-storm', 'Bottled Storm', '🍾', 'Start each battle with a random potion.'),

  R('kelp-mantle', 'Kelp Mantle', '🌿', 'Start each battle with 4 more Block.'),
  R('ember-lens', 'Ember Lens', '🔍', 'Combo bonus deals +3 more damage.'),
  R('deep-pearl', 'Deep Pearl', '⚪', 'Gain 1 extra Energy on turn 1.'),
  R('salt-heart', 'Salt Heart', '🧂', 'Heal 6 HP after every battle.'),
  R('gilded-abacus', 'Gilded Abacus', '🧮', 'Gain 25% more gold (stacks).'),
  R('rusty-bell', 'Rusty Bell', '🔔', 'Enemies start each battle Vulnerable 1.'),
  R('fog-cloak', 'Fog Cloak', '🌫️', 'Gain 3 Block at the start of each turn.'),
  R('echo-conch', 'Echo Conch', '🐚', 'Every 4th card each battle costs 0.'),
  R('star-chart', 'Star Chart', '⭐', 'Resting heals 10 extra HP.'),
  R('leviathan-fang', 'Leviathan Fang', '🦷', 'Attacks deal +3 damage.'),
  R('bottled-gale', 'Bottled Gale', '🌬️', 'Start each battle with a random potion.'),
  R('whale-rib', 'Whale Rib', '🦴', '+18 Max HP. Heal 18 now.'),
  R('thorn-coral', 'Thorn Coral', '🪸', 'Start each battle with 3 Thorns.'),
  R('keeper-boots', "Keeper's Boots", '🥾', '+1 Energy every turn.'),
  R('drowned-crown', 'Drowned Crown', '👑', '+2 Strength in elite and boss battles.'),
  R('pearl-purse', 'Pearl Purse', '👛', 'Shop prices are 20% lower.'),
  R('lantern-oil', 'Lantern Oil', '🛢️', 'Potions are 50% stronger.'),
  R('barnacle-crown', 'Barnacle Crown', '👑', 'Cards that gain Block gain +3 more.'),
  R('keepers-ring', "Keeper's Ring", '💍', '+12 Max HP. Heal 12 now.'),
];

export const RELIC_BY_ID = Object.fromEntries(RELICS.map((r) => [r.id, r]));
