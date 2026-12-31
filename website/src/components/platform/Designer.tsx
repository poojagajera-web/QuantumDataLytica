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
export function Designer() {
  const root = useRef<HTMLElement>(null);
  const { designer: c } = platform;
  useLive(root);

  return (
    <section ref={root} id="designer" className={s.designer} data-header="dark">
      <div className={`container ${s.wrap}`}>
        <div className={s.stage} data-header="light">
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
            <Reveal delay={0.1}>
              <p className={s.body}>{c.body}</p>
            </Reveal>
            <Reveal as="ul" className={s.bullets} stagger={0.08} y={30} rotateX={0}>
              {c.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </Reveal>
            <Reveal delay={0.1} y={30} rotateX={0}>
              <More href={c.href} location="platform-designer">
                {c.link}
              </More>
            </Reveal>
          </div>

          <PortalShot io="top 78%" />
        </div>
      </div>
    </section>
  );
}
