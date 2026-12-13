// Map screen: 11 floors of branching rooms climbing to the boss,
// drawn bottom (flooded dock) to top (lamp room). Reachable rooms
// pulse gold; the road ahead is always visible.

import { NODE_META, reachableNodes } from './map-gen.js';

const BOARD_W = 1120;
const BOARD_H = 540;

function nodePos(map, node) {
  const row = map.floors[node.floor - 1];
  const x = BOARD_W / 2 + (node.col - (row.length - 1) / 2) * 205;
  const y = BOARD_H - 30 - ((node.floor - 1) / 10) * (BOARD_H - 84);
  return { x, y };
}

export function mapHtml(run) {
  const map = run.map;
  const reachable = new Set(reachableNodes(map, run.currentNodeId).map((n) => n.id));
  let edges = '';
  for (const row of map.floors) {
    for (const node of row) {
      const a = nodePos(map, node);
      for (const nextId of node.next) {
        const b = nodePos(map, map.byId[nextId]);
        const hot = node.id === run.currentNodeId || (!run.currentNodeId && node.floor === 1);
        edges += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${hot ? '#e4572e' : 'rgba(7,59,76,.45)'}" stroke-width="${hot ? 5 : 3}" stroke-dasharray="7 6"/>`;
      }
    }
  }
  let nodes = '';
  for (const row of map.floors) {
    for (const node of row) {
      const { x, y } = nodePos(map, node);
      const meta = NODE_META[node.kind];
      const cls = ['map-node'];
      if (node.kind === 'boss') cls.push('boss-node');
      if (reachable.has(node.id)) cls.push('reachable');
      if (node.visited) cls.push('visited');
      if (node.id === run.currentNodeId) cls.push('current');
      nodes += `<div class="${cls.join(' ')}" style="left:${x}px;top:${y}px;border-color:${meta.color}"
        ${reachable.has(node.id) ? `data-action="map-node" data-id="${node.id}"` : ''}
        title="Floor ${node.floor}: ${meta.label}">${meta.glyph}
        <span class="node-floor">${node.floor}</span>
        ${node.kind === 'boss' ? '<span class="node-label">🐋 BOSS — FLOOR 11</span>' : ''}
        ${node.id === run.currentNodeId ? '<span class="node-label you">🏮 YOU</span>' : ''}
        ${reachable.has(node.id) ? `<span class="node-label">${meta.label}</span>` : ''}</div>`;
    }
  }
  const legend = Object.values(NODE_META).map((m) => `${m.glyph} ${m.label}`).join('<br>');
  return `
  <div class="screen map-screen">
    <div class="map-title">🗼 CLIMB THE SUNKEN LIGHTHOUSE</div>
    <div class="map-sub">Choose a glowing room. Every path ends at the Mother of the Drowned Light — floor 11.</div>
    <div class="map-board">
      <svg class="map-edges" viewBox="0 0 ${BOARD_W} ${BOARD_H}">${edges}</svg>
      ${nodes}
    </div>
    <div class="map-legend">${legend}</div>
  </div>`;
}
