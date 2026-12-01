"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { scrollToTop } from "./BackToTop";
import s from "./ToTop.module.scss";

const ARROW = "M8 13V3M3.5 7.5 8 3l4.5 4.5";

/**
 * Floating back-to-top button, bottom right. It appears once the reader is past the
 * first screen, and its ring fills with how far down the page they are. Both are
 * written straight to the DOM on scroll, so scrolling never re-renders React. It steps
 * aside while the footer's own "Back to top" is on screen: one arrow at a time.
 */
export function ToTop() {
  const ref = useRef<HTMLButtonElement>(null);

  const update = (scroll: number, progress: number) => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--p", progress.toFixed(4));
    el.toggleAttribute("data-show", scroll > window.innerHeight * 0.8);
  };

  const lenis = useLenis(({ scroll, progress }) => update(scroll, progress));

  // Right state on load too (e.g. a refresh halfway down the page).
  useEffect(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    update(window.scrollY, max > 0 ? window.scrollY / max : 0);

    const link = document.querySelector("[data-back-to-top]");
    if (!link) return;
    // A little early, so the button has gone by the time the link is there.
    const seen = new IntersectionObserver((news) => ref.current?.toggleAttribute("data-rest", news.at(-1)!.isIntersecting), {
      rootMargin: "0px 0px 96px 0px",
    });
    seen.observe(link);
    return () => seen.disconnect();
  }, []);

  return (
    <button ref={ref} type="button" className={s.toTop} aria-label="Back to top" onClick={() => scrollToTop(lenis)}>
      <svg className={s.ring} viewBox="0 0 64 64" aria-hidden="true">
        <circle className={s.track} cx="32" cy="32" r="30.5" pathLength={1} />
        <circle className={s.fill} cx="32" cy="32" r="30.5" pathLength={1} />
      </svg>
      {/* Two arrows: on hover the first rolls out of the top as the second rolls in. */}
      <span className={s.icon} aria-hidden="true">
        {[0, 1].map((i) => (
          <svg key={i} viewBox="0 0 16 16" fill="none">
            <path d={ARROW} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ))}
      </span>
    </button>
  );
}
