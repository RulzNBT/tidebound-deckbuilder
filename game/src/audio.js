// Synthesized WebAudio sound: no audio files, every effect is an
// oscillator envelope. A mute toggle lives in the HUD (key M).

let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.12, slideTo = null, delay = 0) {
  if (muted) return;
  const ac = ensureCtx();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  card: () => tone(520, 0.12, 'triangle', 0.1, 780),
  hit: () => { tone(180, 0.16, 'square', 0.08, 70); tone(90, 0.2, 'sine', 0.14, 45); },
  block: () => tone(300, 0.14, 'triangle', 0.1, 240),
  hurt: () => tone(220, 0.22, 'sawtooth', 0.07, 110),
  combo: () => { tone(660, 0.14, 'triangle', 0.12); tone(880, 0.16, 'triangle', 0.12, null, 0.09); tone(1320, 0.22, 'triangle', 0.12, null, 0.18); },
  potion: () => tone(440, 0.25, 'sine', 0.1, 990),
  coin: () => { tone(990, 0.1, 'square', 0.05); tone(1320, 0.16, 'square', 0.05, null, 0.07); },
  heal: () => tone(523, 0.3, 'sine', 0.09, 784),
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.32, 'triangle', 0.11, null, i * 0.13)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, 'sine', 0.1, null, i * 0.18)),
  click: () => tone(700, 0.06, 'triangle', 0.06),
  turn: () => tone(392, 0.14, 'triangle', 0.08, 523),
};

export function toggleMute() {
  muted = !muted;
  return muted;
}
export function isMuted() { return muted; }
