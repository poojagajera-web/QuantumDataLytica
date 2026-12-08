import type { ReactNode } from "react";
import { FeatureWindow } from "../Window";
import { At, Avatar, Board, Chip, curve, Group, Icon, k, Label, Mini, Panel, Tag, v, vcurve, Wires } from "../Kit";
import type { IconName } from "../icons";
import s from "./NestedWorkflows.module.scss";

// Nested Workflows: the opening scene and the five section figures. All illustrative.

/** A collapsed nested workflow inside a parent: one pill that stands for a sequence. */
function NestPill({ x, y, w, name, steps }: { x: number; y: number; w: number; name: string; steps: string }) {
  return (
    <span className={s.pill} style={v({ left: x, top: y, width: w })}>
      <span className={s.pillIcon}>
        <Icon name="nest" />
      </span>
      <b>{name}</b>
      <small>{steps}</small>
    </span>
  );
}

const LANES: [string, IconName, string, [IconName, string][]][] = [
  ["Monthly revenue report", "db", "Read bookings", [["analyse", "Analyze revenue"], ["report", "Send report"]]],
  ["Churn scoring", "app", "Read accounts", [["score", "Score accounts"], ["flag", "Flag at-risk"]]],
];

export const nwScene = (
  <FeatureWindow kind="Nested workflow" name="Prepare customer data" status="Used in 2 workflows" label="Illustration: one nested workflow, Prepare customer data (extract, clean, deduplicate, validate), used inside two larger workflows: a monthly revenue report and churn scoring. It receives raw records and returns a clean customer table.">
    {LANES.map(([lane, icon, first, rest], r) => {
      const y = r ? 316 : 22;
      return (
        <span key={lane}>
          <At x={24} y={y} w={1392} h={100} className={s.lane}>
            <span className={s.laneName}>
              <Icon name="canvas" />
              {lane}
            </span>
          </At>
          <Wires
            w={1440}
            h={440}
            lines={[
              { d: `M470 ${y + 50}H510`, tone: "accent", dur: 1.2, delay: r * 0.6 },
              { d: `M810 ${y + 50}H850`, tone: "accent", packets: 0 },
              { d: `M1050 ${y + 50}H1090`, tone: "accent", packets: 0 },
            ]}
          />
          <Mini x={280} y={y + 26} w={190} icon={icon} name={first} />
          <NestPill x={510} y={y + 22} w={300} name="Prepare customer data" steps="4 steps" />
          <Mini x={850} y={y + 26} w={200} icon={rest[0][0]} name={rest[0][1]} />
          <Mini x={1090} y={y + 26} w={190} icon={rest[1][0]} name={rest[1][1]} />
        </span>
      );
    })}
    <Wires
      w={1440}
      h={440}
      lines={[
        { d: vcurve(660, 102, 660, 160), dashed: true, tone: "accent", packets: 1, dur: 1.6 },
        { d: vcurve(660, 338, 660, 284), dashed: true, tone: "accent", packets: 1, dur: 1.6, delay: 0.8 },
        { d: "M420 222H500", tone: "accent", packets: 0 },
        { d: "M630 222H650", tone: "accent", packets: 0 },
        { d: "M790 222H810", tone: "accent", packets: 0 },
        { d: "M960 222H980", tone: "accent", packets: 0 },
        { d: "M1100 222H1176", tone: "ok", packets: 1, dur: 1.4 },
      ]}
    />
    <Group x={470} y={160} w={660} h={124} kind="nest" label="Defined once" icon="nest" />
    <Mini x={500} y={198} w={130} icon="extract" name="Extract" />
    <Mini x={650} y={198} w={140} icon="transform" name="Clean" />
    <Mini x={810} y={198} w={150} icon="list" name="Deduplicate" />
    <Mini x={980} y={198} w={120} icon="check" name="Validate" />
    <Tag x={330} y={222} center icon="table" tone="dim">
      Receives raw records
    </Tag>
    <Tag x={1268} y={222} center icon="table" tone="ok">
      Returns a clean table
    </Tag>
  </FeatureWindow>
);

// 1. Give a repeated sequence its own place.
const FLAT = ["Read", "Clean", "Dedupe", "Validate", "Join", "Analyze", "Format", "Send"];

