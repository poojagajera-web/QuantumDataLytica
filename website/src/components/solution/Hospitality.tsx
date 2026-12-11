import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { Body, Eyebrow, Note, Title } from "./parts";
import { SolutionHero } from "./Hero";
import { Related } from "./Related";
import { relatedCards } from "./relatedCards";
import s from "./Hospitality.module.scss";

// Hospitality (SEO/03 Solutions/01 Hospitality): property cards fanned in the opening, the two
// hotel templates as large tiles, the Switchboard result as a before-and-after bar with what it
// does not establish, the portfolio as moving rows of properties, and a bounded first workflow.
// Every picture is illustrative: example properties and figures, not a customer's.

const p = SOLUTIONS.hospitality;

// The opening's picture: a portfolio report that fills itself in from two sources, competitor
// rates and guest reviews, the same steps for each property. Example properties and figures.
const BRIEF: { name: string; city: string; gap: number; score: number }[] = [
  { name: "Harbour View", city: "Coastal", gap: -3, score: 86 },
  { name: "Old Town Suites", city: "City center", gap: 1, score: 78 },
  { name: "Airport Lodge", city: "Airport", gap: 6, score: 72 },
  { name: "Riverside Inn", city: "Riverside", gap: -1, score: 81 },
  { name: "Lakeside Resort", city: "Lakeside", gap: 4, score: 84 },
];
// The competitor set's rate over a week (bar heights, %), and the share of positive reviews.
const SET_BARS = [46, 52, 49, 58, 74, 82, 55];
const POSITIVE = 78;
// The two feeds' wires into the report (the picture's own 800×560 frame).
const FEED_WIRES = ["M226 166 C262 166 254 236 292 236", "M226 392 C262 392 254 322 292 322"];
const tone = (gap: number) => (gap > 1 ? "over" : gap < -1 ? "under" : "in");

