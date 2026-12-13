// The card pool: 80 original cards for the lighthouse keeper's deck.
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

  // ---- v3 expansion: soak / combo / thorns / engine archetypes ----
  C('barnacle-jab', 'Barnacle Jab', 1, 'Attack', 'common', '🦪', 'Deal 6 damage. Gain 5 Block.', { dmg: 6, block: 5 }, { dmg: 9, block: 8, text: 'Deal 9 damage. Gain 8 Block.' }),
  C('salt-spray', 'Salt Spray', 0, 'Skill', 'common', '🧂', 'Apply 2 Soaked.', { soaked: 2 }, { soaked: 3, text: 'Apply 3 Soaked.' }),
  C('oar-swing', 'Oar Swing', 1, 'Attack', 'common', '🚣', 'Deal 8 damage. Draw 1 card.', { dmg: 8, draw: 1 }, { dmg: 11, text: 'Deal 11 damage. Draw 1 card.' }),
  C('tide-pool', 'Tide Pool', 1, 'Skill', 'common', '🪣', 'Gain 7 Block. Heal 3 HP.', { block: 7, heal: 3 }, { block: 10, heal: 5, text: 'Gain 10 Block. Heal 5 HP.' }),
  C('kelp-wrap', 'Kelp Wrap', 1, 'Skill', 'common', '🌿', 'Gain 6 Block. Apply 1 Weak.', { block: 6, weak: 1 }, { block: 9, weak: 2, text: 'Gain 9 Block. Apply 2 Weak.' }),
  C('pearl-toss', 'Pearl Toss', 0, 'Attack', 'common', '🦪', 'Deal 3 damage. Gain 6 gold.', { dmg: 3, gold: 6 }, { dmg: 5, gold: 10, text: 'Deal 5 damage. Gain 10 gold.' }),
  C('fog-step', 'Fog Step', 0, 'Skill', 'common', '🌫️', 'Gain 4 Block. Draw 1 card.', { block: 4, draw: 1 }, { block: 7, text: 'Gain 7 Block. Draw 1 card.' }),
  C('crab-claw', 'Crab Claw', 1, 'Attack', 'common', '🦀', 'Deal 5 damage twice.', { dmg: 5, hits: 2 }, { dmg: 7, text: 'Deal 7 damage twice.' }),
  C('wave-reader', 'Wave Reader', 1, 'Skill', 'common', '🔭', 'Draw 2 cards. Apply 1 Soaked.', { draw: 2, soaked: 1 }, { draw: 3, text: 'Draw 3 cards. Apply 1 Soaked.' }),
  C('buoy-bash', 'Buoy Bash', 2, 'Attack', 'common', '🛟', 'Deal 13 damage. Gain 6 Block.', { dmg: 13, block: 6 }, { dmg: 17, block: 9, text: 'Deal 17 damage. Gain 9 Block.' }),
  C('drip-feed', 'Drip Feed', 0, 'Skill', 'common', '💧', 'Gain 1 Energy. Exhaust.', { energy: 1, exhaust: true }, { energy: 1, draw: 1, text: 'Gain 1 Energy. Draw 1 card. Exhaust.' }),
  C('shell-wall', 'Shell Wall', 1, 'Skill', 'common', '🐚', 'Gain 7 Block and 2 Thorns.', { block: 7, thorns: 2 }, { block: 10, thorns: 3, text: 'Gain 10 Block and 3 Thorns.' }),
  C('gull-feather', 'Gull Feather', 0, 'Skill', 'common', '🪶', 'Draw 1 card. Gain 2 Block.', { draw: 1, block: 2 }, { draw: 2, text: 'Draw 2 cards. Gain 2 Block.' }),
  C('brine-bucket', 'Brine Bucket', 1, 'Skill', 'common', '🪣', 'Apply 2 Soaked to ALL enemies.', { soaked: 2, all: true }, { soaked: 3, text: 'Apply 3 Soaked to ALL enemies.' }),
  C('anchor-chain', 'Anchor Chain', 1, 'Skill', 'common', '⛓️', 'Apply 1 Weak and 1 Vulnerable.', { weak: 1, vuln: 1 }, { weak: 2, vuln: 2, text: 'Apply 2 Weak and 2 Vulnerable.' }),
  C('lantern-flare', 'Lantern Flare', 1, 'Attack', 'common', '🏮', 'Deal 7 damage to ALL enemies.', { dmg: 7, all: true }, { dmg: 10, text: 'Deal 10 damage to ALL enemies.' }),
  C('riptide-blade', 'Riptide Blade', 1, 'Attack', 'uncommon', '🗡️', 'Deal 5 damage. +3 per Soaked on target.', { dmg: 5, soakedBonus: 3 }, { dmg: 7, soakedBonus: 5, text: 'Deal 7 damage. +5 per Soaked on target.' }),
  C('drowned-bell', 'Drowned Bell', 2, 'Attack', 'uncommon', '🔔', 'Deal 9 damage to ALL. Apply 2 Weak to all.', { dmg: 9, all: true, weak: 2 }, { dmg: 13, weak: 3, text: 'Deal 13 damage to ALL. Apply 3 Weak to all.' }),
  C('coral-spikes', 'Coral Spikes', 1, 'Skill', 'uncommon', '🪸', 'Gain 8 Block and 4 Thorns.', { block: 8, thorns: 4 }, { block: 11, thorns: 6, text: 'Gain 11 Block and 6 Thorns.' }),
  C('storm-ledger', 'Storm Ledger', 1, 'Skill', 'uncommon', '📒', 'Draw 2 cards. Gain 12 gold.', { draw: 2, gold: 12 }, { draw: 3, gold: 18, text: 'Draw 3 cards. Gain 18 gold.' }),
  C('pressure-jet', 'Pressure Jet', 2, 'Attack', 'uncommon', '💦', 'Deal 12 damage. +5 per Soaked on target.', { dmg: 12, soakedBonus: 5 }, { dmg: 16, soakedBonus: 7, text: 'Deal 16 damage. +7 per Soaked on target.' }),
  C('moon-tide', 'Moon Tide', 0, 'Skill', 'uncommon', '🌙', 'Gain 1 Energy. Draw 2 cards. Exhaust.', { energy: 1, draw: 2, exhaust: true }, { energy: 2, text: 'Gain 2 Energy. Draw 2 cards. Exhaust.' }),
  C('reef-sentinel', 'Reef Sentinel', 1, 'Power', 'uncommon', '🗿', 'POWER: Gain 4 Block at turn start.', { power: 'Reef Sentinel', blockAura: 4 }, { blockAura: 6, text: 'POWER: Gain 6 Block at turn start.' }),
  C('thorn-reef', 'Thorn Reef', 1, 'Power', 'uncommon', '🌵', 'POWER: Gain 3 Thorns at turn start.', { power: 'Thorn Reef', thornsAura: 3 }, { thornsAura: 5, text: 'POWER: Gain 5 Thorns at turn start.' }),
  C('deep-current', 'Deep Current', 2, 'Power', 'uncommon', '🌊', 'POWER: Draw 1 extra card each turn.', { power: 'Deep Current', drawAura: 1 }, { cost: 1, text: 'POWER: Draw 1 extra card each turn.' }),
  C('kraken-eye', 'Kraken Eye', 1, 'Skill', 'uncommon', '👁️', 'Apply 2 Vulnerable to ALL. Draw 1 card.', { vuln: 2, all: true, draw: 1 }, { vuln: 3, text: 'Apply 3 Vulnerable to ALL. Draw 1 card.' }),
  C('whirlwind-oars', 'Whirlwind Oars', 2, 'Attack', 'uncommon', '🚣', 'Deal 5 damage to ALL enemies twice.', { dmg: 5, hits: 2, all: true }, { dmg: 7, text: 'Deal 7 damage to ALL enemies twice.' }),
  C('saltstorm', 'Saltstorm', 2, 'Skill', 'uncommon', '🧂', 'Apply 3 Soaked and 1 Vulnerable to ALL.', { soaked: 3, vuln: 1, all: true }, { soaked: 4, vuln: 2, text: 'Apply 4 Soaked and 2 Vulnerable to ALL.' }),
  C('keeper-stance', "Keeper's Stance", 1, 'Power', 'uncommon', '🧍', 'POWER: Gain 1 Strength each turn.', { power: "Keeper's Stance", strengthAura: 1 }, { cost: 0, text: 'POWER: Gain 1 Strength each turn.' }),
  C('glass-eel', 'Glass Eel', 0, 'Attack', 'uncommon', '🐍', 'Deal 6 damage. Draw 1 card. Exhaust.', { dmg: 6, draw: 1, exhaust: true }, { dmg: 9, draw: 2, text: 'Deal 9 damage. Draw 2 cards. Exhaust.' }),
  C('treasure-map', 'Treasure Map', 1, 'Skill', 'uncommon', '🗺️', 'Gain 25 gold. Draw 1 card. Exhaust.', { gold: 25, draw: 1, exhaust: true }, { gold: 40, text: 'Gain 40 gold. Draw 1 card. Exhaust.' }),
  C('iron-tide', 'Iron Tide', 2, 'Skill', 'uncommon', '⚓', 'Gain 12 Block and 1 Strength.', { block: 12, strength: 1 }, { block: 16, strength: 2, text: 'Gain 16 Block and 2 Strength.' }),
  C('siren-verse', 'Siren Verse', 1, 'Skill', 'uncommon', '🎶', 'Apply 2 Weak to ALL. Heal 4 HP.', { weak: 2, all: true, heal: 4 }, { weak: 3, heal: 7, text: 'Apply 3 Weak to ALL. Heal 7 HP.' }),
  C('abyssal-gaze', 'Abyssal Gaze', 1, 'Attack', 'uncommon', '🕳️', 'Deal 8 damage. Double vs Soaked enemies.', { dmg: 8, doubleSoaked: true }, { dmg: 11, text: 'Deal 11 damage. Double vs Soaked enemies.' }),
  C('mother-pearl', 'Mother Pearl', 2, 'Power', 'rare', '🦪', 'POWER: Combo bonus also gains 6 Block.', { power: 'Mother Pearl', comboBlock: 6 }, { comboBlock: 10, text: 'POWER: Combo bonus also gains 10 Block.' }),
  C('leviathan-heart', 'Leviathan Heart', 2, 'Power', 'rare', '💙', 'POWER: Heal 2 HP and gain 4 Block each turn.', { power: 'Leviathan Heart', regen: 2, blockAura: 4 }, { regen: 4, blockAura: 6, text: 'POWER: Heal 4 HP and gain 6 Block each turn.' }),
  C('eclipse-lantern', 'Eclipse Lantern', 3, 'Attack', 'rare', '🌑', 'Deal 24 damage to ALL. Apply 2 Weak to all.', { dmg: 24, all: true, weak: 2 }, { dmg: 32, weak: 3, text: 'Deal 32 damage to ALL. Apply 3 Weak to all.' }),
  C('crown-of-tides', 'Crown of Tides', 2, 'Power', 'rare', '👑', 'POWER: +1 Energy and +1 Strength each turn.', { power: 'Crown of Tides', energyAura: 1, strengthAura: 1 }, { cost: 1, text: 'POWER: +1 Energy and +1 Strength each turn.' }),
  C('final-bell', 'The Final Bell', 2, 'Skill', 'rare', '🔔', 'Apply 3 Weak and 3 Vulnerable to ALL.', { weak: 3, vuln: 3, all: true }, { weak: 4, vuln: 4, text: 'Apply 4 Weak and 4 Vulnerable to ALL.' }),
  C('golden-whale', 'Golden Whale', 2, 'Skill', 'rare', '🐳', 'Gain 40 gold. Heal 10 HP. Draw 2 cards.', { gold: 40, heal: 10, draw: 2 }, { gold: 60, heal: 14, text: 'Gain 60 gold. Heal 14 HP. Draw 2 cards.' }),
  C('storm-crown', 'Storm Crown', 3, 'Attack', 'rare', '⛈️', 'Deal 9 damage to ALL enemies 3 times.', { dmg: 9, hits: 3, all: true }, { dmg: 12, text: 'Deal 12 damage to ALL enemies 3 times.' }),
  C('reef-king', 'Reef King', 2, 'Skill', 'rare', '🦁', 'Gain 16 Block, 6 Thorns and 1 Strength.', { block: 16, thorns: 6, strength: 1 }, { block: 22, thorns: 9, strength: 2, text: 'Gain 22 Block, 9 Thorns and 2 Strength.' }),
  C('drown-the-moon', 'Drown the Moon', 3, 'Attack', 'rare', '🌕', 'Deal 18 damage. Double vs Soaked. Draw 2 cards.', { dmg: 18, doubleSoaked: true, draw: 2 }, { dmg: 24, draw: 3, text: 'Deal 24 damage. Double vs Soaked. Draw 3 cards.' }),
  C('eternal-tide', 'Eternal Tide', 2, 'Power', 'rare', '♾️', 'POWER: Combo double damage. Soak ALL each turn.', { power: 'Eternal Tide', comboDouble: true, tideAura: 1 }, { cost: 1, tideAura: 2, text: 'POWER: Combo double damage. Soak ALL 2 each turn.' }),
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
