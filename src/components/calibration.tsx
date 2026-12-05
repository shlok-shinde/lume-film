import type { CSSProperties } from "react";
import Folder, { FOLDERS } from "@/components/folder";
import { CameraFront, CameraTop } from "@/components/camera-drawings";

// Specimen values: every card carries the times measured on its own camera.
export const SPEEDS: [string, string][] = [
  ["1 s", "1.01 s"],
  ["1/2", "1/2"],
  ["1/4", "1/4"],
  ["1/8", "1/8.1"],
  ["1/15", "1/15"],
  ["1/30", "1/30.4"],
  ["1/60", "1/61"],
  ["1/125", "1/124"],
  ["1/250", "1/247"],
  ["1/500", "1/489"],
  ["1/1000", "1/962"],
];

// a steel paper clip holding the card to the folder
function PaperClip({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 86" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="clip-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a8f97" />
          <stop offset="0.45" stopColor="#f4f5f7" />
          <stop offset="1" stopColor="#7d828a" />
        </linearGradient>
      </defs>
      <path
        d="M24 30 V68 a8 8 0 0 1 -16 0 V12 a6 6 0 0 1 12 0 V60 a3 3 0 0 1 -6 0 V24"
        fill="none" stroke="url(#clip-steel)" strokeWidth="3.4" strokeLinecap="round"
        style={{ filter: "drop-shadow(0 2px 1.5px rgba(0,0,0,0.35))" }}
      />
    </svg>
  );
}

export default function Calibration() {
  return (
    <Folder id="camera" tab="The camera" tabAt={0} colour={FOLDERS.camera} className="!mt-0 px-[clamp(16px,4vw,64px)] pb-[clamp(72px,9vw,140px)] pt-9">
      <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#waitlist"
              className="press inline-flex min-h-14 items-center rounded-full bg-biro px-8 font-semibold text-paper hover:bg-biro-deep"
              data-fx="press"
            >
              Join the waitlist
            </a>
            <p className="text-muted">From €2,480</p>
          </div>
          <h2 id="camera-title" data-reveal className="mt-[clamp(96px,9vw,140px)] font-display text-head leading-none tracking-[-0.02em]">
            Built by hand, timed by hand
          </h2>
          <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-6 max-w-[44ch]">
            Each Lume One is assembled at one bench in Kyoto, from the brass chassis outwards, by one person, over
            most of a week. The card on top of the paperwork is the record of that week.
          </p>
        </div>
        <figure className="lg:col-span-7">
          <CameraFront className="w-full text-biro" />
          <figcaption className="mt-2 text-small text-muted">
            The Lume One from the front: rangefinder window, frame window, viewfinder, and a 50 mm lens on the M mount.
          </figcaption>
        </figure>
      </div>

      <div className="mt-[clamp(64px,7vw,110px)] grid grid-cols-1 items-start gap-x-12 gap-y-14 lg:grid-cols-12">
        <div data-reveal className="lifted relative lg:col-span-5 lg:rotate-[-1.2deg]">
        <PaperClip className="absolute -top-7 left-10 z-10 h-[86px] w-[34px]" />
        <aside
          aria-labelledby="card-title"
          className="zigzag paper-stone rounded-inner px-8 pb-12 pt-11"
        >
          <h3 id="card-title" className="font-display text-lead leading-tight">Calibration card</h3>
          <p className="mt-1 text-small text-muted">Lume One, black paint. A specimen; yours carries its own figures.</p>
          <table className="mt-6 w-full text-body tabular-nums">
            <caption className="sr-only">Shutter speeds as set and as measured</caption>
            <thead>
              <tr className="text-small text-muted">
                <th scope="col" className="pb-2 text-left font-normal">Set</th>
                <th scope="col" className="pb-2 text-right font-normal">Measured</th>
              </tr>
            </thead>
            <tbody>
              {SPEEDS.map(([set, measured]) => (
                <tr key={set}>
                  <td className="py-[3px]">{set}</td>
                  <td className="py-[3px] text-right">{measured}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6">Rangefinder set at 0.7 m, 2 m and infinity.</p>
          <p className="mt-6 flex items-baseline gap-3">
            <span className="whitespace-nowrap">Assembled in Kyoto by</span>
            <span className="leader" aria-hidden="true" />
          </p>
        </aside>
        </div>

        <div className="lg:col-span-7 lg:pt-10">
          <h3 data-reveal className="font-display text-lead leading-tight">What the card records</h3>
          <ul data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-5 flex max-w-[52ch] flex-col gap-3">
            <li>The time each of the eleven speeds actually gives, measured on your shutter after a day of running in.</li>
            <li>The three distances the rangefinder was set at, by eye, against a target on the bench wall.</li>
            <li>The finish, and the name of the person who put your camera together.</li>
          </ul>
          <figure data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-12 max-md:hidden">
            <CameraTop className="w-full text-biro" />
            <figcaption className="mt-2 text-small text-muted">
              From above: rewind knob, accessory shoe, shutter dial set to 1/125, and the advance lever.
            </figcaption>
          </figure>
        </div>
      </div>
    </Folder>
  );
}
