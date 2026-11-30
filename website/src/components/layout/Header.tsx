"use client";

import Link from "@/components/ui/SiteLink";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { isGroup, MAIN_NAV, SITE, type NavGroup } from "@/lib/site";
import { ArrowIcon, Button } from "@/components/ui/Button";
import { MegaIcon } from "./MegaIcon";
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

  // An open menu doesn't flip the header to the light theme: its card floats below the bar,
  // over a dark scrim, so the logo keeps its lockup and only the nav pill turns white.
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

// The left card's little window: a rising line (more pages) or bars (fewer), one point per
// page, in a 248 by 150 drawing.
const BASE = 134;
const LINE_Y = [116, 104, 109, 92, 98, 80, 85, 70, 60];
const BAR_H = [38, 54, 44, 64, 52, 74];

// A smooth curve through the points.
const curve = (pts: [number, number][]) =>
  pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`;
    const [ax, ay] = pts[Math.max(0, i - 2)];
    const [bx, by] = pts[i - 1];
    const [cx, cy] = pts[Math.min(pts.length - 1, i + 1)];
    const r = (v: number) => Math.round(v * 10) / 10;
    return `${d} C${r(bx + (x - ax) / 6)} ${r(by + (y - ay) / 6)} ${r(x - (cx - bx) / 6)} ${r(y - (cy - by) / 6)} ${x} ${y}`;
  }, "");

/**
 * A small product window. A blue tile with a page's icon stands at that page's point: the
 * hovered one's, or, left alone, each in turn.
 */
function Peek({ hrefs, hot, open }: { hrefs: string[]; hot: number | null; open: boolean }) {
  const id = useId();
  const [turn, setTurn] = useState(0);
  const n = hrefs.length;
  const bars = n <= BAR_H.length;

  useEffect(() => {
    if (!open || hot !== null || window.matchMedia(MQ.reduce).matches) return;
    const t = window.setInterval(() => setTurn((v) => (v + 1) % n), 1800);
    return () => window.clearInterval(t);
  }, [open, hot, n]);

  const pts: [number, number][] = hrefs.map((_, i) => [28 + (192 / (n - 1)) * i, bars ? BASE - BAR_H[i] : LINE_Y[i % LINE_Y.length]]);
  const at = hot ?? turn;
  const [x, y] = pts[at];
  const line = curve(pts);
  // The tile stays inside the window at both ends.
  const tileX = Math.min(222, Math.max(26, x));

  return (
    <span className={s.peek} aria-hidden="true">
      <svg viewBox="0 0 248 150">
        <defs>
          <linearGradient id={`${id}a`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" className={s.stopA} />
            <stop offset="1" className={s.stopB} />
          </linearGradient>
          <linearGradient id={`${id}b`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" className={s.stopC} />
            <stop offset="1" className={s.stopD} />
          </linearGradient>
        </defs>
        <g className={s.peekDots}>
          <circle cx="18" cy="17" r="3" />
          <circle cx="28" cy="17" r="3" />
          <circle cx="38" cy="17" r="3" />
        </g>
        <path className={s.peekGrid} d={`M14 62H234M14 98H234M14 ${BASE}H234`} />
        {bars ? (
          pts.map(([bx, by], i) => (
            <g key={i} className={s.peekBar} data-hot={i === at || undefined} style={{ "--i": i } as CSSProperties}>
              <rect x={bx - 12} y={by} width="24" height={BASE - by} rx="6" />
              <rect x={bx - 12} y={by} width="24" height={BASE - by} rx="6" fill={`url(#${id}b)`} />
            </g>
          ))
        ) : (
          <>
            <path className={s.peekArea} d={`${line} L${pts[n - 1][0]} ${BASE} L${pts[0][0]} ${BASE}Z`} fill={`url(#${id}a)`} />
            <path className={s.peekLine} d={line} pathLength={1} />
            {pts.map(([px, py], i) => (
              <circle key={i} className={s.peekPt} cx={px} cy={py} r="2.2" />
            ))}
            <g className={s.peekMove} style={{ transform: `translate(${x}px, ${y}px)` }}>
              <circle className={s.peekHalo} r="9" />
              <circle className={s.peekDot} r="5" />
            </g>
          </>
        )}
        <g className={s.peekTile} style={{ transform: `translate(${tileX}px, ${y - (bars ? 24 : 31)}px)` }}>
          <rect x="-17" y="-17" width="34" height="34" rx="11" fill={`url(#${id}b)`} />
          <MegaIcon key={hrefs[at]} href={hrefs[at]} x={-9} y={-9} size={18} />
        </g>
      </svg>
    </span>
  );
}

/** The feature card's drawing: the saving as two bars, or ready-made templates fanned out. */
function FeatureArt({ stat }: { stat?: string }) {
  if (!stat) {
    return (
      <span className={s.cards} aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className={s.tpl}>
            <svg viewBox="0 0 96 112">
              <path className={s.tplLine} d="M24 34v18a10 10 0 0 0 10 10h18M72 78V72" />
              <rect className={s.tplNode} x="12" y="16" width="24" height="18" rx="6" />
              <rect className={s.tplNode} x="52" y="53" width="32" height="18" rx="6" />
              <rect className={s.tplHot} x="56" y="80" width="30" height="18" rx="6" />
              <path className={s.tplTick} d="m65 89 3.5 3.5 6.5-7" />
              <path className={s.tplText} d="M46 20h32M46 28h20M12 89h30M12 97h18" />
            </svg>
          </span>
        ))}
      </span>
    );
  }
  return (
    <span className={s.bars} aria-hidden="true">
      <span className={s.barBefore}>
        <i />
        Before
      </span>
      <span className={s.barAfter} style={{ "--v": 1 - parseInt(stat, 10) / 100 } as CSSProperties}>
        <i />
        After
      </span>
    </span>
  );
}

