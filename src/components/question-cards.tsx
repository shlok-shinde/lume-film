"use client";

import { useState } from "react";
import Folder, { FOLDERS } from "@/components/folder";
import { FinderFrame } from "@/components/camera-drawings";

const CARDS = [
  { topic: "Ordering", q: "When can I order one?", a: "Pre-orders open in March 2027. Join the waitlist and we will write once, on the day the order form goes live. Cameras are then built in the order they were ordered." },
  { topic: "Lenses", q: "Will my old lenses fit?", a: "Any Leica M lens fits directly. Older 39 mm screw-mount lenses fit with a plain adapter ring, and the rangefinder couples with both." },
  { topic: "Power", q: "Does it need a battery?", a: "No. The shutter is mechanical and fires at every speed with no battery in the camera, in heat or in cold. There is no built-in light meter; use a handheld meter or the sunny 16 rule." },
  { topic: "Film", q: "What film does it take?", a: "Any 35 mm film in a standard cartridge: colour negative, black and white or slide. A 36-exposure roll gives you 36 frames of 24 × 36 mm." },
  { topic: "Repairs", q: "What if it needs a repair?", a: "Send it back to the bench in Kyoto. We re-time the shutter, reset the rangefinder and send it back with a new calibration card." },
  { topic: "Finish", q: "Which finish should I choose?", a: "Black paint wears to brass at the edges where your hands hold it. Silver chrome stays as it is. Both cost the same." },
];

// ruled index cards, filed one behind the other

export default function QuestionCards() {
  const [open, setOpen] = useState(0);

  return (
    <Folder id="questions" tab="Questions" tabAt={0.08} colour={FOLDERS.questions} className="px-[clamp(16px,4vw,64px)] pb-[clamp(72px,9vw,140px)] pt-[clamp(96px,10vw,140px)]">
      <div className="grid grid-cols-1 items-start gap-x-12 gap-y-16 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <h2 id="questions-title" data-reveal className="font-display text-head leading-none tracking-[-0.02em]">
          Questions
        </h2>
        <ul className="mt-20 flex flex-col gap-12">
          {CARDS.map((c, i) => {
            const isOpen = open === i;
            return (
              <li
                key={c.topic}
                className="index-card relative rounded-inner pb-6 text-ink [--tab-w:180px] max-md:[--tab-w:120px]"
                style={{ zIndex: i + 1 }}
              >
                <span
                  aria-hidden="true"
                  className="index-tab absolute -top-9 flex h-10 w-[var(--tab-w)] items-center justify-center rounded-t-[14px] text-small font-semibold"
                  style={{ left: `calc(16px + ${i} * min(120px, (100% - var(--tab-w) - 32px) / 5))` }}
                >
                  {c.topic}
                </span>
                <h3>
                  <button
                    type="button"
                    data-fx="paper"
                    aria-expanded={isOpen}
                    aria-controls={`answer-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="index-card__q flex w-full items-center justify-between gap-6 px-6 pb-3 pt-6 text-left text-lead leading-snug"
                  >
                    <span>{c.q}</span>
                    <span aria-hidden="true" className={`knob grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={`answer-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <p className="overflow-hidden px-6">
                    <span className="index-card__lines block max-w-[50ch] pb-2 pt-[22px] leading-[32px]">{c.a}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <aside data-reveal aria-labelledby="ask-title" className="paper-stone lifted-soft rounded-inner p-8 lg:sticky lg:top-[14vh] lg:col-span-4 lg:mt-[136px]">
        <FinderFrame className="w-full text-biro" />
        <h3 id="ask-title" className="mt-8 font-display text-lead leading-tight">Ask the workshop</h3>
        <p className="mt-3">
          If your question is not here, write to the bench in Kyoto. The people who build the cameras answer the
          letters too.
        </p>
        <a href="mailto:lume@camera.co" data-fx="press" className="press mt-6 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-paper hover:bg-charcoal">
          lume@camera.co
        </a>
      </aside>
      </div>
    </Folder>
  );
}
