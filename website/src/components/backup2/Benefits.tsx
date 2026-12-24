import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { home } from "@/content/backup2/home";
import s from "./Benefits.module.scss";

const { benefits } = home.connection;
type Benefit = (typeof benefits)[number];

// Each piece of a picture draws in on its own beat: --k orders it, and the card's --in
// (0 → 1, set by the scroll as the card forms) says how far along it is.
const vars = (v: Record<string, string | number>) => v as CSSProperties;
const glyph = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={d} stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ICON: Record<Benefit["kind"], ReactNode> = {
  // Lanes side by side; a clock that runs when needed; sliders; a way in from outside.
  parallel: glyph("M4 6h11M4 12h11M4 18h11M17.500 3.500 20 6l-2.500 2.500M17.500 9.500 20 12l-2.500 2.500M17.500 15.500 20 18l-2.500 2.500"),
  demand: glyph("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12.700 7.500 9.500 12.700h5l-3.200 4.300"),
  flex: glyph("M4 7h9M17 7h3M4 17h3M11 17h9M15 9.200a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400ZM9 19.200a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400Z"),
  trigger: glyph("M11 5H5v14h14v-6M13 11l7-7M14.500 4H20v5.500"),
};

// Eight properties: limited, two run and the rest wait; solved, all are under way at once
// (each sets off a little after another).
const LANES = [0, 0.14, 0.05, 0.2, 0.1, 0.02, 0.17, 0.08];
// When there is work in a day: start and length, as shares of it.
const BURSTS: [number, number][] = [
  [8, 9],
  [29, 6],
  [54, 11],
  [79, 7],
];
// What each job is given, out of ten. (Limited, they all get the same.)
const FIXED = 5;
const JOBS: [string, number, number][] = [
  ["Small job", 3, 2],
  ["Daily report", 5, 7],
  ["Large sync", 9, 8],
];
const WIRES = [16.5, 57.5, 98.5];
const cutEnd = (y: number) => 57.5 + (y - 57.5) * 0.42;
const bursts = (server: boolean) =>
  BURSTS.map(([x, w], i) => (
    <i key={x} data-solve={server || undefined} style={vars({ "--x": `${x}%`, "--w": `${w}%`, "--k": 0.1 + i * 0.1, "--i": i, "--s": 0.16 + i * 0.1 })} />
  ));

const PICTURE: Record<Benefit["kind"], ReactNode> = {
  parallel: (
    <span className={s.lanes}>
      {LANES.map((late, i) => (
        <span key={i} className={s.lane} data-wait={i > 1 || undefined} style={vars({ "--k": i * 0.02, "--s": late })}>
          <Icon name="building" />
          <span>
            <i />
          </span>
          <Icon name="check" strokeWidth={3} className={s.tick} />
        </span>
      ))}
    </span>
  ),
  demand: (
    <span className={s.day}>
      <span className={s.track} data-server>
        <em>Server</em>
        <span>
          <b />
          {bursts(true)}
        </span>
      </span>
      <span className={s.track}>
        <em>Work</em>
        <span>{bursts(false)}</span>
      </span>
      <span className={s.axis}>
        {["00:00", "06:00", "12:00", "18:00", "24:00"].map((t) => (
          <em key={t}>{t}</em>
        ))}
      </span>
    </span>
  ),
  flex: (
    <span className={s.jobs}>
      <span className={s.jobHead}>
        <em>CPU</em>
        <em>Memory</em>
      </span>
      {JOBS.map(([name, cpu, mem], r) => (
        <span key={name} className={s.job}>
          <em>{name}</em>
          {[cpu, mem].map((n, c) => (
            <span key={c} className={s.meter} data-mem={c || undefined}>
              {Array.from({ length: 10 }, (_, i) => (
                <i key={i} data-was={i < FIXED || undefined} data-now={i < n || undefined} style={vars({ "--k": i * 0.03, "--s": r * 0.1 + i * 0.03 })} />
              ))}
            </span>
          ))}
        </span>
      ))}
    </span>
  ),
  trigger: (
    <span className={s.trigger}>
      <span className={s.systems}>
        {["Booking system", "Your app", "API"].map((t) => (
          <em key={t}>{t}</em>
        ))}
      </span>
      {/* (Drawn at the size it usually has; its box may stretch it a little.) */}
      <svg className={s.wires} viewBox="0 0 180 115" preserveAspectRatio="none">
        {WIRES.map((y, i) => (
          <g key={y} style={vars({ "--s": 0.1 + i * 0.12, "--i": i })}>
            <path className={s.cut} d={`M0 ${y}C52 ${y} 46 ${cutEnd(y)} 92 ${cutEnd(y)}`} />
            <path className={s.wire} d={`M0 ${y}C96 ${y} 84 57.5 180 57.5`} pathLength={100} />
            <path className={s.light} d={`M0 ${y}C96 ${y} 84 57.5 180 57.5`} pathLength={100} />
          </g>
        ))}
      </svg>
      <span className={s.block}>
        <Icon name="x" strokeWidth={2.4} />
      </span>
      <span className={s.hub}>{glyph("M8.500 5.500v13l10.500-6.500z")}</span>
      <svg className={s.out} viewBox="0 0 100 115" preserveAspectRatio="none">
        <g style={vars({ "--s": 0.46, "--i": 3.2 })}>
          <path className={s.wire} d="M0 57.5H100" pathLength={100} />
          <path className={s.light} d="M0 57.5H100" pathLength={100} />
        </g>
      </svg>
      <span className={s.run}>
        <em>Workflow</em>
        <span className={s.swap}>
          <b data-was>
            <i />
            Waiting
          </b>
          <b data-now>
            <i />
            Started
          </b>
        </span>
      </span>
    </span>
  ),
};

