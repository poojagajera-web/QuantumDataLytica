import { FeatureWindow } from "../Window";
import { Avatar, Bars, Board, Checks, Chip, curve, Dot, Icon, k, Label, Mini, Panel, Paper, Tag, v, Wires, type Tone } from "../Kit";
import type { IconName } from "../icons";
import c from "./Common.module.scss";
import s from "./Monitoring.module.scss";

// Real-Time Monitoring: the opening scene and the five section figures. All illustrative.

type Run = [name: string, trigger: string, status: string, tone: Tone, time: string, start: string];

const RUNS: Run[] = [
  ["Weekly revenue report", "Every Monday 07:00", "Running", "accent", "", "07:00"],
  ["Supplier file import", "New file received", "Failed", "fail", "2m 10s", "06:42"],
  ["Hotel occupancy sync", "After rates refresh", "Slow", "warn", "18m 40s", "06:04"],
  ["Daily rates refresh", "Every day 06:00", "Succeeded", "ok", "4m 02s", "06:00"],
  ["Partner feed", "Every hour", "Succeeded", "ok", "1m 12s", "06:00"],
  ["Churn scoring", "Every day 05:30", "Succeeded", "ok", "6m 55s", "05:30"],
];

function RunRows({ runs, cols = "full", hl }: { runs: Run[]; cols?: "full" | "short"; hl?: number }) {
  return (
    <div className={s.table} data-cols={cols}>
      <div className={s.th}>
        <span>Workflow</span>
        {cols === "full" && <span>Trigger</span>}
        <span>Status</span>
        <span>Duration</span>
        <span>Started</span>
      </div>
      {runs.map(([name, trigger, status, tone, time, start], i) => (
        <div key={name} className={s.tr} data-hl={hl === i ? "" : undefined} data-tone={tone}>
          <span className={s.name}>{name}</span>
          {cols === "full" && <span className={s.mute}>{trigger}</span>}
          <span>
            <Chip tone={tone} live={status === "Running"}>
              {status}
            </Chip>
          </span>
          <span className={k.mono}>{time || <i className={s.running} />}</span>
          <span className={`${k.mono} ${s.mute}`}>{start}</span>
        </div>
      ))}
    </div>
  );
}

export const moScene = (
  <FeatureWindow kind="Monitoring" name="All pipelines" status="Live" label="Illustration: a monitoring dashboard listing today's pipeline runs with their status (running, failed, slow, succeeded), a run history chart and two alerts, one for a failed run and one for a slow run.">
    <Panel x={30} y={20} w={860} h={400} icon="list" title="Runs · today" chip="6 pipelines" tone="dim">
      <RunRows runs={RUNS} />
    </Panel>
    <Panel x={920} y={20} w={490} h={172} icon="history" title="Run history · Daily rates refresh">
      <Bars values={[44, 48, 46, 50, 47, 52, 49, 45, 100, 48, 51, 47, 50, 46, 49, 70, 48, 47, 52, 49]} tones={{ 8: "fail", 15: "warn" }} h={84} gap={7} />
    </Panel>
    <Panel x={920} y={210} w={490} h={210} icon="bell" title="Alerts" chip="2 new" tone="fail">
      <div className={s.toasts}>
        <p className={s.toast} data-tone="fail" style={v({ "--i": 0 })}>
          <Icon name="alert" />
          <span>
            <b>Supplier file import failed</b>
            <small>Stopped at Transform · 06:44</small>
          </span>
        </p>
        <p className={s.toast} data-tone="warn" style={v({ "--i": 1 })}>
          <Icon name="clock" />
          <span>
            <b>Hotel occupancy sync is slow</b>
            <small>18 min so far · usually about 6</small>
          </span>
        </p>
      </div>
    </Panel>
  </FeatureWindow>
);

// 1. Find the run that needs attention.
const TRAIL: [IconName, string, string, Tone][] = [
  ["play", "Started", "06:42", "ok"],
  ["extract", "Extract", "Done", "ok"],
  ["transform", "Transform", "Failed", "fail"],
  ["report", "Deliver", "Not reached", "dim"],
];

