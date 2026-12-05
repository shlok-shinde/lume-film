"use client";

import { useRef, type CSSProperties } from "react";
import Nav from "@/components/nav";
import { CameraFront } from "@/components/camera-drawings";
import { gsap } from "@/lib/gsap";
import { useScene } from "@/lib/scene";
import { scrollSound } from "@/lib/feedback";

// About, chapter 1, the signature: one week at the bench. Each step of the scroll is a day, and the
// day's parts are drawn into the camera in biro while the log line for that day is written beside it.
// On Saturday the name goes on and the inspection stamp comes down. Static: the finished drawing,
// stamped, and the week as a list.

export const WEEK = [
  { day: "Monday", short: "Mon", part: "chassis", line: "The brass chassis, then the body around it." },
  { day: "Tuesday", short: "Tue", part: "top", line: "The shutter goes in and fires all day before anything is timed." },
  { day: "Wednesday", short: "Wed", part: "windows", line: "The rangefinder is set by eye, at three distances." },
  { day: "Thursday", short: "Thu", part: "lens", line: "The mount is shimmed to the flange, and every speed is measured." },
  { day: "Friday", short: "Fri", part: "covering", line: "Covered in leather. A test roll goes through it and is developed that night." },
  { day: "Saturday", short: "Sat", part: "name", line: "The name goes on, the card is signed, and it goes in the box." },
];

const HOLD = 0.42;
const MOVE = 0.22;
const STEP = HOLD + MOVE;

export default function BenchWeek() {
  const ref = useRef<HTMLElement>(null);

  useScene(
    ref,
    ({ tl, q, beats, enter }) => {
      enter(q(".bench__intro > *"));
      const pills = q(".bench__day") as HTMLElement[];
      const drawing = q(".bench__drawing svg")[0] as SVGSVGElement | undefined;
      const stamp = q(".bench__stamp")[0];
      if (!drawing) return;

      // every stroke of a part starts undrawn; fills and the leather fade up as the stroke closes
      const strokes = (part: string) =>
        [...drawing.querySelectorAll(`[data-part="${part}"]`)].flatMap((g) =>
          g.matches("path, line, rect, circle") ? [g] : [...g.querySelectorAll("path, line, rect, circle")],
        ) as SVGGeometryElement[];
      const all = WEEK.flatMap((d) => strokes(d.part));
      all.forEach((el) => {
        const len = Math.ceil(el.getTotalLength?.() ?? 1000) + 2;
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
      });
      const name = drawing.querySelector('[data-part="name"]');
      gsap.set(name, { autoAlpha: 0 });
      gsap.set(stamp, { autoAlpha: 0, scale: 1.6, rotation: -24 });

      let shown = -1;
      const day = (k: number) => {
        if (k === shown) return;
        if (shown >= 0 && tl.scrollTrigger?.isActive) scrollSound("tick");
        shown = k;
        pills.forEach((p, i) => p.setAttribute("data-state", i < k ? "done" : i === k ? "now" : "next"));
      };
      day(0);

      WEEK.forEach((d, i) => {
        const t = Math.max(0, i * STEP - 0.12);
        const els = d.part === "name" ? [] : strokes(d.part);
        if (els.length) {
          tl.to(els, { strokeDashoffset: 0, duration: 0.5, stagger: { amount: 0.18 }, ease: "power1.inOut" }, t)
            .to(els, { fillOpacity: 1, duration: 0.2 }, t + 0.38);
        }
      });
      // Saturday: the engraving, then the stamp comes down
      const sat = 5 * STEP;
      tl.to(name, { autoAlpha: 1, duration: 0.18 }, sat - 0.1)
        .to(stamp, { autoAlpha: 1, scale: 1, rotation: -12, duration: 0.12, ease: "power3.in" }, sat + 0.08)
        .call(() => { if (tl.scrollTrigger?.direction === 1) scrollSound("snap"); }, [], sat + 0.2);

      const proxy = { d: 0 };
      tl.to(proxy, { d: 5, duration: 5 * STEP, ease: "none", onUpdate: () => day(Math.min(5, Math.floor(proxy.d + 0.35))) }, 0);
      beats(q(".beats")[0], { at: 0, hold: HOLD, move: MOVE });
    },
    { length: 5, lengthMobile: 4.5 },
  );

  return (
    <header ref={ref} className="scene desk bench" data-theme="dark" style={{ "--length": 5 } as CSSProperties}>
      <div className="scene__stage flex flex-col">
        <Nav tone="dark" />

        <div className="relative flex flex-1 flex-col px-[var(--page-pad)] pb-[clamp(20px,4vh,48px)]">
          <div className="bench__intro">
            <p className="text-small font-semibold text-paper/70">About Lume</p>
            <h1 className="bench__title mt-2 font-display">One bench, one week.</h1>
          </div>

          <div className="mt-[clamp(16px,3vh,40px)] grid flex-1 grid-cols-1 items-center gap-x-12 gap-y-6 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-5 max-lg:order-2">
              <ol className="bench__days flex flex-wrap gap-1.5" aria-label="The week">
                {WEEK.map((d) => (
                  <li key={d.day} className="bench__day" data-state="done">{d.short}</li>
                ))}
              </ol>
              <div className="flex items-end gap-6">
                <ol className="beats max-w-[34ch] text-lead leading-snug">
                  {WEEK.map((d) => (
                    <li key={d.day}>
                      <span className="block text-small font-semibold text-biro-pale">{d.day}</span>
                      {d.line}
                    </li>
                  ))}
                </ol>
                <span data-beat-count className="beat-count shrink-0 text-small text-paper/55">1 / 6</span>
              </div>
            </div>

            <figure className="bench__card paper lifted relative rounded-folder text-biro lg:col-span-7 max-lg:order-1">
              <div className="bench__drawing">
                <CameraFront className="block w-full [--drawing-fill:#fdfdfc]" title="Drawing of the Lume One, assembled over one week" />
              </div>
              <span className="bench__stamp" aria-hidden="true">
                <span>Inspected</span>
                <strong>Kyoto</strong>
                <span>Sat · No. 001</span>
              </span>
              <figcaption className="sr-only">The camera as it leaves the bench on Saturday, stamped as inspected.</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </header>
  );
}