function PortfolioBrief() {
  return (
    <div className={s.brief}>
      <svg className={s.briefWires} viewBox="0 0 800 560" aria-hidden="true">
        {FEED_WIRES.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      {FEED_WIRES.map((d, i) => (
        <i key={d} className={s.briefPacket} style={v({ "--path": `path("${d}")`, "--i": i })} />
      ))}

      <div className={s.feed} style={v({ top: "96px" })}>
        <span className={s.feedHead}>
          <span className={s.feedIcon}>
            <Icon name="globe" />
          </span>
          <span>
            <b>Competitor rates</b>
            <small>6 hotels · every day</small>
          </span>
        </span>
        <span className={s.feedBars}>
          {SET_BARS.map((h, i) => (
            <i key={i} style={v({ height: `${h}%`, "--i": i })} />
          ))}
        </span>
      </div>

      <div className={s.feed} style={v({ top: "322px" })}>
        <span className={s.feedHead}>
          <span className={s.feedIcon}>
            <Icon name="score" />
          </span>
          <span>
            <b>Guest reviews</b>
            <small>Scored by topic</small>
          </span>
        </span>
        <span className={s.feedStars}>
          <span className={s.stars} style={v({ "--n": 4.4 })} />
          <b>128 new</b>
        </span>
        <span className={s.feedSplit}>
          <i style={v({ width: `${POSITIVE}%` })} />
        </span>
        <small className={s.feedNote}>
          {POSITIVE}% positive · {100 - POSITIVE}% negative
        </small>
      </div>

      <div className={s.report}>
        <span className={s.reportHead}>
          <span className={s.feedIcon} data-k="report">
            <Icon name="report" />
          </span>
          <span>
            <b>Portfolio report</b>
            <small>{BRIEF.length} properties · today</small>
          </span>
          <span className={s.tplRun}>
            <i />
            Every day, 07:00
          </span>
        </span>
        <span className={s.reportCols}>
          <span>Property</span>
          <span>Rate vs set</span>
          <span>Reviews</span>
        </span>
        {BRIEF.map((x, i) => (
          <span key={x.name} className={s.row} style={v({ "--i": i })}>
            <span className={s.rowName}>
              <b>{x.name}</b>
              <small>{x.city}</small>
            </span>
            {/* The set at the middle; your rate to its left (under) or right (over). */}
            <span className={s.gauge} data-tone={tone(x.gap)}>
              <i data-k="fill" style={v({ left: `${50 + Math.min(0, x.gap * 7)}%`, width: `${Math.abs(x.gap * 7)}%` })} />
              <i data-k="dot" style={v({ left: `${50 + x.gap * 7}%` })} />
            </span>
            <b className={s.pct} data-tone={tone(x.gap)}>
              {x.gap > 0 ? "+" : x.gap < 0 ? "−" : "±"}
              {Math.abs(x.gap)}%
            </b>
            <span className={s.ring} style={v({ "--s": x.score })}>
              <svg viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15" />
                <circle cx="18" cy="18" r="15" pathLength={100} strokeDasharray={`${x.score} 100`} />
              </svg>
              <b>{x.score}</b>
            </span>
            <span className={s.state}>
              <Icon name="check" />
              <i />
            </span>
          </span>
        ))}
        <span className={s.reportFoot}>
          <Icon name="loop" />
          Same steps for each property
          <b>
            {BRIEF.length} of {BRIEF.length} ready
          </b>
        </span>
      </div>
    </div>
  );
}

// Rate Intelligence: a week of your rate against the competitor set (its median and its range).
// Example figures.
const WEEK: [string, number][] = [
  ["Mon", 12],
  ["Tue", 13],
  ["Wed", 14],
  ["Thu", 15],
  ["Fri", 16],
  ["Sat", 17],
  ["Sun", 18],
];
const YOU = [128, 134, 131, 142, 156, 163, 138];
const SET = [132, 133, 136, 140, 150, 158, 141];
const SET_MIN = [118, 121, 124, 127, 137, 144, 128];
const SET_MAX = [146, 147, 150, 154, 166, 172, 155];
const RW = 700;
const RH = 200;
const rx = (i: number) => 50 + i * 100;
const ry = (r: number) => 14 + ((180 - r) / (180 - 110)) * (RH - 28);
const ratePath = (pts: number[]) => pts.map((r, i) => `${i ? "L" : "M"}${rx(i)} ${ry(r).toFixed(1)}`).join(" ");
const rangePath = `${ratePath(SET_MAX)} ${SET_MIN.map((r, i) => `L${rx(i)} ${ry(r).toFixed(1)}`)
  .reverse()
  .join(" ")} Z`;
// Marketplace machines that collect these (the old site's catalog); the template's own source
// coverage is for the team to check, as the copy says.
const RATE_SOURCES = ["Hotels.com", "Marriott.com", "IHG.com"];
const REVIEW_SOURCES = ["Google", "Tripadvisor", "Expedia"];

// Sentiment Analysis: example reviews, each tagged with the topics it mentions (+ or −).
const REVIEWS: { site: string; stars: number; text: string; tags: [string, boolean][] }[] = [
  { site: "Google", stars: 5, text: "Spotless room and a quick check-in.", tags: [["Cleanliness", true], ["Check-in", true]] },
  { site: "Tripadvisor", stars: 3, text: "Lovely staff, but the street was noisy at night.", tags: [["Staff", true], ["Noise", false]] },
  { site: "Expedia", stars: 4, text: "Fresh breakfast and a friendly front desk.", tags: [["Breakfast", true], ["Staff", true]] },
  { site: "Google", stars: 2, text: "Thin walls; we heard the corridor all night.", tags: [["Noise", false]] },
  { site: "Tripadvisor", stars: 5, text: "Clean, calm room. Check-in took a minute.", tags: [["Cleanliness", true], ["Check-in", true]] },
];
const TOPICS: [string, number][] = [
  ["Cleanliness", 88],
  ["Check-in", 74],
  ["Breakfast", 79],
  ["Noise", 52],
  ["Staff", 91],
];
// The overall score over 30 days, rising (example).
const TREND = [24, 22, 23, 19, 20, 16, 17, 13, 14, 10, 8].map((y, i) => `${i ? "L" : "M"}${i * 12} ${y}`).join(" ");

const PORTFOLIO = ["Harbour View", "Old Town Suites", "Airport Lodge", "Riverside Inn", "Lakeside Resort", "Central Station Hotel", "Garden Court", "Hilltop Retreat"];

// A bounded first workflow, drawn as a selected frame: what the team brings and the matches it
// agrees sit inside the boundary; what needs a compatibility review sits outside it. The file
// names and values are examples.
const BRING: { icon: IconName; title: string; eg: string }[] = [
  { icon: "file", title: "A sample source", eg: "bookings_june.csv" },
  { icon: "report", title: "The report your team builds today", eg: "Weekly rate report" },
  { icon: "target", title: "The decision it supports", eg: "Next week's rates" },
];
const AGREE: { title: string; from: string; to: string }[] = [
  { title: "How properties match", from: "Harbour View Hotel", to: "HV-01" },
  { title: "How dates match", from: "06/12/2026", to: "Jun 12" },
  { title: "How other fields match", from: "Dbl Room", to: "Double" },
];
const REVIEW = ["PMS connections", "Occupancy models", "Specific booking channels"];
// The three items' wires converging on the agreement (the lists are 256px tall: 3 × 76 + 2 × 14).
const BRING_WIRES = ["M0 38 C44 38 40 128 84 128", "M0 128 H84", "M0 218 C44 218 40 128 84 128"];

export function HospitalityPage() {
  const [s1, s2, s3, s4] = p.sections;
  return (
    <>
      {/* The shared opening, with a portfolio report filling in from rates and reviews. */}
      <SolutionHero
        slug="hospitality"
        className={s.hero}
        label="Illustration: a portfolio report for five example properties, filled in from competitor rates and guest reviews. Each row shows the property's rate against its competitor set and its review score; the same steps run for each property, every day."
        note="Illustration: example properties and figures"
        visual={<PortfolioBrief />}
      />

      {/* Start with rates or guest feedback: each template as a live product window, its example
          sources feeding its output (the copy: check source coverage and output with your team). */}
      <section className={s.tplSec} data-header="dark">
        <div className="container">
          <div className={s.tplHead}>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <Reveal className={s.tpls} stagger={0.12} y={48} rotateX={0}>
            <Link href="/templates/hotel-rate-intelligence/" className={s.tpl}>
              <span className={s.tplTop}>
                <span className={s.tplKind}>Template</span>
                <span className={s.tplRun}>
                  <i />
                  Every day
                </span>
              </span>
              <b>Hotel Rate Intelligence</b>
              <span className={s.tplLine}>Tracks competitor rates.</span>

              <span className={s.screen} aria-hidden="true">
                <span className={s.screenBar}>
                  <span className={s.dots}>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>Rate board · Harbour View</span>
                  <span className={s.legend}>
                    <i />
                    Your rate
                    <i data-k="set" />
                    Competitor set
                  </span>
                </span>
                <span className={s.days}>
                  {WEEK.map(([d, n], i) => (
                    <span key={d} style={v({ "--i": i })}>
                      {d}
                      <b>{n}</b>
                    </span>
                  ))}
                </span>
                <span className={s.board}>
                  <svg viewBox={`0 0 ${RW} ${RH}`}>
                    <defs>
                      <linearGradient id="hosp-rate" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0" stopColor="rgb(92 146 255 / 0.32)" />
                        <stop offset="1" stopColor="rgb(92 146 255 / 0)" />
                      </linearGradient>
                    </defs>
                    {[0.25, 0.5, 0.75].map((f) => (
                      <path key={f} className={s.grid} d={`M0 ${RH * f}H${RW}`} />
                    ))}
                    <path className={s.range} d={rangePath} />
                    <path className={s.setLine} d={ratePath(SET)} pathLength={1} />
                    <path className={s.area} d={`${ratePath(YOU)} L${rx(6)} ${RH} L${rx(0)} ${RH} Z`} fill="url(#hosp-rate)" />
                    <path className={s.youLine} d={ratePath(YOU)} pathLength={1} />
                  </svg>
                  {/* One column a day: the cursor steps across, showing that day's gap. */}
                  {YOU.map((y, i) => {
                    const gap = Math.round(((y - SET[i]) / SET[i]) * 100);
                    return (
                      <span key={i} className={s.slot} style={v({ "--i": i, left: `${(rx(i) / RW) * 100}%` })}>
                        <i className={s.cursor} />
                        <i className={s.dotSet} style={v({ top: `${(ry(SET[i]) / RH) * 100}%` })} />
                        <i className={s.dotYou} style={v({ top: `${(ry(y) / RH) * 100}%` })} />
                        <span className={s.readout} data-side={i > 3 ? "left" : undefined}>
                          <b data-tone={gap > 1 ? "over" : gap < -1 ? "under" : "in"}>
                            {gap > 0 ? "+" : gap < 0 ? "−" : "±"}
                            {Math.abs(gap)}% vs set
                          </b>
                          <small>
                            You ${y} · Set ${SET[i]}
                          </small>
                        </span>
                      </span>
                    );
                  })}
                </span>
              </span>

              <span className={s.flow} aria-hidden="true">
                <span className={s.flowLabel}>Example sources</span>
                {RATE_SOURCES.map((x) => (
                  <span key={x} className={s.src}>
                    {x}
                  </span>
                ))}
                <span className={s.flowWire}>
                  <i />
                </span>
                <span className={s.out}>
                  <Icon name="table" />
                  Rate comparison
                </span>
              </span>

              <span className={s.tplGo}>
                View the template <Icon name="arrow" />
              </span>
            </Link>

            <Link href="/templates/hotel-sentiment-analysis/" className={s.tpl}>
              <span className={s.tplTop}>
                <span className={s.tplKind}>Template</span>
                <span className={s.tplRun}>
                  <i />
                  Across sites
                </span>
              </span>
              <b>Hotel Sentiment Analysis</b>
              <span className={s.tplLine}>Scores guest reviews and helps identify trends.</span>

              <span className={s.screen} aria-hidden="true">
                <span className={s.screenBar}>
                  <span className={s.dots}>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>Guest reviews · Harbour View</span>
                  <span className={s.legend}>
                    <i />
                    Positive
                    <i data-k="set" />
                    Negative
                  </span>
                </span>
                <span className={s.senti}>
                  {/* The reviews, coming in; each tagged by the topics it mentions. */}
                  <span className={s.stream}>
                    <span className={s.streamTrack}>
                      {[...REVIEWS, ...REVIEWS].map((r, i) => (
                        <span key={i} className={s.review}>
                          <span className={s.reviewHead}>
                            <b>{r.site}</b>
                            <span className={s.stars} style={v({ "--n": r.stars })} />
                          </span>
                          <span className={s.quote}>“{r.text}”</span>
                          <span className={s.tags}>
                            {r.tags.map(([t, pos]) => (
                              <span key={t} data-neg={pos ? undefined : ""}>
                                {pos ? "+" : "−"} {t}
                              </span>
                            ))}
                          </span>
                        </span>
                      ))}
                    </span>
                  </span>
                  {/* What they add up to: a score per topic, and the trend. */}
                  <span className={s.aspects}>
                    {TOPICS.map(([t, n], i) => (
                      <span key={t} className={s.aspect} style={v({ "--i": i })}>
                        <span>{t}</span>
                        <span className={s.meter}>
                          <i style={v({ width: `${n}%` })} data-low={n < 60 ? "" : undefined} />
                        </span>
                        <b>{n}</b>
                      </span>
                    ))}
                    <span className={s.trend}>
                      <span>
                        Trend <small>· 30 days</small>
                      </span>
                      <svg viewBox="0 0 120 32">
                        <path d={TREND} pathLength={1} />
                      </svg>
                    </span>
                  </span>
                </span>
              </span>

              <span className={s.flow} aria-hidden="true">
                <span className={s.flowLabel}>Example sources</span>
                {REVIEW_SOURCES.map((x) => (
                  <span key={x} className={s.src}>
                    {x}
                  </span>
                ))}
                <span className={s.flowWire}>
                  <i />
                </span>
                <span className={s.out}>
                  <Icon name="list" />
                  Topic scores
                </span>
              </span>

              <span className={s.tplGo}>
                View the template <Icon name="arrow" />
              </span>
            </Link>
          </Reveal>
          <p className={s.tplNote}>Illustration: example rates, reviews and sources</p>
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
          <div className={s.costs} role="img" aria-label="Illustration: Hotel Switchboard's cloud costs before and after moving its data pipelines onto QuantumDataLytica, 51% lower across 160+ properties. The result does not establish savings from a rate-shopping template, sentiment analysis or a new hotel deployment.">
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
            <p className={s.costScope}>Across 160+ properties · a platform migration result</p>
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

      {/* A bounded first hotel workflow, on a light stage: bring and agree inside the boundary,
          review outside it. */}
      <section className={s.planSec} data-header="dark">
        <div className={s.planStage} data-header="light">
          <span className={s.planDots} aria-hidden="true" />
          <div className="container">
            <div className={s.planHead}>
              <Title t={s4.title} className={s.h2} light />
              <Body body={s4.body} light />
            </div>

            <Reveal className={s.scope} stagger={0.12} y={40} rotateX={0}>
              <div className={s.bound}>
                <span className={s.boundTag} aria-hidden="true">
                  First workflow
                </span>
                <span className={s.handles} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>

                <div className={s.bring}>
                  <p className={s.colHead}>
                    <b>Bring</b>
                    <small>From your team</small>
                  </p>
                  <ul className={s.colList}>
                    {BRING.map((x) => (
                      <li key={x.title} className={s.bringItem}>
                        <span className={s.planIcon}>
                          <Icon name={x.icon} />
                        </span>
                        <span>
                          <b>{x.title}</b>
                          <small aria-hidden="true">{x.eg}</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={s.bringWires} aria-hidden="true">
                  <svg viewBox="0 0 84 256">
                    {BRING_WIRES.map((d) => (
                      <path key={d} d={d} />
                    ))}
                  </svg>
                  {BRING_WIRES.map((d, i) => (
                    <i key={d} style={v({ "--path": `path("${d}")`, "--i": i })} />
                  ))}
                </div>

                <div className={s.agree}>
                  <p className={s.colHead}>
                    <b>Agree</b>
                    <small>Before a wider run</small>
                    <span className={s.matchHead} aria-hidden="true">
                      <span>In the source</span>
                      <span>In your report</span>
                    </span>
                  </p>
                  <ul className={`${s.colList} ${s.agreeCard}`}>
                    {AGREE.map((x, i) => (
                      <li key={x.title} className={s.match} style={v({ "--i": i })}>
                        <span className={s.matchTitle}>
                          <span className={s.matchTick}>
                            <Icon name="check" />
                          </span>
                          {x.title}
                        </span>
                        <span className={s.pair} aria-hidden="true">
                          <code>{x.from}</code>
                          <i />
                          <code>{x.to}</code>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* The boundary's edge: what is outside waits for a compatibility review. */}
              <div className={s.gate} aria-hidden="true">
                <span className={s.gateWire}>
                  <i />
                </span>
                <span className={s.gateBadge}>
                  <Icon name="shield" />
                </span>
              </div>

              <div className={s.reviewSide}>
                <p className={s.colHead}>
                  <b>Review</b>
                  <small>Not assumed</small>
                </p>
                <ul className={s.colList}>
                  {REVIEW.map((t) => (
                    <li key={t} className={s.reviewItem}>
                      <span className={s.planIcon} data-k="warn">
                        <Icon name="alert" />
                      </span>
                      <b>{t}</b>
                      <span className={s.reviewPill}>Needs review</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <div className={s.planNote}>
              <Note light>Illustration: example files, fields and values</Note>
            </div>
          </div>
        </div>
      </section>

      <Related title={p.related.title} intro={p.related.intro} cards={relatedCards(p.related.links)} location="hospitality-related" />
    </>
  );
}
