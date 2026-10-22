"use client";

import { motion } from "motion/react";

export default function CTASection() {
  return (
    <section className="py-32 bg-accent/60 text-accent-foreground overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <motion.h2
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold leading-none"
            >
              Ready to shoot film?
            </motion.h2>
            <motion.p
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-accent-foreground/90 max-w-[45ch]"
            >
              The Lume One ships in Q1 2027. Pre-orders open next month.
            </motion.p>
            <motion.a
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              href="/contact"
              className="inline-block px-10 py-4 rounded-full bg-accent-foreground text-accent text-sm font-semibold uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Join the waitlist
            </motion.a>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block relative h-64 w-full"
          >
            <div className="absolute inset-0 bg-white/10 rounded-2xl blur-2xl" />
            <div className="relative h-full w-full flex items-center justify-center border border-white/20 rounded-2xl bg-white/5">
              <span className="font-mono text-xs text-white/60 uppercase tracking-widest">
                Pre-order opens March 2027
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
