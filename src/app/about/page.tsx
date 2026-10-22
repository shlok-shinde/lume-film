"use client";

import Nav from "@/components/nav";
import Footer from "@/components/footer";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Nav />
      <main className="flex-1 max-w-[1400px] mx-auto px-6 py-24">
        <section className="mb-24">
          <h1 className="text-5xl md:text-7xl font-bold leading-none tracking-tight mb-8">
            About Lume
          </h1>
          <p className="text-lg text-foreground/60 leading-relaxed max-w-[55ch] mb-8">
            Lume was built for photographers who believe the best images are made
            before the shutter clicks, not after. No menus. No updates. No
            subscriptions. Just a precise, mechanical tool that gets out of your
            way.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-2xl font-bold mb-4">Hand-assembled in Kyoto</h3>
              <p className="text-foreground/60 leading-relaxed">
                Each Lume One is assembled and calibrated by hand. Mechanical
                shutter, coupled rangefinder, Leica M-mount. Built to last
                decades.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Why film?</h3>
              <p className="text-foreground/60 leading-relaxed">
                Thirty-six frames. One roll. No instant review. You shoot with
                intention because every frame costs something.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
