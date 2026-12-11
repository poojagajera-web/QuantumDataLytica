import { FEATURES } from "@/content/features";
import { Icon, type IconName } from "../icons";
import { at, Body, k as sk, Stage, Title, vars, type Sec } from "../StoryKit";
import s from "./QlStory.module.scss";

/**
 * QuantumLoop, sections 2–5 in their own designs (user, 2026-12-11: "re-generate this sections in
 * luxurious and premium way"); section 1 stays shared. The titles and paragraphs are the page's SEO
 * copy, word for word; the labels inside the drawings are illustrative. Each drawing is finished by
 * default (no JS, reduced motion); with motion it plays once in view. No client JS: CSS only.
 *   2. Where it helps: an orbit. The week's files wait on the left; a comet circles the ring once
 *      per file, lighting the three repeated steps, and each lap adds a row to one combined file.
 *   3. Build visually: an exploded view of three glass layers (Workflow Designer: the sequence;
 *      Quantum Machines: the tasks; QuantumLoop: the repetition) that part as the section arrives.
 *   4. Repetition and timing: a porcelain board. Scheduling (a timetable, weekdays at 07:00) starts
 *      the pipeline once a day; inside each run, QuantumLoop takes the same steps through six
 *      locations.
 *   5. Review first: a walkthrough review sheet (sample inputs, each step checked, the expected
 *      output matched, stamped "Ready to expand"), then the full collection fills and monitoring
 *      shows its status and history.
 */

const QL = FEATURES.quantumloop;
const [, B, C, D, E] = QL.sections;

const r1 = (n: number) => Math.round(n * 10) / 10;

// =====================================================================================
// 2. Where no code workflow loop automation helps.
// =====================================================================================
const FILES = ["mon_rates.csv", "tue_rates.csv", "wed_rates.csv", "thu_rates.csv", "fri_rates.csv"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const STEPS: { icon: IconName; name: string; rest: string }[] = [
  { icon: "extract", name: "Extract", rest: "the rows" },
  { icon: "transform", name: "Clean", rest: "the columns" },
  { icon: "check", name: "Check", rest: "the totals" },
];

// The ring (stage 1000 × 660). A file enters at the left and the comet runs clockwise: the three
// steps sit at 45°, 90° and 135° from the entry, the finished row leaves at 180°, and the lower half
// brings the comet back for the next file.
const RX = 500;
const RY = 330;
const R = 150;
const onRing = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return [r1(RX - r * Math.cos(a)), r1(RY - r * Math.sin(a))] as const;
};
const STATIONS = [45, 90, 135].map((d) => onRing(d));
const CARD_X = [356, 500, 644];
const TICKS = Array.from({ length: 72 }, (_, i) => i * 5);

