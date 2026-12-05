"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import Nav from "@/components/nav";
import { gsap } from "@/lib/gsap";
import { useScene } from "@/lib/scene";
import { scrollSound } from "@/lib/feedback";
import { NOTES } from "@/lib/journal";

// Journal, chapter 1, the signature: the darkroom. Under the red safelight the three latest notes come
// up as prints in the developer tray, one after another, each rising out of white paper while the timer
// runs to 1:30; finished prints are laid aside in a fan. Then the switch clicks, the room light comes
// on and the prints are seen in full tone. Static: lights on, three prints fanned, the notes as a list.

const LATEST = NOTES.slice(0, 3);
const DEV = 1.5 * 60; // seconds in the developer, as the timer shows it
// where each finished print is laid aside, behind the one in the tray
const ASIDE = [
  { xPercent: -30, yPercent: -6, rotation: -9, scale: 0.86 },
  { xPercent: 26, yPercent: -10, rotation: 7, scale: 0.88 },
];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function Darkroom() {
  const ref = useRef<HTMLElement>(null);

  useScene(
    ref,
    ({ tl, q, beats, enter, section }) => {
      enter(q(".darkroom__intro > *"));
      const prints = q(".print") as HTMLElement[];
      const timer = q(".darkroom__time")[0] as HTMLElement;
      const label = q(".darkroom__step")[0] as HTMLElement;

      // the room starts under the safelight; every print starts as blank paper in the tray
      gsap.set(section, { "--safelight": 1 });
      prints.forEach((p, i) => gsap.set(p, { "--dev": i === 0 ? 0.14 : 0, autoAlpha: i === 0 ? 1 : 0, x: 0, y: 0, xPercent: 0, yPercent: 0, rotation: 0, scale: 1, zIndex: 3 }));

      const STEP = 1.08;
      let shownPrint = -1;
      const show = (i: number, secs: number) => {
        const text = clock(secs);
        if (timer.textContent !== text) timer.textContent = text;
        if (i !== shownPrint) {
          shownPrint = i;
          label.textContent = `Print ${i + 1} of ${prints.length} · developer`;
        }
      };
      show(0, 0);

      prints.forEach((p, i) => {
        const t = i * STEP;
        if (i > 0) {
          // lay the last print aside, drop the next sheet in
          tl.to(prints[i - 1], { ...ASIDE[i - 1], zIndex: 1 + i, duration: 0.28, ease: "io" }, t - 0.2)
            .fromTo(p, { autoAlpha: 0, yPercent: -14, rotation: -3 }, { autoAlpha: 1, yPercent: 0, rotation: 0, duration: 0.22, ease: "out" }, t - 0.06)
            .call(() => { if (tl.scrollTrigger?.direction === 1) scrollSound("paper"); }, [], t - 0.04);
        }
        const run = { s: 0 };
        tl.to(p, { "--dev": 1, duration: 0.72, ease: "power1.in" }, t + 0.06)
          .to(run, { s: DEV, duration: 0.72, onUpdate: () => show(i, run.s) }, t + 0.06);
      });

      // lights on: the switch, then the room
      const on = prints.length * STEP - 0.05;
      tl.call(() => { if (tl.scrollTrigger?.direction === 1) scrollSound("toggle"); }, [], on)
        .to(section, { "--safelight": 0, duration: 0.22, ease: "power2.out" }, on)
        .call(() => { label.textContent = "Lights on"; timer.textContent = clock(DEV); }, [], on + 0.02)
        .call(() => { label.textContent = `Print ${prints.length} of ${prints.length} · developer`; }, [], on - 0.01);

      beats(q(".beats")[0], { at: 0, hold: STEP - 0.3, move: 0.3 });
    },
    { length: 4.5, lengthMobile: 4 },
  );

  return (
    <header ref={ref} className="scene darkroom" data-theme="dark" style={{ "--length": 4.5 } as CSSProperties}>
      <div className="scene__stage flex flex-col">
        <Nav tone="dark" />

        <div className="relative flex flex-1 flex-col px-[var(--page-pad)] pb-[clamp(20px,4vh,48px)]">
          <div className="grid flex-1 grid-cols-1 items-center gap-x-12 gap-y-6 lg:grid-cols-12">
            <div className="flex flex-col lg:col-span-6 max-lg:order-2">
              <div className="darkroom__intro">
                <h1 className="darkroom__title font-display">Journal</h1>
                <p className="mt-3 max-w-[38ch] text-paper/75 max-lg:hidden">
                  Notes from the bench in Kyoto, on film, light and the camera, developed slowly.
                </p>
              </div>

              <div className="mt-[clamp(20px,5vh,56px)] flex items-end gap-6">
                <ol className="beats max-w-[40ch]">
                  {LATEST.map((n) => (
                    <li key={n.slug}>
                      <time dateTime={n.iso} className="block text-small font-semibold text-paper/60">{n.date}</time>
                      <h2 className="mt-1 font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] leading-[1.05] tracking-[-0.01em]">
                        <a
                          href={`#${n.slug}`}
                          onClick={() => document.getElementById(n.slug)?.querySelector("details")?.setAttribute("open", "")}
                          className="underline-offset-[0.18em] decoration-[0.05em] hover:underline"
                          data-fx="tick"
                        >
                          {n.title}
                        </a>
                      </h2>
                      <p className="mt-3 text-paper/80">{n.excerpt}</p>
                    </li>
                  ))}
                </ol>
                <span data-beat-count className="beat-count shrink-0 text-small text-paper/55">1 / 3</span>
              </div>
            </div>

            <div className="relative lg:col-span-6 max-lg:order-1">
              <div className="tray">
                {LATEST.map((n, i) => (
                  <figure key={n.slug} className="print" style={{ "--fan": i } as CSSProperties}>
                    <div className="print__sheet">
                      <div className="print__image">
                        <Image src={`/archive/sq/${n.print.src}.jpg`} alt={n.print.alt} fill sizes="(min-width: 1024px) 34vw, 70vw" className="object-cover" priority={i === 0} />
                      </div>
                      <figcaption className="print__caption">{n.print.caption}</figcaption>
                    </div>
                  </figure>
                ))}
              </div>
              <p className="darkroom__timer" aria-hidden="true">
                <span className="darkroom__step">Lights on</span>
                <span className="darkroom__time tabular-nums">1:30</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
