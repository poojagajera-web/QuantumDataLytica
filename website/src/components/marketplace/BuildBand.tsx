"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { useLive } from "@/components/platform/useLive";
import { DevTerminal } from "@/components/developer/DevTerminal";
import { marketPage } from "@/content/marketplacePage";
import s from "./BuildBand.module.scss";

/**
 * The Marketplace page's last band: when the machine you need isn't there, build it. The
 * Developer Hub's terminal (it plays once it scrolls into view) beside the words.
 */
export function BuildBand() {
  const root = useRef<HTMLElement>(null);
  const T = marketPage.build;
  useLive(root);

  return (
    <section ref={root} id="build" className={s.section} data-header="dark" aria-labelledby="build-title">
      <div className="container">
        <div className={s.band}>
          <span className={s.glow} aria-hidden="true" />
          <div className={s.copy}>
            <p className="kicker">{T.eyebrow}</p>
            <h2 id="build-title" className={s.title}>
              {T.title[0]}
              <br />
              {T.title[1]} <em>{T.em}</em>
            </h2>
            <p className={s.lead}>{T.lead}</p>
            <div className={s.list}>
              <p>{T.listTitle}</p>
              <ul>
                {T.list.map((x) => (
                  <li key={x}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                    </svg>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <Button href={T.primary.href} cta={T.primary.label} ctaLocation="marketplace-build">
              {T.primary.label}
            </Button>
          </div>
          <div className={s.term}>
            <DevTerminal />
          </div>
        </div>
      </div>
    </section>
  );
}
