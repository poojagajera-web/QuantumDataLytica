import type { ReactNode } from "react";
import { FeatureWindow } from "../Window";
import { At, Board, Chip, curve, Drag, Group, Icon, k, Label, Mini, Node, Panel, Tag, Tile, v, vcurve, Wires } from "../Kit";
import type { IconName } from "../icons";
import c from "./Common.module.scss";
import s from "./QuantumMachines.module.scss";

// Quantum Machines: the opening scene and the five section figures. All illustrative.

// What each kind of machine does, drawn small on a 200 × 110 screen.
const ART: Record<string, ReactNode> = {
  extract: (
    <svg viewBox="0 0 200 110">
      <ellipse className={s.line} cx="44" cy="26" rx="26" ry="9" />
      <path className={s.line} d="M18 26v56c0 5 11.6 9 26 9s26-4 26-9V26M18 54c0 5 11.6 9 26 9s26-4 26-9" />
      {[0, 1, 2].map((i) => (
        <rect key={i} className={s.row} x="92" y={30 + i * 20} width="86" height="10" rx="5" style={v({ "--i": i })} />
      ))}
    </svg>
  ),
  transform: (
    <svg viewBox="0 0 200 110">
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className={s.even} x="24" y={16 + i * 22} width="152" height="10" rx="5" style={v({ "--i": i, "--from": [0.45, 0.8, 0.3, 0.65][i] })} />
      ))}
    </svg>
  ),
  integrate: (
    <svg viewBox="0 0 200 110">
      <path className={s.line} d="M14 22c46 0 52 33 92 33h80M14 88c46 0 52-33 92-33" />
      <path className={s.flow} d="M14 22c46 0 52 33 92 33h80" />
      <path className={s.flow} d="M14 88c46 0 52-33 92-33h80" />
      <circle className={s.hub} cx="106" cy="55" r="7" />
    </svg>
  ),
  analyse: (
    <svg viewBox="0 0 200 110">
      {[34, 52, 44, 66, 58, 82].map((h, i) => (
        <rect key={i} className={s.bar} x={22 + i * 28} y={100 - h} width="16" height={h} rx="3" style={v({ "--i": i })} />
      ))}
      <path className={s.trend} d="M30 70 58 54 86 60 114 40 142 46 170 22" />
    </svg>
  ),
  score: (
    <svg viewBox="0 0 200 110">
      <path className={s.track} d="M40 92a60 60 0 0 1 120 0" />
      <path className={s.arc} d="M40 92a60 60 0 0 1 120 0" />
      <g className={s.needle}>
        <path d="M100 92 100 44" />
        <circle cx="100" cy="92" r="6" />
      </g>
    </svg>
  ),
};

const KINDS: [IconName, string, string, string, string, string][] = [
  ["extract", "Extract", "extract", "Pulls data from a source", "source", "rows"],
  ["transform", "Transform", "transform", "Cleans and reshapes it", "rows", "clean rows"],
  ["integrate", "Integrate", "integrate", "Joins it with other data", "2 tables", "1 table"],
  ["analyse", "Analyze", "analyse", "Finds the pattern in it", "table", "summary"],
  ["score", "Score", "score", "Rates each record", "records", "scores"],
];

export const qmScene = (
  <FeatureWindow
    kind="Library"
    name="Quantum Machines"
    status="5 ready"
    label="Illustration: five Quantum Machines in a row, each a self-contained service for one data task: extract, transform, integrate, analyze and score."
  >
    <Label x={36} y={0}>
      Building blocks
    </Label>
    <Wires w={1440} h={440} lines={[{ d: "M268 228H1172", tone: "accent", packets: 3, dur: 6 }]} />
    {KINDS.map(([icon, name, art, job, from, to], i) => (
      <div key={name} className={`${k.lit} ${s.card}`} data-lit={5} style={v({ left: 36 + i * 284, top: 34, "--i": i, "--slot": "1.4s" })}>
        <div className={s.cardHead}>
          <span className={s.cardIcon}>
            <Icon name={icon} />
          </span>
          <span>
            <b>{name}</b>
            <small>Quantum Machine</small>
          </span>
        </div>
        <div className={s.screen}>{ART[art]}</div>
        <p className={s.job}>{job}</p>
        <p className={s.io}>
          <span className={k.mono}>{from}</span>
          <Icon name="arrow" />
          <span className={k.mono}>{to}</span>
        </p>
        {i > 0 && <i className={k.portIn} />}
        {i < 4 && <i className={k.portOut} />}
      </div>
    ))}
  </FeatureWindow>
);

