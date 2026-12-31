import { FEATURES } from "@/content/features";
import { Icon, type IconName } from "../icons";
import { at, Body, k as sk, Stage, Title, type Sec } from "../StoryKit";
import s from "./QlStory.module.scss";

/**
 * QuantumLoop, the second section in its own design (user, 2026-12-11: "re-generate this sections
 * in luxurious and premium way"): where it helps, as an orbit. The week's files wait on the left; a
 * comet circles the ring once per file, lighting the three repeated steps, and each lap adds a row
 * to one combined file. The labels inside the drawing are illustrative. It is finished by default
 * (no JS, reduced motion); with motion it plays once in view. No client JS: CSS only.
 */

const [, WHERE] = FEATURES.quantumloop.sections;

const r1 = (n: number) => Math.round(n * 10) / 10;

// =====================================================================================
// Where no code workflow loop automation helps.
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

// The page's second section, for FeatureStory’s `own`.
export const QlWhere = () => <Where sec={WHERE} />;
