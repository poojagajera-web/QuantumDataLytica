import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { Actions, Body, Crumbs, Eyebrow, Note, Pills, Title } from "./parts";
import { relatedCards } from "./relatedCards";
import s from "./Education.module.scss";

// Education (SEO/03 Solutions/06 Education): a school term, in coral. A full-width title over a
// term calendar of attendance, the report as an index card, the record rules as two overlapping
// sets, the demo request as do and don't, the routine as a cycle that ends with your staff, and
// the related pages as pinned notes. Every record and number is made up.

const p = SOLUTIONS.education;

const WEEKS = 14;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

// A made-up term: attendance as a share of the group, by day. 0 means no record that day.
function level(w: number, d: number) {
  if ((w === 6 && d === 2) || (w === 11 && d === 4)) return 0;
  if (w === 7) return 0.25; // a mid-term break
  const x = Math.sin(w * 1.7 + d * 2.3) * 0.5 + 0.5;
  return Math.round((0.45 + x * 0.55) * 4) / 4;
}

const CARD: [string, string][] = [
  ["Audience", "Program coordinators"],
  ["Reporting period", "Each school week"],
  ["Required fields", "Student ID · date · session · present"],
];

const RULES: [IconName, string, string][] = [
  ["key", "Consistent identifiers", "One student ID in both sources"],
  ["alert", "Missing records", "Your rule for a gap in either source"],
  ["flag", "Conflicting records", "Your rule when two sources disagree"],
  ["check", "A known sample", "Test the output before the routine"],
];

const CYCLE: [IconName, string, string][] = [
  ["calendar", "Schedule", "At the chosen cadence"],
  ["play", "Run", "The preparation repeats"],
  ["pulse", "Monitor", "Status and history"],
  ["users", "Staff review", "Interpret and decide"],
];

