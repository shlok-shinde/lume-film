"use client";

import { useEffect } from "react";
import { feedback, unlockAudio, type Feedback } from "@/lib/feedback";

// One listener for the whole page: any element marked data-fx="press|toggle|tick|paper|…" sounds and
// vibrates as it is pressed, by pointer or by keyboard. A mouse sounds on the way down; a finger sounds on
// the tap itself, so a scroll that happens to start on a card stays silent, and the sound and vibration
// land inside the tap, the only moment phones allow them to start.
export default function FeedbackRoot() {
  useEffect(() => {
    const kindOf = (t: EventTarget | null) =>
      (t instanceof Element ? t.closest<HTMLElement>("[data-fx]")?.dataset.fx : undefined) as Feedback | undefined;
    let finger = false;

    const onPointer = (e: PointerEvent) => {
      finger = e.pointerType === "touch";
      if (finger || e.button !== 0) return;
      const kind = kindOf(e.target);
      if (kind) feedback(kind);
    };
    const onClick = (e: MouseEvent) => {
      unlockAudio();
      if (!finger || e.detail === 0) return; // detail 0: a click made by the keyboard, already sounded
      finger = false;
      const kind = kindOf(e.target);
      if (kind) feedback(kind);
    };
    const onKey = (e: KeyboardEvent) => {
      unlockAudio();
      if (e.repeat || (e.key !== "Enter" && e.key !== " ")) return;
      const kind = kindOf(e.target);
      if (kind) feedback(kind);
    };
    const opts = { capture: true, passive: true } as const;
    document.addEventListener("pointerdown", onPointer, opts);
    document.addEventListener("touchend", unlockAudio, opts);
    document.addEventListener("click", onClick, opts);
    document.addEventListener("keydown", onKey, opts);
    return () => {
      document.removeEventListener("pointerdown", onPointer, opts);
      document.removeEventListener("touchend", unlockAudio, opts);
      document.removeEventListener("click", onClick, opts);
      document.removeEventListener("keydown", onKey, opts);
    };
  }, []);
  return null;
}
