"use client";

import { useRef, type CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { useScene } from "@/lib/scene";
import { scrollFeedback } from "@/lib/feedback";
import { SPEEDS } from "@/components/calibration";

// Chapter 2, the loud one (biro): the shutter dial at three times the size of the screen turns one
// detent per step of the scroll, from a full second to a thousandth, while the set and measured times
// count beside it and the calibration strip fills in. The accent lane: a broadcast count.

const DIAL = ["B", "1", "2", "4", "8", "15", "30", "60", "125", "250", "500", "1000"];
const STATIC_AT = 8; // 1/125, the speed the drawings show
const rotationFor = (i: number) => -(i + 1) * 30; // brings speed i (0 = 1 s) to the index on the left
const big = (set: string) => set.replace(" s", " s");

export default function ShutterSpeeds() {
  const ref = useRef<HTMLElement>(null);

  useScene(
    ref,
    ({ tl, q, beats, enter, mobile }) => {
      enter(q(".speeds__head > *"));
      const dials = q(".dial__turn"); // the panel's dial (768 and up) and the one pinned to the readout (phones)
      const set = q(".speeds__set")[0] as HTMLElement;
      const measured = q(".speeds__measured")[0] as HTMLElement;
      const cells = q(".speeds__cell") as HTMLElement[];
      let shown = -1;
      const show = (k: number, roll: boolean) => {
        if (k === shown) return;
        const dir = k > shown ? 1 : -1;
        shown = k;
        set.textContent = big(SPEEDS[k][0]);
        measured.textContent = SPEEDS[k][1];
        cells.forEach((c, i) => c.setAttribute("data-state", i < k ? "done" : i === k ? "now" : "next"));
        if (roll) {
          gsap.fromTo(set, { yPercent: 18 * dir, autoAlpha: 0.35 }, { yPercent: 0, autoAlpha: 1, duration: 0.22, ease: "out", overwrite: true });
          scrollFeedback("detent", 1 + k * 0.035); // 1 s low, 1/1000 about a third higher
        }
      };
      show(0, false);

      const end = mobile ? 1.85 : 2.2;
      const turn = { i: 0 };
      // the static page draws the dial at 1/125 with a transform attribute: hand it to GSAP clean
      gsap.set(dials, { attr: { transform: "" } });
      tl.fromTo(dials, { rotation: rotationFor(0), svgOrigin: "200 200" }, { rotation: rotationFor(10), svgOrigin: "200 200", duration: end - 0.15, ease: "none" }, 0.15)
        .to(turn, { i: 10, duration: end - 0.15, onUpdate: () => show(Math.round(turn.i), true) }, 0.15);
      beats(q(".beats")[0], { at: 0, hold: mobile ? 0.45 : 0.62, move: 0.32 });
    },
    { length: 3.5, lengthMobile: 3 },
  );

  return (
    <section
      ref={ref}
      id="shutter"
      aria-labelledby="shutter-title"
      data-frame
      className="scene desk speeds scroll-mt-16"
      style={{ "--length": 3.5 } as CSSProperties}
    >
      <div className="scene__stage p-[var(--desk-gap)]">
        <div className="speeds__panel relative flex flex-col overflow-clip rounded-folder bg-biro text-paper">
          <DialMacro className="speeds__dial--panel" />

          <div className="relative z-[1] flex flex-1 flex-col px-[clamp(20px,4vw,64px)] pb-[clamp(24px,5vh,56px)] pt-[clamp(28px,6vh,64px)] md:w-[62%]">
            <div className="speeds__head">
              <p className="text-small font-semibold text-paper/75">The shutter</p>
              <h2 id="shutter-title" className="mt-3 font-display text-head leading-none tracking-[-0.02em]">
                Eleven speeds, each one timed
              </h2>
            </div>

            <div className="mt-auto pt-10">
              <div className="speeds__reading relative">
                <DialMacro className="speeds__dial--reading" />
                <p className="speeds__readout relative font-display tabular-nums" aria-hidden="true">
                  <span className="speeds__set">{big(SPEEDS[STATIC_AT - 1][0])}</span>
                </p>
                <p className="relative mt-3 whitespace-nowrap text-lead" aria-hidden="true">
                  Measured<span className="max-md:hidden"> on the specimen</span>: <span className="speeds__measured tabular-nums">{SPEEDS[STATIC_AT - 1][1]}</span>
                </p>
              </div>

              <ol className="speeds__cells mt-6 grid grid-cols-6 gap-1.5 xl:grid-cols-11" aria-label="Every speed, as set and as measured on the specimen camera">
                {SPEEDS.map(([s, m], i) => (
                  <li key={s} className="speeds__cell" data-state={i === STATIC_AT - 1 ? "now" : "done"}>
                    <span className="block font-semibold">{s}</span>
                    <span className="block opacity-75">{m}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex items-end gap-6">
                <div className="beats max-w-[46ch]">
                  <p>From a full second to a thousandth, and B. All mechanical: it fires with no battery, in any cold.</p>
                  <p>A new shutter settles over its first few thousand firings, so each one runs for a day before anything is timed.</p>
                  <p>Then every speed is measured on your shutter, and written on a card that ships in the box.</p>
                </div>
                <span data-beat-count className="beat-count shrink-0 text-small text-paper/60">1 / 3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// The shutter speed dial, drawn for a macro crop: its centre sits on the right edge of the panel, so
// only the left half shows, with the index mark at nine o'clock facing the readout. Drawn twice: on the
// panel from 768 up, and pinned to the readout on phones, where it can never drift behind the copy.
function DialMacro({ className }: { className: string }) {
  const c = 200;
  const at = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    // rounded, so the server and the browser print the same numbers
    return [Math.round((c + r * Math.cos(a)) * 100) / 100, Math.round((c + r * Math.sin(a)) * 100) / 100] as const;
  };
  return (
    <svg className={`speeds__dial ${className}`} viewBox="0 0 400 400" aria-hidden="true">
      <g className="dial__turn" transform={`rotate(${rotationFor(STATIC_AT - 1)} 200 200)`}>
        <circle cx={c} cy={c} r="176" className="dial__face" />
        {Array.from({ length: 120 }, (_, i) => {
          const [x1, y1] = at(166, i * 3);
          const [x2, y2] = at(176, i * 3);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="dial__knurl" />;
        })}
        <circle cx={c} cy={c} r="156" className="dial__ring" />
        <circle cx={c} cy={c} r="62" className="dial__ring" />
        <circle cx={c} cy={c} r="48" className="dial__ring" />
        {DIAL.map((s, j) => {
          const deg = 180 + j * 30;
          const [x, y] = at(116, deg);
          const [t1x, t1y] = at(146, deg);
          const [t2x, t2y] = at(156, deg);
          return (
            <g key={s}>
              <line x1={t1x} y1={t1y} x2={t2x} y2={t2y} className="dial__tick" />
              <text x={x} y={y} transform={`rotate(${j * 30} ${x} ${y})`} textAnchor="middle" dominantBaseline="central" className="dial__num">
                {s}
              </text>
            </g>
          );
        })}
      </g>
      {/* the index mark stays put; the dial turns under it */}
      <path d="M21 200 L11 194.5 V205.5 Z" className="dial__index" />
    </svg>
  );
}
