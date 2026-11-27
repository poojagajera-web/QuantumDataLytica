"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Lenis smooth scroll driven by the GSAP ticker so ScrollTrigger and Lenis
 * share one animation frame. Lenis honours prefers-reduced-motion by default.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.1,
        wheelMultiplier: 1,
        // The header hides on the way down, so sections (including pinned ones) land flush at the top.
        anchors: { offset: 0 },
        stopInertiaOnNavigate: true,
      }}
    >
      <GsapBridge />
      {children}
    </ReactLenis>
  );
}

/**
 * The Lenis instance only exists after ReactLenis has mounted, so the ticker is
 * attached once useLenis() returns it (not on first render, when it is undefined).
 */
function GsapBridge() {
  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    if (!lenis) return;
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(raf);
  }, [lenis]);

  // Re-measure triggers once web fonts have changed line lengths.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return null;
}
