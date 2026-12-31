"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { ArrowIcon } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { More } from "@/components/ui/More";
import { platform } from "@/content/platform";
import { developer } from "@/content/developer";
import { useLive } from "./useLive";
import s from "./Machines.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
type Key = (typeof platform.machines.tiles)[number]["key"];

// ---------- What each machine does, drawn 260 × 150 ----------
const VIS: Partial<Record<Key, ReactNode>> = {
  extract: (
    <svg viewBox="0 0 260 150" aria-hidden="true">
      {[40, 100, 160, 220].map((x, i) => (
        <g key={x}>
          <path className={s.faint} d={`M${x} 12V44C${x} 70 130 60 130 92`} />
          <path className={s.run} d={`M${x} 12V44C${x} 70 130 60 130 92`} pathLength={100} style={vars({ "--i": i })} />
          <rect className={s.chip} x={x - 14} y="2" width="28" height="20" rx="6" />
        </g>
      ))}
      <rect className={s.coreBox} x="98" y="92" width="64" height="48" rx="14" />
      <path className={s.ink} d="M130 104v20m-9-9 9 9 9-9" />
    </svg>
  ),
  transform: (
    <svg viewBox="0 0 260 150" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} className={s.fix} style={vars({ "--i": i, "--x": [10, -14, 18, -8, 12][i], "--r": [4, -5, 6, -4, 3][i] })}>
          <rect className={i === 2 ? s.bad : s.cell} x="30" y={6 + i * 28} width="54" height="18" rx="7" />
          <rect className={s.cell} x="94" y={6 + i * 28} width="72" height="18" rx="7" />
          <rect className={s.cell} x="176" y={6 + i * 28} width="54" height="18" rx="7" />
        </g>
      ))}
    </svg>
  ),
  integrate: (
    <svg viewBox="0 0 260 150" aria-hidden="true">
      {["M10 30C90 30 90 75 150 75H250", "M10 75H250", "M10 120C90 120 90 75 150 75H250"].map((d, i) => (
        <g key={d}>
          <path className={s.faint} d={d} />
          <path className={s.run} d={d} pathLength={100} style={vars({ "--i": i * 1.4 })} />
        </g>
      ))}
      <circle className={s.halo} cx="150" cy="75" r="26" />
      <circle className={s.coreDot} cx="150" cy="75" r="12" />
    </svg>
  ),
  analyse: (
    <svg viewBox="0 0 260 150" aria-hidden="true">
      <path className={s.faint} d="M16 138H244" />
      {[44, 62, 54, 84, 72, 104, 122].map((h, i) => (
        <rect key={i} className={i === 6 ? s.barHot : s.bar} x={24 + i * 31} y={138 - h} width="18" height={h} rx="6" style={vars({ "--i": i })} />
      ))}
    </svg>
  ),
  predict: (
    <svg viewBox="0 0 260 150" aria-hidden="true">
      <path className={s.cone} d="M150 70 250 14V106z" />
      <path className={s.trend} d="M14 120 44 100 74 110 104 82 130 88 150 70" pathLength={1} />
      <path className={s.ahead} d="M150 70C186 56 214 52 248 48" />
      <circle className={s.coreDot} cx="150" cy="70" r="6" />
      <path className={s.now} d="M150 14V138" />
    </svg>
  ),
};

/**
 * Quantum Machines: a console of five bays, one per kind of machine, joined by a rail. A pulse
 * of data runs along the rail and lights each bay as it passes (pointing at a bay lights it
 * too). Below, the Developer Hub in cobalt: the whole bar is the link, and its terminal types
 * the documentation's own commands (content/developer.ts).
 */
export function Machines() {
  const root = useRef<HTMLElement>(null);
  const { machines: c } = platform;
  const { terminal: t } = developer;
  const bays = c.tiles.filter((tile) => !("href" in tile));
  const hub = c.tiles.find((tile) => "href" in tile);
  useLive(root);

  return (
    <section ref={root} id="machines" className={s.section} data-header="dark">
      <div className="container">
        <div className={s.head}>
          <Reveal>
            <p className="kicker">{c.eyebrow}</p>
          </Reveal>
          <SplitHeading>
            {c.title[0]} <em>{c.title[1]}</em>
          </SplitHeading>
          <Reveal delay={0.1}>
            <p className={s.lead}>{c.lead}</p>
          </Reveal>
        </div>

        <Reveal className={s.console} y={60} rotateX={0}>
          <div className={s.bar} aria-hidden="true">
            <span className={s.lights}>
              <i />
              <i />
              <i />
            </span>
            <span className={s.crumbs}>
              {bays.map((tile, i) => (
                <span key={tile.key}>
                  {i > 0 && <b>→</b>}
                  {tile.kind}
                </span>
              ))}
            </span>
            <span className={s.lights} />
          </div>

          <div className={s.bays} data-io="top 78%">
            <span className={s.rail} aria-hidden="true">
              <span className={s.pulse} />
            </span>
            <ol className={s.list}>
              {bays.map((tile, i) => (
                <li key={tile.key} className={s.bay} data-key={tile.key} style={vars({ "--i": i })}>
                  <span className={s.screen}>{VIS[tile.key]}</span>
                  <span className={s.node} aria-hidden="true" />
                  <span className={s.kind}>
                    <span className={s.no}>0{i + 1}</span>
                    {tile.kind}
                  </span>
                  <h3 className={s.title}>{tile.title}</h3>
                  <p className={s.line}>{tile.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {hub && "href" in hub && (
          <Reveal y={50} rotateX={0}>
            <Link href={hub.href} className={s.hub} data-cta={hub.title} data-cta-location="platform-machines" data-io="top 85%">
              <span className={s.hubCopy}>
                <span className={s.hubKind}>{hub.kind}</span>
                <span className={s.hubTitle}>
                  {hub.title}
                  <span className={s.arrow} aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </span>
                <span className={s.hubLine}>{hub.line}</span>
              </span>
              <span className={s.term} role="img" aria-label={c.termLabel} data-header="light">
                <span className={s.termBar} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <em>{t.title}</em>
                </span>
                <span className={s.termBody} aria-hidden="true">
                  <code style={vars({ "--i": 0 })}>
                    <b>$</b> {t.install}
                  </code>
                  <code style={vars({ "--i": 1 })}>
                    <b>$</b> {t.init}
                  </code>
                  <code className={s.out} style={vars({ "--i": 2 })}>
                    {t.tree
                      .slice(0, 4)
                      .map(([file]) => file)
                      .join("  ")}
                  </code>
                  <code style={vars({ "--i": 3 })}>
                    <b>$</b> {developer.start.steps[2].code[0]}
                    <span className={s.caret} />
                  </code>
                </span>
              </span>
            </Link>
          </Reveal>
        )}

        <Reveal className={s.more} y={30} rotateX={0}>
          <More href={c.href} location="platform-machines">
            {c.link}
          </More>
        </Reveal>
      </div>
    </section>
  );
}
