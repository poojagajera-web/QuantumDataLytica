"use client";

import { useState, type PointerEvent } from "react";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { home } from "@/content/home";
import { FEATURED, MACHINES, PUBLISHER, SHELVES } from "@/content/marketplace";
import s from "./Marketplace.module.scss";

const draw = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={d} stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
// The publisher's mark: a person in a ring.
const PERSON = draw("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 12.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6.8 18.4c1.2-2 3-3 5.2-3s4 1 5.2 3");

// The 30 featured machines, in two rows of fifteen.
const ALL = FEATURED.flat();
const ROWS = [ALL.slice(0, Math.ceil(ALL.length / 2)), ALL.slice(Math.ceil(ALL.length / 2))];

/** One machine, as the marketplace shows it: icon, name, category, Free, one line, publisher. */
function Card({ i }: { i: number }) {
  const { free } = home.marketplace;
  const [name, cat, line] = MACHINES[i];
  const shelf = SHELVES[cat];
  return (
    <article className={s.card} data-card="">
      <div className={s.cardHead}>
        <span className={s.icon}>{draw(shelf.icon)}</span>
        <span className={s.name}>
          <b>{name}</b>
          <em>{shelf.label}</em>
        </span>
        <span className={s.free}>{free}</span>
      </div>
      <p className={s.line}>{line || shelf.label}</p>
      <div className={s.by}>
        {PERSON}
        {PUBLISHER}
      </div>
    </article>
  );
}

/**
 * 03 / Marketplace (user, 2026-12-04; third design: "with this type" of the marketplace page, as
 * gliding rows of machine cards; then without the search, the categories and the CLI, the button
 * under the line, two rows, the whole section on one screen). The marketplace page's own title
 * and words, the button, and two rows of featured machine cards gliding sideways (the second the
 * other way); a row stops while pointed at, and a light follows the pointer over the card under it.
 * A small control above the rows pauses and plays them (2026-12-31: moving text is hard to read).
 * Pure CSS motion; with reduced motion the rows stand and scroll by hand.
 */
export function Marketplace() {
  const { marketplace: m } = home;
  const [paused, setPaused] = useState(false);

  // A soft light follows the pointer over the card under it.
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${Math.round(e.clientX - r.left)}px`);
    card.style.setProperty("--my", `${Math.round(e.clientY - r.top)}px`);
  };

  return (
    <section id="marketplace" className={`section ${s.market}`} data-header="dark" aria-labelledby="marketplace-title">
      <div className={`container ${s.top}`}>
        <div className={`section-head center ${s.head}`}>
          <Reveal>
            <p className="kicker">{m.eyebrow}</p>
          </Reveal>
          <SplitHeading id="marketplace-title" className={s.title}>
            {m.title[0]} <em>{m.title[1]}</em>
          </SplitHeading>
          <Reveal delay={0.1}>
            <p className={`lead ${s.lead}`}>{m.lead}</p>
          </Reveal>
          <Reveal delay={0.15} y={30} rotateX={0}>
            <Button href={m.cta.href} cta={m.cta.label} ctaLocation="marketplace">
              {m.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>

      {/* Two rows of featured machines, gliding. */}
      <Reveal className={s.rows} delay={0.1} y={60} rotateX={0}>
        <MotionToggle className={s.pause} paused={paused} onToggle={() => setPaused((p) => !p)} what="gliding machines" />
        <div className={s.rowsIn} data-paused={paused || undefined} onPointerMove={follow}>
          {ROWS.map((row, r) => (
            <div key={r} className={s.row} data-dir={r % 2 ? "right" : "left"}>
              <div className={s.track}>
                <div className={s.set}>
                  {row.map((i) => (
                    <Card key={i} i={i} />
                  ))}
                </div>
                {/* The same cards again, so the glide never ends; hidden from screen readers.
                    (Not inert: an inert copy takes no pointer, and the second row, gliding the
                    other way, shows mostly its copy, so its cards did not light on hover. The
                    cards hold nothing to focus.) */}
                <div className={s.set} data-copy="" aria-hidden="true">
                  {row.map((i) => (
                    <Card key={i} i={i} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
