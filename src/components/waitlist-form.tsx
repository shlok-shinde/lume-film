"use client";

import { useState } from "react";
import { feedback } from "@/lib/feedback";

// Not wired to a backend yet: it records the address in the console, as before.
export default function WaitlistForm({ variant = "page" }: { variant?: "page" | "tile" }) {
  const [submitted, setSubmitted] = useState(false);
  const tile = variant === "tile";

  return (
    <form
      className={tile ? "w-full max-w-[460px]" : "space-y-6"}
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log("Waitlist signup:", Object.fromEntries(formData));
        feedback("shutter");
        setSubmitted(true);
      }}
    >
      <label htmlFor={`email-${variant}`} className={tile ? "sr-only" : "mb-2 block font-semibold text-foreground"}>
        Email address
      </label>
      <div className={tile ? "flex items-center gap-2 rounded-full bg-paper p-1.5 pl-6 text-ink" : "space-y-4"}>
        <input
          id={`email-${variant}`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={
            tile
              ? "min-h-12 min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-muted"
              : "min-h-14 w-full rounded-full bg-surface px-6 text-body text-ink outline-none focus:ring-2 focus:ring-biro"
          }
        />
        <button
          type="submit"
          disabled={submitted}
          className={`press min-h-12 shrink-0 rounded-full px-6 font-semibold ${
            tile ? "bg-ink text-paper hover:bg-charcoal" : "w-full bg-biro text-paper hover:bg-biro-deep min-h-14"
          } disabled:cursor-default disabled:bg-charcoal`}
        >
          {submitted ? "You’re on the list" : "Join"}
        </button>
      </div>
    </form>
  );
}
