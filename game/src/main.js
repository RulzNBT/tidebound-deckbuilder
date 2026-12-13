// TIDEBOUND bootstrap: builds the stage, routes mouse + keyboard
// input to the flow/battle engines, and re-renders after every action.

import { backdropSvg, bubblesHtml } from './art.js';
import { hudHtml } from './render-common.js';
import { battleHtml } from './render-battle.js';
import { mapHtml } from './render-map.js';
import {
  titleHtml, rewardHtml, restHtml, shopHtml, eventHtml,
  treasureHtml, endHtml, deckOverlayHtml,
} from './render-screens.js';
import { createRun, saveRun, hasSave, loadRun, clearSave } from './run-state.js';
import { seedFromText } from './rng.js';
import { playCard, endTurn, usePotion } from './battle.js';
import {
  enterNode, afterBattle, takeRewardCard, restHeal, restUpgrade,
  shopBuyCard, shopBuyRelic, shopBuyPotion, shopRemoveCard,
  chooseEvent, takeTreasure,
} from './flow.js';
import { stageScene } from './scenes.js';
import { sfx, toggleMute } from './audio.js';

const params = new URLSearchParams(location.search);
const seedParam = params.get('seed');
const seed = seedParam ? seedFromText(seedParam) : (Date.now() % 1000000007);
const scene = params.get('scene');
if (scene) document.body.classList.add('scene');

let run = scene ? stageScene(scene, seed) : createRun(seed);
if (!scene) run.hasSave = hasSave();
let showDeck = false;
let toast = '';
let toastTimer = null;

const stage = document.getElementById('stage');
const status = document.getElementById('status');

function fitStage() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 720);
  stage.style.transform = `scale(${scale})`;
}
addEventListener('resize', fitStage);

function screenHtml() {
  switch (run.screen) {
    case 'title': return titleHtml(run);
    case 'map': return mapHtml(run);
    case 'battle': return battleHtml(run);
    case 'reward': return rewardHtml(run);
    case 'rest': return restHtml(run);
    case 'shop': return shopHtml(run);
    case 'event': return eventHtml(run);
    case 'treasure': return treasureHtml(run);
    case 'end': return endHtml(run);
    default: return mapHtml(run);
  }
}

function render() {
  if (!scene && run.screen === 'map') saveRun(run);
  if (!scene && run.screen === 'end') clearSave();
  stage.innerHTML = backdropSvg() + bubblesHtml() + hudHtml(run) + screenHtml()
    + (toast ? `<div class="toast">${toast}</div>` : '')
    + (showDeck ? deckOverlayHtml(run) : '');
  status.textContent = `TIDEBOUND — ${run.screen}, floor ${run.floor}, HP ${run.hp} of ${run.maxHp}.`;
}

function showToast(text) {
  toast = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast = ''; render(); }, 2600);
}

function settleBattle() {
  if (run.battle && run.battle.over) {
    const result = afterBattle(run);
    if (result === 'won') sfx.win(); else sfx.lose();
    setTimeout(render, 650);
  }
}

