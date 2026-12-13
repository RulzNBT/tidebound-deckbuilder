// Three keepers of the sunken lighthouse. Each has real HP, a real
// starter deck and a passive checked by battle.js.
export const HEROES = [
  { id: 'keeper', name: 'THE KEEPER', glyph: '🏮', hp: 72, gold: 60,
    passive: 'Combo bonus deals +2 damage.',
    blurb: 'Balanced lamp-tender. Chains cards into TIDE BURSTS.',
    deck: ['harpoon','harpoon','harpoon','harpoon','lantern-guard','lantern-guard','lantern-guard','lantern-guard','tide-slap','coral-blade'] },
  { id: 'diver', name: 'THE DIVER', glyph: '🤿', hp: 62, gold: 90,
    passive: 'Draw 1 extra card on turn 1 of each battle.',
    blurb: 'Fragile pearl-diver. Fast hands, deep pockets, soak combos.',
    deck: ['tide-slap','tide-slap','salt-spray','gull-feather','harpoon','harpoon','lantern-guard','lantern-guard','brine-lash','fog-step'] },
  { id: 'warden', name: 'THE WARDEN', glyph: '🛡️', hp: 86, gold: 40,
    passive: 'Start each battle with 8 Block and 2 Thorns.',
    blurb: 'Armored stair-warden. Outlasts everything the sea sends.',
    deck: ['barnacle-jab','barnacle-jab','shell-wall','kelp-wrap','harpoon','harpoon','lantern-guard','lantern-guard','lantern-guard','reef-wall'] },
];
export const HERO_BY_ID = Object.fromEntries(HEROES.map((h) => [h.id, h]));
export function heroDeck(heroId) {
  return (HERO_BY_ID[heroId] || HEROES[0]).deck.map((id) => ({ id, upgraded: false }));
}
