import { FEATURES } from "@/content/features";
import { Icon, type IconName } from "../icons";
import { at, Body, k as sk, Stage, Title, vars, type Sec } from "../StoryKit";
import s from "./NwStory.module.scss";

/**
 * Nested Workflows, sections 2–5 in their own designs (user, 2026-12-11: "redesign again in premium
 * way"); section 1 stays shared. The titles and paragraphs are the page's SEO copy, word for word;
 * the labels inside the drawings are illustrative. Each drawing is finished by default (no JS,
 * reduced motion); with motion it plays once in view. No client JS: CSS only.
 *   2. Handoffs: a sealed module. Its name plate types the name that explains its job; messy booking
 *      rows go in, pass three lit steps and come out clean, and the result reaches the two people who
 *      depend on it.
 *   3. Level of reuse: nested glass frames (process, sequence, task) with a viewfinder and a level
 *      gauge, which alternate between a single extraction step (a Quantum Machine) and a preparation
 *      sequence (a nested workflow).
 *   4. Reuse, repetition, timing: one pipeline with three decisions drawn on it (cobalt reuse, green
 *      repetition, amber timing); each lights in turn beside the question it answers.
 *   5. The larger process: Workflow Designer in walkthrough mode. A cursor opens the preparation
 *      sequence, its steps run, the view returns and the handoff to analysis is shown.
 */

const NW = FEATURES["nested-workflows"];
const [, B, C, D, E] = NW.sections;

const path = (d: string) => vars({ offsetPath: `path("${d}")` });

// =====================================================================================
// 2. Build nested data workflows around clear handoffs.
// =====================================================================================
const RAW: [string, string, boolean, boolean][] = [
  // date, amount, date looks off, amount looks off
  ["03/12/26", "€120", true, true],
  ["Dec 4", "95 USD", true, true],
  ["2026-12-05", "$1,040", false, true],
  ["5.12.26", "£88", true, true],
];
const CLEAN: [string, string][] = [
  ["2026-12-03", "USD 130.00"],
  ["2026-12-04", "USD 95.00"],
  ["2026-12-05", "USD 1,040.00"],
  ["2026-12-05", "USD 112.00"],
];
const PREP: [IconName, string][] = [
  ["extract", "Read"],
  ["transform", "Fix formats"],
  ["check", "Check totals"],
];
const PEOPLE: [string, string, string][] = [
  ["RM", "Revenue manager", "Weekly revenue review"],
  ["FA", "Finance analyst", "Month-end close"],
];

// Stage 1000 × 640. The cards and the module share a centre line at y 228.
const IN_D = "M276 228H316";
const OUT_D = "M684 228H724";
const BUS_A = "M842 372V430H260V476";
const BUS_B = "M842 372V430H740V476";

