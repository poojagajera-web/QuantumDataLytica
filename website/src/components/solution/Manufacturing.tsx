import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { machine } from "./machines";
import { Body, Note, Title } from "./parts";
import { SolutionHero } from "./Hero";
import s from "./Manufacturing.module.scss";

// Manufacturing (SEO/03 Solutions/07 Manufacturing): a blueprint, cyan lines on navy. A drawing of
// two sites feeding one report in the opening; the two sites' numbers as bands whose widths follow
// the kilograms; and a plan with a new site joining the same steps, drawn with the machines it
// uses (content/catalog.ts), the platform features in its title block. Every site and figure is
// made up: 10,200 kg + 17,725 lb (8,040 kg) = 18,240 kg.

const p = SOLUTIONS.manufacturing;

// What each site keeps its numbers in, and the machine that reads it (by marketplace id).
const INTAKE: { site: string; source: string; what: string; icon: IconName; id: number; fresh?: boolean }[] = [
  { site: "Site A", source: "Excel file", what: "Reads the file.", icon: "sheet", id: 359 },
  { site: "Site B", source: "Database", what: "Connects to the database.", icon: "db", id: 192 },
  { site: "New site", source: "Google Sheet", what: "Reads the sheet.", icon: "table", id: 334, fresh: true },
];
const SHARED: { what: string; icon: IconName; id: number }[] = [
  { what: "Cleans, formats and converts the rows.", icon: "transform", id: 501 },
  { what: "Sends the weekly report as an Excel file.", icon: "report", id: 298 },
];

