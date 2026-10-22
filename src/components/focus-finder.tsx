"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Folder, { FOLDERS } from "@/components/folder";
import { feedback, slideMove } from "@/lib/feedback";

const PHOTO = "/archive/sq/street.jpg";
const SUBJECT_M = 4; // the lantern post the patch sits on, about four metres away
const NEAREST_M = 0.7;
const MAX_INV = 1 / NEAREST_M;
const SCALE = [0.7, 1, 1.5, 2, 3, 5, 10, Infinity];
const FRAMES = { 35: 7, 50: 17, 90: 30 } as const; // frameline inset, % of the view
type Frame = keyof typeof FRAMES;

// The patch, in % of the view
const PATCH = { x: 39, y: 41, w: 22, h: 16 };

const toValue = (m: number) => (m === Infinity ? 1000 : Math.round(1000 * (1 - 1 / m / MAX_INV)));
const toInverse = (v: number) => MAX_INV * (1 - v / 1000);
const fmt = (inv: number) => (inv < 0.02 ? "infinity" : `${(1 / inv).toFixed(1 / inv < 3 ? 1 : 0)} m`);
const offsetOf = (v: number) => (toInverse(v) - 1 / SUBJECT_M) * 22; // ghost image shift, % of the view width
const isSharp = (v: number) => Math.abs(offsetOf(v)) < 0.55;
const INITIAL = 380;
const RATCHET = 14; // ring units between two clicks of the knurling

function words(v: number) {
  const inv = toInverse(v);
  if (isSharp(v)) return `Sharp at ${fmt(inv)}. The patch shows one image.`;
  const near = 1 / inv < SUBJECT_M;
  return `Focused at ${fmt(inv)}. The post is ${near ? "further away" : "closer"}, turn ${near ? "towards infinity" : "back"}.`;
}

