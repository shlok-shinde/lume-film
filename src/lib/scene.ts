"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionWelcome, PHONE } from "@/lib/motion";

// A scene is a tall section whose sticky stage is driven by one scrubbed timeline (the starter's
// scene contract, as a React hook). Author the timeline in screens: 0 … (length − 1).
// The timeline starts when the stage sticks, but the stage is on screen for a whole screen before
// that: anything hidden at time 0 is invisible while the scene arrives. First-frame entrances go
// through enter(), which plays in time as the section comes into view.

export type SceneApi = {
  tl: gsap.core.Timeline;
  q: (selector: string) => Element[];
  section: HTMLElement;
  mobile: boolean;
  enter: (targets: gsap.TweenTarget, from?: gsap.TweenVars) => void;
  beats: (container: Element | undefined, opts?: BeatOpts) => number;
};

type BeatOpts = { at?: number; hold?: number; move?: number };

export function useScene(
  ref: RefObject<HTMLElement | null>,
  build: (api: SceneApi) => void,
  { length, lengthMobile, scrub = 1 }: { length: number; lengthMobile?: number; scrub?: number | true },
) {
  useGSAP(
    () => {
      const section = ref.current;
      if (!section || !motionWelcome()) return;
      const mm = gsap.matchMedia();
      mm.add({ mobile: PHONE, desktop: `not all and ${PHONE}` }, (c) => {
        const mobile = !!c.conditions?.mobile;
        const screens = mobile && lengthMobile ? lengthMobile : length;
        section.style.setProperty("--length", String(screens));
        const q = gsap.utils.selector(section);
        const counter = section.querySelector<HTMLElement>("[data-beat-count]");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: counter ? () => updateCount(tl, counter) : undefined,
          scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub, invalidateOnRefresh: true },
        });
        const api: SceneApi = {
          tl,
          q,
          section,
          mobile,
          enter: (targets, from = {}) => {
            gsap.from(targets, {
              autoAlpha: 0,
              y: 30,
              ...from,
              duration: 1,
              stagger: 0.08,
              ease: "out",
              scrollTrigger: { trigger: section, start: "top 90%", toggleActions: "play none none reverse" },
            });
          },
          beats: (container, opts) => (container ? beats(tl, container, opts) : 0),
        };
        build(api);
        // the timeline is as long as the runway, so builders can think in screens
        if (tl.duration() < screens - 1) tl.to({}, { duration: screens - 1 - tl.duration() });
        if (counter) updateCount(tl, counter);
      });
      return () => {
        mm.revert();
        section.style.removeProperty("--length");
      };
    },
    { scope: ref },
  );
}

// Beats: children of `container` that replace each other on the held stage. Beat 0 starts visible,
// each later beat arrives after the previous one has left (never two at once), the last one stays.
function beats(tl: gsap.core.Timeline, container: Element, { at = 0, hold = 0.6, move = 0.4 }: BeatOpts = {}) {
  const items = [...container.children];
  let t = at;
  items.forEach((b, i) => {
    if (i > 0) {
      tl.fromTo(b, { autoAlpha: 0, yPercent: 30 }, { autoAlpha: 1, yPercent: 0, duration: move * 0.55, ease: "out" }, t + move * 0.45);
      t += move;
    }
    tl.addLabel(`beat-${i}`, t);
    t += hold;
    if (i < items.length - 1) tl.to(b, { autoAlpha: 0, yPercent: -30, duration: move * 0.45, ease: "power2.in" }, t);
  });
  return t;
}

function updateCount(tl: gsap.core.Timeline, el: HTMLElement) {
  const labels = Object.entries(tl.labels).filter(([k]) => k.startsWith("beat-")).sort((a, b) => a[1] - b[1]);
  if (!labels.length) return;
  let i = 0;
  const time = tl.time();
  labels.forEach(([, t], j) => {
    if (time >= t - 0.2) i = j;
  });
  const text = `${i + 1} / ${labels.length}`;
  if (el.textContent !== text) el.textContent = text;
}
