import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { Actions, Body, Crumbs, Eyebrow, Title } from "./parts";
import { HubPicker, type Pick } from "./HubPicker";
import s from "./Hub.module.scss";

// The Solutions hub (SEO/03 Solutions/00 Overview): an orbit of the six industries round the
// platform, the decision chain worked backward, an industry picker, the one approved customer
// result on a light band, the four discovery questions, and an index of the industry pages.

const p = SOLUTIONS.hub;

const PICKS: Pick[] = [
  {
    icon: "pin",
    name: "Hospitality",
    href: "/solutions/hospitality/",
    job: "Rate intelligence and guest sentiment",
    verb: "Explore",
    steps: [
      ["globe", "Competitor rates"],
      ["score", "Score reviews"],
      ["report", "Portfolio report"],
    ],
  },
  {
    icon: "pulse",
    name: "Healthcare",
    href: "/solutions/healthcare/",
    job: "Clinical data preparation",
    verb: "Start",
    steps: [
      ["file", "Trial data"],
      ["transform", "Prepare"],
      ["table", "Ready for review"],
    ],
  },
  {
    icon: "table",
    name: "Retail & E-commerce",
    href: "/solutions/retail/",
    job: "Stock and sales reporting",
    verb: "Map",
    steps: [
      ["sheet", "Stock exports"],
      ["transform", "Align IDs"],
      ["report", "Stock review"],
    ],
  },
  {
    icon: "trend",
    name: "Financial Services",
    href: "/solutions/financial-services/",
    job: "Data preparation for risk review",
    verb: "Define",
    steps: [
      ["file", "Source files"],
      ["transform", "Standardize"],
      ["user", "Analyst review"],
    ],
  },
  {
    icon: "users",
    name: "Education",
    href: "/solutions/education/",
    job: "Reporting processes to assess with your team",
    verb: "Assess",
    steps: [
      ["sheet", "Attendance files"],
      ["integrate", "Agreed rules"],
      ["report", "Operational report"],
    ],
  },
  {
    icon: "machine",
    name: "Manufacturing",
    href: "/solutions/manufacturing/",
    job: "Reporting processes to assess with your team",
    verb: "Assess",
    steps: [
      ["file", "Production exports"],
      ["integrate", "Site and period"],
      ["report", "Production report"],
    ],
  },
];

const CHAIN: [IconName, string, string][] = [
  ["db", "Source systems", "Where it starts"],
  ["transform", "Preparation rules", "How it changes"],
  ["report", "Destination", "Where it lands"],
  ["target", "Decision", "What your team acts on"],
];

const QUESTIONS: { q: string; who: string; tone: "ask" | "platform" | "team"; a: string }[] = [
  { q: "Which sources are supported?", who: "Ask first", tone: "ask", a: "Check each connection before you plan around it." },
  { q: "What changes between runs?", who: "Ask first", tone: "ask", a: "New records, new files, changed fields." },
  { q: "What happens when a run fails?", who: "The platform", tone: "platform", a: "Run history, live status and alerts." },
  { q: "Who checks the output?", who: "Your team", tone: "team", a: "The meaning of the data and the action to take." },
];

