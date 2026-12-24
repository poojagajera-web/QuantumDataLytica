"use client";

import Link from "@/components/ui/SiteLink";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import s from "./Button.module.scss";

// One look across the site (user, 2026-12-14): no variants, a size only. A link (`href`), or, for an
// action on the page itself (the home FAQ's "Show all"), a button (`onClick`), in the same look.
type ButtonProps = {
  children: string;
  /** Ignored: the old variants are gone. Kept only so the frozen /backup copy (never edited) still compiles. */
  variant?: "primary" | "light" | "dark" | "outline";
  size?: "md" | "sm";
  cta?: string;
  ctaLocation?: string;
  className?: string;
} & ({ href: string; onClick?: never; controls?: never } | { href?: never; onClick: () => void; controls?: string });

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button({ href, onClick, controls, children, size = "md", cta, ctaLocation, className }: ButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // A slight lean toward the pointer, on pointer devices only: capped at a few pixels, so the
  // pill never jumps out of its place (it used to follow the pointer by up to a third of its
  // width).
  useGSAP(
    () => {
      const el: HTMLElement | null = ref.current ?? buttonRef.current;
      if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      const clampX = gsap.utils.clamp(-6, 6);
      const clampY = gsap.utils.clamp(-3, 3);
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo(clampX((e.clientX - (r.left + r.width / 2)) * 0.08));
        yTo(clampY((e.clientY - (r.top + r.height / 2)) * 0.15));
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref },
  );

  const classes = [s.btn, size === "sm" ? s.sm : "", className].filter(Boolean).join(" ");
  const content = (
    <>
      <span className={s.label}>
        <span className={s.text}>{children}</span>
        <span className={s.text} aria-hidden="true">
          {children}
        </span>
      </span>
      <span className={s.icon} aria-hidden="true">
        <span className={s.iconInner}>
          <ArrowIcon />
        </span>
        <span className={s.iconInner}>
          <ArrowIcon />
        </span>
      </span>
    </>
  );

  const data = { "data-cta": cta ?? children, "data-cta-location": ctaLocation };

  if (href === undefined) {
    return (
      <button ref={buttonRef} type="button" className={classes} onClick={onClick} aria-controls={controls} {...data}>
        {content}
      </button>
    );
  }

  if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a ref={ref} href={href} className={classes} {...data}>
        {content}
      </a>
    );
  }

  return (
    <Link ref={ref} href={href} className={classes} {...data}>
      {content}
    </Link>
  );
}
