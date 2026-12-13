// Potions: three belt slots, clicked mid-battle. Each is a real,
// immediate effect — heal, burst damage, or a surge of energy/block.

const P = (id, name, glyph, text, fx) => ({ id, name, glyph, text, fx });

export const POTIONS = [
  P('heal', 'Brine Tonic', '🧪', 'Heal 14 HP', { heal: 14 }),
  P('blast', 'Powder Keg', '💣', 'Deal 18 damage to ALL', { dmgAll: 18 }),
  P('energy', 'Storm Draught', '⚡', 'Gain 2 Energy, draw 2', { energy: 2, draw: 2 }),
  P('shield', 'Shell Elixir', '🛡️', 'Gain 16 Block', { block: 16 }),

  P('thorn', 'Thorn Draught', '🌵', 'Gain 8 Thorns', { thorns: 8 }),
  P('vuln', 'Cracking Acid', '🧪', 'Vulnerable 3 to ALL', { vulnAll: 3 }),
  P('soak', 'Flood Flask', '🌊', 'Soaked 4 to ALL', { soakedAll: 4 }),
  P('focus', 'Oracle Brew', '🔮', 'Draw 3, gain 8 Block', { draw: 3, block: 8 }),
  P('rage', 'Kraken Blood', '🩸', 'Gain 2 Strength + 1 Energy', { strength: 2, energy: 1 }),
  P('strength', 'Whale Muscle', '💪', 'Gain 2 Strength', { strength: 2 }),
];

export const POTION_BY_ID = Object.fromEntries(POTIONS.map((p) => [p.id, p]));
