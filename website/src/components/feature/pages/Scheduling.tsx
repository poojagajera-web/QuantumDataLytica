import { FeatureWindow } from "../Window";
import { At, Avatar, Bars, Board, Chip, curve, Dot, Group, Icon, k, Label, Mini, Node, Panel, Tag, Tile, Toggle, v, vcurve, Wires } from "../Kit";
import type { IconName } from "../icons";
import s from "./Scheduling.module.scss";

// Scheduling & Automation: the opening scene and the five section figures. All illustrative.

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

// 2. Choose the data pipeline scheduling approach.
const fig1 = (
  <Board key="f1" w={920} h={580} label="Illustration: three ways to start a pipeline. Time-based starts follow a regular timetable, event-based starts respond to activity such as a new file, and dependency-based starts follow another completed workflow.">
    {(
      [
        ["clock", "Time-based", "Suits work tied to a regular timetable", "time"],
        ["bolt", "Event-based", "Responds to activity, such as a new file", "event"],
        ["link", "Dependency-based", "Follows another completed workflow", "after"],
      ] as [IconName, string, string, string][]
    ).map(([icon, name, line, kind], i) => (
      <div key={name} className={`${k.lit} ${s.trig}`} data-lit={3} style={v({ top: 34 + i * 176, "--i": i, "--slot": "1.8s" })}>
        <span className={s.trigIcon}>
          <Icon name={icon} />
        </span>
        <span className={s.trigText}>
          <b>{name}</b>
          <small>{line}</small>
        </span>
        <span className={s.trigArt} data-kind={kind}>
          {kind === "time" && (
            <>
              {[0, 1, 2, 3, 4, 5].map((t) => (
                <i key={t} style={v({ left: `${8 + t * 16.4}%`, "--i": t })} />
              ))}
              <em>every day · 06:00</em>
            </>
          )}
          {kind === "event" && (
            <>
              {[7, 31, 38, 71, 90].map((x, t) => (
                <i key={x} style={v({ left: `${x}%`, "--i": t })} />
              ))}
              <em>when a file arrives</em>
            </>
          )}
          {kind === "after" && (
            <span className={s.chain}>
              <span>
                <Icon name="check" /> Rates refresh
              </span>
              <i />
              <span data-next="">
                <Icon name="play" /> Occupancy sync
              </span>
            </span>
          )}
        </span>
      </div>
    ))}
  </Board>
);

// 3. Build the process before automating the start.
const fig2 = (
  <Board key="f2" w={920} h={560} label="Illustration: first the process is confirmed (its source, its sequence and its output, each checked), and only then is its trigger chosen and added.">
    <Panel x={30} y={34} w={860} h={236} icon="canvas" title="Confirm the process" chip="3 of 3 checked" tone="ok">
      <span />
    </Panel>
    <Wires
      w={920}
      h={560}
      lines={[
        { d: curve(298, 174, 350, 174), tone: "accent", packets: 0 },
        { d: curve(590, 174, 642, 174), tone: "accent", packets: 0 },
        { d: vcurve(460, 270, 460, 310), tone: "accent", dashed: true, packets: 0 },
      ]}
    />
    {(
      [
        ["db", "Source", "Booking export"],
        ["transform", "Sequence", "Clean and join"],
        ["report", "Output", "Rates table"],
      ] as [IconName, string, string][]
    ).map(([icon, name, sub], i) => (
      <span key={name}>
        <Label x={58 + i * 292} y={110}>
          {name}
        </Label>
        <Node x={58 + i * 292} y={136} w={240} icon={icon} name={sub} ports={i === 0 ? "out" : i === 2 ? "in" : "both"} badge={<span className={s.tick} style={v({ "--i": i })}><Icon name="check" /></span>} />
      </span>
    ))}
    <Panel x={30} y={310} w={860} h={216} icon="clock" title="Then choose its trigger" chip="Added last" tone="dim">
      <span className={s.options}>
        <Chip icon="clock">Timetable</Chip>
        <Chip icon="bolt" tone="dim">
          Event
        </Chip>
        <Chip icon="link" tone="dim">
          After a workflow
        </Chip>
      </span>
      <div className={s.chosen}>
        <Icon name="calendar" />
        <b>Every weekday at 06:00</b>
        <span>
          <Icon name="lock" /> Unlocked once the process is confirmed
        </span>
      </div>
    </Panel>
  </Board>
);

