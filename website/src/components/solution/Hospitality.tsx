import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { Actions, Body, Crumbs, Eyebrow, Note, Pills, Title } from "./parts";
import { Related } from "./Related";
import { relatedCards } from "./relatedCards";
import s from "./Hospitality.module.scss";

// Hospitality (SEO/03 Solutions/01 Hospitality): property cards fanned in the opening, the two
// hotel templates as large tiles, the Switchboard result as a before-and-after bar with what it
// does not establish, the portfolio as moving rows of properties, and a bounded first workflow.
// Every picture is illustrative: example properties and figures, not a customer's.

const p = SOLUTIONS.hospitality;

// A rate line (yours) against the competitor set, over two weeks.
const YOURS = [58, 54, 56, 50, 47, 49, 44, 40, 42, 38, 36, 39, 34, 32];
const THEIRS = [50, 52, 47, 48, 44, 46, 46, 42, 39, 41, 38, 36, 37, 35];
// Rates run from about 30 to 60 on this made-up scale; the line fills the chart's height.
const line = (pts: number[], w = 300, h = 80) => pts.map((y, i) => `${i ? "L" : "M"}${((i / (pts.length - 1)) * w).toFixed(1)} ${(6 + ((y - 28) / 34) * (h - 12)).toFixed(1)}`).join(" ");

const PROPS: { name: string; city: string; score: number; gap: string }[] = [
  { name: "Harbour View", city: "Coastal", score: 86, gap: "Under set" },
  { name: "Old Town Suites", city: "City centre", score: 78, gap: "In range" },
  { name: "Airport Lodge", city: "Airport", score: 72, gap: "Over set" },
];

function PropCard({ name, city, score, gap, i }: { name: string; city: string; score: number; gap: string; i: number }) {
  return (
    <div className={s.prop} style={v({ "--i": i })}>
      <div className={s.propTop}>
        <span className={s.propIcon}>
          <Icon name="pin" />
        </span>
        <span>
          <b>{name}</b>
          <small>{city}</small>
        </span>
        <span className={s.propChip}>{gap}</span>
      </div>
      <svg className={s.spark} viewBox="0 0 300 80" preserveAspectRatio="none">
        <path className={s.theirs} d={line(THEIRS)} />
        <path className={s.yours} d={line(YOURS.map((y) => y + i * 3))} />
      </svg>
      <div className={s.propFoot}>
        <span>Review score</span>
        <span className={s.meter}>
          <i style={v({ width: `${score}%` })} />
        </span>
        <b>{score}</b>
      </div>
    </div>
  );
}

const TOPICS: [string, number][] = [
  ["Cleanliness", 88],
  ["Check-in", 64],
  ["Breakfast", 76],
  ["Noise", 52],
  ["Staff", 91],
];

const PORTFOLIO = ["Harbour View", "Old Town Suites", "Airport Lodge", "Riverside Inn", "Lakeside Resort", "Central Station Hotel", "Garden Court", "Hilltop Retreat"];

const PLAN: { icon: IconName; title: string; tag: string; items: string[] }[] = [
  { icon: "file", title: "Bring", tag: "From your team", items: ["A sample source", "The report your team builds today", "The decision it supports"] },
  { icon: "link", title: "Agree", tag: "Before a wider run", items: ["How properties match", "How dates match", "How other fields match"] },
  { icon: "search", title: "Review", tag: "Not assumed", items: ["PMS connections", "Occupancy models", "Specific booking channels"] },
];

