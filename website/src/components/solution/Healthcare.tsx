import Link from "@/components/ui/SiteLink";
import { More } from "@/components/ui/More";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS, STORIES } from "@/content/solutions";
import { Body, Note, Title } from "./parts";
import { SolutionHero } from "./Hero";
import s from "./Healthcare.module.scss";

// Healthcare (SEO/03 Solutions/02 Healthcare): a clinical page. A prepared dataset in the opening;
// the Clinical Data Pipeline as a bedside monitor, a trace for each kind of source running
// through the checks; the day's dental insurance checks beside a filled verification sheet; and
// where the data stays. The machines, insurers and the story are real (content/catalog.ts, the
// IVD trials story); every row, patient and plan drawn is made up.

const p = SOLUTIONS.healthcare;

const ROWS: [string, string, string, string, "ok" | "flag"][] = [
  ["Site A", "S-014", "Visit 2", "4.8", "ok"],
  ["Site A", "S-022", "Visit 2", "5.1", "ok"],
  ["Site B", "S-031", "Visit 1", "—", "flag"],
  ["Site B", "S-035", "Visit 2", "4.6", "ok"],
  ["Site C", "S-040", "Visit 1", "12.9", "flag"],
  ["Site C", "S-047", "Visit 2", "5.0", "ok"],
];

// ---------- The monitor: one trace per kind of source, crossing the three checks ----------
/** A heartbeat every `gap` across 1000 × 80. */
const beats = (gap: number) => {
  let d = "M0 48";
  for (let x = 20; x + 90 < 1000; x += gap) d += `H${x}l10-9 9 9h11l6 7 9-45 11 60 8-22h22l10-11 11 11`;
  return `${d}H1000`;
};
/** A steady wave, as from a device. */
const waves = (gap: number) => {
  let d = "M0 44";
  for (let x = 0; x < 1000; x += gap) d += `c${gap * 0.18}-2 ${gap * 0.2}-32 ${gap * 0.36}-32s${gap * 0.2} 22 ${gap * 0.34} 26 ${gap * 0.2} 6 ${gap * 0.3} 6`;
  return d;
};
/** Uneven steps, as from records typed by hand. */
const STEPS = [40, 30, 46, 24, 52, 34, 44, 26, 38, 50, 28, 42, 36, 48, 30, 44, 34, 40, 28, 46, 36];
const steps = STEPS.map((y, i) => `${i ? "L" : "M"}${i * 50} ${y}`).join(" ");

const CHANNELS: { icon: IconName; name: string; sub: string; c: string; d: string; flags: Record<number, string> }[] = [
  { icon: "doc", name: "Electronic forms", sub: "eCRF", c: "95 227 161", d: beats(142), flags: { 2: "S-022 twice" } },
  { icon: "pulse", name: "Devices", sub: "Lab results", c: "116 199 255", d: waves(90), flags: { 1: "S-040: 12.9" } },
  { icon: "file", name: "Manual records", sub: "Typed at the site", c: "190 170 255", d: steps, flags: { 0: "S-031: no value" } },
];
const CHECKS = ["Missing values", "Out of range", "Entered twice"];
const READ: [string, string, string][] = [
  ["1,204", "rows ready", ""],
  ["3", "for the reviewer", "flag"],
];

// ---------- The day's insurance checks ----------
// The insurers whose provider portals the marketplace's machines sign in to (content/catalog.ts).
const INSURERS = ["Delta Dental", "Cigna", "MetLife", "Aetna", "BCBS", "Principal", "UHC Dental", "United Concordia", "Dominion"];
const DAY: [string, string, string, "ok" | "end" | "run"][] = [
  ["09:00", "Patient 1042", "United Concordia", "ok"],
  ["09:40", "Patient 1043", "Delta Dental", "ok"],
  ["10:20", "Patient 1044", "MetLife", "end"],
  ["11:00", "Patient 1045", "Cigna", "ok"],
  ["11:40", "Patient 1046", "Aetna", "run"],
];
const STATE = { ok: "Active", end: "Plan ended", run: "Checking" } as const;
const PLAN: [string, string][] = [
  ["Eligibility", "Active"],
  ["Cleanings", "2 a year, 1 left"],
  ["Fillings", "80% covered"],
  ["Crowns", "50% covered"],
  ["Yearly maximum", "$1,500, $640 left"],
];

