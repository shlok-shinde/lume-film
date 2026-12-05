import Link from "next/link";
import MotionSwitch from "@/components/motion-switch";

const PAGES = [
  { label: "Work", href: "/" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

const SECTIONS = [
  { label: "The shutter", href: "/#shutter" },
  { label: "The camera", href: "/#camera" },
  { label: "Focusing", href: "/#focusing" },
  { label: "Specifications", href: "/#specifications" },
  { label: "Kyoto", href: "/#kyoto" },
  { label: "Price", href: "/#price" },
];

const LEGAL = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const linkClass = "underline-offset-[0.25em] decoration-[0.06em] hover:underline";

export default function Footer() {
  return (
    <footer className="desk overflow-clip px-[var(--page-pad)] pb-8 pt-20">
      <p aria-hidden="true" className="font-display text-[clamp(5.5rem,27vw,30rem)] leading-[0.8] tracking-[-0.04em]">
        Lume
      </p>

      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-12">
        <ul className="flex flex-col gap-2 font-display text-[clamp(1.625rem,1.2rem+1.4vw,2.25rem)] leading-tight text-biro-pale md:col-span-5">
          <li>Kyoto, Japan</li>
          <li><a href="mailto:lume@camera.co" className={linkClass}>lume@camera.co</a></li>
        </ul>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          {[PAGES, SECTIONS, LEGAL].map((group, i) => (
            <ul key={i} className="flex flex-col gap-2">
              {group.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass} data-fx="tick">{l.label}</Link>
                </li>
              ))}
            </ul>
          ))}
        </nav>
      </div>

      <p className="mt-16 max-w-[72ch] text-small text-[#c8c8c4]">
        Pictures: Kusakabe Kimbei, photographs of Kyoto, c. 1890, KITLV, public domain; photographs of Kyoto,
        c. 1890–1903, Rijksmuseum, CC0; via Wikimedia Commons. Footage:{" "}
        <a className="underline" href="https://commons.wikimedia.org/wiki/File:Kamogawa_-_scenes_-_2022_01_02.ogg">
          “Kamogawa - scenes - 2022 01 02”
        </a>{" "}
        by Nesnad, and a still from{" "}
        <a className="underline" href="https://commons.wikimedia.org/wiki/File:Kamo_River_in_Kyoto,_Japan_2013.12.07.ogv">
          “Kamo River in Kyoto, Japan”
        </a>{" "}
        by Kamigata0, both{" "}
        <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons.
      </p>

      <div className="mt-10 flex flex-wrap justify-between gap-4 text-small">
        <span>Lume Camera Co. 2026</span>
        <span className="flex gap-6">
          <MotionSwitch />
          <a href="#top" className={linkClass}>Back to top</a>
        </span>
      </div>
    </footer>
  );
}