// 4. Repeat items and reuse sequences where needed.
const fig3 = (
  <Board key="f3" w={1720} h={520} label="Illustration: a schedule starts a weekly regional report every Monday at 07:00; inside it, QuantumLoop repeats steps for each region and a nested workflow reuses a report-preparation sequence.">
    <Wires
      w={1720}
      h={520}
      lines={[
        { d: curve(340, 250, 440, 250), tone: "accent", dur: 1.4 },
        { d: "M620 250H650", tone: "accent", packets: 0 },
        { d: "M800 250H830", tone: "accent", packets: 0 },
        { d: curve(980, 250, 1090, 250), tone: "accent", dur: 1.2, delay: 0.7 },
        { d: "M1200 250H1220", tone: "accent", packets: 0 },
        { d: "M1330 250H1350", tone: "accent", packets: 0 },
        { d: curve(1460, 250, 1520, 250), tone: "accent", dur: 1, delay: 1.2 },
      ]}
    />
    <Panel x={40} y={130} w={300} h={240} icon="calendar" title="Scheduling" chip="When" tone="ok">
      <i className={k.portOut} />
      <div className={s.big}>
        <b>Every Monday</b>
        <span className={k.mono}>07:00</span>
      </div>
      <p className={s.cap}>Starts the larger process</p>
    </Panel>
    <Group x={400} y={70} w={1280} h={390} kind="zone" label="Weekly regional report" icon="canvas" />
    <Group x={440} y={150} w={580} h={200} kind="loop" label="QuantumLoop · for each region" icon="loop" note="× 6" />
    <Mini x={470} y={226} w={150} icon="extract" name="Read region" />
    <Mini x={650} y={226} w={150} icon="transform" name="Clean" />
    <Mini x={830} y={226} w={150} icon="analyse" name="Summarize" />
    <Group x={1060} y={150} w={430} h={200} kind="nest" label="Nested · Prepare report" icon="nest" />
    <Mini x={1090} y={226} w={110} icon="integrate" name="Join" />
    <Mini x={1220} y={226} w={110} icon="transform" name="Format" />
    <Mini x={1350} y={226} w={110} icon="check" name="Check" />
    <Tile x={1520} y={188} w={136} icon="report" name="Report" sub="Every Monday" ports="in" />
    <Tag x={730} y={392} center tone="dim" icon="loop">
      Repeats steps across items
    </Tag>
    <Tag x={1275} y={392} center tone="dim" icon="nest">
      Reuses a sequence
    </Tag>
  </Board>
);

// 5. Make each recurring job accountable.
const fig4 = (
  <Board key="f4" w={920} h={520} label="Illustration: a recurring job card for the daily rates refresh, showing its trigger, a named owner, the expected output, where alerts go, and its live status and recent history.">
    <Panel x={60} y={40} w={800} h={440} icon="clock" title="Daily rates refresh" chip="Recurring" tone="dim">
      <dl className={s.job}>
        <div>
          <dt>Trigger</dt>
          <dd>
            <Icon name="clock" /> Every weekday · 06:00
          </dd>
        </div>
        <div data-hl="">
          <dt>Owner</dt>
          <dd>
            <Avatar initials="RA" /> Revenue analyst
          </dd>
        </div>
        <div>
          <dt>Expected output</dt>
          <dd>
            <Icon name="table" /> Rates table updated by 06:30
          </dd>
        </div>
        <div>
          <dt>Alerts</dt>
          <dd>
            <Icon name="bell" /> Failure or slow run, sent to the owner
          </dd>
        </div>
      </dl>
      <div className={s.lastRun}>
        <span className={s.lastStatus}>
          <Dot tone="ok" />
          <span>
            <b>Last run succeeded</b>
            <small>Mon 7 Dec · 06:04</small>
          </span>
        </span>
        <Bars values={[52, 64, 46, 78, 58, 70, 44, 82, 60, 54, 72, 88, 50, 66, 58, 80, 48, 70, 62, 76, 52, 84, 66, 58]} tones={{ 23: "ok" }} h={46} gap={4} />
      </div>
    </Panel>
  </Board>
);

export const scFigs = [fig0, fig1, fig2, fig3, fig4] as const;
