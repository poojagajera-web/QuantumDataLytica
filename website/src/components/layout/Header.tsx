"use client";

import Link from "@/components/ui/SiteLink";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { isBuilt, isGroup, MAIN_NAV, PORTALS, SITE, type NavCalc, type NavGroup, type NavItem, type NavLink } from "@/lib/site";
import { ArrowIcon, Button } from "@/components/ui/Button";
import { MegaIcon } from "./MegaIcon";
import s from "./Header.module.scss";

type Theme = "dark" | "light";

// The Portal menu's name in the open-menu state (the nav's menus go by their labels).
const PORTAL = "Portal";

export function Header() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState<Theme>("dark");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  // Match the header to what is underneath it (the nearest `data-header` area).
  const detectTheme = useCallback(() => {
    const el = header.current;
    if (!el) return;
    const y = el.offsetHeight / 2;
    const under = (x: number): Theme => {
      const area = document.elementsFromPoint(x, y).find((node) => !el.contains(node) && node.hasAttribute("data-header")) as HTMLElement | undefined;
      return area?.dataset.header === "light" ? "light" : "dark";
    };
    setTheme(under(window.innerWidth / 2));
    // A white card can have a dark drawing beside its words, so the logo, each menu word and
    // Portal also read their own spot (`data-on`; the styles use it on wide screens only).
    const parts = Array.from(el.querySelectorAll<HTMLElement>("[data-part]"), (part) => {
      const box = part.getBoundingClientRect();
      return { part, on: under(box.left + box.width / 2) };
    });
    for (const { part, on } of parts) if (part.dataset.on !== on) part.dataset.on = on;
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

  // A link that stays on its page (the demo page's own links, see DemoLinks) asks the menus to close.
  useEffect(() => {
    const close = () => {
      setOpenMenu(null);
      setMobileOpen(false);
    };
    window.addEventListener("qdl:close-menus", close);
    return () => window.removeEventListener("qdl:close-menus", close);
  }, []);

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
  // The Portal menu opens from its own button, not from the nav pill.
  const portalOpen = openMenu === PORTAL;
  const navMenuOpen = openMenu !== null && !portalOpen;

  // The page a menu item stands for is open (Resources, which has no page: one of its pages).
  const isActive = (item: NavItem) => {
    if (!item.href) return isGroup(item) && item.links.some((link) => pathname === link.href);
    return pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
  };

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
        data-glass={scrolled && !mobileOpen ? "" : undefined}
        data-menu-open={navMenuOpen ? "" : undefined}
        data-hidden={hidden && !openMenu && !mobileOpen ? "" : undefined}
        data-mobile-open={mobileOpen ? "" : undefined}
        onMouseLeave={scheduleClose}
      >
        <div className={`container ${s.bar}`}>
          <Link href="/" className={s.brand} data-part aria-label={`${SITE.name} home`}>
            {/* Two lockups cross-fade so the logo always has contrast. */}
            <img className={s.logoOnLight} src="/brand/logo.svg" alt="" width={327} height={35} />
            <img className={s.logoOnDark} src="/brand/logo-on-dark.svg" alt="" width={327} height={35} />
          </Link>

          <nav className={s.nav} aria-label="Main">
            <ul className={s.navList}>
              {MAIN_NAV.map((item) => {
                const active = isActive(item);
                if (!isGroup(item)) {
                  return (
                    <li key={item.label} onMouseEnter={() => setOpenMenu(null)}>
                      <Link href={item.href} className={s.navLink} data-part aria-current={pathname === item.href ? "page" : undefined} data-active={active || undefined}>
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
                      data-part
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
            {/* The old site's Portal: its three sign-ins, in a card under the bar. */}
            <button
              type="button"
              className={s.portalBtn}
              data-part
              data-portal-btn
              aria-expanded={portalOpen}
              aria-controls="portal-menu"
              onMouseEnter={() => open(PORTAL)}
              onClick={() => (portalOpen ? setOpenMenu(null) : open(PORTAL))}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 4.5h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-4" />
                <path d="M10 8l4 4-4 4" />
                <path d="M14 12H4" />
              </svg>
              <span className={s.portalLabel}>Portal</span>
              <span className={s.caret} aria-hidden="true" />
            </button>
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
        <PortalPanel open={portalOpen} onEnter={() => open(PORTAL)} onLeave={scheduleClose} />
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

/**
 * Resources' little window: a browser at a page's address, a loading line running under it,
 * then the page itself (its blue tile, its name, a picture and its text, sketched): the page at
 * `index` (the hovered one, or, left alone, each in turn: the panel keeps the turn).
 */
function Browse({ links, index }: { links: NavLink[]; index: number }) {
  const id = useId();
  const link = links[index];

  return (
    <span className={`${s.peek} ${s.browse}`} aria-hidden="true">
      <svg viewBox="0 0 248 150">
        <defs>
          <linearGradient id={`${id}b`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" className={s.stopC} />
            <stop offset="1" className={s.stopD} />
          </linearGradient>
          <linearGradient id={`${id}p`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" className={s.stopP} />
            <stop offset="1" className={s.stopQ} />
          </linearGradient>
        </defs>
        <g className={s.peekDots}>
          <circle cx="18" cy="17" r="3" />
          <circle cx="28" cy="17" r="3" />
          <circle cx="38" cy="17" r="3" />
        </g>
        {/* The address bar. */}
        <rect className={s.browseBar} x="50" y="8" width="186" height="18" rx="9" />
        <path className={s.browseLock} d="M60.5 15.6h5.6v4.6h-5.6zM61.8 15.6v-1.4a1.5 1.5 0 0 1 3 0v1.4" />
        <text className={s.browseUrl} x="71" y="20.3">
          {link.href}
        </text>
        <path className={s.browseRule} d="M0 34.5H248" />
        <rect key={`load${link.href}`} className={s.browseLoad} x="0" y="33.5" width="248" height="2" />
        {/* The page. */}
        <g key={link.href} className={s.browsePage}>
          <rect x="16" y="46" width="34" height="34" rx="11" fill={`url(#${id}b)`} />
          <g className={s.browseIcon}>
            <MegaIcon href={link.href} x={24} y={54} size={18} />
          </g>
          <text className={s.browseTitle} x="60" y="60">
            {link.label}
          </text>
          <rect className={s.browseSkel} x="60" y="68" width="74" height="6" rx="3" />
          <rect x="180" y="46" width="52" height="34" rx="9" fill={`url(#${id}p)`} />
          <path className={s.browseHill} d="M184 76l11-11 8 7 6-5 19 9" />
          <circle className={s.browseSun} cx="220" cy="55" r="3.5" />
          <rect className={s.browseSkel} x="16" y="94" width="216" height="6" rx="3" />
          <rect className={s.browseSkel} x="16" y="106" width="196" height="6" rx="3" />
          <rect className={s.browseSkel} x="16" y="118" width="146" height="6" rx="3" />
          <rect className={s.browseBtn} x="16" y="130" width="44" height="10" rx="5" />
        </g>
      </svg>
    </span>
  );
}

/**
 * The feature card's drawing: the saving as two bars, a terminal (each command types itself in
 * as the menu opens, then what it printed, then the prompt), a calculator (its lines come in one
 * by one, then a bar of ticks lights up and the total shows), or ready-made templates fanned out.
 */
function FeatureArt({ stat, code, calc }: { stat?: string; code?: string[]; calc?: NavCalc }) {
  if (calc) {
    const last = 0.2 + calc.rows.length * 0.12;
    return (
      <span className={s.calc} aria-hidden="true">
        <span className={s.calcBar}>
          <span className={s.termDots}>
            <i />
            <i />
            <i />
          </span>
          <small>{calc.caption}</small>
        </span>
        {calc.rows.map(([name, value], i) => (
          <span key={name} className={s.calcRow} style={{ "--d": `${(0.2 + i * 0.12).toFixed(2)}s` } as CSSProperties}>
            <span>{name}</span>
            <b>{value}</b>
          </span>
        ))}
        <span className={s.calcDays} style={{ "--d": `${last.toFixed(2)}s` } as CSSProperties}>
          {Array.from({ length: calc.ticks }, (_, i) => (
            <i key={i} style={{ "--i": i } as CSSProperties} />
          ))}
        </span>
        <span className={s.calcSum} style={{ "--d": `${(last + 0.8).toFixed(2)}s` } as CSSProperties}>
          <span>
            <small>{calc.total[0]}</small>
            <b>{calc.total[1]}</b>
          </span>
          <em>{calc.note}</em>
        </span>
      </span>
    );
  }
  if (code) {
    // When each line starts: a command takes a beat per letter, what it printed a short pause.
    const starts: number[] = [];
    let at = 0.25;
    for (const line of code) {
      starts.push(at);
      at += line.startsWith("$ ") ? (line.length - 2) * 0.022 + 0.2 : 0.2;
    }
    return (
      <span className={s.term} aria-hidden="true">
        <span className={s.termDots}>
          <i />
          <i />
          <i />
        </span>
        {code.map((line, i) => {
          const command = line.startsWith("$ ");
          const text = command ? line.slice(2) : line;
          const style = { "--n": text.length, "--d": `${starts[i].toFixed(2)}s` } as CSSProperties;
          return (
            <span key={line} className={s.termLine} data-out={command ? undefined : ""} style={style}>
              {command && <b>$</b>}
              <span>{text}</span>
            </span>
          );
        })}
        <span className={s.termLine} style={{ "--d": `${at.toFixed(2)}s` } as CSSProperties}>
          <b>$</b>
          <i className={s.termCaret} />
        </span>
      </span>
    );
  }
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
  // Resources' window: the page it shows when none is pointed at, and whether it holds still.
  const browse = group.peek === "browser";
  const [turn, setTurn] = useState(0);
  const [hold, setHold] = useState(false);

  // A page in the menu opens on the mouse press, not when the button comes back up (user,
  // 2026-12-10: the menu's links took a moment to open their pages). The pages are already
  // prefetched, so the move starts at once; the click that follows the press is then ignored.
  // Only a plain left press of a mouse, and only to a page this site has built; anything else
  // (a new tab, touch, the keyboard) is left to the link.
  const router = useRouter();
  const pressed = useRef<{ href: string; at: number } | null>(null);
  const press = (e: PointerEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href") ?? "";
    if (e.pointerType !== "mouse" || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !isBuilt(href)) return;
    pressed.current = { href, at: Date.now() };
    router.push(href);
    onNavigate();
  };
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    const p = pressed.current;
    pressed.current = null;
    if (p && p.href === e.currentTarget.getAttribute("href") && Date.now() - p.at < 1500) {
      e.preventDefault();
      return;
    }
    onNavigate();
  };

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
    // The window stays on the page last pointed at, so the left card leads there.
    if (hot !== null) setTurn(hot);
    setHot(null);
  };

  // Resources' window: left alone, it shows each page in turn; it holds still while the pointer
  // is on the card, so a click opens the page it shows (user, 2026-12-10: a click on the box
  // that shows the selected page goes to that page, not only a click on the page's name).
  const count = group.links.length;
  useEffect(() => {
    if (!browse || !open || hot !== null || hold || window.matchMedia(MQ.reduce).matches) return;
    const t = window.setInterval(() => setTurn((v) => (v + 1) % count), 1800);
    return () => window.clearInterval(t);
  }, [browse, open, hot, hold, count]);
  const shown = group.links[hot ?? turn];

  const feature = group.feature;
  const tab = open ? 0 : -1;
  const peek = browse ? <Browse links={group.links} index={hot ?? turn} /> : <Peek hrefs={group.links.map((link) => link.href)} hot={hot} open={open} />;

  return (
    <div ref={panel} id={`mega-${group.label}`} className={s.mega} data-open={open || undefined} aria-hidden={!open}>
      <div className="container">
        <div className={s.megaCard} data-mega-card onMouseEnter={onEnter} onMouseLeave={onLeave}>
          {/* The group, and its own page. Resources has none: its card leads to the page its
              window shows (for the pointer only; the same links are in the list beside it). */}
          {group.href ? (
            <Link href={group.href} className={s.rail} onPointerDown={press} onClick={go} tabIndex={tab} data-mega-item>
              <span className="kicker">{group.label}</span>
              <span className={s.railTitle}>{group.title}</span>
              <span className={s.round} aria-hidden="true">
                <ArrowIcon />
              </span>
              {peek}
            </Link>
          ) : browse ? (
            <Link
              href={shown.href}
              className={s.rail}
              data-browse=""
              onPointerDown={press}
              onClick={go}
              onMouseEnter={() => setHold(true)}
              onMouseLeave={() => setHold(false)}
              tabIndex={-1}
              aria-hidden="true"
              data-mega-item
            >
              <span className="kicker">{group.label}</span>
              <span className={s.railTitle}>{group.title}</span>
              <span className={s.round}>
                <ArrowIcon />
              </span>
              {peek}
            </Link>
          ) : (
            <div className={s.rail} data-mega-item>
              <span className="kicker">{group.label}</span>
              <span className={s.railTitle}>{group.title}</span>
              {peek}
            </div>
          )}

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
                  onPointerDown={press}
                  onClick={go}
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
                </Link>
              </li>
            ))}
            <li className={s.glide} role="presentation" aria-hidden="true" />
          </ul>

          {feature && (
            <Link href={feature.href} className={s.feature} onPointerDown={press} onClick={go} tabIndex={tab} data-mega-item>
              <span className={s.featureGrid} aria-hidden="true" />
              <span className="kicker">{feature.eyebrow}</span>
              <span className={s.round} aria-hidden="true">
                <ArrowIcon />
              </span>
              <FeatureArt stat={feature.stat} code={feature.code} calc={feature.calc} />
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

/**
 * Each portal's picture (user, 2026-12-04: "redesign this mega menu nicely and attractive"): the
 * Data Factory a small pipeline whose light runs through to an OK, as in the hero; the Developer a
 * code window whose next line types itself; the Community a conversation, someone typing. They play
 * as the menu opens, and go on while their card is pointed at.
 */
function PortalArt({ kind }: { kind: string }) {
  if (kind === "data-factory") {
    const nodes = [
      [8, 41],
      [104, 10],
      [104, 72],
      [200, 41],
    ];
    const links = ["M68 56C86 56 86 25 104 25", "M68 56C86 56 86 87 104 87", "M164 25C182 25 182 56 200 56", "M164 87C182 87 182 56 200 56"];
    const ports = [
      [68, 56],
      [104, 25],
      [164, 25],
      [104, 87],
      [164, 87],
    ];
    return (
      <svg viewBox="0 0 268 112" aria-hidden="true">
        {links.map((d) => (
          <path key={d} className={s.dfLink} d={d} />
        ))}
        {links.map((d, i) => (
          <path key={`${d}-g`} className={s.dfGlide} d={d} pathLength={100} style={{ "--d": i < 2 ? "0.3s" : "1s" } as CSSProperties} />
        ))}
        {nodes.map(([x, y]) => (
          <g key={x * 1000 + y} className={s.dfNode} transform={`translate(${x} ${y})`}>
            <rect width="60" height="30" rx="9" />
            <rect className={s.dfChip} x="7" y="7" width="16" height="16" rx="5" />
            <rect className={s.dfBar} x="29" y="10" width="22" height="4" rx="2" />
            <rect className={s.dfBar} x="29" y="17" width="14" height="3" rx="1.5" data-soft="" />
          </g>
        ))}
        {ports.map(([x, y]) => (
          <rect key={x * 1000 + y} className={s.dfPort} x={x - 1.5} y={y - 5} width="3" height="10" rx="1.5" />
        ))}
        <rect className={`${s.dfPort} ${s.dfEnd}`} x="198.5" y="51" width="3" height="10" rx="1.5" />
        <g className={s.dfOk} transform="translate(257 42)">
          <circle r="8.5" />
          <path d="m-3.4 0.2 2.3 2.3 4.5-4.6" />
        </g>
      </svg>
    );
  }
  if (kind === "developer") {
    // A row of the code: where its pieces start, how wide, and their ink.
    const rows: [number, number, number, string][][] = [
      [
        [28, 37, 20, "key"],
        [52, 37, 38, "ink"],
        [94, 37, 24, "soft"],
      ],
      [
        [40, 51, 28, "ink"],
        [72, 51, 46, "key"],
      ],
      [
        [40, 65, 34, "soft"],
        [78, 65, 22, "ink"],
        [104, 65, 18, "key"],
      ],
      [[28, 93, 16, "ink"]],
    ];
    return (
      <svg className={s.devArt} viewBox="0 0 216 112" aria-hidden="true">
        <rect className={s.devWin} x="0.5" y="0.5" width="215" height="111" rx="14" />
        <path className={s.devRule} d="M1 26h214" />
        {[16, 27, 38].map((cx) => (
          <circle key={cx} className={s.devDot} cx={cx} cy="13.5" r="3.5" />
        ))}
        {[37, 51, 65, 79, 93].map((y) => (
          <rect key={y} className={s.devNum} x="12" y={y + 1} width="7" height="4" rx="2" />
        ))}
        {rows.flat().map(([x, y, w, ink]) => (
          <rect key={`${x}-${y}`} className={s.devTok} data-ink={ink} x={x} y={y} width={w} height="6" rx="3" />
        ))}
        {/* The line being written, and the caret writing it. */}
        <g className={s.devType}>
          <rect className={s.devTok} data-ink="key" x="52" y="79" width="30" height="6" rx="3" />
          <rect className={s.devTok} data-ink="soft" x="86" y="79" width="40" height="6" rx="3" />
        </g>
        <rect className={s.devCaret} x="130" y="76" width="2" height="12" rx="1" />
        <g className={s.devBadge} transform="translate(170 64)">
          <rect width="34" height="34" rx="11" />
          <path d="M14 12.5 9.5 17l4.5 4.5M20 12.5l4.5 4.5-4.5 4.5M18.5 10.5l-3 13" />
        </g>
      </svg>
    );
  }
  return (
    <svg className={s.cmArt} viewBox="0 0 216 112" aria-hidden="true">
      <g className={s.cmBubble} data-side="left" style={{ "--d": "0.25s" } as CSSProperties}>
        <circle className={s.cmFace} data-tone="a" cx="13" cy="28" r="11" />
        <rect className={s.cmSay} x="32" y="6" width="126" height="32" rx="12" />
        <rect className={s.cmLine} x="44" y="15" width="80" height="5" rx="2.5" />
        <rect className={s.cmLine} x="44" y="25" width="52" height="5" rx="2.5" data-soft="" />
      </g>
      <g className={s.cmBubble} data-side="right" style={{ "--d": "0.55s" } as CSSProperties}>
        <circle className={s.cmFace} data-tone="b" cx="203" cy="62" r="11" />
        <rect className={s.cmSay} data-me="" x="62" y="44" width="122" height="32" rx="12" />
        <rect className={s.cmLine} data-me="" x="74" y="53" width="84" height="5" rx="2.5" />
        <rect className={s.cmLine} data-me="" x="74" y="63" width="56" height="5" rx="2.5" data-soft="" />
        <g className={s.cmTick} transform="translate(170 76)">
          <circle r="7.5" />
          <path d="m-3 0.2 2 2 4-4.1" />
        </g>
      </g>
      <g className={s.cmBubble} data-side="left" style={{ "--d": "0.85s" } as CSSProperties}>
        <circle className={s.cmFace} data-tone="c" cx="13" cy="96" r="11" />
        <rect className={s.cmSay} x="32" y="84" width="52" height="24" rx="12" />
        {[47, 58, 69].map((cx, i) => (
          <circle key={cx} className={s.cmDot} cx={cx} cy="96" r="3" style={{ "--d": `${i * 0.15}s` } as CSSProperties} />
        ))}
      </g>
    </svg>
  );
}

/**
 * The Portal menu: a white card under the bar's right end with the old site's three sign-ins
 * (Data Factory, Developer, Community), side by side, each with its picture, its line and its
 * buttons; the Data Factory, the one to sign up for, in the site's blue on black. A whole card
 * logs in; Sign up is its own button.
 */
function PortalPanel({ open, onEnter, onLeave }: { open: boolean; onEnter: () => void; onLeave: () => void }) {
  const panel = useRef<HTMLDivElement>(null);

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
          { opacity: 0, y: -14, scale: 0.985 },
          { opacity: 1, y: 0, scale: 1, duration: still ? 0 : 0.55, ease: "expo.out", overwrite: true },
        );
        gsap.fromTo(
          el.querySelectorAll("[data-mega-item]"),
          { opacity: 0, y: still ? 0 : 14 },
          { opacity: 1, y: 0, duration: still ? 0 : 0.65, stagger: still ? 0 : 0.045, ease: "expo.out", delay: still ? 0 : 0.05, overwrite: true },
        );
      } else {
        gsap.to(card, {
          opacity: 0,
          y: -8,
          duration: still ? 0 : 0.22,
          ease: "power2.in",
          overwrite: true,
          onComplete: () => gsap.set(el, { visibility: "hidden" }),
        });
      }
    },
    { dependencies: [open], scope: panel },
  );

  const tab = open ? 0 : -1;

  return (
    <div ref={panel} id="portal-menu" className={s.portalPanel} data-open={open || undefined} aria-hidden={!open}>
      <div className={`container ${s.portalWrap}`}>
        <div className={s.portalCard} data-mega-card onMouseEnter={onEnter} onMouseLeave={onLeave}>
          <div className={s.portalHead} data-mega-item>
            <span className="kicker">Portal</span>
            <span className={s.portalTitle}>Where would you like to sign in?</span>
          </div>
          <ul className={s.portalGrid}>
            {PORTALS.map((portal) => {
              const kind = portal.icon.replace("portal:", "");
              return (
                <li key={portal.label} className={s.portalTile} data-kind={kind} data-mega-item>
                  <span className={s.portalArt}>
                    <PortalArt kind={kind} />
                  </span>
                  <span className={s.portalName}>
                    <span className={s.portalIcon}>
                      <MegaIcon href={portal.icon} />
                    </span>
                    {portal.label}
                  </span>
                  <span className={s.portalDesc}>{portal.description}</span>
                  <span className={s.portalActs}>
                    {portal.signUp && (
                      <a href={portal.signUp} className={s.portalSign} tabIndex={tab} aria-label={`Sign up for ${portal.label}`}>
                        Sign up
                      </a>
                    )}
                    <a href={portal.login} className={s.portalLogin} tabIndex={tab} aria-label={`Log in to ${portal.label}`}>
                      Log in
                      <ArrowIcon />
                    </a>
                  </span>
                </li>
              );
            })}
          </ul>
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
        // A close still running (the one on load too) would hide the menu just as it opens.
        gsap.killTweensOf(el);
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
