import { FeatureWindow } from "../Window";
import { At, Board, Chip, Icon, k, Panel, Toggle, v, vcurve, Wires } from "../Kit";
import type { IconName } from "../icons";
import s from "./Scheduling.module.scss";

// Scheduling & Automation: the opening scene and the first section's figure. All illustrative.

const DAYS = ["Mon 7", "Tue 8", "Wed 9", "Thu 10", "Fri 11", "Sat 12", "Sun 13"];
const X0 = 262;
const COL = 164;
const ROWS: [IconName, string, string][] = [
  ["clock", "Daily rates refresh", "Weekdays · 06:00"],
  ["link", "Occupancy sync", "After Daily rates refresh"],
  ["calendar", "Weekly revenue report", "Mondays · 07:00"],
  ["bolt", "Supplier file import", "When a new file arrives"],
];
const rowY = (r: number) => 50 + r * 94;
const blockX = (col: number) => X0 + col * COL + 10;

type Block = [row: number, col: number, label: string, kind: "time" | "after" | "event"];
const BLOCKS: Block[] = [
  ...[0, 1, 2, 3, 4].map((c): Block => [0, c, "06:00", "time"]),
  ...[0, 1, 2, 3, 4].map((c): Block => [1, c, "after", "after"]),
  [2, 0, "07:00", "time"],
  [3, 1, "14:12", "event"],
  [3, 3, "09:40", "event"],
  [3, 5, "11:05", "event"],
];
const KIND_ICON = { time: "clock", after: "link", event: "bolt" } as const;

export const scScene = (
  <FeatureWindow kind="Schedule" name="This week · 7 to 13 Dec" status="4 pipelines" label="Illustration: a week's timetable of pipeline starts. A rates refresh runs every weekday at 06:00, an occupancy sync starts after each refresh completes, a weekly report runs on Monday at 07:00, and a supplier import starts whenever a new file arrives.">
    {DAYS.map((d, i) => (
      <span key={d} className={s.dayHead} data-today={i === 0 ? "" : undefined} style={v({ left: X0 + i * COL, width: COL })}>
        {d}
      </span>
    ))}
    {DAYS.map((d, i) => (
      <span key={d} className={s.dayCol} style={v({ left: X0 + i * COL, width: COL })} />
    ))}
    {ROWS.map(([icon, name, sub], r) => (
      <At key={name} x={24} y={rowY(r) + 6} w={222} className={s.rowName}>
        <span className={s.rowIcon}>
          <Icon name={icon} />
        </span>
        <span>
          <b>{name}</b>
          <small>{sub}</small>
        </span>
      </At>
    ))}
    <Wires
      w={1440}
      h={440}
      lines={[0, 1, 2, 3, 4].map((c) => ({ d: vcurve(blockX(c) + 72, rowY(0) + 60, blockX(c) + 72, rowY(1) + 16), tone: "accent" as const, dur: 1.4, delay: c * 0.3 }))}
    />
    {BLOCKS.map(([row, col, label, kind]) => (
      <span key={`${row}-${col}`} className={s.block} data-kind={kind} style={v({ left: blockX(col), top: rowY(row) + 16 })}>
        <Icon name={KIND_ICON[kind]} />
        {kind === "after" ? "After refresh" : kind === "event" ? `New file · ${label}` : label}
      </span>
    ))}
    <span className={s.now} style={v({ left: X0 + 60 })}>
      <i>Now</i>
    </span>
  </FeatureWindow>
);

// 1. Stop relying on someone to start the job.
const fig0 = (
  <Board key="f0" w={920} h={540} label="Illustration: instead of someone remembering to press Run, a start rule runs the daily rates refresh every weekday at 06:00, automatically.">
    <At x={30} y={34} w={860} className={s.manual}>
      <span className={s.manualIcon}>
        <Icon name="user" />
      </span>
      <s>Someone remembers to press Run</s>
      <Chip tone="fail" icon="x">
        Replaced
      </Chip>
    </At>
    <Wires w={920} h={540} lines={[{ d: vcurve(460, 98, 460, 132), tone: "accent", dashed: true, packets: 0 }]} />
    <Panel x={30} y={132} w={860} h={376} icon="calendar" title="Start rule · Daily rates refresh" chip="Active" tone="ok" hl>
      <p className={s.when}>When</p>
      <span className={s.seg}>
        {(
          [
            ["clock", "Timetable"],
            ["bolt", "Event"],
            ["link", "After a workflow"],
          ] as [IconName, string][]
        ).map(([icon, name], i) => (
          <span key={name} data-on={i === 0 ? "" : undefined}>
            <Icon name={icon} />
            {name}
          </span>
        ))}
      </span>
      <div className={s.ruleRow}>
        <span className={s.days}>
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <i key={i} data-on={i < 5 ? "" : undefined}>
              {d}
            </i>
          ))}
        </span>
        <span className={s.at}>
          at <b className={k.mono}>06:00</b>
        </span>
        <span className={s.auto}>
          Starts automatically <Toggle />
        </span>
      </div>
      <p className={s.when}>Then</p>
      <div className={s.then}>
        <span className={s.thenIcon}>
          <Icon name="play" />
        </span>
        <span>
          <b>Run Daily rates refresh</b>
          <small>Extract · Transform · Deliver</small>
        </span>
        <Chip icon="clock">Next run · Tue 06:00</Chip>
      </div>
    </Panel>
  </Board>
);

// The second section is drawn in its own design (ScStory).
export const scFigs = [fig0] as const;
