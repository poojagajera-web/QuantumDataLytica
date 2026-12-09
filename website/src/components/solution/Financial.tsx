import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { Actions, Body, Crumbs, Eyebrow, Note, Pills, Title } from "./parts";
import { relatedCards } from "./relatedCards";
import s from "./Financial.module.scss";

// Financial Services (SEO/03 Solutions/05 Financial Services): a ledger and a terminal, in violet
// over the brand's cobalt. A split head over a terminal that standardizes dates, the signal as a
// form, the five steps as a sliding accordion, the controls as vault tiles with a reviewer's
// sign-off, and the runs as a ledger. Every file, record and run is made up.

const p = SOLUTIONS["financial-services"];

const TERM: [string, string, string?][] = [
  ["cmd", "run review-preparation"],
  ["step", "extract", "3 selected source files"],
  ["step", "transform", "standardize dates"],
  ["out", "12/10/2026", "2026-10-12"],
  ["out", "10 Oct 2026", "2026-10-10"],
  ["out", "2026.10.09", "2026-10-09"],
  ["step", "integrate", "one record set"],
  ["flag", "2 records", "prepared for an analyst"],
  ["done", "delivered for review"],
];

const PREPARED: [string, string, string, boolean][] = [
  ["R-2201", "2026-10-12", "4,180.00", false],
  ["R-2202", "2026-10-10", "92,400.00", true],
  ["R-2203", "2026-10-09", "610.50", false],
  ["R-2204", "2026-10-09", "—", true],
  ["R-2205", "2026-10-08", "2,975.25", false],
];

const STEPS: [IconName, string, string, string][] = [
  ["extract", "Extract", "Read the selected source files", "Which files, from which approved location"],
  ["transform", "Transform", "Standardize dates and formats", "One date format for every record"],
  ["integrate", "Integrate", "Bring the records together", "One set for the analyst to review"],
  ["analyse", "Analyze", "Summarize what the analyst sees", "The view your reviewers asked for"],
  ["score", "Score", "Only with an agreed meaning", "A score is only as useful as its agreed meaning"],
];

const VAULT: [IconName, string][] = [
  ["lock", "Encryption"],
  ["key", "Role-based access controls"],
  ["history", "Audit trails"],
];

const SIGNOFF = ["Permissions for the proposed process", "Data handling", "Fit for the proposed process"];

const RUNS: [string, string, string, string, "ok" | "miss" | "odd"][] = [
  ["Mon 12 Oct", "06:00", "Completed", "1,284 records", "ok"],
  ["Tue 13 Oct", "06:00", "Completed", "1,301 records", "ok"],
  ["Wed 14 Oct", "06:00", "Missed", "No run", "miss"],
  ["Thu 15 Oct", "06:00", "Completed", "212 records", "odd"],
  ["Fri 16 Oct", "06:00", "Completed", "1,296 records", "ok"],
];

