"use client";

import { useEffect } from "react";
import { motionWelcome } from "@/lib/motion";

// Section entrances: each [data-reveal] rises in once as it enters. Without script nothing is hidden,
// because the hidden state only applies under html.reveal-on. A shown element carries data-shown as well as
// .is-in: React rewrites class names when a component re-renders, but never an attribute it did not set.
export default function RevealRoot() {
  useEffect(() => {
    const root = document.documentElement;
    // on phones and tablets content simply stands; the entrances are for screens wide enough to stage them
    if (!window.matchMedia("(min-width: 1024px)").matches || !motionWelcome()) return;
    root.classList.add("reveal-on");
    const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const show = (el: Element) => {
      el.classList.add("is-in");
      el.setAttribute("data-shown", "");
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          show(e.target);
          io.unobserve(e.target);
        }
        // a jump down the page (a section tab, a fast scroll) passes elements without them ever
        // intersecting: show whatever now lies above the screen
        for (const el of targets) {
          if (el.hasAttribute("data-shown") || el.getBoundingClientRect().bottom > 0) continue;
          show(el);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    targets.forEach((t) => io.observe(t));
    // anything already on screen, or missed, is shown shortly after load
    const t = window.setTimeout(() => {
      targets.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) show(el);
      });
    }, 1800);
    return () => { io.disconnect(); window.clearTimeout(t); };
  }, []);
  return null;
}
