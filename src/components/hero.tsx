"use client";

import { useRef, type CSSProperties } from "react";
import Nav from "@/components/nav";
import FinderTitle from "@/components/finder-title";
import { useScene } from "@/lib/scene";
import { scrollSound } from "@/lib/feedback";

// Chapter 1, the signature: the page focuses for you. The name sits behind the rangefinder patch with
// a second image of it off to one side; scrolling turns the focus until the two images coincide at
// 4 m, the patch flashes, and the shutter fires (a flash frame; the exposure counter reaches 1).

const NEAREST = 0.7;
const START = 1.2; // metres, where the lens is focused when the page opens
const SUBJECT = 4; // metres, where the name stands
const SCALE = [0.7, 1, 1.5, 2, 3, 5, 10, Infinity];
const pos = (m: number) => 100 * (1 - (m === Infinity ? 0 : 1 / m) * NEAREST); // % along the scale
const fmt = (m: number) => `${m.toFixed(m < 3 ? 1 : 0)} m`;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useScene(
    ref,
    ({ tl, q, beats, mobile }) => {
      const k = mobile ? 0.75 : 1; // the phone runway is shorter: the same edit, scaled
      const title = q(".finder-title")[0] as HTMLElement;
      const ghost = q(".patch__ghost")[0];
      const frame = q(".patch__frame")[0];
      const track = q(".focus-scale__track")[0];
      const readout = q(".focus-scale__live")[0];
      const flash = q(".scene__flash")[0];
      const offset = () => parseFloat(getComputedStyle(title).fontSize) * 0.3;

      // turn the focus: the second image slides home and the scale's index travels to 4 m
      const lens = { v: 0 };
      let shown = "";
      tl.fromTo(ghost, { x: offset, autoAlpha: 1 }, { x: 0, duration: k, ease: "power1.inOut" }, 0)
        .fromTo(track, { x: 0, xPercent: pos(START) }, { x: 0, xPercent: pos(SUBJECT), duration: k, ease: "power1.inOut" }, 0)
        .to(lens, {
          v: 1,
          duration: k,
          ease: "power1.inOut",
          onUpdate: () => {
            const inv = 1 / START + (1 / SUBJECT - 1 / START) * lens.v;
            const text = lens.v > 0.995 ? `Sharp at ${SUBJECT} m.` : `Focused at ${fmt(1 / inv)}.`;
            if (readout && text !== shown) readout.textContent = shown = text;
          },
        }, 0);

      // coincidence: the second image vanishes into the first, and the patch flashes once
      tl.to(ghost, { autoAlpha: 0, duration: 0.08 * k }, k)
        .fromTo(frame, { "--glow": 0 }, { "--glow": 1, duration: 0.05 * k, ease: "power1.out" }, k)
        .to(frame, { "--glow": 0, duration: 0.3 * k, ease: "power2.out" }, 1.05 * k)
        .call(() => { if (tl.scrollTrigger?.direction === 1) scrollSound("snap"); }, [], k);

      // the copy: a beat while it focuses, one as it snaps, one after the exposure
      beats(q(".beats")[0], { at: 0, hold: 0.6 * k, move: 0.35 * k });

      // the shutter fires between the second and third beats: a white flash frame hides the swap
      tl.fromTo(flash, { autoAlpha: 0 }, { autoAlpha: 0.85, duration: 0.05 * k, ease: "power1.in", immediateRender: false }, 1.5 * k)
        .to(flash, { autoAlpha: 0, duration: 0.2 * k, ease: "power2.out" }, 1.55 * k)
        .call(() => { if (tl.scrollTrigger?.direction === 1) scrollSound("shutter"); }, [], 1.52 * k)
        .to(title, { scale: 0.96, duration: 0.45 * k, ease: "power1.inOut" }, 1.55 * k);
    },
    { length: 3, lengthMobile: 2.5 },
  );

  return (
    <header ref={ref} className="scene desk rack" data-theme="dark" style={{ "--length": 3 } as CSSProperties}>
      <div className="scene__stage flex flex-col">
        <Nav tone="dark" />

        <div className="relative flex flex-1 flex-col items-center justify-center px-[var(--page-pad)]">
          {/* the 50 mm framelines, as the finder shows them */}
          <svg className="finder-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 14 V2 H9 M91 2 H98 V14 M98 86 V98 H91 M9 98 H2 V86" vectorEffect="non-scaling-stroke" />
          </svg>
          <FinderTitle as="h1" className="text-paper" />
          <FocusScale />
        </div>

        <div className="relative grid grid-cols-1 items-end gap-8 px-[var(--page-pad)] pb-[clamp(28px,5vh,56px)] md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="beats max-w-[30ch] text-lead leading-snug">
              <p>A 35mm film rangefinder, assembled and calibrated by hand in Kyoto.</p>
              <p>No screen, no battery, nothing to update. You focus it by eye and set the speed by hand.</p>
              <p>Pre-orders open in March&nbsp;2027.</p>
            </div>
            <span data-beat-count className="beat-count mt-4 block text-small text-paper/55">1 / 3</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:col-span-5 md:justify-self-end">
            <p className="text-paper/70">From €2,480</p>
            <a href="#waitlist" data-fx="press" className="press inline-flex min-h-14 items-center rounded-full bg-biro px-8 font-semibold text-paper hover:bg-biro-deep">
              Join the waitlist
            </a>
          </div>
        </div>

        <i className="scene__flash" aria-hidden="true" />
      </div>
      {/* the exposure counter advances when the shutter fires, about 1.5 screens into the runway */}
      <span className="frame-mark frame-mark--rack" data-frame aria-hidden="true" />
    </header>
  );
}

// The lens's distance scale under the name. The index travels as the page focuses.
function FocusScale() {
  return (
    <div
      className="focus-scale mt-[clamp(20px,4vh,44px)] w-[min(100%,34rem)] text-paper"
      aria-hidden="true"
      style={{ "--at-start": `${pos(START)}%`, "--at-sharp": `${pos(SUBJECT)}%` } as CSSProperties}
    >
      <div className="relative h-6 text-small tabular-nums text-paper/70">
        {SCALE.map((m) => (
          <span key={m} className="absolute -translate-x-1/2" style={{ left: `${pos(m)}%` }}>
            {m === Infinity ? "∞" : m}
          </span>
        ))}
      </div>
      <div className="focus-scale__rule">
        <div className="focus-scale__track">
          <span className="focus-scale__index" />
        </div>
      </div>
      <p className="mt-3 text-center text-small text-paper/80">
        <span className="focus-scale__static">Sharp at 4 m.</span>
        <span className="focus-scale__live">Focused at 1.2 m.</span>
      </p>
    </div>
  );
}