// 1. Give each step a clear job.
const fig0 = (
  <Board key="f0" w={920} h={580} label="Illustration: a three-step workflow (extract, transform, analyze) with the transform step selected; its inspector names its job, what it receives, what it returns and what it contributes.">
    <Wires
      w={920}
      h={580}
      lines={[
        { d: curve(290, 98, 330, 98), tone: "accent", packets: 0 },
        { d: curve(590, 98, 630, 98), tone: "accent", packets: 0 },
        { d: vcurve(460, 136, 460, 196), dashed: true, packets: 0 },
      ]}
    />
    <Node x={30} y={60} w={260} icon="extract" name="Extract" sub="Read orders" ports="out" />
    <Node x={330} y={60} w={260} icon="transform" name="Transform" sub="Standardize" hl />
    <Node x={630} y={60} w={260} icon="analyse" name="Analyze" sub="Monthly totals" ports="in" />
    <Panel x={160} y={196} w={600} icon="transform" title="Transform · step 2 of 3" chip="Selected">
      <dl className={s.kv}>
        {(
          [
            ["Job", "Standardize dates and currency"],
            ["Receives", "Order rows from Extract"],
            ["Returns", "One tidy table"],
            ["Contributes", "Figures that can be compared"],
          ] as const
        ).map(([key, val], i) => (
          <div key={key} className={k.lit} data-lit={4} style={v({ "--i": i, "--slot": "1.5s" })}>
            <dt>{key}</dt>
            <dd>{val}</dd>
          </div>
        ))}
      </dl>
    </Panel>
    <Tag x={460} y={538} center icon="search" tone="dim">
      What does each step contribute?
    </Tag>
  </Board>
);

// 2. Build with reusable data microservices.
const PALETTE: [IconName, string][] = [
  ["extract", "Extract"],
  ["transform", "Transform"],
  ["integrate", "Integrate"],
  ["analyse", "Analyze"],
  ["score", "Score"],
];

const fig1 = (
  <Board key="f1" w={920} h={580} label="Illustration: a palette of ready-made machines beside a canvas; machines are placed on the canvas and connected in the order the process needs.">
    <Panel x={30} y={40} w={250} h={500} icon="machine" title="Machines">
      <span className={s.search}>
        <Icon name="search" /> Search machines
      </span>
      <ul className={s.palette}>
        {PALETTE.map(([icon, name]) => (
          <li key={name} data-picked={name === "Integrate" ? "" : undefined}>
            <span className={s.palIcon}>
              <Icon name={icon} />
            </span>
            {name}
            <i className={s.grip} />
          </li>
        ))}
      </ul>
    </Panel>
    <Group x={310} y={40} w={580} h={500} kind="zone" label="Workflow · Monthly sales file" icon="canvas" />
    <Wires
      w={920}
      h={580}
      lines={[
        { d: curve(490, 252, 530, 252), tone: "accent", dur: 1.4 },
        { d: curve(680, 252, 720, 252), tone: "accent", packets: 0, dashed: true },
      ]}
    />
    <Tile x={340} y={190} w={150} icon="extract" name="Extract" sub="Step 1" ports="out" />
    <Tile x={530} y={190} w={150} icon="transform" name="Transform" sub="Step 2" />
    <Tile x={720} y={190} w={150} icon="plus" name="Drop here" sub="Step 3" dashed ports="none" />
    <Drag d="M150 300C320 110 610 100 760 236" dur={6}>
      <span className={s.ghost}>
        <Icon name="integrate" /> Integrate
      </span>
    </Drag>
    <At x={330} y={440} w={540} className={s.rules}>
      <Chip icon="machine" tone="dim">
        A machine supplies a block
      </Chip>
      <Chip icon="canvas">The workflow sets the order</Chip>
    </At>
  </Board>
);

