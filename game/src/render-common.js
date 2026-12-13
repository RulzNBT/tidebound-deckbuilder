// Shared rendering pieces: HUD bar, card faces, HP bars, status chips.

import { resolveCard } from './cards.js';
import { RELIC_BY_ID } from './relics.js';
import { isMuted } from './audio.js';

export function hudHtml(run) {
  const relics = run.relics.map((id) => {
    const r = RELIC_BY_ID[id];
    return `<span class="relic-chip" title="${r.name}: ${r.text}">${r.glyph}</span>`;
  }).join('');
  return `
  <div class="hud">
    <span class="logo">🌊 TIDEBOUND</span>
    <span class="hud-pill hp">❤️ ${run.hp}/${run.maxHp}</span>
    <span class="hud-pill gold">🪙 ${run.gold}</span>
    <span class="hud-pill">🗼 Floor ${Math.max(1, run.floor)}/11</span>
    <span class="hud-pill">🃏 Deck ${run.deck.length}</span>
    <span class="hud-pill">${run.hero === 'diver' ? '🤿 Diver' : run.hero === 'warden' ? '🛡️ Warden' : '🏮 Keeper'}${run.ascension ? ` · ⬆A${run.ascension}` : ''}</span>
    <span class="relic-row">${relics}</span>
    <span class="spacer"></span>
    <button data-action="deck">Deck (D)</button>
    <button data-action="mute">${isMuted() ? '🔇 Sound' : '🔊 Sound'}</button>
  </div>`;
}

export function cardHtml(entry, opts = {}) {
  const card = resolveCard(entry);
  const cls = ['card', card.type.toLowerCase(), `rarity-${card.rarity}`];
  if (opts.unaffordable) cls.push('unaffordable');
  const cost = opts.cost ?? card.cost;
  return `
  <div class="${cls.join(' ')}" ${opts.action ? `data-action="${opts.action}" data-index="${opts.index}"` : ''} role="button" aria-label="${card.name}, cost ${cost}. ${card.text}">
    <span class="cost">${cost}</span>
    ${opts.keyHint ? `<span class="key-hint">${opts.keyHint}</span>` : ''}
    <div class="cname">${card.name}</div>
    <div class="cart">${card.glyph}</div>
    <div class="ctype">${card.type.toUpperCase()} · ${card.rarity.toUpperCase()}</div>
    <div class="ctext">${card.text}</div>
  </div>`;
}

export function hpBarHtml(hp, maxHp, cls = '') {
  const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  return `<div class="hp-bar ${cls}"><div class="hp-fill ${cls.includes('keeper') ? 'keeper' : ''}" style="width:${pct}%"></div><span class="hp-text">❤️ ${Math.max(0, hp)} / ${maxHp}</span></div>`;
}

export function statusChipsHtml(unit, isKeeper = false) {
  const chips = [];
  if (unit.block > 0) chips.push(`<span class="status-chip block">🛡 Block ${unit.block}</span>`);
  if (unit.thorns > 0) chips.push(`<span class="status-chip thorns">🌵 Thorns ${unit.thorns}</span>`);
  if (unit.strength > 0) chips.push(`<span class="status-chip strength">💪 Strength +${unit.strength}</span>`);
  if (unit.weak > 0) chips.push(`<span class="status-chip weak">⬇ Weak ${unit.weak}</span>`);
  if (unit.vuln > 0) chips.push(`<span class="status-chip vuln">🎯 Vulnerable ${unit.vuln}</span>`);
  if (unit.soaked > 0) chips.push(`<span class="status-chip soaked">💧 Soaked ${unit.soaked}</span>`);
  if (isKeeper && unit.powers) {
    for (const p of unit.powers) chips.push(`<span class="status-chip power">${p.glyph} POWER: ${p.name}</span>`);
  }
  return `<div class="status-row">${chips.join('')}</div>`;
}