/**
 * One group's panel: a floating white card. Left, the group itself and a small window that
 * points at the hovered page; middle, the pages, with one soft highlight that glides between them;
 * right, the feature.
 */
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
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [hot, setHot] = useState<number | null>(null);

  useGSAP(
    () => {
      const el = panel.current;
      const card = el?.querySelector<HTMLElement>("[data-mega-card]");
      if (!el || !card) return;
      const still = window.matchMedia(MQ.reduce).matches;
      if (open) {
        gsap.set(el, { visibility: "visible" });
        gsap.fromTo(
          card,
          { opacity: 0, y: -16, scale: 0.985 },
          { opacity: 1, y: 0, scale: 1, duration: still ? 0 : 0.6, ease: "expo.out", overwrite: true },
        );
        gsap.fromTo(
          el.querySelectorAll("[data-mega-item]"),
          { opacity: 0, y: still ? 0 : 18 },
          { opacity: 1, y: 0, duration: still ? 0 : 0.7, stagger: still ? 0 : 0.025, ease: "expo.out", delay: still ? 0 : 0.06, overwrite: true },
        );
        // The figure counts up to its value.
        const num = el.querySelector<HTMLElement>("[data-mega-num]");
        const value = num ? parseInt(num.dataset.megaNum ?? "", 10) : NaN;
        if (num && !still && value) {
          const n = { v: 0 };
          gsap.to(n, { v: value, duration: 1.2, delay: 0.15, ease: "expo.out", onUpdate: () => (num.textContent = `${Math.round(n.v)}%`) });
        }
      } else {
        gsap.to(card, {
          opacity: 0,
          y: -10,
          duration: still ? 0 : 0.24,
          ease: "power2.in",
          overwrite: true,
          onComplete: () => gsap.set(el, { visibility: "hidden" }),
        });
      }
    },
    { dependencies: [open], scope: panel },
  );

  // One highlight for all the links: it appears under the first, then glides.
  const point = (li: HTMLElement, i: number) => {
    const ul = list.current;
    if (!ul) return;
    ul.style.setProperty("--x", `${li.offsetLeft}px`);
    ul.style.setProperty("--y", `${li.offsetTop}px`);
    ul.style.setProperty("--w", `${li.offsetWidth}px`);
    ul.style.setProperty("--h", `${li.offsetHeight}px`);
    if (!ul.hasAttribute("data-on")) {
      void ul.offsetWidth; // Placed before it is shown, so it does not fly in.
      ul.setAttribute("data-on", "");
    }
    setHot(i);
  };
  const unpoint = () => {
    list.current?.removeAttribute("data-on");
    setHot(null);
  };

  const feature = group.feature;
  const tab = open ? 0 : -1;

  return (
    <div ref={panel} id={`mega-${group.label}`} className={s.mega} data-open={open || undefined} aria-hidden={!open}>
      <div className="container">
        <div className={s.megaCard} data-mega-card onMouseEnter={onEnter} onMouseLeave={onLeave}>
          <Link href={group.href} className={s.rail} onClick={onNavigate} tabIndex={tab} data-mega-item>
            <span className="kicker">{group.label}</span>
            <span className={s.railTitle}>{group.label === "Platform" ? "Explore the platform" : "All industries"}</span>
            <span className={s.round} aria-hidden="true">
              <ArrowIcon />
            </span>
            <Peek hrefs={group.links.map((link) => link.href)} hot={hot} open={open} />
          </Link>

          <ul ref={list} className={s.megaLinks} data-count={group.links.length} onMouseLeave={unpoint}>
            {group.links.map((link, i) => (
              <li
                key={link.href}
                data-mega-item
                onMouseEnter={(e) => point(e.currentTarget, i)}
                onFocus={(e) => point(e.currentTarget, i)}
                onBlur={unpoint}
              >
                <Link
                  href={link.href}
                  className={s.megaLink}
                  onClick={onNavigate}
                  tabIndex={tab}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  <span className={s.megaIcon}>
                    <MegaIcon href={link.href} />
                  </span>
                  <span className={s.megaText}>
                    <span className={s.megaLabel}>{link.label}</span>
                    {link.description && <span className={s.megaDesc}>{link.description}</span>}
                  </span>
                  <span className={s.megaGo} aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </Link>
              </li>
            ))}
            <li className={s.glide} role="presentation" aria-hidden="true" />
          </ul>

          {feature && (
            <Link href={feature.href} className={s.feature} onClick={onNavigate} tabIndex={tab} data-mega-item>
              <span className={s.featureGrid} aria-hidden="true" />
              <span className="kicker">{feature.eyebrow}</span>
              <span className={s.round} aria-hidden="true">
                <ArrowIcon />
              </span>
              <FeatureArt stat={feature.stat} />
              {feature.stat && (
                <span className={s.featureStat} data-mega-num={feature.stat}>
                  {feature.stat}
                </span>
              )}
              <span className={s.featureText}>{feature.label}</span>
            </Link>
          )}
        </div>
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
