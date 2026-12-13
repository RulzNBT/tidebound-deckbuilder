// Sea-creature roster for the sunken lighthouse: 24 regular enemies,
// 5 elites and the boss (30 foes). Each has an intent pattern the player reads
// before committing energy — attack numbers, buffs, summons, debuffs.
// Intent kinds: atk (n damage x hits), block, buff (+strength),
// debuff (weakens the keeper), summon (calls a minion), charge (telegraph).

const E = (id, name, glyph, hp, tier, pattern, flavor) =>
  ({ id, name, glyph, hp, tier, pattern, flavor });

export const ENEMIES = [
  E('crab', 'Reef Crab', '🦀', 34, 'normal',
    [{ kind: 'atk', n: 7 }, { kind: 'block', n: 8 }, { kind: 'atk', n: 9 }],
    'Its shell is a stolen door of the lighthouse.'),
  E('jelly', 'Lantern Jelly', '🪼', 28, 'normal',
    [{ kind: 'atk', n: 5, hits: 2 }, { kind: 'debuff', n: 1 }, { kind: 'atk', n: 8 }],
    'It glows with light it did not earn.'),
  E('eel', 'Copper Eel', '🐍', 30, 'normal',
    [{ kind: 'atk', n: 6 }, { kind: 'atk', n: 6 }, { kind: 'buff', n: 2 }],
    'Sparks run down its spine like wet wire.'),
  E('urchin', 'Spine Urchin', '🦔', 26, 'normal',
    [{ kind: 'block', n: 10 }, { kind: 'atk', n: 11 }, { kind: 'block', n: 6 }],
    'A ball of needles guarding a pearl heart.'),
  E('gull', 'Drowned Gull', '🐦', 24, 'normal',
    [{ kind: 'atk', n: 4, hits: 3 }, { kind: 'atk', n: 7 }, { kind: 'debuff', n: 1 }],
    'It still screams at a sky it cannot reach.'),
  E('octo', 'Ink Octopus', '🐙', 40, 'normal',
    [{ kind: 'debuff', n: 2 }, { kind: 'atk', n: 10 }, { kind: 'atk', n: 6, hits: 2 }],
    'Eight arms, all of them pickpockets.'),
  E('turtle', 'Barnacle Turtle', '🐢', 52, 'normal',
    [{ kind: 'block', n: 12 }, { kind: 'atk', n: 12 }, { kind: 'buff', n: 2 }],
    'Older than the tower. Slower than the tide.'),
  E('shark', 'Glass Shark', '🦈', 44, 'normal',
    [{ kind: 'charge', n: 0 }, { kind: 'atk', n: 18 }, { kind: 'atk', n: 9 }],
    'You see the teeth before you see the shark.'),
  E('siren', 'Reef Siren', '🧜‍♀️', 38, 'normal',
    [{ kind: 'debuff', n: 2 }, { kind: 'atk', n: 9 }, { kind: 'buff', n: 3 }],
    'Her song is the fog bell, played backwards.'),
  E('squid', 'Banner Squid', '🦑', 42, 'normal',
    [{ kind: 'atk', n: 8 }, { kind: 'summon', n: 1 }, { kind: 'atk', n: 7, hits: 2 }],
    'It raises flags for a fleet long sunk.'),

  E('starfish', 'Regenerating Starfish', '⭐', 30, 'normal',
    [{ kind: 'atk', n: 6 }, { kind: 'block', n: 8 }, { kind: 'buff', n: 2 }],
    'Cut off an arm and it grows two opinions.'),
  E('hermit', 'Armored Hermit', '🐚', 44, 'normal',
    [{ kind: 'block', n: 12 }, { kind: 'atk', n: 11 }, { kind: 'atk', n: 7, hits: 2 }],
    'Its house is a shipwreck porthole.'),
  E('stingray', 'Velvet Stingray', '🦇', 36, 'normal',
    [{ kind: 'atk', n: 9 }, { kind: 'debuff', n: 1 }, { kind: 'atk', n: 6, hits: 2 }],
    'It glides like a shadow with a stinger.'),
  E('moray', 'Moray of the Grate', '🐍', 38, 'normal',
    [{ kind: 'charge', n: 0 }, { kind: 'atk', n: 16 }, { kind: 'atk', n: 8 }],
    'Two jaws. The second one is the surprise.'),
  E('angler', 'Lantern Angler', '🐡', 34, 'normal',
    [{ kind: 'debuff', n: 2 }, { kind: 'atk', n: 10 }, { kind: 'buff', n: 2 }],
    'It fishes for keepers with stolen light.'),
  E('puffer', 'Powder Puffer', '🐡', 28, 'normal',
    [{ kind: 'block', n: 6 }, { kind: 'atk', n: 7, hits: 2 }, { kind: 'buff', n: 3 }],
    'Do not hug the balloon fish.'),
  E('nautilus', 'Nautilus Knight', '🐚', 48, 'normal',
    [{ kind: 'block', n: 14 }, { kind: 'atk', n: 13 }, { kind: 'debuff', n: 1 }],
    'A spiral shell, a lance of coral, no mercy.'),
  E('manta', 'Moon Manta', '🌙', 42, 'normal',
    [{ kind: 'atk', n: 8, hits: 2 }, { kind: 'block', n: 10 }, { kind: 'atk', n: 14 }],
    'It eclipses the lamp room window.'),
  E('lobster', 'Boiler Lobster', '🦞', 46, 'normal',
    [{ kind: 'atk', n: 12 }, { kind: 'buff', n: 2 }, { kind: 'atk', n: 6, hits: 3 }],
    'Steam whistles from its cracked shell.'),
  E('anemone', 'Grave Anemone', '🌸', 32, 'normal',
    [{ kind: 'debuff', n: 2 }, { kind: 'atk', n: 5, hits: 3 }, { kind: 'block', n: 9 }],
    'Beautiful. Hungry. Patient.'),
  E('cuttlefish', 'Cuttlefish Oracle', '🦑', 40, 'normal',
    [{ kind: 'debuff', n: 1 }, { kind: 'atk', n: 11 }, { kind: 'summon', n: 1 }],
    'It changes color to match your fear.'),
  E('narwhal', 'Narwhal Lancer', '🦄', 50, 'normal',
    [{ kind: 'charge', n: 0 }, { kind: 'atk', n: 19 }, { kind: 'block', n: 8 }],
    'The unicorn of the sea holds a grudge.'),
  E('hagfish', 'Slime Hagfish', '🪱', 26, 'normal',
    [{ kind: 'atk', n: 5, hits: 2 }, { kind: 'debuff', n: 2 }, { kind: 'atk', n: 9 }],
    'More slime than fish, more spite than slime.'),
  E('lantern-shark', 'Lantern Shark', '🦈', 54, 'normal',
    [{ kind: 'atk', n: 13 }, { kind: 'atk', n: 7, hits: 2 }, { kind: 'buff', n: 2 }],
    'It swallowed a lamp and liked the taste.'),
  E('elite-leviathan-calf', 'Leviathan Calf', '🐋', 118, 'elite',
    [{ kind: 'atk', n: 12, hits: 2 }, { kind: 'charge', n: 0 }, { kind: 'atk', n: 24 }, { kind: 'summon', n: 1 }],
    'A baby, by leviathan standards.'),
  E('elite-bell-warden', 'Warden of the Sunken Bell', '🔔', 104, 'elite',
    [{ kind: 'debuff', n: 2 }, { kind: 'atk', n: 14 }, { kind: 'block', n: 18 }, { kind: 'atk', n: 9, hits: 3 }],
    'Every toll shakes the stairs loose.'),
  E('elite-coral-tyrant', 'Coral Tyrant', '🪸', 126, 'elite',
    [{ kind: 'block', n: 16 }, { kind: 'buff', n: 3 }, { kind: 'atk', n: 17 }, { kind: 'atk', n: 8, hits: 3 }],
    'It crowned itself king of the reef.'),
  E('elite-kraken', 'Young Kraken', '🦑', 96, 'elite',
    [{ kind: 'atk', n: 9, hits: 2 }, { kind: 'summon', n: 1 }, { kind: 'atk', n: 16 }, { kind: 'buff', n: 2 }],
    'Not yet the terror of maps. Practising.'),
  E('elite-warden', 'Warden of the Deep Stair', '🗿', 110, 'elite',
    [{ kind: 'block', n: 16 }, { kind: 'atk', n: 15 }, { kind: 'debuff', n: 2 }, { kind: 'atk', n: 8, hits: 3 }],
    'It kept the stairs when the sea came in. It keeps them still.'),
  E('boss', 'MOTHER OF THE DROWNED LIGHT', '🐋', 198, 'boss',
    [{ kind: 'atk', n: 14 }, { kind: 'summon', n: 1 }, { kind: 'charge', n: 0 },
     { kind: 'atk', n: 26 }, { kind: 'buff', n: 3 }, { kind: 'atk', n: 10, hits: 3 }],
    'She swallowed the lamp a century ago. It still burns in her belly.'),
];

