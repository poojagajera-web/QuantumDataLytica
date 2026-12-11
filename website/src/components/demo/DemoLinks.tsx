"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";
import { SITE } from "@/lib/site";
import { demo } from "@/content/requestDemo";

// On this page every link to the page itself (the header's and the mobile menu's "Book a demo", the
// footer's "Request a demo") goes to the form instead of reloading the page at the top (user,
// 2026-12-11: "redirect all demo links in request demo page"). The click is caught before Next's Link
// sees it; open menus are asked to close; a keyboard press also moves focus into the form.

const trim = (path: string) => path.replace(/\/+$/, "");

export function DemoLinks() {
  const lenis = useLenis();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.hash || trim(url.pathname) !== trim(SITE.demoPath)) return;
      const form = document.getElementById(demo.form.id);
      if (!form) return;

      e.preventDefault();
      window.dispatchEvent(new Event("qdl:close-menus"));
      const keyboard = e.detail === 0;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Two frames, so a closing menu has released its scroll lock first.
      window.requestAnimationFrame(() =>
        window.requestAnimationFrame(() => {
          if (lenis) lenis.scrollTo(form, { offset: 0, immediate: reduce, force: true });
          else form.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
          if (keyboard) form.querySelector<HTMLElement>("input, select, textarea, button, a[href]")?.focus({ preventScroll: true });
        }),
      );
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [lenis]);

  return null;
}