const fig0 = (
  <Board key="f0" w={920} h={580} label="Illustration: today's runs, with the failed supplier file import highlighted; its detail shows it started on time, finished extraction and stopped at the transform step, so the delivery was not reached.">
    <Panel x={30} y={30} w={860} h={364} icon="list" title="Today's runs" chip="Live" tone="ok">
      <RunRows runs={RUNS.slice(0, 5)} cols="short" hl={1} />
    </Panel>
    <Panel x={30} y={414} w={860} h={140} icon="alert" title="Supplier file import" chip="Needs attention" tone="fail" hl>
      <div className={s.trail}>
        {TRAIL.map(([icon, name, note, tone], i) => (
          <span key={name} className={s.stop} data-tone={tone}>
            <span className={s.stopIcon}>
              <Icon name={icon} />
            </span>
            <span>
              <b>{name}</b>
              <small>{note}</small>
            </span>
            {i < TRAIL.length - 1 && <i className={s.link} />}
          </span>
        ))}
      </div>
    </Panel>
  </Board>
);

// 2. Use real time data monitoring to spot interruptions.
const POINTS = [112, 106, 114, 109, 105, 113, 108, 111, 106, 110, 112, 30];
const path = POINTS.map((y, i) => `${i ? "L" : "M"}${30 + i * 70} ${y}`).join(" ");

const fig1 = (
  <Board key="f1" w={920} h={560} label="Illustration: a run-duration chart where the latest run rises above its usual range, and two alerts: a failed run that stopped at the transform step and a run taking much longer than usual.">
    <Panel x={30} y={36} w={860} h={250} icon="trend" title="Run duration · Hotel occupancy sync" chip="Above usual range" tone="warn">
      <svg className={s.chart} viewBox="0 0 820 150">
        <rect className={s.band} x="0" y="96" width="820" height="26" rx="6" />
        <text className={s.bandText} x="10" y="142">
          Usual range
        </text>
        <path className={s.lineFill} d={`${path} L800 150 L30 150 Z`} />
        <path className={s.lineStroke} d={path} />
        <circle className={s.peak} cx="800" cy="30" r="7" />
      </svg>
    </Panel>
    <div className={s.stack}>
      <p className={s.alert} data-tone="fail" style={v({ "--i": 0 })}>
        <span className={s.alertIcon}>
          <Icon name="alert" />
        </span>
        <span>
          <b>Run failed</b>
          <small>Supplier file import stopped at Transform · 06:44</small>
        </span>
        <Chip tone="fail">Review</Chip>
      </p>
      <p className={s.alert} data-tone="warn" style={v({ "--i": 1 })}>
        <span className={s.alertIcon}>
          <Icon name="clock" />
        </span>
        <span>
          <b>Slow run</b>
          <small>Hotel occupancy sync has taken 18 min · usually about 6</small>
        </span>
        <Chip tone="warn">Review</Chip>
      </p>
    </div>
  </Board>
);

// 3. Use history to investigate changes.
const HISTORY: [string, number, Tone?][] = [
  ["Mon 26 Oct", 34],
  ["Mon 2 Nov", 36],
  ["Mon 9 Nov", 33],
  ["Mon 16 Nov", 35],
  ["Mon 23 Nov", 74, "warn"],
  ["Mon 30 Nov", 78, "warn"],
  ["Mon 7 Dec", 81, "warn"],
];

const fig2 = (
  <Board key="f2" w={920} h={580} label="Illustration: the run history of a weekly report, one row per run; from 23 November each run takes about twice as long, and the workflow view shows the transform step is where the time goes.">
    <Panel x={30} y={30} w={860} h={392} icon="history" title="Run history · Weekly revenue report" chip="7 runs" tone="dim">
      <div className={s.history}>
        {HISTORY.map(([date, w, tone], i) => (
          <div key={date} className={s.hRow} data-change={i === 4 ? "" : undefined}>
            <span className={k.mono}>{date}</span>
            <Dot tone="ok" />
            <span className={s.hTrack}>
              <i data-tone={tone} style={v({ width: `${w}%` })} />
            </span>
            <span className={`${k.mono} ${s.mute}`}>{Math.round(w / 8)}m</span>
            {i === 4 ? (
              <Chip tone="warn" icon="flag">
                Longer from here
              </Chip>
            ) : (
              <span />
            )}
          </div>
        ))}
      </div>
    </Panel>
    <Label x={30} y={448}>
      In Workflow Designer
    </Label>
    <Wires
      w={920}
      h={580}
      lines={[
        { d: "M218 506H248", tone: "accent", packets: 0 },
        { d: "M438 506H468", tone: "accent", packets: 0 },
        { d: "M658 506H688", tone: "accent", packets: 0 },
      ]}
    />
    <Mini x={30} y={482} w={188} icon="extract" name="Extract · 1m" />
    <Mini x={248} y={482} w={190} icon="transform" name="Transform · 7m" tone="warn" hl />
    <Mini x={468} y={482} w={190} icon="integrate" name="Integrate · 1m" />
    <Mini x={688} y={482} w={202} icon="report" name="Deliver · under 1m" />
  </Board>
);

