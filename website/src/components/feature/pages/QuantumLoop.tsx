import { FeatureWindow } from "../Window";
import { At, Board, curve, Dot, Group, Icon, k, Label, Mini, Panel, Tag, Tile, v, vcurve, Wires } from "../Kit";
import type { IconName } from "../icons";
import s from "./QuantumLoop.module.scss";

// QuantumLoop: the opening scene and the first section figure. All illustrative.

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

// (Where looping helps is drawn by QlStory.)
export const qlFigs = [fig0] as const;
