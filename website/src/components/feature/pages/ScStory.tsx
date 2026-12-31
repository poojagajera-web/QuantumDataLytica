import { FEATURES } from "@/content/features";
import { Icon, type IconName } from "../icons";
import { at, Body, k as sk, Stage, Title, type Sec } from "../StoryKit";
import s from "./ScStory.module.scss";

/**
 * Scheduling & Automation, the second section in its own design: one week under three starting
 * rules. A playhead crosses the week; timed runs and the runs that follow them were planned
 * (outlined), event runs appear only as files arrive, and every run lights as the playhead passes
 * it. The labels inside the drawing are illustrative. It is finished by default (no JS, reduced
 * motion); with motion it plays as a short loop once in view. No client JS: the motion is CSS only.
 */

const [, APPROACHES] = FEATURES.scheduling.sections;

// =====================================================================================
// Choose the data pipeline scheduling approach.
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

// The page's second section, for FeatureStory’s `own`.
export const ScApproaches = () => <Approaches sec={APPROACHES} />;