const actions = {
  'start-run': () => { sfx.click(); run.screen = 'map'; saveRun(run); },
  'pick-hero': (el) => {
    sfx.click();
    const keepSave = run.hasSave;
    run = createRun(run.seed, { hero: el.dataset.id, ascension: run.ascension });
    run.hasSave = keepSave;
  },
  'asc-cycle': () => {
    sfx.click();
    const keepSave = run.hasSave;
    run = createRun(run.seed, { hero: run.hero, ascension: ((run.ascension || 0) + 1) % 6 });
    run.hasSave = keepSave;
  },
  'daily-run': () => {
    sfx.click();
    const d = new Date();
    const dailySeed = seedFromText(`tidebound-${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`);
    const keepSave = run.hasSave;
    run = createRun(dailySeed, { hero: run.hero, ascension: run.ascension });
    run.hasSave = keepSave;
    run.screen = 'map';
    saveRun(run);
  },
  'continue-run': () => {
    const loaded = loadRun();
    if (loaded) { run = loaded; sfx.click(); }
  },
  'new-run': () => { clearSave(); run = createRun((Date.now() % 1000000007) + 7, { hero: run.hero, ascension: run.ascension }); showDeck = false; },
  'map-node': (el) => { sfx.click(); enterNode(run, run.map.byId[el.dataset.id]); },
  'target': (el) => {
    if (run.battle) { run.battle.targetUid = el.dataset.uid; sfx.click(); }
  },
  'play-card': (el) => doPlayCard(Number(el.dataset.index)),
  'end-turn': () => doEndTurn(),
  'potion': (el) => {
    const res = usePotion(run, run.battle, Number(el.dataset.index));
    if (res.ok) { sfx.potion(); settleBattle(); }
  },
  'reward-card': (el) => { sfx.coin(); takeRewardCard(run, Number(el.dataset.index)); },
  'reward-skip': () => { sfx.click(); takeRewardCard(run, -1); },
  'rest-heal': () => { sfx.heal(); restHeal(run); showToast(run.message || 'Healed.'); },
  'rest-upgrade': () => { sfx.combo(); restUpgrade(run); showToast(run.message); },
  'shop-card': (el) => { if (shopBuyCard(run, Number(el.dataset.index))) sfx.coin(); },
  'shop-relic': () => { if (shopBuyRelic(run)) sfx.coin(); },
  'shop-potion': (el) => { if (shopBuyPotion(run, Number(el.dataset.index))) sfx.coin(); },
  'shop-remove': () => { if (shopRemoveCard(run)) sfx.click(); },
  'to-map': () => { sfx.click(); run.screen = 'map'; saveRun(run); },
  'event-choice': (el) => { sfx.click(); chooseEvent(run, Number(el.dataset.index)); },
  'treasure-take': () => { sfx.coin(); takeTreasure(run); },
  'deck': () => { showDeck = !showDeck; sfx.click(); },
  'close-deck': () => { showDeck = false; },
  'mute': () => { toggleMute(); },
};

function doPlayCard(index) {
  if (run.screen !== 'battle' || !run.battle) return;
  const hpBefore = run.hp;
  const res = playCard(run, run.battle, index);
  if (!res.ok) {
    showToast(res.why === 'not enough energy' ? '⚡ Not enough energy!' : 'Cannot play that.');
    return;
  }
  run.stats.cardsPlayed += 1;
  if (res.card.type === 'Attack') sfx.hit();
  else if (res.card.type === 'Power') sfx.combo();
  else sfx.card();
  if (res.burst) { sfx.combo(); showToast(`🌊 TIDE BURST — COMBO x${run.battle.combo}!`); }
  if (run.hp < hpBefore) sfx.hurt();
  settleBattle();
}

function doEndTurn() {
  if (run.screen !== 'battle' || !run.battle || run.battle.over) return;
  const hpBefore = run.hp;
  endTurn(run, run.battle);
  if (run.hp < hpBefore) sfx.hurt(); else sfx.turn();
  settleBattle();
}

stage.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el || !actions[el.dataset.action]) return;
  actions[el.dataset.action](el);
  render();
});

addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'd') { showDeck = !showDeck; render(); return; }
  if (key === 'm') { toggleMute(); render(); return; }
  if (showDeck) return;
  if (run.screen === 'title' && (key === 'enter' || key === ' ')) {
    event.preventDefault(); run.screen = 'map'; render(); return;
  }
  if (run.screen === 'battle') {
    if (key === ' ' || key === 'e') { event.preventDefault(); doEndTurn(); render(); }
    const n = Number(key);
    if (n >= 1 && n <= 9) { doPlayCard(n - 1); render(); }
  }
});

// Clear floaters shortly after they animate, except in screenshot scenes.
setInterval(() => {
  if (scene || !run.battle || run.battle.floaters.length === 0) return;
  run.battle.floaters = [];
  if (run.screen === 'battle') render();
}, 1400);

fitStage();
render();