function Where({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.where}`} data-header="dark">
      <div className={`container ${sk.split}`}>
        <div className={sk.words}>
          <Title sec={sec} />
          <Body sec={sec} />
        </div>
        <Stage
          w={1000}
          h={660}
          className={`${sk.canvas} ${s.orbit}`}
          label="Illustration: a recurring file preparation job planned as a loop. This week's five rate files come in on the left; for each file in turn the same three steps repeat (extract the rows, clean the columns, check the totals); each finished file adds a row to one combined file at the end, checked and ready to share. The same plan works when the collection is records or locations."
        >
          <span className={s.glow} />

          {/* The three things to define. */}
          <span className={`${sk.at} ${s.zone}`} style={at(40, 40)}>
            <Icon name="arrow" /> Comes in
          </span>
          <span className={`${sk.at} ${s.zone}`} data-center="" style={at(RX - 100, 40, 200)}>
            <Icon name="loop" /> Repeats
          </span>
          <span className={`${sk.at} ${s.zone}`} style={at(790, 40)}>
            <Icon name="target" /> At the end
          </span>

          {/* The ring: a bezel of ticks, the track, the wires in and out, and the leaders to the steps. */}
          <svg className={`${sk.at} ${s.lines}`} style={at(0, 0, 1000, 660)} viewBox="0 0 1000 660">
            <defs>
              <linearGradient id="ql-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.5" />
                <stop offset="0.5" stopColor="#5c92ff" stopOpacity="0.55" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0.14" />
              </linearGradient>
            </defs>
            <g className={s.bezel}>
              {TICKS.map((d) => {
                const [x1, y1] = onRing(d, R + 14);
                const [x2, y2] = onRing(d, R + (d % 45 === 0 ? 24 : 19));
                return <line key={d} x1={x1} y1={y1} x2={x2} y2={y2} data-major={d % 45 === 0 ? "" : undefined} />;
              })}
            </g>
            <circle className={s.track} cx={RX} cy={RY} r={R} />
            <circle className={s.inner} cx={RX} cy={RY} r={R - 22} />
            <path className={s.wire} d={`M230 ${RY}H${RX - R}`} />
            <path className={s.wire} d={`M${RX + R} ${RY}H790`} />
            {STATIONS.map(([x, y], k) => (
              <path key={k} className={s.leader} d={`M${CARD_X[k]} 132L${x} ${y}`} />
            ))}
          </svg>

          <span className={`${sk.at} ${s.pulse}`} data-way="in" style={at(230 - 5, RY - 5, 10, 10)} />
          <span className={`${sk.at} ${s.pulse}`} data-way="out" style={at(RX + R - 5, RY - 5, 10, 10)} />

          {/* The comet: one lap per file. */}
          <span className={`${sk.at} ${s.comet}`} style={at(RX - R - 10, RY - R - 10, 2 * R + 20, 2 * R + 20)}>
            <i />
          </span>

          {STATIONS.map(([x, y], k) => (
            <span key={k} className={`${sk.at} ${s.station}`} data-k={k} style={at(x - 9, y - 9, 18, 18)} />
          ))}
          {STEPS.map((st, k) => (
            <div key={st.name} className={`${sk.at} ${s.stepCard}`} data-k={k} style={at(CARD_X[k] - 68, 72, 136, 60)}>
              <b>
                <em>{k + 1}</em>
                {st.name}
              </b>
              <small>{st.rest}</small>
            </div>
          ))}

          {/* Which file the loop is on. */}
          <div className={`${sk.at} ${s.count}`} style={at(RX - 100, RY - 62, 200, 124)}>
            <span className={s.countKick}>File</span>
            <span className={s.countNum}>
              <span className={s.roll}>
                {FILES.map((_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </span>
              <i>/ {FILES.length}</i>
            </span>
            <span className={s.countNote}>
              <Icon name="loop" /> once per file
            </span>
          </div>
          <span className={`${sk.at} ${s.next}`} style={at(RX - 60, RY + R - 15, 120, 30)}>
            next file
          </span>

          {/* Comes in: this week's files. */}
          <ul className={`${sk.at} ${s.queue}`} style={at(40, 176, 190)}>
            {FILES.map((f, i) => (
              <li key={f} data-i={i}>
                <Icon name="file" />
                <span>{f}</span>
                <i className={s.done}>
                  <Icon name="check" />
                </i>
              </li>
            ))}
          </ul>

          {/* At the end: one combined file. */}
          <div className={`${sk.at} ${s.doc}`} style={at(790, 170, 170, 320)}>
            <span className={s.docIcon}>
              <Icon name="doc" />
            </span>
            <b>One combined file</b>
            <code>week_rates.csv</code>
            <ul className={s.docRows}>
              {DAYS.map((d, i) => (
                <li key={d} data-i={i}>
                  <span>{d}</span>
                  <i />
                  <i />
                  <i />
                </li>
              ))}
            </ul>
            <span className={s.seal}>
              <Icon name="check" />
              Checked and ready to share
            </span>
          </div>

          {/* The same plan for other collections. */}
          <div className={`${sk.at} ${s.same}`} style={at(0, 596, 1000)}>
            <span>The same plan when the collection is</span>
            <span className={s.kind}>
              <Icon name="list" /> Records
            </span>
            <span className={s.kind} data-on="">
              <Icon name="file" /> Files
            </span>
            <span className={s.kind}>
              <Icon name="pin" /> Locations
            </span>
          </div>
        </Stage>
      </div>
    </section>
  );
}

// =====================================================================================
// 3. Build the repeated steps visually.
// =====================================================================================
// Three 520 × 320 planes, tilted (rotateX 55°, rotateZ −40°) and lifted 0, 150 and 300 px. In the
// drawing (no perspective) a plane's right-hand corner lands at the scene centre + (302, −25.6) and
// each 100 px of lift raises it 81.9 px; the callouts are lined up with those corners.
const SCX = 330;
const SCY = 470;
const LIFT = [300, 150, 0];
const cornerY = (z: number) => r1(SCY - 25.6 - 0.8192 * z);
const CORNER_X = SCX + 302;
const LAYERS: { id: string; name: string; role: string; icon: IconName }[] = [
  { id: "loop", name: "QuantumLoop", role: "Supplies the repetition", icon: "loop" },
  { id: "machines", name: "Quantum Machines", role: "Extraction, transformation or analysis tasks", icon: "machine" },
  { id: "designer", name: "Workflow Designer", role: "Makes the sequence understandable", icon: "canvas" },
];
const MACHINES: { icon: IconName; name: string }[] = [
  { icon: "extract", name: "Extract" },
  { icon: "transform", name: "Transform" },
  { icon: "analyse", name: "Analyze" },
];

function Visual({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.visual}`} data-header="dark">
      <div className={`container ${sk.split} ${sk.flip}`}>
        <Stage
          w={1000}
          h={720}
          className={`${sk.canvas} ${s.layers}`}
          label="Illustration: an exploded view of one repeated workflow in three layers. At the bottom, Workflow Designer holds the sequence: the week's files, then the repeated part, then a summary. Above it, Quantum Machines provide the tasks in the repeated part: extract, transform and analyze. On top, QuantumLoop supplies the repetition: the same machines run for each file."
        >
          <span className={s.glow} />
          <div className={`${sk.at} ${s.scene}`} style={at(SCX - 260, SCY - 160, 520, 320)}>
            {/* Workflow Designer: the sequence. */}
            <div className={s.plane} data-p="designer" style={vars({ "--z": "0px" })}>
              <span className={s.planeTag}>
                <Icon name="canvas" /> Workflow Designer
              </span>
              <svg className={s.planeLines} viewBox="0 0 520 320">
                <path d="M116 160H130M390 160H404" />
              </svg>
              <span className={s.node} style={at(24, 120, 92, 80)}>
                <Icon name="cloud" />
                Week&apos;s files
              </span>
              <span className={s.slot} style={at(130, 70, 260, 180)} />
              <span className={s.node} style={at(404, 120, 92, 80)}>
                <Icon name="report" />
                Summary
              </span>
            </div>

            {/* Quantum Machines: the tasks. */}
            <div className={s.plane} data-p="machines" style={vars({ "--z": "150px" })}>
              <svg className={s.planeLines} viewBox="0 0 520 320">
                <path d="M204 158H226M294 158H316" />
              </svg>
              <span className={s.packet} />
              {MACHINES.map((m, i) => (
                <span key={m.name} className={s.machine} style={at(136 + i * 90, 124, 68, 68)}>
                  <Icon name={m.icon} />
                  <small>{m.name}</small>
                </span>
              ))}
            </div>

            {/* QuantumLoop: the repetition. */}
            <div className={s.plane} data-p="loop" style={vars({ "--z": "300px" })}>
              <span className={s.frame} style={at(130, 70, 260, 180)}>
                <span className={s.frameTag}>
                  <Icon name="loop" /> QuantumLoop
                </span>
                <span className={s.frameEach}>× each file</span>
              </span>
            </div>
          </div>

          {/* The callouts, flat, beside each layer's corner. */}
          <svg className={`${sk.at} ${s.callLines}`} style={at(0, 0, 1000, 720)} viewBox="0 0 1000 720">
            {LIFT.map((z) => (
              <g key={z}>
                <circle cx={CORNER_X} cy={cornerY(z)} r="4" />
                <path d={`M${CORNER_X + 8} ${cornerY(z)}H704`} />
              </g>
            ))}
          </svg>
          {LAYERS.map((l, i) => (
            <div key={l.id} className={`${sk.at} ${s.callout}`} data-k={i} style={at(716, cornerY(LIFT[i]) - 40, 264, 80)}>
              <span className={s.callIcon}>
                <Icon name={l.icon} />
              </span>
              <span>
                <b>{l.name}</b>
                <small>{l.role}</small>
              </span>
            </div>
          ))}
        </Stage>
        <div className={sk.words}>
          <Title sec={sec} />
          <Body sec={sec} />
        </div>
      </div>
    </section>
  );
}