export const ENEMY_BY_ID = Object.fromEntries(ENEMIES.map((e) => [e.id, e]));

export function encounterFor(rng, floor, kind) {
  if (kind === 'boss') return ['boss'];
  if (kind === 'elite') {
    const elite = rng.pick(['elite-kraken', 'elite-warden', 'elite-leviathan-calf', 'elite-bell-warden', 'elite-coral-tyrant']);
    return floor >= 8 ? [elite, rng.pick(['jelly', 'gull', 'eel'])] : [elite];
  }
  const pool = floor <= 3
    ? ['crab', 'jelly', 'gull', 'urchin', 'eel', 'starfish', 'hagfish', 'puffer']
    : floor <= 7
      ? ['crab', 'jelly', 'eel', 'octo', 'turtle', 'shark', 'siren', 'squid', 'stingray', 'moray', 'angler', 'anemone', 'cuttlefish', 'hermit']
      : ['octo', 'turtle', 'shark', 'siren', 'squid', 'nautilus', 'manta', 'lobster', 'narwhal', 'lantern-shark', 'moray', 'cuttlefish'];
  const count = floor <= 1 ? 1 : rng.weighted([[1, 3], [2, 5], [3, 2]]);
  const group = [];
  for (let i = 0; i < count; i++) group.push(rng.pick(pool));
  return group;
}

export function intentLabel(intent, strength = 0) {
  if (!intent) return '';
  switch (intent.kind) {
    case 'atk': {
      const n = intent.n + strength;
      return intent.hits > 1 ? `⚔ ${n}×${intent.hits}` : `⚔ ${n}`;
    }
    case 'block': return `🛡 ${intent.n}`;
    case 'buff': return `⬆ +${intent.n} STR`;
    case 'debuff': return `⬇ WEAKEN ${intent.n}`;
    case 'summon': return '🐚 SUMMON';
    case 'charge': return '⚠ CHARGING!';
    default: return '?';
  }
}
