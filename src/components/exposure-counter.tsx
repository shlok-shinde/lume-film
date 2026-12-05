"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { motionWelcome } from "@/lib/motion";

// The frame counter's little window, bottom left: one exposure per chapter read. It shows S at the top
// of the page, as the real counter does before frame 1, and goes back to S when you return there (the
// real one resets when the back opens). Decorative, so screen readers skip it; hidden on phones.
export default function ExposureCounter() {
  const [frame, setFrame] = useState(0);
  const num = useRef<HTMLSpanElement>(null);
  const last = useRef(0);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = window.innerHeight * 0.5;
      let n = 0;
      document.querySelectorAll("[data-frame]").forEach((el) => {
        if (el.getBoundingClientRect().top < line) n += 1;
      });
      setFrame(n);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // the number rolls in from the direction the film travelled
  useEffect(() => {
    const dir = frame > last.current ? 1 : -1;
    last.current = frame;
    if (!num.current || !motionWelcome()) return;
    gsap.fromTo(num.current, { yPercent: 70 * dir, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.4, ease: "out", overwrite: true });
  }, [frame]);

  return (
    <div className="counter" aria-hidden="true">
      <span ref={num} className="counter__num">{frame === 0 ? "S" : frame}</span>
    </div>
  );
}