// 3. Add Python for a task that needs it.
const CODE: ReactNode[] = [
  <span key="0" className={s.cm}># Flag rates outside the agreed band</span>,
  <>
    <span className={s.kw}>def</span> <span className={s.fn}>run</span>(rows, low, high):
  </>,
  <>
    {"    "}
    <span className={s.kw}>for</span> row <span className={s.kw}>in</span> rows:
  </>,
  <>
    {"        "}rate = row[<span className={s.str}>&quot;rate&quot;</span>]
  </>,
  <>
    {"        "}row[<span className={s.str}>&quot;flag&quot;</span>] = <span className={s.kw}>not</span> low &lt;= rate &lt;= high
  </>,
  <>
    {"    "}
    <span className={s.kw}>return</span> rows
    <i className={s.caret} />
  </>,
];

const fig2 = (
  <Board key="f2" w={920} h={520} label="Illustration: a developer writes a short Python function; it becomes a custom Quantum Machine that sits in a business team's visual workflow between ready-made steps.">
    <Label x={30} y={34}>
      Developer
    </Label>
    <Label x={590} y={34}>
      Business team
    </Label>
    <Panel x={30} y={70} w={480} h={380} icon="braces" title="flag_rates.py" chip="Python">
      <pre className={s.code}>
        {CODE.map((line, i) => (
          <span key={i} className={s.codeLine}>
            <span className={s.ln}>{i + 1}</span>
            <code>{line}</code>
          </span>
        ))}
      </pre>
      <p className={c.foot}>
        <Icon name="check" /> Packaged as a custom machine
      </p>
    </Panel>
    <Wires
      w={920}
      h={520}
      lines={[
        { d: curve(510, 260, 590, 260), tone: "accent", dur: 1.6 },
        { d: vcurve(740, 162, 740, 222), tone: "accent", packets: 0 },
        { d: vcurve(740, 298, 740, 358), tone: "accent", packets: 0 },
      ]}
    />
    <Node x={590} y={86} w={300} icon="extract" name="Read rates" sub="Ready-made machine" ports="none" />
    <Node x={590} y={222} w={300} icon="braces" name="Flag rates" sub="Custom machine · Python" hl ports="in" />
    <Node x={590} y={358} w={300} icon="report" name="Rate report" sub="Ready-made machine" ports="none" />
  </Board>
);

// 4. Reuse a step or reuse a process.

const LANES_A: [string, string, string][] = [
  ["Sales report", "Read orders", "Build report"],
  ["Stock file", "Read stock", "Export file"],
  ["Partner feed", "Read feed", "Send update"],
];

