// Run state: one climb of the sunken lighthouse. Holds the keeper's
// HP, gold, deck, relics, potion belt and statistics across rooms.

import { makeRng } from './rng.js';
import { HERO_BY_ID, heroDeck } from './heroes.js';
import { generateMap } from './map-gen.js';

export function createRun(seed, opts = {}) {
  const rng = makeRng(seed);
  const hero = HERO_BY_ID[opts.hero] || HERO_BY_ID.keeper;
  return {
    seed,
    rng,
    hero: hero.id,
    ascension: Math.max(0, Math.min(5, opts.ascension || 0)),
    hp: hero.hp,
    maxHp: hero.hp,
    gold: hero.gold,
    deck: heroDeck(hero.id),
    relics: [],
    potions: ['heal', 'blast', null],
    map: generateMap(rng),
    currentNodeId: null,
    floor: 0,
    screen: 'title', // title | map | battle | reward | rest | shop | event | treasure | end
    battle: null,
    pendingReward: null,
    shopStock: null,
    eventState: null,
    message: '',
    stats: {
      battlesWon: 0, elitesWon: 0, cardsPlayed: 0,
      bestCombo: 0, goldEarned: 0, floorsClimbed: 0, result: null,
    },
  };
}

export function gainGold(run, amount) {
  let mult = 1;
  if (run.relics.includes('golden-compass')) mult *= 1.25;
  if (run.relics.includes('gilded-abacus')) mult *= 1.25;
  mult *= 1 + (run.ascension || 0) * 0.1;
  const total = Math.round(amount * mult);
  run.gold += total;
  run.stats.goldEarned += total;
  return total;
}

export function gainRelic(run, relicId) {
  if (run.relics.includes(relicId)) return false;
  run.relics.push(relicId);
  if (relicId === 'keepers-ring') {
    run.maxHp += 12;
    run.hp = Math.min(run.maxHp, run.hp + 12);
  }
  if (relicId === 'whale-rib') {
    run.maxHp += 18;
    run.hp = Math.min(run.maxHp, run.hp + 18);
  }
  return true;
}

export function unownedRelics(run, allRelics) {
  return allRelics.filter((r) => !run.relics.includes(r.id));
}

export function healKeeper(run, amount) {
  const before = run.hp;
  run.hp = Math.min(run.maxHp, run.hp + amount);
  return run.hp - before;
}

// Save & continue: the run (minus rng/battle) persists in localStorage
// whenever the keeper is on the map; the title screen offers Continue.
const SAVE_KEY = 'tidebound-save-v3';
export function saveRun(run) {
  try {
    const visited = [];
    for (const floor of run.map.floors) for (const n of floor) if (n.visited) visited.push(n.id);
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      seed: run.seed, hero: run.hero, ascension: run.ascension,
      hp: run.hp, maxHp: run.maxHp, gold: run.gold, deck: run.deck,
      relics: run.relics, potions: run.potions, floor: run.floor,
      currentNodeId: run.currentNodeId, visited, stats: run.stats,
    }));
  } catch (e) { /* storage unavailable: play on without saving */ }
}
export function hasSave() {
  try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; }
}
export function loadRun() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    const run = createRun(d.seed, { hero: d.hero, ascension: d.ascension });
    Object.assign(run, {
      hp: d.hp, maxHp: d.maxHp, gold: d.gold, deck: d.deck,
      relics: d.relics, potions: d.potions, floor: d.floor,
      currentNodeId: d.currentNodeId, stats: d.stats, screen: 'map',
    });
    for (const id of d.visited || []) if (run.map.byId[id]) run.map.byId[id].visited = true;
    return run;
  } catch (e) { return null; }
}
export function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
}
