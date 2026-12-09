import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { Actions, Body, Crumbs, Eyebrow, Note, Pills, Title } from "./parts";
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

const QUESTIONS: [IconName, string, string][] = [
  ["pin", "Which locations hold it?", "Store 12 · Store 18 · Online warehouse"],
  ["clock", "When was each source updated?", "06:00 · 05:40 · yesterday 23:10"],
  ["key", "How is it identified?", "A-1042 · A1042 · a-1042"],
];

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

const STORES = 30;
const LIT = [0, 1, 6, 7, 2, 12, 8, 13, 3, 18, 14, 9, 19, 24, 4, 15, 20, 25, 10, 5];

export function RetailPage() {
  const [s1, s2, s3, s4] = p.sections;
  const related = relatedCards(p.related.links);
  return (
    <>
      {/* The opening: the words centred, a bento of stock tiles below. */}
      <section className={s.hero} data-header="dark" aria-labelledby="rt-title">
        <div className="container">
          <div className={s.heroCopy}>
            <Crumbs name={p.name} />
            <h1 id="rt-title" className={s.heroTitle}>
              {p.hero.title} <em>{p.hero.em}</em>
            </h1>
            <p className={s.heroIntro}>{p.hero.intro}</p>
            <Actions location="retail-hero" className={s.heroActions} />
            <Pills items={p.hero.highlights} className={s.heroPills} />
          </div>

          <div className={s.bento} role="img" aria-label="Illustration: stock tiles for one made-up item. Stock at three locations, when each source was last updated (one is from yesterday), three spellings of the item's identifier matched to one, and a prepared comparison for the operations team.">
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
          <div className={s.heroNote}>
            <Note>Illustration: a made-up item, stores and numbers</Note>
          </div>
        </div>
      </section>

      {/* The first question, as a query with its three parts. */}
      <section className={s.askSec} data-header="dark">
        <div className={`container ${s.askGrid}`}>
          <div className={s.askCopy}>
            <Eyebrow>Where to start</Eyebrow>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <div className={s.query}>
            <div className={s.queryBar}>
              <Icon name="search" />
              <span>
                Stock review for item A-1042<i className={s.caret} aria-hidden="true" />
              </span>
            </div>
            <Reveal className={s.queryList} stagger={0.1} y={24} rotateX={0}>
              {QUESTIONS.map(([icon, q, a]) => (
                <div key={q} className={s.qRow}>
                  <span className={s.qIcon}>
                    <Icon name={icon} />
                  </span>
                  <b>{q}</b>
                  <span className={s.qAnswer}>{a}</span>
                </div>
              ))}
            </Reveal>
            <p className={s.queryFoot}>
              <Icon name="users" /> A comparison for your operations team
            </p>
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

      {/* The cadence: three ways to start, and what needs confirming. */}
      <section className={s.cadSec} data-header="dark">
        <div className="container">
          <div className={s.cadHead}>
            <Title t={s3.title} className={s.h2} />
            <Body body={s3.body} className={s.cadBody} />
          </div>
          <RetailCadence />
          <div className={s.confirm}>
            <p>
              <Icon name="flag" /> Needs specific confirmation
            </p>
            <span>Real-time inventory updates</span>
            <span>Write-back to commerce platforms</span>
          </div>
        </div>
      </section>

      {/* Growth: one store first, then the rest; and what monitoring tells apart. */}
      <section className={s.growSec} data-header="dark">
        <div className={`container ${s.growGrid}`}>
          <div className={s.growViz}>
            <div className={s.wall} role="img" aria-label="Illustration: a wall of made-up stores. One lights first, with its first useful output; the others light one by one as the process repeats with QuantumLoop.">
              {Array.from({ length: STORES }, (_, n) => {
                const at = LIT.indexOf(n);
                return <span key={n} className={s.store} data-first={n === 0 ? "" : undefined} data-lit={at > 0 ? "" : undefined} style={v({ "--i": at })} />;
              })}
              <span className={s.wallTag} data-first="">
                First useful output
              </span>
              <span className={s.wallTag}>
                <Icon name="loop" /> Repeat with QuantumLoop
              </span>
            </div>
            <div className={s.monitor} role="img" aria-label="Illustration: two monitoring entries. One run completed but its source file had empty rows, a source-data problem; another run failed at its transform step.">
              <p className={s.mon} data-tone="data">
                <Icon name="alert" />
                <span>
                  <b>Run completed</b>
                  <small>Store 18 file had empty rows · a source-data problem</small>
                </span>
              </p>
              <p className={s.mon} data-tone="fail">
                <Icon name="x" />
                <span>
                  <b>Run failed</b>
                  <small>Stopped at the transform step · a failed run</small>
                </span>
              </p>
            </div>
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
