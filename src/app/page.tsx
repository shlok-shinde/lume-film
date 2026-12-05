import Hero from "@/components/hero";
import ShutterSpeeds from "@/components/shutter-speeds";
import InTheBox from "@/components/in-the-box";
import ExposureCounter from "@/components/exposure-counter";
import Calibration from "@/components/calibration";
import FocusFinder from "@/components/focus-finder";
import SpecSheet from "@/components/spec-sheet";
import Kyoto from "@/components/kyoto";
import Price from "@/components/price";
import QuestionCards from "@/components/question-cards";
import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";
import RevealRoot from "@/components/reveal-root";

// Concept: the page is the view through the Lume One's finder. It focuses for you (the title in the
// finder), counts the shutter's eleven speeds, then hands over the camera's paperwork (the folders on the
// desk) and lets you focus it yourself. Storyboard: .immersive/storyboard.md

export default function Home() {
  return (
    <div id="top" className="desk flex min-h-[100dvh] flex-col">
      <Hero />
      <main>
        <ShutterSpeeds />
        <InTheBox />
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
      <ExposureCounter />
    </div>
  );
}
