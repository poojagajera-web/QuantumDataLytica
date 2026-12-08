"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { useLenis } from "lenis/react";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { watchLineSweep } from "@/lib/lineSweep";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { marketPage as T } from "@/content/marketplacePage";
import { BY_ID, CATS, FREE_COUNT, MACHINES, matches, nameRank, PUBLISHER_COUNT, treemap, words, type Machine } from "./data";
import s from "./Marketplace.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const PAGE = 24;
const MAP = treemap(860, 600);
// Where the white stage is pinned on screen (the same query is in Marketplace.module.scss's
// comment for [data-pinned]).
const PINNED = "(min-width: 1200px) and (min-height: 700px)";

const draw = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={d} stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const PERSON = "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 12.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6.8 18.4c1.2-2 3-3 5.2-3s4 1 5.2 3";
const SEARCH = "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4";
const CLOSE = "M6 6l12 12M18 6 6 18";
const ARROW = "M5 12h14M13 6l6 6-6 6";
const ALL_ICON = "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z";

const price = (p: number) => (p ? `$${p}` : T.catalog.free);

/** The words the reader typed, marked in a name. */
function Marked({ text, w }: { text: string; w: string[] }) {
  if (!w.length) return <>{text}</>;
  const esc = w.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${esc.join("|")})`, "gi"));
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : <span key={i}>{p}</span>))}
    </>
  );
}

/** Machines for a category (-1: all) and the words typed, in the chosen order. */
function select(cat: number, w: string[], sort: "order" | "az") {
  const list = MACHINES.filter((m) => (cat < 0 || m.cat === cat) && matches(m, w));
  if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
  if (w.length) return [...list].sort((a, b) => nameRank(b, w) - nameRank(a, w) || a.order - b.order);
  return list;
}

/** A number that counts up once, from first paint (with motion); the number itself is in the HTML. */
function Count({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now() + 350;
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / 1400));
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = String(to);
    };
  }, [to]);
  return <b ref={ref}>{to}</b>;
}

// ---------- The opening ----------
function Hero({
  query,
  setQuery,
  cat,
  pick,
  browse,
  openMachine,
}: {
  query: string;
  setQuery: (q: string) => void;
  cat: number;
  pick: (i: number) => void;
  browse: () => void;
  openMachine: (id: number) => void;
}) {
  const root = useRef<HTMLElement>(null);
  const id = useId();
  const [focus, setFocus] = useState(false);
  const [active, setActive] = useState(-1);
  const w = useMemo(() => words(query), [query]);
  const all = useMemo(() => (w.length ? select(-1, w, "order") : []), [w]);
  const sugg = all.slice(0, 6);
  const show = focus && w.length > 0;

  // The accent word: one sweep per line (lib/lineSweep).
  useEffect(() => {
    const em = root.current?.querySelector<HTMLElement>("h1 em");
    const h1 = em?.closest<HTMLElement>("h1");
    if (!em || !h1) return;
    return watchLineSweep(h1, () => [...em.querySelectorAll<HTMLElement>("[data-w]")]);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(sugg.length, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(-1, a - 1));
    } else if (e.key === "Escape") {
      setFocus(false);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active >= 0 && active < sugg.length) openMachine(sugg[active].id);
      else browse();
      setFocus(false);
    }
  };

  const big = [...CATS.map((c, i) => ({ ...c, i }))].sort((a, b) => b.count - a.count).slice(0, 5);
  const max = Math.max(...CATS.map((c) => c.count));

  return (
    <section ref={root} id="top" className={s.hero} data-header="dark" aria-labelledby="market-title">
      <div className={s.frame}>
        <span className={s.glow} aria-hidden="true" />
        <span className={s.lines} aria-hidden="true" />
        <span className={s.grain} aria-hidden="true" />

        <div className={`container ${s.heroGrid}`}>
          <div className={s.copy}>
            <nav className={s.crumbs} aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li aria-current="page">{T.hero.crumb}</li>
              </ol>
            </nav>
            <h1 id="market-title" className={s.title}>
              <span className={s.word} style={vars({ "--i": 0 })}>
                {T.hero.title}
              </span>{" "}
              <em className={s.accent}>
                <span className={s.word} data-w="" style={vars({ "--i": 1 })}>
                  {T.hero.em}
                </span>
              </em>
            </h1>
            <p className={s.lead}>{T.hero.lead}</p>

            {/* The search: suggestions as you type; Enter takes you to every result below. */}
            <form
              className={s.search}
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                browse();
              }}
            >
              <div className={s.field} data-open={show ? "" : undefined}>
                {draw(SEARCH)}
                <input
                  type="search"
                  value={query}
                  placeholder={T.hero.search}
                  aria-label={T.hero.searchLabel}
                  role="combobox"
                  aria-expanded={show}
                  aria-controls={`${id}-list`}
                  aria-autocomplete="list"
                  aria-activedescendant={show && active >= 0 ? `${id}-o${active}` : undefined}
                  autoComplete="off"
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(-1);
                  }}
                  onFocus={() => setFocus(true)}
                  onBlur={() => setTimeout(() => setFocus(false), 150)}
                  onKeyDown={onKey}
                />
                <span className={s.total} aria-hidden="true">
                  {MACHINES.length} {T.hero.stats.machines}
                </span>
              </div>
              {show && (
                <ul id={`${id}-list`} className={s.suggest} role="listbox" aria-label={T.hero.searchLabel}>
                  {sugg.map((m, i) => (
                    <li
                      key={m.id}
                      id={`${id}-o${i}`}
                      role="option"
                      aria-selected={active === i}
                      data-active={active === i ? "" : undefined}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        openMachine(m.id);
                        setFocus(false);
                      }}
                      onMouseEnter={() => setActive(i)}
                    >
                      <span className={s.sIcon}>{draw(CATS[m.cat].icon)}</span>
                      <span className={s.sText}>
                        <b>
                          <Marked text={m.name} w={w} />
                        </b>
                        <small>
                          {CATS[m.cat].label} · {m.pub}
                        </small>
                      </span>
                      <span className={s.sPrice} data-paid={m.price ? "" : undefined}>
                        {price(m.price)}
                      </span>
                    </li>
                  ))}
                  {!sugg.length && <li className={s.sNone}>{T.hero.noMatch}</li>}
                  {sugg.length > 0 && (
                    <li
                      id={`${id}-o${sugg.length}`}
                      role="option"
                      aria-selected={active === sugg.length}
                      data-active={active === sugg.length ? "" : undefined}
                      className={s.sAll}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        browse();
                        setFocus(false);
                      }}
                      onMouseEnter={() => setActive(sugg.length)}
                    >
                      {T.hero.seeAll(all.length)}
                      {draw(ARROW)}
                    </li>
                  )}
                </ul>
              )}
            </form>

            <div className={s.browse}>
              <span>{T.hero.browse}</span>
              {big.map((c) => (
                <button key={c.slug} type="button" className={s.chip} data-on={cat === c.i ? "" : undefined} onClick={() => pick(c.i)}>
                  {draw(c.icon)}
                  {c.label}
                </button>
              ))}
            </div>

            <dl className={s.stats}>
              <div>
                <dt>{T.hero.stats.machines}</dt>
                <dd>
                  <Count to={MACHINES.length} />
                </dd>
              </div>
              <div>
                <dt>{T.hero.stats.categories}</dt>
                <dd>
                  <Count to={CATS.length} />
                </dd>
              </div>
              <div>
                <dt>{T.hero.stats.free}</dt>
                <dd>
                  <Count to={FREE_COUNT} />
                </dd>
              </div>
              <div>
                <dt>{T.hero.stats.publishers}</dt>
                <dd>
                  <Count to={PUBLISHER_COUNT} />
                </dd>
              </div>
            </dl>
          </div>

          {/* The map: every category as a tile, sized by how many machines it holds. */}
          <figure className={s.map} aria-label={T.hero.map.label}>
            <figcaption className={s.mapHead}>
              <span className={s.mapDots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <b>{T.hero.map.title}</b>
              <span>
                {CATS.length} {T.hero.stats.categories} · {MACHINES.length} {T.hero.stats.machines}
              </span>
            </figcaption>
            <div className={s.tiles}>
              {MAP.map((r, n) => {
                const c = CATS[r.i];
                const names = MACHINES.filter((m) => m.cat === r.i).slice(0, 3);
                return (
                  <button
                    key={c.slug}
                    type="button"
                    className={s.tile}
                    data-on={cat === r.i ? "" : undefined}
                    data-small={r.small ? "" : undefined}
                    aria-label={`${c.label}: ${c.count} ${T.hero.stats.machines}`}
                    onClick={() => pick(r.i)}
                    style={vars({
                      left: `${r.left}%`,
                      top: `${r.top}%`,
                      width: `${r.width}%`,
                      height: `${r.height}%`,
                      "--t": (c.count / max).toFixed(3),
                      "--n": n,
                    })}
                  >
                    <span className={s.tileIn}>
                      <span className={s.tileIcon}>{draw(c.icon)}</span>
                      {r.rich && (
                        <span className={s.tileNames} aria-hidden="true">
                          {names.map((m) => (
                            <i key={m.id}>{m.name}</i>
                          ))}
                        </span>
                      )}
                      <span className={s.tileFoot}>
                        <b>{c.count}</b>
                        <span>{c.label}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <p className={s.mapFoot}>
              <span>{T.hero.map.note}</span>
              <span>{T.hero.map.action}</span>
            </p>
          </figure>
        </div>
      </div>
    </section>
  );
}

// ---------- One machine in the catalog ----------
function Card({ m, w, i, hidden, onOpen }: { m: Machine; w: string[]; i: number; hidden: boolean; onOpen: (id: number) => void }) {
  const c = CATS[m.cat];
  return (
    <button
      type="button"
      className={s.card}
      hidden={hidden}
      aria-haspopup="dialog"
      data-card=""
      style={vars({ "--d": `${Math.min(i % PAGE, 14) * 32}ms` })}
      onClick={() => onOpen(m.id)}
    >
      <span className={s.cardTop}>
        <span className={s.cardIcon}>{draw(c.icon)}</span>
        <span className={s.price} data-paid={m.price ? "" : undefined}>
          {price(m.price)}
        </span>
      </span>
      <span className={s.cardCat}>{c.label}</span>
      <span className={s.cardName}>
        <Marked text={m.name} w={w} />
      </span>
      <span className={s.cardLine}>{m.line}</span>
      <span className={s.cardFoot}>
        <span className={s.by}>
          {draw(PERSON)}
          {m.pub}
        </span>
        <span className={s.view}>
          {T.catalog.view}
          {draw(ARROW)}
        </span>
      </span>
    </button>
  );
}

// ---------- The quick view (a panel on this page, not a page of its own) ----------
function Drawer({ id, onClose, onOpen }: { id: number | null; onClose: () => void; onOpen: (id: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<Machine | null>(null);
  const [closing, setClosing] = useState(false);
  const lenis = useLenis();

  // Keep the last machine on screen while the panel slides away.
  const m = id !== null ? (BY_ID.get(id) ?? null) : null;
  if (m && m !== shown) setShown(m);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (id !== null && !d.open) {
      d.showModal();
      lenis?.stop();
    }
    body.current?.scrollTo({ top: 0 });
  }, [id, lenis]);

  const close = useCallback(() => {
    const d = ref.current;
    if (!d?.open) return;
    setClosing(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(
      () => {
        d.close();
        setClosing(false);
        lenis?.start();
        onClose();
      },
      reduce ? 0 : 260,
    );
  }, [lenis, onClose]);

  const x = shown;
  const c = x ? CATS[x.cat] : null;
  const more = x ? MACHINES.filter((o) => o.cat === x.cat && o.id !== x.id) : [];
  const at = x ? Math.max(0, MACHINES.filter((o) => o.cat === x.cat).findIndex((o) => o.id === x.id)) : 0;
  const siblings = [...more.slice(at), ...more.slice(0, at)].slice(0, 4);

  return (
    <dialog
      ref={ref}
      className={s.drawer}
      data-closing={closing ? "" : undefined}
      aria-labelledby="drawer-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {x && c && (
        <div className={s.panel}>
          <div className={s.dTop}>
            <span className={s.dCat}>
              {draw(c.icon)}
              {c.label}
            </span>
            <button type="button" className={s.dClose} onClick={close} aria-label={T.drawer.close}>
              {draw(CLOSE)}
            </button>
          </div>

          <div ref={body} className={s.dBody} data-lenis-prevent="">
            <div className={s.dHead}>
              <span className={s.dIcon}>{draw(c.icon)}</span>
              <h2 id="drawer-title" className={s.dName}>
                {x.name}
              </h2>
            </div>

            <dl className={s.facts}>
              <div>
                <dt>{T.drawer.facts.category}</dt>
                <dd>{c.label}</dd>
              </div>
              <div>
                <dt>{T.drawer.facts.publisher}</dt>
                <dd>{x.pub}</dd>
              </div>
              <div>
                <dt>{T.drawer.facts.price}</dt>
                <dd className={s.dPrice} data-paid={x.price ? "" : undefined}>
                  {price(x.price)}
                </dd>
              </div>
            </dl>

            <h3 className={s.dLabel}>{T.drawer.about}</h3>
            <div className={s.about}>
              {x.blocks.map((b, i) =>
                typeof b === "string" ? (
                  <p key={i}>{b}</p>
                ) : (
                  <ul key={i}>
                    {b.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ),
              )}
            </div>

            {siblings.length > 0 && (
              <>
                <h3 className={s.dLabel}>{T.drawer.more(c.label)}</h3>
                <div className={s.siblings}>
                  {siblings.map((o) => (
                    <button key={o.id} type="button" className={s.sibling} onClick={() => onOpen(o.id)}>
                      <span className={s.sIcon}>{draw(c.icon)}</span>
                      <span className={s.sText}>
                        <b>{o.name}</b>
                        <small>{o.line}</small>
                      </span>
                      {draw(ARROW)}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className={s.dActions}>
            <Button href={T.drawer.primary.href} size="sm" className={s.dPrimary} cta={T.drawer.primary.label} ctaLocation="marketplace-quick-view">
              {T.drawer.primary.label}
            </Button>
            <Button href={T.drawer.second.href} size="sm" variant="outline" className={s.dSecond} cta={T.drawer.second.label} ctaLocation="marketplace-quick-view">
              {T.drawer.second.label}
            </Button>
          </div>
        </div>
      )}
    </dialog>
  );
}

/**
 * The Marketplace page's opening and catalog (the old /marketplace/ page in the new design):
 * a search with suggestions and a map of the categories, then every machine on a white stage,
 * with the old page's "Browse by category" list beside it, the search, an order, and a quick
 * view of each machine. The filter lives in the address (?category=&q=&machine=) so a view can
 * be shared. All 219 machines are in the HTML; past the first PAGE they wait behind "Show more".
 */
export function Marketplace({ children }: { children?: ReactNode }) {
  const [cat, setCat] = useState(-1);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"order" | "az">("order");
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const catalog = useRef<HTMLElement>(null);
  const lenis = useLenis();

  const w = useMemo(() => words(query), [query]);
  const list = useMemo(() => select(cat, w, sort), [cat, w, sort]);

  // Read a shared view from the address once, after the first paint matches the server's.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = CATS.findIndex((x) => x.slug === p.get("category"));
    const q = p.get("q") ?? "";
    const m = Number(p.get("machine"));
    /* eslint-disable react-hooks/set-state-in-effect -- the address is only readable in the browser */
    if (c >= 0) setCat(c);
    if (q) setQuery(q);
    if (BY_ID.has(m)) setOpen(m);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // And keep the address in step.
  useEffect(() => {
    const p = new URLSearchParams();
    if (cat >= 0) p.set("category", CATS[cat].slug);
    if (query.trim()) p.set("q", query.trim());
    if (open !== null) p.set("machine", String(open));
    const next = `${window.location.pathname}${p.size ? `?${p}` : ""}`;
    if (next !== `${window.location.pathname}${window.location.search}`) window.history.replaceState(window.history.state, "", next);
  }, [cat, query, open]);

  // The white stage stays on screen (user, 2026-12-07: "fix this white box in screen"): on a
  // large enough screen it is pinned under the header, and the page's scroll moves the cards
  // inside it, one pixel for one, until the last card; then the page goes on. Without JS, and
  // on smaller screens, the stage is as tall as its cards and scrolls with the page.
  const stage = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<ScrollTrigger | null>(null);
  useGSAP(() => {
    const st = stage.current;
    const vw = view.current;
    const tr = track.current;
    if (!st || !vw || !tr) return;
    const mm = gsap.matchMedia();
    mm.add(PINNED, () => {
      st.setAttribute("data-pinned", "");
      const over = () => Math.max(0, tr.offsetHeight - vw.clientHeight);
      const top = () => (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 92) + 8;
      // The rail: how much of the list is in the window, and where.
      const rail = (p: number) => {
        const k = tr.offsetHeight ? Math.min(1, vw.clientHeight / tr.offsetHeight) : 1;
        vw.style.setProperty("--h", k.toFixed(4));
        vw.style.setProperty("--p", p.toFixed(4));
        vw.toggleAttribute("data-fits", k >= 1);
      };
      const tween = gsap.fromTo(
        tr,
        { y: 0 },
        {
          y: () => -over(),
          ease: "none",
          scrollTrigger: {
            trigger: st,
            start: () => `top ${top()}`,
            end: () => `+=${over()}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => rail(self.progress),
            onRefresh: (self) => rail(self.progress),
          },
        },
      );
      pin.current = tween.scrollTrigger ?? null;
      return () => {
        pin.current = null;
        st.removeAttribute("data-pinned");
        vw.removeAttribute("data-fits");
      };
    });
    return () => mm.revert();
  });

  // The catalog grows and shrinks with the filter: everything measures again. A new filter
  // starts its list at the top (as a list in an app does); "Show more" keeps the place.
  const first = useRef(true);
  const lastList = useRef(list);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const fresh = lastList.current !== list;
    lastList.current = list;
    const inside = !!pin.current?.isActive;
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const st = pin.current;
      if (fresh && inside && st) {
        if (lenis) lenis.scrollTo(st.start, { immediate: true, force: true });
        else window.scrollTo(0, st.start);
      }
    });
    return () => cancelAnimationFrame(id);
  }, [list, limit, lenis]);

  const toCatalog = useCallback(() => {
    const el = catalog.current;
    if (!el) return;
    const st = pin.current;
    if (lenis) lenis.scrollTo(st ? st.start : el, { offset: st ? 0 : -8, duration: 1.2 });
    else if (st) window.scrollTo({ top: st.start, behavior: "smooth" });
    else el.scrollIntoView({ behavior: "smooth" });
  }, [lenis]);

  // With the stage pinned, a card reached with the keyboard is scrolled into the window.
  const reveal = (e: FocusEvent<HTMLDivElement>) => {
    const st = pin.current;
    const tr = track.current;
    const vw = view.current;
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card], button");
    if (!st || !tr || !vw || !card) return;
    const at = window.scrollY - st.start; // how far the track has moved
    const y = card.offsetTop;
    const h = card.offsetHeight;
    if (y >= at && y + h <= at + vw.clientHeight - 40) return;
    const to = Math.max(0, Math.min(st.end - st.start, y - (vw.clientHeight - h) / 2));
    if (lenis) lenis.scrollTo(st.start + to, { duration: 0.6 });
    else window.scrollTo(0, st.start + to);
  };

  const pick = (i: number, scroll = true) => {
    setCat(i);
    setLimit(PAGE);
    setRound((r) => r + 1);
    if (scroll) toCatalog();
  };
  const type = (q: string) => {
    setQuery(q);
    setLimit(PAGE);
  };
  const clear = () => {
    setCat(-1);
    setQuery("");
    setLimit(PAGE);
    setRound((r) => r + 1);
  };

  // A soft light follows the pointer over the card under it.
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${Math.round(e.clientX - r.left)}px`);
    card.style.setProperty("--my", `${Math.round(e.clientY - r.top)}px`);
  };

  const catLabel = cat >= 0 ? CATS[cat].label : null;
  const shown = Math.min(limit, list.length);

  return (
    <>
      <Hero query={query} setQuery={type} cat={cat} pick={(i) => pick(i)} browse={toCatalog} openMachine={setOpen} />

      <section ref={catalog} id="catalog" className={s.catalog} data-header="dark" aria-labelledby="catalog-title">
        <div className="container">
          <div ref={stage} className={s.stage} data-header="light">
            {/* The old page's "Browse by category", with each category's count. */}
            <aside className={s.side}>
              <h2 id="catalog-title" className={s.sideTitle}>
                {T.catalog.title}
              </h2>
              <ul className={s.cats}>
                <li>
                  <button type="button" data-on={cat < 0 ? "" : undefined} aria-pressed={cat < 0} onClick={() => pick(-1, false)}>
                    {draw(ALL_ICON)}
                    <span>{T.catalog.all}</span>
                    <i>{MACHINES.length}</i>
                  </button>
                </li>
                {CATS.map((c, i) => (
                  <li key={c.slug}>
                    <button type="button" data-on={cat === i ? "" : undefined} aria-pressed={cat === i} onClick={() => pick(i, false)}>
                      {draw(c.icon)}
                      <span>{c.label}</span>
                      <i>{c.count}</i>
                    </button>
                  </li>
                ))}
              </ul>
              <a className={s.sideBuild} href="#build">
                <b>{T.catalog.build.title}</b>
                <span>{T.catalog.build.line}</span>
                <em>
                  {T.catalog.build.link}
                  {draw(ARROW)}
                </em>
              </a>
            </aside>

            <div className={s.main}>
              <div className={s.toolbar}>
                <label className={s.tSearch}>
                  {draw(SEARCH)}
                  <input type="search" value={query} placeholder={T.hero.search} aria-label={T.catalog.search} onChange={(e) => type(e.target.value)} />
                  {query && (
                    <button type="button" onClick={() => type("")} aria-label={T.catalog.clear}>
                      {draw(CLOSE)}
                    </button>
                  )}
                </label>
                <div className={s.sort} role="group" aria-label={T.catalog.sort.label}>
                  {(["order", "az"] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={sort === k}
                      data-on={sort === k ? "" : undefined}
                      onClick={() => {
                        setSort(k);
                        setLimit(PAGE);
                        setRound((r) => r + 1);
                      }}
                    >
                      {T.catalog.sort[k]}
                    </button>
                  ))}
                </div>
              </div>

              <div className={s.summary}>
                <p aria-live="polite">{T.catalog.summary(list.length, catLabel, query.trim())}</p>
                {(cat >= 0 || query) && (
                  <button type="button" className={s.clear} onClick={clear}>
                    {T.catalog.clear}
                    {draw(CLOSE)}
                  </button>
                )}
              </div>

              {/* The window the cards move through while the stage is pinned. */}
              <div ref={view} className={s.pane}>
                <div ref={track} className={s.track} onFocus={reveal}>
                  {list.length ? (
                    <div key={round} className={s.grid} onPointerMove={follow}>
                      {list.map((m, i) => (
                        <Card key={m.id} m={m} w={w} i={i} hidden={i >= limit} onOpen={setOpen} />
                      ))}
                    </div>
                  ) : (
                    <div className={s.empty}>
                      <b>{T.catalog.empty.title}</b>
                      <p>{T.catalog.empty.line}</p>
                      <button type="button" className={s.clear} onClick={clear}>
                        {T.catalog.clear}
                        {draw(CLOSE)}
                      </button>
                    </div>
                  )}

                  {list.length > PAGE && (
                    <div className={s.more}>
                      <span className={s.meter} aria-hidden="true">
                        <i style={vars({ "--k": (shown / list.length).toFixed(3) })} />
                      </span>
                      <p>{T.catalog.showing(shown, list.length)}</p>
                      {shown < list.length && (
                        <button type="button" className={s.moreBtn} onClick={() => setLimit((l) => l + PAGE)}>
                          {T.catalog.more}
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <span className={s.rail} aria-hidden="true">
                  <i />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {children}

      <Drawer id={open} onClose={() => setOpen(null)} onOpen={setOpen} />
    </>
  );
}
