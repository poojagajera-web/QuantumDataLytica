"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { ArrowIcon } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ScrubText } from "@/components/ui/ScrubText";
import { Reveal } from "@/components/ui/Reveal";
import { platform } from "@/content/platform";
import { useLive } from "./useLive";
import s from "./Automation.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const A = platform.automation;
type Key = (typeof A.cards)[number]["key"];

/** Hours as a share of the day, in per cent. */
const pct = (h: number) => `${((h / 24) * 100).toFixed(3)}%`;

const D = {
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  bolt: "M13 3 5 14h6l-1 7 8-11h-6l1-7Z",
  link: "M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1",
  check: "M5 12.500 9.500 17 19 7.500",
  loop: "M20 12a8 8 0 1 1-2.340-5.660M20 4v5h-5",
  box: "M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8",
  plus: "M12 5v14M5 12h14",
};

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// One day of runs, in hours: by the clock, on events, and each one straight after a clock run ends.
const CLOCK = [2, 6, 12, 18];
const LANES = [
  { hue: "clock", icon: D.clock, len: 1.1, runs: CLOCK },
  { hue: "event", icon: D.bolt, len: 0.7, runs: [3.7, 8.9, 10.4, 15.3, 21.6] },
  { hue: "after", icon: D.link, len: 0.9, runs: CLOCK.map((h) => h + 1.1) },
];

/** A product window: a bar with its name and status, and the drawing under it. */
function Win({ title, status, tone, label, children }: { title: string; status: string; tone?: string; label: string; children: ReactNode }) {
  return (
    <div className={s.window} role="img" aria-label={label}>
      <div className={s.bar}>
        <span className={s.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.winTitle}>{title}</span>
        <span className={s.status} data-tone={tone}>
          <i />
          {status}
        </span>
      </div>
      <div className={s.view}>{children}</div>
    </div>
  );
}

