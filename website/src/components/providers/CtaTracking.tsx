"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Pushes a `cta_click` event for every element marked with data-cta.
 * GTM/GA4 can pick it up once the container is installed. A click is not a lead.
 */
export function CtaTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-cta]");
      if (!target) return;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "cta_click",
        page_path: window.location.pathname,
        cta_label: target.dataset.cta,
        cta_location: target.dataset.ctaLocation ?? "unknown",
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
