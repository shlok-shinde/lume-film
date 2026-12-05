"use client";

import { useEffect, useRef } from "react";
import { motionWelcome } from "@/lib/motion";

// A muted loop of gulls over the Kamo River. Plays only while in view, never under reduced motion.
// WebM for most browsers, H.264 for iPhones that lack VP9; where a phone refuses autoplay (iOS Low
// Power Mode), a tap on the print starts it.
export default function RiverLoop() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!motionWelcome()) return; // reduced motion, or motion switched off in the footer
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="metadata"
      poster="/archive/kamo-gulls-poster.jpg"
      width={720}
      height={900}
      aria-hidden="true"
      onClick={(e) => { if (e.currentTarget.paused) e.currentTarget.play().catch(() => {}); }}
      className="aspect-[4/5] w-full rounded-inner bg-charcoal object-cover"
    >
      <source src="/archive/kamo-gulls.webm" type='video/webm; codecs="vp9"' />
      <source src="/archive/kamo-gulls.mp4" type="video/mp4" />
    </video>
  );
}