// 4. Connect monitoring to the operating routine.
const CYCLE: [IconName, string, string, string][] = [
  ["calendar", "Schedule", "Starts the run", "Every Monday · 07:00"],
  ["play", "Run", "The steps run in order", "Extract → Deliver"],
  ["pulse", "Monitor", "Status, history and alerts", "Alert on failure or slow run"],
];

const fig3 = (
  <Board key="f3" w={1720} h={520} label="Illustration: the operating routine. A schedule starts the run, the steps run, monitoring records status and history and raises alerts, and a named owner checks the process and reviews alerts before the next run.">
    <Wires
      w={1720}
      h={520}
      lines={[
        { d: curve(400, 230, 470, 230), tone: "accent", dur: 1.4 },
        { d: curve(810, 230, 880, 230), tone: "accent", dur: 1.4, delay: 0.5 },
        { d: curve(1220, 230, 1290, 230), tone: "accent", dur: 1.4, delay: 1 },
        { d: "M1460 360C1460 470 1380 470 1300 470H420C320 470 230 470 230 360", tone: "ok", dashed: true, packets: 2, dur: 5 },
      ]}
    />
    <Tag x={860} y={470} center tone="ok" icon="loop">
      The agreed routine, every run
    </Tag>
    {CYCLE.map(([icon, name, line, note], i) => (
      <Panel key={name} x={60 + i * 410} y={100} w={340} h={260} icon={icon} title={name}>
        {i > 0 && <i className={k.portIn} />}
        <i className={k.portOut} />
        <p className={s.stage}>{line}</p>
        {i === 0 && (
          <span className={s.week}>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, j) => (
              <i key={j} data-on={j === 0 ? "" : undefined}>
                {d}
              </i>
            ))}
          </span>
        )}
        {i === 1 && (
          <span className={s.steps}>
            {(["extract", "transform", "integrate", "report"] as IconName[]).map((icon, j) => (
              <i key={icon} className={k.lit} data-lit={4} style={v({ "--i": j, "--slot": "0.9s" })}>
                <Icon name={icon} />
              </i>
            ))}
          </span>
        )}
        {i === 2 && <Bars values={[40, 44, 42, 46, 43, 90, 45, 41, 44, 100, 42, 45]} tones={{ 5: "warn", 9: "fail" }} h={54} gap={5} />}
        <p className={s.stageNote}>{note}</p>
      </Panel>
    ))}
    <Panel x={1290} y={100} w={340} h={260} icon="user" title="Owner" chip="Named" tone="ok" hl>
      <i className={k.portIn} />
      <div className={s.owners}>
        <p>
          <Avatar initials="OL" />
          <span>
            <b>Checks the process</b>
            <small>Operations lead</small>
          </span>
        </p>
        <p>
          <Avatar initials="DA" tone="ok" />
          <span>
            <b>Reviews an alert</b>
            <small>Data analyst</small>
          </span>
        </p>
      </div>
      <p className={s.stageNote}>Knows the intended output</p>
    </Panel>
  </Board>
);

// 5. Bring an operational question to the demo.
const fig4 = (
  <Board key="f4" w={920} h={560} label="Illustration: a card holding the question 'How will we know whether this job ran as expected?', answered by following one workflow from its start through its recorded status and history.">
    <Paper x={130} y={56} w={660} h={448} rot={-1.5} stack>
      <div className={c.briefTop}>
        <span>Bring to the demo</span>
        <span className={s.qTag}>Your workflow</span>
      </div>
      <p className={s.question}>How will we know whether this job ran as expected?</p>
      <Checks light period={8} items={["Follow it from its start", "Read its recorded status", "Check its run history"]} />
      <p className={c.briefFoot}>
        Use a process that matters to your team <Icon name="arrow" />
      </p>
    </Paper>
  </Board>
);

export const moFigs = [fig0, fig1, fig2, fig3, fig4] as const;

