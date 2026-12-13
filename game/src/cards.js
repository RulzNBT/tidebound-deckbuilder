// The card pool: 36 original cards for the lighthouse keeper's deck.
// Each card is plain data; battle.js interprets the effect fields.
//   dmg/hits   attack damage per hit      block   shield gained
//   draw       cards drawn                energy  energy refunded
//   weak/vuln/soaked  status applied      strength permanent attack bonus
//   heal       hit points restored        all     hits every enemy
//   exhaust    leaves the deck this fight power   sets a lasting stance
// Upgrade numbers live in `up`; an upgraded copy merges them over the base.

const C = (id, name, cost, type, rarity, glyph, text, fx, up) =>
  ({ id, name, cost, type, rarity, glyph, text, fx, up });

export const CARDS = [
  // ---- starter kit ----
  C('harpoon', 'Harpoon Jab', 1, 'Attack', 'starter', '🔱', 'Deal 7 damage.', { dmg: 7 }, { dmg: 10, text: 'Deal 10 damage.' }),
  C('lantern-guard', 'Lantern Guard', 1, 'Skill', 'starter', '🏮', 'Gain 6 Block.', { block: 6 }, { block: 9, text: 'Gain 9 Block.' }),
  C('tide-slap', 'Tide Slap', 0, 'Attack', 'starter', '🌊', 'Deal 4 damage. Apply 1 Soaked.', { dmg: 4, soaked: 1 }, { dmg: 6, soaked: 2, text: 'Deal 6 damage. Apply 2 Soaked.' }),
  // ---- common attacks ----
  C('coral-blade', 'Coral Blade', 1, 'Attack', 'common', '🪸', 'Deal 9 damage.', { dmg: 9 }, { dmg: 13, text: 'Deal 13 damage.' }),
  C('double-gale', 'Double Gale', 1, 'Attack', 'common', '🌬️', 'Deal 4 damage twice.', { dmg: 4, hits: 2 }, { dmg: 6, text: 'Deal 6 damage twice.' }),
  C('anchor-drop', 'Anchor Drop', 2, 'Attack', 'common', '⚓', 'Deal 14 damage. Apply 1 Weak.', { dmg: 14, weak: 1 }, { dmg: 18, weak: 2, text: 'Deal 18 damage. Apply 2 Weak.' }),
  C('brine-lash', 'Brine Lash', 1, 'Attack', 'common', '💦', 'Deal 6 damage. Apply 2 Soaked.', { dmg: 6, soaked: 2 }, { dmg: 8, soaked: 3, text: 'Deal 8 damage. Apply 3 Soaked.' }),
  C('gull-strike', 'Gull Strike', 0, 'Attack', 'common', '🕊️', 'Deal 5 damage. Draw 1 card.', { dmg: 5, draw: 1 }, { dmg: 7, text: 'Deal 7 damage. Draw 1 card.' }),
  C('shell-cracker', 'Shell Cracker', 1, 'Attack', 'common', '🐚', 'Deal 8 damage. Apply 1 Vulnerable.', { dmg: 8, vuln: 1 }, { dmg: 11, vuln: 2, text: 'Deal 11 damage. Apply 2 Vulnerable.' }),
  C('net-cast', 'Net Cast', 1, 'Attack', 'common', '🕸️', 'Deal 5 damage to ALL enemies. Apply 1 Weak to all.', { dmg: 5, all: true, weak: 1 }, { dmg: 8, text: 'Deal 8 damage to ALL enemies. Apply 1 Weak to all.' }),
  // ---- common skills ----
  C('reef-wall', 'Reef Wall', 1, 'Skill', 'common', '🧱', 'Gain 8 Block.', { block: 8 }, { block: 12, text: 'Gain 12 Block.' }),
  C('chart-course', 'Chart a Course', 0, 'Skill', 'common', '🧭', 'Draw 2 cards.', { draw: 2 }, { draw: 3, text: 'Draw 3 cards.' }),
  C('oil-the-lamp', 'Oil the Lamp', 0, 'Skill', 'common', '🪔', 'Gain 1 Energy. Draw 1 card.', { energy: 1, draw: 1 }, { energy: 2, text: 'Gain 2 Energy. Draw 1 card.' }),
  C('salt-ward', 'Salt Ward', 1, 'Skill', 'common', '🧂', 'Gain 5 Block. Apply 2 Weak.', { block: 5, weak: 2 }, { block: 8, weak: 3, text: 'Gain 8 Block. Apply 3 Weak.' }),
  C('second-wind', 'Second Wind', 1, 'Skill', 'common', '🍃', 'Heal 5 HP. Draw 1 card.', { heal: 5, draw: 1 }, { heal: 9, text: 'Heal 9 HP. Draw 1 card.' }),
  C('fog-bell', 'Fog Bell', 1, 'Skill', 'common', '🔔', 'Apply 2 Weak and 2 Soaked.', { weak: 2, soaked: 2 }, { weak: 3, soaked: 3, text: 'Apply 3 Weak and 3 Soaked.' }),
  // ---- uncommon ----
  C('kraken-grip', 'Kraken Grip', 2, 'Attack', 'uncommon', '🦑', 'Deal 8 damage 3 times.', { dmg: 8, hits: 3 }, { dmg: 11, text: 'Deal 11 damage 3 times.' }),
  C('riptide', 'Riptide', 1, 'Attack', 'uncommon', '🌀', 'Deal 6 damage. +4 per Soaked on target.', { dmg: 6, soakedBonus: 4 }, { dmg: 9, soakedBonus: 6, text: 'Deal 9 damage. +6 per Soaked on target.' }),
  C('beacon-beam', 'Beacon Beam', 2, 'Attack', 'uncommon', '🔦', 'Deal 16 damage. Apply 2 Vulnerable.', { dmg: 16, vuln: 2 }, { dmg: 22, vuln: 3, text: 'Deal 22 damage. Apply 3 Vulnerable.' }),
  C('storm-surge', 'Storm Surge', 2, 'Attack', 'uncommon', '⛈️', 'Deal 11 damage to ALL enemies.', { dmg: 11, all: true }, { dmg: 16, text: 'Deal 16 damage to ALL enemies.' }),
  C('undertow', 'Undertow', 1, 'Attack', 'uncommon', '🌪️', 'Deal 7 damage. Gain 7 Block.', { dmg: 7, block: 7 }, { dmg: 10, block: 10, text: 'Deal 10 damage. Gain 10 Block.' }),
  C('pearl-diver', 'Pearl Diver', 1, 'Skill', 'uncommon', '🤿', 'Draw 3 cards. Gain 4 Block.', { draw: 3, block: 4 }, { draw: 4, block: 6, text: 'Draw 4 cards. Gain 6 Block.' }),
  C('tide-turns', 'The Tide Turns', 1, 'Skill', 'uncommon', '🔄', 'Gain 2 Energy. Exhaust.', { energy: 2, exhaust: true }, { energy: 3, text: 'Gain 3 Energy. Exhaust.' }),
  C('barnacle-armor', 'Barnacle Armor', 2, 'Skill', 'uncommon', '🛡️', 'Gain 14 Block. Draw 1 card.', { block: 14, draw: 1 }, { block: 19, text: 'Gain 19 Block. Draw 1 card.' }),
  C('siren-song', 'Siren Song', 1, 'Skill', 'uncommon', '🎵', 'Apply 3 Weak to ALL enemies.', { weak: 3, all: true }, { weak: 4, text: 'Apply 4 Weak to ALL enemies.' }),
  C('whirlpool', 'Whirlpool', 2, 'Skill', 'uncommon', '🕳️', 'Apply 4 Soaked to ALL. Draw 2 cards.', { soaked: 4, all: true, draw: 2 }, { soaked: 6, text: 'Apply 6 Soaked to ALL. Draw 2 cards.' }),
  C('muscle-of-sea', 'Muscle of the Sea', 1, 'Power', 'uncommon', '💪', 'POWER: Gain 2 Strength.', { strength: 2, power: 'Muscle of the Sea' }, { strength: 3, text: 'POWER: Gain 3 Strength.' }),
  C('high-tide', 'High Tide', 1, 'Power', 'uncommon', '🌕', 'POWER: At turn start, apply 1 Soaked to ALL.', { power: 'High Tide', tideAura: 1 }, { tideAura: 2, text: 'POWER: At turn start, apply 2 Soaked to ALL.' }),
  // ---- rare ----
  C('leviathan-bite', 'Leviathan Bite', 3, 'Attack', 'rare', '🦈', 'Deal 30 damage.', { dmg: 30 }, { dmg: 42, text: 'Deal 42 damage.' }),
  C('tsunami', 'Tsunami', 3, 'Attack', 'rare', '🌊', 'Deal 20 damage to ALL. Apply 2 Vulnerable to all.', { dmg: 20, all: true, vuln: 2 }, { dmg: 27, text: 'Deal 27 damage to ALL. Apply 2 Vulnerable to all.' }),
  C('heart-of-reef', 'Heart of the Reef', 2, 'Power', 'rare', '💎', 'POWER: Heal 3 HP every turn.', { power: 'Heart of the Reef', regen: 3 }, { regen: 5, text: 'POWER: Heal 5 HP every turn.' }),
  C('keepers-oath', "Keeper's Oath", 1, 'Power', 'rare', '✨', 'POWER: +1 Energy every turn.', { power: "Keeper's Oath", energyAura: 1 }, { cost: 0, text: 'POWER: +1 Energy every turn.' }),
  C('glass-harpoon', 'Glass Harpoon', 1, 'Attack', 'rare', '🗡️', 'Deal 12 damage. Draw 2 cards. Exhaust.', { dmg: 12, draw: 2, exhaust: true }, { dmg: 17, draw: 3, text: 'Deal 17 damage. Draw 3 cards. Exhaust.' }),
  C('moonlit-net', 'Moonlit Net', 2, 'Skill', 'rare', '🌙', 'Gain 10 Block. Apply 2 Vulnerable to ALL.', { block: 10, vuln: 2, all: true }, { block: 15, vuln: 3, text: 'Gain 15 Block. Apply 3 Vulnerable to ALL.' }),
  C('drown-the-dark', 'Drown the Dark', 2, 'Attack', 'rare', '⚡', 'Deal 10 damage. Double vs Soaked enemies.', { dmg: 10, doubleSoaked: true }, { dmg: 14, text: 'Deal 14 damage. Double vs Soaked enemies.' }),
  C('eternal-flame', 'Eternal Flame', 2, 'Power', 'rare', '🔥', 'POWER: Combo bonus deals double damage.', { power: 'Eternal Flame', comboDouble: true }, { cost: 1, text: 'POWER: Combo bonus deals double damage.' }),
];

export const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));

// A deck entry is { id, upgraded }. resolveCard merges upgrade numbers in.
export function resolveCard(entry) {
  const base = CARD_BY_ID[entry.id];
  if (!entry.upgraded) return { ...base, upgraded: false };
  const { text, cost, ...fxUp } = base.up || {};
  return {
    ...base,
    upgraded: true,
    name: base.name + '+',
    cost: cost ?? base.cost,
    text: text ?? base.text,
    fx: { ...base.fx, ...fxUp },
  };
}

export function starterDeck() {
  const deck = [];
  for (let i = 0; i < 4; i++) deck.push({ id: 'harpoon', upgraded: false });
  for (let i = 0; i < 4; i++) deck.push({ id: 'lantern-guard', upgraded: false });
  deck.push({ id: 'tide-slap', upgraded: false });
  deck.push({ id: 'coral-blade', upgraded: false });
  return deck;
}

export function rewardPool(rarity) {
  return CARDS.filter((c) => c.rarity === rarity);
}
