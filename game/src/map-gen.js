// Branching map generation: 11 floors of rooms climbing the sunken
// lighthouse, from the flooded dock (floor 1) to the lamp room where
// the Mother of the Drowned Light waits (floor 11, the boss).
// Node kinds: battle, elite, rest, shop, event, treasure, boss.

export const FLOORS = 11;

export const NODE_META = {
  battle:   { glyph: '⚔️', label: 'Battle',   color: '#e4572e' },
  elite:    { glyph: '👹', label: 'Elite',    color: '#b83a5e' },
  rest:     { glyph: '🔥', label: 'Rest',     color: '#f2a541' },
  shop:     { glyph: '🛒', label: 'Shop',     color: '#2a9d8f' },
  event:    { glyph: '❓', label: 'Event',    color: '#7b5ea7' },
  treasure: { glyph: '💎', label: 'Treasure', color: '#e9c46a' },
  boss:     { glyph: '🐋', label: 'BOSS',     color: '#c1121f' },
};

function kindForFloor(rng, floor) {
  if (floor === 1) return 'battle';
  if (floor === FLOORS) return 'boss';
  if (floor === FLOORS - 1) return 'rest';
  if (floor === 6) return rng.weighted([['treasure', 2], ['event', 1], ['shop', 1]]);
  return rng.weighted([
    ['battle', 52], ['elite', 13], ['rest', 12],
    ['shop', 9], ['event', 14],
  ]);
}

export function generateMap(rng) {
  const floors = [];
  for (let f = 1; f <= FLOORS; f++) {
    const width = f === 1 ? 3 : f === FLOORS ? 1 : rng.int(2, 4);
    const row = [];
    for (let i = 0; i < width; i++) {
      row.push({
        id: `f${f}n${i}`,
        floor: f,
        col: i,
        kind: kindForFloor(rng, f),
        next: [],
        visited: false,
      });
    }
    // Guarantee at least one elite and one rest in the middle climb.
    if (f === 3 && row.every((n) => n.kind === 'battle')) row[row.length - 1].kind = 'event';
    if (f === 4 && !row.some((n) => n.kind === 'shop')) row[row.length - 1].kind = 'shop';
    if (f === 5 && !row.some((n) => n.kind === 'elite')) row[0].kind = 'elite';
    if (f === 7 && !row.some((n) => n.kind === 'rest')) row[0].kind = 'rest';
    if (f === 8 && !row.some((n) => n.kind === 'rest')) row[row.length - 1].kind = 'rest';
    floors.push(row);
  }
  // Wire edges: each node connects to 1-2 nodes on the floor above,
  // and every node above keeps at least one incoming path.
  for (let f = 0; f < FLOORS - 1; f++) {
    const here = floors[f];
    const above = floors[f + 1];
    for (const node of here) {
      const near = above
        .map((target, idx) => ({ target, dist: Math.abs(idx / Math.max(1, above.length - 1) - node.col / Math.max(1, here.length - 1)) }))
        .sort((a, b) => a.dist - b.dist);
      node.next.push(near[0].target.id);
      if (near[1] && rng.chance(0.45)) node.next.push(near[1].target.id);
    }
    for (const target of above) {
      if (!here.some((n) => n.next.includes(target.id))) {
        rng.pick(here).next.push(target.id);
      }
    }
  }
  const byId = {};
  for (const row of floors) for (const node of row) byId[node.id] = node;
  return { floors, byId };
}

export function reachableNodes(map, currentId) {
  if (!currentId) return map.floors[0].slice();
  const current = map.byId[currentId];
  return current.next.map((id) => map.byId[id]);
}
