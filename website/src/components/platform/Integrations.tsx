"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { ArrowIcon } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { More } from "@/components/ui/More";
import { platform } from "@/content/platform";
import { useLive } from "./useLive";
import s from "./Integrations.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
type Item = (typeof platform.integrations.items)[number];
type Key = Item["key"];

const ICON: Record<Key, ReactNode> = {
  db: <path d="M12 9.500c4.100 0 7.500-1.300 7.500-3s-3.400-3-7.500-3-7.500 1.300-7.500 3 3.400 3 7.500 3ZM4.500 6.500v11c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3v-11M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3" />,
  saas: <path d="M4 4.500h7v7H4zM13.500 4.500H20v7h-6.500zM4 14h7v6H4zM13.500 14H20v6h-6.500z" />,
  cloud: <path d="M7.500 18.500h9.500a4 4 0 0 0 .600-7.950 5.500 5.500 0 0 0-10.700-.950A4.500 4.500 0 0 0 7.500 18.500zM12 12v4.500m-2-2 2 2 2-2" />,
  api: <path d="M9 8 5 12l4 4M15 8l4 4-4 4M13.200 5.500l-2.400 13" />,
  files: <path d="M4 4h16v16H4zM4 9.500h16M4 15h16M10 4v16" />,
};

// A drawing in each box's corner, 340 × 190.
const ART: Record<Key, ReactNode> = {
  db: (
    <>
      {[0, 1, 2].map((i) => (
        <path key={i} className={s.disc} d={`M50 ${58 + i * 42}c0 12 54 22 120 22s120-10 120-22v22c0 12-54 22-120 22s-120-10-120-22z`} style={vars({ "--i": i })} />
      ))}
      <ellipse className={s.lid} cx="170" cy="50" rx="120" ry="22" />
    </>
  ),
  saas: (
    <>
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} className={i === 6 ? s.appHot : s.appTile} x={16 + (i % 5) * 64} y={26 + Math.floor(i / 5) * 72} width="52" height="60" rx="16" style={vars({ "--i": i })} />
      ))}
    </>
  ),
  cloud: (
    <>
      <path className={s.cloud} d="M92 150h150a52 52 0 0 0 8-103.500A74 74 0 0 0 108 34 58 58 0 0 0 92 150z" />
      <path className={s.up} d="M140 122V72m-18 18 18-18 18 18M204 78v50m-18-18 18 18 18-18" />
    </>
  ),
  api: (
    <>
      <path className={s.brace} d="M92 24c-34 0-26 34-26 48 0 18-18 22-26 22 8 0 26 4 26 22 0 14-8 48 26 48M248 24c34 0 26 34 26 48 0 18 18 22 26 22-8 0-26 4-26 22 0 14 8 48-26 48" />
      {[0, 1, 2].map((i) => (
        <path key={i} className={s.call} d={`M112 ${62 + i * 32}H228`} pathLength={100} style={vars({ "--i": i })} />
      ))}
    </>
  ),
  // Files: a sheet comes in untidy; one row is out of line and one cell is wrong, then it's put right.
  files: (
    <>
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r} className={r === 2 ? s.rowFix : undefined} style={vars({ "--i": r })}>
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} className={r === 0 ? s.cellHead : r === 2 && k === 1 ? s.cellBad : s.cell} x={10 + k * 82} y={8 + r * 36} width={k === 0 ? 70 : 74} height="26" rx="8" />
          ))}
        </g>
      ))}
    </>
  ),
};

// Each box's wire, in percent of the hub's box (which reaches into the gaps, to the boxes' edges):
// in from the left, out to the right and down.
const WIRES: { key: Key; d: string; out?: boolean }[] = [
  { key: "db", d: "M0 24C24 24 26 50 50 50" },
  { key: "cloud", d: "M0 74C24 74 26 50 50 50" },
  { key: "saas", d: "M100 24C76 24 74 50 50 50", out: true },
  { key: "api", d: "M100 74C76 74 74 50 50 50", out: true },
  { key: "files", d: "M50 50V100" },
];

function Card({ item, title }: { item: Item; title: string }) {
  return (
    <Link href={item.href} className={s.card} data-key={item.key} data-cta={item.title} data-cta-location="platform-integrations">
      {/* The icon and the name on one line (user, 2026-12-14: the stage in one screen). */}
      <span className={s.top}>
        <span className={s.icon} aria-hidden="true">
          <svg viewBox="0 0 24 24">{ICON[item.key]}</svg>
        </span>
        <h3 className={s.title}>{item.title}</h3>
        <span className={s.arrow} aria-hidden="true">
          <ArrowIcon />
        </span>
      </span>
      <svg className={s.art} viewBox="0 0 340 190" aria-hidden="true">
        {ART[item.key]}
      </svg>
      <span className={s.line}>{item.line}</span>
      <span className={s.machines}>
        <span className={s.mTitle}>{title}</span>
        <span className={s.chips}>
          {item.machines.map((m) => (
            <span key={m} className={s.chip}>
              <i aria-hidden="true">{m[0]}</i>
              {m}
            </span>
          ))}
        </span>
      </span>
    </Link>
  );
}

/**
 * Integrations: the five kinds of system round QuantumDataLytica, on a white stage. Four boxes
 * sit either side of the hub and the fifth runs under it; wires carry data between them (in from
 * the left, out to the right and down). Each box says what it connects, lists machines on the
 * marketplace for it, and is the link. Pointing at a box lights its wire.
 */
export function Integrations() {
  const root = useRef<HTMLElement>(null);
  const { integrations: c } = platform;
  useLive(root);

  return (
    <section ref={root} id="integrations" className={s.section} data-header="dark">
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
      </div>

      <div className={`container ${s.wrap}`}>
        <Reveal className={s.stage} y={60} rotateX={0}>
          <div className={s.grid} data-io="top 80%">
            {c.items.map((item) => (
              <Card key={item.key} item={item} title={c.machinesTitle} />
            ))}

            <div className={s.hub} aria-hidden="true">
              <svg className={s.wires} viewBox="0 0 100 100" preserveAspectRatio="none">
                {WIRES.map((w) => (
                  <g key={w.key} data-to={w.key}>
                    <path className={s.wire} d={w.d} />
                    <path className={s.flow} d={w.d} pathLength={100} data-out={w.out || undefined} />
                  </g>
                ))}
              </svg>
              {WIRES.map((w) => (
                <span key={w.key} className={s.port} data-to={w.key} />
              ))}
              <span className={s.rings}>
                <i />
                <i />
                <i />
              </span>
              <span className={s.core}>
                <img src="/brand/chart-mark.svg" alt="" width={128} height={77} />
              </span>
              <span className={s.hubLabel}>{c.hubLabel}</span>
            </div>
          </div>
        </Reveal>
        <div className={s.more}>
          <More href={c.href} location="platform-integrations">
            {c.link}
          </More>
        </div>
      </div>
    </section>
  );
}
