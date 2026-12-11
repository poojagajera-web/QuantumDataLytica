import { FEATURES } from "@/content/features";
import { curve } from "../Kit";
import { Icon, type IconName } from "../icons";
import { at, Body, k as sk, Stage, Title, type Sec } from "../StoryKit";
import s from "./ScStory.module.scss";

/**
 * Scheduling & Automation, sections 2, 3 and 5 in their own designs (sections 1 and 4 stay shared).
 * The titles and paragraphs are the page's SEO copy, word for word; the labels inside the
 * drawings are illustrative. Each drawing is finished by default (no JS, reduced motion); with
 * motion it plays as a short loop once in view. No client JS: the motion is CSS only.
 *   2. Approaches: one week under three starting rules. A playhead crosses the week; timed runs
 *      and the runs that follow them were planned (outlined), event runs appear only as files
 *      arrive, and every run lights as the playhead passes it.
 *   3. Process first: the source, the sequence and the output are confirmed one by one, which
 *      unlocks the trigger tray; the timetable is chosen, lifts into the workflow's trigger slot,
 *      and the workflow runs.
 *   5. Accountable: a recurring job with its finish times against the expected 06:30. Today's run
 *      finishes late, the alert travels to the named owner, and the owner starts investigating.
 */

const SC = FEATURES.scheduling;
const [, B, C, , E] = SC.sections;

// =====================================================================================
// 2. Choose the data pipeline scheduling approach.
// =====================================================================================
type Lane = "time" | "event" | "after";
const LANES: { id: Lane; icon: IconName; name: string; line: string; rule: string }[] = [
  { id: "time", icon: "clock", name: "Time-based", line: "Suits work tied to a regular timetable", rule: "Weekdays · 06:00" },
  { id: "after", icon: "link", name: "Dependency-based", line: "Follows another completed workflow", rule: "After Daily rates refresh" },
  { id: "event", icon: "bolt", name: "Event-based", line: "Responds to activity, such as a new file", rule: "When a new file arrives" },
];
const WEEK = ["Mon 7", "Tue 8", "Wed 9", "Thu 10", "Fri 11", "Sat 12", "Sun 13"];

// Stage geometry (1728 × 548): lane cards on the left, the week's track on the right.
const TX = 520;
const DAY = 166;
const TW = DAY * 7;
const LANE_Y = [96, 236, 376];
const LANE_H = 112;
const RUN_H = 44;
const RUN_W = 60;
const AFTER_W = 50;
const EVENT_W = 40;
const WEEKDAYS = [0, 1, 2, 3, 4];
// When a new file arrived: [day, hour].
const ARRIVALS: [number, number][] = [
  [0, 14.2],
  [2, 9.6],
  [2, 16.4],
  [3, 11],
  [5, 10.5],
];
const hx = (day: number, hour: number) => TX + day * DAY + (hour / 24) * DAY;
const runY = (lane: number) => LANE_Y[lane] + (LANE_H - RUN_H) / 2;
// Each follow-on run hangs off the end of the timed run it waits for.
const guide = (d: number) => {
  const x1 = hx(d, 6) + RUN_W - 8;
  const x2 = hx(d, 6) + RUN_W + 8 + 14;
  const y1 = runY(0) + RUN_H;
  const y2 = runY(1);
  return `M${x1} ${y1}C${x1} ${y1 + 48} ${x2} ${y2 - 48} ${x2} ${y2}`;
};

/** The week's runs. Planned runs show outlined; the lit copy shows what has run. */
function Runs({ lit }: { lit?: boolean }) {
  return (
    <>
      <svg className={`${sk.at} ${s.wires}`} style={at(0, 0, 1728, 548)} viewBox="0 0 1728 548">
        {WEEKDAYS.map((d) => (
          <path key={d} className={s.guide} d={guide(d)} />
        ))}
      </svg>
      {WEEKDAYS.map((d) => (
        <span key={`t${d}`} className={`${sk.at} ${s.run}`} data-lane="time" style={at(hx(d, 6), runY(0), RUN_W, RUN_H)}>
          06:00
        </span>
      ))}
      {WEEKDAYS.map((d) => (
        <span key={`a${d}`} className={`${sk.at} ${s.run}`} data-lane="after" style={at(hx(d, 6) + RUN_W + 8, runY(1), AFTER_W, RUN_H)}>
          <Icon name="link" />
        </span>
      ))}
      {/* Event runs can't be planned: they exist only once their file has arrived. */}
      {lit &&
        ARRIVALS.map(([d, h]) => (
          <span key={`e${d}-${h}`}>
            <span className={`${sk.at} ${s.arrival}`} style={at(hx(d, h) + EVENT_W / 2 - 13, LANE_Y[2] + 4, 26, 26)}>
              <Icon name="file" />
            </span>
            <span className={`${sk.at} ${s.run}`} data-lane="event" style={at(hx(d, h), runY(2), EVENT_W, RUN_H)}>
              <Icon name="bolt" />
            </span>
          </span>
        ))}
    </>
  );
}

