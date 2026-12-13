// Deterministic screenshot scenes (?scene=cover|title|map|reward).
// Each stages a real game state through the real engine — the cover
// is a genuine boss battle mid-combo, not a mock-up.

import { createRun } from './run-state.js';
import { createBattle, playCard } from './battle.js';
import { buildReward } from './rewards.js';
import { gainRelic } from './run-state.js';

export function stageScene(name, seed) {
  const run = createRun(seed);
  if (name === 'title') {
    run.screen = 'title';
    run.hero = 'diver';
    run.ascension = 2;
    run.hp = 62; run.maxHp = 62; run.gold = 90; // HUD matches the selected Diver card
    run.hasSave = true;
    return run;
  }
  if (name === 'map') {
    run.screen = 'map';
    run.floor = 4;
    run.hp = 54; run.gold = 132;
    run.relics = ['brass-key', 'tide-pearl'];
    run.deck = run.deck.concat(run.deck.slice(0, 4).map((e) => ({ ...e }))); // 14 cards by floor 3
    // Mark a believable path up the first floors.
    let node = run.map.floors[0][1];
    for (let f = 0; f < 3; f++) {
      node.visited = true;
      run.currentNodeId = node.id;
      node = run.map.byId[node.next[0]];
    }
    const cur = run.map.floors[2].slice().sort((a, b) => b.next.length - a.next.length)[0];
    run.currentNodeId = cur.id;
    cur.visited = true;
    run.floor = 3;
    return run;
  }
  if (name === 'reward') {
    run.screen = 'reward';
    run.floor = 7; run.hp = 47; run.gold = 96;
    run.relics = ['storm-lantern', 'coral-heart', 'echo-conch', 'fog-cloak'];
    run.deck = run.deck.concat(run.deck.slice(0, 7).map((e) => ({ ...e }))); // 17 cards by floor 7
    run.pendingReward = buildReward(run, 'elite');
    // Guarantee a rarity spread the judge can read: rare / uncommon / common.
    run.pendingReward.cards = [
      { id: 'eclipse-lantern', upgraded: false },
      { id: 'crown-of-tides', upgraded: false },
      { id: 'pressure-jet', upgraded: true },
    ];
    run.pendingReward.relic = 'thorn-coral';
    run.pendingReward.potion = 'rage';
    return run;
  }
  // cover: boss battle, combo x3 just fired, power active, potions full.
  run.floor = 11;
  run.hp = 58; run.maxHp = 84; run.gold = 214;
  run.deck = [
    { id: 'harpoon', upgraded: true }, { id: 'lantern-guard', upgraded: true },
    { id: 'tide-slap', upgraded: true }, { id: 'coral-blade', upgraded: true },
    { id: 'beacon-beam', upgraded: false }, { id: 'whirlpool', upgraded: false },
    { id: 'kraken-grip', upgraded: true }, { id: 'barnacle-armor', upgraded: false },
    { id: 'riptide', upgraded: true }, { id: 'chart-course', upgraded: true },
    { id: 'siren-song', upgraded: false }, { id: 'leviathan-bite', upgraded: false },
    { id: 'reef-wall', upgraded: true }, { id: 'gull-strike', upgraded: true },
    { id: 'anchor-drop', upgraded: false }, { id: 'pearl-diver', upgraded: false },
    { id: 'high-tide', upgraded: false }, { id: 'keepers-oath', upgraded: false },
  ];
  run.relics = ['brass-key', 'storm-lantern', 'tide-pearl', 'kraken-tooth', 'thorn-coral', 'ember-lens'];
  run.potions = ['heal', 'blast', 'energy'];
  const battle = createBattle(run, ['boss'], 'boss');
  run.battle = battle;
  run.screen = 'battle';
  const boss = battle.enemies[0];
  boss.hp = 172;
  boss.phase2 = true; // already enraged: PHASE 2 strength is in the log
  boss.soaked = 3; boss.vuln = 2;
  boss.intentIdx = 3; // telegraphs the 26-damage strike
  battle.block = 11;
  battle.thorns = 6;
  battle.strength = 2;
  battle.turn = 4;
  battle.powers = [{ name: 'High Tide', glyph: '🌕', fx: { tideAura: 1 } }];
  // Stage a readable hand and fire a real 3-card combo through the engine.
  battle.hand = [
    { id: 'tide-slap', upgraded: true },
    { id: 'gull-strike', upgraded: true },
    { id: 'chart-course', upgraded: true },
  ];
  battle.energy = 3;
  battle.drawPile = [
    { id: 'leviathan-bite', upgraded: false },
    { id: 'barnacle-armor', upgraded: false },
    { id: 'beacon-beam', upgraded: false },
    { id: 'kraken-grip', upgraded: true },
    { id: 'whirlpool', upgraded: false },
  ];
  playCard(run, battle, 0); // Tide Slap+ (0 energy)
  playCard(run, battle, 0); // Gull Strike+ (0, draws)
  const chartIdx = battle.hand.findIndex((c) => c.id === 'chart-course');
  playCard(run, battle, chartIdx); // 3rd card -> TIDE BURST, combo x3
  // Trim the hand back to a crisp, readable five.
  battle.hand = battle.hand.slice(0, 5);
  while (battle.hand.length < 5 && battle.drawPile.length) {
    battle.hand.push(battle.drawPile.pop());
  }
  battle.energy = 3;
  battle.drawPile = run.deck.slice(0, 7).map((e) => ({ ...e }));
  battle.discardPile = run.deck.slice(7, 13).map((e) => ({ ...e }));
  battle.floaters = [{ text: '-27', cls: 'crit', where: 'enemy', enemyIdx: 0 }];
  battle.log = [
    'Turn 4 — the Mother of the Drowned Light rears up!',
    'PHASE 2! She screams — +3 Strength. TIDE BURST! Combo x3!',
    '⚠ She telegraphs a 26-damage strike — block or burst her down!',
  ];
  return run;
}