export function EducationPage() {
  const [s1, s2, s3, s4] = p.sections;
  const related = relatedCards(p.related.links);
  return (
    <>
      {/* The opening: a full-width title, then the words beside a term calendar. */}
      <section className={s.hero} data-header="dark" aria-labelledby="ed-title">
        <div className="container">
          <Crumbs name={p.name} />
          <h1 id="ed-title" className={s.heroTitle}>
            {p.hero.title} <em>{p.hero.em}</em>
          </h1>
          <div className={s.heroRow}>
            <div className={s.heroCopy}>
              <p className={s.heroIntro}>{p.hero.intro}</p>
              <Actions location="education-hero" />
              <Pills items={p.hero.highlights} />
            </div>
            <div className={s.term}>
              <div className={s.termHead}>
                <span className={s.termIcon}>
                  <Icon name="calendar" />
                </span>
                <span>
                  <b>Weekly attendance</b>
                  <small>Program A · fall term</small>
                </span>
                <span className={s.legend} aria-hidden="true">
                  Lower
                  {[0.25, 0.5, 0.75, 1].map((x) => (
                    <i key={x} style={v({ "--a": x })} />
                  ))}
                  Higher
                </span>
              </div>
              <div className={s.cal} role="img" aria-label="Illustration: a made-up fall term of 14 weeks. Each school day is shaded by attendance; week 8 is a mid-term break, and two days have no record.">
                <span />
                {Array.from({ length: WEEKS }, (_, w) => (
                  <span key={w} className={s.wk}>
                    W{w + 1}
                  </span>
                ))}
                {DAYS.map((d, di) => (
                  <div key={d} className={s.calRow}>
                    <span className={s.day}>{d}</span>
                    {Array.from({ length: WEEKS }, (_, w) => {
                      const a = level(w, di);
                      return <span key={w} className={s.cell} data-none={a === 0 ? "" : undefined} data-break={w === 7 ? "" : undefined} style={v({ "--a": a, "--i": w + di })} />;
                    })}
                  </div>
                ))}
              </div>
              <div className={s.termFoot}>
                <span>
                  <i className={s.noneKey} /> No record
                </span>
                <Note>Illustration: a made-up term, not student data</Note>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The report, as an index card. */}
      <section className={s.cardSec} data-header="dark">
        <div className={`container ${s.cardGrid}`}>
          <div className={s.cardCopy}>
            <Eyebrow>Where to start</Eyebrow>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <div className={s.cards} role="img" aria-label="Illustration: two report index cards. On top, a weekly attendance report: its audience is program coordinators, its period each school week, and its required fields student ID, date, session and present. Behind it, a program participation report. Both are workflow examples to assess.">
            <div className={s.indexBack}>
              <p className={s.indexTitle}>Program participation</p>
            </div>
            <div className={s.index}>
              <span className={s.pin} />
              <p className={s.indexTitle}>Weekly attendance report</p>
              {CARD.map(([k, val]) => (
                <p key={k} className={s.indexRow}>
                  <span>{k}</span>
                  <b>{val}</b>
                </p>
              ))}
              <p className={s.stamp}>Workflow example to assess</p>
            </div>
          </div>
        </div>
      </section>

      {/* The record rules, as two overlapping sets. */}
      <section className={s.vennSec} data-header="dark">
        <div className="container">
          <div className={s.vennHead}>
            <Title t={s2.title} className={s.h2} />
            <Body body={s2.body} className={s.vennBody} />
          </div>
          <div className={s.vennWrap}>
            <div className={s.venn} role="img" aria-label="Illustration: two overlapping sets of records, an attendance file and an enrollment list. Where they overlap, records match by student ID. Records only in one source need your rule for missing records.">
              <span className={s.setA}>
                <b>Attendance file</b>
                <small>Only here: your rule</small>
              </span>
              <span className={s.setB}>
                <b>Enrollment list</b>
                <small>Only here: your rule</small>
              </span>
              <span className={s.overlap}>
                <Icon name="key" />
                Matched by
                <br />
                student ID
              </span>
            </div>
            <Reveal className={s.rules} stagger={0.08} y={24} rotateX={0}>
              {RULES.map(([icon, b, sm]) => (
                <div key={b} className={s.rule}>
                  <span className={s.ruleIcon}>
                    <Icon name={icon} />
                  </span>
                  <span>
                    <b>{b}</b>
                    <small>{sm}</small>
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Sensitive data: what a demo request should and should not carry. */}
      <section className={s.doSec} data-header="dark">
        <div className="container">
          <div className={s.doHead}>
            <Title t={s3.title} className={s.h2} />
            <Body body={s3.body} />
          </div>
          <div className={s.doGrid}>
            <div className={s.do}>
              <p className={s.doLabel}>
                <Icon name="check" /> In a first demo request
              </p>
              <p className={s.doItem}>Describe the process</p>
              <p className={s.doItem}>Use non-sensitive examples</p>
            </div>
            <div className={s.dont}>
              <p className={s.doLabel}>
                <Icon name="x" /> Leave out
              </p>
              <p className={s.doItem}>Identifiable student records</p>
              <span className={s.redact} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className={s.platform}>
              <p className={s.doLabel}>
                <Icon name="shield" /> At the platform level
              </p>
              {(
                [
                  ["key", "Role-based access controls"],
                  ["lock", "Encryption"],
                  ["history", "Audit trails"],
                ] as [IconName, string][]
              ).map(([icon, t]) => (
                <p key={t} className={s.platItem}>
                  <Icon name={icon} />
                  {t}
                </p>
              ))}
              <p className={s.platFoot}>Your institution assesses the handling of student information against its own requirements</p>
            </div>
          </div>
        </div>
      </section>

      {/* The routine as a cycle that always ends with your staff. */}
      <section className={s.cycleSec} data-header="dark">
        <div className={`container ${s.cycleGrid}`}>
          <div className={s.cycle} role="img" aria-label="Illustration: a cycle of four steps. The workflow is scheduled, runs and is monitored; then your staff review the report, interpret it and decide what action is appropriate, before the next run.">
            <span className={s.ring} />
            <span className={s.orbit} />
            {CYCLE.map(([icon, b, sm], i) => (
              <span key={b} className={s.node} data-pos={i} data-staff={b === "Staff review" ? "" : undefined} style={v({ "--i": i })}>
                <span className={s.nodeIcon}>
                  <Icon name={icon} />
                </span>
                <b>{b}</b>
                <small>{sm}</small>
              </span>
            ))}
            <span className={s.core}>
              <Icon name="report" />
              <b>Operational report</b>
            </span>
          </div>
          <div className={s.cycleCopy}>
            <Title t={s4.title} className={s.h2} />
            <Body body={s4.body} />
            <div className={s.notPromised}>
              <p>Not promised</p>
              <s>Personalized learning models</s>
              <s>Student predictions</s>
              <s>Improvements in educational outcomes</s>
            </div>
          </div>
        </div>
      </section>

      {/* The related pages, as pinned notes. */}
      <section className={s.noteSec} data-header="dark" data-location="education-related">
        <div className="container">
          <div className={s.noteHead}>
            <SplitHeading className={s.h2}>
              {p.related.title[0]} <em>{p.related.title[1]}</em>
            </SplitHeading>
            <Reveal delay={0.08} y={28} rotateX={0}>
              <p className={s.noteIntro}>{p.related.intro}</p>
            </Reveal>
          </div>
          <Reveal className={s.notes} stagger={0.08} y={36} rotateX={0}>
            {related.map((c, i) => (
              <div key={c.href} style={v({ "--r": `${[-1.6, 1.1, -0.8][i] ?? 0}deg` })}>
                <Link href={c.href} className={s.note}>
                  <span className={s.pin} />
                  <span className={s.noteKind}>{c.kind}</span>
                  <span className={s.noteIcon}>
                    <Icon name={c.icon} />
                  </span>
                  <b>{c.label}</b>
                  <span className={s.noteText}>{c.text}</span>
                  <span className={s.noteGo}>
                    Explore the feature <Icon name="arrow" />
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
