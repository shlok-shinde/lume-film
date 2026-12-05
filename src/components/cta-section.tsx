import Image from "next/image";
import WaitlistForm from "@/components/waitlist-form";
import { CameraFront } from "@/components/camera-drawings";
import CloseTitle from "@/components/close-title";

// The close: the name in the finder once more (mirroring the opening), then one row of tiles cropped by
// both edges of the screen, the action in the middle.
export default function CTASection() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" data-frame className="scroll-mt-16 overflow-clip pt-[clamp(96px,16vh,180px)]">
      <CloseTitle />
      <div className="mt-[clamp(40px,7vh,80px)] grid grid-cols-12 gap-3 max-md:grid-cols-2">
        <div className="relative col-span-2 -ml-6 h-[380px] overflow-clip rounded-folder max-md:order-2 max-md:col-span-1 max-md:ml-[var(--desk-gap)] max-md:h-[140px]">
          <Image src="/archive/kamo-loop-poster.jpg" alt="Sunlight on the water over the stones of the Kamo River bed" fill sizes="20vw" className="object-cover" />
        </div>
        <div className="col-span-8 grid h-[380px] [background-image:radial-gradient(90%_90%_at_92%_0%,rgba(138,168,255,0.45),rgba(138,168,255,0)_62%),radial-gradient(70%_80%_at_0%_100%,rgba(6,22,110,0.4),rgba(6,22,110,0)_70%),var(--grain-fine)] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_40px_80px_-40px_rgba(26,75,224,0.65)] grid-cols-1 items-center gap-8 rounded-folder bg-biro px-[clamp(24px,4vw,64px)] text-paper lg:grid-cols-[1.1fr_1fr] max-md:col-span-2 max-md:mx-[var(--desk-gap)] max-md:h-auto max-md:py-12">
          <div className="flex flex-col gap-5">
            <h2 id="waitlist-title" data-reveal className="font-display text-head leading-none tracking-[-0.02em]">
              Join the waitlist
            </h2>
            <p data-reveal className="max-w-[40ch]">
              Pre-orders open in March 2027. One email on the day the order form goes live, and nothing else.
            </p>
            <WaitlistForm variant="tile" />
          </div>
          <CameraFront className="hidden w-full text-paper [--drawing-fill:var(--color-biro)] lg:block" title="Drawing of the Lume One" />
        </div>
        <div className="col-span-2 -mr-6 h-[380px] rounded-folder bg-stone max-md:order-3 max-md:col-span-1 max-md:mr-[var(--desk-gap)] max-md:h-[140px]" aria-hidden="true" />
      </div>
    </section>
  );
}
