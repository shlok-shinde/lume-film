"use client";

import { motion } from "motion/react";

const LOGOS = [
  { name: "National Geographic", src: "https://cdn.simpleicons.org/nationalgeographic/ffffff", alt: "National Geographic" },
  { name: "Magnum Photos", src: "https://cdn.simpleicons.org/magnumphotos/ffffff", alt: "Magnum Photos" },
  { name: "Leica", src: "https://cdn.simpleicons.org/leica/ffffff", alt: "Leica" },
  { name: "Fujifilm", src: "https://cdn.simpleicons.org/fujifilm/ffffff", alt: "Fujifilm" },
  { name: "Kodak", src: "https://cdn.simpleicons.org/kodak/ffffff", alt: "Kodak" },
];

export default function LogoWall() {
  return (
    <section className="py-20 border-y border-white/[.06] dark:border-black/[.06] bg-background/60 dark:bg-black/[.60]">
      <div className="max-w-[1400px] mx-auto px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/30 mb-12">
          Trusted by photographers worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-40 grayscale">
          {LOGOS.map((logo) => (
            <motion.div
              key={logo.name}
              whileHover={{ scale: 1.05, opacity: 1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={40}
                className="h-10 w-auto object-contain invert dark:invert-0"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
