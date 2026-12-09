import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { SOLUTIONS } from "@/content/solutions";
import { Actions, Body, Crumbs, Eyebrow, Pills, Title } from "./parts";
import { relatedCards } from "./relatedCards";
import s from "./Manufacturing.module.scss";

// Manufacturing (SEO/03 Solutions/07 Manufacturing): a blueprint. A drawing of two sites feeding
// one report in the opening, the handoff as a work order, the preparation as a flow of bands,
// the shared steps repeated across site columns, and monitoring as what it is and is not. Cyan
// lines on navy. Every site, unit and figure is made up.

const p = SOLUTIONS.manufacturing;

const ORDER: [string, string][] = [
  ["Owner", "Operations manager"],
  ["Purpose", "Weekly output review"],
  ["Sources", "Supported production exports"],
];

const SITES = ["Site A", "Site B", "Site C", "Site D"];
const SHARED: [IconName, string][] = [
  ["extract", "Collect"],
  ["transform", "Align"],
  ["check", "Check"],
];

const IS: [IconName, string][] = [
  ["pulse", "Workflow status"],
  ["bell", "Alerts"],
  ["history", "Run history"],
];

const ISNOT = ["Machinery monitoring", "Predictive maintenance", "Safety control"];

const PATH = ["Begin with reporting preparation", "Validate the result", "Agree responsibility", "Extend the workflow"];