function Handoff({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.handoff}`} data-header="dark">
      <div className={`container ${sk.split}`}>
        <div className={sk.words}>
          <Title sec={sec} />
          <Body sec={sec} />
        </div>
        <Stage
          w={1000}
          h={640}
          className={`${sk.canvas} ${s.module}`}
          label="Illustration: a nested workflow built around a clear handoff. It receives a raw bookings table with mixed date and currency formats, carries a name that explains its job (Prepare bookings), runs three steps (read, fix formats, check totals) and returns a clean bookings table. A revenue manager and a finance analyst, who depend on its output, receive the result."
        >
          <span className={s.glow} />

          <span className={`${sk.at} ${s.zone}`} style={at(40, 50)}>
            <Icon name="arrow" /> Receives
          </span>
          <span className={`${sk.at} ${s.zone}`} data-center="" style={at(316, 50, 368)}>
            <Icon name="nest" /> Named for its job
          </span>
          <span className={`${sk.at} ${s.zone}`} style={at(724, 50)}>
            <Icon name="target" /> Returns
          </span>

          {/* What it receives. */}
          <div className={`${sk.at} ${s.table}`} data-raw="" style={at(40, 84, 236, 288)}>
            <header>
              <span className={s.tIcon}>
                <Icon name="table" />
              </span>
              <b>Raw bookings</b>
            </header>
            <span className={s.cols}>
              <small>Date</small>
              <small>Amount</small>
            </span>
            <ol>
              {RAW.map(([d, a, dOff, aOff], i) => (
                <li key={d} data-i={i}>
                  <span data-off={dOff ? "" : undefined}>{d}</span>
                  <span data-off={aOff ? "" : undefined}>{a}</span>
                </li>
              ))}
            </ol>
            <footer className={s.warn}>
              <Icon name="alert" /> Mixed formats
            </footer>
          </div>

          {/* The wires: in, out and down to the people who use the result. */}
          <svg className={`${sk.at} ${s.wires}`} style={at(0, 0, 1000, 640)} viewBox="0 0 1000 640">
            <path d={IN_D} />
            <path d={OUT_D} />
            <path className={s.bus} d={BUS_A} />
            <path className={s.bus} d="M740 430V476" />
          </svg>
          {[0, 1, 2, 3].map((i) => (
            <span key={`in${i}`} className={`${sk.at} ${s.dot}`} data-in-dot={i} style={{ ...at(0, 0), ...path(IN_D) }} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <span key={`out${i}`} className={`${sk.at} ${s.dot}`} data-out-dot={i} style={{ ...at(0, 0), ...path(OUT_D) }} />
          ))}
          <span className={`${sk.at} ${s.dot}`} data-bus="0" style={{ ...at(0, 0), ...path(BUS_A) }} />
          <span className={`${sk.at} ${s.dot}`} data-bus="1" style={{ ...at(0, 0), ...path(BUS_B) }} />

          {/* The sealed module: its name plate and a window onto the steps inside. */}
          <div className={`${sk.at} ${s.capsule}`} style={at(316, 108, 368, 240)}>
            <span className={s.eyebrow}>
              <Icon name="nest" /> Nested workflow
            </span>
            <span className={s.plate}>
              <span className={s.typed}>Prepare bookings</span>
              <i className={s.caret} />
            </span>
            <span className={s.window}>
              <i className={s.rail} />
              {PREP.map(([icon, name], i) => (
                <span key={name} className={s.step} data-i={i}>
                  <span className={s.stepIcon}>
                    <Icon name={icon} />
                  </span>
                  <small>{name}</small>
                </span>
              ))}
            </span>
          </div>
          <span className={`${sk.at} ${s.port}`} style={at(306, 218, 20, 20)} />
          <span className={`${sk.at} ${s.port}`} style={at(674, 218, 20, 20)} />

          {/* What it returns. */}
          <div className={`${sk.at} ${s.table}`} data-clean="" style={at(724, 84, 236, 288)}>
            <header>
              <span className={s.tIcon}>
                <Icon name="table" />
              </span>
              <b>Clean bookings</b>
            </header>
            <span className={s.cols}>
              <small>Date</small>
              <small>Amount</small>
            </span>
            <ol>
              {CLEAN.map(([d, a], i) => (
                <li key={i} data-i={i}>
                  <span>{d}</span>
                  <span>{a}</span>
                </li>
              ))}
            </ol>
            <footer className={s.okNote}>
              <Icon name="check" /> One format throughout
            </footer>
          </div>

          {/* The people who depend on its output. */}
          <div className={`${sk.at} ${s.depend}`} style={at(40, 394, 700)}>
            <span className={s.eyebrow}>
              <Icon name="users" /> Depend on its output
            </span>
            <small>They see the name and the result, not every step.</small>
          </div>
          {PEOPLE.map(([ini, role, use], i) => (
            <div key={ini} className={`${sk.at} ${s.person}`} data-i={i} style={at(i ? 520 : 40, 476, 440, 120)}>
              <span className={s.avatar}>{ini}</span>
              <span className={s.who}>
                <b>{role}</b>
                <small>{use}</small>
              </span>
              <span className={s.got}>
                <span className={s.waiting}>Waiting</span>
                <span className={s.received}>
                  <Icon name="check" /> Received
                </span>
              </span>
            </div>
          ))}
        </Stage>
      </div>
    </section>
  );
}

// =====================================================================================
// 3. Choose the right level of reuse.
// =====================================================================================
const SEQ: [IconName, string][] = [
  ["transform", "Clean"],
  ["integrate", "Join"],
  ["check", "Check"],
];
const LEVELS: [string, string][] = [
  ["Process", "Full workflow"],
  ["Sequence", "Nested workflow"],
  ["Task", "Quantum Machine"],
];

function Reuse({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.reuse}`} data-header="dark">
      <div className={`container ${sk.split} ${sk.flip}`}>
        <Stage
          w={1000}
          h={700}
          className={`${sk.canvas} ${s.levels}`}
          label="Illustration: choosing the smallest understandable unit to reuse. Inside a full workflow (extract, a preparation sequence of clean, join and check, then report), a single extraction step is one task, reused as a Quantum Machine; the preparation sequence is several tasks, reused as a nested workflow. A gauge shows the three levels: process, sequence and task."
        >
          <span className={s.glow} />

          {/* The need, and the unit that fits it: two examples take turns. */}
          <div className={`${sk.at} ${s.need}`} style={at(40, 40, 920, 96)}>
            {(
              [
                ["a", "A single extraction step", "machine", "Reuse a Quantum Machine"],
                ["b", "A preparation sequence", "nest", "Reuse a nested workflow"],
              ] as const
            ).map(([key, need, icon, fit]) => (
              <span key={key} className={s.needRow} data-k={key}>
                <span className={s.needText}>
                  <small>The need</small>
                  <b>{need}</b>
                </span>
                <span className={s.needArrow}>
                  <Icon name="arrow" />
                </span>
                <span className={s.fit}>
                  <Icon name={icon} /> {fit}
                </span>
              </span>
            ))}
          </div>

          {/* The process, with a sequence inside it, with tasks inside that. */}
          <div className={`${sk.at} ${s.proc}`} style={at(40, 168, 680, 492)} />
          <span className={`${sk.at} ${s.legend}`} style={at(64, 155)}>
            <Icon name="canvas" /> Process · Weekly revenue report
          </span>

          <svg className={`${sk.at} ${s.wires}`} style={at(0, 0, 1000, 700)} viewBox="0 0 1000 700">
            <path d="M212 414H248" />
            <path d="M584 414H600" />
            <path data-seq="" d="M360 414H372" />
            <path data-seq="" d="M464 414H476" />
          </svg>

          <div className={`${sk.at} ${s.task}`} data-solo="" style={at(76, 372, 136, 84)}>
            <span className={s.tIcon}>
              <Icon name="extract" />
            </span>
            <b>Extract</b>
            <small>Quantum Machine</small>
          </div>

          <div className={`${sk.at} ${s.seq}`} style={at(248, 300, 336, 228)} />
          <span className={`${sk.at} ${s.legend}`} data-seq="" style={at(266, 287)}>
            <Icon name="nest" /> Sequence · Prepare bookings
          </span>
          {SEQ.map(([icon, name], i) => (
            <div key={name} className={`${sk.at} ${s.mini}`} style={at(268 + i * 104, 386, 92, 56)}>
              <Icon name={icon} />
              <span>{name}</span>
            </div>
          ))}
          <span className={`${sk.at} ${s.seqNote}`} style={at(268, 472, 300)}>
            Three Quantum Machines, reused as one
          </span>

          <div className={`${sk.at} ${s.task}`} data-end="" style={at(600, 372, 110, 84)}>
            <span className={s.tIcon}>
              <Icon name="report" />
            </span>
            <b>Report</b>
          </div>

          {/* The viewfinder: around the task, or around the sequence. */}
          <span className={`${sk.at} ${s.focus}`} data-k="a" style={at(62, 358, 164, 112)} />
          <span className={`${sk.at} ${s.focus}`} data-k="b" style={at(234, 284, 364, 258)} />

          {/* The gauge: process, sequence, task. */}
          <div className={`${sk.at} ${s.gauge}`} style={at(744, 168, 216, 492)}>
            <span className={s.gaugeHead}>
              <small>Smallest understandable unit</small>
            </span>
            {LEVELS.map(([name, sub], i) => (
              <span key={name} className={s.level} data-l={i}>
                <span className={s.squares} data-l={i}>
                  <i />
                  <i />
                  <i />
                </span>
                <b>{name}</b>
                <small>{sub}</small>
              </span>
            ))}
          </div>
          <span className={`${sk.at} ${s.marker}`} style={at(744, 407, 4, 64)} />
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
// 4. Separate reuse from repetition and timing.
// =====================================================================================
const ASKS: { key: string; icon: IconName; name: string; ask: string; does: string }[] = [
  { key: "reuse", icon: "nest", name: "Nesting", ask: "Which sequence do we reuse?", does: "Reuses a workflow" },
  { key: "repeat", icon: "loop", name: "QuantumLoop", ask: "Which items does it repeat over?", does: "Repeats steps across items" },
  { key: "time", icon: "calendar", name: "Scheduling", ask: "When should it start?", does: "Controls when work starts" },
];
const ITEMS = ["North", "South", "East"];
const TICKS = Array.from({ length: 12 }, (_, i) => i * 30);

