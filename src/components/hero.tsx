import Nav from "@/components/nav";
import { FOLDERS, folderStyle } from "@/components/folder";

// The folders behind the front one, back to front. Each tab opens its folder further down the page.
const STACK = [
  { href: "#price", tab: "Price", colour: FOLDERS.price, at: 0.95 },
  { href: "#kyoto", tab: "Kyoto", colour: FOLDERS.kyoto, at: 0.7 },
  { href: "#specifications", tab: "Specifications", colour: FOLDERS.specs, at: 0.47 },
  { href: "#focusing", tab: "Focusing", colour: FOLDERS.focus, at: 0.24 },
];

export default function Hero() {
  return (
    <header className="desk relative flex flex-col">
      <Nav tone="dark" />
      <div className="px-[var(--desk-gap)] pt-[clamp(8px,3vh,40px)] text-center">
        <h1 className="rise-in font-display text-name leading-[0.95] tracking-[-0.02em]">Lume One</h1>
        <p className="rise-in mx-auto mt-7 max-w-[46ch] text-lead leading-snug [--d:180ms]">
          A 35mm film rangefinder, assembled and calibrated by hand in Kyoto. No screen, no battery,
          nothing to update. Pre-orders open in March&nbsp;2027.
        </p>
      </div>

      <nav aria-label="Sections" className="pt-[clamp(72px,9vh,120px)]">
        {STACK.map((f, i) => (
          <div
            key={f.href}
            className="stack-band rise-in mx-[var(--desk-gap)] -mb-[20px] max-md:-mb-[16px]"
            style={{ ...folderStyle(f.colour, f.at), animationDelay: `${300 + i * 90}ms` }}
          >
            <a href={f.href} className="folder__tab hover:underline underline-offset-4" data-fx="paper">
              {f.tab}
            </a>
          </div>
        ))}
      </nav>
    </header>
  );
}
