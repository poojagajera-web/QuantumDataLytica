"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Instrument_Serif } from "next/font/google";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { home } from "@/content/home";
import s from "./Feedback.module.scss";

// Each card's key phrase is set in a classic italic serif (only here).
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
  variable: "--font-serif",
});

type Item = (typeof home.feedback.items)[number];
type Kind = Item["kind"];

// What each uses it for, as a small line drawing (24 × 24).
const glyph = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={d} stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const USE: Record<Kind, ReactNode> = {
  // Pieces coming in to one place; one shape becoming another and landing; a checked shield; a
  // message going out; a store turning round.
  gather: glyph("M4 5h5M4 12h5M4 19h5M9 5c4 0 4 7 8 7M9 19c4 0 4-7 8-7M9 12h8M17 12h3"),
  etl: glyph("M4 7h6l3 5-3 5H4zM14 12h6M17.500 9.500 20 12l-2.500 2.500"),
  verify: glyph("M12 3.500 19 6v5.500c0 4.300-2.900 7.600-7 9-4.100-1.400-7-4.700-7-9V6zM9 12l2.200 2.200L15.500 10"),
  social: glyph("M4 10.500v3l3 .500 9 4.500V5.500L7 10zM7 14l1 5h2.500l-.800-4.400M19 9.500c.700.700 1 1.600 1 2.500s-.300 1.800-1 2.500"),
  backup: glyph("M5 7c0-1.700 3.100-3 7-3s7 1.300 7 3-3.100 3-7 3-7-1.300-7-3ZM5 7v5c0 1.400 2.100 2.500 5 2.900M19 7v3.500M13.500 17.500a3.500 3.500 0 1 0 1-2.500M14.500 12.500V15H17"),
};

// The opening quote mark, drawn whole: a round ball and a tail that tapers to a soft tip. (The
// serif font's own mark has flat-cut tips that read as cut off: user, 2026-12-03.)
const MARK = "M8.5 30a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17ZM.2 21.3C.2 11 6 3.4 14.6.9c1.5-.4 2.3 1.5 1 2.2C10.9 5.6 8 9.3 8.4 13.1L.2 21.3Z";
const QUOTE = (
  <svg className={s.qm} viewBox="-0.5 -0.5 39 31.5" fill="currentColor" aria-hidden="true">
    <path d={MARK} />
    <path d={MARK} transform="translate(21 0)" />
  </svg>
);

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// The quote, with its key phrase in the serif.
function Words({ quote, mark }: { quote: string; mark: string }) {
  const at = quote.indexOf(mark);
  if (at < 0) return <>{quote}</>;
  return (
    <>
      {quote.slice(0, at)}
      <em>{mark}</em>
      {quote.slice(at + mark.length)}
    </>
  );
}

