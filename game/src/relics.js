// Relics: 12 keepsakes from the drowned lighthouse, each with a real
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
  R('keepers-ring', "Keeper's Ring", '💍', '+12 Max HP. Heal 12 now.'),
];

export const RELIC_BY_ID = Object.fromEntries(RELICS.map((r) => [r.id, r]));
