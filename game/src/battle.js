// Battle engine: pure turn logic, no DOM. The renderer reads this
// state; input calls playCard / endTurn / usePotion. Every number the
// screenshots show — energy, block, intents, combo — lives here.
//
// Rules: draw 5, 3 energy a turn. COMBO: every card played in a turn
// raises the chain; every 3rd card fires a TIDE BURST (damage to all
// enemies + draw 1). Soaked: takes +2 damage per stack from attacks,
// loses 1 stack a turn. Weak: deals 25% less. Vulnerable: takes 50% more.

import { resolveCard } from './cards.js';
import { ENEMY_BY_ID } from './enemies.js';
import { POTION_BY_ID } from './potions.js';

export const HAND_SIZE = 5;
export const BASE_ENERGY = 3;
export const COMBO_EVERY = 3;
export const COMBO_DAMAGE = 7;

function makeEnemy(id, rng, floorScale) {
  const base = ENEMY_BY_ID[id];
  const hp = Math.round(base.hp * floorScale);
  return {
    uid: `${id}-${Math.floor(rng.next() * 1e9)}`,
    id, name: base.name, glyph: base.glyph, tier: base.tier,
    flavor: base.flavor, pattern: base.pattern,
    hp, maxHp: hp, block: 0, strength: 0,
    weak: 0, vuln: 0, soaked: 0,
    intentIdx: rng.int(0, base.pattern.length - 1),
  };
}

export function currentIntent(enemy) {
  return enemy.pattern[enemy.intentIdx % enemy.pattern.length];
}

export function createBattle(run, enemyIds, kind) {
  const rng = run.rng;
  const floorScale = 1 + (run.floor - 1) * 0.055;
  const battle = {
    kind,
    enemies: enemyIds.map((id) => makeEnemy(id, rng, kind === 'boss' ? 1 : floorScale)),
    drawPile: rng.shuffle(run.deck.map((entry) => ({ ...entry }))),
    hand: [],
    discardPile: [],
    exhaustPile: [],
    energy: BASE_ENERGY,
    maxEnergy: BASE_ENERGY,
    block: run.relics.includes('brass-key') ? 6 : 0,
    strength: 0,
    weak: 0,
    powers: [],
    combo: 0,
    cardsThisTurn: 0,
    cardsThisBattle: 0,
    turn: 1,
    log: [],
    floaters: [],
    over: null, // 'won' | 'lost'
    targetUid: null,
  };
  if (run.relics.includes('iron-anchor')) {
    for (const e of battle.enemies) e.weak += 1;
  }
  if (run.relics.includes('bottled-storm')) {
    const slot = run.potions.findIndex((p) => !p);
    if (slot >= 0) run.potions[slot] = rng.pick(['heal', 'blast', 'energy', 'shield']);
  }
  drawCards(run, battle, HAND_SIZE + (run.relics.includes('tide-pearl') ? 1 : 0));
  battle.targetUid = battle.enemies[0]?.uid ?? null;
  logLine(battle, kind === 'boss'
    ? 'The lamp room. She is already looking at you.'
    : `Turn 1 — ${battle.enemies.map((e) => e.name).join(' & ')} block the stair.`);
  return battle;
}

export function logLine(battle, text) {
  battle.log.push(text);
  if (battle.log.length > 6) battle.log.shift();
}

function floater(battle, where, text, cls) {
  battle.floaters.push({ where, text, cls, id: Math.random().toString(36).slice(2) });
}

export function drawCards(run, battle, n) {
  for (let i = 0; i < n; i++) {
    if (battle.drawPile.length === 0) {
      if (battle.discardPile.length === 0) return;
      battle.drawPile = run.rng.shuffle(battle.discardPile);
      battle.discardPile = [];
      logLine(battle, 'Discard shuffled back into the deck.');
    }
    if (battle.hand.length >= 10) return;
    battle.hand.push(battle.drawPile.pop());
  }
}

function damageEnemy(run, battle, enemy, raw, source) {
  let dmg = raw;
  if (enemy.vuln > 0) dmg = Math.round(dmg * 1.5);
  if (enemy.soaked > 0 && source === 'attack') dmg += enemy.soaked * 2;
  const blocked = Math.min(enemy.block, dmg);
  enemy.block -= blocked;
  enemy.hp -= dmg - blocked;
  floater(battle, enemy.uid, `-${dmg - blocked}`, dmg - blocked >= 18 ? 'crit' : 'hit');
  if (enemy.hp <= 0) {
    logLine(battle, `${enemy.name} sinks beneath the stairwell water.`);
    floater(battle, enemy.uid, 'SUNK!', 'crit');
  }
  return dmg - blocked;
}

