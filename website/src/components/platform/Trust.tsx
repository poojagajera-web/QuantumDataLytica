"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { More } from "@/components/ui/More";
import { platform } from "@/content/platform";
import { useLive } from "./useLive";
import s from "./Trust.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
type Key = (typeof platform.trust.rows)[number]["key"];

const ICON: Record<Key, ReactNode> = {
  lock: <path d="M6 11h12v9.500H6zM8.500 11V7.500a3.500 3.500 0 0 1 7 0V11M12 14.500v2.500" />,
  key: <path d="M9 10.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM3 20c.600-3.400 3-5.500 6-5.500M16 13.500a2.750 2.750 0 1 0 0 5.500 2.750 2.750 0 0 0 0-5.500ZM18 14.500l3.500-3.500m-2 .500 1.500 1.500" />,
  trail: <path d="M6 4.500h12M6 12h12M6 19.500h7M3 4.500h.100M3 12h.100M3 19.500h.100M16.500 19.500l1.800 1.800 3.200-3.600" />,
  shield: <path d="M12 3 5 5.800v5.400c0 4.400 2.900 7.900 7 9.800 4.100-1.900 7-5.400 7-9.800V5.800zM9 12l2.200 2.200 4-4.200" />,
};

// A day of compute: cost stands only where something runs (a fixed pattern).
const USE = Array.from({ length: 40 }, (_, i) => {
  const on = (i > 3 && i < 8) || (i > 13 && i < 16) || (i > 19 && i < 27) || (i > 31 && i < 35);
  return on ? 30 + ((i * 23) % 67) : 0;
});

/**
 * 11 / Security & pricing: what protects the data, as four rows on black; and the pricing
 * card, white, its chart standing only where something ran.
 */
export function Trust() {
  const root = useRef<HTMLElement>(null);
  const { trust: c } = platform;
  useLive(root);

  return (
    <section ref={root} id="trust" className={s.section} data-header="dark">
      <div className={`container ${s.grid}`}>
        <div className={s.left}>
          <Reveal>
            <p className="kicker">{c.eyebrow}</p>
          </Reveal>
          <SplitHeading>
            {c.title[0]} <br />
            <em>{c.title[1]}</em>
          </SplitHeading>
          <dl className={s.rows} data-io="top 84%">
            {c.rows.map((row, i) => (
              <div key={row.key} className={s.row} style={vars({ "--i": i })}>
                <span className={s.icon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">{ICON[row.key]}</svg>
                </span>
                <dt>{row.title}</dt>
                <dd>{row.line}</dd>
              </div>
            ))}
          </dl>
          <Reveal y={30} rotateX={0}>
            <More href={c.href} location="platform-trust">
              {c.link}
            </More>
          </Reveal>
        </div>

        <div className={s.price} data-io="top 78%">
          <p className={s.priceKick}>{c.pricing.kicker}</p>
          <h3 className={s.priceTitle}>
            {c.pricing.title[0]} <em>{c.pricing.title[1]}</em>
          </h3>
          <p className={s.priceBody}>{c.pricing.body}</p>
          <div className={s.use} aria-hidden="true">
            {USE.map((h, i) => (
              <i key={i} data-off={h === 0 || undefined} style={vars({ "--h": `${h || 5}%`, "--i": i })} />
            ))}
          </div>
          <Button href={c.pricing.href} variant="dark" cta="See pricing" ctaLocation="platform-pricing" className={s.priceBtn}>
            {c.pricing.button}
          </Button>
        </div>
      </div>
    </section>
  );
}
