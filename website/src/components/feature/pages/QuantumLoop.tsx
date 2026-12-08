import { FeatureWindow } from "../Window";
import { At, Board, Chip, curve, Dot, Group, Icon, k, Label, Mini, Node, Panel, Tag, Tile, v, vcurve, Wires } from "../Kit";
import type { IconName } from "../icons";
import c from "./Common.module.scss";
import s from "./QuantumLoop.module.scss";

// QuantumLoop: the opening scene and the five section figures. All illustrative.

const FILES = ["rates_north.csv", "rates_south.csv", "rates_east.csv", "rates_west.csv", "rates_central.csv", "rates_coast.csv"];

export const qlScene = (
  <FeatureWindow
    kind="Workflow"
    name="Prepare weekly rate files"
    status="Item 3 of 6"
    tone="run"
    label="Illustration: a collection of six rate files enters a QuantumLoop; the same three steps (extract, transform, check) run for each file in turn, and the results collect in one table."
  >
    <Wires
      w={1440}
      h={440}
      lines={[
        { d: curve(330, 220, 400, 220), tone: "accent", dur: 1.2 },
        { d: curve(610, 220, 660, 220), tone: "accent", packets: 0 },
        { d: curve(830, 220, 880, 220), tone: "accent", packets: 0 },
        { d: "M1050 220C1100 220 1100 352 1040 352H470C410 352 410 220 440 220", tone: "accent", dashed: true, packets: 2, dur: 4.8 },
        { d: curve(1080, 220, 1140, 220), tone: "accent", dur: 1.2, delay: 0.6 },
      ]}
    />
    <Panel x={30} y={30} w={300} h={380} icon="list" title="Rate files" chip="6 items" tone="dim">
      <i className={k.portOut} />
      <ul className={s.files}>
        {FILES.map((f, i) => (
          <li key={f} data-state={i < 2 ? "done" : i === 2 ? "now" : "next"}>
            <Icon name="file" />
            <span className={k.mono}>{f}</span>
            {i < 2 ? <Icon name="check" /> : i === 2 ? <Dot tone="accent" run /> : null}
          </li>
        ))}
      </ul>
    </Panel>
    <Group x={400} y={70} w={680} h={310} kind="loop" label="QuantumLoop · for each file" icon="loop" note="item 3 of 6" />
    <At x={440} y={102} className={s.current}>
      <Icon name="file" /> <span className={k.mono}>rates_east.csv</span>
    </At>
    <Tile x={440} y={158} w={170} icon="extract" name="Extract" sub="Read the file" lit={[0, 3, 1.1]} />
    <Tile x={660} y={158} w={170} icon="transform" name="Transform" sub="Fix the columns" lit={[1, 3, 1.1]} />
    <Tile x={880} y={158} w={170} icon="check" name="Check" sub="Compare the totals" lit={[2, 3, 1.1]} />
    <Tag x={745} y={352} center icon="loop" tone="dim">
      Next item
    </Tag>
    <Panel x={1140} y={60} w={270} h={320} icon="table" title="Combined table" chip="3 of 6">
      <i className={k.portIn} />
      <span className={s.progress}>
        <i />
      </span>
      <ul className={s.result}>
        {FILES.map((f, i) => (
          <li key={f} data-empty={i > 2 ? "" : undefined}>
            <span>{f.replace("rates_", "").replace(".csv", "")}</span>
            <i />
          </li>
        ))}
      </ul>
    </Panel>
  </FeatureWindow>
);

// 1. Repeat the work instead of redrawing it.
const STEPS: [IconName, string][] = [
  ["extract", "Extract"],
  ["transform", "Clean"],
  ["file", "Save"],
];

const fig0 = (
  <Board key="f0" w={920} h={560} label="Illustration: without a loop, the same three steps are redrawn for files A, B and C; with QuantumLoop, the steps are described once and applied to each file.">
    <Panel x={30} y={36} w={420} h={490} icon="x" title="Redrawn for each item" chip="3 copies" tone="fail" flat />
    <Panel x={470} y={36} w={420} h={490} icon="loop" title="Described once" chip="QuantumLoop" tone="ok" />
    {["File A", "File B", "File C"].map((f, r) => (
      <span key={f}>
        <Label x={56} y={124 + r * 120}>
          {f}
        </Label>
        <Wires
          w={920}
          h={560}
          lines={[
            { d: `M166 ${172 + r * 120}H186`, tone: "dim", packets: 0 },
            { d: `M296 ${172 + r * 120}H316`, tone: "dim", packets: 0 },
          ]}
        />
        {STEPS.map(([icon, name], i) => (
          <Mini key={name} x={56 + i * 130} y={148 + r * 120} w={110} icon={icon} name={name} tone="dim" />
        ))}
      </span>
    ))}
    <At x={56} y={480} className={s.note} style={v({ "--t": "#ffa3a3" })}>
      <Icon name="alert" /> Every change is made three times
    </At>

    {["File A", "File B", "File C"].map((f, i) => (
      <Mini key={f} x={496} y={166 + i * 96} w={110} icon="file" name={f} />
    ))}
    <Wires
      w={920}
      h={560}
      lines={[
        ...[0, 1, 2].map((i) => ({ d: curve(606, 190 + i * 96, 650, 286), tone: "accent" as const, dur: 1.4, delay: i * 0.9 })),
        { d: vcurve(760, 214, 760, 254), tone: "accent", packets: 0 },
        { d: vcurve(760, 302, 760, 342), tone: "accent", packets: 0 },
      ]}
    />
    <Group x={650} y={132} w={220} h={290} kind="loop" label="for each" icon="loop" />
    {STEPS.map(([icon, name], i) => (
      <Mini key={name} x={680} y={166 + i * 88} w={160} icon={icon} name={name} hl={i === 1} />
    ))}
    <At x={496} y={480} className={s.note} style={v({ "--t": "#8eedbd" })}>
      <Icon name="check" /> Change the steps once
    </At>
  </Board>
);

