"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { SpeakerHigh, SpeakerSlash } from "@phosphor-icons/react";
import { feedback, feedbackOn, onFeedbackChange, setFeedbackOn } from "@/lib/feedback";

// the sound-and-touch switch: one preference for every click, tick and vibration on the site
function SoundSwitch() {
  const on = useSyncExternalStore(onFeedbackChange, feedbackOn, () => true);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => {
        const next = !on;
        setFeedbackOn(next);
        if (next) feedback("toggle");
      }}
      className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 transition-[background-color,transform] duration-200 hover:bg-current/10 active:scale-95"
    >
      {on ? <SpeakerHigh size={18} weight="regular" aria-hidden="true" /> : <SpeakerSlash size={18} weight="regular" aria-hidden="true" />}
      <span className="max-sm:sr-only">Sound {on ? "on" : "off"}</span>
    </button>
  );
}

const LEFT = [
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
];

export default function Nav({ tone = "light" }: { tone?: "light" | "dark" }) {
  const pathname = usePathname();
  const ink = tone === "dark" ? "text-paper" : "text-ink";
  const link = (href: string) =>
    `underline-offset-[0.3em] decoration-[0.06em] transition-[text-decoration-color] duration-200 hover:underline ${
      pathname === href ? "underline" : ""
    }`;

  return (
    <nav aria-label="Main" className={`relative z-10 grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-[var(--page-pad)] py-6 text-small ${ink}`}>
      <div className="flex items-center gap-6 justify-self-start">
        {LEFT.map((l) => (
          <Link key={l.href} href={l.href} className={link(l.href)} data-fx="tick">
            {l.label}
          </Link>
        ))}
      </div>
      <Link href="/" className="font-display text-lead leading-none" aria-label="Lume, home">
        Lume
      </Link>
      <div className="flex items-center gap-4 justify-self-end">
        <SoundSwitch />
        <Link href="/contact" className={link("/contact")} data-fx="tick">
          Contact
        </Link>
      </div>
    </nav>
  );
}
