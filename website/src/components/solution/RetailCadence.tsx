import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import s from "./Retail.module.scss";

// Retail's cadence: one day of runs on three lanes, one per way a workflow can start (the copy:
// on a timetable, from events or after another workflow). The chained runs start when the
// timetable's run finishes; with motion, a "now" line crosses the day and each run lights as it
// passes. Under the lanes, what needs specific confirmation. Example times.

type Run = { at: number; len: number; label?: string };
type Lane = { key: "time" | "after" | "event"; icon: IconName; name: string; when: string; runs: Run[] };

const LANES: Lane[] = [
  {
    key: "time",
    icon: "clock",
    name: "On a timetable",
    when: "06:00 · 12:00 · 18:00",
    runs: [
      { at: 6, len: 0.75, label: "Collect exports" },
      { at: 12, len: 0.75 },
      { at: 18, len: 0.75 },
    ],
  },
  {
    key: "after",
    icon: "link",
    name: "After another workflow",
    when: "When the collection finishes",
    runs: [
      { at: 6.95, len: 1, label: "Prepare comparison" },
      { at: 12.95, len: 1 },
      { at: 18.95, len: 1 },
    ],
  },
  {
    key: "event",
    icon: "bolt",
    name: "From an event",
    when: "When a new export arrives",
    runs: [
      { at: 9 + 40 / 60, len: 0.6, label: "New store sales file" },
      { at: 15 + 20 / 60, len: 0.6 },
      { at: 21, len: 0.6 },
    ],
  },
];

// The lanes' frame for the chain lines: 100 units an hour; lane centres at 44, 132 and 220.
const LANE_H = 88;
const PILL_H = 34;
const chains = LANES[0].runs.map((r, i) => {
  const x0 = (r.at + r.len) * 100;
  const x1 = LANES[1].runs[i].at * 100;
  const y0 = LANE_H / 2 + PILL_H / 2;
  const y1 = LANE_H * 1.5 - PILL_H / 2;
  const ym = (y0 + y1) / 2;
  return `M${x0} ${y0} C${x0} ${ym} ${x1} ${ym} ${x1} ${y1}`;
});

const NOW_CYCLE = 18; // seconds for the "now" line to cross the day

export function RetailCadence() {
  return (
    <>
      <div className={s.trace}>
        <div className={s.traceBar}>
          <span className={s.traceDots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            <Icon name="calendar" />
            One day of runs
          </span>
          <small>Example times</small>
        </div>

        <div
          className={s.traceBody}
          role="img"
          aria-label="Illustration: one day of example runs on three lanes. On a timetable: runs at 06:00, 12:00 and 18:00 collect the exports. After another workflow: when each collection finishes, the next workflow prepares the comparison. From an event: a run starts when a new store sales file arrives."
        >
          <div className={s.laneNames}>
            {LANES.map((l) => (
              <span key={l.key} className={s.laneName} data-k={l.key}>
                <span className={s.laneIcon}>
                  <Icon name={l.icon} />
                </span>
                <span>
                  <b>{l.name}</b>
                  <small>{l.when}</small>
                </span>
              </span>
            ))}
          </div>

          <div className={s.lanes}>
            {[0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) => (
              <i key={h} className={s.hourLine} style={v({ left: `${(h / 24) * 100}%` })} />
            ))}
            <svg className={s.chains} viewBox={`0 0 2400 ${LANE_H * 3}`} preserveAspectRatio="none" aria-hidden="true">
              {chains.map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
            {LANES.map((l, n) => (
              <div key={l.key} className={s.lane} data-k={l.key} style={v({ top: `${n * LANE_H}px` })}>
                {l.runs.map((r) => (
                  <span key={r.at} className={s.run} style={v({ left: `${(r.at / 24) * 100}%`, width: `${(r.len / 24) * 100}%`, "--d": `${(r.at / 24) * NOW_CYCLE}s` })}>
                    <Icon name={l.icon} />
                    {r.label && <small>{r.label}</small>}
                  </span>
                ))}
              </div>
            ))}
            <span className={s.nowLine} aria-hidden="true">
              <i />
            </span>
            <span className={s.hours} aria-hidden="true">
              {["00:00", "06:00", "12:00", "18:00", "24:00"].map((h, k) => (
                <small key={h} style={v({ left: `${k * 25}%` })}>
                  {h}
                </small>
              ))}
            </span>
          </div>
        </div>

        {/* What this example does not promise. */}
        <div className={s.confirm}>
          <span className={s.confirmIcon}>
            <Icon name="flag" />
          </span>
          <span className={s.confirmText}>
            <b>Needs specific confirmation</b>
            <small>Not promised by this capability example</small>
          </span>
          <span className={s.confirmItems}>
            <span>Real-time inventory updates</span>
            <span>Write-back to commerce platforms</span>
          </span>
        </div>
      </div>
      <p className={s.traceNote}>Illustration: example times; the right cadence depends on your systems and available connections</p>
    </>
  );
}