export function HubPage() {
  const [s1, s2, s3, s4] = p.sections;
  return (
    <>
      {/* The opening: the words, and the six industries circling the platform. */}
      <section className={s.hero} data-header="dark" aria-labelledby="hub-title">
        <div className={s.heroFrame}>
          <span className={s.heroGlow} aria-hidden="true" />
          <div className={`container ${s.heroGrid}`}>
            <div className={s.heroCopy}>
              <Crumbs />
              <h1 id="hub-title" className={s.heroTitle}>
                {p.hero.title} <em>{p.hero.em}</em>
              </h1>
              <p className={s.heroIntro}>{p.hero.intro}</p>
              <Actions location="solutions-hero" />
            </div>
            <div className={s.orbit}>
              <span className={s.ringA} aria-hidden="true" />
              <span className={s.ringB} aria-hidden="true" />
              <span className={s.core} aria-hidden="true">
                <img src="/brand/chart-mark.svg" alt="" />
              </span>
              <ul className={s.spin} aria-label="Highlights">
                {PICKS.map((it, i) => (
                  <li key={it.name} style={v({ "--a": `${i * 60 - 90}deg` })}>
                    <Link href={it.href} className={s.planet}>
                      <span className={s.planetIcon}>
                        <Icon name={it.icon} />
                      </span>
                      {p.hero.highlights[i]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Work backward from the decision. */}
      <section className={s.chainSec} data-header="dark">
        <div className="container">
          <div className={s.centerHead}>
            <Eyebrow>Where to start</Eyebrow>
            <Title t={s1.title} className={s.h2} />
          </div>
          <div
            className={s.chain}
            role="img"
            aria-label="Illustration: four blocks read from right to left, from the decision back to the destination, the preparation rules and the source systems; the workflow is then built forward from the sources to the decision."
          >
            <span className={s.back} aria-hidden="true">
              <i />
              Work backward
            </span>
            {CHAIN.map(([icon, name, sub], i) => (
              <div key={name} className={s.link} data-last={i === 3 ? "" : undefined} style={v({ "--i": 3 - i })}>
                <span className={s.linkIcon}>
                  <Icon name={icon} />
                </span>
                <b>{name}</b>
                <small>{sub}</small>
              </div>
            ))}
            <span className={s.fwd} aria-hidden="true">
              Build forward with Workflow Designer, Quantum Machines and scheduling
              <i />
            </span>
          </div>
          <Body body={s1.body} className={s.centerBody} />
        </div>
      </section>

      {/* Choose the business context. */}
      <section className={s.pickSec} data-header="dark">
        <div className={`container ${s.pickGrid}`}>
          <div className={s.pickCopy}>
            <Title t={s2.title} className={s.h2} />
            <Body body={s2.body} />
          </div>
          <HubPicker items={PICKS} />
        </div>
      </section>

      {/* The one approved customer result, on a light band. */}
      <section className={s.proofSec}>
        <div className="container">
          <div className={s.band} data-header="light">
            <div className={s.bandNum} aria-hidden="true">
              51<span>%</span>
            </div>
            <div className={s.bandCopy}>
              <span className={s.bandLogo}>
                <img src="/brand/apps/switchboard.svg" alt="Hotel Switchboard" />
              </span>
              <Title t={s3.title} className={s.h2} light />
              <Body body={s3.body} light />
              <ul className={s.bandStats}>
                <li>
                  <b>51%</b> lower cloud costs
                </li>
                <li>
                  <b>500+</b> properties
                </li>
              </ul>
            </div>
            <div className={s.fine}>
              <span>Not a forecast for</span>
              {["another business", "an individual feature", "a proposed industry workflow"].map((t) => (
                <i key={t}>{t}</i>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The four discovery questions. */}
      <section className={s.qSec} data-header="dark">
        <div className={`container ${s.qGrid}`}>
          <div className={s.qHead}>
            <Title t={s4.title} className={s.h2} />
            <Body body={s4.body} />
          </div>
          <Reveal className={s.qCards} stagger={0.08} y={36} rotateX={0}>
            {QUESTIONS.map((x) => (
              <div key={x.q} className={s.qCard} data-tone={x.tone}>
                <span className={s.qMark} aria-hidden="true">
                  ?
                </span>
                <p className={s.qText}>{x.q}</p>
                <p className={s.qWho}>
                  <b>{x.who}</b>
                  {x.a}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* The industry pages, as an index. */}
      <section className={s.indexSec} data-header="dark" data-location="solutions-related">
        <div className="container">
          <div className={s.indexHead}>
            <SplitHeading className={s.h2}>
              {p.related.title[0]} <em>{p.related.title[1]}</em>
            </SplitHeading>
            <p className={s.indexIntro}>{p.related.intro}</p>
          </div>
          <ul className={s.index}>
            {p.related.links.map((l, i) => {
              const page = Object.values(SOLUTIONS).find((x) => x.href === l.href);
              return (
                <li key={l.href}>
                  <Link href={l.href} className={s.row}>
                    <span className={s.rowIcon}>
                      <Icon name={PICKS[i]?.icon ?? "arrow"} />
                    </span>
                    <b>{l.label}</b>
                    <span className={s.rowText}>{page?.hero.highlights.join(" · ")}</span>
                    <span className={s.rowGo}>
                      <Icon name="arrow" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