// 2. Where no code workflow loop automation helps.
const fig1 = (
  <Board key="f1" w={920} h={540} label="Illustration: a loop plan for a recurring file preparation job: what comes in (a week's files), which steps repeat (extract, clean columns, check totals) and what you want at the end (one combined, checked file). The same plan works for records or locations.">
    <At x={30} y={34} w={860} className={s.planHead}>
      <b>Loop plan</b>
      <span>Recurring file preparation</span>
      <span className={s.tabs}>
        {(
          [
            ["list", "Records"],
            ["file", "Files"],
            ["pin", "Locations"],
          ] as [IconName, string][]
        ).map(([icon, name]) => (
          <span key={name} data-on={name === "Files" ? "" : undefined}>
            <Icon name={icon} />
            {name}
          </span>
        ))}
      </span>
    </At>
    <Wires
      w={920}
      h={540}
      lines={[
        { d: curve(290, 300, 330, 300), tone: "accent", dur: 1 },
        { d: curve(590, 300, 630, 300), tone: "accent", dur: 1, delay: 0.5 },
      ]}
    />
    <Panel x={30} y={130} w={260} h={340} icon="extract" title="Comes in">
      <i className={k.portOut} />
      <ul className={s.stack}>
        {["mon_rates.csv", "tue_rates.csv", "wed_rates.csv", "thu_rates.csv"].map((f) => (
          <li key={f}>
            <Icon name="file" />
            <span className={k.mono}>{f}</span>
          </li>
        ))}
        <li className={s.more}>and the rest of the week</li>
      </ul>
    </Panel>
    <Panel x={330} y={130} w={260} h={340} icon="loop" title="Repeats" hl>
      <i className={k.portIn} />
      <i className={k.portOut} />
      <ol className={s.repeat}>
        {["Extract the rows", "Clean the columns", "Check the totals"].map((step, i) => (
          <li key={step} className={k.lit} data-lit={3} style={v({ "--i": i, "--slot": "1.2s" })}>
            {step}
          </li>
        ))}
      </ol>
      <p className={s.each}>
        <Icon name="loop" /> once per file
      </p>
    </Panel>
    <Panel x={630} y={130} w={260} h={340} icon="target" title="At the end">
      <i className={k.portIn} />
      <div className={s.end}>
        <span className={s.endIcon}>
          <Icon name="sheet" />
        </span>
        <b>One combined file</b>
        <small>Checked and ready to share</small>
      </div>
    </Panel>
  </Board>
);

// 3. Build the repeated steps visually.
const fig2 = (
  <Board key="f2" w={920} h={480} label="Illustration: in Workflow Designer, a week's files enter a QuantumLoop that holds three Quantum Machines (extract, transform, analyze); the loop supplies the repetition and the machines supply the tasks, and a summary comes out.">
    <Group x={20} y={40} w={880} h={410} kind="zone" label="Workflow Designer" icon="canvas" />
    <Wires
      w={920}
      h={480}
      lines={[
        { d: curve(184, 270, 238, 270), tone: "accent", dur: 1.2 },
        { d: curve(370, 270, 390, 270), tone: "accent", packets: 0 },
        { d: curve(522, 270, 542, 270), tone: "accent", packets: 0 },
        { d: curve(674, 270, 736, 270), tone: "accent", dur: 1.2, delay: 0.6 },
      ]}
    />
    <Tile x={44} y={208} w={140} icon="cloud" name="Week's files" sub="Collection" ports="out" />
    <Group x={214} y={150} w={492} h={240} kind="loop" label="QuantumLoop · the repetition" icon="loop" note="× each file" />
    <Tile x={238} y={208} w={132} icon="extract" name="Extract" lit={[0, 3, 1]} />
    <Tile x={390} y={208} w={132} icon="transform" name="Transform" lit={[1, 3, 1]} />
    <Tile x={542} y={208} w={132} icon="analyse" name="Analyze" lit={[2, 3, 1]} />
    <Tag x={460} y={390} center icon="machine">
      Quantum Machines · the tasks
    </Tag>
    <Tile x={736} y={208} w={140} icon="report" name="Summary" sub="Result" ports="in" />
  </Board>
);

