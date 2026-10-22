import Hero from "@/components/hero";
import Calibration from "@/components/calibration";
import FocusFinder from "@/components/focus-finder";
import SpecSheet from "@/components/spec-sheet";
import Kyoto from "@/components/kyoto";
import Price from "@/components/price";
import QuestionCards from "@/components/question-cards";
import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";
import RevealRoot from "@/components/reveal-root";

// Direction: the page is the object. The Lume One's paperwork, a stack of tabbed folders on a dark
// desk; each section is one folder, the front one carries the calibration card.

export default function Home() {
  return (
    <div id="top" className="desk flex min-h-[100dvh] flex-col">
      <Hero />
      <main>
        <Calibration />
        <FocusFinder />
        <SpecSheet />
        <Kyoto />
        <Price />
        <QuestionCards />
        <CTASection />
      </main>
      <Footer />
      <RevealRoot />
    </div>
  );
}
