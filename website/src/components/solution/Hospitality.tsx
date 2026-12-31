import Link from "@/components/ui/SiteLink";
import { More } from "@/components/ui/More";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { HOTEL_MACHINES, SOLUTIONS, STORIES } from "@/content/solutions";
import { Body, Title } from "./parts";
import { SolutionHero } from "./Hero";
import s from "./Hospitality.module.scss";

// Hospitality (SEO/03 Solutions/01 Hospitality): a portfolio report in the opening, the two hotel
// templates as live windows (each with the customer story behind it), the hotel systems the
// marketplace's machines read as a front desk's key rack, and one night-time hotel with a window
// for each of Hotel Switchboard's properties. The windows' rates, reviews and names are made up;
// the systems are the marketplace's own.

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
// Marketplace machines that collect these (content/catalog.ts).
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

// The hotel machines on the marketplace (content/catalog.ts), by what they read. Names as the
// systems write them.
const SYSTEMS: { icon: IconName; name: string; sub: string; tags: string[] }[] = [
  { icon: "trend", name: "Room rates", sub: "What nearby hotels charge", tags: ["Booking.com", "Expedia", "Hotels.com", "Agoda", "Google Hotels", "Marriott.com", "IHG.com", "RateGain", "Lighthouse"] },
  { icon: "integrate", name: "Channel managers", sub: "Bookings from every site", tags: ["STAAH", "SiteMinder", "AxisRooms", "Eglobe", "RezGain", "TravelClick", "Phobs", "AsiaTech", "Easeroom", "Exely"] },
  { icon: "key", name: "Hotel systems (PMS)", sub: "Reservations and occupancy", tags: ["Choice", "HotelKey", "Cloudbeds", "SynXis", "Red Roof"] },
  { icon: "score", name: "Guest reviews", sub: "What guests write", tags: ["Google", "Tripadvisor", "Expedia"] },
];
const BACK = ["Reservations", "Occupancy", "Room prices", "Invoices", "Guest folios"];

// One window for each of Hotel Switchboard's 160+ properties; how brightly each is lit comes
// from a fixed rule, so server and browser agree.
const WINDOWS = Array.from({ length: 160 }, (_, i) => ((i * 7919 + 13) % 97) / 97);

export function HospitalityPage() {
  const [s1, s2, s3] = p.sections;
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

      {/* Start with rates or guest feedback: each template as a live product window, its sources
          feeding its output, with the customer story behind it. The cards themselves are not
          links: there are no template pages (user, 2026-12-18). */}
      <section className={s.tplSec} data-header="dark" data-location="hospitality-templates">
        <div className="container">
          <div className={s.tplHead}>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <Reveal className={s.tpls} stagger={0.12} y={48} rotateX={0}>
            <div className={s.tpl}>
              <span className={s.tplTop}>
                <span className={s.tplKind}>Template</span>
                <span className={s.tplRun}>
                  <i />
                  Every day
                </span>
              </span>
              <span className={s.tplName}>
                <span>
                  <h3>Hotel Rate Intelligence</h3>
                  <span className={s.tplLine}>Your rate next to nearby hotels, day by day.</span>
                </span>
                <More href={STORIES.rates} location="hospitality-templates" size="sm">
                  Read the story
                </More>
              </span>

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
                <span className={s.flowLabel}>Reads</span>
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

            </div>

            <div className={s.tpl}>
              <span className={s.tplTop}>
                <span className={s.tplKind}>Template</span>
                <span className={s.tplRun}>
                  <i />
                  Across sites
                </span>
              </span>
              <span className={s.tplName}>
                <span>
                  <h3>Hotel Sentiment Analysis</h3>
                  <span className={s.tplLine}>What guests praise, and what they complain about.</span>
                </span>
                <More href={STORIES.reviews} location="hospitality-templates" size="sm">
                  Read the story
                </More>
              </span>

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
                <span className={s.flowLabel}>Reads</span>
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

            </div>
          </Reveal>
          <p className={s.tplNote}>Illustration: example rates, reviews and sources</p>
        </div>
      </section>

      {/* The hotel systems the ready-made machines read, hung like keys behind a front desk. */}
      <section className={s.rackSec} data-header="dark" data-location="hospitality-systems">
        <div className={s.rackStage} data-header="light">
          <div className="container">
            <div className={s.rackHead}>
              <Title t={s2.title} className={s.h2} light />
              <Body body={s2.body} light />
            </div>
            <div className={s.rack}>
              {SYSTEMS.map((x) => (
                <div key={x.name} className={s.rail}>
                  <h3 className={s.railName}>
                    <Icon name={x.icon} />
                    {x.name}
                    <small>{x.sub}</small>
                  </h3>
                  <Reveal as="ul" className={s.keys} stagger={0.03} y={-18} rotateX={0}>
                    {x.tags.map((n) => (
                      <li key={n}>
                        <span>{n}</span>
                      </li>
                    ))}
                  </Reveal>
                </div>
              ))}
            </div>
            <div className={s.desk}>
              <p className={s.deskCount}>
                <b>{HOTEL_MACHINES}</b> ready-made machines for hotels
              </p>
              <ul className={s.deskBack} aria-label="What comes back">
                {BACK.map((x) => (
                  <li key={x}>
                    <Icon name="check" />
                    {x}
                  </li>
                ))}
              </ul>
              <More href="/marketplace/" location="hospitality-systems" size="sm">
                Browse the marketplace
              </More>
            </div>
          </div>
        </div>
      </section>

      {/* Built once, run for every property: the three features in one line each, and the customer
          who does it. */}
      <section className={s.onceSec} data-header="dark" data-location="hospitality-related">
        <div className={`container ${s.onceGrid}`}>
          <div className={s.once}>
            <Title t={s3.title} className={s.h2} />
            <Body body={s3.body} />
            <ul className={s.ways}>
              {p.more.map((x) => (
                <li key={x.href}>
                  <Link href={x.href}>
                    <span className={s.wayIcon}>
                      <Icon name={x.icon} />
                    </span>
                    <span>
                      <b>{x.label}</b>
                      <span>{x.text}</span>
                    </span>
                    <Icon name="arrow" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Reveal y={50} rotateX={0}>
            <div className={s.hotel}>
              <span className={s.windows} aria-hidden="true">
                {WINDOWS.map((n, i) => (
                  <i key={i} data-off={n < 0.2 ? "" : undefined} data-tw={n > 0.86 ? "" : undefined} style={v({ "--o": (0.35 + n * 0.65).toFixed(2), "--d": `${(n * -7).toFixed(1)}s` })} />
                ))}
              </span>
              <div className={s.hotelFoot}>
                <span className={s.hotelLogo}>
                  <img src="/brand/apps/switchboard.svg" alt="Hotel Switchboard" width={352} height={54} />
                </span>
                <p>
                  <b>72%</b> lower cloud costs across 160+ properties.
                </p>
                <More href={STORIES.switchboard} location="hospitality-related" size="sm">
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
