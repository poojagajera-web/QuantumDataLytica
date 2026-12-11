import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { Body, Eyebrow, Title } from "./parts";
import { SolutionHero } from "./Hero";
import { RetailCadence } from "./RetailCadence";
import { relatedCards } from "./relatedCards";
import s from "./Retail.module.scss";

// Retail & E-commerce (SEO/03 Solutions/04 Retail): a shelf of tiles. A centred opening over a
// bento of stock tiles, the first question as a query, the matching rules as a join, the
// cadence as a picker, and growth as a wall of stores. Mint is this page's accent. Every item,
// store and number is made up.

const p = SOLUTIONS.retail;

const STOCK: [string, number][] = [
  ["Store 12", 34],
  ["Store 18", 8],
  ["Online warehouse", 112],
];

const FRESH: [string, string, boolean][] = [
  ["Store sales export", "06:00", false],
  ["Warehouse sheet", "05:40", false],
  ["Online store export", "Yesterday 23:10", true],
];

// The first question as a search: the three parts behind it in a list, each with a preview that
// takes its turn. Example figures.
const QUESTIONS: [IconName, string, string][] = [
  ["pin", "Which locations hold it?", "Stock by location"],
  ["clock", "When was each source updated?", "Last update per source"],
  ["key", "How is it identified?", "Item codes across sources"],
];
const STOCK_TOTAL = STOCK.reduce((n, [, x]) => n + x, 0);
// The update times on an axis from 22:00 yesterday to 07:00 (hours after 22:00, of 9).
const AXIS: [string, number, boolean][] = [
  ["Online store export", 1 + 10 / 60, true],
  ["Warehouse sheet", 7 + 40 / 60, false],
  ["Store sales export", 8, false],
];

// Growth: the first output for one location, then the same workflow repeated location by
// location with QuantumLoop; monitoring tells a source-data problem from a failed run. Examples.
type RollState = "ok" | "data" | "fail";
const ROLL: { name: string; state: RollState; p: number; note?: string }[] = [
  { name: "Store 18", state: "data", p: 100, note: "Completed · the store's file had empty rows" },
  { name: "Store 21", state: "ok", p: 100 },
  { name: "Store 27", state: "fail", p: 58, note: "Stopped at the transform step" },
  { name: "Store 33", state: "ok", p: 100 },
  { name: "Online warehouse", state: "ok", p: 100 },
];
const ROLL_STATE: Record<RollState, [IconName, string]> = {
  ok: ["check", "Completed"],
  data: ["alert", "Source-data problem"],
  fail: ["x", "Failed run"],
};

const SOURCES: [IconName, string, string[]][] = [
  ["sheet", "Store sales export", ["A-1042", "Store 12", "14 Oct"]],
  ["db", "Warehouse sheet", ["A1042", "WH-1", "2026-10-14"]],
  ["globe", "Online store export", ["a-1042", "web", "10/14/26"]],
];

const RULES: [string, string][] = [
  ["Items", "Ignore dashes and letter case"],
  ["Locations", "Map every code to one store list"],
  ["Dates", "Use one date format"],
];