const fig3 = (
  <Board key="f3" w={1720} h={520} label="Illustration: on the left, one Quantum Machine (Clean columns) reused as a single step in three workflows; on the right, one nested workflow (Prepare data: extract, clean, validate) reused as a whole sequence in two workflows.">
    <At x={40} y={36} className={s.side}>
      <b>Reuse a step</b>
      <Chip icon="machine">Quantum Machine</Chip>
    </At>
    <At x={900} y={36} className={s.side}>
      <b>Reuse a process</b>
      <Chip icon="nest">Nested workflow</Chip>
    </At>
    <span className={s.divider} />
    <Tag x={860} y={470} center tone="dim">
      Choose the level that matches the work
    </Tag>

    {LANES_A.map(([lane], i) => (
      <At key={lane} x={40} y={112 + i * 110} w={780} h={88} className={s.lane}>
        <span className={s.laneName}>{lane}</span>
      </At>
    ))}
    <Wires
      w={1720}
      h={520}
      lines={[
        ...[0, 1, 2].flatMap((i) => [
          { d: `M386 ${156 + i * 110}H428`, tone: "accent" as const, packets: 0 },
          { d: `M588 ${156 + i * 110}H630`, tone: "accent" as const, packets: 0 },
        ]),
        ...[0, 1].flatMap((i) => [{ d: `M1236 ${206 + i * 170}H1276`, tone: "accent" as const, packets: 0 }]),
      ]}
    />
    {LANES_A.map(([lane, a, z], i) => (
      <span key={lane}>
        <Mini x={226} y={132 + i * 110} icon="extract" name={a} />
        <Mini x={428} y={132 + i * 110} icon="transform" name="Clean columns" hl />
        <Mini x={630} y={132 + i * 110} icon="report" name={z} />
      </span>
    ))}

    {["Revenue review", "Churn scoring"].map((lane, i) => (
      <At key={lane} x={900} y={131 + i * 170} w={780} h={150} className={s.lane}>
        <span className={s.laneName}>{lane}</span>
      </At>
    ))}
    {[0, 1].map((i) => (
      <span key={i}>
        <Mini x={1076} y={182 + i * 170} icon="db" name={i ? "Read accounts" : "Read bookings"} />
        <Group x={1276} y={146 + i * 170} w={384} h={120} kind="nest" label="Prepare data" icon="nest" />
        <Mini x={1296} y={186 + i * 170} w={112} icon="extract" name="Extract" />
        <Mini x={1418} y={186 + i * 170} w={112} icon="transform" name="Clean" />
        <Mini x={1540} y={186 + i * 170} w={104} icon="check" name="Check" />
      </span>
    ))}
  </Board>
);

// 5. Start from the result you need.
const fig4 = (
  <Board key="f4" w={920} h={500} label="Illustration: planning backwards from the output. A prepared file needs extraction, then transformation; a ranked list of accounts needs analysis, then scoring.">
    <Wires w={920} h={500} lines={[{ d: "M880 84H40", tone: "ok", dashed: true, packets: 2, dur: 4.5 }]} />
    <At x={40} y={44} w={840} className={s.plan}>
      <span>
        <Icon name="arrow" /> Plan backwards from the output
      </span>
    </At>
    {(
      [
        ["File preparation", [["extract", "Extract", "Read the export"], ["transform", "Transform", "Fix the columns"]], ["file", "Prepared file", "The result"]],
        ["Account review", [["analyse", "Analyze", "Find the trend"], ["score", "Score", "Rate each account"]], ["target", "Ranked accounts", "The result"]],
      ] as [string, [IconName, string, string][], [IconName, string, string]][]
    ).map(([lane, steps, out], r) => {
      const y = 160 + r * 180;
      return (
        <span key={lane}>
          <Label x={40} y={y - 34}>
            {lane}
          </Label>
          <Wires
            w={920}
            h={500}
            lines={[
              { d: curve(280, y + 38, 330, y + 38), tone: "accent", packets: 0 },
              { d: curve(570, y + 38, 640, y + 38), tone: "accent", dur: 1.6, delay: r * 0.8 },
            ]}
          />
          {steps.map(([icon, name, sub], i) => (
            <Node key={name} x={40 + i * 290} y={y} w={240} icon={icon} name={name} sub={sub} ports={i ? "both" : "out"} lit={[2 - i, 3, 1.3]} />
          ))}
          <Node x={640} y={y} w={240} icon={out[0]} name={out[1]} sub={out[2]} tone="ok" ports="in" lit={[0, 3, 1.3]} />
        </span>
      );
    })}
  </Board>
);

export const qmFigs = [fig0, fig1, fig2, fig3, fig4] as const;
