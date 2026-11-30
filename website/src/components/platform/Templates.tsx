"use client";

import { useRef, type CSSProperties } from "react";
import Link from "@/components/ui/SiteLink";
import { ArrowIcon, Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { platform } from "@/content/platform";
import { useLive } from "./useLive";
import s from "./Templates.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// Each template's pipeline, as a chain of small steps (how many come in, then the chain).
const SHAPE = [
  [3, 3],
  [2, 3],
  [3, 2],
  [1, 3],
];

function Mini({ shape, i }: { shape: number[]; i: number }) {
  const [inputs, chain] = shape;
  const ys = Array.from({ length: inputs }, (_, k) => 30 + (k - (inputs - 1) / 2) * 19);
  return (
    <svg className={s.mini} viewBox="0 0 220 60" aria-hidden="true">
      {ys.map((y) => (
        <path key={y} className={s.miniWire} d={`M22 ${y}C44 ${y} 40 30 64 30`} />
      ))}
      <path className={s.miniWire} d={`M64 30H${64 + chain * 50}`} />
      <path className={s.miniRun} d={`M22 ${ys[0]}C44 ${ys[0]} 40 30 64 30H${64 + chain * 50}`} pathLength={100} style={vars({ "--i": i })} />
      {ys.map((y) => (
        <rect key={y} className={s.miniIn} x="6" y={y - 7} width="18" height="14" rx="5" />
      ))}
      {Array.from({ length: chain }, (_, k) => (
        <rect key={k} className={k === chain - 1 ? s.miniHot : s.miniStep} x={64 + k * 50} y="15" width="30" height="30" rx="10" />
      ))}
    </svg>
  );
}

/**
 * 08 / Templates: four ready pipelines as large rows. Pointing at one floods it white from
 * the left, and its pipeline starts to run.
 */
export function Templates() {
  const root = useRef<HTMLElement>(null);
  const { templates: c } = platform;
  useLive(root);

  return (
    <section ref={root} id="templates" className={s.section} data-header="dark" data-glow>
      <div className="container">
        <div className={s.head}>
          <div className={s.headText}>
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
          <Reveal delay={0.15} className={s.all}>
            <Button href={c.href} variant="outline" cta="Browse templates" ctaLocation="platform-templates">
              {c.button}
            </Button>
          </Reveal>
        </div>

        <ul className={s.rows}>
          {c.rows.map((row, i) => (
            <li key={row.title} className={s.item} data-io="top 92%" style={vars({ "--i": i })}>
              <Link href={row.href} className={s.row} data-cta={row.title} data-cta-location="platform-templates">
                <span className={s.no}>0{i + 1}</span>
                <div className={s.words}>
                  <h3 className={s.title}>{row.title}</h3>
                  <p className={s.line}>{row.line}</p>
                </div>
                <Mini shape={SHAPE[i]} i={i} />
                <span className={s.tag}>{row.tag}</span>
                <span className={s.arrow} aria-hidden="true">
                  <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
