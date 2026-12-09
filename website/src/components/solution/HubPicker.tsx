"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/ui/SiteLink";
import { Icon, type IconName } from "@/components/feature/icons";
import s from "./Hub.module.scss";

export type Pick = { icon: IconName; name: string; href: string; job: string; verb: string; steps: readonly (readonly [IconName, string])[] };

/**
 * The hub's industry picker: six tabs, and beside them the chosen industry's starting job drawn
 * as a small example workflow. It moves on by itself every few seconds until someone chooses.
 */
export function HubPicker({ items }: { items: readonly Pick[] }) {
  const [i, setI] = useState(0);
  const held = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const r = root.current?.getBoundingClientRect();
      if (held.current || !r || r.bottom < 0 || r.top > innerHeight) return;
      setI((n) => (n + 1) % items.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [items.length]);

  const p = items[i];
  return (
    <div ref={root} className={s.picker}>
      <div className={s.tabs} role="tablist" aria-label="Industries">
        {items.map((it, n) => (
          <button
            key={it.name}
            type="button"
            role="tab"
            id={`hub-tab-${n}`}
            aria-selected={n === i}
            aria-controls="hub-panel"
            className={s.tab}
            onClick={() => {
              held.current = true;
              setI(n);
            }}
          >
            <span className={s.tabIcon}>
              <Icon name={it.icon} />
            </span>
            {it.name}
            <span className={s.tabVerb}>{it.verb}</span>
          </button>
        ))}
      </div>
      <div id="hub-panel" role="tabpanel" aria-labelledby={`hub-tab-${i}`} className={s.panel} key={p.name}>
        <p className={s.panelKicker}>Starts with</p>
        <p className={s.panelJob}>{p.job}</p>
        <div
          className={s.panelFlow}
          aria-label={`Illustration: an example ${p.name.toLowerCase()} workflow, ${p.steps.map((x) => x[1].toLowerCase()).join(", then ")}.`}
          role="img"
        >
          {p.steps.map(([icon, t], n) => (
            <span key={t} className={s.pStep} style={{ animationDelay: `${n * 0.12}s` }}>
              <span className={s.pIcon}>
                <Icon name={icon} />
              </span>
              {t}
            </span>
          ))}
        </div>
        <Link href={p.href} className={s.panelGo}>
          Explore {p.name}
          <Icon name="arrow" />
        </Link>
        <span className={s.progress} data-held={held.current ? "" : undefined} />
      </div>
    </div>
  );
}
