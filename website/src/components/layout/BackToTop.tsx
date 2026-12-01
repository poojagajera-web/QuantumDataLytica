"use client";

import type Lenis from "lenis";
import { useLenis } from "lenis/react";

/** Smooth-scrolls to the top and moves focus back to the start of the content. */
export function scrollToTop(lenis: Lenis | undefined) {
  if (lenis) lenis.scrollTo(0, { duration: 1.8 });
  else window.scrollTo({ top: 0 });
  document.getElementById("main")?.focus({ preventScroll: true });
}

export function BackToTop({ className }: { className?: string }) {
  const lenis = useLenis();
  return (
    <button type="button" className={className} data-back-to-top="" onClick={() => scrollToTop(lenis)}>
      Back to top
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
