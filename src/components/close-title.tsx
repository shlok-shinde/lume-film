"use client";

import { useRef } from "react";
import FinderTitle from "@/components/finder-title";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionWelcome } from "@/lib/motion";

// The close mirrors the opening: the name in the finder again, slightly out of focus as it rises into
// view, and sharp by the time it reaches the middle of the screen. Not a held scene: a short settle.
export default function CloseTitle() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (!ref.current || !motionWelcome()) return;
      const title = ref.current.querySelector<HTMLElement>(".finder-title")!;
      const ghost = ref.current.querySelector(".patch__ghost");
      const frame = ref.current.querySelector(".patch__frame");
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ref.current, start: "top 92%", end: "center 55%", scrub: 1 },
      })
        .fromTo(ghost, { x: () => parseFloat(getComputedStyle(title).fontSize) * 0.18, autoAlpha: 1 }, { x: 0, duration: 1, ease: "power1.inOut" })
        .to(ghost, { autoAlpha: 0, duration: 0.08 })
        .fromTo(frame, { "--glow": 0 }, { "--glow": 1, duration: 0.06 }, "<")
        .to(frame, { "--glow": 0, duration: 0.25 });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className="flex justify-center px-[var(--page-pad)]">
      <FinderTitle as="p" hidden className="text-paper" />
    </div>
  );
}
