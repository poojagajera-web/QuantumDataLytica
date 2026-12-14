"use client";

import { useRef } from "react";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { More } from "@/components/ui/More";
import { platform } from "@/content/platform";
import { useLive } from "./useLive";
import { PortalShot } from "./PortalShot";
import s from "./Designer.module.scss";

/**
 * 03 / Workflow Designer: the promise on the left, the real portal on the right: the workflow
 * "beta-slack-hubsports" as the portal shows it, drawn in code from the user's screenshot
 * (PortalShot, 2026-12-11; it replaced the illustrated, draggable canvas).
 */
type DesignerCopy = { eyebrow: string; kicker: string; title: readonly [string, string]; body: readonly string[] };

/** (The Workflow Designer page passes its own words: paragraphs, no bullets or link.) */
export function Designer({ copy }: { copy?: DesignerCopy } = {}) {
  const root = useRef<HTMLElement>(null);
  const { designer: base } = platform;
  const c = { ...base, ...(copy ?? {}) };
  const body: readonly string[] = copy ? copy.body : [base.body];
  useLive(root);

  return (
    <section ref={root} id="designer" className={s.designer} data-header="dark">
      <div className={`container ${s.wrap}`}>
        <div className={s.stage}>
          <div className={s.copy}>
            <Reveal>
              <p className={`kicker ${s.kicker}`}>{c.eyebrow}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className={s.small}>{c.kicker}</p>
            </Reveal>
            <SplitHeading className={s.title}>
              {c.title[0]} <em>{c.title[1]}</em>
            </SplitHeading>
            {body.map((p, i) => (
              <Reveal key={i} delay={0.1}>
                <p className={s.body}>{p}</p>
              </Reveal>
            ))}
            {!copy && (
              <>
                <Reveal as="ul" className={s.bullets} stagger={0.08} y={30} rotateX={0}>
                  {base.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </Reveal>
                <Reveal delay={0.1} y={30} rotateX={0}>
                  <More href={base.href} location="platform-designer">
                    {base.link}
                  </More>
                </Reveal>
              </>
            )}
          </div>

          <PortalShot io="top 78%" />
        </div>
      </div>
    </section>
  );
}
