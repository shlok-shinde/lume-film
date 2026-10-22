"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkle } from "@phosphor-icons/react";

const NAV_LINKS = [
  { href: "/", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 h-16 border-b border-white/[.08] dark:border-black/[.08] backdrop-blur bg-background/80 dark:bg-background/80">
      <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-[1rem] font-bold tracking-tighter uppercase transition-colors hover:text-accent"
        >
          <Sparkle size={16} weight="fill" />
          <span>LUME</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href ? "text-accent" : "text-foreground/60 hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <a
          href="/contact"
          className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border border-accent bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-wider transition-all hover:bg-accent/90"
        >
          Contact
        </a>
      </div>
    </nav>
  );
}