function damageKeeper(run, battle, raw) {
  let dmg = raw;
  if (battle.weak > 0) dmg = Math.round(dmg * 0.75);
  const blocked = Math.min(battle.block, dmg);
  battle.block -= blocked;
  run.hp -= dmg - blocked;
  floater(battle, 'keeper', `-${dmg - blocked}`, 'hurt');
  if (run.hp <= 0) {
    run.hp = 0;
    battle.over = 'lost';
  }
  return dmg - blocked;
}

function livingEnemies(battle) {
  return battle.enemies.filter((e) => e.hp > 0);
}

function checkWin(run, battle) {
  if (battle.over) return;
  if (livingEnemies(battle).length === 0) {
    battle.over = 'won';
    run.stats.battlesWon += 1;
    if (run.relics.includes('coral-heart')) {
      run.hp = Math.min(run.maxHp, run.hp + 4);
    }
  }
}

export function cardCost(run, battle, entry) {
  const card = resolveCard(entry);
  if (run.relics.includes('echo-shell') && (battle.cardsThisBattle + 1) % 5 === 0) return 0;
  return card.cost;
}

export function playCard(run, battle, handIndex) {
  if (battle.over) return { ok: false, why: 'battle over' };
  const entry = battle.hand[handIndex];
  if (!entry) return { ok: false, why: 'no card' };
  const card = resolveCard(entry);
  const cost = cardCost(run, battle, entry);
  if (cost > battle.energy) return { ok: false, why: 'not enough energy' };
  battle.energy -= cost;
  battle.hand.splice(handIndex, 1);
  const fx = card.fx;
  const targets = fx.all
    ? livingEnemies(battle)
    : [battle.enemies.find((e) => e.uid === battle.targetUid && e.hp > 0) || livingEnemies(battle)[0]].filter(Boolean);

  if (fx.dmg) {
    const hits = fx.hits || 1;
    for (const target of targets) {
      for (let h = 0; h < hits; h++) {
        if (target.hp <= 0) break;
        let dmg = fx.dmg + battle.strength + (run.relics.includes('kraken-tooth') ? 2 : 0);
        if (fx.soakedBonus) dmg += fx.soakedBonus * target.soaked;
        if (fx.doubleSoaked && target.soaked > 0) dmg *= 2;
        damageEnemy(run, battle, target, dmg, 'attack');
      }
    }
  }
  for (const target of targets) {
    if (fx.weak) target.weak += fx.weak;
    if (fx.vuln) target.vuln += fx.vuln;
    if (fx.soaked) target.soaked += fx.soaked;
  }
  if (fx.block) { battle.block += fx.block; floater(battle, 'keeper', `+${fx.block} 🛡`, 'block'); }
  if (fx.heal) {
    run.hp = Math.min(run.maxHp, run.hp + fx.heal);
    floater(battle, 'keeper', `+${fx.heal} HP`, 'heal');
  }
  if (fx.strength) battle.strength += fx.strength;
  if (fx.energy) battle.energy += fx.energy;
  if (fx.power) {
    battle.powers.push({ name: fx.power, glyph: card.glyph, fx });
    logLine(battle, `POWER active: ${fx.power}.`);
  }
  if (fx.draw) drawCards(run, battle, fx.draw);

  if (fx.exhaust || card.type === 'Power') battle.exhaustPile.push(entry);
  else battle.discardPile.push(entry);

  // COMBO chain: the heart of TIDEBOUND's feel.
  battle.cardsThisTurn += 1;
  battle.cardsThisBattle += 1;
  battle.combo = battle.cardsThisTurn;
  run.stats.bestCombo = Math.max(run.stats.bestCombo, battle.combo);
  let burst = false;
  if (battle.combo % COMBO_EVERY === 0 && livingEnemies(battle).length > 0) {
    burst = true;
    let dmg = COMBO_DAMAGE + (run.relics.includes('storm-lantern') ? 4 : 0);
    if (battle.powers.some((p) => p.fx.comboDouble)) dmg *= 2;
    for (const target of livingEnemies(battle)) damageEnemy(run, battle, target, dmg, 'combo');
    drawCards(run, battle, 1);
    logLine(battle, `TIDE BURST! Combo x${battle.combo} deals ${dmg} to ALL.`);
    floater(battle, 'combo', `COMBO x${battle.combo}!`, 'combo');
  }
  logLine(battle, `Played ${card.name}.`);
  checkWin(run, battle);
  if (!livingEnemies(battle).some((e) => e.uid === battle.targetUid)) {
    battle.targetUid = livingEnemies(battle)[0]?.uid ?? null;
  }
  return { ok: true, burst, card };
}