export function ManufacturingPage() {
  const [s1, s2, s3, s4] = p.sections;
  const related = relatedCards(p.related.links);
  return (
    <>
      {/* The opening: a blueprint frame, the words left, a drawing of the handoff right. */}
      <section className={s.hero} aria-labelledby="mf-title">
        <div className={s.heroFrame} data-header="dark">
          <div className={`container ${s.heroGrid}`}>
            <div className={s.heroCopy}>
              <Crumbs name={p.name} />
              <h1 id="mf-title" className={s.heroTitle}>
                {p.hero.title} <em>{p.hero.em}</em>
              </h1>
              <p className={s.heroIntro}>{p.hero.intro}</p>
              <Actions location="manufacturing-hero" />
              <Pills items={p.hero.highlights} />
            </div>
            <div className={s.drawing} role="img" aria-label="Illustration: a technical drawing of a production-reporting handoff. Production exports from two made-up sites run into one step that aligns site and period fields, which prepares a dataset for the production report's review.">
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
                    site · period · output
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
                    plant · week · units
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
                    Site and period
                  </text>
                  <text x="400" y="316" className={s.tSub}>
                    one set of fields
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
                    for review
                  </text>
                </g>
                {/* Dimension line */}
                <g className={s.dim}>
                  <path d="M20 530 H 740" />
                  <path d="M20 522 V 538 M740 522 V 538" />
                  <text x="380" y="552" textAnchor="middle">
                    one defined operational review
                  </text>
                </g>
                {/* Leader notes */}
                <g className={s.dim}>
                  <path d="M465 225 V 160 H 520" />
                  <circle cx="465" cy="225" r="3" />
                  <text x="528" y="164">
                    preparation steps, repeatable
                  </text>
                </g>
              </svg>
              <div className={s.titleBlock}>
                <span>
                  <small>Drawing</small>
                  <b>Production-reporting handoff</b>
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
          </div>
        </div>
      </section>

      {/* The handoff, as a work order. */}
      <section className={s.orderSec} data-header="dark">
        <div className={`container ${s.orderGrid}`}>
          <div className={s.orderCopy}>
            <Eyebrow>Where to start</Eyebrow>
            <Title t={s1.title} className={s.h2} />
            <Body body={s1.body} />
          </div>
          <div className={s.ticket} role="img" aria-label="Illustration: a work order for a production-reporting handoff. Its owner is an operations manager, its purpose a weekly output review, and its sources supported production exports, with the connections still to confirm. Its steps: collect, align site and period, prepare the dataset.">
            <div className={s.ticketMain}>
              <p className={s.ticketHead}>
                <span>Work order</span>
                <b>Production-reporting handoff</b>
              </p>
              <div className={s.ticketFields}>
                {ORDER.map(([k, val]) => (
                  <p key={k}>
                    <small>{k}</small>
                    <b>{val}</b>
                  </p>
                ))}
              </div>
              <div className={s.ticketSteps}>
                {["Collect exports", "Align site and period", "Prepare the dataset"].map((t, i) => (
                  <span key={t} style={v({ "--i": i })}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className={s.ticketStub}>
              <span className={s.stamp}>Confirm the source connections</span>
              <span className={s.barcode} aria-hidden="true" />
              <small>Illustration</small>
            </div>
          </div>
        </div>
      </section>

      {/* How the data reaches the report, as a flow of bands. */}
      <section className={s.flowSec} data-header="dark">
        <div className="container">
          <div className={s.flowHead}>
            <Title t={s2.title} className={s.h2} />
            <Body body={s2.body} />
          </div>
          <div className={s.sankey} role="img" aria-label="Illustration: two made-up site exports, one in kilograms and one in pounds, flow as bands through extraction, a unit conversion to kilograms and an identifier match into one report. A thin band of exceptions branches off for your team's treatment, and the report is checked against the source records.">
            <svg viewBox="0 0 1600 420" preserveAspectRatio="none" className={s.bands} aria-hidden="true">
              <defs>
                <linearGradient id="mf-band" x1="0" x2="1">
                  <stop offset="0" stopColor="rgb(125 211 252)" stopOpacity="0.5" />
                  <stop offset="1" stopColor="rgb(125 211 252)" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <path d="M200 70 C 380 70, 420 160, 600 160 L 1000 160 C 1120 160, 1180 190, 1360 190" stroke="url(#mf-band)" strokeWidth="70" fill="none" />
              <path d="M200 350 C 380 350, 420 250, 600 250 L 1000 250 C 1120 250, 1180 230, 1360 230" stroke="url(#mf-band)" strokeWidth="70" fill="none" />
              <path d="M1000 285 C 1100 285, 1120 360, 1240 370" stroke="rgb(255 192 102 / 0.45)" strokeWidth="10" fill="none" />
            </svg>
            <span className={s.sNode} style={v({ "--x": "0%", "--y": "16.7%" })}>
              <small>Site A export</small>
              <b>Output · kg</b>
            </span>
            <span className={s.sNode} style={v({ "--x": "0%", "--y": "83.3%" })}>
              <small>Site B export</small>
              <b>Output · lb</b>
            </span>
            <span className={s.sStep} style={v({ "--x": "30%" })}>
              <Icon name="extract" /> Extract
            </span>
            <span className={s.sStep} style={v({ "--x": "47%" })}>
              <Icon name="transform" /> Convert to kg
            </span>
            <span className={s.sStep} style={v({ "--x": "63.5%" })}>
              <Icon name="integrate" /> Match identifiers
            </span>
            <span className={s.sOut}>
              <Icon name="report" />
              <b>Report</b>
              <small>Checked against source records</small>
            </span>
            <span className={s.sExc}>
              <Icon name="alert" /> Exceptions · your treatment
            </span>
          </div>
          <p className={s.defines}>
            Your team defines
            <span>Units</span>
            <span>Identifiers</span>
            <span>Exception treatment</span>
          </p>
        </div>
      </section>

      {/* The shared steps, repeated across site columns. */}
      <section className={s.sitesSec} data-header="dark">
        <div className="container">
          <div className={s.sitesHead}>
            <Title t={s3.title} className={s.h2} />
            <Body body={s3.body} className={s.sitesBody} />
          </div>
          <div className={s.sites} role="img" aria-label="Illustration: QuantumLoop repeats one nested workflow, the same collect, align and check steps, across four made-up sites. Each site keeps its own sources and requirements.">
            <div className={s.loopBar}>
              <span className={s.loopTag}>
                <Icon name="loop" /> QuantumLoop · repeats across locations
              </span>
            </div>
            {SITES.map((site, i) => (
              <div key={site} className={s.site} style={v({ "--i": i })}>
                <p className={s.siteName}>{site}</p>
                <div className={s.nest}>
                  <small>
                    <Icon name="nest" /> Nested workflow
                  </small>
                  {SHARED.map(([icon, t]) => (
                    <span key={t} className={s.nStep}>
                      <Icon name={icon} />
                      {t}
                    </span>
                  ))}
                </div>
                <p className={s.siteReq}>Own sources and requirements</p>
              </div>
            ))}
          </div>
          <p className={s.sitesNote}>A consistent approach, not identical data quality across plants</p>
        </div>
      </section>

      {/* Monitoring: what it is, what it is not, and the order to grow in. */}
      <section className={s.monSec} data-header="dark">
        <div className="container">
          <div className={s.monGrid}>
            <div className={s.monCopy}>
              <Title t={s4.title} className={s.h2} />
              <Body body={s4.body} />
            </div>
            <div className={s.isPanel}>
              <div className={s.is}>
                <p className={s.isHead}>Is</p>
                {IS.map(([icon, t], i) => (
                  <p key={t} className={s.isRow} style={v({ "--i": i })}>
                    <Icon name={icon} />
                    {t}
                    <i className={s.live} />
                  </p>
                ))}
              </div>
              <div className={s.isNot}>
                <p className={s.isHead}>Is not</p>
                {ISNOT.map((t) => (
                  <p key={t} className={s.notRow}>
                    <Icon name="x" />
                    <s>{t}</s>
                  </p>
                ))}
              </div>
            </div>
          </div>
          <Reveal className={s.path} stagger={0.08} y={24} rotateX={0}>
            {PATH.map((t, i) => (
              <div key={t} className={s.pathStep} data-last={i === PATH.length - 1 ? "" : undefined}>
                <span className={s.pathDot} />
                <b>{t}</b>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* The related pages, as drawing sheets with crop marks. */}
      <section className={s.sheetSec} data-header="dark" data-location="manufacturing-related">
        <div className="container">
          <div className={s.sheetHead}>
            <SplitHeading className={s.h2}>
              {p.related.title[0]} <em>{p.related.title[1]}</em>
            </SplitHeading>
            <Reveal delay={0.08} y={28} rotateX={0}>
              <p className={s.sheetIntro}>{p.related.intro}</p>
            </Reveal>
          </div>
          <Reveal className={s.sheets} stagger={0.08} y={36} rotateX={0}>
            {related.map((c) => (
              <div key={c.href}>
                <Link href={c.href} className={s.sheet}>
                  <span className={s.crop} aria-hidden="true" />
                  <span className={s.sheetIcon}>
                    <Icon name={c.icon} />
                  </span>
                  <span className={s.sheetKind}>{c.kind}</span>
                  <b>{c.label}</b>
                  <span className={s.sheetText}>{c.text}</span>
                  <span className={s.sheetGo}>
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
