import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { machine } from "./machines";
import { Body, Note, Title } from "./parts";
import { SolutionHero } from "./Hero";
import s from "./Education.module.scss";

// Education (SEO/03 Solutions/06 Education): a classroom, in coral. A term calendar of attendance
// in the opening; two lists as overlapping sets, a string from where they match to the pinned
// weekly report; and a blackboard with the machines this example uses (content/catalog.ts) and
// the platform features behind it. Every record and number is made up: 94 students on both lists,
// 2 only on the enrollment list (96 enrolled) and 1 only in the attendance file.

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

// The weekly report the two lists make.
const REPORT: [string, string][] = [
  ["Enrolled", "96"],
  ["Here every day", "81"],
  ["Missed a day or more", "13"],
  ["On one list only, to check", "3"],
];

// The machines this example uses, by their id in the marketplace.
const TOOLS = [
  { ...machine(359), what: "Reads each list, from Excel, CSV or PDF." },
  { ...machine(501), what: "Cleans the rows and puts every date in one format." },
  { ...machine(298), what: "Emails the finished report as an Excel file." },
];

export function EducationPage() {
  const [s1, s2] = p.sections;
  return (
    <>
      {/* The shared opening, with a term calendar in the picture box. */}
      <SolutionHero
        slug="education"
        className={s.hero}
        label="Illustration: weekly attendance for a made-up fall term of 14 weeks. Each school day is shaded by attendance; week 8 is a mid-term break, and two days have no record."
        note="Illustration: a made-up term, not student data"
        visual={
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
              <div className={s.cal}>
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
              </div>
            </div>
        }
      />

      {/* Two lists, matched, and the report they make. */}
      <section className={s.listSec} data-header="dark" data-location="education-report">
        <div className="container">
          <div className={s.listHead}>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} className={s.listBody} />
          </div>
          <Reveal y={40} rotateX={0}>
            <div
              className={s.match}
              role="img"
              aria-label="Illustration: an attendance file and an enrollment list as two overlapping sets. 94 students are on both and are matched by student ID, 1 is only in the attendance file and 2 are only on the enrollment list. A string leads to the weekly attendance report: 96 enrolled, 81 here every day, 13 missed a day or more, 3 on one list only, to check."
            >
              <div className={s.venn}>
                <span className={s.setA}>
                  <b>Attendance file</b>
                  1 only here
                </span>
                <span className={s.setB}>
                  <b>Enrollment list</b>
                  2 only here
                </span>
                <span className={s.overlap}>
                  <b>94</b>
                  matched by
                  <br />
                  student ID
                </span>
              </div>
              <div className={s.report} data-header="light">
                <p className={s.reportTitle}>Weekly attendance</p>
                <p className={s.reportSub}>Program A, week 6</p>
                {REPORT.map(([k, n], i) => (
                  <p key={k} className={s.reportRow} data-check={i === 3 ? "" : undefined}>
                    {k}
                    <b>{n}</b>
                  </p>
                ))}
                <span className={s.stamp}>Every Friday</span>
              </div>
              <span className={s.string}>
                <svg viewBox="0 0 1000 287" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M235 36 C 380 86, 610 92, 773 44" />
                </svg>
                <span className={s.pin} style={v({ left: "23.5%", top: "12.5%" })} />
                <span className={s.pin} style={v({ left: "77.3%", top: "15.3%" })} />
              </span>
            </div>
          </Reveal>
          <div className={s.under}>
            <Note>Illustration: a made-up program, not student data</Note>
          </div>
        </div>
      </section>

      {/* The machines behind the example, on the blackboard; the platform features in its tray. */}
      <section className={s.toolSec} data-header="dark" data-location="education-machines">
        <div className="container">
          <div className={s.slate}>
            <div className={s.slateHead}>
              <Title t={s2.title} className={s.h2} />
              <Body body={s2.body} />
            </div>
            <ul className={s.notes}>
              {TOOLS.map((x, i) => (
                <li key={x.id} data-header="light" style={v({ "--r": `${[-1.4, 0.9, -0.7][i]}deg` })}>
                  <Link href={x.href} className={s.note}>
                    <span className={s.pin} />
                    <b>{x.name}</b>
                    <span>{x.what}</span>
                    <span className={s.noteFoot}>
                      {x.price}
                      <Icon name="arrow" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className={s.tray}>
              {p.more.map((x) => (
                <li key={x.href}>
                  <Link href={x.href}>
                    <Icon name={x.icon} />
                    <span>
                      <b>{x.label}</b>
                      {x.text}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
