import Image from "next/image";
import type { CSSProperties } from "react";
import Folder, { FOLDERS } from "@/components/folder";
import RiverLoop from "@/components/river-loop";

type Plate = { src: string; title: string; year: string; maker: string; source: string; alt: string };

const PLATES: Plate[] = [
  { src: "maruyama", title: "Maruyama, cherry blossom", year: "c. 1890–1903", maker: "Unknown photographer", source: "Rijksmuseum", alt: "A lane in Maruyama with cherry trees in flower and a teahouse, around 1890" },
  { src: "nijo", title: "Nijō Castle", year: "c. 1890", maker: "Kusakabe Kimbei", source: "KITLV", alt: "Pine trees in front of the stone wall and moat of Nijō Castle, around 1890" },
  { src: "daibutsu-bell", title: "The bell of the Daibutsu", year: "c. 1890", maker: "Kusakabe Kimbei", source: "KITLV", alt: "The great bell of the Daibutsu temple under its tiled bell house, around 1890" },
  { src: "chionin", title: "Chion-in temple", year: "c. 1890", maker: "Kusakabe Kimbei", source: "KITLV", alt: "The main hall of Chion-in temple across a wide gravel courtyard, around 1890" },
  { src: "kiyomizu", title: "Kiyomizu-dera", year: "c. 1890–1903", maker: "Unknown photographer", source: "Rijksmuseum", alt: "The wooden stage of Kiyomizu-dera standing on tall timber pillars over the trees, around 1890" },
  { src: "aoi-matsuri", title: "The Aoi Matsuri", year: "c. 1890–1903", maker: "Unknown photographer", source: "Rijksmuseum", alt: "People in white robes resting beside the procession of the Aoi Matsuri festival, hand-coloured, around 1890" },
  { src: "chionin-bell", title: "The great bell of Chion-in", year: "c. 1890", maker: "Kusakabe Kimbei", source: "KITLV", alt: "Four people standing beneath the great bronze bell of Chion-in, around 1890" },
  { src: "kiyomizu-hall", title: "Inside Kiyomizu-dera", year: "c. 1890–1903", maker: "Unknown photographer", source: "Rijksmuseum", alt: "The long pillared hall of Kiyomizu-dera hung with votive boards and lanterns, around 1890" },
];

// each print sits a hair off square in its mount, the way a hand puts it there
const TILT = ["-rotate-[0.8deg]", "rotate-[0.6deg]", "-rotate-[0.4deg]", "rotate-[0.9deg]"];

export default function Kyoto() {
  return (
    <Folder id="kyoto" tab="Kyoto" tabAt={0.7} colour={FOLDERS.kyoto} className="px-[clamp(16px,4vw,64px)] pb-[clamp(72px,9vw,140px)] pt-[clamp(96px,10vw,140px)]">
      <h2 id="kyoto-title" data-reveal className="font-display text-head leading-none tracking-[-0.02em]">
        Made at one bench in Kyoto
      </h2>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <article data-reveal style={{ "--i": 1 } as CSSProperties} className="lifted lg:col-span-7">
          <div className="paper rounded-t-inner px-[clamp(24px,4.4vw,64px)] pb-12 pt-[clamp(32px,4vw,56px)]">
            <div className="flex flex-col gap-[1.1em] max-w-[56ch]">
              <p>
                Every Lume One is put together by one person, from the brass chassis outwards. It takes most of a
                week, and nobody hands it on halfway through.
              </p>
              <p>
                We machine the top and bottom plates from solid aluminium, fit the shutter, and then wait. A new
                shutter settles over its first few thousand firings, so we run each one for a day before we time
                anything.
              </p>
              <p>
                Then we measure every speed, from one second to a thousandth, and write the results on the card
                that goes in the box. The rangefinder is set by eye at three distances.
              </p>
              <p>
                There is no software to update and nothing to charge. If something drifts in ten years, send the
                camera back to the same bench.
              </p>
            </div>
            <p className="mt-10 font-text text-lead italic leading-tight">The workshop, Kyoto</p>
            <p className="mt-1 text-small text-muted">Lume Camera Co.</p>
          </div>
          <div className="perforation paper" aria-hidden="true" />
          <div className="paper flex flex-wrap items-center justify-between gap-4 rounded-b-inner px-[clamp(24px,4.4vw,64px)] py-6">
            <span>Write to the workshop</span>
            <a href="mailto:lume@camera.co" className="font-semibold text-biro underline-offset-[0.25em] hover:underline">
              lume@camera.co
            </a>
          </div>
        </article>

        <figure data-reveal style={{ "--i": 2 } as CSSProperties} className="mount self-start lg:col-span-5 lg:rotate-[0.6deg]">
          <div className="mount__print overflow-clip rounded-[6px]">
            <RiverLoop />
          </div>
          <figcaption className="mt-3 text-small italic">Gulls over the Kamo River in Kyoto, filmed in January 2022.</figcaption>
        </figure>
      </div>

      <h3 className="mt-[clamp(88px,9vw,140px)] font-display text-lead leading-tight" data-reveal>
        Kyoto, around 1890
      </h3>
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">
        {PLATES.map((p, i) => (
          <li key={p.src} data-reveal style={{ "--i": i % 4 } as CSSProperties} className={i >= 6 ? "max-md:hidden" : undefined}>
            <figure className={`mount ${TILT[i % 4]} max-md:p-2.5`}>
              <div className="mount__print">
                <span className="corner corner--tl" aria-hidden="true" />
                <span className="corner corner--tr" aria-hidden="true" />
                <span className="corner corner--bl" aria-hidden="true" />
                <span className="corner corner--br" aria-hidden="true" />
                <Image
                  src={`/archive/sq/${p.src}.jpg`}
                  alt={p.alt}
                  width={1000}
                  height={1000}
                  sizes="(min-width: 1024px) 24vw, 48vw"
                  className="aspect-square w-full bg-charcoal object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-col gap-0.5 text-small leading-snug">
                <span className="flex flex-wrap justify-between gap-x-3">
                  <span className="font-semibold">{p.title}</span>
                  <span className="italic tabular-nums">{p.year}</span>
                </span>
                <span className="text-muted">
                  {p.maker}
                  <span className="max-md:hidden">, {p.source}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Folder>
  );
}
