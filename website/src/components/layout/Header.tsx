"use client";

import Link from "@/components/ui/SiteLink";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { isGroup, MAIN_NAV, SITE, type NavGroup } from "@/lib/site";
import { ArrowIcon, Button } from "@/components/ui/Button";
import s from "./Header.module.scss";

type Theme = "dark" | "light";

export function Header() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState<Theme>("dark");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  // Match the header to the section underneath it.
  const detectTheme = useCallback(() => {
    const el = header.current;
    if (!el) return;
    const y = el.offsetHeight / 2;
    const stack = document.elementsFromPoint(window.innerWidth / 2, y);
    const section = stack.find((node) => !el.contains(node) && node.closest("[data-header]"));
    const next = (section?.closest("[data-header]") as HTMLElement | null)?.dataset.header;
    setTheme(next === "light" ? "light" : "dark");
  }, []);

  // Hit-testing forces layout, which is costly during scroll animations, so the theme
  // check runs at most every 160ms while scrolling.
  const themeTimer = useRef<number | undefined>(undefined);
  const lenis = useLenis(({ scroll, direction }) => {
    setScrolled(scroll > 24);
    if (scroll > 320 && direction === 1) setHidden(true);
    else if (direction === -1 || scroll <= 320) setHidden(false);
    if (themeTimer.current === undefined) {
      themeTimer.current = window.setTimeout(() => {
        themeTimer.current = undefined;
        detectTheme();
      }, 160);
    }
  });
  useEffect(() => () => window.clearTimeout(themeTimer.current), []);

  // Close menus when the route changes (state adjusted during render, not in an effect).
  const [routePath, setRoutePath] = useState(pathname);
  if (routePath !== pathname) {
    setRoutePath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const id = window.requestAnimationFrame(detectTheme);
    return () => window.cancelAnimationFrame(id);
  }, [pathname, detectTheme]);

  // Only release the scroll lock this menu took.
  const lockedByMenu = useRef(false);
  useEffect(() => {
    if (!lenis) return;
    if (mobileOpen) {
      lenis.stop();
      lockedByMenu.current = true;
    } else if (lockedByMenu.current) {
      lenis.start();
      lockedByMenu.current = false;
    }
  }, [mobileOpen, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const open = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  // An open menu no longer flips the header to the light theme: the panels are dark, so
  // the logo keeps its white-and-blue lockup and only the nav pill turns white.
  const effectiveTheme: Theme = mobileOpen ? "dark" : theme;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        ref={header}
        className={s.header}
        data-theme={effectiveTheme}
        data-scrolled={scrolled || openMenu ? "" : undefined}
        data-menu-open={openMenu ? "" : undefined}
        data-hidden={hidden && !openMenu && !mobileOpen ? "" : undefined}
        data-mobile-open={mobileOpen ? "" : undefined}
        onMouseLeave={scheduleClose}
      >
        <div className={`container ${s.bar}`}>
          <Link href="/" className={s.brand} aria-label={`${SITE.name} home`}>
            {/* Two lockups cross-fade so the logo always has contrast. */}
            <img className={s.logoOnLight} src="/brand/logo.svg" alt="" width={327} height={35} />
            <img className={s.logoOnDark} src="/brand/logo-on-dark.svg" alt="" width={327} height={35} />
          </Link>

          <nav className={s.nav} aria-label="Main">
            <ul className={s.navList}>
              {MAIN_NAV.map((item) => {
                const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                if (!isGroup(item)) {
                  return (
                    <li key={item.label} onMouseEnter={() => setOpenMenu(null)}>
                      <Link href={item.href} className={s.navLink} aria-current={pathname === item.href ? "page" : undefined} data-active={active || undefined}>
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const isOpen = openMenu === item.label;
                return (
                  <li key={item.label} onMouseEnter={() => open(item.label)}>
                    <button
                      type="button"
                      className={s.navLink}
                      aria-expanded={isOpen}
                      aria-controls={`mega-${item.label}`}
                      data-active={active || undefined}
                      onClick={() => (isOpen ? setOpenMenu(null) : open(item.label))}
                    >
                      {item.label}
                      <span className={s.caret} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={s.actions}>
            <Button href={SITE.demoPath} size="sm" cta="Book a demo" ctaLocation="header" className={s.cta}>
              Book a demo
            </Button>
            <button
              type="button"
              className={s.burger}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {MAIN_NAV.filter(isGroup).map((group) => (
          <MegaPanel
            key={group.label}
            group={group}
            open={openMenu === group.label}
            onEnter={() => open(group.label)}
            onLeave={scheduleClose}
            onNavigate={() => setOpenMenu(null)}
          />
        ))}
      </header>
      <div className={s.scrim} data-visible={openMenu ? "" : undefined} aria-hidden="true" onClick={() => setOpenMenu(null)} />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function MegaPanel({
  group,
  open,
  onEnter,
  onLeave,
  onNavigate,
}: {
  group: NavGroup;
  open: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onNavigate: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = panel.current;
      if (!el) return;
      const items = el.querySelectorAll("[data-mega-item]");
      if (open) {
        gsap.set(el, { visibility: "visible" });
        gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "expo.out" });
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 30, rotationX: -50, transformPerspective: 800, transformOrigin: "50% 0%" },
          { autoAlpha: 1, y: 0, rotationX: 0, duration: 0.8, stagger: 0.035, ease: "expo.out", delay: 0.05 },
        );
      } else {
        gsap.to(el, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.45,
          ease: "expo.inOut",
          onComplete: () => gsap.set(el, { visibility: "hidden" }),
        });
      }
    },
    { dependencies: [open], scope: panel },
  );

  const feature = group.feature;

  return (
    <div
      ref={panel}
      id={`mega-${group.label}`}
      className={s.mega}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      aria-hidden={!open}
    >
      <div className={`container ${s.megaInner}`}>
        <div className={s.megaIntro} data-mega-item>
          <p className="kicker">{group.label}</p>
          <Link href={group.href} className={s.megaAll} onClick={onNavigate} tabIndex={open ? 0 : -1}>
            {group.label === "Platform" ? "Explore the platform" : "All industries"}
            <ArrowIcon />
          </Link>
        </div>
        <ul className={s.megaLinks} data-count={group.links.length}>
          {group.links.map((link, i) => (
            <li key={link.href} data-mega-item>
              <Link href={link.href} className={s.megaLink} onClick={onNavigate} tabIndex={open ? 0 : -1}>
                <span className={s.megaIndex}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.megaText}>
                  <span className={s.megaLabel}>{link.label}</span>
                  {link.description && <span className={s.megaDesc}>{link.description}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {feature && (
          <Link href={feature.href} className={s.feature} onClick={onNavigate} tabIndex={open ? 0 : -1} data-mega-item>
            <span className={s.featureGrid} aria-hidden="true" />
            <span className="kicker">{feature.eyebrow}</span>
            {feature.stat && <span className={s.featureStat}>{feature.stat}</span>}
            <span className={s.featureText}>{feature.label}</span>
            <span className={s.featureGo} aria-hidden="true">
              <ArrowIcon />
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const items = el.querySelectorAll("[data-m-item]");
      const mm = gsap.matchMedia();
      mm.add({ motion: MQ.motion, reduce: MQ.reduce }, (ctx) => {
        const reduce = ctx.conditions?.reduce;
        if (open) {
          gsap.set(el, { visibility: "visible" });
          gsap.fromTo(
            el,
            { clipPath: "inset(0 0 100% 0 round 0 0 40px 40px)" },
            { clipPath: "inset(0 0 0% 0 round 0 0 0px 0px)", duration: reduce ? 0 : 0.9, ease: "expo.inOut" },
          );
          gsap.fromTo(
            items,
            { autoAlpha: 0, y: 60, rotationX: -70, transformPerspective: 900, transformOrigin: "50% 0%" },
            { autoAlpha: 1, y: 0, rotationX: 0, duration: reduce ? 0 : 1, stagger: 0.05, ease: "expo.out", delay: reduce ? 0 : 0.35 },
          );
          el.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
        } else {
          gsap.to(el, {
            clipPath: "inset(0 0 100% 0 round 0 0 40px 40px)",
            duration: reduce ? 0 : 0.7,
            ease: "expo.inOut",
            onComplete: () => gsap.set(el, { visibility: "hidden" }),
          });
        }
      });
      return () => mm.revert();
    },
    { dependencies: [open], scope: root },
  );

  return (
    <div ref={root} id="mobile-menu" className={s.mobile} aria-hidden={!open} role="dialog" aria-modal="true" aria-label="Menu">
      <div className={`container ${s.mobileInner}`}>
        <ul className={s.mobileList}>
          {MAIN_NAV.map((item) => (
            <li key={item.label} data-m-item>
              {isGroup(item) ? (
                <>
                  <button
                    type="button"
                    className={s.mobileLink}
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    tabIndex={open ? 0 : -1}
                  >
                    {item.label}
                    <span className={s.mobilePlus} aria-hidden="true" />
                  </button>
                  <div className={s.mobileSub} data-open={expanded === item.label || undefined}>
                    <ul>
                      {item.links.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} onClick={onClose} tabIndex={open && expanded === item.label ? 0 : -1}>
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <Link href={item.href} className={s.mobileLink} onClick={onClose} tabIndex={open ? 0 : -1}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className={s.mobileFoot} data-m-item>
          <Button href={SITE.demoPath} cta="Book a demo" ctaLocation="mobile-menu">
            Book a demo
          </Button>
          <div className={s.mobileContact}>
            <a href={`mailto:${SITE.email}`} tabIndex={open ? 0 : -1}>
              {SITE.email}
            </a>
            <a href={SITE.phoneHref} tabIndex={open ? 0 : -1}>
              {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
