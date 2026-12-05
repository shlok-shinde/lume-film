// Sound and touch for the page's controls. Every sound is synthesised with the Web Audio API (no files to
// load), and every one comes with a short vibration: navigator.vibrate on Android, and on iOS 18+ the
// haptic tick Safari gives when a native switch toggles. One preference, remembered, turns both off.
// Phones keep a page silent until a tap has ended, so unlockAudio() runs on every tap and key press.

export type Feedback = "press" | "toggle" | "tick" | "snap" | "paper" | "shutter" | "ratchet" | "detent";

const KEY = "lume-feedback";
const EVENT = "lume-feedback-change";

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let lastTick = 0;
let lastRatchet = 0;
let lastRatchetBuzz = 0;
let lastDetent = 0;
let lastDetentBuzz = 0;
let slide: { src: AudioBufferSourceNode; filter: BiquadFilterNode; gain: GainNode } | null = null;
let slideIdle = 0;

export function feedbackOn(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

export function setFeedbackOn(on: boolean) {
  try {
    window.localStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
  window.dispatchEvent(new CustomEvent(EVENT, { detail: on }));
}

export function onFeedbackChange(fn: (on: boolean) => void) {
  const h = (e: Event) => fn((e as CustomEvent<boolean>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  // "suspended" before the first tap, "interrupted" on iOS after a call or a trip to another app
  if (ctx.state !== "running" && ctx.state !== "closed") ctx.resume().catch(() => {});
  return ctx;
}

// called from tap and key handlers, where phones allow audio to start: wakes the context and plays one
// silent sample, which is what finally unlocks Web Audio on iOS
export function unlockAudio() {
  if (!feedbackOn()) return;
  const ac = audio();
  if (!ac || ac.state === "running") return;
  try {
    const src = ac.createBufferSource();
    src.buffer = ac.createBuffer(1, 1, ac.sampleRate);
    src.connect(ac.destination);
    src.start(0);
  } catch {}
}

function noiseBuffer(ac: AudioContext) {
  if (noise) return noise;
  noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return noise;
}

// a filtered burst of noise: the body of every click, rustle and shutter
function burst(ac: AudioContext, o: { at?: number; freq: number; q?: number; dur: number; gain: number; type?: BiquadFilterType; attack?: number }) {
  const t = ac.currentTime + (o.at ?? 0);
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac);
  const f = ac.createBiquadFilter();
  f.type = o.type ?? "bandpass";
  f.frequency.value = o.freq;
  f.Q.value = o.q ?? 1;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.gain, t + (o.attack ?? 0.002));
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
  src.connect(f).connect(g).connect(ac.destination);
  src.start(t, Math.random() * 0.5);
  src.stop(t + o.dur + 0.02);
}

// a short pitched knock: gives a click its weight
function knock(ac: AudioContext, o: { at?: number; from: number; to: number; dur: number; gain: number; type?: OscillatorType }) {
  const t = ac.currentTime + (o.at ?? 0);
  const osc = ac.createOscillator();
  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(o.from, t);
  osc.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.gain, t + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + o.dur + 0.02);
}

const SOUNDS: Record<Feedback, (ac: AudioContext, pitch?: number) => void> = {
  // a soft, rounded tock: a button travelling to its stop
  press: (ac) => {
    knock(ac, { from: 210, to: 120, dur: 0.06, gain: 0.22 });
    burst(ac, { freq: 2600, q: 1.2, dur: 0.018, gain: 0.05 });
  },
  // a small metal switch
  toggle: (ac) => {
    burst(ac, { freq: 4200, q: 3, dur: 0.014, gain: 0.12, type: "bandpass" });
    knock(ac, { from: 1500, to: 900, dur: 0.025, gain: 0.035, type: "triangle" });
  },
  // one detent of the focus ring
  tick: (ac) => {
    burst(ac, { freq: 3400, q: 6, dur: 0.009, gain: 0.07 });
  },
  // the rangefinder images meeting: a firmer, lower click
  snap: (ac) => {
    knock(ac, { from: 760, to: 420, dur: 0.05, gain: 0.12, type: "triangle" });
    burst(ac, { freq: 2200, q: 2, dur: 0.03, gain: 0.1 });
  },
  // card stock moving against card stock
  paper: (ac) => {
    burst(ac, { freq: 1400, q: 0.6, dur: 0.16, gain: 0.05, attack: 0.03 });
    burst(ac, { at: 0.05, freq: 3200, q: 0.8, dur: 0.09, gain: 0.025, attack: 0.02 });
  },
  // the knurled ring passing under a fingertip: a very small, dry click
  ratchet: (ac) => {
    burst(ac, { freq: 5200 + Math.random() * 900, q: 5, dur: 0.006, gain: 0.03 });
  },
  // one click of the shutter speed dial: a spring-loaded ball dropping into its notch (bright click, a
  // knock through the top plate, a small rebound). pitch > 1 for the faster speeds, so the turn climbs
  detent: (ac, pitch = 1) => {
    burst(ac, { freq: 2900 * pitch, q: 4, dur: 0.012, gain: 0.12 });
    knock(ac, { from: 560 * pitch, to: 310 * pitch, dur: 0.035, gain: 0.08, type: "triangle" });
    burst(ac, { at: 0.019, freq: 4300 * pitch, q: 5, dur: 0.007, gain: 0.035 });
  },
  // a cloth focal-plane shutter: first curtain, a soft thump through the body, second curtain
  shutter: (ac) => {
    burst(ac, { freq: 1900, q: 1.1, dur: 0.035, gain: 0.32 });
    knock(ac, { from: 140, to: 70, dur: 0.07, gain: 0.2 });
    burst(ac, { at: 0.075, freq: 1500, q: 1.4, dur: 0.045, gain: 0.24 });
    burst(ac, { at: 0.16, freq: 5200, q: 2, dur: 0.02, gain: 0.05 });
  },
};

// many Android motors do not spin up at all for a pulse under ~5 ms
const VIBRATION: Record<Feedback, number | number[]> = {
  press: 14,
  toggle: 10,
  tick: 7,
  snap: [14, 30, 14],
  paper: 9,
  shutter: [16, 50, 22],
  ratchet: 5,
  detent: 8,
};

// only touch screens get the iOS fallback: on a desktop it would click a hidden control and could take
// focus from whatever the visitor is dragging
const touchScreen = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches && navigator.maxTouchPoints > 0;

function haptic(kind: Feedback) {
  if (typeof navigator === "undefined") return;
  if ("vibrate" in navigator && typeof navigator.vibrate === "function") {
    navigator.vibrate(VIBRATION[kind]);
    return;
  }
  if (!touchScreen()) return;
  // iOS Safari has no vibrate(); toggling a native switch inside a user gesture gives one haptic tick.
  // The switch is never rendered (display: none, in <head>), so it cannot take focus from a slider mid-drag.
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.setAttribute("switch", "");
  label.setAttribute("aria-hidden", "true");
  label.style.display = "none";
  label.appendChild(input);
  document.head.appendChild(label);
  label.click();
  label.remove();
}

export function feedback(kind: Feedback) {
  if (!feedbackOn()) return;
  if (kind === "tick") {
    const now = performance.now();
    if (now - lastTick < 35) return; // a fast turn of the ring should not become a buzz
    lastTick = now;
  }
  if (kind === "ratchet") {
    const now = performance.now();
    if (now - lastRatchet < 22) return;
    lastRatchet = now;
  }
  const ac = audio();
  if (ac) {
    try {
      SOUNDS[kind](ac);
    } catch {}
  }
  if (kind === "ratchet") {
    // the knurl buzzes at most 16 times a second: a texture under the finger, not a motor
    const now = performance.now();
    if (now - lastRatchetBuzz < 60) return;
    lastRatchetBuzz = now;
  }
  haptic(kind);
}

// A sound for something the scroll did (the rack focus snapping sharp, the shutter firing, a dial
// detent): sound only, never a vibration, and only once a tap has already woken the audio. Scrolling
// alone never starts sound on a page.
export function scrollSound(kind: Feedback) {
  if (!feedbackOn() || !ctx || ctx.state !== "running") return;
  if (kind === "tick") {
    const now = performance.now();
    if (now - lastTick < 35) return;
    lastTick = now;
  }
  try {
    SOUNDS[kind](ctx);
  } catch {}
}

// The shutter dial turning under the scroll: its detent click, and on Android a short buzz per detent.
// Browsers only allow either once the visitor has tapped or clicked the page at least once (the audio
// context is running, userActivation.hasBeenActive), so scrolling alone stays silent and still. iOS
// Safari offers no haptics outside a tap, so there the dial only clicks.
export function scrollFeedback(kind: Feedback, pitch = 1) {
  if (!feedbackOn() || typeof window === "undefined") return;
  const now = performance.now();
  if (now - lastDetent < 14) return; // at most one click a frame: a fling is a quick run of clicks, not a smear
  lastDetent = now;
  if (ctx && ctx.state === "running") {
    try {
      SOUNDS[kind](ctx, pitch);
    } catch {}
  }
  const activated = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation?.hasBeenActive;
  if (activated && typeof navigator.vibrate === "function" && now - lastDetentBuzz >= 45) {
    lastDetentBuzz = now;
    navigator.vibrate(VIBRATION[kind]);
  }
}

// ---------- the focus helicoid: a damped, continuous friction while the ring turns ----------

function slideStart(ac: AudioContext) {
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac);
  src.loop = true;
  const filter = ac.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 900;
  filter.Q.value = 0.9;
  const gain = ac.createGain();
  gain.gain.value = 0;
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start();
  slide = { src, filter, gain };
}

function slideEnd() {
  if (!slide || !ctx) return;
  const { src, gain } = slide;
  const t = ctx.currentTime;
  gain.gain.cancelScheduledValues(t);
  gain.gain.setTargetAtTime(0, t, 0.03);
  src.stop(t + 0.25);
  slide = null;
}

// speed in ring units per millisecond: the friction swells and brightens with the speed of the turn and
// dies away on its own when the hand stops. It starts with the first movement and ends after a moment
// of stillness, so it needs no pointerup (phones often send pointercancel to a native slider instead).
export function slideMove(speed: number) {
  if (!feedbackOn()) return;
  const ac = audio();
  if (!ac) return;
  if (!slide) slideStart(ac);
  const t = ac.currentTime;
  const s = Math.min(speed, 4);
  slide!.gain.gain.cancelScheduledValues(t);
  slide!.gain.gain.setTargetAtTime(Math.min(0.075, 0.012 + s * 0.022), t, 0.02);
  slide!.gain.gain.setTargetAtTime(0, t + 0.07, 0.05);
  slide!.filter.frequency.setTargetAtTime(700 + s * 650, t, 0.04);
  window.clearTimeout(slideIdle);
  slideIdle = window.setTimeout(slideEnd, 300);
}
