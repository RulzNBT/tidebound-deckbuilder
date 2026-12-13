// Hand-drawn SVG scenery: the sunken lighthouse, the keeper, waves,
// bubbles and light rays. All inline markup — zero image files.

export function backdropSvg() {
  return `
  <svg class="backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7fe7dc"/><stop offset="0.45" stop-color="#c9f5e3"/>
        <stop offset="0.75" stop-color="#fdf3d8"/><stop offset="1" stop-color="#ffe3c2"/>
      </linearGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#19b8a6"/><stop offset="1" stop-color="#0b6e7e"/>
      </linearGradient>
      <radialGradient id="sunGlow"><stop offset="0" stop-color="#fff7cc"/><stop offset="1" stop-color="#fff7cc" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#sky)"/>
    <circle cx="1080" cy="105" r="190" fill="url(#sunGlow)"/>
    <circle cx="1080" cy="105" r="52" fill="#ffdf6b" stroke="#ffb703" stroke-width="6"/>
    <g opacity="0.85" fill="#ffffff">
      <ellipse cx="240" cy="90" rx="120" ry="26"/><ellipse cx="330" cy="72" rx="80" ry="22"/>
      <ellipse cx="760" cy="64" rx="100" ry="20"/><ellipse cx="840" cy="50" rx="64" ry="16"/>
    </g>
    <g opacity="0.5" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round">
      <path d="M120 170 q14 -12 28 0 q14 -12 28 0"/><path d="M560 130 q12 -10 24 0 q12 -10 24 0"/>
      <path d="M920 190 q12 -10 24 0 q12 -10 24 0"/>
    </g>
    <!-- the sunken lighthouse, leaning out of the sea -->
    <g transform="translate(96,150) rotate(-4)">
      <polygon points="0,420 34,60 96,60 130,420" fill="#fff8ec" stroke="#0b6e7e" stroke-width="5"/>
      <polygon points="12,330 118,330 124,420 6,420" fill="#ff6b5e"/>
      <polygon points="24,205 106,205 112,275 18,275" fill="#ff6b5e"/>
      <polygon points="30,105 100,105 104,150 26,150" fill="#ff6b5e"/>
      <rect x="28" y="18" width="74" height="48" rx="8" fill="#ffd166" stroke="#0b6e7e" stroke-width="5"/>
      <polygon points="14,20 65,-34 116,20" fill="#0b6e7e"/>
      <circle cx="65" cy="42" r="15" fill="#fff3b0"/>
      <rect x="52" y="360" width="26" height="60" rx="12" fill="#073b4c"/>
      <circle cx="65" cy="240" r="11" fill="#073b4c"/><circle cx="65" cy="140" r="11" fill="#073b4c"/>
    </g>
    <path d="M0 560 Q 160 520 320 560 T 640 560 T 960 560 T 1280 560 V720 H0 Z" fill="url(#sea)" opacity="0.92"/>
    <path d="M0 600 Q 200 565 400 600 T 800 600 T 1280 600 V720 H0 Z" fill="#0a5c6b" opacity="0.75"/>
    <g fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.8">
      <path d="M60 585 q30 -16 60 0"/><path d="M420 620 q30 -16 60 0"/>
      <path d="M900 590 q30 -16 60 0"/><path d="M1120 640 q30 -16 60 0"/>
      <path d="M240 655 q30 -16 60 0"/><path d="M660 665 q30 -16 60 0"/>
    </g>
  </svg>`;
}

export function bubblesHtml(count = 26) {
  let out = '<div class="bubbles" aria-hidden="true">';
  for (let i = 0; i < count; i++) {
    const left = (i * 137) % 100;
    const size = 5 + ((i * 53) % 14);
    const delay = (i * 0.7) % 9;
    const dur = 7 + ((i * 31) % 8);
    out += `<span style="left:${left}%;width:${size}px;height:${size}px;animation-delay:${delay}s;animation-duration:${dur}s"></span>`;
  }
  return out + '</div>';
}

export function keeperSvg() {
  return `
  <svg class="keeper-art" viewBox="0 0 200 260" aria-hidden="true">
    <ellipse cx="100" cy="246" rx="72" ry="12" fill="#073b4c" opacity="0.25"/>
    <polygon points="62,248 74,120 126,120 140,248" fill="#0e7c86" stroke="#073b4c" stroke-width="5"/>
    <polygon points="74,120 100,248 126,120" fill="#12a5b4"/>
    <rect x="70" y="168" width="62" height="12" fill="#ffd166" stroke="#073b4c" stroke-width="3"/>
    <circle cx="100" cy="86" r="34" fill="#ffd9b3" stroke="#073b4c" stroke-width="5"/>
    <path d="M72 96 q28 30 56 0 l-4 34 q-24 14 -48 0 Z" fill="#f4f1de" stroke="#073b4c" stroke-width="4"/>
    <polygon points="52,66 148,66 128,34 72,34" fill="#ff6b5e" stroke="#073b4c" stroke-width="5"/>
    <rect x="46" y="62" width="108" height="12" rx="6" fill="#073b4c"/>
    <circle cx="88" cy="84" r="4.5" fill="#073b4c"/><circle cx="114" cy="84" r="4.5" fill="#073b4c"/>
    <path d="M132 140 q34 10 40 44" fill="none" stroke="#0e7c86" stroke-width="17" stroke-linecap="round"/>
    <g transform="translate(158,176)">
      <circle r="34" fill="#ffd166" opacity="0.35"/>
      <rect x="-15" y="-20" width="30" height="42" rx="7" fill="#ffd166" stroke="#073b4c" stroke-width="4"/>
      <circle cy="1" r="9" fill="#fff3b0"/>
      <path d="M-10 -20 q10 -14 20 0" fill="none" stroke="#073b4c" stroke-width="4"/>
    </g>
    <path d="M70 140 q-30 16 -26 48" fill="none" stroke="#0e7c86" stroke-width="17" stroke-linecap="round"/>
  </svg>`;
}

export function enemyMedallion(enemy) {
  const boss = enemy.tier === 'boss';
  return `
  <div class="enemy-art ${boss ? 'boss-art' : ''}">
    <svg class="enemy-ring" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="#ffffff" opacity="0.55"/>
      <circle cx="100" cy="100" r="92" fill="none" stroke="${boss ? '#c1121f' : '#0b6e7e'}" stroke-width="6" stroke-dasharray="10 8"/>
      <path d="M14 150 Q 55 128 100 150 T 186 150" fill="none" stroke="#19b8a6" stroke-width="9" stroke-linecap="round"/>
      <path d="M24 172 Q 62 154 100 172 T 176 172" fill="none" stroke="#0b6e7e" stroke-width="7" stroke-linecap="round" opacity="0.7"/>
    </svg>
    <span class="enemy-glyph">${enemy.glyph}</span>
  </div>`;
}