export function usePotion(run, battle, slot) {
  const id = run.potions[slot];
  if (!id || battle.over) return { ok: false };
  const potion = POTION_BY_ID[id];
  run.potions[slot] = null;
  const fx = potion.fx;
  if (fx.heal) { run.hp = Math.min(run.maxHp, run.hp + fx.heal); floater(battle, 'keeper', `+${fx.heal} HP`, 'heal'); }
  if (fx.dmgAll) for (const e of livingEnemies(battle)) damageEnemy(run, battle, e, fx.dmgAll, 'potion');
  if (fx.energy) battle.energy += fx.energy;
  if (fx.draw) drawCards(run, battle, fx.draw);
  if (fx.block) battle.block += fx.block;
  if (fx.strength) battle.strength += fx.strength;
  logLine(battle, `Drank ${potion.name}.`);
  checkWin(run, battle);
  return { ok: true, potion };
}

export function endTurn(run, battle) {
  if (battle.over) return;
  battle.discardPile.push(...battle.hand);
  battle.hand = [];
  // Enemies act on the intent the player has been reading.
  for (const enemy of livingEnemies(battle)) {
    const intent = currentIntent(enemy);
    enemy.block = 0;
    if (intent.kind === 'atk') {
      const hits = intent.hits || 1;
      for (let h = 0; h < hits; h++) {
        let dmg = intent.n + enemy.strength;
        if (enemy.weak > 0) dmg = Math.round(dmg * 0.75);
        const before = battle.block;
        const taken = damageKeeper(run, battle, dmg);
        logLine(battle, `${enemy.name} hits for ${dmg}${before > 0 ? ` (${Math.min(before, dmg)} blocked)` : ''} — you take ${taken}.`);
        if (battle.over) return;
      }
    } else if (intent.kind === 'block') {
      enemy.block += intent.n;
      logLine(battle, `${enemy.name} raises ${intent.n} Block.`);
    } else if (intent.kind === 'buff') {
      enemy.strength += intent.n;
      logLine(battle, `${enemy.name} swells with +${intent.n} Strength!`);
    } else if (intent.kind === 'debuff') {
      battle.weak += intent.n;
      logLine(battle, `${enemy.name} dims your lantern: Weak ${intent.n}.`);
    } else if (intent.kind === 'summon') {
      if (battle.enemies.filter((e) => e.hp > 0).length < 4) {
        const minion = makeEnemy(run.rng.pick(['jelly', 'gull', 'crab']), run.rng, 0.8);
        battle.enemies.push(minion);
        logLine(battle, `${enemy.name} calls a ${minion.name} from the deep!`);
      }
    } else if (intent.kind === 'charge') {
      logLine(battle, `${enemy.name} is CHARGING a huge strike…`);
      floater(battle, enemy.uid, '⚠', 'crit');
    }
    enemy.intentIdx += 1;
    if (enemy.weak > 0) enemy.weak -= 1;
    if (enemy.vuln > 0) enemy.vuln -= 1;
    if (enemy.soaked > 0) enemy.soaked -= 1;
  }
  // New keeper turn.
  battle.turn += 1;
  battle.combo = 0;
  battle.cardsThisTurn = 0;
  battle.block = run.relics.includes('sailcloth') ? Math.floor(battle.block / 2) : 0;
  if (battle.weak > 0) battle.weak -= 1;
  battle.energy = battle.maxEnergy + battle.powers.reduce((s, p) => s + (p.fx.energyAura || 0), 0);
  for (const power of battle.powers) {
    if (power.fx.regen) run.hp = Math.min(run.maxHp, run.hp + power.fx.regen);
    if (power.fx.tideAura) for (const e of livingEnemies(battle)) e.soaked += power.fx.tideAura;
  }
  drawCards(run, battle, HAND_SIZE);
  logLine(battle, `— Turn ${battle.turn} —`);
}
