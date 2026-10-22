"use client";

import { motion, useReducedMotion } from "motion/react";

export default function ScrollBackground() {
  const reduce = useReducedMotion();

  // Prominent floating elements — visible throughout the entire page
  const floating = [
    { x: -100, y: 80, w: "w-64 h-64", opacity: 0.45, delay: 0, dur: 8 },
    { x: 280, y: -180, w: "w-72 h-72", opacity: 0.4, delay: 2, dur: 10 },
    { x: -180, y: -280, w: "w-56 h-56", opacity: 0.35, delay: 4, dur: 7 },
    { x: 340, y: 180, w: "w-60 h-60", opacity: 0.42, delay: 1, dur: 9 },
    { x: 80, y: -360, w: "w-68 h-68", opacity: 0.38, delay: 3, dur: 8 },
  ];

  return (
    <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
      {floating.map((blob, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: reduce
              ? blob.opacity
              : [blob.opacity, blob.opacity + 0.25, blob.opacity],
            scale: reduce ? 1 : [0.9, 1.3, 0.9],
            x: reduce ? blob.x : [blob.x, blob.x + 100, blob.x],
            y: reduce ? blob.y : [blob.y, blob.y - 60, blob.y],
          }}
          transition={{
            duration: blob.dur,
            repeat: Infinity,
            ease: "easeInOut",
            delay: blob.delay,
          }}
          className={`absolute ${blob.w} bg-accent/35 rounded-full blur-[80px] mix-blend-screen`}
        />
      ))}
    </div>
  );
}