export function FinancialPage() {
  const [s1, s2, s3, s4] = p.sections;
  const related = relatedCards(p.related.links);
  return (
    <>
      {/* The opening: a split head over a terminal and the records it prepares. */}
      <section className={s.hero} data-header="dark" aria-labelledby="fs-title">
        <div className="container">
          <div className={s.heroHead}>
            <div className={s.heroLeft}>
              <Crumbs name={p.name} />
              <h1 id="fs-title" className={s.heroTitle}>
                {p.hero.title} <em>{p.hero.em}</em>
              </h1>
            </div>
            <div className={s.heroRight}>
              <p className={s.heroIntro}>{p.hero.intro}</p>
              <Actions location="financial-services-hero" />
              <Pills items={p.hero.highlights} />
            </div>
          </div>

          <div className={s.term} role="img" aria-label="Illustration: a terminal runs a review-preparation workflow on made-up files. It extracts three selected source files, standardizes three date formats to one, combines the records and prepares two records for an analyst. Beside it, the prepared records, two marked for the analyst; whether they are exceptions is the analyst's decision.">
            <div className={s.termBar}>
              <span className={s.dots}>
                <i />
                <i />
                <i />
              </span>
              <span>review-preparation</span>
              <span className={s.termTag}>Illustration</span>
            </div>
            <div className={s.termPanes}>
              <div className={s.log}>
                {TERM.map(([kind, a, b], i) => (
                  <p key={a + i} className={s.line} data-kind={kind} style={v({ "--i": i })}>
                    {kind === "cmd" && <span className={s.prompt}>$</span>}
                    {kind === "step" && <span className={s.arrow}>→</span>}
                    {kind === "out" && <span className={s.pad} />}
                    {kind === "flag" && <span className={s.flagMark}>!</span>}
                    {kind === "done" && <span className={s.ok}>✓</span>}
                    <b>{a}</b>
                    {b && (
                      <span className={s.rest}>
                        {kind === "out" ? "→ " : ""}
                        {b}
                      </span>
                    )}
                  </p>
                ))}
                <span className={s.cursor} aria-hidden="true" />
              </div>
              <div className={s.ledger}>
                <p className={s.ledgerHead}>
                  <Icon name="table" /> Prepared for review
                </p>
                <div className={s.ledgerTable}>
                  <span className={s.lh}>Record</span>
                  <span className={s.lh}>Date</span>
                  <span className={s.lh}>Amount</span>
                  <span className={s.lh}>Analyst</span>
                  {PREPARED.map(([id, date, amt, flag]) => (
                    <span key={id} className={s.lr} data-flag={flag ? "" : undefined}>
                      <code>{id}</code>
                      <code>{date}</code>
                      <code>{amt}</code>
                      <span>{flag ? <i className={s.review}>To review</i> : <i className={s.none}>—</i>}</span>
                    </span>
                  ))}
                </div>
                <p className={s.ledgerFoot}>Exceptions, escalation and approval: your business decides</p>
              </div>
            </div>
          </div>
          <div className={s.heroNote}>
            <Note>Illustration: made-up files, records and amounts</Note>
          </div>
        </div>
      </section>

      {/* The signal, as a form to fill in before any workflow is built. */}
      <section className={s.signalSec} data-header="dark">
        <div className={`container ${s.signalGrid}`}>
          <div className={s.form} role="img" aria-label="Illustration: a signal definition form. A review question, the fields needed to answer it and the selected sources are filled in; exceptions, escalation and approval are marked as your business's decisions.">
            <p className={s.formHead}>
              <Icon name="doc" /> Signal definition
            </p>
            <div className={s.field}>
              <span>Review question</span>
              <p className={s.input}>Which records need an analyst&rsquo;s review this week?</p>
            </div>
            <div className={s.field}>
              <span>Fields needed</span>
              <p className={s.tags}>
                {["Record", "Date", "Amount", "Counterparty"].map((t) => (
                  <i key={t}>{t}</i>
                ))}
              </p>
            </div>
            <div className={s.field}>
              <span>Sources</span>
              <p className={s.input}>Selected source files</p>
            </div>
            <div className={s.fieldRow}>
              {["Exceptions", "Escalation", "Approval"].map((t) => (
                <div key={t} className={s.field}>
                  <span>{t}</span>
                  <p className={s.locked}>
                    <Icon name="lock" /> Your business
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className={s.signalCopy}>
            <Eyebrow>Where to start</Eyebrow>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
        </div>
      </section>

      {/* Five steps, each with its purpose, as a sliding accordion. */}
      <section className={s.stepsSec} data-header="dark">
        <div className="container">
          <div className={s.stepsHead}>
            <Title t={s2.title} className={s.h2} />
            <Body body={s2.body} />
          </div>
          <div className={s.acc}>
            {STEPS.map(([icon, name, purpose, note], i) => (
              <div key={name} className={s.panel} tabIndex={0} data-open={i === 0 ? "" : undefined} data-warn={name === "Score" ? "" : undefined}>
                <span className={s.pIcon}>
                  <Icon name={icon} />
                </span>
                <span className={s.pName}>{name}</span>
                <span className={s.pBody}>
                  <small>Purpose</small>
                  <b>{purpose}</b>
                  <span>{note}</span>
                  {name === "Score" && <em className={s.pWarn}>No installed fraud model or validated risk methodology is claimed.</em>}
                </span>
              </div>
            ))}
          </div>
          <p className={s.accHint}>Hover or focus a step to read its purpose</p>
        </div>
      </section>

      {/* The controls as vault tiles, beside your reviewers' sign-off. */}
      <section className={s.vaultSec} data-header="dark">
        <div className="container">
          <div className={s.vaultHead}>
            <Title t={s3.title} className={s.h2} />
            <Body body={s3.body} />
          </div>
          <div className={s.vaultGrid}>
            <Reveal className={s.vaults} stagger={0.08} y={30} rotateX={0}>
              {VAULT.map(([icon, name]) => (
                <div key={name} className={s.vault}>
                  <span className={s.dial}>
                    <Icon name={icon} />
                  </span>
                  <b>{name}</b>
                  <span className={s.confirmed}>
                    <Icon name="check" /> Confirmed platform capability
                  </span>
                </div>
              ))}
            </Reveal>
            <div className={s.signoff}>
              <p className={s.signHead}>
                <Icon name="users" /> Your reviewers assess
              </p>
              {SIGNOFF.map((t) => (
                <p key={t} className={s.signRow}>
                  <span className={s.box} />
                  {t}
                </p>
              ))}
              <p className={s.signLine}>
                <span>Security reviewer</span>
                <span>Compliance reviewer</span>
              </p>
            </div>
          </div>
          <p className={s.notClaimed}>
            Not claimed: <s>financial regulatory approval</s> <s>audit outcome</s> <s>compliance guarantee</s>
          </p>
        </div>
      </section>

      {/* The runs as a ledger: a missed run and an unexpected output among them. */}
      <section className={s.runSec} data-header="dark">
        <div className={`container ${s.runGrid}`}>
          <div className={s.runCopy}>
            <Title t={s4.title} className={s.h2} />
            <Body body={s4.body} />
            <div className={s.outside}>
              <p>Outside this example</p>
              <s>Automated trading</s>
              <s>Payment execution</s>
              <s>Fraud prevention outcomes</s>
            </div>
          </div>
          <div className={s.runViz}>
            <div className={s.runs} role="img" aria-label="Illustration: a week of made-up scheduled runs at 06:00. Four completed; Wednesday's run was missed, and Thursday's completed with far fewer records than usual, an unexpected output.">
              <p className={s.runsHead}>
                <Icon name="history" /> Run history
                <span>Scheduled · 06:00 daily</span>
              </p>
              <div className={s.runTable}>
                <span className={s.rh}>Day</span>
                <span className={s.rh}>Time</span>
                <span className={s.rh}>Status</span>
                <span className={s.rh}>Delivered</span>
                {RUNS.map(([day, time, status, out, tone]) => (
                  <span key={day} className={s.rr} data-tone={tone}>
                    <span>{day}</span>
                    <code>{time}</code>
                    <span>
                      <i className={s.st}>{status}</i>
                    </span>
                    <code>{out}</code>
                  </span>
                ))}
              </div>
            </div>
            <div className={s.agree}>
              {[
                ["x", "A missed run", "Who is told, and when to run it again"],
                ["alert", "An unexpected output", "Who checks it before anyone relies on it"],
              ].map(([icon, b, sm]) => (
                <p key={b} className={s.agreeRow}>
                  <Icon name={icon as IconName} />
                  <span>
                    <b>{b}</b>
                    <small>Your team agrees: {sm.toLowerCase()}</small>
                  </span>
                </p>
              ))}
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
