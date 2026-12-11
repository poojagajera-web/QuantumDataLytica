import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { Body, Eyebrow, Title } from "./parts";
import { SolutionHero } from "./Hero";
import { relatedCards } from "./relatedCards";
import { rosette, wavePeriod } from "./guilloche";
import s from "./Financial.module.scss";

// Financial Services (SEO/03 Solutions/05 Financial Services), in violet over the brand's cobalt,
// with engraved line work as on a statement. One idea runs through the page: what the platform
// does is drawn on dark panels; what your people decide is drawn on paper (the signal's
// decisions, the reviewers' sign-off). The opening's review pack, a term sheet for the signal,
// one record's lineage through the five steps, the controls with a working proof each, and a
// week of run evidence. Every file, record, amount and run is made up.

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
const FILES = ["ledger_oct.csv", "custody_export.xlsx", "payments_wk42.csv"];
// Each record's date as its source wrote it, then in the one agreed format.
const PACK: { id: string; raw: string; date: string; amt: string; review: boolean }[] = [
  { id: "R-2201", raw: "12/10/2026", date: "2026-10-12", amt: "4,180.00", review: false },
  { id: "R-2202", raw: "10 Oct 2026", date: "2026-10-10", amt: "92,400.00", review: true },
  { id: "R-2203", raw: "2026.10.09", date: "2026-10-09", amt: "610.50", review: false },
  { id: "R-2204", raw: "09-Oct-26", date: "2026-10-09", amt: "—", review: true },
  { id: "R-2205", raw: "Oct 8, 2026", date: "2026-10-08", amt: "2,975.25", review: false },
];

// ---------- The signal ----------
const FIELDS = ["Record", "Date", "Amount", "Counterparty"];
const DECISIONS = ["Exceptions", "Escalation", "Approval"];

// ---------- The five steps ----------
const STEPS: [IconName, string, string, string][] = [
  ["extract", "Extract", "Read the selected source files", "Which files, from which approved location"],
  ["transform", "Transform", "Standardize dates and formats", "One date format for every record"],
  ["integrate", "Integrate", "Bring the records together", "One set for the analyst to review"],
  ["analyse", "Analyze", "Summarize what the analyst sees", "The view your reviewers asked for"],
  ["score", "Score", "Only with an agreed meaning", "A score is only as useful as its agreed meaning"],
];
const SUMMARY = [62, 38, 84, 27, 51];

// ---------- The controls ----------
const ROLES: [string, boolean, boolean, boolean][] = [
  ["Analyst", true, false, false],
  ["Reviewer", true, true, false],
  ["Admin", true, true, true],
];
const AUDIT: [string, string][] = [
  ["06:04", "Workflow run completed"],
  ["09:12", "Analyst opened the review pack"],
  ["09:30", "Admin changed a role"],
];
const SIGNOFF = ["Permissions for the proposed process", "Data handling", "Fit for the proposed process"];

// ---------- The run evidence ----------
type Tone = "ok" | "miss" | "odd";
const RUNS: { day: string; date: string; n: number | null; tone: Tone }[] = [
  { day: "Mon", date: "12 Oct", n: 1284, tone: "ok" },
  { day: "Tue", date: "13 Oct", n: 1301, tone: "ok" },
  { day: "Wed", date: "14 Oct", n: null, tone: "miss" },
  { day: "Thu", date: "15 Oct", n: 212, tone: "odd" },
  { day: "Fri", date: "16 Oct", n: 1296, tone: "ok" },
];
const RUN_MAX = 1400;
const USUAL: [number, number] = [1250, 1320];

