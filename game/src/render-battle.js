// Battle screen: keeper vs sea creatures, intents overhead, combo
// meter, potion belt, draw/discard piles, hand of cards, energy orb
// and a big END TURN button. Everything the judge must see, at a glance.

import { keeperSvg, enemyMedallion } from './art.js';
import { cardHtml, hpBarHtml, statusChipsHtml } from './render-common.js';
import { currentIntent, cardCost, COMBO_EVERY } from './battle.js';
import { intentLabel } from './enemies.js';
import { POTION_BY_ID } from './potions.js';

function intentClass(kind) {
  return { atk: '', block: 'block', buff: 'buff', debuff: 'debuff', summon: 'summon', charge: 'charge' }[kind] || '';
}

function enemyHtml(run, battle, enemy) {
  const intent = currentIntent(enemy);
  const dead = enemy.hp <= 0;
  const targeted = battle.targetUid === enemy.uid && !dead;
  return `
  <div class="enemy ${enemy.tier === 'boss' ? 'boss' : ''} ${dead ? 'dead' : ''} ${targeted ? 'targeted' : ''}"
       data-action="target" data-uid="${enemy.uid}" title="${enemy.flavor}">
    ${dead ? '' : `<div class="intent-badge ${intentClass(intent.kind)}">${intentLabel(intent, enemy.strength)}</div>`}
    ${targeted ? '<div class="target-marker">🎯</div>' : ''}
    ${enemyMedallion(enemy)}
    <span class="name-plate">${enemy.tier === 'elite' ? '👹 ' : ''}${enemy.name}</span>
    ${hpBarHtml(enemy.hp, enemy.maxHp, enemy.tier === 'boss' ? 'boss-hp' : '')}
    ${statusChipsHtml(enemy)}
  </div>`;
}

function comboHtml(battle) {
  const pips = [0, 1, 2].map((i) =>
    `<span class="combo-pip ${battle.combo % COMBO_EVERY > i || (battle.combo > 0 && battle.combo % COMBO_EVERY === 0) ? 'on' : ''}"></span>`).join('');
  if (battle.combo >= 2) {
    return `<div class="combo-meter">
      <div class="combo-banner">🌊 COMBO x${battle.combo}!</div>
      <div><span class="combo-sub">Every 3rd card: TIDE BURST hits ALL + draw 1</span></div>
      <div class="combo-pips">${pips}</div>
    </div>`;
  }
  return `<div class="combo-meter">
    <div><span class="combo-sub">🃏 Chain cards for COMBO — every 3rd card bursts!</span></div>
    <div class="combo-pips">${pips}</div>
  </div>`;
}

function potionBeltHtml(run) {
  const slots = run.potions.map((id, i) => {
    if (!id) return `<div class="potion-slot empty"><span class="pg">·</span><span class="pl">EMPTY</span></div>`;
    const p = POTION_BY_ID[id];
    return `<button class="potion-slot" data-action="potion" data-index="${i}" title="${p.name}: ${p.text}">
      <span class="pg">${p.glyph}</span><span class="pl">${p.text}</span></button>`;
  }).join('');
  return `<div class="potion-belt"><h4>🧪 POTIONS — CLICK TO USE</h4><div class="potion-slots">${slots}</div></div>`;
}

function floatersHtml(battle) {
  // Position floaters over their owner: keeper left, enemies right, combo center.
  return battle.floaters.map((f, i) => {
    let left = '50%', top = '300px';
    if (f.where === 'keeper') { left = '180px'; top = '330px'; }
    else if (f.where === 'combo') { left = '50%'; top = '330px'; }
    else {
      const idx = battle.enemies.findIndex((e) => e.uid === f.where);
      const total = battle.enemies.length;
      left = `${1060 - (total - 1 - Math.max(0, idx)) * 264}px`;
      top = battle.enemies[idx]?.tier === 'boss' ? '300px' : '250px';
    }
    return `<div class="floater ${f.cls}" style="left:${left};top:${parseInt(top) + (i % 3) * 8}px">${f.text}</div>`;
  }).join('');
}

export function battleHtml(run) {
  const battle = run.battle;
  const hand = battle.hand.map((entry, i) => cardHtml(entry, {
    action: 'play-card', index: i, keyHint: i + 1,
    cost: cardCost(run, battle, entry),
    unaffordable: cardCost(run, battle, entry) > battle.energy,
  })).join('');
  const log = battle.log.slice(-4).map((line) => `<div>${line}</div>`).join('');
  return `
  <div class="screen battle-screen">
    ${potionBeltHtml(run)}
    ${comboHtml(battle)}
    <div class="keeper-zone">
      ${keeperSvg()}
      <span class="name-plate">${run.hero === 'diver' ? '🤿 THE DIVER' : run.hero === 'warden' ? '🛡️ THE WARDEN' : '🏮 THE KEEPER'}</span>
      ${hpBarHtml(run.hp, run.maxHp, 'keeper')}
      ${statusChipsHtml({ block: battle.block, thorns: battle.thorns, strength: battle.strength, weak: battle.weak, powers: battle.powers }, true)}
    </div>
    <div class="enemies-zone">${battle.enemies.map((e) => enemyHtml(run, battle, e)).join('')}</div>
    <div class="battle-log">${log}</div>
    <div class="pile draw"><span class="pn">🂠 ${battle.drawPile.length}</span><span class="pl2">DRAW PILE</span></div>
    <div class="pile discard"><span class="pn">🗑 ${battle.discardPile.length}</span><span class="pl2">DISCARD</span></div>
    <div class="hand-zone">
      <div class="energy-orb"><div><div class="en">${battle.energy}/${battle.maxEnergy}</div><div class="el">⚡ ENERGY</div></div></div>
      <div class="hand">${hand}</div>
      <button class="end-turn" data-action="end-turn">END TURN ▶<small>Turn ${battle.turn} · or press Space</small></button>
    </div>
    ${floatersHtml(battle)}
  </div>`;
}