export function HospitalityPage() {
  const [s1, s2, s3, s4] = p.sections;
  return (
    <>
      {/* The opening: the words left, three property cards fanned right. */}
      <section className={s.hero} data-header="dark" aria-labelledby="hosp-title">
        <div className={s.heroFrame}>
          <div className={`container ${s.heroGrid}`}>
            <div className={s.heroCopy}>
              <Crumbs name={p.name} />
              <h1 id="hosp-title" className={s.heroTitle}>
                {p.hero.title} <em>{p.hero.em}</em>
              </h1>
              <p className={s.heroIntro}>{p.hero.intro}</p>
              <Actions location="hospitality-hero" />
              <Pills items={p.hero.highlights} />
            </div>
            <div className={s.fan} role="img" aria-label="Illustration: three example property cards, each comparing the property's rate with its competitor set over two weeks and showing a review score.">
              {PROPS.map((x, i) => (
                <PropCard key={x.name} {...x} i={i} />
              ))}
              <Note>Illustration: example properties</Note>
            </div>
          </div>
        </div>
      </section>

      {/* Start with rates or guest feedback: the two templates as tiles. */}
      <section className={s.tplSec} data-header="dark">
        <div className="container">
          <div className={s.tplHead}>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <Reveal className={s.tpls} stagger={0.1} y={40} rotateX={0}>
            <Link href="/templates/hotel-rate-intelligence/" className={s.tpl}>
              <span className={s.tplKind}>Template</span>
              <b>Hotel Rate Intelligence</b>
              <span className={s.tplLine}>Tracks competitor rates.</span>
              <span className={s.chart} aria-hidden="true">
                <svg viewBox="0 0 300 80" preserveAspectRatio="none">
                  <path className={s.band} d={`${line(THEIRS.map((y) => y - 6))} L300 80 L0 80 Z`} />
                  <path className={s.theirs} d={line(THEIRS)} />
                  <path className={s.yours} d={line(YOURS)} />
                </svg>
                <span className={s.key}>
                  <i />
                  Your rate
                  <i data-k="set" />
                  Competitor set
                </span>
              </span>
              <span className={s.tplGo}>
                View the template <Icon name="arrow" />
              </span>
            </Link>
            <Link href="/templates/hotel-sentiment-analysis/" className={s.tpl}>
              <span className={s.tplKind}>Template</span>
              <b>Hotel Sentiment Analysis</b>
              <span className={s.tplLine}>Scores guest reviews and helps identify trends.</span>
              <span className={s.topics} aria-hidden="true">
                {TOPICS.map(([t, n], i) => (
                  <span key={t} className={s.topic} style={v({ "--i": i })}>
                    <span>{t}</span>
                    <span className={s.meter}>
                      <i style={v({ width: `${n}%` })} data-low={n < 60 ? "" : undefined} />
                    </span>
                  </span>
                ))}
              </span>
              <span className={s.tplGo}>
                View the template <Icon name="arrow" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* The Switchboard result: before and after, and what it does not establish. */}
      <section className={s.proofSec} data-header="dark">
        <div className={`container ${s.proofGrid}`}>
          <div className={s.proofCopy}>
            <Eyebrow>Case study · Hotel Switchboard</Eyebrow>
            <Title t={s2.title} className={s.h2} />
            <Body body={s2.body} />
          </div>
          <div className={s.costs} role="img" aria-label="Illustration: Hotel Switchboard's cloud costs before and after moving its data pipelines onto QuantumDataLytica, 51% lower across more than 500 properties. The result does not establish savings from a rate-shopping template, sentiment analysis or a new hotel deployment.">
            <span className={s.costLogo}>
              <img src="/brand/apps/switchboard.svg" alt="" />
            </span>
            <div className={s.bars}>
              <div className={s.bar}>
                <span>Cloud costs before</span>
                <i style={v({ "--w": "100%" })} />
              </div>
              <div className={s.bar} data-after="">
                <span>After moving its data pipelines onto QuantumDataLytica</span>
                <i style={v({ "--w": "49%" })} />
                <b>51% lower</b>
              </div>
            </div>
            <p className={s.costScope}>Across more than 500 properties · a platform migration result</p>
            <div className={s.notList}>
              <span>Does not establish savings from</span>
              {["a rate-shopping template", "sentiment analysis", "a new hotel deployment"].map((t) => (
                <i key={t}>
                  <Icon name="x" />
                  {t}
                </i>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Repeat across your portfolio: properties moving past in two rows. */}
      <section className={s.loopSec} data-header="dark">
        <div className="container">
          <div className={s.loopHead}>
            <Title t={s3.title} className={s.h2} />
            <Body body={s3.body} />
          </div>
        </div>
        <div className={s.lanes} role="img" aria-label="Illustration: a portfolio of example properties passing in two rows; QuantumLoop applies the same steps to each property, on a schedule, while monitoring follows progress.">
          {[0, 1].map((r) => (
            <div key={r} className={s.lane} data-rev={r ? "" : undefined}>
              {[0, 1].map((dup) => (
                <div key={dup} className={s.laneSet} aria-hidden={dup ? "true" : undefined}>
                  {(r ? [...PORTFOLIO].reverse() : PORTFOLIO).map((n, i) => (
                    <span key={n} className={s.chipCard}>
                      <span className={s.propIcon}>
                        <Icon name="pin" />
                      </span>
                      <b>{n}</b>
                      <span className={s.stepDots}>
                        {["Collect", "Match", "Compare"].map((t, k) => (
                          <i key={t} data-on={(i + k + r) % 3 !== 2 ? "" : undefined}>
                            {t}
                          </i>
                        ))}
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          ))}
          <div className={s.loopBadge}>
            <span className={s.loopIcon}>
              <Icon name="loop" />
            </span>
            <span>
              <b>QuantumLoop</b>
              <small>Same steps for each property</small>
            </span>
            <span className={s.loopMeta}>
              <Icon name="calendar" /> Scheduled
            </span>
            <span className={s.loopMeta}>
              <Icon name="pulse" /> Monitored
            </span>
          </div>
        </div>
      </section>

      {/* A bounded first hotel workflow: bring, agree, review. */}
      <section className={s.planSec} data-header="dark">
        <div className="container">
          <div className={s.planHead}>
            <Title t={s4.title} className={s.h2} />
            <Body body={s4.body} />
          </div>
          <Reveal className={s.plan} stagger={0.1} y={40} rotateX={0}>
            {PLAN.map((x, i) => (
              <div key={x.title} className={s.step} data-warn={i === 2 ? "" : undefined}>
                <span className={s.stepIcon}>
                  <Icon name={x.icon} />
                </span>
                <b>{x.title}</b>
                <small>{x.tag}</small>
                <ul>
                  {x.items.map((t) => (
                    <li key={t}>
                      <Icon name={i === 2 ? "alert" : "check"} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Related title={p.related.title} intro={p.related.intro} cards={relatedCards(p.related.links)} location="hospitality-related" />
    </>
  );
}
