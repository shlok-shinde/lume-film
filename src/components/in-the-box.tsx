import { FOLDERS, folderStyle } from "@/components/folder";

// Between the scenes and the paperwork: what ships in the box, seen edge on as a stack of folders.
// Each tab opens its folder further down; the front folder (the camera) follows directly.
const STACK = [
  { href: "#price", tab: "Price", colour: FOLDERS.price, at: 0.95 },
  { href: "#kyoto", tab: "Kyoto", colour: FOLDERS.kyoto, at: 0.7 },
  { href: "#specifications", tab: "Specifications", colour: FOLDERS.specs, at: 0.47 },
  { href: "#focusing", tab: "Focusing", colour: FOLDERS.focus, at: 0.24 },
];

export default function InTheBox() {
  return (
    <div className="desk pt-[clamp(80px,11vh,128px)]">
      <div className="px-[var(--page-pad)] text-center">
        <p data-reveal className="font-display text-head leading-none tracking-[-0.02em] text-paper">In the box</p>
        <p data-reveal className="mx-auto mt-5 max-w-[40ch] text-paper/70">
          The camera comes with its paperwork: the calibration card, the manual, a letter from the bench, and the price
          of keeping it running.
        </p>
      </div>
      <nav aria-label="Sections" className="pt-[clamp(56px,8vh,96px)]">
        {STACK.map((f) => (
          <div key={f.href} className="stack-band mx-[var(--desk-gap)] -mb-[20px] max-md:-mb-[16px]" style={folderStyle(f.colour, f.at)}>
            <a href={f.href} className="folder__tab hover:underline underline-offset-4" data-fx="paper">
              {f.tab}
            </a>
          </div>
        ))}
      </nav>
    </div>
  );
}
