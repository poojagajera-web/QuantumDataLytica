"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { watchLineSweep } from "@/lib/lineSweep";
import { platform } from "@/content/platform";
import s from "./PlatformHero.module.scss";

// The pipeline is drawn on a 1440 × 410 stage (scaled to the window in CSS), one run of
// light crossing it every CYCLE seconds: sources, the four machines, then what they deliver.
const SRC_Y = [58, 156, 254, 352];
const MACH_X = [396, 578, 760, 942];
const MACH_W = 148;
const MID = 205;
const OUT_Y = [78, 205, 332];
const vars = (v: Record<string, string | number>) => v as CSSProperties;

const SRC_ICON: ReactNode[] = [
  <path key="a" d="M9 10.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.5 19c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5M15.5 5a3 3 0 0 1 0 5.6M17.5 14.4c1.7.7 2.7 2.3 3 4.6" />,
  <path key="b" d="M4.5 6h15v14h-15zM4.5 10.5h15M8.5 3.5v5M15.5 3.5v5M8.5 14.5h3" />,
  <path key="c" d="M4 4h16v16H4zM4 9.5h16M4 15h16M10 4v16" />,
  <path key="d" d="M12 9.5c4.1 0 7.5-1.3 7.5-3S16.100 3.500 12 3.500 4.500 4.800 4.500 6.500s3.400 3 7.500 3ZM4.500 6.500v11c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3v-11M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3" />,
];
const OUT_ICON: ReactNode[] = [
  <path key="a" d="M4 20V10M10 20V4M16 20v-7M21 20H3" />,
  <path key="b" d="M7 3h7l5 5v13H7zM14 3v5h5M10 12.5h6M10 16h6" />,
  <path key="c" d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15zM10 21h4" />,
];

// What each machine does, drawn small.
const MACH_ART: ReactNode[] = [
  <g key="x">
    {[0, 1, 2].map((i) => (
      <path key={i} className={s.aLine} d={`M${18 + i * 26} 6v20`} style={vars({ "--i": i })} />
    ))}
    <path className={s.aShape} d="M10 34h72l-26 18v12h-20V52z" />
  </g>,
  <g key="c">
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} className={i === 2 ? s.aOff : s.aRow} x="8" y={6 + i * 15} width={[76, 62, 70, 54][i]} height="8" rx="4" style={vars({ "--i": i })} />
    ))}
  </g>,
  <g key="m">
    <path className={s.aLine} d="M8 12c26 0 24 22 42 22h34" />
    <path className={s.aLine} d="M8 56c26 0 24-22 42-22" />
    <circle className={s.aDot} cx="50" cy="34" r="5.500" />
  </g>,
  <g key="a">
    {[22, 34, 28, 46, 58].map((h, i) => (
      <rect key={i} className={i === 4 ? s.aHot : s.aBar} x={8 + i * 16} y={64 - h} width="10" height={h} rx="3" style={vars({ "--i": i })} />
    ))}
  </g>,
];

const words = (text: string, from: number) =>
  text.split(" ").map((w, i) => (
    <span key={i}>
      <span className={s.word} style={vars({ "--i": from + i })}>
        {w}
      </span>{" "}
    </span>
  ));

/**
 * The platform's opening: the promise, centred, over one large window in which a pipeline
 * runs. The window leans back at first and stands up as the page scrolls. All its words are
 * real text; below 992px the pipeline stacks and the wires go.
 */
type HeroCopy = {
  crumbs: readonly { label: string; href?: string }[];
  title: string;
  em: string;
  intro: string;
  /** The first button (default: Request a demo). */
  primary?: { label: string; href: string };
  /** The second button, if any. */
  second?: { label: string; href: string };
  highlights: readonly string[];
  location: string;
};

/**
 * (Another page passes its own words, and may pass its own `visual` for the window below,
 * which then leans back and stands up the same way if it carries `data-window`.)
 */
