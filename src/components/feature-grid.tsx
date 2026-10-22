"use client";

import Image from "next/image";
import { motion } from "motion/react";

const FEATURES = [
  {
    title: "Manual focus",
    body: "Coupled rangefinder with 0.72x magnification. Zone focusing for street work.",
    image: "https://picsum.photos/seed/lume-focus/600/600",
    imageAlt: "Close-up of rangefinder patch",
  },
  {
    title: "Mechanical shutter",
    body: "1s to 1/1000s plus Bulb. No batteries required for shooting.",
    image: "https://picsum.photos/seed/lume-shutter/600/600",
    imageAlt: "Shutter speed dial detail",
  },
  {
    title: "Full metal body",
    body: "Machined aluminum top and bottom plates. Brass internal chassis.",
    image: "https://picsum.photos/seed/lume-body/600/600",
    imageAlt: "Camera body edge detail",
  },
  {
    title: "Interchangeable lenses",
    body: "Leica M-mount compatible. Shoot vintage glass or modern M glass.",
    image: "https://picsum.photos/seed/lume-lens/600/600",
    imageAlt: "M-mount lens on camera",
  },
  {
    title: "Hand-assembled",
    body: "Each camera assembled and calibrated by hand in Kyoto.",
    image: "https://picsum.photos/seed/lume-assembly/600/600",
    imageAlt: "Watchmaker working on camera",
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="py-32 bg-background/60 dark:bg-black/[.60]">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end gap-8 mb-20">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-bold leading-none tracking-tight">
              Every detail, considered
            </h2>
            <p className="mt-4 text-lg text-foreground/60 max-w-[45ch]">
              The Lume One is built to last decades, not seasons. No menus, no
              updates, no subscriptions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => {
            const isImageCell = i % 2 === 0;
            return (
              <motion.div
                key={feature.title}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative rounded-2xl overflow-hidden border border-white/[.08] dark:border-black/[.08] transition-all hover:border-accent/50 ${
                  isImageCell
                    ? "aspect-[4/5] bg-accent/5"
                    : "bg-black/[.02] dark:bg-white/[.02] p-8"
                }`}
              >
                {isImageCell ? (
                  <Image
                    src={feature.image}
                    alt={feature.imageAlt}
                    fill
                    className="object-cover object-center opacity-80 hover:opacity-100 transition-opacity duration-500"
                    priority={i === 0}
                  />
                ) : (
                  <>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-foreground/60 leading-relaxed">
                      {feature.body}
                    </p>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