function Decide({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.decide}`} data-header="dark">
      <div className="container">
        <div className={sk.head}>
          <Title sec={sec} />
          <div className={sk.headBody}>
            <Body sec={sec} />
          </div>
        </div>
        <Stage
          w={1728}
          h={580}
          className={`${sk.canvas} ${s.three}`}
          io="top 78%"
          label="Illustration: three separate decisions on one process. Nesting answers which sequence is reused: the Prepare data workflow is the same one used in a revenue review and in churn scoring. QuantumLoop answers which items it repeats over: the analysis runs for each hotel (north, south, east). Scheduling answers when it starts: every Monday at 07:00."
        >
          <span className={s.glow} />

          {ASKS.map((a, i) => (
            <div key={a.key} className={`${sk.at} ${s.ask}`} data-k={a.key} style={at(40, 40 + i * 176, 520, 148)}>
              <span className={s.askHead}>
                <span className={s.askIcon}>
                  <Icon name={a.icon} />
                </span>
                <small>{a.name}</small>
              </span>
              <b>{a.ask}</b>
              <span className={s.does}>
                <Icon name="arrow" /> {a.does}
              </span>
              <i className={s.timer} />
            </div>
          ))}

          {/* One process with the three decisions drawn on it. */}
          <div className={`${sk.at} ${s.pipe}`} style={at(600, 40, 1088, 500)} />
          <span className={`${sk.at} ${s.pipeHead}`} style={at(632, 68)}>
            <small>One process</small>
            <b>Weekly revenue report</b>
          </span>

          <svg className={`${sk.at} ${s.wires}`} style={at(0, 0, 1728, 580)} viewBox="0 0 1728 580">
            <path d="M722 330H782" />
            <path d="M932 330H972" />
            <path d="M1192 330H1262" />
            <path d="M1462 330H1532" />
            <path data-k="reuse" d="M987 176C987 236 1082 226 1082 284" />
            <path data-k="reuse" d="M1177 176C1177 236 1082 226 1082 284" />
          </svg>
          <span className={`${sk.at} ${s.dot}`} data-run="" style={{ ...at(0, 0), ...path("M722 330H1532") }} />

          {/* Timing: the start. */}
          <span className={`${sk.at} ${s.when}`} data-k="time" style={at(596, 232, 180)}>
            <span>
              <Icon name="calendar" /> Every Monday · 07:00
            </span>
          </span>
          <span className={`${sk.at} ${s.clock}`} data-k="time" style={at(650, 294, 72, 72)}>
            <svg viewBox="0 0 72 72">
              {TICKS.map((d) => (
                <line key={d} x1="36" y1="7" x2="36" y2={d % 90 ? 11 : 13} transform={`rotate(${d} 36 36)`} />
              ))}
            </svg>
            <i className={s.hand} data-h="" />
            <i className={s.hand} />
          </span>
          <span className={`${sk.at} ${s.under}`} style={at(626, 380, 120)}>
            Start
          </span>

          <div className={`${sk.at} ${s.node}`} style={at(782, 296, 150, 68)}>
            <Icon name="extract" /> Extract
          </div>

          {/* Reuse: the nested workflow and the other workflows that use it. */}
          <span className={`${sk.at} ${s.alsoLabel}`} data-k="reuse" style={at(902, 104, 360)}>
            Same sequence in
          </span>
          {["Revenue review", "Churn scoring"].map((w, i) => (
            <span key={w} className={`${sk.at} ${s.ghost}`} data-k="reuse" style={at(902 + i * 190, 132, 170, 44)}>
              <Icon name="canvas" /> {w}
            </span>
          ))}
          <div className={`${sk.at} ${s.nested}`} data-k="reuse" style={at(972, 284, 220, 92)}>
            <span className={s.nIcon}>
              <Icon name="nest" />
            </span>
            <span>
              <b>Prepare data</b>
              <small>Nested workflow</small>
            </span>
          </div>

          {/* Repetition: the loop around the analysis. */}
          <div className={`${sk.at} ${s.loop}`} data-k="repeat" style={at(1232, 236, 260, 188)} />
          <span className={`${sk.at} ${s.loopTag}`} data-k="repeat" style={at(1250, 223)}>
            <Icon name="loop" /> × each hotel
          </span>
          <div className={`${sk.at} ${s.node} ${s.stacked}`} data-k="repeat" style={at(1262, 296, 200, 68)}>
            <Icon name="analyse" /> Analyze
          </div>
          {ITEMS.map((it, i) => (
            <span key={it} className={`${sk.at} ${s.item}`} data-k="repeat" data-i={i} style={at(1262 + i * 70, 382, 60, 26)}>
              {it}
            </span>
          ))}

          <div className={`${sk.at} ${s.node}`} style={at(1532, 296, 124, 68)}>
            <Icon name="report" /> Report
          </div>

          <span className={`${sk.at} ${s.key}`} style={at(632, 488, 1024)}>
            <span data-k="reuse">
              <i /> Reuse · Nesting
            </span>
            <span data-k="repeat">
              <i /> Repetition · QuantumLoop
            </span>
            <span data-k="time">
              <i /> Timing · Scheduling
            </span>
          </span>
        </Stage>
      </div>
    </section>
  );
}

// =====================================================================================
// 5. Make the larger process easier to explain.
// =====================================================================================
const INSIDE: [IconName, string][] = [
  ["transform", "Clean the records"],
  ["integrate", "Join the sources"],
  ["check", "Validate the totals"],
];
const NOTES: [string, string][] = [
  ["The full process", "Four steps in one view"],
  ["Open the nested sequence", "Preparation, step by step"],
  ["Show the handoff", "Preparation before analysis"],
];

function Explain({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.explain}`} data-header="dark">
      <div className={`container ${sk.split}`}>
        <div className={sk.words}>
          <Title sec={sec} />
          <Body sec={sec} />
        </div>
        <Stage
          w={1000}
          h={700}
          className={`${sk.canvas} ${s.studio}`}
          label="Illustration: explaining a larger process in Workflow Designer. The weekly revenue report runs extract, preparation, analyze and report. In a walkthrough, the preparation step opens to show its nested workflow (clean the records, join the sources, validate the totals); then the view returns and the handoff is shown: preparation passes a clean bookings table to analysis."
        >
          <span className={s.glow} />

          {/* The window. */}
          <div className={`${sk.at} ${s.win}`} style={at(40, 40, 920, 620)} />
          <span className={`${sk.at} ${s.lights}`} style={at(64, 60)}>
            <i />
            <i />
            <i />
          </span>
          <span className={`${sk.at} ${s.app}`} style={at(124, 56)}>
            Workflow Designer
          </span>
          <span className={`${sk.at} ${s.crumbs}`} style={at(330, 56, 340)}>
            <span>Weekly revenue report</span>
            <span className={s.crumb}>
              <Icon name="arrow" /> Preparation
            </span>
          </span>
          <span className={`${sk.at} ${s.mode}`} style={at(812, 54)}>
            <Icon name="play" /> Walkthrough
          </span>

          {/* The canvas: the overview, and the nested sequence it opens into. */}
          <div className={`${sk.at} ${s.board}`} style={at(40, 92, 920, 400)}>
            <div className={s.overview}>
              <svg className={`${sk.at} ${s.wires}`} style={at(0, 0, 920, 400)} viewBox="0 0 920 400">
                <path d="M190 200H240" />
                <path className={s.handEdge} d="M490 200H560" />
                <path className={s.leader} d="M525 134V196" />
                <path d="M710 200H750" />
              </svg>
              <div className={`${sk.at} ${s.wNode}`} style={at(40, 166, 150, 68)}>
                <Icon name="extract" /> Extract
              </div>
              <div className={`${sk.at} ${s.prep}`} style={at(240, 148, 250, 104)}>
                <span className={s.pIcon}>
                  <Icon name="nest" />
                </span>
                <span>
                  <b>Preparation</b>
                  <small>Nested workflow · 3 steps</small>
                </span>
              </div>
              <div className={`${sk.at} ${s.wNode}`} data-analyze="" style={at(560, 166, 150, 68)}>
                <Icon name="analyse" /> Analyze
              </div>
              <div className={`${sk.at} ${s.wNode}`} style={at(750, 166, 130, 68)}>
                <Icon name="report" /> Report
              </div>
              <span className={`${sk.at} ${s.dot}`} data-hand="" style={{ ...at(0, 0), ...path("M490 200H560") }} />
              <span className={`${sk.at} ${s.passes}`} style={at(425, 104, 200)}>
                <span>
                  <Icon name="table" /> Clean bookings table
                </span>
              </span>
              <span className={`${sk.at} ${s.caption}`} style={at(310, 330, 300)}>
                <span>
                  <Icon name="arrow" /> Preparation before analysis
                </span>
              </span>
            </div>

            <div className={s.inside}>
              <div className={`${sk.at} ${s.inFrame}`} style={at(40, 70, 840, 260)} />
              <span className={`${sk.at} ${s.inTag}`} style={at(60, 57)}>
                <Icon name="nest" /> Preparation · nested workflow
              </span>
              <svg className={`${sk.at} ${s.wires}`} style={at(0, 0, 920, 400)} viewBox="0 0 920 400">
                <path d="M40 200H880" />
              </svg>
              <span className={`${sk.at} ${s.dot}`} data-inside="" style={{ ...at(0, 0), ...path("M40 200H880") }} />
              {INSIDE.map(([icon, name], i) => (
                <div key={name} className={`${sk.at} ${s.wNode} ${s.inStep}`} data-i={i} style={at(100 + i * 255, 168, 190, 64)}>
                  <Icon name={icon} /> {name}
                </div>
              ))}
              <span className={`${sk.at} ${s.inPort}`} style={at(32, 192, 16, 16)} />
              <span className={`${sk.at} ${s.inPort}`} style={at(872, 192, 16, 16)} />
              <span className={`${sk.at} ${s.inIO}`} style={at(56, 262)}>
                In · Raw bookings
              </span>
              <span className={`${sk.at} ${s.inIO}`} data-end="" style={at(564, 262, 300)}>
                Out · Clean bookings table
              </span>
            </div>

            {/* The presenter's pointer. */}
            <span className={`${sk.at} ${s.ripple}`} style={at(345, 180, 40, 40)} />
            <span className={`${sk.at} ${s.cursor}`} style={at(0, 0, 22, 22)}>
              <svg viewBox="0 0 22 22">
                <path d="M3 2l15 8.2-6.6 1.6L8.6 19z" />
              </svg>
            </span>
          </div>

          {/* The walkthrough notes. */}
          <div className={`${sk.at} ${s.notes}`} style={at(40, 492, 920, 168)} />
          <span className={`${sk.at} ${s.notesHead}`} style={at(72, 514)}>
            Walkthrough
          </span>
          {NOTES.map(([t, sub], i) => (
            <div key={t} className={`${sk.at} ${s.note}`} data-i={i} style={at(72 + i * 290, 548, 262, 84)}>
              <i className={s.noteBar}>
                <i />
              </i>
              <span className={s.noteNum}>{i + 1}</span>
              <b>{t}</b>
              <small>{sub}</small>
            </div>
          ))}
        </Stage>
      </div>
    </section>
  );
}

export const NwHandoff = () => <Handoff sec={B} />;
export const NwReuse = () => <Reuse sec={C} />;
export const NwDecide = () => <Decide sec={D} />;
export const NwExplain = () => <Explain sec={E} />;
