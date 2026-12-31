import { FeatureWindow } from "../Window";
import { Bars, curve, Dot, Icon, k, Label, Node, Panel, v, Wires } from "../Kit";
import type { IconName } from "../icons";
import s from "./DataIntegration.module.scss";

// Data Integration: the opening scene (the sections are drawn in DiStory). All illustrative.

const SOURCES: [IconName, string, string][] = [
  ["db", "Orders database", "Database · transactions"],
  ["app", "CRM accounts", "Business app · records"],
  ["cloud", "Shared exports", "Cloud storage · CSV files"],
  ["sheet", "Weekly rates", "File · spreadsheet"],
];

const MAP: [IconName, string, string][] = [
  ["db", "orders.total", "Revenue"],
  ["db", "orders.date", "Week"],
  ["app", "crm.account_id", "Customer"],
  ["app", "crm.region", "Region"],
  ["sheet", "rates.rate", "Rate"],
];

export const diScene = (
  <FeatureWindow
    kind="Workflow"
    name="Weekly revenue report"
    status="Running"
    tone="run"
    label="Illustration: four sources (a database, a business app, cloud storage and a file) feed a field-mapping step, which delivers a revenue report."
  >
    <Label x={40} y={0}>
      Sources
    </Label>
    <Label x={470} y={0}>
      Prepare
    </Label>
    <Label x={1090} y={0}>
      Destination
    </Label>
    <Wires
      w={1440}
      h={440}
      lines={[
        ...SOURCES.map((_, i) => ({ d: curve(310, 72 + i * 94, 470, 213), tone: "accent" as const, dur: 2.6, delay: i * 0.5 })),
        { d: curve(970, 213, 1090, 213), tone: "accent", packets: 2, dur: 1.8 },
      ]}
    />
    {SOURCES.map(([icon, name, sub], i) => (
      <Node key={name} x={40} y={34 + i * 94} w={270} icon={icon} name={name} sub={sub} ports="out" lit={[i, 4, 1.3]} />
    ))}

    <Panel x={470} y={34} w={500} h={358} icon="transform" title="Map fields" chip="5 of 5 matched" tone="ok">
      <i className={k.portIn} />
      <i className={k.portOut} />
      <div className={s.mapHead}>
        <span>Source field</span>
        <span>Report field</span>
      </div>
      <div className={s.map}>
        {MAP.map(([icon, from, to], i) => (
          <div key={from} className={`${k.lit} ${s.mapRow}`} data-lit={5} style={v({ "--i": i, "--slot": "1.1s" })}>
            <span className={s.field}>
              <Icon name={icon} />
              <span className={k.mono}>{from}</span>
            </span>
            <span className={s.arrow} />
            <span className={s.target}>{to}</span>
          </div>
        ))}
      </div>
    </Panel>

    <Panel x={1090} y={60} w={310} h={306} icon="report" title="Revenue by region">
      <i className={k.portIn} />
      <Bars values={[46, 70, 54, 82, 60, 92, 66, 78]} tones={{ 5: "accent" }} h={150} gap={9} />
      <div className={s.axis}>
        <span>N</span>
        <span>S</span>
        <span>E</span>
        <span>W</span>
      </div>
      <p className={s.foot}>
        <Dot tone="ok" /> Delivered to Operations
      </p>
    </Panel>
  </FeatureWindow>
);