// =====================================================================================
// 4. Separate repetition from timing.
// =====================================================================================
const LOCATIONS = ["North", "South", "East", "West", "Central", "Coast"];
const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const TRIGGERS: { icon: IconName; name: string }[] = [
  { icon: "clock", name: "Timetable" },
  { icon: "bolt", name: "Event" },
  { icon: "link", name: "After a workflow" },
];
const LOOP_STEPS = ["Extract", "Clean", "Check"];

function Timing({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.timing}`} data-header="dark">
      <div className="container">
        <div className={sk.head}>
          <Title sec={sec} />
          <div className={sk.headBody}>
            <Body sec={sec} />
          </div>
        </div>
        <Stage
          w={1728}
          h={560}
          className={s.board}
          io="top 78%"
          extra={{ "data-header": "light" }}
          label="Illustration: timing and repetition kept apart. Scheduling decides when the pipeline runs: a timetable starts it once each weekday at 07:00 (an event or another workflow finishing could start it instead). Inside each run, QuantumLoop decides which work repeats: the same three steps (extract, clean, check) run for each of six locations."
        >
          {/* Scheduling: when. */}
          <div className={`${sk.at} ${s.card}`} style={at(40, 40, 560, 480)} />
          <div className={`${sk.at} ${s.cardHead}`} style={at(72, 72, 500)}>
            <span className={s.cardIcon}>
              <Icon name="calendar" />
            </span>
            <span>
              <b>Scheduling</b>
              <small>Decides when the pipeline runs</small>
            </span>
          </div>
          <span className={`${sk.at} ${s.label}`} style={at(72, 160)}>
            Starts on
          </span>
          <div className={`${sk.at} ${s.segment}`} style={at(72, 186, 496, 50)}>
            {TRIGGERS.map((t, i) => (
              <span key={t.name} data-on={i === 0 ? "" : undefined}>
                <Icon name={t.icon} />
                {t.name}
              </span>
            ))}
          </div>
          <div className={`${sk.at} ${s.time}`} style={at(72, 262)}>
            07:00
            <small>every weekday</small>
          </div>
          <ul className={`${sk.at} ${s.week}`} style={at(72, 400, 496, 84)}>
            {WEEK.map((d, i) => (
              <li key={d} data-i={i} data-off={i > 4 ? "" : undefined}>
                <b>{d}</b>
                <small>{i > 4 ? "—" : "07:00"}</small>
                <i>
                  <Icon name="check" />
                </i>
              </li>
            ))}
          </ul>

          {/* One start a day. */}
          <svg className={`${sk.at} ${s.join}`} style={at(600, 250, 160, 60)} viewBox="0 0 160 60">
            <path d="M0 30H150" />
            <path d="M143 23l8 7-8 7" />
          </svg>
          <span className={`${sk.at} ${s.joinLabel}`} style={at(600, 244, 160)}>
            Starts the run
          </span>
          <span className={`${sk.at} ${s.start}`} style={at(596, 275, 10, 10)} />

          {/* QuantumLoop: which work repeats. */}
          <div className={`${sk.at} ${s.card}`} style={at(760, 40, 928, 480)} />
          <div className={`${sk.at} ${s.cardHead}`} style={at(792, 72, 600)}>
            <span className={s.cardIcon} data-loop="">
              <Icon name="loop" />
            </span>
            <span>
              <b>QuantumLoop</b>
              <small>Decides which work repeats</small>
            </span>
          </div>
          <div className={`${sk.at} ${s.runTags}`} style={at(1330, 82, 326)}>
            <span>
              <Icon name="report" /> Daily location report
            </span>
          </div>
          <div className={`${sk.at} ${s.loopFrame}`} style={at(792, 152, 864, 348)}>
            <span className={s.loopTag}>
              <Icon name="loop" /> × each location
            </span>
          </div>
          <ul className={`${sk.at} ${s.rows}`} style={at(812, 178, 824)}>
            {LOCATIONS.map((l, i) => (
              <li key={l} data-i={i}>
                <span className={s.loc}>
                  <Icon name="pin" />
                  {l}
                </span>
                {LOOP_STEPS.map((st, k) => (
                  <span key={st} className={s.chip} data-k={k}>
                    <i />
                    {st}
                  </span>
                ))}
                <span className={s.state}>
                  <span className={s.wait}>Waiting</span>
                  <span className={s.ok}>
                    <Icon name="check" /> Done
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Stage>
      </div>
    </section>
  );
}

// =====================================================================================
// 5. Review the process before expanding it.
// =====================================================================================
const SAMPLES = ["north.csv", "east.csv", "coast.csv"];
const CHECKS = [
  { name: "Extract the rows", means: "Every row is read from each file" },
  { name: "Clean the columns", means: "Column names match the agreed list" },
  { name: "Check the totals", means: "Totals match the source file" },
];
const CELLS = Array.from({ length: 48 }, (_, i) => i);
const HISTORY = [62, 70, 58, 74, 66, 80, 72, 68, 84, 76, 70, 88];

function Review({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.review}`} data-header="dark">
      <div className={`container ${sk.split}`}>
        <div className={sk.words}>
          <Title sec={sec} />
          <Body sec={sec} />
        </div>
        <Stage
          w={1000}
          h={770}
          className={`${sk.canvas} ${s.reviewStage}`}
          label="Illustration: reviewing a loop before expanding it. A walkthrough review sheet lists three representative input files, checks what each repeated step means (rows extracted, columns cleaned, totals checked) and compares the expected output with the result, which matches; it is stamped ready to expand. Then the full collection of 48 files runs, and monitoring shows its status and history."
        >
          <span className={s.glow} />

          {/* The walkthrough review. */}
          <div className={`${sk.at} ${s.sheet}`} style={at(40, 40, 500, 690)}>
            <header className={s.sheetHead}>
              <span>
                <b>Walkthrough review</b>
                <small>Weekly rate files · sample run</small>
              </span>
              <span className={s.status}>
                <span className={s.inReview}>In review</span>
                <span className={s.approved}>
                  <Icon name="check" /> Approved
                </span>
              </span>
            </header>

            <span className={s.sheetLabel}>Representative inputs</span>
            <ul className={s.samples}>
              {SAMPLES.map((f) => (
                <li key={f}>
                  <Icon name="file" />
                  {f}
                </li>
              ))}
            </ul>

            <span className={s.sheetLabel}>Each repeated step</span>
            <ol className={s.checks}>
              {CHECKS.map((c, i) => (
                <li key={c.name} data-i={i}>
                  <em>{i + 1}</em>
                  <span>
                    <b>{c.name}</b>
                    <small>{c.means}</small>
                  </span>
                  <i className={s.box}>
                    <Icon name="check" />
                  </i>
                </li>
              ))}
            </ol>

            <div className={s.outHead}>
              <span className={s.sheetLabel}>Expected output</span>
              <span className={s.matches}>
                <Icon name="check" /> Matches
              </span>
            </div>
            <div className={s.compare}>
              <span className={s.table}>
                <small>Expected</small>
                <span className={s.grid}>
                  {Array.from({ length: 9 }, (_, i) => (
                    <i key={i} />
                  ))}
                </span>
              </span>
              <span className={s.equals}>=</span>
              <span className={s.table} data-result="">
                <small>Result</small>
                <span className={s.grid}>
                  {Array.from({ length: 9 }, (_, i) => (
                    <i key={i} style={vars({ "--i": i })} />
                  ))}
                </span>
              </span>
            </div>

            <footer className={s.sheetFoot}>
              <span className={s.sign}>
                <svg viewBox="0 0 150 40">
                  <path pathLength={1} d="M4 28c10-14 18-22 22-18s-8 20-2 20 14-24 20-22-4 18 2 18 10-12 16-12 4 10 10 10 12-8 20-9 18 2 30-1" />
                </svg>
                <small>Reviewed in the walkthrough</small>
              </span>
              <span className={s.stamp}>Ready to expand</span>
            </footer>
          </div>

          {/* The beam from the approved review to the full collection. */}
          <svg className={`${sk.at} ${s.beam}`} style={at(540, 0, 40, 770)} viewBox="0 0 40 770">
            <path d="M0 214H40" />
          </svg>
          <span className={`${sk.at} ${s.beamDot}`} style={at(535, 209, 10, 10)} />

          {/* Then the full collection. */}
          <div className={`${sk.at} ${s.panel}`} style={at(580, 40, 380, 360)}>
            <header className={s.panelHead}>
              <span>
                <b>Then the full collection</b>
                <small>48 rate files</small>
              </span>
              <span className={s.phase}>
                <span className={s.planned}>Planned next</span>
                <span className={s.running}>Expanded</span>
              </span>
            </header>
            <span className={s.cells}>
              {CELLS.map((i) => (
                <i key={i} data-sample={i === 0 || i === 9 || i === 26 ? "" : undefined} style={vars({ "--i": i })} />
              ))}
            </span>
          </div>

          {/* Monitoring: status and history. */}
          <div className={`${sk.at} ${s.panel}`} data-monitor="" style={at(580, 424, 380, 306)}>
            <header className={s.panelHead}>
              <span>
                <b>
                  <Icon name="history" /> Monitoring
                </b>
                <small>Status and history</small>
              </span>
              <span className={s.phase}>
                <span className={s.planned}>Running</span>
                <span className={s.running} data-ok="">
                  Completed
                </span>
              </span>
            </header>
            <span className={s.meta}>
              <small>Progress</small>
              <small>48 files</small>
            </span>
            <span className={s.bar}>
              <i />
            </span>
            <span className={s.meta}>
              <small>History</small>
              <small>Last 12 runs</small>
            </span>
            <span className={s.history}>
              {HISTORY.map((h, i) => (
                <i key={i} style={vars({ "--h": `${h}%` })} />
              ))}
            </span>
          </div>
        </Stage>
      </div>
    </section>
  );
}

export const QlWhere = () => <Where sec={B} />;
export const QlVisual = () => <Visual sec={C} />;
export const QlTiming = () => <Timing sec={D} />;
export const QlReview = () => <Review sec={E} />;