/** Scheduling: a day of runs in three lanes; the "now" line sweeps the day and lights each run it passes. */
function ScheduleWin() {
  const w = A.windows.schedule;
  const tags = A.cards[0].tags;
  return (
    <Win title={w.title} status={w.status} label={w.label}>
      <div className={s.tl}>
        <div className={s.axis}>
          {w.hours.map((h, i) => (
            <span key={h} style={{ left: `${i * 25}%` }}>
              {h}
            </span>
          ))}
        </div>
        <div className={s.lanes}>
          {LANES.map((lane, k) => (
            <div key={lane.hue} className={s.lane} data-hue={lane.hue}>
              <span className={s.laneLab}>
                <span className={s.laneIcon}>
                  <Icon d={lane.icon} />
                </span>
                {tags[k]}
              </span>
              <span className={s.track}>
                {[s.dim, s.lit].map((layer) => (
                  <span key={layer} className={layer}>
                    {lane.runs.map((h) => (
                      <i key={h} className={s.blk} data-bolt={lane.hue === "event" || undefined} style={vars({ "--x": h / 24, left: pct(h), width: pct(lane.len) })} />
                    ))}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
        <div className={s.area}>
          {LANES[2].runs.map((h) => (
            <i key={h} className={s.wire} style={{ left: pct(h) }} />
          ))}
          <span className={s.sweep}>
            <span className={s.now}>{w.now}</span>
          </span>
        </div>
        <span className={s.toast}>
          <span className={s.toastIcon}>
            <Icon d={D.check} />
          </span>
          <b>{w.toast}</b>
          <em>{w.toastTime}</em>
        </span>
      </div>
    </Win>
  );
}

/** QuantumLoop: one flow, built once, runs for each item; the grid fills as it goes. */
function LoopWin({ on }: { on: boolean }) {
  const w = A.windows.loop;
  const tags = A.cards[1].tags;
  const ref = useRef<HTMLDivElement>(null);
  // Without motion it rests part-way through, so it reads as a loop at work.
  const [n, setN] = useState(84);

  useEffect(() => {
    if (!on || !ref.current?.closest("[data-live]")) return;
    let k = 0;
    const id = window.setInterval(() => {
      k += 1;
      setN(k);
      if (k >= w.total) window.clearInterval(id);
    }, 46);
    return () => window.clearInterval(id);
  }, [on, w.total]);

  const run = n < w.total;
  return (
    <Win title={w.title} status={run ? w.running : w.done} tone={run ? "run" : undefined} label={w.label}>
      <div ref={ref} className={s.loop} data-run={run || undefined}>
        <div className={s.loopTop}>
          <span className={s.seg}>
            {tags.map((t, k) => (
              <span key={t} data-on={k === 2 || undefined}>
                {t}
              </span>
            ))}
          </span>
          <span className={s.counter}>
            <b>{n}</b> / {w.total} {w.unit}
          </span>
        </div>
        <div className={s.flow}>
          <span className={s.flowTag}>{w.built}</span>
          <span className={s.each}>
            <Icon d={D.loop} />
            {w.each}
          </span>
          {w.steps.map((st, k) => (
            <Fragment key={st}>
              <i className={s.pipe} style={vars({ "--k": k })} />
              <span className={s.node}>
                <span className={s.nodeDot} />
                {st}
              </span>
            </Fragment>
          ))}
        </div>
        <div className={s.cells}>
          {Array.from({ length: w.total }, (_, i) => (
            <i key={i} data-s={i < n ? "done" : i === n ? "run" : undefined} />
          ))}
        </div>
        <div className={s.meter}>
          <i style={{ transform: `scaleX(${n / w.total})` }} />
        </div>
      </div>
    </Win>
  );
}

/** Nested workflows: a flow is packaged, then dropped into one workflow, then reused in another. */
function NestedWin() {
  const w = A.windows.nested;
  const tags = A.cards[2].tags;
  const chip = (
    <>
      <span className={s.chipIcon}>
        <Icon d={D.box} />
      </span>
      {w.name}
    </>
  );
  return (
    <Win title={w.title} status={w.status} label={w.label}>
      <div className={s.nest}>
        <div className={s.pkg}>
          <span className={s.pkgHead}>
            <span className={s.chipIcon}>
              <Icon d={D.box} />
            </span>
            <b>{w.name}</b>
            <em>{w.count}</em>
            <span className={s.badge}>
              <Icon d={D.check} />
              {w.packaged}
            </span>
          </span>
          <span className={s.pkgSteps}>
            {w.steps.map((st, k) => (
              <Fragment key={st}>
                {k > 0 && <i className={s.pipe} />}
                <span className={s.mini}>{st}</span>
              </Fragment>
            ))}
          </span>
        </div>
        {w.parents.map(([from, to], r) => (
          <div key={from} className={s.row} data-row={r}>
            <span className={s.node}>
              <span className={s.nodeDot} />
              {from}
            </span>
            <i className={s.pipe} />
            <span className={s.slot}>
              <span className={s.chip}>{chip}</span>
            </span>
            <i className={s.pipe} />
            <span className={s.node}>
              <span className={s.nodeDot} />
              {to}
            </span>
            <span className={s.ghost}>{chip}</span>
          </div>
        ))}
        <div className={s.stepper}>
          {tags.map((t, k) => (
            <span key={t} className={s.step} style={vars({ "--k": k })}>
              <b>{k + 1}</b>
              {t}
            </span>
          ))}
        </div>
      </div>
    </Win>
  );
}

// What a closed panel shows: a still, small picture of its window.
const PREVIEW: Record<Key, ReactNode> = {
  schedule: (
    <span className={s.pvTl}>
      {LANES.map((lane) => (
        <span key={lane.hue} data-hue={lane.hue}>
          {lane.runs.map((h) => (
            <i key={h} style={{ top: pct(h), height: pct(lane.len) }} />
          ))}
        </span>
      ))}
    </span>
  ),
  loop: (
    <span className={s.pvCells}>
      {Array.from({ length: 60 }, (_, i) => (
        <i key={i} data-s={i < 38 ? "done" : i === 38 ? "run" : undefined} />
      ))}
    </span>
  ),
  nested: (
    <span className={s.pvNest}>
      <i>
        <i>
          <Icon d={D.box} />
        </i>
      </i>
    </span>
  ),
};

/**
 * Automation: three ways to take routine work off the team's plate, as three tall panels. The
 * open one is wide: its words on the left, and on the right a product window that plays what it
 * does. The panels step through by themselves (a bar fills along the open one's foot; pointing at
 * the row holds it), and pointing at a closed panel opens it. Each panel is the link to its page.
 * Then the claim, lit word by word.
 */
export function Automation() {
  const root = useRef<HTMLElement>(null);
  const timer = useRef(0);
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const n = A.cards.length;
  useLive(root);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // A panel opens after a short beat, so crossing the row on the way to one doesn't open the rest.
  const aim = (i: number) => {
    window.clearTimeout(timer.current);
    if (i !== active) timer.current = window.setTimeout(() => setActive(i), 130);
  };
  const unaim = () => window.clearTimeout(timer.current);

  return (
    <section ref={root} id="automation" className={s.section} data-header="dark">
      <div className="container">
        <div className={s.head}>
          <div className={s.headText}>
            <Reveal>
              <p className="kicker">{A.eyebrow}</p>
            </Reveal>
            <SplitHeading>
              {A.title[0]} <br />
              <em>{A.title[1]}</em>
            </SplitHeading>
          </div>
          <Reveal className={s.lead} delay={0.1}>
            <p>{A.lead}</p>
          </Reveal>
        </div>

        <ol className={s.deck} data-io="top 75%" data-hold={hold || undefined} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
          {A.cards.map((card, i) => {
            const on = active === i;
            return (
              <li key={card.key} className={s.panel} data-active={on || undefined} onPointerEnter={() => aim(i)} onPointerLeave={unaim}>
                <div className={s.closed} aria-hidden="true">
                  <span className={s.closedTop}>
                    <span className={s.cNo}>0{i + 1}</span>
                    <span className={s.cPlus}>
                      <Icon d={D.plus} />
                    </span>
                  </span>
                  <span className={s.preview}>{PREVIEW[card.key]}</span>
                  <span className={s.cText}>
                    <span className={s.kind}>{card.kind}</span>
                    <span className={s.cTitle}>{card.title}</span>
                  </span>
                </div>

                <div className={s.open}>
                  <div className={s.copy}>
                    <span className={s.top}>
                      <span className={s.no} aria-hidden="true">
                        0{i + 1}
                      </span>
                      <span className={s.kindPill}>{card.kind}</span>
                    </span>
                    <div className={s.text}>
                      <h3 className={s.title}>
                        <Link href={card.href} className={s.link} onFocus={() => setActive(i)} data-cta={card.kind} data-cta-location="platform-automation">
                          {card.title}
                        </Link>
                      </h3>
                      <p className={s.line}>{card.line}</p>
                      <span className={s.cta} aria-hidden="true">
                        {A.cta} {card.kind}
                        <span className={s.ctaArrow}>
                          <ArrowIcon />
                        </span>
                      </span>
                    </div>
                  </div>
                  {card.key === "schedule" ? <ScheduleWin /> : card.key === "loop" ? <LoopWin on={on} /> : <NestedWin />}
                  <span className={s.progress} aria-hidden="true">
                    <i onAnimationEnd={() => setActive((a) => (a + 1) % n)} />
                  </span>
                </div>
              </li>
            );
          })}
        </ol>

        <ScrubText className={`statement ${s.statement}`}>
          {A.statement[0]} <em>{A.statement[1]}</em>
        </ScrubText>
      </div>
    </section>
  );
}
