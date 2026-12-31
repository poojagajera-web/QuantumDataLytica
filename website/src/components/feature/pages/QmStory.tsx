import { FEATURES } from "@/content/features";
import { Icon } from "../icons";
import { at, Body, k as sk, Stage, Title, vars, type Sec } from "../StoryKit";
import s from "./QmStory.module.scss";

/**
 * Quantum Machines, the second section in its own design: Python. A dark developer side types
 * the code, the custom machine it becomes slides into the light business side's workflow, and the
 * report fills in. The labels inside the drawing are illustrative. It is finished by default (no
 * JS, reduced motion); with motion the feature story's root gets `data-live` and the stage
 * `data-in` in view.
 */

const [, PYTHON] = FEATURES["quantum-machines"].sections;

type Seg = [string, ("cm" | "kw" | "fn" | "str")?];
const PY: Seg[][] = [
  [["# Flag rates outside the agreed band", "cm"]],
  [["def", "kw"], [" "], ["run", "fn"], ["(rows, low, high):"]],
  [["    "], ["for", "kw"], [" row "], ["in", "kw"], [" rows:"]],
  [["        rate = row["], ['"rate"', "str"], ["]"]],
  [["        row["], ['"flag"', "str"], ["] = "], ["not", "kw"], [" low <= rate <= high"]],
  [["    "], ["return", "kw"], [" rows"]],
];
// Each line types after the one before it.
const PER_CHAR = 0.022;
const PY_LINES = PY.reduce<{ segs: Seg[]; n: number; d: number }[]>((acc, segs) => {
  const n = segs.reduce((m, [t]) => m + t.length, 0);
  const prev = acc[acc.length - 1];
  const d = prev ? prev.d + prev.n * PER_CHAR + 0.12 : 0.4;
  acc.push({ segs, n, d });
  return acc;
}, []);
const PY_END = PY_LINES[PY_LINES.length - 1].d + PY_LINES[PY_LINES.length - 1].n * PER_CHAR;

const STATUS = ["Written", "Tested", "Packaged"];
const RATES: [string, number][] = [
  ["King", 104],
  ["Queen", 131],
  ["Suite", 118],
  ["Twin", 88],
  ["Studio", 97],
];
const BAND: [number, number] = [90, 120];

function Python({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.python}`} data-header="dark">
      <div className="container">
        <div className={sk.head}>
          <Title sec={sec} />
          <div className={sk.headBody}>
            <Body sec={sec} />
          </div>
        </div>
        <Stage
          w={1728}
          h={568}
          className={s.duo}
          io="top 78%"
          css={{ "--end": `${PY_END.toFixed(2)}s` }}
          label="Illustration: on the dark side, a developer writes a short Python function that flags rates outside an agreed band; it is tested and packaged as a custom Quantum Machine. On the light side, the business team's visual workflow takes the new machine between two ready-made steps, and the rate report flags the two rates outside the band."
        >
          <div className={`${sk.at} ${s.dark}`} style={at(0, 0, 864, 568)} />
          <div className={`${sk.at} ${s.light}`} style={at(864, 0, 864, 568)} data-header="light" />
          <i className={`${sk.at} ${s.seam}`} style={at(863, 0, 2, 568)} />
          <span className={`${sk.at} ${s.side}`} style={at(64, 46)}>
            Developer
          </span>
          <span className={`${sk.at} ${s.side} ${s.sideInk}`} style={at(944, 46)}>
            Business team
          </span>

          {/* The editor. */}
          <div className={`${sk.at} ${s.editor}`} style={at(64, 92, 600, 412)}>
            <div className={s.edBar}>
              <i />
              <i />
              <i />
              <span className={s.edFile}>
                <Icon name="braces" /> flag_rates.py
              </span>
              <span className={s.pill}>Python</span>
            </div>
            <pre className={s.code}>
              {PY_LINES.map(({ segs, n, d }, i) => (
                <span key={i} className={s.codeLine}>
                  <span className={s.ln}>{i + 1}</span>
                  <code style={vars({ "--n": n, "--d": `${d.toFixed(2)}s` })}>
                    {segs.map(([t, c], j) => (
                      <span key={j} className={c ? s[c] : undefined}>
                        {t}
                      </span>
                    ))}
                  </code>
                  {i === PY_LINES.length - 1 && <i className={s.caret} />}
                </span>
              ))}
            </pre>
            <div className={s.edFoot}>
              {STATUS.map((t, k) => (
                <span key={t} className={s.status} style={vars({ "--k": k })}>
                  <Icon name="check" /> {t}
                </span>
              ))}
            </div>
          </div>
          <svg className={`${sk.at} ${s.duoWires}`} style={at(0, 0, 1728, 568)} viewBox="0 0 1728 568">
            <path className={s.hand} d="M664 300H944" pathLength={100} />
            <path className={s.handRun} d="M664 300H944" pathLength={100} />
            <path className={s.chain} d="M1084 172V250M1084 350V428M1224 466H1288" />
            <path className={s.chainRun} d="M1084 172V250" pathLength={100} />
            <path className={s.chainRun} d="M1084 350V428" pathLength={100} style={vars({ "--k": 1 })} />
            <path className={s.chainRun} d="M1224 466H1288" pathLength={100} style={vars({ "--k": 2 })} />
          </svg>

          {/* The business side: the workflow, the slot the machine drops into, the report. */}
          <div className={`${sk.at} ${s.lnode}`} style={at(944, 96, 280, 76)}>
            <span className={s.lnodeIcon}>
              <Icon name="extract" />
            </span>
            <span>
              <b>Read rates</b>
              <small>Ready-made machine</small>
            </span>
          </div>
          <div className={`${sk.at} ${s.slot}`} style={at(944, 250, 280, 100)} />
          <div className={`${sk.at} ${s.custom}`} style={at(944, 250, 280, 100)}>
            <span className={s.customIcon}>
              <Icon name="braces" />
            </span>
            <span>
              <b>Flag rates</b>
              <small>Custom machine · Python</small>
            </span>
          </div>
          <div className={`${sk.at} ${s.lnode}`} style={at(944, 428, 280, 76)}>
            <span className={s.lnodeIcon}>
              <Icon name="report" />
            </span>
            <span>
              <b>Rate report</b>
              <small>Ready-made machine</small>
            </span>
          </div>
          <div className={`${sk.at} ${s.report}`} style={at(1288, 96, 376, 408)}>
            <div className={s.repHead}>
              <span className={s.lnodeIcon}>
                <Icon name="report" />
              </span>
              <b>Rate report</b>
              <span className={s.band}>
                Band {BAND[0]}–{BAND[1]}
              </span>
            </div>
            <div className={s.repCols}>
              <span>Room type</span>
              <span>Rate</span>
              <span>Check</span>
            </div>
            {RATES.map(([room, rate], k) => {
              const out = rate < BAND[0] || rate > BAND[1];
              return (
                <div key={room} className={s.repRow} data-flag={out ? "" : undefined} style={vars({ "--k": k })}>
                  <span>{room}</span>
                  <span className={s.rate}>{rate}</span>
                  <span className={s.verdict}>
                    <Icon name={out ? "flag" : "check"} /> {out ? "Flagged" : "In band"}
                  </span>
                </div>
              );
            })}
          </div>
        </Stage>
      </div>
    </section>
  );
}

// The page's second section, for FeatureStory’s `own`.
export const QmPython = () => <Python sec={PYTHON} />;