export function FinancialPage() {
  const [s1, s2, s3, s4] = p.sections;
  const related = relatedCards(p.related.links);
  return (
    <>
      {/* The shared opening: a review pack, its dates turning into one format, its source files
          behind it. */}
      <SolutionHero
        slug="financial-services"
        className={s.hero}
        label="Illustration: a review pack prepared from three made-up source files. Each record's date, written differently by each source, is standardized to one format; two records are marked for an analyst's review. Exceptions, escalation and approval stay with your business, and the analyst's sign-off line is empty."
        note="Illustration: made-up files, records and amounts"
        visual={
          <div className={s.pack}>
            <div className={s.files} aria-hidden="true">
              {FILES.map((f, i) => (
                <span key={f} className={s.file} style={v({ "--i": i })}>
                  <Icon name="sheet" />
                  <span>
                    <b>{f}</b>
                    <small>Selected source</small>
                  </span>
                </span>
              ))}
            </div>

            <div className={s.sheet}>
              <div className={s.sheetHead}>
                <WaveBand id="fs-band-pack" className={s.band} />
                <span className={s.sheetTitle}>
                  <small>Prepared for review</small>
                  <b>Review pack</b>
                </span>
                <Rosette className={s.seal} />
              </div>
              <div className={s.sheetMeta}>
                <span>
                  <small>Sources</small>3 selected files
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
                <span>Exceptions, escalation and approval: your business decides</span>
                <span className={s.sign}>
                  <i />
                  <small>Analyst</small>
                </span>
              </div>
            </div>
          </div>
        }
      />

      {/* The signal, as a term sheet: drafted on paper before any workflow is built. */}
      <section className={s.signalSec} data-header="dark">
        <div className={`container ${s.signalGrid}`}>
          <div className={s.termWrap}>
            <div
              className={s.paper}
              role="img"
              aria-label="Illustration: a signal definition, drafted before any workflow is built. The review question: which records need an analyst's review this week? The fields needed: record, date, amount and counterparty. The sources: selected source files. Exceptions, escalation and approval are each left for your business to decide and sign."
            >
              <Rosette className={s.watermark} />
              <div className={s.paperHead}>
                <span>
                  <small>Before any workflow is built</small>
                  <b>Signal definition</b>
                </span>
                <span className={s.stamp}>Draft</span>
              </div>
              <dl className={s.terms}>
                <div>
                  <dt>Review question</dt>
                  <dd className={s.question}>&ldquo;Which records need an analyst&rsquo;s review this week?&rdquo;</dd>
                </div>
                <div>
                  <dt>Fields needed</dt>
                  <dd className={s.fieldChips}>
                    {FIELDS.map((t, i) => (
                      <span key={t} style={v({ "--i": i })}>
                        <Icon name="check" />
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>Sources</dt>
                  <dd className={s.sourceList}>
                    Selected source files
                    <span>
                      {FILES.map((f) => (
                        <code key={f}>{f}</code>
                      ))}
                    </span>
                  </dd>
                </div>
              </dl>
              <div className={s.decide}>
                <p className={s.decideHead}>
                  <Icon name="lock" />
                  Decisions for your business
                </p>
                <div className={s.decideRow}>
                  {DECISIONS.map((t) => (
                    <span key={t}>
                      <b>{t}</b>
                      <i />
                      <small>Your business</small>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className={s.signalCopy}>
            <Eyebrow>Where to start</Eyebrow>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
        </div>
      </section>

      {/* One record's lineage: the five steps on one line, what each contributes beneath it. */}
      <section className={s.stepsSec} data-header="dark">
        <div className="container">
          <div className={s.stepsHead}>
            <Title t={s2.title} className={s.h2} />
            <Body body={s2.body} />
          </div>
          <div
            className={s.lineage}
            role="img"
            aria-label="Illustration: one made-up record's lineage through five Quantum Machines connected in Workflow Designer, each with a documented purpose. Extract reads three selected source files. Transform standardizes dates, for example 12/10/2026 to 2026-10-12. Integrate brings them into one record set of 1,284 records. Analyze summarizes what the analyst sees, by counterparty. Score shows no value: a score is only as useful as its agreed meaning, and no installed fraud model or validated risk methodology is claimed."
          >
            <div className={s.lineageBar}>
              <span>
                <Icon name="canvas" />
                One record, step by step
              </span>
              <small>Quantum Machines · connected in Workflow Designer</small>
            </div>
            <div className={s.cols}>
              <span className={s.spine}>
                <i />
              </span>
              {STEPS.map(([icon, name, purpose, note], i) => (
                <div key={name} className={s.col} data-k={name === "Score" ? "score" : undefined} style={v({ "--i": i })}>
                  <span className={s.node}>
                    <Icon name={icon} />
                  </span>
                  <b className={s.colName}>{name}</b>
                  <div className={s.contrib}>
                    {i === 0 && (
                      <span className={s.cFiles}>
                        {FILES.map((f) => (
                          <code key={f}>
                            <Icon name="sheet" />
                            {f}
                          </code>
                        ))}
                      </span>
                    )}
                    {i === 1 && (
                      <span className={s.cDates}>
                        {PACK.slice(0, 3).map((r) => (
                          <span key={r.id}>
                            <code>{r.raw}</code>
                            <Icon name="arrow" />
                            <code data-k="iso">{r.date}</code>
                          </span>
                        ))}
                      </span>
                    )}
                    {i === 2 && (
                      <span className={s.cSet}>
                        <b>1,284</b>
                        <small>records in one set</small>
                        <span>
                          <i />
                          <i />
                          <i />
                        </span>
                      </span>
                    )}
                    {i === 3 && (
                      <span className={s.cBars}>
                        <span>
                          {SUMMARY.map((h, k) => (
                            <i key={k} style={v({ height: `${h}%` })} />
                          ))}
                        </span>
                        <small>By counterparty</small>
                      </span>
                    )}
                    {i === 4 && (
                      <span className={s.cScore}>
                        <svg viewBox="0 0 120 70">
                          <path d="M10 64 A50 50 0 0 1 110 64" pathLength={1} />
                        </svg>
                        <b>—</b>
                        <small>Needs an agreed meaning</small>
                      </span>
                    )}
                  </div>
                  <p className={s.purpose}>
                    <small>Purpose</small>
                    {purpose}
                  </p>
                  <p className={s.colNote}>{note}</p>
                  {name === "Score" && <p className={s.claim}>No installed fraud model or validated risk methodology is claimed.</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The controls: each confirmed capability with a working proof; your reviewers' sign-off on
          paper, still pending. */}
      <section className={s.vaultSec} data-header="dark">
        <div className={`container ${s.vaultGrid}`}>
          <div className={s.vaultCopy}>
            <Title t={s3.title} className={s.h2} />
            <Body body={s3.body} />
            <p className={s.notClaimed}>
              <span>Not claimed</span>
              <s>Financial regulatory approval</s>
              <s>Audit outcome</s>
              <s>Compliance guarantee</s>
            </p>
          </div>
          <div className={s.vaultViz}>
            <div
              className={s.controls}
              role="img"
              aria-label="Illustration: three confirmed platform capabilities, each with a made-up example. Encryption turns a record into unreadable text. Role-based access controls give an analyst, a reviewer and an admin different rights to view, run and edit. Audit trails list who did what, and when."
            >
              <p className={s.controlsHead}>
                <span className={s.ctlIcon}>
                  <Icon name="shield" />
                </span>
                <b>Platform controls</b>
                <span className={s.confirmed}>
                  <Icon name="check" /> Confirmed platform capabilities
                </span>
              </p>

              <div className={s.ctl}>
                <span className={s.ctlName}>
                  <Icon name="lock" />
                  Encryption
                </span>
                <span className={s.cipher}>
                  <code data-k="plain">R-2202 · 92,400.00</code>
                  <code data-k="enc">c3f9·81ae·0b47·d2e6·5a10</code>
                </span>
              </div>

              <div className={s.ctl}>
                <span className={s.ctlName}>
                  <Icon name="key" />
                  Role-based access controls
                </span>
                <span className={s.matrix}>
                  <span className={s.mHead}>
                    <span />
                    <span>View</span>
                    <span>Run</span>
                    <span>Edit</span>
                  </span>
                  {ROLES.map(([role, ...can]) => (
                    <span key={role} className={s.mRow}>
                      <span>{role}</span>
                      {can.map((on, k) => (
                        <i key={k} data-on={on ? "" : undefined} />
                      ))}
                    </span>
                  ))}
                </span>
              </div>

              <div className={s.ctl}>
                <span className={s.ctlName}>
                  <Icon name="history" />
                  Audit trails
                </span>
                <span className={s.audit}>
                  {AUDIT.map(([t, what], k) => (
                    <span key={t} style={v({ "--i": k })}>
                      <code>{t}</code>
                      {what}
                    </span>
                  ))}
                </span>
              </div>
            </div>

            <div className={s.signoff}>
              <p className={s.signHead}>
                <Icon name="users" />
                Your reviewers assess
                <span className={s.pending}>Assessment pending</span>
              </p>
              <div className={s.signItems}>
                {SIGNOFF.map((t) => (
                  <p key={t} className={s.signRow}>
                    <span className={s.box} />
                    {t}
                  </p>
                ))}
              </div>
              <p className={s.signLines}>
                <span>Security reviewer</span>
                <span>Compliance reviewer</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* A week of run evidence: records delivered per run against the usual range; the missed
          run and the unexpected output carry what your team agrees. */}
      <section className={s.runSec} data-header="dark">
        <div className="container">
          <div className={s.runHead}>
            <Title t={s4.title} className={s.h2} />
            <Body body={s4.body} />
          </div>
          <div
            className={s.evidence}
            role="img"
            aria-label="Illustration: a week of made-up runs of a review-preparation workflow, scheduled at 06:00 daily, with the records each delivered against the usual range of about 1,250 to 1,320. Monday, Tuesday and Friday are in range. Wednesday's run was missed: your team agrees who is told, and when to run it again. Thursday's run completed with 212 records, an unexpected output: your team agrees who checks it before anyone relies on it."
          >
            <div className={s.evBar}>
              <span>
                <Icon name="history" />
                Run history · review-preparation
              </span>
              <span className={s.evMeta}>
                <code>Scheduled · 06:00 daily</code>
                <span className={s.live}>
                  <i />
                  Monitoring
                </span>
              </span>
            </div>

            <div className={s.chart}>
              <span className={s.axis}>
                {[1400, 1050, 700, 350, 0].map((n) => (
                  <small key={n}>{n.toLocaleString("en-US")}</small>
                ))}
              </span>
              <div className={s.plot} style={v({ "--lo": USUAL[0] / RUN_MAX, "--hi": USUAL[1] / RUN_MAX })}>
                {[0.25, 0.5, 0.75].map((f) => (
                  <i key={f} className={s.gridLine} style={v({ bottom: `${f * 100}%` })} />
                ))}
                <span className={s.usual}>
                  <small>Usual range</small>
                </span>
                {RUNS.map((r, i) => (
                  <div key={r.day} className={s.dayCol} data-tone={r.tone} style={v({ "--i": i })}>
                    {r.n !== null ? (
                      <span className={s.barV} style={v({ "--h": r.n / RUN_MAX })}>
                        <b>{r.n.toLocaleString("en-US")}</b>
                      </span>
                    ) : (
                      <span className={s.gap}>
                        <Icon name="x" />
                        No run
                      </span>
                    )}
                    {r.tone !== "ok" && (
                      <span className={s.note}>
                        <span className={s.noteIcon}>
                          <Icon name={r.tone === "miss" ? "x" : "alert"} />
                        </span>
                        <b>{r.tone === "miss" ? "A missed run" : "An unexpected output"}</b>
                        <small>{r.tone === "miss" ? "Your team agrees who is told, and when to run it again." : "Far fewer records than usual. Your team agrees who checks it before anyone relies on it."}</small>
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <span />
              <div className={s.days}>
                {RUNS.map((r) => (
                  <span key={r.day} data-tone={r.tone}>
                    <b>
                      {r.day} {r.date}
                    </b>
                    <i>{r.tone === "miss" ? "Missed" : "Completed"}</i>
                  </span>
                ))}
              </div>
            </div>

            <div className={s.evFoot}>
              <span>Outside this example</span>
              <s>Automated trading</s>
              <s>Payment execution</s>
              <s>Fraud prevention outcomes</s>
              <b>
                <Icon name="users" />
                The proposed job: preparation for human review
              </b>
            </div>
          </div>
        </div>
      </section>

      {/* The related pages, as ledger rows. */}
      <section className={s.relSec} data-header="dark" data-location="financial-services-related">
        <div className="container">
          <div className={s.relHead}>
            <SplitHeading className={s.h2}>
              {p.related.title[0]} <em>{p.related.title[1]}</em>
            </SplitHeading>
            <Reveal delay={0.08} y={28} rotateX={0}>
              <p className={s.relIntro}>{p.related.intro}</p>
            </Reveal>
          </div>
          <div className={s.relTable}>
            <p className={s.relCols} aria-hidden="true">
              <span>Type</span>
              <span>Page</span>
              <span>Covers</span>
              <span />
            </p>
            <Reveal stagger={0.07} y={24} rotateX={0}>
              {related.map((c) => (
                <div key={c.href}>
                  <Link href={c.href} className={s.relRow}>
                    <code>{c.kind}</code>
                    <b>
                      <Icon name={c.icon} />
                      {c.label}
                    </b>
                    <span>{c.text}</span>
                    <i>
                      <Icon name="arrow" />
                    </i>
                  </Link>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
