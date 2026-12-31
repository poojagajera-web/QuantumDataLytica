import { FeatureWindow } from "../Window";
import { At, Board, Group, Icon, Mini, Panel, Tag, v, vcurve, Wires } from "../Kit";
import type { IconName } from "../icons";
import s from "./NestedWorkflows.module.scss";

// Nested Workflows: the opening scene and the first section figure. All illustrative.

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

// (The handoff section is drawn by NwStory.)
export const nwFigs = [fig0] as const;
