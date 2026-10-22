import Nav from "@/components/nav";
import Hero from "@/components/hero";
import LogoWall from "@/components/logo-wall";
import FeatureGrid from "@/components/feature-grid";
import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";
import ScrollBackground from "@/components/scroll-background";

// Design Read: Reading this as: premium consumer landing for photography enthusiasts,
// with a premium analog aesthetic language, leaning toward Tailwind v4 utilities +
// Geist + restrained motion.
// Dials: DESIGN_VARIANCE: 7, MOTION_INTENSITY: 5, VISUAL_DENSITY: 3

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] relative overflow-hidden">
      {/* Page-level animated background — visible throughout the entire page */}
      <div
        className="fixed inset-0 z-[-1] pointer-events-none"
        style={{
          background: `radial-gradient(
            circle at 50% 50%,
            rgba(14, 165, 233, 0.8),
            transparent 40%
          )`,
          backgroundSize: "400% 400%",
          animation: "gradient-shift 10s ease infinite",
        }}
      />
      <ScrollBackground />
      <Nav />
      <Hero />
      <LogoWall />
      <FeatureGrid />
      <CTASection />
      <Footer />
    </div>
  );
}