export default function FocusFinder() {
  // the ring belongs to the browser (an uncontrolled input), so it never snaps back mid-drag; the ghost
  // image follows it directly, and React only re-renders when the words of the readout change
  const [shown, setShown] = useState(INITIAL);
  const [frame, setFrame] = useState<Frame>(50);
  const ring = useRef<HTMLInputElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const current = useRef(INITIAL);
  const motion = useRef({ t: 0, travel: 0, keys: false });
  const drag = useRef<{ x: number; v: number; w: number } | null>(null);

  // turning the ring: friction while it moves, the knurl under the finger, a detent at every engraved
  // distance, and a firmer click when the two images meet
  const turn = (next: number) => {
    const prev = current.current;
    if (next === prev) return;
    current.current = next;
    const lo = Math.min(prev, next), hi = Math.max(prev, next);
    if (SCALE.some((m) => { const v = toValue(m); return v > lo && v <= hi; })) feedback("tick");
    if (isSharp(next) && !isSharp(prev)) feedback("snap");
    const m = motion.current, now = performance.now();
    m.travel += hi - lo;
    if (m.travel >= RATCHET) { m.travel %= RATCHET; feedback("ratchet"); }
    if (!m.keys) slideMove((hi - lo) / Math.max(8, now - m.t)); // arrow keys click, they do not slide
    m.t = now;
    const g = ghost.current;
    if (g) {
      g.style.transform = `translateX(${offsetOf(next)}%)`;
      g.style.opacity = isSharp(next) ? "0" : "0.62";
    }
    ring.current?.setAttribute("aria-valuetext", `Focused at ${fmt(toInverse(next))}`);
    if (words(next) !== words(prev)) setShown(next);
  };

  // a hand takes the ring: the next turn is measured from now, and it slides rather than clicks
  const holdRing = () => {
    motion.current.t = performance.now();
    motion.current.keys = false;
  };

  const layer = (extra: CSSProperties): CSSProperties => ({
    position: "absolute",
    width: `${(100 / PATCH.w) * 100}%`,
    height: `${(100 / PATCH.h) * 100}%`,
    left: `${(-PATCH.x / PATCH.w) * 100}%`,
    top: `${(-PATCH.y / PATCH.h) * 100}%`,
    backgroundImage: `url(${PHOTO})`,
    backgroundSize: "cover",
    ...extra,
  });

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, v: current.current, w: e.currentTarget.getBoundingClientRect().width };
    e.currentTarget.setPointerCapture(e.pointerId);
    holdRing();
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const { x, v, w } = drag.current;
    const next = Math.max(0, Math.min(1000, Math.round(v + ((e.clientX - x) / w) * 900)));
    if (ring.current) ring.current.value = String(next);
    turn(next);
  };
  const onUp = () => (drag.current = null);

  const inset = FRAMES[frame];

  return (
    <Folder id="focusing" tab="Focusing" tabAt={0.24} colour={FOLDERS.focus} className="grid min-h-[88svh] grid-cols-1 gap-10 px-[clamp(16px,4vw,64px)] pb-12 pt-[clamp(40px,4vw,64px)] lg:grid-cols-2">
      <div className="flex items-center justify-center">
        <figure className="w-full max-w-[min(100%,calc(88svh-40px))]">
          <div className="body-shell">
          <div
            className="relative aspect-square touch-none select-none overflow-clip rounded-[24px] bg-ink cursor-ew-resize"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <Image src={PHOTO} alt="A street in Kyoto hung with lanterns and flags, around 1890, seen through the viewfinder" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover brightness-[0.82]" />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path
                d={`M${inset} ${inset + 8} V${inset} H${inset + 8} M${100 - inset - 8} ${inset} H${100 - inset} V${inset + 8} M${100 - inset} ${100 - inset - 8} V${100 - inset} H${100 - inset - 8} M${inset + 8} ${100 - inset} H${inset} V${100 - inset - 8}`}
                fill="none" stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round"
                style={{ transition: "d 300ms cubic-bezier(0.22,1,0.36,1)" }}
              />
            </svg>
            <div
              className="absolute overflow-clip rounded-md"
              style={{ left: `${PATCH.x}%`, top: `${PATCH.y}%`, width: `${PATCH.w}%`, height: `${PATCH.h}%` }}
              aria-hidden="true"
            >
              <div style={layer({ filter: "brightness(1.12)" })} />
              <div
                ref={ghost}
                style={layer({
                  transform: `translateX(${offsetOf(INITIAL)}%)`,
                  opacity: 0.62,
                  willChange: "transform, opacity",
                  mixBlendMode: "screen",
                  filter: "sepia(1) saturate(2.6) hue-rotate(-12deg) brightness(1.1)",
                  transition: "opacity 200ms ease",
                })}
              />
            </div>
            <div className="glass" aria-hidden="true" />
          </div>
          </div>
          <figcaption className="mt-3 text-small text-muted">
            A street in Kyoto around 1890, framed for a {frame} mm lens. Drag across it, or use the focus ring.
          </figcaption>
        </figure>
      </div>

      <div className="flex flex-col gap-10 lg:py-6 lg:pr-4">
        <div role="tablist" aria-label="Framelines" className="segmented self-start">
          {(Object.keys(FRAMES) as unknown as Frame[]).map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={frame === Number(f)}
              onClick={() => setFrame(Number(f) as Frame)}
              className="toggle min-h-11 rounded-full px-5 font-semibold"
              data-fx="toggle"
            >
              {f} mm
            </button>
          ))}
        </div>

        <div className="max-w-[36rem]">
          <h2 id="focusing-title" data-reveal className="font-display text-head leading-none tracking-[-0.02em]">
            Focus by eye
          </h2>
          <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-6 max-w-[38ch]">
            In the bright patch at the centre of the finder you see the scene twice. Turn the focus ring until
            the two images lie on top of each other, and the lens is focused. No motor, no menu, no delay.
          </p>
        </div>

        <div className="max-w-[36rem]">
          <label htmlFor="focus-ring" className="font-semibold">Focus ring</label>
          <input
            ref={ring}
            id="focus-ring"
            type="range"
            min={0}
            max={1000}
            defaultValue={INITIAL}
            onPointerDown={holdRing}
            onChange={(e) => turn(Number(e.currentTarget.value))}
            onKeyDown={(e) => {
              if (!e.key.startsWith("Arrow") && !e.key.startsWith("Page") && e.key !== "Home" && e.key !== "End") return;
              motion.current.keys = true;
              feedback("ratchet");
            }}
            aria-valuetext={`Focused at ${fmt(toInverse(INITIAL))}`}
            className="lens-ring mt-2"
          />
          <div className="engraved relative mt-1 h-6 text-small tabular-nums" aria-hidden="true">
            {SCALE.map((m) => (
              <span key={m} className="absolute -translate-x-1/2" style={{ left: `${toValue(m) / 10}%` }}>
                {m === Infinity ? "∞" : m}
              </span>
            ))}
          </div>
          <p aria-live="polite" className={`mt-6 min-h-[2.7em] text-lead leading-snug ${isSharp(shown) ? "text-biro" : ""}`}>
            {words(shown)}
          </p>
        </div>

        <div className="mt-auto grid grid-cols-1 gap-2 sm:grid-cols-2">
          <a href="#waitlist" data-fx="press" className="press flex min-h-[68px] items-center rounded-full bg-ink px-7 font-semibold text-paper hover:bg-charcoal">
            Join the waitlist
          </a>
          <a href="#specifications" data-fx="press" className="press press-light flex min-h-[68px] items-center rounded-full bg-stone px-7 font-semibold hover:bg-[#d4d4cf]">
            See the specifications
          </a>
        </div>
      </div>
    </Folder>
  );
}