function Approaches({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.approaches}`} data-header="dark">
      <div className="container">
        <div className={sk.head}>
          <Title sec={sec} />
          <div className={sk.headBody}>
            <Body sec={sec} />
          </div>
        </div>
        <Stage
          w={1728}
          h={548}
          className={`${sk.canvas} ${s.week}`}
          io="top 78%"
          label="Illustration: one week of pipeline starts under three starting rules. A time-based rates refresh runs every weekday at 06:00 and a dependency-based sync follows each completed refresh, so both are planned ahead; event-based runs start whenever a new file arrives, on no fixed day."
        >
          <span className={`${sk.at} ${s.kick}`} style={at(40, 44)}>
            Starting rule
          </span>
          {WEEK.map((d, i) => (
            <span key={d}>
              <span className={`${sk.at} ${s.dayName}`} data-end={i > 4 ? "" : undefined} style={at(TX + i * DAY, 40, DAY)}>
                {d}
              </span>
              <span className={`${sk.at} ${s.dayCol}`} data-end={i > 4 ? "" : undefined} style={at(TX + i * DAY, 76, DAY, 428)} />
            </span>
          ))}

          {LANES.map((lane, i) => (
            <span key={lane.id}>
              <span className={`${sk.at} ${s.track}`} data-lane={lane.id} style={at(TX, LANE_Y[i], TW, LANE_H)} />
              <div className={`${sk.at} ${s.lane}`} data-lane={lane.id} style={at(40, LANE_Y[i], 440, LANE_H)}>
                <span className={s.laneIcon}>
                  <Icon name={lane.icon} />
                </span>
                <span className={s.laneText}>
                  <b>{lane.name}</b>
                  <small>{lane.line}</small>
                  <code className={s.rule}>
                    <Icon name={lane.icon} />
                    {lane.rule}
                  </code>
                </span>
              </div>
            </span>
          ))}

          <div className={`${sk.at} ${s.planned}`} style={at(0, 0, 1728, 548)}>
            <Runs />
          </div>
          <div className={`${sk.at} ${s.ran}`} style={at(0, 0, 1728, 548)}>
            <Runs lit />
          </div>
          <span className={`${sk.at} ${s.playhead}`} style={at(TX, 76, 2, 428)}>
            <i>Now</i>
          </span>
        </Stage>
      </div>
    </section>
  );
}

// =====================================================================================
// 3. Build the process before automating the start.
// =====================================================================================
const PARTS: { icon: IconName; label: string; name: string }[] = [
  { icon: "db", label: "Source", name: "Booking export" },
  { icon: "transform", label: "Sequence", name: "Clean and join" },
  { icon: "report", label: "Output", name: "Rates table" },
];
const TRIGGERS: { icon: IconName; name: string; rule: string }[] = [
  { icon: "clock", name: "Timetable", rule: "Every weekday · 06:00" },
  { icon: "bolt", name: "Event", rule: "When a file arrives" },
  { icon: "link", name: "After a workflow", rule: "After another completes" },
];

// Stage geometry (1000 × 640).
const NODE_Y = 188;
const NODE_H = 132;
const SLOT = { x: 48, w: 168 };
const NODE_X = [264, 504, 744];
const NODE_W = 192;
const WIRE_Y = NODE_Y + NODE_H / 2;
const OPT_Y = 476;
const OPT_X = [48, 352, 656];
const OPT_W = 280;
const OPT_H = 116;

function ProcessFirst({ sec }: { sec: Sec }) {
  const wires = [SLOT.x + SLOT.w, ...NODE_X.slice(0, 2).map((x) => x + NODE_W)].map((x1, i) => `M${x1} ${WIRE_Y}H${NODE_X[i]}`);
  return (
    <section className={`${sk.section} ${s.process}`} data-header="dark">
      <div className={`container ${sk.split} ${sk.flip}`}>
        <Stage
          w={1000}
          h={640}
          className={sk.canvas}
          label="Illustration: building the process before automating its start. A workflow's source (a booking export), sequence (clean and join) and output (a rates table) are each confirmed; that unlocks the trigger choices, and a timetable of every weekday at 06:00 is added last, in the workflow's trigger slot."
        >
          {/* Two steps, in order. */}
          <div className={`${sk.at} ${s.steps}`} style={at(24, 28, 952, 60)}>
            <span className={s.step}>
              <span className={s.stepNum}>
                <i className={s.stepOne}>1</i>
                <i className={s.stepDone}>
                  <Icon name="check" />
                </i>
              </span>
              <span>
                <b>Confirm the process</b>
                <small>Source, sequence and output</small>
              </span>
            </span>
            <span className={s.stepLine}>
              <i />
            </span>
            <span className={s.step} data-second="">
              <span className={s.stepNum}>
                <i className={s.stepLock}>
                  <Icon name="lock" />
                </i>
                <i className={s.stepTwo}>2</i>
              </span>
              <span>
                <b>Then choose its trigger</b>
                <small>Added last</small>
              </span>
            </span>
          </div>

          {/* The workflow, its trigger slot first. */}
          <div className={`${sk.at} ${s.flow}`} style={at(24, 112, 952, 272)}>
            <span className={s.flowName}>
              <Icon name="canvas" /> Workflow · Daily rates refresh
            </span>
            <span className={s.ready}>
              <i /> Ready · next start Tue 06:00
            </span>
          </div>
          <svg className={`${sk.at} ${s.wires}`} style={at(0, 0, 1000, 640)} viewBox="0 0 1000 640">
            {wires.map((d, i) => (
              <g key={d} data-k={i}>
                <path className={s.wire} d={d} />
                <path className={s.packet} d={d} pathLength={100} />
              </g>
            ))}
          </svg>
          <div className={`${sk.at} ${s.slot}`} style={at(SLOT.x, NODE_Y, SLOT.w, NODE_H)}>
            <span className={s.slotEmpty}>
              <Icon name="lock" />
              <b>Trigger</b>
              <small>Added last</small>
            </span>
          </div>
          {PARTS.map((p, i) => (
            <div key={p.name} className={`${sk.at} ${s.part}`} data-k={i} style={at(NODE_X[i], NODE_Y, NODE_W, NODE_H)}>
              <span className={s.partLabel}>{p.label}</span>
              <span className={s.partIcon}>
                <Icon name={p.icon} />
              </span>
              <b>{p.name}</b>
              <i className={s.confirmed}>
                <Icon name="check" />
              </i>
              <i className={s.ring} />
            </div>
          ))}

          {/* The trigger tray, locked until the process is confirmed. */}
          <div className={`${sk.at} ${s.tray}`} style={at(24, 412, 952, 204)}>
            <span className={s.trayHead}>
              <b>Choose its trigger</b>
              <span className={s.trayNote}>
                <span className={s.noteLocked}>
                  <Icon name="lock" /> Unlocks once the process is confirmed
                </span>
                <span className={s.noteOpen}>
                  <Icon name="check" /> Process confirmed
                </span>
              </span>
            </span>
          </div>
          {TRIGGERS.map((t, i) => (
            <div key={t.name} className={`${sk.at} ${s.option}`} data-on={i === 0 ? "" : undefined} style={at(OPT_X[i], OPT_Y, OPT_W, OPT_H)}>
              <span className={s.optIcon}>
                <Icon name={t.icon} />
              </span>
              <span>
                <b>{t.name}</b>
                <code>{t.rule}</code>
              </span>
              <i className={s.radio} />
            </div>
          ))}
          <i className={`${sk.at} ${s.trayLock}`} style={at(36, 464, 928, 140)} />

          {/* The chosen trigger, lifted from the tray into the slot. */}
          <div className={`${sk.at} ${s.flyer}`} style={at(SLOT.x, NODE_Y, SLOT.w, NODE_H, { "--dy": `${OPT_Y - NODE_Y}px` })}>
            <span className={s.optIcon}>
              <Icon name="clock" />
            </span>
            <b>Timetable</b>
            <code>Weekdays · 06:00</code>
          </div>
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
// 5. Make each recurring job accountable.
// =====================================================================================
// Finish times of the last runs, in minutes after 06:00; today's run is the last.
const FINISH = [4, 9, 6, 12, 5, 8, 14, 7, 10, 6, 11];
const LATE = 41;
const BASE = 496;
const SPAN = 300; // 45 minutes
const my = (min: number) => BASE - (min / 45) * SPAN;
const lx = (i: number) => 110 + i * 42;
const LIVE_X = lx(FINISH.length);
const ALERT = { x: 664, y: 402, w: 296, h: 118 };

function Accountable({ sec }: { sec: Sec }) {
  const lateTop = my(LATE);
  const wire = curve(LIVE_X + 8, lateTop, ALERT.x, ALERT.y + 40);
  return (
    <section className={`${sk.section} ${s.accountable}`} data-header="dark">
      <div className={`container ${sk.split}`}>
        <div className={sk.words}>
          <Title sec={sec} />
          <Body sec={sec} />
        </div>
        <Stage
          w={1000}
          h={560}
          className={sk.canvas}
          io="top 75%"
          label="Illustration: a recurring job, the daily rates refresh every weekday at 06:00, with its finish times for recent runs against the expected output, a rates table by 06:30. Today's run finishes late at 06:41, the slow-run alert goes to the named owner, a revenue analyst, and the owner starts investigating."
        >
          {/* The job. */}
          <div className={`${sk.at} ${s.job}`} style={at(24, 24, 952, 88)}>
            <span className={s.jobIcon}>
              <Icon name="clock" />
            </span>
            <span className={s.jobName}>
              <b>Daily rates refresh</b>
              <code>Every weekday · 06:00</code>
            </span>
            <span className={s.recurring}>
              <Icon name="history" /> Recurring
            </span>
            <span className={s.liveChip}>
              <i /> Live
            </span>
          </div>

          {/* Finish times against the expected output. */}
          <div className={`${sk.at} ${s.chartCard}`} style={at(24, 136, 616, 400)}>
            <span className={s.chartHead}>
              <b>Finish time</b>
              <small>Last {FINISH.length + 1} runs</small>
            </span>
          </div>
          {[45, 30, 15, 0].map((m) => (
            <span key={m} className={`${sk.at} ${s.yLabel}`} style={at(36, my(m) - 9)}>
              06:{String(m).padStart(2, "0")}
            </span>
          ))}
          {[45, 15].map((m) => (
            <i key={m} className={`${sk.at} ${s.grid}`} style={at(92, my(m), 520, 1)} />
          ))}
          <i className={`${sk.at} ${s.axis}`} style={at(92, BASE, 520, 1)} />
          <i className={`${sk.at} ${s.limit}`} style={at(92, my(30), 520, 2)} />
          <span className={`${sk.at} ${s.limitTag}`} style={at(100, my(30) - 32)}>
            Expected output · rates table by 06:30
          </span>
          {FINISH.map((m, i) => (
            <span key={i} className={`${sk.at} ${s.pop}`} style={at(lx(i) - 6, my(m) - 6, 12, BASE - my(m) + 6)} />
          ))}
          <span className={`${sk.at} ${s.late}`} style={at(LIVE_X - 7, lateTop - 7, 14, BASE - lateTop + 7, { "--h": `${BASE - lateTop}px`, "--cut": `${((my(30) - lateTop) / (BASE - lateTop)) * 100}%` })}>
            <i />
          </span>
          <span className={`${sk.at} ${s.lateTag}`} style={at(LIVE_X - 168, lateTop - 16)}>
            <Icon name="alert" /> Slow run · 06:41
          </span>
          <span className={`${sk.at} ${s.xLabel}`} style={at(lx(0) - 6, BASE + 12)}>
            Earlier runs
          </span>
          <span className={`${sk.at} ${s.xLabel}`} data-today="" style={at(LIVE_X - 40, BASE + 12, 80)}>
            Today
          </span>

          {/* The owner, who knows the expected output and gets the alert. */}
          <div className={`${sk.at} ${s.owner}`} style={at(648, 136, 328, 400)}>
            <span className={s.ownerTop}>
              <span className={s.avatar}>RA</span>
              <span>
                <b>Revenue analyst</b>
                <small>Owner</small>
              </span>
            </span>
            <dl className={s.knows}>
              <div>
                <dt>Expects</dt>
                <dd>
                  <Icon name="table" /> Rates table by 06:30
                </dd>
              </div>
              <div>
                <dt>Alerts</dt>
                <dd>
                  <Icon name="bell" /> Failure or slow run
                </dd>
              </div>
            </dl>
          </div>
          <div className={`${sk.at} ${s.alert}`} style={at(ALERT.x, ALERT.y, ALERT.w, ALERT.h)}>
            <span className={s.alertHead}>
              <span className={s.bell}>
                <Icon name="bell" />
              </span>
              <span>
                <b>Slow run</b>
                <small>Finished 06:41 · 11 min late</small>
              </span>
            </span>
            <span className={s.act}>
              <span className={s.investigate}>
                Investigate <Icon name="arrow" />
              </span>
              <span className={s.investigating}>
                <i /> Investigating
              </span>
            </span>
          </div>

          <svg className={`${sk.at} ${s.wires}`} style={at(0, 0, 1000, 560)} viewBox="0 0 1000 560">
            <path className={s.alertWire} d={wire} />
            <path className={s.alertRun} d={wire} pathLength={100} />
          </svg>
        </Stage>
      </div>
    </section>
  );
}

// Sections 2, 3 and 5 of the Scheduling page, for FeatureStory’s `own`.
export const ScApproaches = () => <Approaches sec={B} />;
export const ScProcessFirst = () => <ProcessFirst sec={C} />;
export const ScAccountable = () => <Accountable sec={E} />;