export function RetailPage() {
  const [s1, s2, s3, s4] = p.sections;
  const related = relatedCards(p.related.links);
  return (
    <>
      {/* The shared opening, with a bento of stock tiles in the picture box. */}
      <SolutionHero
        slug="retail"
        className={s.hero}
        label="Illustration: stock tiles for one made-up item. Stock at three locations, when each source was last updated (one is from yesterday), three spellings of the item's identifier matched to one, and a prepared comparison for the operations team."
        note="Illustration: a made-up item, stores and numbers"
        visual={
          <div className={s.bento}>
            <div className={`${s.tile} ${s.tStock}`}>
              <p className={s.tLabel}>
                <Icon name="table" /> Item A-1042 · stock by location
              </p>
              <div className={s.bars}>
                {STOCK.map(([name, n], i) => (
                  <div key={name} className={s.bar} style={v({ "--w": `${(n / 112) * 100}%`, "--i": i })}>
                    <span>{name}</span>
                    <span className={s.barTrack}>
                      <i />
                    </span>
                    <b>{n}</b>
                  </div>
                ))}
              </div>
            </div>
            <div className={`${s.tile} ${s.tFresh}`}>
              <p className={s.tLabel}>
                <Icon name="clock" /> Source last updated
              </p>
              {FRESH.map(([name, time, old]) => (
                <p key={name} className={s.freshRow} data-old={old ? "" : undefined}>
                  <span>{name}</span>
                  <b>{time}</b>
                </p>
              ))}
            </div>
            <div className={`${s.tile} ${s.tIds}`}>
              <p className={s.tLabel}>
                <Icon name="key" /> Identifiers
              </p>
              <div className={s.ids}>
                {["A-1042", "A1042", "a-1042"].map((x, i) => (
                  <span key={x} className={s.idChip} style={v({ "--i": i })}>
                    {x}
                  </span>
                ))}
              </div>
              <span className={s.idArrow}>
                <Icon name="arrow" />
              </span>
              <span className={s.idOne}>
                <Icon name="check" /> A1042
              </span>
            </div>
            <div className={`${s.tile} ${s.tCount}`}>
              <b>3</b>
              <span>locations</span>
            </div>
            <div className={`${s.tile} ${s.tOut}`}>
              <span className={s.outIcon}>
                <Icon name="users" />
              </span>
              <span>
                <b>Prepared comparison</b>
                <small>For the operations team</small>
              </span>
            </div>
          </div>
        }
      />

      {/* The first question, as a query with its three parts. */}
      <section className={s.askSec} data-header="dark">
        <div className={`container ${s.askGrid}`}>
          <div className={s.askCopy}>
            <Eyebrow>Where to start</Eyebrow>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <div className={s.askStage}>
            {/* Two more results stacked behind the panel. */}
            <span className={s.askBack} aria-hidden="true" />

            <div className={s.palette}>
              <div className={s.palBar}>
                <Icon name="search" />
                <span>
                  Stock review for item <b>A-1042</b>
                  <i className={s.caret} aria-hidden="true" />
                </span>
                <span className={s.palCount}>3 parts</span>
              </div>

              <div className={s.palBody}>
                <div>
                  <p className={s.palGroup}>Behind this question</p>
                  <ul className={s.palList}>
                    {QUESTIONS.map(([icon, q, hint], i) => (
                      <li key={q} className={s.palItem} data-first={i ? undefined : ""} style={v({ "--i": i })}>
                        <span className={s.palIcon}>
                          <Icon name={icon} />
                        </span>
                        <span>
                          <b>{q}</b>
                          <small>{hint}</small>
                        </span>
                        <span className={s.palGo} aria-hidden="true">
                          <Icon name="arrow" />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Each part's preview, in turn (example figures). */}
                <div className={s.palPreview} aria-hidden="true">
                  <div className={s.pane} data-first="" style={v({ "--i": 0 })}>
                    <p className={s.paneKicker}>Item A-1042</p>
                    <b className={s.paneSay}>Held at 3 locations</b>
                    <span className={s.share}>
                      {STOCK.map(([name, n], k) => (
                        <i key={name} style={v({ flexGrow: n, "--k": k })} />
                      ))}
                    </span>
                    <span className={s.shareKey}>
                      {STOCK.map(([name, n], k) => (
                        <span key={name} style={v({ "--k": k })}>
                          <i />
                          {name}
                          <b>{n}</b>
                        </span>
                      ))}
                      <span data-total="">
                        Total
                        <b>{STOCK_TOTAL}</b>
                      </span>
                    </span>
                  </div>

                  <div className={s.pane} style={v({ "--i": 1 })}>
                    <p className={s.paneKicker}>3 sources</p>
                    <b className={s.paneSay}>One is from yesterday</b>
                    <span className={s.axis}>
                      {AXIS.map(([name, h, old]) => (
                        <i key={name} data-old={old ? "" : undefined} style={v({ left: `${(h / 9) * 100}%` })} />
                      ))}
                      <small data-at="0">22:00</small>
                      <small data-at="2">00:00</small>
                      <small data-at="9">07:00</small>
                    </span>
                    <span className={s.axisKey}>
                      {FRESH.map(([name, time, old]) => (
                        <span key={name} data-old={old ? "" : undefined}>
                          {name}
                          <b>{time}</b>
                        </span>
                      ))}
                    </span>
                  </div>

                  <div className={s.pane} style={v({ "--i": 2 })}>
                    <p className={s.paneKicker}>Item codes</p>
                    <b className={s.paneSay}>Three spellings, one item</b>
                    <span className={s.merge}>
                      <span className={s.mergeIn}>
                        {["A-1042", "A1042", "a-1042"].map((x) => (
                          <code key={x}>{x}</code>
                        ))}
                      </span>
                      <svg viewBox="0 0 60 120" preserveAspectRatio="none">
                        <path d="M0 20 C34 20 26 60 60 60 M0 60 H60 M0 100 C34 100 26 60 60 60" />
                      </svg>
                      <span className={s.mergeOut}>
                        <Icon name="check" />
                        A1042
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <p className={s.palFoot}>
                <span className={s.palOut}>
                  <Icon name="users" />
                </span>
                A comparison for your operations team
                <span className={s.palTag}>Output</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The matching rules as a join: three spellings in, one row out. */}
      <section className={s.joinSec} data-header="dark">
        <div className="container">
          <div className={s.joinHead}>
            <Title t={s2.title} className={s.h2} />
            <Body body={s2.body} />
          </div>
          <div className={s.join} role="img" aria-label="Illustration: three made-up sources write the same item, location and date differently. Example matching rules your team decides, for items, locations and dates, bring them into one row per item and location. Missing values and conflicting records are checked with representative data.">
            <div className={s.sources}>
              {SOURCES.map(([icon, name, cells], i) => (
                <div key={name} className={s.src} style={v({ "--i": i })}>
                  <p>
                    <Icon name={icon} /> {name}
                  </p>
                  <span className={s.srcCells}>
                    {cells.map((c) => (
                      <code key={c}>{c}</code>
                    ))}
                  </span>
                </div>
              ))}
            </div>
            <svg className={s.joinLines} viewBox="0 0 200 300" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 45 C 110 45, 90 150, 200 150" />
              <path d="M0 150 L 200 150" />
              <path d="M0 255 C 110 255, 90 150, 200 150" />
            </svg>
            <div className={s.rules}>
              <p className={s.rulesHead}>
                <Icon name="list" /> Matching rules
                <small>Examples · your team decides</small>
              </p>
              {RULES.map(([k, r]) => (
                <p key={k} className={s.rule}>
                  <b>{k}</b>
                  <span>{r}</span>
                </p>
              ))}
              <div className={s.checks}>
                <span>Test with representative data</span>
                <i>
                  <Icon name="alert" /> Missing values
                </i>
                <i>
                  <Icon name="alert" /> Conflicting records
                </i>
              </div>
            </div>
            <svg className={s.joinOut} viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 10 L 100 10" />
            </svg>
            <div className={s.result}>
              <p>
                <Icon name="check" /> One row per item and location
              </p>
              <div className={s.resultTable}>
                {[
                  ["A1042", "Store 12", "14 Oct"],
                  ["A1042", "Store 18", "14 Oct"],
                  ["A1042", "Online", "14 Oct"],
                ].map((r) => (
                  <span key={r[1]} className={s.resultRow}>
                    {r.map((c) => (
                      <code key={c}>{c}</code>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The cadence: a day of runs on three lanes, and what needs confirming. */}
      <section className={s.cadSec} data-header="dark">
        <div className="container">
          <div className={s.cadHead}>
            <Title t={s3.title} className={s.h2} />
            <Body body={s3.body} className={s.cadBody} />
          </div>
          <RetailCadence />
        </div>
      </section>

      {/* Growth: one store first, then the rest; and what monitoring tells apart. */}
      <section className={s.growSec} data-header="dark">
        <div className={`container ${s.growGrid}`}>
          <div className={s.growViz}>
            <div
              className={s.roll}
              role="img"
              aria-label="Illustration: a stock comparison built first for one location, Store 12, from three sources; it answers the agreed question. The same workflow then repeats location by location with QuantumLoop. Monitoring shows each run: most complete; Store 18 completed but its file had empty rows, a source-data problem; Store 27 stopped at the transform step, a failed run."
            >
              <div className={s.rollHead}>
                <span className={s.rollIcon}>
                  <Icon name="loop" />
                </span>
                <span>
                  <b>Stock comparison</b>
                  <small>Repeated with QuantumLoop · one location at a time</small>
                </span>
                <span className={s.rollTally}>
                  <span data-s="ok">
                    <i />4 completed
                  </span>
                  <span data-s="data">
                    <i />1 source-data problem
                  </span>
                  <span data-s="fail">
                    <i />1 failed
                  </span>
                </span>
              </div>

              {/* The first: one destination, a small group of sources, a useful result. */}
              <div className={s.rollFirst}>
                <span className={s.rollBadge}>First useful output</span>
                <span className={s.rollSrcs}>
                  {(["sheet", "db", "globe"] as IconName[]).map((x) => (
                    <span key={x}>
                      <Icon name={x} />
                    </span>
                  ))}
                  <small>3 sources</small>
                </span>
                <span className={s.rollPipe}>
                  <i />
                </span>
                <span className={s.rollDest}>
                  <Icon name="table" />
                  <span>
                    <b>Store 12</b>
                    <small>One destination</small>
                  </span>
                </span>
                <span className={s.rollOk}>
                  <Icon name="check" />
                  Answers the agreed question
                </span>
              </div>

              <p className={s.rollThen}>
                <Icon name="loop" />
                Then the same steps for each location
              </p>

              <ul className={s.rollList}>
                {ROLL.map((r, i) => {
                  const [icon, label] = ROLL_STATE[r.state];
                  return (
                    <li key={r.name} className={s.rollRow} data-s={r.state} style={v({ "--i": i, "--p": r.p / 100 })}>
                      <span className={s.rollMark}>
                        <Icon name={icon} />
                      </span>
                      <span className={s.rollName}>
                        <b>{r.name}</b>
                        {r.note && <small>{r.note}</small>}
                      </span>
                      <span className={s.rollBar}>
                        <i />
                      </span>
                      <span className={s.rollState}>{label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <p className={s.growNote}>Illustration: made-up locations and runs</p>
          </div>
          <div className={s.growCopy}>
            <Title t={s4.title} className={s.h2} />
            <Body body={s4.body} />
          </div>
        </div>
      </section>

      {/* The related pages, as one shelf. */}
      <section className={s.shelfSec} data-header="dark" data-location="retail-related">
        <div className="container">
          <div className={s.shelfHead}>
            <SplitHeading className={s.h2}>
              {p.related.title[0]} <em>{p.related.title[1]}</em>
            </SplitHeading>
            <Reveal delay={0.08} y={28} rotateX={0}>
              <p className={s.shelfIntro}>{p.related.intro}</p>
            </Reveal>
          </div>
          <Reveal className={s.shelf} stagger={0.08} y={30} rotateX={0}>
            {related.map((c) => (
              <div key={c.href}>
                <Link href={c.href} className={s.shelfItem}>
                  <span className={s.shelfKind}>{c.kind}</span>
                  <span className={s.shelfIcon}>
                    <Icon name={c.icon} />
                  </span>
                  <b>{c.label}</b>
                  <span className={s.shelfText}>{c.text}</span>
                  <span className={s.shelfGo}>
                    <Icon name="arrow" />
                  </span>
                </Link>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
