"use client";

import { useRef, type CSSProperties } from "react";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { More } from "@/components/ui/More";
import { platform } from "@/content/platform";
import { useLive } from "./useLive";
import s from "./Monitoring.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// A day of runs along the top of the log: one slowed, one failed (from a fixed pattern).
const DAY = Array.from({ length: 44 }, (_, i) => ({ h: 34 + ((i * 37) % 52) + (i % 5) * 3, tone: i === 29 ? "bad" : i === 17 ? "slow" : "" }));

/**
 * 06 / Monitoring: the run log on the left, the promise on the right. The rows arrive one by
 * one, the running one fills, and the alert lands on top. The figure is illustrative.
 */
export function Monitoring() {
  const root = useRef<HTMLElement>(null);
  const { monitoring: c } = platform;
  useLive(root);

  return (
    <section ref={root} id="monitoring" className={s.section} data-header="dark" data-glow="left">
      <div className={`container ${s.grid}`}>
        <figure className={s.log} aria-label={c.log.label} data-io="top 72%">
          <div className={s.bar}>
            <p>
              <b>{c.log.head[0]}</b>
              <span>{c.log.head[1]}</span>
            </p>
            <p className={s.live}>{c.log.head[2]}</p>
          </div>

          <div className={s.day} aria-hidden="true">
            {DAY.map((d, i) => (
              <i key={i} data-tone={d.tone || undefined} style={vars({ "--h": `${d.h}%`, "--i": i })} />
            ))}
          </div>

          <ul className={s.rows}>
            {c.log.rows.map((row, i) => (
              <li key={row.name} className={s.row} data-tone={row.tone} style={vars({ "--i": i })}>
                <span className={s.lamp} aria-hidden="true" />
                <span className={s.text}>
                  {row.name}
                  <small>{row.sub}</small>
                </span>
                {row.time && <span className={s.time}>{row.time}</span>}
                {"share" in row && (
                  <span className={s.meter} aria-hidden="true">
                    <i style={vars({ "--v": row.share })} />
                  </span>
                )}
                <span className={s.pill}>{row.status}</span>
              </li>
            ))}
          </ul>

          <div className={s.alert}>
            <span className={s.bell} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15zM10 21h4" />
              </svg>
            </span>
            <p>
              <b>{c.log.alertTitle}</b>
              {c.log.alert}
            </p>
          </div>
        </figure>

        <div className={s.copy}>
          <Reveal>
            <p className="kicker">{c.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className={s.small}>{c.kicker}</p>
          </Reveal>
          <SplitHeading>
            {c.title[0]} <br />
            <em>{c.title[1]}</em>
          </SplitHeading>
          <Reveal delay={0.1}>
            <p className={s.body}>{c.body}</p>
          </Reveal>
          <Reveal as="ul" className={s.bullets} stagger={0.08} y={30} rotateX={0}>
            {c.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </Reveal>
          <Reveal delay={0.1} y={30} rotateX={0}>
            <More href={c.href} location="platform-monitoring">
              {c.link}
            </More>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
