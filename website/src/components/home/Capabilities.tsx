import type { CSSProperties } from "react";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/content/home";
import s from "./Capabilities.module.scss";

type Key = (typeof home.capabilities.lanes)[number]["items"][number]["key"];

// Each capability's glyph (24 × 24, stroked).
const GLYPHS: Record<Key, string> = {
  // Two steps on a canvas, joined.
  designer: "M4 4.5h6.5v5H4zM13.5 14.5H20v5h-6.5zM10.5 7H13a3 3 0 0 1 3 3v4.5",
  // A machine: one self-contained block.
  machines: "M12 3 4 7.5v9L12 21l8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
  // A workflow inside a workflow.
  nested: "M3.5 3.5h17v17h-17zM8.5 8.5h7v7h-7z",
  // By the clock.
  schedule: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3 2",
  // Round again.
  loop: "M16.5 3l3 3-3 3M4.5 11V9.5A3.5 3.5 0 0 1 8 6h11.5M7.5 21l-3-3 3-3M19.5 13v1.5A3.5 3.5 0 0 1 16 18H4.5",
  // A processor, its CPU and memory set to the job.
  resources: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",
  // A run's pulse.
  monitor: "M3 12h4l2.5-6 5 12 2.5-6H21",
  // A version branching off.
  versions: "M6 3v10.5M6 18.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18 8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18 8.5v1a4 4 0 0 1-4 4H8.5",
  // Code.
  custom: "M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15",
};

/**
 * Platform capabilities: the platform's nine capabilities in three lanes, Build, Automate, and
 * Manage & extend, joined by one rail a light runs along. Each capability is a row that opens the
 * page about it. The title on the left, the line and the button on the right.
 */
export function Capabilities() {
  const c = home.capabilities;

  return (
    <section id="capabilities" className={`section ${s.caps}`} data-header="dark" aria-labelledby="capabilities-title">
      <div className="container">
        <div className={s.head}>
          <div className={s.headMain}>
            <Reveal>
              <p className="kicker">{c.eyebrow}</p>
            </Reveal>
            <SplitHeading id="capabilities-title" className={s.title}>
              {c.title[0]} <em>{c.title[1]}</em>
            </SplitHeading>
          </div>
          <div className={s.headSide}>
            <Reveal delay={0.1}>
              <p className={`lead ${s.lead}`}>{c.lead}</p>
            </Reveal>
            <Reveal delay={0.15} y={30} rotateX={0}>
              <Button href={c.cta.href} cta={c.cta.label} ctaLocation="home-capabilities">
                {c.cta.label}
              </Button>
            </Reveal>
          </div>
        </div>

        <Reveal className={s.lanes} stagger={0.12} y={60} rotateX={0}>
          {c.lanes.map((lane, l) => (
            <div key={lane.name} className={s.lane} style={{ "--l": l } as CSSProperties}>
              <div className={s.laneHead}>
                <span className={s.step} aria-hidden="true">
                  {String(l + 1).padStart(2, "0")}
                </span>
                <h3 className={s.laneName}>{lane.name}</h3>
                <span className={s.rail} aria-hidden="true" />
              </div>
              <ul className={s.items}>
                {lane.items.map((item) => (
                  <li key={item.key}>
                    <Link href={item.href} className={s.item}>
                      <span className={s.icon} aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d={GLYPHS[item.key]} />
                        </svg>
                      </span>
                      <span className={s.text}>
                        <span className={s.name}>{item.title}</span>
                        <span className={s.line}>{item.line}</span>
                      </span>
                      <span className={s.go} aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M7.5 16.5 16.5 7.5M9.5 7.5h7v7" />
                        </svg>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
