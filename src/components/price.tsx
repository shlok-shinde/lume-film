import type { CSSProperties } from "react";
import Folder, { FOLDERS } from "@/components/folder";
import { ShutterDial } from "@/components/camera-drawings";

type Row = { name: string; price: string; note?: string };

const GROUPS: { name: string; rows: Row[] }[] = [
  {
    name: "The camera",
    rows: [
      { name: "Lume One, black paint", price: "€2,480", note: "Wears to brass at the edges over the years." },
      { name: "Lume One, silver chrome", price: "2,480", note: "Satin chrome over the machined aluminium plates." },
    ],
  },
  {
    name: "In the box",
    rows: [
      { name: "Calibration card", price: "Included", note: "Your camera’s measured speeds, signed at the bench." },
      { name: "Leather strap", price: "Included" },
      { name: "Body cap and shoe cover", price: "Included" },
      { name: "Printed manual", price: "Included" },
    ],
  },
  {
    name: "Later on",
    rows: [
      { name: "Re-calibration in Kyoto", price: "€140", note: "Shutter timed again, rangefinder reset, card re-issued." },
      { name: "Shutter service after ten years", price: "220" },
      { name: "Insured shipping, both ways", price: "Included" },
    ],
  },
];

export default function Price() {
  return (
    <Folder id="price" tab="Price" tabAt={0.95} colour={FOLDERS.price} className="grid grid-cols-1 gap-x-8 gap-y-12 px-[clamp(16px,4vw,64px)] pb-[clamp(72px,9vw,140px)] pt-[clamp(96px,10vw,140px)] lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 id="price-title" data-reveal className="font-display text-head leading-none tracking-[-0.02em]">
          Price
        </h2>
        <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-6 max-w-[30ch]">
          One camera, two finishes, and what it costs to keep it running for decades.
        </p>
        <ShutterDial className="mt-12 w-[min(100%,280px)] text-biro-pale" />
      </div>

      <div className="grid grid-cols-1 items-start gap-x-16 md:grid-cols-2 lg:col-span-8">
        {GROUPS.map((g, gi) => (
          <div key={g.name} data-reveal style={{ "--i": gi } as CSSProperties} className="mb-12">
            <h3 className="font-display text-lead leading-tight">{g.name}</h3>
            <dl className="mt-5 flex flex-col gap-[22px]">
              {g.rows.map((r) => (
                <div key={r.name}>
                  <div className="flex items-baseline justify-between gap-6">
                    <dt>{r.name}</dt>
                    <dd className="shrink-0 tabular-nums">{r.price}</dd>
                  </div>
                  {r.note && <p className="mt-1 max-w-[36ch] text-small text-[#c8c8c4]">{r.note}</p>}
                </div>
              ))}
            </dl>
          </div>
        ))}
        <p className="text-small text-[#c8c8c4] md:col-span-2">
          Prices include VAT for the EU. Pre-orders open in March 2027.
        </p>
      </div>
    </Folder>
  );
}
