// Non-battle screens: title (hero + ascension select), card reward,
// rest, shop, event, treasure and the victory / defeat summary.

import { cardHtml } from './render-common.js';
import { RELIC_BY_ID } from './relics.js';
import { POTION_BY_ID } from './potions.js';
import { REMOVE_PRICE } from './shop.js';
import { HEROES } from './heroes.js';

export function titleHtml(run) {
  const heroes = HEROES.map((h) => `
    <div class="hero-card ${run.hero === h.id ? 'selected' : ''}" data-action="pick-hero" data-id="${h.id}">
      <div class="hg">${h.glyph}</div><h3>${h.name}</h3>
      <div class="hstats">❤️ ${h.hp} HP · 🪙 ${h.gold} · 🃏 ${h.deck.length} cards</div>
      <p>${h.blurb}</p><div class="hpassive">⭐ ${h.passive}</div>
    </div>`).join('');
  return `
  <div class="screen title-screen">
    <div class="game-title">TIDEBOUND</div>
    <div class="game-subtitle">🌊 Roguelike deckbuilder of the sunken lighthouse — 80 cards · 30 foes · 30 relics · 12 events 🏮</div>
    <div class="hero-row">${heroes}</div>
    <div class="title-controls">
      <button class="panel-btn" data-action="asc-cycle">⬆ ASCENSION ${run.ascension || 0}/5 ${run.ascension ? `(foes +${run.ascension * 8}% HP, gold +${run.ascension * 10}%)` : '(tap to raise)'}</button>
      <button class="panel-btn" data-action="daily-run">📅 DAILY SEED</button>
      ${run.hasSave ? '<button class="panel-btn" data-action="continue-run">💾 CONTINUE SAVED CLIMB</button>' : ''}
    </div>
    <button class="big-btn" data-action="start-run">▶ START THE CLIMB</button>
    <div class="title-note">11 floors · elites, shops, rests, events, boss with PHASE 2 · Mouse + keyboard · 1–9 play cards · Space ends turn · D deck · Seed ${run.seed}</div>
  </div>`;
}

export function rewardHtml(run) {
  const reward = run.pendingReward;
  const cards = reward.cards.map((entry, i) =>
    cardHtml(entry, { action: 'reward-card', index: i })).join('');
  const extras = [`<span class="extra-chip">🪙 +${reward.gold} gold</span>`];
  if (reward.potion) {
    const p = POTION_BY_ID[reward.potion];
    extras.push(`<span class="extra-chip">${p.glyph} Potion: ${p.name}</span>`);
  }
  if (reward.relic) {
    const r = RELIC_BY_ID[reward.relic];
    extras.push(`<span class="extra-chip">${r.glyph} Relic: ${r.name} — ${r.text}</span>`);
  }
  const title = reward.kind === 'boss' ? '🐋 THE LIGHT IS LIT AGAIN!'
    : reward.kind === 'elite' ? '👹 ELITE SUNK — RICH REWARDS!' : '⚔️ VICTORY — CHOOSE A CARD';
  return `
  <div class="screen panel-screen">
    <div class="panel-title">${title}</div>
    <div class="panel-sub">Add <b>1 of 3</b> cards to your deck (${run.deck.length} cards). Rarity glow: teal = uncommon, gold = rare.</div>
    <div class="choice-row">${cards}</div>
    <div class="reward-extras">${extras.join('')}</div>
    <button class="panel-btn" data-action="reward-skip">Skip card → Map</button>
  </div>`;
}

export function restHtml(run) {
  const heal = Math.round(run.maxHp * 0.3);
  const moon = run.relics.includes('moon-chart');
  return `
  <div class="screen panel-screen">
    <div class="panel-title">🔥 LANTERN REST</div>
    <div class="panel-sub">A dry landing, a small fire. The sea mutters below. HP ${run.hp}/${run.maxHp}.</div>
    <div class="option-cards">
      <div class="option-card" data-action="rest-heal"><div class="og">❤️</div><h3>Rest &amp; Heal</h3><p>Restore ${heal} HP (30% of max).${moon ? ' Moon Chart: also upgrade a card.' : ''}</p></div>
      <div class="option-card" data-action="rest-upgrade"><div class="og">⬆️</div><h3>Sharpen a Card</h3><p>Upgrade a random card in your deck — bigger numbers, same cost.</p></div>
    </div>
  </div>`;
}