// 4. Separate repetition from timing.
const SITES = ["North", "South", "East", "West", "Central", "Coast"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const fig3 = (
  <Board key="f3" w={1720} h={520} label="Illustration: a grid where the columns are runs started by scheduling (Monday to Friday at 07:00) and the rows are the items QuantumLoop repeats over (six locations); each run works through every location.">
    <Panel x={40} y={50} w={380} h={196} icon="loop" title="QuantumLoop">
      <p className={s.decides}>
        Decides <b>which work repeats</b>
      </p>
      <span className={s.chips}>
        <Chip icon="pin">Locations</Chip>
        <Chip icon="file" tone="dim">
          Files
        </Chip>
        <Chip icon="list" tone="dim">
          Records
        </Chip>
      </span>
    </Panel>
    <Panel x={40} y={274} w={380} h={196} icon="calendar" title="Scheduling">
      <p className={s.decides}>
        Decides <b>when the pipeline runs</b>
      </p>
      <span className={s.chips}>
        <Chip icon="clock">Timetable</Chip>
        <Chip icon="bolt" tone="dim">
          Event
        </Chip>
        <Chip icon="link" tone="dim">
          After a workflow
        </Chip>
      </span>
    </Panel>

    <Label x={640} y={44}>
      When it runs · scheduling
    </Label>
    <span className={s.axisY}>What repeats · QuantumLoop</span>
    {DAYS.map((d, col) => (
      <At key={d} x={640 + col * 208} y={76} w={190} className={s.day}>
        <b>{d}</b>
        <span className={k.mono}>07:00</span>
      </At>
    ))}
    {SITES.map((site, row) => (
      <At key={site} x={510} y={134 + row * 56} w={110} className={s.site}>
        <Icon name="pin" />
        {site}
      </At>
    ))}
    {DAYS.flatMap((d, col) =>
      SITES.map((site, row) => (
        <span
          key={d + site}
          className={s.cell}
          data-now={col === 4 ? "" : undefined}
          style={v({ left: 640 + col * 208, top: 126 + row * 56, "--d": `${col * 1.3 + row * 0.16}s` })}
        >
          <Icon name="check" />
        </span>
      )),
    )}
  </Board>
);

// 5. Review the process before expanding it.
const fig4 = (
  <Board key="f4" w={920} h={560} label="Illustration: three representative input files run through the loop's steps, each step checked, and the result is compared with the expected output before the loop is expanded to the full collection.">
    <Wires
      w={920}
      h={560}
      lines={[
        { d: curve(270, 150, 330, 150), tone: "accent", dur: 1.2 },
        { d: curve(590, 150, 650, 150), tone: "ok", dur: 1.2, delay: 0.6 },
      ]}
    />
    <Panel x={30} y={36} w={240} h={228} icon="file" title="Sample inputs">
      <i className={k.portOut} />
      <ul className={s.stack}>
        {["north.csv", "east.csv", "coast.csv"].map((f) => (
          <li key={f}>
            <Icon name="file" />
            <span className={k.mono}>{f}</span>
          </li>
        ))}
      </ul>
    </Panel>
    <Group x={330} y={52} w={260} h={196} kind="loop" label="Each step checked" icon="loop" />
    {(
      [
        ["extract", "Extract"],
        ["transform", "Clean"],
        ["check", "Check totals"],
      ] as [IconName, string][]
    ).map(([icon, name], i) => (
      <Mini key={name} x={356} y={82 + i * 54} w={208} icon={icon} name={<span className={s.miniName}>{name}</span>} />
    ))}
    {[0, 1, 2].map((i) => (
      <span key={i} className={s.tick} style={v({ left: 530, top: 96 + i * 54, "--i": i })}>
        <Icon name="check" />
      </span>
    ))}
    <Panel x={650} y={36} w={240} h={228} icon="target" title="Expected output" chip="Matches" tone="ok">
      <i className={k.portIn} />
      <span className={s.table}>
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} data-h={i < 3 ? "" : undefined} />
        ))}
      </span>
    </Panel>
    <Panel x={30} y={300} w={860} h={226} icon="list" title="Then the full collection" chip="Planned next" tone="dim" flat>
      <span className={s.grid}>
        {Array.from({ length: 40 }, (_, i) => (
          <i key={i} data-done={[0, 9, 23].includes(i) ? "" : undefined} />
        ))}
      </span>
      <p className={c.foot}>
        <Icon name="history" /> Review status and history in monitoring as it grows
      </p>
    </Panel>
  </Board>
);

export const qlFigs = [fig0, fig1, fig2, fig3, fig4] as const;
