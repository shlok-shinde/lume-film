import type { CSSProperties } from "react";
import Footer from "@/components/footer";
import Folder, { FOLDERS } from "@/components/folder";
import Darkroom from "@/components/darkroom";
import WaitlistForm from "@/components/waitlist-form";
import RevealRoot from "@/components/reveal-root";
import { NOTES } from "@/lib/journal";

export const metadata = {
  title: "Journal - Lume",
  description: "Notes from the bench in Kyoto: on film, light, and the Lume One.",
};

// Journal: the darkroom (the scene), then every note on a ruled index card that opens to read, and the
// close. Each card is a native <details>, so it opens without script and is found by find-in-page.
export default function JournalPage() {
  return (
    <>
      <Darkroom />

      <main className="desk pb-[clamp(80px,12vh,160px)]">
        <Folder id="notes" tab="All notes" tabAt={0.1} colour={FOLDERS.questions} className="px-[clamp(16px,4vw,64px)] pb-[clamp(72px,9vw,140px)] pt-[clamp(96px,10vw,140px)]">
          <div className="grid grid-cols-1 items-start gap-x-12 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-[12vh]">
              <h2 id="notes-title" data-reveal className="font-display text-head leading-none tracking-[-0.02em]">
                All notes
              </h2>
              <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-6 max-w-[34ch] text-muted">
                {NOTES.length} notes so far, newest first. We write when there is something worth saying, usually
                about once a month.
              </p>
            </div>

            <ol className="flex flex-col gap-12 pt-6 lg:col-span-8">
              {NOTES.map((n, i) => (
                <li key={n.slug} id={n.slug} data-reveal style={{ "--i": i % 3 } as CSSProperties} className="scroll-mt-24">
                  <details className="note index-card group relative rounded-inner text-ink [--tab-w:200px] max-md:[--tab-w:150px]" open={i === 0}>
                    <span
                      aria-hidden="true"
                      className="index-tab absolute -top-9 flex h-10 w-[var(--tab-w)] items-center justify-center rounded-t-[14px] text-small font-semibold tabular-nums"
                      style={{ left: `calc(16px + ${i % 4} * min(110px, (100% - var(--tab-w) - 32px) / 3))` }}
                    >
                      {n.date}
                    </span>
                    <summary data-fx="paper" className="index-card__q flex cursor-pointer list-none items-start justify-between gap-6 px-6 pb-4 pt-6 [&::-webkit-details-marker]:hidden">
                      <span className="flex flex-col gap-2">
                        <span className="font-display text-[clamp(1.375rem,1.1rem+1vw,2rem)] leading-tight">{n.title}</span>
                        <span className="text-muted">{n.excerpt}</span>
                      </span>
                      <span aria-hidden="true" className="knob mt-1 grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <div className="px-6 pb-6">
                      <div className="index-card__lines flex max-w-[60ch] flex-col gap-[32px] pt-[22px] leading-[32px]">
                        {n.body.map((para) => (
                          <p key={para.slice(0, 24)}>{para}</p>
                        ))}
                      </div>
                      <p className="mt-6 text-small text-muted">
                        {n.minutes} min read · Picture: {n.print.caption}, from the archive
                      </p>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </div>
        </Folder>

        <section aria-labelledby="journal-close-title" className="mx-[var(--desk-gap)] mt-[clamp(72px,12vh,140px)]">
          <div className="about__close grid grid-cols-1 items-center gap-10 overflow-clip rounded-folder bg-biro px-[clamp(24px,5vw,80px)] py-[clamp(48px,8vw,104px)] text-paper lg:grid-cols-[1.3fr_1fr]">
            <div className="flex flex-col gap-6">
              <h2 id="journal-close-title" data-reveal className="about__close-title font-display">
                The next roll is in the tank.
              </h2>
              <p data-reveal className="max-w-[44ch]">
                Join the waitlist for one email when pre-orders open in March 2027. Notes stay here; we will not send
                them to your inbox.
              </p>
              <WaitlistForm variant="tile" />
            </div>
            <p aria-hidden="true" className="journal__counter font-display tabular-nums">36</p>
          </div>
        </section>
      </main>

      <Footer />
      <RevealRoot />
    </>
  );
}