export function shopHtml(run) {
  const shop = run.shopStock;
  const cards = shop.cards.map((item, i) => `
    <div class="shop-item">${cardHtml(item.entry)}
      <span class="price-tag ${item.sold ? 'sold' : run.gold < item.price ? 'cant' : ''}" data-action="shop-card" data-index="${i}">${item.sold ? 'SOLD' : `🪙 ${item.price}`}</span>
    </div>`).join('');
  const relic = shop.relic ? (() => {
    const r = RELIC_BY_ID[shop.relic.id];
    return `<div class="shop-item"><div class="option-card" style="width:210px;padding:16px 12px">
      <div class="og">${r.glyph}</div><h3 style="font-size:20px">${r.name}</h3><p>${r.text}</p></div>
      <span class="price-tag ${shop.relic.sold ? 'sold' : run.gold < shop.relic.price ? 'cant' : ''}" data-action="shop-relic">${shop.relic.sold ? 'SOLD' : `🪙 ${shop.relic.price}`}</span></div>`;
  })() : '';
  const potions = shop.potions.map((item, i) => {
    const p = POTION_BY_ID[item.id];
    return `<span class="price-tag ${item.sold ? 'sold' : run.gold < item.price ? 'cant' : ''}" data-action="shop-potion" data-index="${i}">${p.glyph} ${p.name} — ${item.sold ? 'SOLD' : `🪙 ${item.price}`}</span>`;
  }).join(' ');
  return `
  <div class="screen panel-screen" style="padding-top:70px">
    <div class="panel-title" style="font-size:42px">🦀 THE HERMIT CRAB'S SHOP</div>
    <div class="panel-sub" style="margin-bottom:12px">"Shiny things from the deep, keeper. You have 🪙 ${run.gold}."</div>
    <div class="shop-grid">${cards}${relic}</div>
    <div style="margin-top:16px">${potions}
      <span class="price-tag ${shop.removed ? 'sold' : run.gold < REMOVE_PRICE ? 'cant' : ''}" data-action="shop-remove">🗑 Remove a card — ${shop.removed ? 'DONE' : `🪙 ${REMOVE_PRICE}`}</span>
    </div>
    <button class="panel-btn" data-action="to-map">Leave shop → Map</button>
  </div>`;
}

export function eventHtml(run) {
  const ev = run.eventState;
  if (ev.result) {
    return `<div class="screen panel-screen">
      <div class="panel-title">${ev.event.glyph} ${ev.event.title}</div>
      <div class="panel-sub" style="font-size:25px">${ev.result}</div>
      <button class="panel-btn" data-action="to-map">Continue → Map</button>
    </div>`;
  }
  const options = ev.event.choices.map((choice, i) => `
    <div class="option-card" data-action="event-choice" data-index="${i}">
      <div class="og">${ev.event.glyph}</div><h3>${choice.label}</h3><p>${choice.hint}</p>
    </div>`).join('');
  return `
  <div class="screen panel-screen">
    <div class="panel-title">${ev.event.glyph} ${ev.event.title}</div>
    <div class="panel-sub">${ev.event.text}</div>
    <div class="option-cards">${options}</div>
  </div>`;
}

export function treasureHtml(run) {
  const r = RELIC_BY_ID[run.pendingRelic];
  return `
  <div class="screen panel-screen">
    <div class="panel-title">💎 TREASURE OF THE DEEP</div>
    <div class="panel-sub">A chest the sea forgot to keep.</div>
    <div class="option-card" style="cursor:default">
      <div class="og">${r.glyph}</div><h3>${r.name}</h3><p>${r.text}</p>
    </div>
    <button class="panel-btn" data-action="treasure-take">Take it → Map</button>
  </div>`;
}

export function endHtml(run) {
  const won = run.stats.result === 'won';
  const s = run.stats;
  const boxes = [
    [s.floorsClimbed, 'FLOORS CLIMBED'], [s.battlesWon, 'BATTLES WON'],
    [s.elitesWon, 'ELITES SUNK'], [`x${s.bestCombo}`, 'BEST COMBO'],
    [run.deck.length, 'CARDS IN DECK'], [run.relics.length, 'RELICS FOUND'],
  ].map(([v, l]) => `<div class="stat-box"><div class="sv">${v}</div><div class="sl">${l}</div></div>`).join('');
  return `
  <div class="screen panel-screen">
    <div class="panel-title">${won ? '🏆 THE LAMP BURNS AGAIN!' : '🌊 THE TIDE TAKES THE KEEPER'}</div>
    <div class="panel-sub">${won
      ? 'The Mother of the Drowned Light sinks, and a century of ships find their way home.'
      : `The lighthouse keeps its secret a little longer. Seed ${run.seed} — climb again, keeper.`}</div>
    <div class="stats-grid">${boxes}</div>
    <button class="big-btn" data-action="new-run">↻ NEW RUN</button>
  </div>`;
}

export function deckOverlayHtml(run) {
  const cards = run.deck.map((entry) => cardHtml(entry)).join('');
  return `<div class="overlay">
    <h2>🃏 YOUR DECK — ${run.deck.length} CARDS</h2>
    <div class="deck-grid">${cards}</div>
    <div style="text-align:center"><button class="panel-btn" data-action="close-deck">Close (D)</button></div>
  </div>`;
}
