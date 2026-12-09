import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { Actions, Body, Crumbs, Eyebrow, Note, Pills, Title } from "./parts";
import { Related } from "./Related";
import { relatedCards } from "./relatedCards";
import s from "./Healthcare.module.scss";

// Healthcare (SEO/03 Solutions/02 Healthcare): a light, clinical page. A prepared dataset on a
// white sheet in the opening, the template as a spec sheet, preparation and judgment on two
// sides of one split, the controls as a table, and the handoff as a timeline beside a run log.
// Every picture is illustrative: made-up study rows, not patient data.

const p = SOLUTIONS.healthcare;

const ROWS: [string, string, string, string, "ok" | "flag"][] = [
  ["Site A", "S-014", "Visit 2", "4.8", "ok"],
  ["Site A", "S-022", "Visit 2", "5.1", "ok"],
  ["Site B", "S-031", "Visit 1", "—", "flag"],
  ["Site B", "S-035", "Visit 2", "4.6", "ok"],
  ["Site C", "S-040", "Visit 1", "12.9", "flag"],
  ["Site C", "S-047", "Visit 2", "5.0", "ok"],
];

const SPEC: [IconName, string, string][] = [
  ["file", "Source formats", "The actual formats of your study files"],
  ["transform", "Cleaning rules", "What counts as clean, agreed with reviewers"],
  ["report", "Destination", "Where the prepared dataset goes"],
];

const CONTROLS: [string, string, string][] = [
  ["Encryption", "In transit and at rest", "Fit for the data you plan to use"],
  ["Access", "Role-based access controls", "Who may see which data"],
  ["Activity", "Audit trails", "Which records you need kept"],
  ["Retention", "—", "How long data is kept"],
  ["Contracts", "—", "What your agreements require"],
  ["Deployment", "—", "Where the workflow may run"],
];

const HANDOFF: [IconName, string, string][] = [
  ["user", "Source owner", "Who owns each source"],
  ["transform", "Allowed transformations", "Which changes are permitted"],
  ["canvas", "Visual sequence", "Built in Workflow Designer"],
  ["users", "Output recipient", "Who receives the prepared data"],
];

const LOG: [string, string, string][] = [
  ["06:00:02", "Run started", "Scheduled"],
  ["06:00:41", "Extract", "3 sources read"],
  ["06:02:15", "Transform", "Cleaning rules applied"],
  ["06:02:58", "Integrate", "Sources combined"],
  ["06:03:10", "Deliver", "Sent to the review team"],
];

