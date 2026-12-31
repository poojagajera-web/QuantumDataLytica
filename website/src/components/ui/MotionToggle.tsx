"use client";

import s from "./MotionToggle.module.scss";

/**
 * A small round control that pauses and plays a section's endless motion (the home page's gliding
 * machine rows and drifting feedback wall), so visitors can stop moving text and read it without
 * holding the pointer on it (2026-12-31). Not a call to action: it sits beside the motion it
 * controls, in glass, outside the one button theme. Hidden when the motion is off anyway
 * (reduced motion; each section hides it where its motion stands still).
 */
export function MotionToggle({
  paused,
  onToggle,
  what,
  className,
}: {
  paused: boolean;
  onToggle: () => void;
  /** What moves, for the screen-reader label: "Pause the <what>". */
  what: string;
  className?: string;
}) {
  const label = `${paused ? "Play" : "Pause"} the ${what}`;
  return (
    <button type="button" className={`${s.toggle} ${className ?? ""}`} onClick={onToggle} aria-label={label} title={label}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        {paused ? <path d="M5 3.2v9.6L12.6 8Z" /> : <path d="M4.5 3h2.4v10H4.5ZM9.1 3h2.4v10H9.1Z" />}
      </svg>
    </button>
  );
}
