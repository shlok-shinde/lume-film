"use client";

import { useLayoutEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { motionWelcome } from "@/lib/motion";

declare global {
  interface Window {
    __motionBooted?: boolean;
    __lenis?: Lenis | null;
  }
}

// Boots the cinematic layer: re-applies the gate's classes (Strict Mode clears them in development),
// then runs Lenis on GSAP's ticker, so smooth scroll and every scrubbed scene share one frame loop.
// Touch scrolling stays native. Rendered first in <body>, so its effect runs before the scenes'.
export default function MotionRoot() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    window.__motionBooted = true;
    if (!motionWelcome()) {
      root.classList.remove("is-motion");
      return;
    }
    root.classList.add("is-motion");

    ScrollTrigger.config({ ignoreMobileResize: true });
    const lenis = new Lenis({ lerp: 0.11, anchors: true, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;

    // late fonts and pictures move everything below them: measure again once they have arrived
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);
  return null;
}
