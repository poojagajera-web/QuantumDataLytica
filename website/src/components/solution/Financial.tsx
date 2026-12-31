import type { ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { BRANDS } from "@/components/home/integrationLogos";
import { SOLUTIONS } from "@/content/solutions";
import { Body, Note, Title } from "./parts";
import { SolutionHero } from "./Hero";
import { rosette, wavePeriod } from "./guilloche";
import s from "./Financial.module.scss";

// Financial Services (SEO/03 Solutions/05 Financial Services), in violet over the brand's cobalt,
// with engraved line work as on a statement. The opening's review pack; one of its records
// followed through the five steps, a paper slip for what each step leaves; the marketplace's
// invoice and exchange rate machines at work; and three platform features as ledger rows. The
// machines are real (content/catalog.ts); every file, record, client, amount and rate is made up.

const p = SOLUTIONS["financial-services"];

// ---------- Engraving ----------
const ROSETTE = rosette(36, 22, 44);
const WAVES = wavePeriod(64, 60, 7);

/** An engraved rosette (decoration only). */
function Rosette({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-72 -72 144 144" aria-hidden="true">
      {ROSETTE.map((c, i) => (
        <circle key={i} cx={c.cx} cy={c.cy} r={c.r} />
      ))}
      <circle r="70" />
      <circle r="66" />
    </svg>
  );
}

/** A band of engraved waves, repeating across its width (decoration only). */
function WaveBand({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <defs>
        <pattern id={id} width="64" height="60" patternUnits="userSpaceOnUse">
          {WAVES.map((d) => (
            <path key={d} d={d} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// ---------- The opening: a review pack ----------
const FILES = ["branch_03.csv", "branch_07.xlsx", "payments_wk42.csv"];
// Each record's date as its source wrote it, then in the one agreed format.
const PACK: { id: string; raw: string; date: string; amt: string; review: boolean }[] = [
  { id: "R-2201", raw: "12/10/2026", date: "2026-10-12", amt: "4,180.00", review: false },
  { id: "R-2202", raw: "10 Oct 2026", date: "2026-10-10", amt: "92,400.00", review: true },
  { id: "R-2203", raw: "2026.10.09", date: "2026-10-09", amt: "610.50", review: false },
  { id: "R-2204", raw: "09-Oct-26", date: "2026-10-09", amt: "—", review: true },
  { id: "R-2205", raw: "Oct 8, 2026", date: "2026-10-08", amt: "2,975.25", review: false },
];

// ---------- One record, step by step ----------
// Record R-2202 from the pack above: what each step leaves of it.
const Row = ({ k, children, changed }: { k: string; children: ReactNode; changed?: boolean }) => (
  <span className={s.slipRow} data-new={changed ? "" : undefined}>
    {k}
    <b>{children}</b>
  </span>
);
const BRANCHES = [38, 52, 30, 61, 44, 27, 88, 35, 49];
const STEPS: { icon: IconName; name: string; line: string; slip: ReactNode }[] = [
  {
    icon: "extract",
    name: "Extract",
    line: "Reads the branch's file as it is.",
    slip: (
      <>
        <Row k="Date">10 Oct 2026</Row>
        <Row k="Amount">92400</Row>
        <Row k="Branch">Br. 7</Row>
      </>
    ),
  },
  {
    icon: "transform",
    name: "Transform",
    line: "Puts dates, amounts and names in one format.",
    slip: (
      <>
        <Row k="Date" changed>
          2026-10-10
        </Row>
        <Row k="Amount" changed>
          92,400.00
        </Row>
        <Row k="Branch" changed>
          Branch 7
        </Row>
      </>
    ),
  },
  {
    icon: "integrate",
    name: "Integrate",
    line: "Adds it to the records from every branch.",
    slip: (
      <span className={s.slipSet}>
        <b>1,284</b>
        records, 9 branches
      </span>
    ),
  },
  {
    icon: "analyse",
    name: "Analyze",
    line: "Adds up each branch for the report.",
    slip: (
      <span className={s.slipBars}>
        <span>
          {BRANCHES.map((h, i) => (
            <i key={i} data-on={i === 6 ? "" : undefined} style={v({ height: `${h}%` })} />
          ))}
        </span>
        Total by branch
      </span>
    ),
  },
  {
    icon: "score",
    name: "Score",
    line: "Marks it, because it is over the limit you set.",
    slip: (
      <>
        <Row k="Your limit">50,000.00</Row>
        <Row k="Amount">92,400.00</Row>
        <span className={s.stamp}>To review</span>
      </>
    ),
  },
];

// ---------- Invoices and exchange rates ----------
const SHEETS = BRANDS.find((b) => b.key === "sheets");
const CLIENTS: [string, string][] = [
  ["Maple & Co", "1,840.00"],
  ["Harbor Foods", "620.00"],
  ["Lindgren Studio", "2,310.00"],
];
const RATES: [string, string, string][] = [
  ["EUR", "Euro", "0.9214"],
  ["GBP", "British pound", "0.7836"],
  ["INR", "Indian rupee", "84.0520"],
  ["JPY", "Japanese yen", "149.3100"],
  ["CHF", "Swiss franc", "0.8641"],
];

export function FinancialPage() {
  const [s1, s2] = p.sections;
  return (
    <>
      {/* The shared opening: a review pack, its dates turning into one format, its source files
          behind it. */}
      <SolutionHero
        slug="financial-services"
        className={s.hero}
        label="Illustration: a review pack prepared from three made-up source files. Each record's date, written differently by each source, is standardized to one format; two records are marked for an analyst's review, and the analyst's sign-off line is empty."
        note="Illustration: made-up files, records and amounts"
        visual={
          <div className={s.pack}>
            <div className={s.files} aria-hidden="true">
              {FILES.map((f, i) => (
                <span key={f} className={s.file} style={v({ "--i": i })}>
                  <Icon name="sheet" />
                  <span>
                    <b>{f}</b>
                    <small>Source file</small>
                  </span>
                </span>
              ))}
            </div>

            <div className={s.sheet} data-header="light">
              <div className={s.sheetHead} data-header="dark">
                <WaveBand id="fs-band-pack" className={s.band} />
                <span className={s.sheetTitle}>
                  <small>Prepared for review</small>
                  <b>Review pack</b>
                </span>
                <Rosette className={s.seal} />
              </div>
              <div className={s.sheetMeta}>
                <span>
                  <small>Sources</small>3 files
                </span>
                <span>
                  <small>Dates</small>One format
                </span>
                <span>
                  <small>For</small>Analyst review
                </span>
              </div>
              <div className={s.sheetTable}>
                {["Record", "Date", "Amount", "Analyst"].map((h) => (
                  <span key={h} className={s.sth}>
                    {h}
                  </span>
                ))}
                {PACK.map((r, i) => (
                  <span key={r.id} className={s.str} data-review={r.review ? "" : undefined} style={v({ "--i": i })}>
                    <code>{r.id}</code>
                    <span className={s.date}>
                      <code data-k="raw">{r.raw}</code>
                      <code data-k="iso">{r.date}</code>
                    </span>
                    <code className={s.amt}>{r.amt}</code>
                    <span>{r.review ? <i className={s.toReview}>To review</i> : <i className={s.dash}>—</i>}</span>
                  </span>
                ))}
              </div>
              <div className={s.sheetFoot}>
                <span>Your analysts decide what happens next</span>
                <span className={s.sign}>
                  <i />
                  <small>Analyst</small>
                </span>
              </div>
            </div>
          </div>
        }
      />

      {/* One record of the pack, followed through the five steps. */}
      <section className={s.stepsSec} data-header="dark" data-location="financial-steps">
        <div className="container">
          <div className={s.stepsHead}>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <Reveal y={50} rotateX={0}>
            <div
              className={s.lineage}
              role="img"
              aria-label="Illustration: one made-up record followed through five steps. Extract reads it from a branch's file. Transform puts its date, amount and branch name in one format. Integrate adds it to 1,284 records from nine branches. Analyze adds up each branch for the report. Score marks it for review, because its amount of 92,400 is over a limit of 50,000."
            >
              <div className={s.lineageBar}>
                <span>
                  <Icon name="doc" />
                  Record R-2202
                </span>
                <small>From branch_07.xlsx, row 14</small>
              </div>
              <div className={s.cols}>
                <span className={s.spine}>
                  <i />
                </span>
                {STEPS.map((x, i) => (
                  <div key={x.name} className={s.col} style={v({ "--i": i })}>
                    <span className={s.node}>
                      <Icon name={x.icon} />
                    </span>
                    <b className={s.colName}>{x.name}</b>
                    <span className={s.slip} data-header="light" data-stack={x.name === "Integrate" ? "" : undefined}>
                      {x.slip}
                    </span>
                    <p>{x.line}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <div className={s.under}>
            <Note>Illustration: a made-up record, branches and limit</Note>
          </div>
        </div>
      </section>

      {/* The invoice machines and the exchange rate machine, each at work, with its link. */}
      <section className={s.moneySec} data-header="dark" data-location="financial-machines">
        <div className="container">
          <div className={s.stepsHead}>
            <Title t={s2.title} className={s.h2} />
            <Body body={s2.body} />
          </div>
          <div className={s.money}>
            <Reveal className={s.moneyCard} y={50} rotateX={0}>
              <div className={s.bill} role="img" aria-label="Illustration: a row of a Google Sheet, for a made-up client, becomes invoice 1048 for 1,840 dollars as a PDF, which Gmail sends to the client.">
                <div className={s.rows}>
                  <p>
                    {SHEETS && (
                      <span className={s.sheetsMark} style={v({ "--bg": SHEETS.bg })}>
                        <svg viewBox={SHEETS.view} aria-hidden="true">
                          <path d={SHEETS.d} />
                        </svg>
                      </span>
                    )}
                    Google Sheet
                  </p>
                  {CLIENTS.map(([who, sum], i) => (
                    <span key={who} data-on={i ? undefined : ""}>
                      {who}
                      <b>{sum}</b>
                    </span>
                  ))}
                </div>
                <span className={s.hop}>
                  <Icon name="arrow" />
                </span>
                <div className={s.invoice} data-header="light">
                  <span className={s.invHead}>
                    <WaveBand id="fs-band-inv" className={s.band} />
                    <b>Invoice</b>
                    <Rosette className={s.seal} />
                  </span>
                  <span className={s.invTo}>
                    <b>Maple &amp; Co</b>
                    <code>No. 1048</code>
                  </span>
                  <span className={s.invRow}>
                    Consulting, October <b>1,600.00</b>
                  </span>
                  <span className={s.invRow}>
                    Travel <b>240.00</b>
                  </span>
                  <span className={s.invTotal}>
                    Total <b>$1,840.00</b>
                  </span>
                </div>
                <span className={s.hop}>
                  <Icon name="arrow" />
                </span>
                <div className={s.mail}>
                  <p>
                    <img src="/brand/apps/gmail.svg" alt="" width={26} height={20} />
                    Gmail
                  </p>
                  <span>
                    To <b>Maple &amp; Co</b>
                  </span>
                  <span className={s.clip}>
                    <i>PDF</i>
                    invoice-1048
                  </span>
                  <span className={s.sent}>
                    <Icon name="check" />
                    Sent
                  </span>
                </div>
              </div>
              <div className={s.caps}>
                <Link href="/marketplace/?machine=239" className={s.cap}>
                  <b>Wave Invoices Draft</b>
                  Turns each row of a Google Sheet into an invoice and saves it as a PDF.
                  <Icon name="arrow" />
                </Link>
                <Link href="/marketplace/?machine=240" className={s.cap}>
                  <b>Wave Invoice Send</b>
                  Emails each PDF to its client through Gmail.
                  <Icon name="arrow" />
                </Link>
              </div>
            </Reveal>
            <Reveal className={s.moneyCard} y={50} rotateX={0} delay={0.1}>
              <div className={s.board} role="img" aria-label="Illustration: an exchange rate board with made-up rates for one US dollar in euros, British pounds, Indian rupees, Japanese yen and Swiss francs.">
                <p>
                  1 US dollar
                  <small>14 Oct 2026</small>
                </p>
                {RATES.map(([code, name, rate], i) => (
                  <span key={code} className={s.rate} style={v({ "--i": i })}>
                    <b>{code}</b>
                    <small>{name}</small>
                    <span className={s.flaps}>
                      {[...rate].map((c, k) => (
                        <i key={k} data-dot={c === "." ? "" : undefined}>
                          {c}
                        </i>
                      ))}
                    </span>
                  </span>
                ))}
              </div>
              <div className={s.caps}>
                <Link href="/marketplace/?machine=464" className={s.cap}>
                  <b>Global Exchange Rates</b>
                  Today&apos;s and past official rates, from central banks and financial institutions.
                  <Icon name="arrow" />
                </Link>
              </div>
            </Reveal>
          </div>
          <div className={s.under}>
            <Note>Illustration: a made-up client, invoice and rates</Note>
          </div>

          {/* Three platform features, as ledger rows. */}
          <ul className={s.ledger}>
            {p.more.map((c) => (
              <li key={c.href}>
                <Link href={c.href}>
                  <b>
                    <Icon name={c.icon} />
                    {c.label}
                  </b>
                  <span>{c.text}</span>
                  <i>
                    <Icon name="arrow" />
                  </i>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