export function ManufacturingPage() {
  const [s1, s2] = p.sections;
  return (
    <>
      {/* The shared opening, with a blueprint drawing of the handoff in the picture box. */}
      <SolutionHero
        slug="manufacturing"
        className={s.hero}
        note="Illustration: made-up sites and fields"
        label="Illustration: a technical drawing. Production exports from two made-up sites run into one step that brings units and dates into one format, which prepares one weekly production report."
        visual={
            <div className={s.drawing}>
              <svg viewBox="0 0 760 560" className={s.dwg} aria-hidden="true">
                {/* Site A */}
                <g className={s.box}>
                  <rect x="20" y="60" width="200" height="120" rx="6" />
                  <text x="40" y="96" className={s.tLabel}>
                    SITE A
                  </text>
                  <text x="40" y="128" className={s.tMain}>
                    Production export
                  </text>
                  <text x="40" y="156" className={s.tSub}>
                    week · output in kg
                  </text>
                </g>
                {/* Site B */}
                <g className={s.box}>
                  <rect x="20" y="380" width="200" height="120" rx="6" />
                  <text x="40" y="416" className={s.tLabel}>
                    SITE B
                  </text>
                  <text x="40" y="448" className={s.tMain}>
                    Production export
                  </text>
                  <text x="40" y="476" className={s.tSub}>
                    date · output in lb
                  </text>
                </g>
                {/* Flows */}
                <path className={s.flow} d="M220 120 H 300 Q 320 120 320 140 V 260 Q 320 280 340 280 H 380" />
                <path className={s.flow} d="M220 440 H 300 Q 320 440 320 420 V 300 Q 320 280 340 280 H 380" />
                {/* Align */}
                <g className={s.box} data-key="">
                  <rect x="380" y="225" width="170" height="110" rx="6" />
                  <text x="400" y="260" className={s.tLabel}>
                    ALIGN
                  </text>
                  <text x="400" y="290" className={s.tMain}>
                    Units and dates
                  </text>
                  <text x="400" y="316" className={s.tSub}>
                    one format
                  </text>
                </g>
                <path className={s.flow} d="M550 280 H 600" />
                {/* Report */}
                <g className={s.box}>
                  <path d="M600 210 H 712 L 740 238 V 350 H 600 Z" />
                  <path d="M712 210 V 238 H 740" />
                  <text x="616" y="262" className={s.tLabel}>
                    OUTPUT
                  </text>
                  <text x="616" y="292" className={s.tMain}>
                    Report
                  </text>
                  <text x="616" y="318" className={s.tSub}>
                    every week
                  </text>
                </g>
                {/* Dimension line */}
                <g className={s.dim}>
                  <path d="M20 530 H 740" />
                  <path d="M20 522 V 538 M740 522 V 538" />
                  <text x="380" y="552" textAnchor="middle">
                    the same drawing every week
                  </text>
                </g>
                {/* Leader notes */}
                <g className={s.dim}>
                  <path d="M465 225 V 160 H 520" />
                  <circle cx="465" cy="225" r="3" />
                  <text x="528" y="164">
                    you set the rules once
                  </text>
                </g>
              </svg>
              <div className={s.titleBlock}>
                <span>
                  <small>Drawing</small>
                  <b>Weekly production report</b>
                </span>
                <span>
                  <small>Status</small>
                  <b>Illustration</b>
                </span>
                <span>
                  <small>Sites</small>
                  <b>Made up</b>
                </span>
              </div>
            </div>
        }
      />

      {/* Two sites' numbers into one report: the bands' widths follow the kilograms. */}
      <section className={s.flowSec} data-header="dark" data-location="manufacturing-report">
        <div className="container">
          <div className={s.flowHead}>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <Reveal y={50} rotateX={0}>
            <div
              className={s.sankey}
              role="img"
              aria-label="Illustration: Site A reports 10,200 kilograms and Site B 17,725 pounds. Both exports are read, converted to kilograms and matched by product code. Site B's figure becomes 8,040 kilograms, and the week's report shows 18,240 kilograms. Two rows are set aside to check."
            >
              <svg viewBox="0 0 1600 420" preserveAspectRatio="none" className={s.bands} aria-hidden="true">
                <defs>
                  <linearGradient id="mf-band" gradientUnits="userSpaceOnUse" x1="200" x2="1400">
                    <stop offset="0" stopColor="rgb(125 211 252)" stopOpacity="0.62" />
                    <stop offset="1" stopColor="rgb(125 211 252)" stopOpacity="0.26" />
                  </linearGradient>
                </defs>
                <path d="M190 104 C 370 104, 410 168, 590 168 H 1400" stroke="url(#mf-band)" strokeWidth="85" fill="none" />
                <path d="M190 324 C 370 324, 410 247, 590 247 H 1400" stroke="url(#mf-band)" strokeWidth="67" fill="none" />
                <path className={s.pulse} d="M190 104 C 370 104, 410 168, 590 168 H 1400" pathLength={100} />
                <path className={s.pulse} d="M190 324 C 370 324, 410 247, 590 247 H 1400" pathLength={100} />
                <path d="M1010 277 C 1090 277, 1100 352, 1200 356" stroke="rgb(255 192 102 / 0.7)" strokeWidth="9" fill="none" />
              </svg>
              <span className={s.sNode} style={v({ "--y": "24.8%" })}>
                Site A
                <b>
                  10,200 <i>kg</i>
                </b>
              </span>
              <span className={s.sNode} style={v({ "--y": "77.2%" })}>
                Site B
                <b>
                  17,725 <i data-lb="">lb</i>
                </b>
              </span>
              <span className={s.sStep} style={v({ "--x": "31%" })}>
                <Icon name="extract" /> Read
              </span>
              <span className={s.sStep} style={v({ "--x": "44.5%" })}>
                <Icon name="transform" /> Convert to kg
              </span>
              <span className={s.sStep} style={v({ "--x": "61%" })}>
                <Icon name="integrate" /> Match product codes
              </span>
              <span className={s.sKg} style={v({ "--y": "40%" })}>
                10,200 kg
              </span>
              <span className={s.sKg} style={v({ "--y": "58.8%" })}>
                8,040 kg
              </span>
              <span className={s.sOut} data-header="light">
                This week
                <b>18,240</b>
                <small>kg from both sites</small>
              </span>
              <span className={s.sExc}>
                <Icon name="flag" /> 2 rows set aside to check
              </span>
            </div>
          </Reveal>
          <div className={s.under}>
            <Note>Illustration: made-up sites and figures</Note>
          </div>
        </div>
      </section>

      {/* The plan: a new site joins the same steps; the machines are links. */}
      <section className={s.planSec} data-header="dark" data-location="manufacturing-machines">
        <div className="container">
          <div className={s.plan}>
            <div className={s.planHead}>
              <Title t={s2.title} className={s.h2} />
              <Body body={s2.body} />
            </div>
            <div className={s.layout}>
              <ul className={s.intake}>
                {INTAKE.map((x) => {
                  const m = machine(x.id);
                  return (
                    <li key={x.site} data-new={x.fresh ? "" : undefined}>
                      <span className={s.plate}>
                        <b>{x.site}</b>
                        {x.source}
                      </span>
                      <Link href={m.href} className={s.part}>
                        <Icon name={x.icon} />
                        <span>
                          <b>{m.name}</b>
                          {x.what}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <svg className={s.lines} viewBox="0 0 120 300" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 50 H60 V150 H120" />
                <path d="M0 150 H120" />
                <path data-new="" d="M0 250 H60 V150 H120" />
              </svg>
              <div className={s.shared}>
                <p>Same steps for every site</p>
                {SHARED.map((x) => {
                  const m = machine(x.id);
                  return (
                    <Link key={x.id} href={m.href} className={s.part}>
                      <Icon name={x.icon} />
                      <span>
                        <b>{m.name}</b>
                        {x.what}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
            <ul className={s.block}>
              {p.more.map((x) => (
                <li key={x.href}>
                  <Link href={x.href}>
                    <Icon name={x.icon} />
                    <span>
                      <b>{x.label}</b>
                      {x.text}
                    </span>
                    <Icon name="arrow" />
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