const fig0 = (
  <Board key="f0" w={920} h={560} label="Illustration: a workflow showing eight steps at one level becomes a four-step workflow when the four preparation steps move into one nested workflow called Prepare data.">
    <Panel x={30} y={34} w={860} h={204} icon="list" title="Every detail at one level" chip="8 steps" tone="dim" flat />
    <Wires w={920} h={560} lines={FLAT.slice(1).map((_, i) => ({ d: `M${142 + i * 101} 168H${155 + i * 101}`, tone: "dim" as const, packets: 0 }))} />
    {FLAT.map((name, i) => (
      <span key={name} className={s.micro} data-pick={i >= 1 && i <= 4 ? "" : undefined} style={v({ left: 54 + i * 101, top: 146 })}>
        {name}
      </span>
    ))}
    <span className={s.bracket} style={v({ left: 146, width: 402, top: 200 })} />
    <Wires w={920} h={560} lines={[{ d: vcurve(347, 214, 347, 300), tone: "accent", dashed: true, packets: 1, dur: 1.6 }]} />
    <Tag x={520} y={268} center icon="nest">
      Give the repeated sequence its own place
    </Tag>
    <Panel x={30} y={300} w={860} h={226} icon="canvas" title="With a nested workflow" chip="4 steps" tone="ok" />
    <Wires
      w={920}
      h={560}
      lines={[
        { d: "M200 436H240", tone: "accent", packets: 0 },
        { d: "M540 436H580", tone: "accent", dur: 1.2 },
        { d: "M730 436H760", tone: "accent", packets: 0 },
      ]}
    />
    <Mini x={60} y={412} w={140} icon="extract" name="Read" />
    <NestPill x={240} y={408} w={300} name="Prepare data" steps="4 steps" />
    <Mini x={580} y={412} w={150} icon="analyse" name="Analyze" />
    <Mini x={760} y={412} w={106} icon="report" name="Send" />
  </Board>
);

// 2. Build nested data workflows around clear handoffs.
const fig1 = (
  <Board key="f1" w={920} h={520} label="Illustration: a nested workflow named Prepare bookings, with a clear handoff on each side: it receives a raw bookings table and returns a clean bookings table, which the people who depend on it use.">
    <Wires
      w={920}
      h={520}
      lines={[
        { d: curve(222, 272, 280, 272), tone: "accent", dur: 1.2 },
        { d: curve(640, 272, 698, 272), tone: "ok", dur: 1.2, delay: 0.6 },
        { d: "M460 224V248", tone: "accent", packets: 0 },
        { d: "M460 296V320", tone: "accent", packets: 0 },
      ]}
    />
    <div className={s.port} style={v({ left: 30, top: 196 })}>
      <span className={s.portLabel}>Receives</span>
      <Icon name="table" />
      <b>Raw bookings table</b>
    </div>
    <div className={s.port} data-out="" style={v({ left: 698, top: 196 })}>
      <span className={s.portLabel}>Returns</span>
      <Icon name="table" />
      <b>Clean bookings table</b>
    </div>
    <Group x={280} y={76} w={360} h={316} kind="nest" />
    <At x={300} y={94} w={320} className={s.nameField}>
      <small>Name</small>
      <b>Prepare bookings</b>
      <Chip tone="ok" icon="check">
        Explains its job
      </Chip>
    </At>
    <Mini x={350} y={176} w={220} icon="extract" name="Read the table" />
    <Mini x={350} y={248} w={220} icon="transform" name="Fix dates and currency" />
    <Mini x={350} y={320} w={220} icon="check" name="Check the totals" />
    <At x={30} y={436} w={860} className={s.users}>
      <span>Depend on its output</span>
      <span className={s.user}>
        <Avatar initials="RM" /> Revenue manager
      </span>
      <span className={s.user}>
        <Avatar initials="FA" tone="ok" /> Finance analyst
      </span>
    </At>
  </Board>
);

// 3. Choose the right level of reuse.
const fig2 = (
  <Board key="f2" w={920} h={560} label="Illustration: levels of reuse, one inside another. A Quantum Machine is one task, such as a single extraction step; a nested workflow is a sequence, such as a preparation sequence; both sit inside the full process.">
    <Group x={30} y={60} w={540} h={440} kind="zone" label="Process · the full workflow" icon="canvas" />
    <Group x={60} y={140} w={480} h={240} kind="nest" label="Sequence · nested workflow" icon="nest" />
    <Wires
      w={920}
      h={560}
      lines={[
        { d: "M226 284H244", tone: "accent", packets: 0 },
        { d: "M374 284H392", tone: "accent", packets: 0 },
        { d: curve(264, 237, 620, 150), tone: "accent", dashed: true, packets: 1, dur: 2 },
        { d: curve(540, 340, 620, 405), tone: "accent", dashed: true, packets: 1, dur: 2, delay: 1 },
      ]}
    />
    <Mini x={90} y={260} w={136} icon="extract" name="Extract" hl />
    <Mini x={244} y={260} w={130} icon="transform" name="Clean" />
    <Mini x={392} y={260} w={126} icon="check" name="Check" />
    <span className={s.taskTag} style={v({ left: 90, top: 224 })}>
      Task · Quantum Machine
    </span>
    <Panel x={620} y={60} w={270} h={190} icon="machine" title="One task">
      <p className={s.levelText}>A single extraction step</p>
      <Chip icon="machine">Quantum Machine</Chip>
    </Panel>
    <Panel x={620} y={310} w={270} h={190} icon="nest" title="A sequence">
      <p className={s.levelText}>A preparation sequence</p>
      <Chip icon="nest">Nested workflow</Chip>
    </Panel>
    <Tag x={300} y={440} center tone="ok" icon="target">
      Use the smallest understandable unit
    </Tag>
  </Board>
);

