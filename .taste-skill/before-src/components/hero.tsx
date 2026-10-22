"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col pt-24 pb-12">
      {/* Single-color animated gradient — blue only */}
      <div
        className="absolute inset-0 z-0 overflow-hidden"
        style={{
          background: `linear-gradient(
            135deg,
            rgba(14, 165, 233, 0.35) 0%,
            rgba(14, 165, 233, 0.15) 50%,
            rgba(14, 165, 233, 0.35) 100%
          )`,
          backgroundSize: "300% 300%",
          animation: "gradient-shift 15s ease infinite",
        }}
      />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10 flex flex-col lg:flex-row lg:items-end gap-12">
        <motion.div
          className="flex-1 space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent font-bold">
            New in 2026
          </span>
          <h1 className="text-5xl md:text-7xl font-bold leading-none tracking-tighter text-foreground max-w-[42ch]">
            Built for the frame.<br />
            Not the feed.
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 leading-relaxed max-w-[55ch]">
            A precision 35mm rangefinder built for photographers who shoot with
            intention. Manual focus, metal body, no screens.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="/contact"
              className="flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-accent text-accent-foreground text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Order the Lume One
            </a>
            <a
              href="#features"
              className="flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-foreground/10 bg-transparent text-sm font-semibold text-foreground transition-all hover:bg-black/[.04] dark:hover:bg-white/[.04]"
            >
              View specifications
            </a>
          </div>
        </motion.div>
        <div className="flex-1 lg:flex-none relative h-[60vh] md:h-[70vh] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full h-full"
          >
            <Image
              src="https://picsum.photos/seed/lume-camera-hero/900/1100"
              alt="Lume One 35mm film camera, black and silver finish"
              fill
              className="object-cover rounded-2xl shadow-2xl border border-white/[.12] dark:border-black/[.20]"
              priority
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
