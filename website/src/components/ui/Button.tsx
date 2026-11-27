"use client";

import Link from "@/components/ui/SiteLink";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import s from "./Button.module.scss";

type Variant = "primary" | "light" | "dark" | "outline";

type ButtonProps = {
  href: string;
  children: string;
  variant?: Variant;
  size?: "md" | "sm";
  cta?: string;
  ctaLocation?: string;
  icon?: ReactNode | false;
  className?: string;
};

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button({ href, children, variant = "primary", size = "md", cta, ctaLocation, icon, className }: ButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  // Magnetic pull on pointer devices only.
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.32);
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

  const classes = [s.btn, s[variant], size === "sm" ? s.sm : "", className].filter(Boolean).join(" ");
  const content = (
    <>
      <span className={s.label}>
        <span className={s.text}>{children}</span>
        <span className={s.text} aria-hidden="true">
          {children}
        </span>
      </span>
      {icon !== false && (
        <span className={s.icon} aria-hidden="true">
          <span className={s.iconInner}>{icon ?? <ArrowIcon />}</span>
          <span className={s.iconInner}>{icon ?? <ArrowIcon />}</span>
        </span>
      )}
    </>
  );

  const data = { "data-cta": cta ?? children, "data-cta-location": ctaLocation };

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