// 4. Separate reuse from repetition and timing.
const ART: Record<string, ReactNode> = {
  nest: (
    <span className={s.artNest}>
      {["Revenue review", "Churn scoring"].map((lane) => (
        <span key={lane}>
          <small>{lane}</small>
          <i />
          <b>
            <Icon name="nest" /> Prepare data
          </b>
          <i />
        </span>
      ))}
    </span>
  ),
  loop: (
    <span className={s.artLoop}>
      <span className={s.items}>
        {["North", "South", "East"].map((n) => (
          <i key={n}>{n}</i>
        ))}
      </span>
      <span className={s.ring}>
        <Icon name="loop" />
        <b>Same steps</b>
      </span>
    </span>
  ),
  time: (
    <span className={s.artTime}>
      <Icon name="clock" />
      <span>
        <Chip icon="calendar">Every Monday · 07:00</Chip>
        <Chip icon="bolt" tone="dim">
          New file
        </Chip>
        <Chip icon="link" tone="dim">
          After a workflow
        </Chip>
      </span>
    </span>
  ),
};

const fig3 = (
  <Board key="f3" w={1720} h={520} label="Illustration: three different questions. Nesting reuses a workflow (which sequence do we reuse?), QuantumLoop repeats steps across items (which items does it repeat over?), and scheduling controls when work starts (when should it start?).">
    {(
      [
        ["nest", "Nesting", "Reuses a workflow", "Which sequence do we reuse?", "nest"],
        ["loop", "QuantumLoop", "Repeats steps across items", "Which items does it repeat over?", "loop"],
        ["calendar", "Scheduling", "Controls when work starts", "When should it start?", "time"],
      ] as [IconName, string, string, string, string][]
    ).map(([icon, name, verb, q, art], i) => (
      <Panel key={name} x={40 + i * 560} y={50} w={520} h={420} icon={icon} title={name} hl={i === 0}>
        <p className={s.verb}>{verb}</p>
        <div className={s.art}>{ART[art]}</div>
        <p className={s.q}>
          <Icon name="search" /> {q}
        </p>
      </Panel>
    ))}
  </Board>
);

// 5. Make the larger process easier to explain.
const fig4 = (
  <Board key="f4" w={920} h={560} label="Illustration: a larger workflow (extract, preparation, analyze, report) where the preparation step is a nested workflow; opened, it shows its own steps (clean, join, validate), the preparation that happens before analysis.">
    <Label x={30} y={40}>
      The larger process
    </Label>
    <Wires
      w={920}
      h={560}
      lines={[
        { d: "M180 100H206", tone: "accent", packets: 0 },
        { d: "M486 100H512", tone: "accent", dur: 1.2 },
        { d: "M672 100H698", tone: "accent", packets: 0 },
      ]}
    />
    <Mini x={30} y={76} w={150} icon="extract" name="Extract" />
    <NestPill x={206} y={72} w={280} name="Preparation" steps="3 steps" />
    <Mini x={512} y={76} w={160} icon="analyse" name="Analyze" />
    <Mini x={698} y={76} w={160} icon="report" name="Report" />
    <svg className={s.cone} viewBox="0 0 920 560">
      <path d="M216 128 L40 236 L880 236 L476 128 Z" />
    </svg>
    <Group x={40} y={236} w={840} h={220} kind="nest" label="Preparation · nested workflow" icon="nest" note="opened" />
    <Wires
      w={920}
      h={560}
      lines={[
        { d: "M312 346H352", tone: "accent", packets: 1, dur: 1.2 },
        { d: "M572 346H612", tone: "accent", packets: 1, dur: 1.2, delay: 0.6 },
      ]}
    />
    <Mini x={92} y={322} w={220} icon="transform" name="Clean the records" />
    <Mini x={352} y={322} w={220} icon="integrate" name="Join the sources" />
    <Mini x={612} y={322} w={220} icon="check" name="Validate the totals" />
    <Tag x={460} y={500} center icon="arrow" tone="dim">
      Preparation before analysis
    </Tag>
  </Board>
);

export const nwFigs = [fig0, fig1, fig2, fig3, fig4] as const;
