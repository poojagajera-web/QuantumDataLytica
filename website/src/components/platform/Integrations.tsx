"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { ArrowIcon } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { More } from "@/components/ui/More";
import { platform } from "@/content/platform";
import { useLive } from "./useLive";
import s from "./Integrations.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
type Key = (typeof platform.integrations.items)[number]["key"];

const ICON: Record<Key, ReactNode> = {
  db: <path d="M12 9.500c4.100 0 7.500-1.300 7.500-3s-3.400-3-7.500-3-7.500 1.300-7.500 3 3.400 3 7.500 3ZM4.500 6.500v11c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3v-11M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3" />,
  saas: <path d="M4 4.500h7v7H4zM13.500 4.500H20v7h-6.500zM4 14h7v6H4zM13.500 14H20v6h-6.500z" />,
  cloud: <path d="M7.500 18.500h9.500a4 4 0 0 0 .600-7.950 5.500 5.500 0 0 0-10.700-.950A4.500 4.500 0 0 0 7.500 18.500zM12 12v4.500m-2-2 2 2 2-2" />,
  api: <path d="M9 8 5 12l4 4M15 8l4 4-4 4M13.200 5.500l-2.400 13" />,
  files: <path d="M4 4h16v16H4zM4 9.500h16M4 15h16M10 4v16" />,
};

// The drawing at the foot of an open door, 340 × 190.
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
  files: (
    <>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((k) => <rect key={`${r}${k}`} className={r === 0 ? s.cellHead : k === 2 && r === 2 ? s.cellHot : s.cell} x={18 + k * 78} y={18 + r * 40} width="70" height="32" rx="9" style={vars({ "--i": r + k })} />),
      )}
    </>
  ),
};

/**
 * 07 / Integrations: five doors. One stands open; pointing at another (or focusing it) opens
 * that one. Each is a link. Stacked and all open on phones.
 */
export function Integrations() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);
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
        <ul className={s.doors} data-io="top 80%">
          {c.items.map((item, i) => (
            <li key={item.key} className={s.door} data-open={open === i || undefined} style={vars({ "--i": i })} onPointerEnter={() => setOpen(i)} onFocus={() => setOpen(i)}>
              <Link href={item.href} className={s.link} data-cta={item.title} data-cta-location="platform-integrations">
                <span className={s.no}>0{i + 1}</span>
                <span className={s.icon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">{ICON[item.key]}</svg>
                </span>
                <svg className={s.art} viewBox="0 0 340 190" aria-hidden="true">
                  {ART[item.key]}
                </svg>
                <div className={s.words}>
                  <h3 className={s.title}>{item.title}</h3>
                  <p className={s.line}>{item.line}</p>
                </div>
                <span className={s.arrow} aria-hidden="true">
                  <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.more}>
          <More href={c.href} location="platform-integrations">
            {c.link}
          </More>
        </div>
      </div>
    </section>
  );
}
