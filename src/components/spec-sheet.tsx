"use client";

import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type ReactNode } from "react";
import Folder, { FOLDERS } from "@/components/folder";
import { CameraFront, CameraTop, FinderFrame, MountFront, ShutterDial } from "@/components/camera-drawings";

type Item = { name: string; value: string; note?: string };
type Group = { id: string; name: string; caption: string; drawing: ReactNode; items: Item[] };

const GROUPS: Group[] = [
  {
    id: "shutter",
    name: "Shutter",
    caption: "The shutter speed dial, set to 1/125",
    drawing: <ShutterDial className="h-full w-full" />,
    items: [
      { name: "Speeds", value: "1 s to 1/1000 s, and B" },
      { name: "Mechanism", value: "Mechanical", note: "Fires with no battery in the camera, in any cold." },
      { name: "Flash sync", value: "1/50 s" },
    ],
  },
  {
    id: "finder",
    name: "Finder",
    caption: "The finder, with its framelines and the rangefinder patch",
    drawing: <FinderFrame className="h-full w-full" />,
    items: [
      { name: "Magnification", value: "0.72×" },
      { name: "Framelines", value: "35, 50 and 90 mm" },
      { name: "Rangefinder", value: "Coupled, 0.7 m to ∞", note: "Set by hand at three distances before the camera leaves Kyoto." },
    ],
  },
  {
    id: "mount",
    name: "Lens mount",
    caption: "The M bayonet, with the shutter curtain behind it",
    drawing: <MountFront className="h-full w-full" />,
    items: [
      { name: "Mount", value: "Leica M" },
      { name: "Screw-mount lenses", value: "With an adapter", note: "Older 39 mm screw lenses fit with a plain adapter ring." },
    ],
  },
  {
    id: "body",
    name: "Body",
    caption: "The Lume One from above",
    drawing: <CameraTop className="h-full w-full" />,
    items: [
      { name: "Top and bottom plates", value: "Machined aluminium" },
      { name: "Chassis", value: "Brass" },
      { name: "Weight", value: "590 g" },
      { name: "Size", value: "138 × 79 × 38 mm" },
      { name: "Finishes", value: "Black paint, silver chrome" },
    ],
  },
  {
    id: "film",
    name: "Film",
    caption: "The Lume One from the front",
    drawing: <CameraFront className="h-full w-full" />,
    items: [
      { name: "Format", value: "35 mm, 24 × 36 frames" },
      { name: "Frame counter", value: "Resets when the back opens" },
      { name: "Battery", value: "None" },
    ],
  },
];

const WIDE = "(min-width: 1024px)"; // where the drawing sticks beside the sheet
const LINE = 0.45; // the reading line, as a share of the window height: level with the sticky drawing

export default function SpecSheet() {
  const [active, setActive] = useState(GROUPS[0].id);
  const current = GROUPS.find((g) => g.id === active) ?? GROUPS[0];
  const groups = useRef<(HTMLDivElement | null)[]>([]);

  // the drawing follows the reading, not the cursor: on wide screens it shows the last group whose
  // heading has scrolled past the reading line
  useEffect(() => {
    const wide = window.matchMedia(WIDE);
    let frame = 0;
    const pick = () => {
      frame = 0;
      if (!wide.matches) return;
      const line = window.innerHeight * LINE;
      let id = GROUPS[0].id;
      groups.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) id = GROUPS[i].id;
      });
      setActive(id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    wide.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      wide.removeEventListener("change", schedule);
    };
  }, []);

  // a group's name scrolls it to the reading line on wide screens (the drawing then follows); on a
  // phone, where the drawing sits above the sheet, it simply shows that group
  const choose = (i: number) => {
    const el = groups.current[i];
    if (!el || !window.matchMedia(WIDE).matches) return setActive(GROUPS[i].id);
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - window.innerHeight * LINE + 2 });
  };
  const onKeyFocus = (e: FocusEvent<HTMLElement>, id: string) => {
    if (e.target.matches(":focus-visible")) setActive(id);
  };

  return (
    <Folder id="specifications" tab="Specifications" tabAt={0.47} colour={FOLDERS.specs} className="px-[clamp(16px,4vw,64px)] pb-[clamp(72px,9vw,140px)] pt-[clamp(96px,10vw,140px)]">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lifted order-2 lg:order-1 lg:col-span-6">
        <div className="zigzag paper rounded-inner px-[clamp(20px,3.4vw,52px)] pb-14 pt-14 text-ink">
          <h2 id="specifications-title" data-reveal className="text-center font-display text-head leading-none tracking-[-0.02em]">
            Specifications
          </h2>
          <div className="mt-12 flex flex-col gap-11">
            {GROUPS.map((g, gi) => (
              <div
                key={g.id}
                ref={(el) => {
                  groups.current[gi] = el;
                }}
                data-reveal
                style={{ "--i": gi } as CSSProperties}
                onFocus={(e) => onKeyFocus(e, g.id)}
              >
                {/* the dimming lives on an inner box: re-rendering the revealed element's own class would undo its entrance */}
                <div className={`transition-opacity duration-200 ${active === g.id ? "" : "lg:opacity-55"}`}>
                  <h3>
                    <button
                      type="button"
                      data-fx="tick"
                      onClick={() => choose(gi)}
                      aria-current={active === g.id || undefined}
                      className="font-display text-lead leading-tight underline-offset-[0.25em] decoration-[0.06em] aria-[current=true]:underline"
                    >
                      {g.name}
                    </button>
                  </h3>
                  <dl className="mt-4 flex flex-col gap-[18px]">
                    {g.items.map((it) => (
                      <div key={it.name}>
                        <div className="flex items-baseline gap-3">
                          <dt className="min-w-0">{it.name}</dt>
                          <span className="leader" aria-hidden="true" />
                          <dd className="min-w-0 text-right tabular-nums">{it.value}</dd>
                        </div>
                        {it.note && <p className="mt-1 max-w-[34ch] text-small text-muted">{it.note}</p>}
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <figure className="lg:sticky lg:top-[12vh]">
            <div className="relative">
            <span className="tape -top-3 left-8 -rotate-6" aria-hidden="true" />
            <span className="tape -top-3 right-8 rotate-[5deg]" aria-hidden="true" />
            <div className="paper lifted-soft relative aspect-square overflow-clip rounded-[32px] p-[8%] text-biro">
              {GROUPS.map((g) => (
                <div
                  key={g.id}
                  className={`absolute inset-[8%] flex items-center justify-center transition-opacity duration-[240ms] ${g.id === current.id ? "opacity-100" : "opacity-0"}`}
                  aria-hidden={g.id !== current.id}
                >
                  {g.drawing}
                </div>
              ))}
            </div>
            </div>
            <figcaption className="mt-4 text-body">{current.caption}</figcaption>
          </figure>
        </div>
      </div>
    </Folder>
  );
}