export function HealthcarePage() {
  const [s1, s2, s3] = p.sections;
  return (
    <>
      {/* The shared opening, with a prepared dataset in the picture box. */}
      <SolutionHero
        slug="healthcare"
        label="Illustration: a prepared dataset with made-up rows from three study sites; most rows are ready and two are flagged for the reviewer, one with a missing value and one outside the expected range."
        note="Illustration: made-up rows, not patient data"
        visual={
          <div className={s.sheet}>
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
          </div>
        }
      />

      {/* The Clinical Data Pipeline as a bedside monitor, with the customer who runs trials on it. */}
      <section className={s.trialSec} data-header="dark" data-location="healthcare-trials">
        <div className="container">
          <div className={s.head}>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <Reveal y={50} rotateX={0}>
            <div className={s.monitor} data-header="light">
              <div
                className={s.screen}
                data-header="dark"
                role="img"
                aria-label="Illustration: trial data from electronic forms, devices and manual records runs through three checks, for missing values, values out of range and records entered twice. 1,204 rows are ready and 3 wait for the reviewer."
              >
                <div className={s.scrTop}>
                  <span className={s.scrDot} />
                  <b>Clinical Data Pipeline</b>
                  <span>3 sites, one study</span>
                </div>
                <div className={s.scrBody}>
                  <div className={s.chans}>
                    <span className={s.checks}>
                      {CHECKS.map((c, k) => (
                        <span key={c} style={v({ left: `${20 + k * 30}%` })}>
                          <b>{c}</b>
                        </span>
                      ))}
                    </span>
                    {CHANNELS.map((c, i) => (
                      <span key={c.name} className={s.chan} style={v({ "--c": c.c, "--i": i })}>
                        <span className={s.chanName}>
                          <Icon name={c.icon} />
                          <span>
                            <b>{c.name}</b>
                            <small>{c.sub}</small>
                          </span>
                        </span>
                        <span className={s.trace}>
                          <svg viewBox="0 0 1000 80" preserveAspectRatio="none">
                            <path d={c.d} />
                            <path className={s.run} d={c.d} pathLength={100} />
                          </svg>
                          {CHECKS.map((x, k) => (
                            <i key={x} data-flag={c.flags[k] ? "" : undefined} style={v({ left: `${20 + k * 30}%` })}>
                              <Icon name={c.flags[k] ? "flag" : "check"} />
                              {c.flags[k] && <em>{c.flags[k]}</em>}
                            </i>
                          ))}
                        </span>
                      </span>
                    ))}
                  </div>
                  <div className={s.read}>
                    {READ.map(([n, what, flag]) => (
                      <span key={what} data-flag={flag ? "" : undefined}>
                        <b>{n}</b>
                        {what}
                      </span>
                    ))}
                    <span className={s.readOut}>
                      <Icon name="table" />
                      One dataset
                    </span>
                  </div>
                </div>
              </div>
              <div className={s.bezel}>
                <p>
                  <b>Customer story</b>A pharmaceutical company runs its diagnostics trials this way: forms, devices and manual records in one pipeline.
                </p>
                <More href={STORIES.trials} location="healthcare-trials" size="sm">
                  Read the story
                </More>
              </div>
            </div>
          </Reveal>
          <div className={s.note}>
            <Note>Illustration: made-up rows, not patient data</Note>
          </div>
        </div>
      </section>

      {/* Dental insurance: who is covered, before the patient arrives. */}
      <section className={s.dentalSec} data-header="dark" data-location="healthcare-dental">
        <div className={`container ${s.dentalGrid}`}>
          <div className={s.dentalCopy}>
            <Title t={s2.title} className={s.h2} />
            <Body body={s2.body} />
            <ul className={s.insurers} aria-label="Insurers">
              {INSURERS.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <More href="/marketplace/?q=dental" location="healthcare-dental">
              See the dental machines
            </More>
          </div>
          <div
            className={s.desk}
            role="img"
            aria-label="Illustration: a day's appointments with each patient's dental plan checked: three are active, one plan has ended and one is being checked. Beside them, a filled verification sheet for one patient lists eligibility, cleanings, fillings, crowns and the yearly maximum."
          >
            <div className={s.day}>
              <span className={s.dayHead}>
                <Icon name="calendar" />
                <b>Today&apos;s appointments</b>
                <small>Checked at 06:00</small>
              </span>
              {DAY.map(([time, who, plan, st], i) => (
                <span key={who} className={s.visit} data-st={st} data-on={i === 0 ? "" : undefined} style={v({ "--i": i })}>
                  <small>{time}</small>
                  <span>
                    <b>{who}</b>
                    <small>{plan}</small>
                  </span>
                  <i>{STATE[st]}</i>
                </span>
              ))}
            </div>
            <div className={s.form} data-header="light">
              <span className={s.formHead}>
                <b>Insurance verification</b>
                <i>PDF</i>
                <small>Patient 1042, United Concordia</small>
              </span>
              {PLAN.map(([a, b], i) => (
                <span key={a} className={s.formRow} style={v({ "--i": i })}>
                  {a}
                  <b>{b}</b>
                </span>
              ))}
              <span className={s.formFoot}>
                <Icon name="check" />
                Ready before the visit
              </span>
            </div>
            <p className={s.deskNote}>Illustration: made-up patients and plans</p>
          </div>
        </div>
      </section>

      {/* Where the data stays, and the three features behind it. */}
      <section className={s.keepSec} data-header="dark" data-location="healthcare-related">
        <div className="container">
          <div className={s.head}>
            <Title t={s3.title} className={s.h2} />
            <Body body={s3.body} />
          </div>
          <ul className={s.keep}>
            {p.more.map((x) => (
              <li key={x.href}>
                <Link href={x.href}>
                  <span className={s.keepIcon}>
                    <Icon name={x.icon} />
                  </span>
                  <b>{x.label}</b>
                  <span>{x.text}</span>
                  <Icon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
