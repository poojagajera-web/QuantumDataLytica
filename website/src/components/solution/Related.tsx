import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import s from "./Related.module.scss";

export type RelatedCard = {
  label: string;
  href: string;
  kind: string;
  icon: IconName;
  text: string;
};

const GO: Record<string, string> = {
  Template: "View the template",
  "Case study": "Read the case study",
  Platform: "Explore the feature",
  Industry: "Explore the industry",
};

/** The page's "Explore …" list: its related pages as cards (or as rows), each a link. */
export function Related({
  title,
  intro,
  cards,
  location,
  variant = "cards",
}: {
  title: readonly [string, string];
  intro: string;
  cards: readonly RelatedCard[];
  location: string;
  variant?: "cards" | "list";
}) {
  if (variant === "list") {
    return (
      <section className={s.related} data-header="dark" data-location={location}>
        <div className={`container ${s.listWrap}`}>
          <div className={s.listHead}>
            <SplitHeading className={s.title}>
              {title[0]} <em>{title[1]}</em>
            </SplitHeading>
            <Reveal delay={0.08} y={28} rotateX={0}>
              <p className={s.listIntro}>{intro}</p>
            </Reveal>
          </div>
          <Reveal className={s.list} stagger={0.07} y={30} rotateX={0}>
            {cards.map((c) => (
              <div key={c.href}>
                <Link href={c.href} className={s.row}>
                  <span className={s.icon}>
                    <Icon name={c.icon} />
                  </span>
                  <span className={s.rowText}>
                    <span className={s.kind} data-kind={c.kind}>
                      {c.kind}
                    </span>
                    <b>{c.label}</b>
                    <span>{c.text}</span>
                  </span>
                  <span className={s.rowGo}>
                    {GO[c.kind] ?? "Read more"}
                    <i>
                      <Icon name="arrow" />
                    </i>
                  </span>
                </Link>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    );
  }
  return (
    <section className={s.related} data-header="dark" data-location={location}>
      <div className="container">
        <div className={s.head}>
          <SplitHeading className={s.title}>
            {title[0]} <em>{title[1]}</em>
          </SplitHeading>
          <Reveal delay={0.08} y={28} rotateX={0}>
            <p className={s.intro}>{intro}</p>
          </Reveal>
        </div>
        <div style={v({ "--cols": cards.length === 4 ? 4 : cards.length === 2 ? 2 : 3 })}>
          <Reveal className={s.grid} stagger={0.07} y={40} rotateX={0}>
            {cards.map((c) => (
              <div key={c.href}>
                <Link href={c.href} className={s.card}>
                  <span className={s.top}>
                    <span className={s.icon}>
                      <Icon name={c.icon} />
                    </span>
                    <span className={s.kind} data-kind={c.kind}>
                      {c.kind}
                    </span>
                  </span>
                  <span className={s.text}>
                    <b>{c.label}</b>
                    <span>{c.text}</span>
                  </span>
                  <span className={s.go}>
                    {GO[c.kind] ?? "Read more"}
                    <i>
                      <Icon name="arrow" />
                    </i>
                  </span>
                </Link>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