export function PlatformHero({ copy, visual }: { copy?: HeroCopy; visual?: ReactNode } = {}) {
  const root = useRef<HTMLElement>(null);
  const { hero } = platform;
  const h: HeroCopy = copy ?? {
    crumbs: [{ label: "Home", href: "/" }, { label: hero.crumb }],
    title: hero.title,
    em: hero.em,
    intro: hero.intro,
    second: { label: "Explore the features", href: "#designer" },
    highlights: hero.highlights,
    location: "platform-hero",
  };
  const d = hero.diagram;
  const n1 = h.title.split(" ").length;

  // The accent words: one gradient across each line they make (lib/lineSweep).
  useEffect(() => {
    const em = root.current?.querySelector<HTMLElement>("h1 em");
    const h1 = em?.closest<HTMLElement>("h1");
    if (!em || !h1) return;
    return watchLineSweep(h1, () => [...em.querySelectorAll<HTMLElement>("[style*='--i']")]);
  }, []);

  useGSAP(
    () => {
      const el = root.current;
      const win = el?.querySelector<HTMLElement>("[data-window]");
      if (!el || !win) return;
      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        gsap.fromTo(
          win,
          { rotationX: 24, scale: 0.93, transformPerspective: 1700, transformOrigin: "50% 0%" },
          { rotationX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: win, start: "top 78%", end: "top 22%", scrub: 0.6 } },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className={s.hero} data-header="dark" aria-labelledby="platform-title">
      <div className={s.frame}>
        <span className={s.glow} aria-hidden="true" />
        <span className={s.lines} aria-hidden="true" />
        <span className={s.grain} aria-hidden="true" />

        <div className={`container ${s.copy}`}>
          <nav className={s.crumbs} aria-label="Breadcrumb">
            <ol>
              {h.crumbs.map((c) =>
                c.href ? (
                  <li key={c.label}>
                    <Link href={c.href}>{c.label}</Link>
                  </li>
                ) : (
                  <li key={c.label} aria-current="page">
                    {c.label}
                  </li>
                ),
              )}
            </ol>
          </nav>
          <h1 id="platform-title" className={s.title}>
            {words(h.title, 0)}
            <em className={s.accent}>{words(h.em, n1)}</em>
          </h1>
          <p className={s.intro}>{h.intro}</p>
          <div className={s.actions}>
            <Button href={h.primary?.href ?? "/request-demo/"} cta={h.primary?.label ?? "Request a demo"} ctaLocation={h.location}>
              {h.primary?.label ?? "Request a demo"}
            </Button>
            {h.second && (
              <Button href={h.second.href} cta={h.second.label} ctaLocation={h.location}>
                {h.second.label}
              </Button>
            )}
          </div>
          <ul className={s.highlights} aria-label="Highlights">
            {h.highlights.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>

        <div className={`container ${s.stage}`}>
          {visual ?? (
          <figure className={s.window} data-window aria-label={d.label}>
            <div className={s.bar}>
              <span className={s.dots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <p className={s.name}>
                <span>{d.kind}</span>
                {d.name}
              </p>
              <p className={s.status}>{d.status}</p>
            </div>

            <div className={s.canvas}>
              <svg className={s.wires} viewBox="0 0 1440 410" aria-hidden="true">
                <defs>
                  <linearGradient id="ph-run" x1="0" x2="1">
                    <stop offset="0" stopColor="#5c92ff" stopOpacity="0" />
                    <stop offset="1" stopColor="#dfe9ff" />
                  </linearGradient>
                </defs>
                {SRC_Y.map((y, i) => {
                  const p = `M252 ${y} C 330 ${y} 318 ${MID} ${MACH_X[0]} ${MID}`;
                  return (
                    <g key={y}>
                      <path className={s.wire} d={p} />
                      <path className={s.run} d={p} pathLength={100} style={vars({ "--d": 0.1 + i * 0.16 })} />
                    </g>
                  );
                })}
                {MACH_X.slice(0, 3).map((x, i) => {
                  const p = `M${x + MACH_W} ${MID} H${MACH_X[i + 1]}`;
                  return (
                    <g key={x}>
                      <path className={s.wire} d={p} />
                      <path className={s.run} d={p} pathLength={100} style={vars({ "--d": 1.55 + i * 0.75 })} />
                    </g>
                  );
                })}
                {OUT_Y.map((y, i) => {
                  const p = `M${MACH_X[3] + MACH_W} ${MID} C 1150 ${MID} 1120 ${y} 1188 ${y}`;
                  return (
                    <g key={y}>
                      <path className={s.wire} d={p} />
                      <path className={s.run} d={p} pathLength={100} style={vars({ "--d": 3.8 + i * 0.14 })} />
                    </g>
                  );
                })}
              </svg>

              <div className={s.sources}>
                <p className={s.colTitle}>{d.sourcesTitle}</p>
                <ul>
                  {d.sources.map((name, i) => (
                    <li key={name} className={s.source} style={vars({ "--y": `${SRC_Y[i]}px`, "--d": i * 0.16 })}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        {SRC_ICON[i]}
                      </svg>
                      {name}
                      <i aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              </div>

              <div className={s.machines}>
                <p className={s.colTitle}>{d.machinesTitle}</p>
                <ol>
                  {d.machines.map((name, i) => (
                    <li key={name} className={s.machine} style={vars({ "--x": `${MACH_X[i]}px`, "--d": 1 + i * 0.75 })}>
                      <span className={s.mNo}>M{i + 1}</span>
                      <svg viewBox="0 0 92 70" aria-hidden="true">
                        {MACH_ART[i]}
                      </svg>
                      <span className={s.mName}>{name}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={s.outs}>
                <p className={s.colTitle}>{d.deliveredTitle}</p>
                <ul>
                  {d.delivered.map((name, i) => (
                    <li key={name} className={s.out} style={vars({ "--y": `${OUT_Y[i]}px`, "--d": 4.35 + i * 0.14 })}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        {OUT_ICON[i]}
                      </svg>
                      {name}
                      <span className={s.tick} aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M5 12.500l4.200 4.200L19 7" />
                        </svg>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <figcaption className={s.foot}>
              <span>
                {d.schedule[0]} <b>{d.schedule[1]}</b>
              </span>
              <span className={s.progress} aria-hidden="true">
                <i />
              </span>
              <span>
                {d.last[0]} <b>{d.last[1]}</b> <em>{d.last[2]}</em>
              </span>
            </figcaption>
          </figure>
          )}
        </div>
      </div>
    </section>
  );
}
