import type { CSSProperties } from "react";
import Image from "next/image";
import Footer from "@/components/footer";
import Folder, { FOLDERS } from "@/components/folder";
import BenchWeek from "@/components/bench-week";
import WaitlistForm from "@/components/waitlist-form";
import RevealRoot from "@/components/reveal-root";
import { ShutterDial } from "@/components/camera-drawings";

export const metadata = {
  title: "About - Lume",
  description: "One person builds each Lume One at one bench in Kyoto, over most of a week. Why we make it, and the rules we build it by.",
};

// About: one week at the bench (the scene), then why we make it, the rules of the bench, and the close.
const RULES = [
  { n: "01", title: "One person per camera", body: "Whoever starts a camera on Monday finishes it on Saturday. Their initials go on the calibration card." },
  { n: "02", title: "Nothing to charge", body: "The shutter is mechanical at every speed. There is no meter, no screen and no battery door." },
  { n: "03", title: "Measured, not assumed", body: "Every speed is timed on the camera it belongs to, and the real figures are written down, even the ones that run a little slow." },
  { n: "04", title: "Repaired where it was made", body: "If it drifts in ten years, it comes back to the same bench to be re-timed, and goes home with a new card." },
];

export default function AboutPage() {
  return (
    <>
      <BenchWeek />

      <main className="desk pb-[clamp(80px,12vh,160px)]">
        <Folder id="why" tab="Why film" tabAt={0.12} colour={FOLDERS.camera} className="px-[clamp(16px,4vw,64px)] pb-[clamp(72px,9vw,140px)] pt-[clamp(96px,10vw,140px)]">
          <h2 id="why-title" className="sr-only">Why film</h2>
          <p data-reveal className="about__quote font-display">
            Thirty-six frames. One roll. No instant review.
          </p>
          <div className="mt-[clamp(48px,7vw,96px)] grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div data-reveal style={{ "--i": 1 } as CSSProperties} className="flex max-w-[56ch] flex-col gap-[1.1em] lg:col-span-6">
              <p>
                Lume was started for people who make the picture before the shutter fires, not after. On film every
                frame costs something, so you look longer, wait for the light, and take the one you meant.
              </p>
              <p>
                A camera for that should get out of the way. No menus, no updates, no subscription. You set the speed
                with your thumb, focus by eye in the bright patch, and the only thing that runs out is the roll.
              </p>
            </div>
            <div data-reveal style={{ "--i": 2 } as CSSProperties} className="flex max-w-[56ch] flex-col gap-[1.1em] lg:col-span-5 lg:col-start-8">
              <p>
                So we build one camera, slowly, and keep building it. The Lume One takes any Leica M lens, any 35 mm
                film, and works the same in the cold as it does in the sun.
              </p>
              <p className="text-muted">
                We are a small workshop. If you write to us, the person who answers may be the one who timed your
                shutter.
              </p>
            </div>
          </div>
        </Folder>

        <Folder id="rules" tab="The bench rules" tabAt={0.55} colour={FOLDERS.kyoto} className="px-[clamp(16px,4vw,64px)] pb-[clamp(72px,9vw,140px)] pt-[clamp(96px,10vw,140px)]">
          <div className="grid grid-cols-1 items-start gap-x-12 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="rules-title" data-reveal className="font-display text-head leading-none tracking-[-0.02em]">
                Four rules we build by
              </h2>
              <ol className="mt-12 flex flex-col gap-5">
                {RULES.map((r, i) => (
                  <li key={r.n} data-reveal style={{ "--i": i } as CSSProperties} className="paper lifted-soft grid grid-cols-[auto_1fr] gap-x-6 rounded-inner p-[clamp(20px,3vw,32px)]">
                    <span className="font-display text-head leading-none text-biro tabular-nums">{r.n}</span>
                    <div>
                      <h3 className="text-lead font-semibold leading-snug">{r.title}</h3>
                      <p className="mt-2 max-w-[48ch] text-muted">{r.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <figure data-reveal style={{ "--i": 2 } as CSSProperties} className="mount self-start lg:sticky lg:top-[12vh] lg:col-span-5 lg:mt-[120px] lg:rotate-[0.8deg]">
              <div className="mount__print">
                <span className="corner corner--tl" aria-hidden="true" />
                <span className="corner corner--tr" aria-hidden="true" />
                <span className="corner corner--bl" aria-hidden="true" />
                <span className="corner corner--br" aria-hidden="true" />
                <Image
                  src="/archive/sq/street.jpg"
                  alt="A street in Kyoto around 1890, lined with shopfronts and banners"
                  width={1000}
                  height={1000}
                  sizes="(min-width: 1024px) 36vw, 90vw"
                  className="aspect-square w-full bg-charcoal object-cover"
                />
              </div>
              <figcaption className="mt-3 text-small italic">Kyoto, around 1890. The bench is a few streets from here.</figcaption>
            </figure>
          </div>
        </Folder>

        <section aria-labelledby="about-close-title" className="mx-[var(--desk-gap)] mt-[clamp(72px,12vh,140px)]">
          <div className="about__close grid grid-cols-1 items-center gap-10 overflow-clip rounded-folder bg-biro px-[clamp(24px,5vw,80px)] py-[clamp(48px,8vw,104px)] text-paper lg:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col gap-6">
              <h2 id="about-close-title" data-reveal className="about__close-title font-display">
                Your week is booked in March.
              </h2>
              <p data-reveal className="max-w-[44ch]">
                Pre-orders open in March 2027 and cameras are built in the order they are ordered. One email on the
                day the order form opens, and nothing else.
              </p>
              <WaitlistForm variant="tile" />
              <a href="mailto:lume@camera.co" className="w-fit text-paper/80 underline-offset-[0.25em] hover:underline">
                Or write to the bench: lume@camera.co
              </a>
            </div>
            <ShutterDial className="mx-auto hidden w-full max-w-[380px] text-paper lg:block" />
          </div>
        </section>
      </main>

      <Footer />
      <RevealRoot />
    </>
  );
}
