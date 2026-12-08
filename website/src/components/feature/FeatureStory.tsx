"use client";

import { useRef, type ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import type { Feature } from "@/content/features";
import { useLive } from "@/components/platform/useLive";
import s from "./FeatureStory.module.scss";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** A paragraph from the copy; its [text](href) links become real links. */
function Rich({ text }: { text: string }) {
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

type Section = Feature["sections"][number];

function Words({ sec, kicker, light }: { sec: Section; kicker?: string; light?: boolean }) {
  return (
    <div className={s.words}>
      {kicker && (
        <Reveal>
          <p className={`kicker ${light ? s.kickerLight : ""}`}>{kicker}</p>
        </Reveal>
      )}
      <SplitHeading className={s.title}>
        {sec.title[0]} <em>{sec.title[1]}</em>
      </SplitHeading>
      {sec.body.map((p) => (
        <Reveal key={p} delay={0.05} y={28} rotateX={0}>
          <Rich text={p} />
        </Reveal>
      ))}
    </div>
  );
}

/**
 * A platform feature page's five sections, each with its figure: the first on a white stage,
 * then two split rows (the figure on alternate sides), one wide section (the words above a
 * full-width figure), and the last beside a figure of what to bring. Figures are drawn by the
 * page; this lays them out and marks each `data-in` as it scrolls into view.
 */
export function FeatureStory({ f, figs }: { f: Feature; figs: readonly ReactNode[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [a, b, c, d, e] = f.sections;
  useLive(root);
  return (
    <div ref={root} className={s.story}>
      <section className={s.first} data-header="dark">
        <div className="container">
          <div className={s.stage}>
            <Words sec={a} kicker={f.name} light />
            <div className={s.fig} data-io="top 80%">
              {figs[0]}
            </div>
          </div>
        </div>
      </section>

      {[b, c].map((sec, i) => (
        <section key={sec.title[0]} className={s.row} data-flip={i === 1 ? "" : undefined} data-header="dark">
          <div className={`container ${s.split}`}>
            <Words sec={sec} />
            <div className={s.fig} data-io="top 80%">
              {figs[i + 1]}
            </div>
          </div>
        </section>
      ))}

      <section className={s.wide} data-header="dark">
        <div className="container">
          <div className={s.head}>
            <SplitHeading className={s.title}>
              {d.title[0]} <em>{d.title[1]}</em>
            </SplitHeading>
            <div className={s.headBody}>
              {d.body.map((p) => (
                <Reveal key={p} delay={0.08} y={28} rotateX={0}>
                  <Rich text={p} />
                </Reveal>
              ))}
            </div>
          </div>
          <div className={s.fig} data-io="top 82%">
            {figs[3]}
          </div>
        </div>
      </section>

      <section className={`${s.row} ${s.last}`} data-header="dark">
        <div className={`container ${s.split}`}>
          <Words sec={e} />
          <div className={s.fig} data-io="top 80%">
            {figs[4]}
          </div>
        </div>
      </section>
    </div>
  );
}