export function HealthcarePage() {
  const [s1, s2, s3, s4] = p.sections;
  return (
    <>
      {/* The opening, light: the words left, a prepared dataset right. */}
      <section className={s.hero} aria-labelledby="hc-title">
        <div className={s.heroFrame} data-header="light">
          <div className={`container ${s.heroGrid}`}>
            <div className={s.heroCopy}>
              <Crumbs name={p.name} light />
              <h1 id="hc-title" className={s.heroTitle}>
                {p.hero.title} <em>{p.hero.em}</em>
              </h1>
              <p className={s.heroIntro}>{p.hero.intro}</p>
              <Actions location="healthcare-hero" light />
              <Pills items={p.hero.highlights} light />
            </div>
            <div className={s.sheet} role="img" aria-label="Illustration: a prepared dataset with made-up rows from three study sites; most rows are ready and two are flagged for the reviewer, one with a missing value and one outside the expected range.">
              <div className={s.sheetTop}>
                <span className={s.sheetIcon}>
                  <Icon name="table" />
                </span>
                <span>
                  <b>Prepared dataset</b>
                  <small>Three sites · combined</small>
                </span>
                <span className={s.stamp}>For qualified review</span>
              </div>
              <div className={s.table}>
                <span className={s.th}>Site</span>
                <span className={s.th}>Subject</span>
                <span className={s.th}>Visit</span>
                <span className={s.th}>Value</span>
                <span className={s.th}>Status</span>
                {ROWS.map(([site, id, visit, val, st], i) => (
                  <span key={id} className={s.tr} data-flag={st === "flag" ? "" : undefined} style={v({ "--i": i })}>
                    <span>{site}</span>
                    <span className={s.mono}>{id}</span>
                    <span>{visit}</span>
                    <span className={s.mono}>{val}</span>
                    <span>
                      <i className={s.status}>{st === "flag" ? "For reviewer" : "Ready"}</i>
                    </span>
                  </span>
                ))}
                <span className={s.scan} aria-hidden="true" />
              </div>
              <Note light>Illustration: made-up rows, not patient data</Note>
            </div>
          </div>
        </div>
      </section>

      {/* The template as a spec sheet. */}
      <section className={s.specSec} data-header="dark">
        <div className={`container ${s.specGrid}`}>
          <div className={s.specCopy}>
            <Eyebrow>Template</Eyebrow>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <div className={s.spec}>
            <div className={s.specHead}>
              <span className={s.specIcon}>
                <Icon name="template" />
              </span>
              <span>
                <b>Clinical Data Pipeline</b>
                <small>Brings trial data together and prepares it for review</small>
              </span>
            </div>
            <div className={s.specCols} aria-hidden="true">
              <span>Before you treat it as a match</span>
              <span>Status</span>
            </div>
            {SPEC.map(([icon, name, sub], i) => (
              <Reveal key={name} className={s.specRow} delay={i * 0.08} y={20} rotateX={0}>
                <span className={s.specRowIcon}>
                  <Icon name={icon} />
                </span>
                <span>
                  <b>{name}</b>
                  <small>{sub}</small>
                </span>
                <span className={s.confirm}>Confirm</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Preparation on one side, judgment on the other. */}
      <section className={s.splitSec} data-header="dark">
        <div className="container">
          <div className={s.splitHead}>
            <Title t={s2.title} className={s.h2} />
            <Body body={s2.body} className={s.splitBody} />
          </div>
          <div className={s.split} role="img" aria-label="Illustration: on the dark side, the workflow extracts, transforms and combines information; a prepared dataset crosses to the light side, where qualified reviewers define acceptable data and interpret its meaning.">
            <div className={s.dark}>
              <p className={s.sideLabel}>The workflow prepares</p>
              {(
                [
                  ["extract", "Extract"],
                  ["transform", "Transform"],
                  ["integrate", "Combine"],
                ] as [IconName, string][]
              ).map(([icon, t], i) => (
                <span key={t} className={s.prepStep} style={v({ "--i": i })}>
                  <Icon name={icon} />
                  {t}
                </span>
              ))}
            </div>
            <div className={s.light} data-header="light">
              <p className={s.sideLabel}>People decide</p>
              {[
                ["Define acceptable data", "Qualified reviewers"],
                ["Interpret its meaning", "Your clinical team"],
              ].map(([b, sm]) => (
                <span key={b} className={s.decide}>
                  <Icon name="user" />
                  <span>
                    <b>{b}</b>
                    <small>{sm}</small>
                  </span>
                </span>
              ))}
            </div>
            <span className={s.handoff}>
              <Icon name="table" />
              Prepared dataset
              <Icon name="arrow" />
            </span>
          </div>
          <p className={s.notPromised}>Not promised: clinical decisions · treatment recommendations · automated study validation</p>
        </div>
      </section>

      {/* The controls as a table: what the platform has, what you assess. */}
      <section className={s.ctlSec}>
        <div className="container">
          <div className={s.ctlCard} data-header="light">
            <div className={s.ctlHead}>
              <Title t={s3.title} className={s.h2} light />
              <Body body={s3.body} light />
            </div>
            <div className={s.ctlTable}>
              <span className={s.ch}>Area</span>
              <span className={s.ch}>The platform has</span>
              <span className={s.ch}>You assess</span>
              {CONTROLS.map(([a, b, c]) => (
                <span key={a} className={s.cr}>
                  <b>{a}</b>
                  <span>
                    {b === "—" ? (
                      <i className={s.dash}>Your requirement</i>
                    ) : (
                      <>
                        <Icon name="check" />
                        {b}
                      </>
                    )}
                  </span>
                  <span>
                    <Icon name="search" />
                    {c}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The handoff as a timeline, beside the run history. */}
      <section className={s.handSec} data-header="dark">
        <div className={`container ${s.handGrid}`}>
          <div className={s.handCopy}>
            <Title t={s4.title} className={s.h2} />
            <Body body={s4.body} />
          </div>
          <div className={s.handViz}>
            <ol className={s.timeline}>
              {HANDOFF.map(([icon, b, sm], i) => (
                <li key={b} style={v({ "--i": i })}>
                  <span className={s.tlIcon}>
                    <Icon name={icon} />
                  </span>
                  <span>
                    <b>{b}</b>
                    <small>{sm}</small>
                  </span>
                </li>
              ))}
            </ol>
            <div className={s.log} role="img" aria-label="Illustration: a run history for one run, from the scheduled start through extract, transform and integrate to delivery to the review team.">
              <p className={s.logHead}>
                <Icon name="history" /> Run history
                <span>Representative sample</span>
              </p>
              {LOG.map(([time, step, note], i) => (
                <p key={time} className={s.logLine} style={v({ "--i": i })}>
                  <span>{time}</span>
                  <b>{step}</b>
                  <span>{note}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Related title={p.related.title} intro={p.related.intro} cards={relatedCards(p.related.links)} location="healthcare-related" variant="list" />
    </>
  );
}
