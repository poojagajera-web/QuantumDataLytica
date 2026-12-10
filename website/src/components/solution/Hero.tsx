import type { ReactNode } from "react";
import { SOLUTIONS, type SolutionSlug } from "@/content/solutions";
import { Actions, Crumbs, Note, Pills } from "./parts";
import s from "./Hero.module.scss";

/**
 * The opening every Solutions page shares (the user, 2026-12-10: the hero sections of all the
 * Solutions pages the same). One framed dark stage: the words, the two actions and the highlights
 * on the left, the page's own picture on the right in a box of one size, its note beneath. Only
 * the words and the picture change from page to page; the sections below stay each page's own.
 */
export function SolutionHero({
  slug,
  visual,
  label,
  note,
  className,
  pills = true,
}: {
  slug: SolutionSlug;
  visual: ReactNode;
  /** What the picture shows, when it is one picture (leave out when it holds links). */
  label?: string;
  /** The illustration's note ("Illustration: …"). */
  note?: string;
  /** The page's scope class, for its accent colours. */
  className?: string;
  /** The highlights row (the hub shows its highlights in the picture instead). */
  pills?: boolean;
}) {
  const p = SOLUTIONS[slug];
  const key = slug === "hub" ? "solutions" : slug;
  const id = `${key}-title`;
  return (
    <section className={[s.hero, className].filter(Boolean).join(" ")} data-header="dark" aria-labelledby={id}>
      <div className={s.frame}>
        <span className={s.dots} aria-hidden="true" />
        <div className={`container ${s.grid}`}>
          <div className={s.copy}>
            <Crumbs name={slug === "hub" ? undefined : p.name} />
            <h1 id={id} className={s.title}>
              {p.hero.title} <em>{p.hero.em}</em>
            </h1>
            <p className={s.intro}>{p.hero.intro}</p>
            <Actions location={`${key}-hero`} />
            {pills && <Pills items={p.hero.highlights} />}
          </div>
          <div className={s.visual}>
            <div className={s.stage} role={label ? "img" : undefined} aria-label={label}>
              {visual}
            </div>
            {note && <Note>{note}</Note>}
          </div>
        </div>
      </div>
    </section>
  );
}
