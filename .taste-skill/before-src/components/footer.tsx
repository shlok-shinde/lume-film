"use client";

import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Work", href: "/" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[.06] dark:border-black/[.06] bg-background/60 dark:bg-black/[.60] py-16">
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 font-mono text-[0.875rem] font-bold tracking-tighter uppercase text-foreground/40">
          <span>LUME</span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-foreground/50">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-foreground transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>
        <nav className="flex items-center gap-6 text-sm text-foreground/40">
          {LEGAL_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-foreground/60 transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-xs text-foreground/30 font-mono">
          Lume Camera Co. 2026
        </p>
      </div>
    </footer>
  );
}
