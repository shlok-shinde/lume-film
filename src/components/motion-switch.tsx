"use client";

import { useSyncExternalStore } from "react";
import { motionWelcome, setMotion } from "@/lib/motion";

// Site-wide motion off and on, remembered. Off gives the static page: no held scenes, no smooth
// scroll, no entrances, and the river loop stays still.
export default function MotionSwitch() {
  const on = useSyncExternalStore(() => () => {}, motionWelcome, () => true);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => setMotion(!on)}
      data-fx="toggle"
      className="underline-offset-[0.25em] decoration-[0.06em] hover:underline"
    >
      Motion {on ? "on" : "off"}
    </button>
  );
}
