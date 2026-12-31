import type { ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { More } from "@/components/ui/More";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { DENTAL_MACHINES, HOTEL_MACHINES, SOLUTIONS, STORIES, type SolutionSlug } from "@/content/solutions";
import { Body, Note, Title } from "./parts";
import { SolutionHero } from "./Hero";
import { AnyPic, FlowPic, LedgerPic, PulsePic, RatesPic, StockPic, TermPic } from "./HubPics";
import s from "./Hub.module.scss";

// The Solutions hub: an orbit of the six industries round the platform, the six industries as
// cards (what the job is, what it reads, and what the site can really show for it), and the one
// approved customer result with its case study.

const p = SOLUTIONS.hub;

type Card = {
  slug: Exclude<SolutionSlug, "hub">;
  icon: IconName;
  /** The industry page's own accent. */
  accent: string;
  say: string;
  reads: readonly string[];
  /** What there is already: machines, stories, or an example only. */
  has: string;
  pic: ReactNode;
};

const CARDS: Card[] = [
  {
    slug: "hospitality",
    icon: "pin",
    accent: "255 192 102",
    say: "Compare your room rates with nearby hotels, and score what guests write about you.",
    reads: ["Booking.com", "Expedia", "STAAH", "SiteMinder"],
    has: `${HOTEL_MACHINES} ready-made machines and 3 customer stories`,
    pic: <RatesPic />,
  },
  {
    slug: "healthcare",
    icon: "pulse",
    accent: "127 176 255",
    say: "Bring trial data together for review, and check dental insurance before the visit.",
    reads: ["Trial forms", "Delta Dental", "Cigna"],
    has: `${DENTAL_MACHINES} dental machines and a customer story`,
    pic: <PulsePic />,
  },
  {
    slug: "retail",
    icon: "table",
    accent: "94 234 212",
    say: "One stock and sales report for every store and the online shop.",
    reads: ["Shopify", "WooCommerce", "Point of sale"],
    has: "4 shop machines and a customer story",
    pic: <StockPic />,
  },
  {
    slug: "financial-services",
    icon: "trend",
    accent: "167 139 250",
    say: "One review pack from every branch's files, and invoices created and sent for you.",
    reads: ["CSV and Excel", "Google Sheets", "Gmail"],
    has: "3 ready-made machines",
    pic: <LedgerPic />,
  },
  {
    slug: "education",
    icon: "users",
    accent: "255 141 120",
    say: "The weekly attendance report, built from the lists you already export.",
    reads: ["CSV and Excel", "Google Sheets"],
    has: "An example with 3 ready-made machines",
    pic: <TermPic />,
  },
  {
    slug: "manufacturing",
    icon: "machine",
    accent: "125 211 252",
    say: "Every site's production in one report, in the same units.",
    reads: ["CSV and Excel", "SQL databases"],
    has: "An example with 5 ready-made machines",
    pic: <FlowPic />,
  },
];

export function HubPage() {
  const [s1, s2] = p.sections;
  return (
    <>
      {/* The shared opening, with the six industries circling the platform in the picture box
          (they are the highlights, as links, so the row of highlights is left out). */}
      <SolutionHero
        slug="hub"
        pills={false}
        visual={
          <div className={s.orbit}>
            <span className={s.ringA} aria-hidden="true" />
            <span className={s.ringB} aria-hidden="true" />
            <span className={s.core} aria-hidden="true">
              <img src="/brand/chart-mark.svg" alt="" width={128} height={77} />
            </span>
            <ul className={s.spin} aria-label="Highlights">
              {CARDS.map((it, i) => (
                <li key={it.slug} style={v({ "--a": `${i * 60 - 90}deg` })}>
                  <Link href={SOLUTIONS[it.slug].href} className={s.planet}>
                    <span className={s.planetIcon}>
                      <Icon name={it.icon} />
                    </span>
                    {p.hero.highlights[i]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {/* The six industries, all in view at once, and a way on for everyone else. */}
      <section className={s.industries} data-header="dark" data-location="solutions-industries">
        <div className="container">
          <div className={s.head}>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <Reveal className={s.cards} stagger={0.06} y={40} rotateX={0}>
            {CARDS.map((c) => (
              <div key={c.slug} data-wide={c.slug === "hospitality" ? "" : undefined}>
                <Link href={SOLUTIONS[c.slug].href} className={s.card} style={v({ "--c": c.accent })}>
                  {c.pic}
                  <span className={s.cardText}>
                    <span className={s.cardHead}>
                      <span className={s.cardIcon}>
                        <Icon name={c.icon} />
                      </span>
                      <h3>{SOLUTIONS[c.slug].name}</h3>
                      <span className={s.cardGo}>
                        <Icon name="arrow" />
                      </span>
                    </span>
                    <span className={s.say}>{c.say}</span>
                    <span className={s.reads}>
                      {c.reads.map((x) => (
                        <i key={x}>{x}</i>
                      ))}
                    </span>
                    <span className={s.has}>{c.has}</span>
                  </span>
                </Link>
              </div>
            ))}
            <div>
              <Link href="/platform/data-integration/" className={s.card} data-any="" style={v({ "--c": "160 168 184" })}>
                <AnyPic />
                <span className={s.cardText}>
                  <span className={s.cardHead}>
                    <span className={s.cardIcon}>
                      <Icon name="plus" />
                    </span>
                    <h3>Another industry</h3>
                    <span className={s.cardGo}>
                      <Icon name="arrow" />
                    </span>
                  </span>
                  <span className={s.say}>If your team repeats a data job, it can be a workflow. A file, a database or an app is enough to start.</span>
                  <span className={s.has}>See what you can connect</span>
                </span>
              </Link>
            </div>
          </Reveal>
          <div className={s.note}>
            <Note>Illustration: the figures in the small pictures are made up</Note>
          </div>
        </div>
      </section>

      {/* The one approved customer result, once, with the way to its case study. */}
      <section className={s.proofSec} data-header="dark" data-location="solutions-proof">
        <div className="container">
          <Reveal y={40} rotateX={0}>
            <div className={s.band} data-header="light">
              <h2 className={s.bandTitle}>
                <span className={s.bandNum}>72%</span>{" "}
                <span className={s.bandWords}>
                  {s2.title[0]} <em>{s2.title[1]}</em>
                </span>
              </h2>
              <div className={s.bandCopy}>
                <span className={s.bandLogo}>
                  <img src="/brand/apps/switchboard.svg" alt="Hotel Switchboard" width={352} height={54} />
                </span>
                <p>{s2.body[0]}</p>
                <More href={STORIES.switchboard} location="solutions-proof" size="sm">
                  Read the case study
                </More>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
