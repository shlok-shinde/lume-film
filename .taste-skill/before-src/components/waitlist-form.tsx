"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log("Waitlist signup:", Object.fromEntries(formData));
        setSubmitted(true);
      }}
    >
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Email address
        </label>
        <input
          id="email"
          type="email"
          required
          className="w-full rounded-xl border border-white/[.12] dark:border-black/[.12] bg-background/30 dark:bg-white/[.03] px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all"
          placeholder="you@example.com"
        />
      </div>
      <button
        type="submit"
        disabled={submitted}
        className={`w-full rounded-xl px-4 py-3 font-semibold text-sm uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-[0.98] ${
          submitted
            ? "bg-accent/50 cursor-not-allowed"
            : "bg-accent text-accent-foreground hover:scale-[1.02] active:scale-[0.98]"
        }`}
      >
        {submitted ? "Joined" : "Join the waitlist"}
      </button>
    </form>
  );
}