function Card({ item, lit }: { item: Item; lit: boolean }) {
  return (
    <figure className={s.card} data-card="" data-kind={item.kind} data-lit={lit || undefined}>
      <div className={s.top}>
        {QUOTE}
        <span className={s.use}>
          {USE[item.kind]}
          {item.use}
        </span>
      </div>
      <blockquote className={s.quote}>
        <p>
          <Words quote={item.quote} mark={item.mark} />
        </p>
      </blockquote>
      <figcaption className={s.by}>
        <span className={s.mono} aria-hidden="true">
          {initials(item.name)}
        </span>
        <span className={s.who}>
          <b>{item.name}</b>
          <em>{item.company}</em>
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Client feedback (user, 2026-12-03; redesigned twice the same day, last: "very attractive and
 * premium"). Left: the heading, the six faces with "6 businesses", and the five kinds of work they
 * run on QuantumDataLytica. Right: a wall of their words in two columns drifting slowly, one up and
 * one down, fading out at the top and bottom edges. Each card: a quote mark, what they use it
 * for, the words with one key phrase in an italic serif, and who said it. Pointing at the wall
 * stops it, and a soft light follows the pointer on the card under it; pointing at one of the five
 * kinds lights the cards that use it and dims the rest; clicking one (user, 2026-12-04: "so the
 * user can read easily") holds the wall and glides its card(s) to the middle, lit, until it is
 * clicked again; the drift then goes on from there. A small control over the wall pauses and plays
 * the drift (2026-12-31: moving text is hard to read). With reduced motion (and on phones) the cards
 * simply stand, each once. Pure CSS motion: without JS it drifts all the same.
 */
export function Feedback() {
  const { feedback } = home;
  const { items } = feedback;
  // Pointed at (for a moment) and chosen (clicked: it stays).
  const [hover, setHover] = useState<Kind | null>(null);
  const [chosen, setChosen] = useState<Kind | null>(null);
  const pick = chosen ?? hover;
  const [paused, setPaused] = useState(false);
  const wall = useRef<HTMLDivElement>(null);

  // Chosen: each column stops where it is and glides its card(s) of that kind to the middle of the
  // wall. Let go: the drift goes on from where it stands. (The drift is a CSS animation of
  // translate, 0 to -50%: the column holds its cards twice, so half its height is one loop.)
  useEffect(() => {
    const el = wall.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tracks = [...el.querySelectorAll<HTMLElement>("[data-track]")];
    const now = (t: HTMLElement) => {
      const v = getComputedStyle(t).translate;
      if (!v || v === "none") return 0;
      const y = v.split(" ")[1] ?? "0";
      return y.endsWith("%") ? (parseFloat(y) / 100) * t.offsetHeight : parseFloat(y);
    };
    if (chosen) {
      const box = el.getBoundingClientRect();
      const mid = box.top + box.height / 2;
      for (const t of tracks) {
        const half = t.offsetHeight / 2;
        const y0 = now(t);
        t.style.animation = "none";
        t.style.transition = "none";
        t.style.translate = `0 ${y0}px`;
        t.dataset.held = "";
        // Its card(s) of that kind in the first set (the second is the same, half a loop on).
        const mine = [...(t.querySelector("[data-set]")?.querySelectorAll<HTMLElement>(`[data-kind="${chosen}"]`) ?? [])];
        if (!mine.length) continue;
        const a = mine[0].getBoundingClientRect();
        const z = mine[mine.length - 1].getBoundingClientRect();
        // Two in a row are centred together when they fit; otherwise the first.
        const centre = z.bottom - a.top <= box.height * 0.92 ? (a.top + z.bottom) / 2 : (a.top + a.bottom) / 2;
        let y = y0 + (mid - centre);
        while (y > 0) y -= half;
        while (y < -half) y += half;
        void t.offsetHeight;
        t.style.transition = "translate 0.9s cubic-bezier(0.22, 1, 0.36, 1)";
        t.style.translate = `0 ${Math.round(y)}px`;
      }
      return;
    }
    for (const t of tracks) {
      if (t.dataset.held === undefined) continue;
      const half = t.offsetHeight / 2;
      const p = Math.min(1, Math.max(0, -now(t) / half));
      const dur = Number(t.dataset.dur);
      const progress = t.dataset.dir === "down" ? 1 - p : p;
      t.style.transition = "";
      t.style.translate = "";
      t.style.animation = "";
      t.style.animationDelay = `${-progress * dur}s`;
      delete t.dataset.held;
    }
  }, [chosen]);

  // The five kinds of work, each once, in the order the clients come.
  const kinds = items.filter((item, i) => items.findIndex((x) => x.kind === item.kind) === i);
  // Two columns: the 1st, 3rd and 5th clients drift up; the others drift down.
  const cols = [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];

  // A soft light follows the pointer on the card under it.
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${Math.round(e.clientX - r.left)}px`);
    card.style.setProperty("--my", `${Math.round(e.clientY - r.top)}px`);
  };

  return (
    <section id="feedback" className={`section ${s.feedback} ${serif.variable}`} data-header="dark" aria-labelledby="feedback-title">
      <div className={`container ${s.grid}`}>
        <div className={s.intro}>
          <div className={`section-head ${s.head}`}>
            <Reveal>
              <p className="kicker">{feedback.kicker}</p>
            </Reveal>
            <SplitHeading id="feedback-title" className={s.title}>
              {feedback.title[0]} <em>{feedback.title[1]}</em>
            </SplitHeading>
            <Reveal delay={0.1}>
              <p className={`lead ${s.lead}`}>{feedback.lead}</p>
            </Reveal>
          </div>

          <Reveal delay={0.18} y={40} rotateX={0}>
            {/* The six, face by face, and how many. */}
            <div className={s.count}>
              <ul className={s.faces} aria-hidden="true">
                {items.map((item) => (
                  <li key={item.name}>{initials(item.name)}</li>
                ))}
              </ul>
              <p>
                <b>{feedback.count}</b>
                <span>{feedback.countNote}</span>
              </p>
            </div>

            {/* What they run on it: pointing at one lights its cards on the wall; clicking one
                brings them to the middle and holds them there. */}
            <div className={s.kinds}>
              <p className={s.label}>{feedback.usesLabel}</p>
              <ul>
                {kinds.map((item) => (
                  <li key={item.kind}>
                    <button
                      type="button"
                      aria-pressed={chosen === item.kind}
                      data-on={pick === item.kind || undefined}
                      onPointerEnter={() => setHover(item.kind)}
                      onPointerLeave={() => setHover(null)}
                      onClick={() => setChosen((c) => (c === item.kind ? null : item.kind))}
                    >
                      {USE[item.kind]}
                      {item.use}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className={s.wallWrap} delay={0.2} y={60} rotateX={0}>
          <div ref={wall} className={s.wall} data-pick={pick || undefined} data-paused={paused || undefined} onPointerMove={follow}>
            {cols.map((list, c) => (
              <div key={c} className={s.col} data-col={c ? "down" : "up"}>
                {/* (Its drift's length and way, as the CSS has them: read when a hold lets go.) */}
                <div className={s.track} data-track="" data-dur={c ? 56 : 48} data-dir={c ? "down" : "up"}>
                  <div className={s.set} data-set="">
                    {list.map((item) => (
                      <Card key={item.name} item={item} lit={pick === item.kind} />
                    ))}
                  </div>
                  {/* The same cards again, so the drift never ends; hidden from screen readers. */}
                  <div className={s.set} data-copy="" aria-hidden="true" inert>
                    {list.map((item) => (
                      <Card key={item.name} item={item} lit={pick === item.kind} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <MotionToggle className={s.pause} paused={paused} onToggle={() => setPaused((p) => !p)} what="moving quotes" />
        </Reveal>
      </div>
    </section>
  );
}