/**
 * A point, as one face: the limit without QuantumDataLytica (its --fix 0, red) or the benefit
 * (1, green). Its name, a small picture of it, and what changes.
 */
function Face({ benefit, now }: { benefit: Benefit; now: boolean }) {
  return (
    <div className={s.face} data-face={now ? "now" : "was"} style={vars({ "--fix": now ? 1 : 0 })} aria-hidden={now ? undefined : true}>
      <div className={s.head}>
        <span className={s.icon} aria-hidden="true">
          {ICON[benefit.kind]}
        </span>
        <div>
          <h3 className={`${s.title} ${s.swap}`}>
            <span data-was aria-hidden="true">
              {benefit.limit.title}
            </span>
            <span data-now>{benefit.title}</span>
          </h3>
          <p className={`${s.line} ${s.swap}`}>
            <span data-was aria-hidden="true">
              {benefit.limit.line}
            </span>
            <span data-now>{benefit.line}</span>
          </p>
        </div>
      </div>
      <div className={s.picture} aria-hidden="true">
        {PICTURE[benefit.kind]}
      </div>
      <p className={s.change}>
        <span className={s.swap}>
          <span className={s.without} data-was aria-hidden="true">
            {home.connection.bill.without}
          </span>
          <span className={s.before} data-now>
            <em>Before</em>
            <span>{benefit.before}</span>
          </span>
        </span>
        <span className={`${s.swap} ${s.state}`}>
          <span className={s.limit} data-was aria-hidden="true">
            <Icon name="x" strokeWidth={3} />
            {benefit.before}
          </span>
          <span className={s.after} data-now>
            <Icon name="check" strokeWidth={3} />
            <span className="sr-only">Now: </span>
            {benefit.after}
          </span>
        </span>
      </p>
    </div>
  );
}

/**
 * A point under a scanner (after the "Using it" card, user 2026-12-02): the limit's face, and
 * over it the benefit's in a window. As it is solved, a line of green light with a dust of
 * motes crosses it from the side next to the bill; behind the line it is already the benefit,
 * ahead of it still the limit. The story moves the window and the line (live only); without
 * it the window stands open: solved. --fix (0 → 1) is how solved it is (its halo and border
 * light follow).
 */
function Card({ benefit, order }: { benefit: Benefit; order: number }) {
  return (
    // (Its side of the dial: the cells run left, right, left, right.)
    <div className={s.card} data-benefit data-side={order % 2 ? "r" : "l"} style={vars({ "--d": `${order * -1.9}s` })}>
      <span className={s.halo} aria-hidden="true" />
      {/* The beam: a turning light seen only through a hairline ring at the edge. */}
      <span className={s.beam} aria-hidden="true">
        <i />
      </span>
      <Face benefit={benefit} now={false} />
      <div className={s.window} data-cut>
        <div className={s.windowIn} data-cutin>
          <Face benefit={benefit} now />
        </div>
      </div>
      <span className={s.scanner} data-scanner aria-hidden="true">
        <b />
        <canvas data-dust />
      </span>
    </div>
  );
}

/** The four key benefits in 02's dashboard (user, 2026-12-01). */
export const BENEFIT_CARDS = benefits.map((b, i) => <Card key={b.kind} benefit={b} order={i} />);
/** Their icons, and each limit and what it becomes, for the plaques round the bill, full screen. */
export const BENEFIT_POINTS = benefits.map((b) => ({ icon: ICON[b.kind], was: [b.limit.title, b.before], now: [b.title, b.after] }));
