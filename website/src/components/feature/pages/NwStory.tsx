import { FEATURES } from "@/content/features";
import { Icon, type IconName } from "../icons";
import { at, Body, k as sk, Stage, Title, vars, type Sec } from "../StoryKit";
import s from "./NwStory.module.scss";

/**
 * Nested Workflows, the second section in its own design (user, 2026-12-11: "redesign again in
 * premium way"): the handoff, as a sealed module. Its name plate types the name that explains its
 * job; messy booking rows go in, pass three lit steps and come out clean, and the result reaches the
 * two people who depend on it. The labels inside the drawing are illustrative. It is finished by
 * default (no JS, reduced motion); with motion it plays once in view. No client JS: CSS only.
 */

const [, HANDOFF] = FEATURES["nested-workflows"].sections;

const path = (d: string) => vars({ offsetPath: `path("${d}")` });

// =====================================================================================
// Build nested data workflows around clear handoffs.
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

// The page's second section, for FeatureStory’s `own`.
export const NwHandoff = () => <Handoff sec={HANDOFF} />;
