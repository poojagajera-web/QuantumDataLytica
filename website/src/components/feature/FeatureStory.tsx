"use client";

import { Fragment, useRef, type ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { More } from "@/components/ui/More";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import type { Feature, FeatureSection } from "@/content/features";
import { useLive } from "@/components/platform/useLive";
import s from "./FeatureStory.module.scss";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** A paragraph from the copy; its [text](href) links become real links. */
export function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={m[2]} className={s.inline}>
        {m[1]}
      </Link>,
    );
    last = (m.index ?? 0) + m[0].length;
  }
  parts.push(text.slice(last));
  return <p className={s.para}>{parts}</p>;
}

/** A section's paragraphs and, where it has one, its button. */
export function Body({ sec }: { sec: FeatureSection }) {
  return (
    <>
      {sec.body.map((p) => (
        <Reveal key={p} delay={0.05} y={28} rotateX={0}>
          <Rich text={p} />
        </Reveal>
      ))}
      {sec.link && (
        <Reveal delay={0.1} y={24} rotateX={0} className={s.go}>
          <More href={sec.link.href} location="feature-section">
            {sec.link.label}
          </More>
        </Reveal>
      )}
    </>
  );
}

function Words({ sec, kicker }: { sec: FeatureSection; kicker?: string }) {
  return (
    <div className={s.words}>
      {kicker && (
        <Reveal>
          <p className={`kicker ${s.kickerLight}`}>{kicker}</p>
        </Reveal>
      )}
      <SplitHeading className={s.title}>
        {sec.title[0]} <em>{sec.title[1]}</em>
      </SplitHeading>
      <Body sec={sec} />
    </div>
  );
}

/** Sections a page draws in its own design, by their place on the page (the first section is 0). */
export type OwnSections = Record<number, ReactNode>;

/**
 * A platform feature page's sections: the first on a white stage, then one split row each (the
 * figure on alternate sides). Figures are drawn by the page; this lays them out and marks each
 * `data-in` as it scrolls into view. A page can draw any later section itself (`own`): it takes
 * that place, or follows the last section, inside this root, so it gets the same `data-live` and
 * `data-in` marks.
 */
export function FeatureStory({ f, figs, own = {} }: { f: Feature; figs: readonly ReactNode[]; own?: OwnSections }) {
  const root = useRef<HTMLDivElement>(null);
  const [first] = f.sections;
  const places = Math.max(f.sections.length, ...Object.keys(own).map((i) => Number(i) + 1));
  useLive(root);
  return (
    <div ref={root} className={s.story}>
      <section className={s.first} data-header="dark">
        <div className="container">
          <div className={s.stage} data-header="light">
            <Words sec={first} kicker={f.name} />
            <div className={s.fig} data-io="top 80%">
              {figs[0]}
            </div>
          </div>
        </div>
      </section>

      {Array.from({ length: places - 1 }, (_, n) => n + 1).map((i) => (
        <Fragment key={i}>
          {own[i] ?? (
            <section className={s.row} data-flip={i % 2 === 0 ? "" : undefined} data-header="dark">
              <div className={`container ${s.split}`}>
                <Words sec={f.sections[i]} />
                <div className={s.fig} data-io="top 80%">
                  {figs[i]}
                </div>
              </div>
            </section>
          )}
        </Fragment>
      ))}
    </div>
  );
}
