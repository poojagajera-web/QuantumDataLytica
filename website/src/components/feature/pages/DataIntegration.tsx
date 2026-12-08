import { FeatureWindow } from "../Window";
import { At, Bars, Board, Chip, curve, Dot, Group, Icon, k, Label, Node, Panel, Paper, Tag, Tile, Toggle, v, vcurve, Wires } from "../Kit";
import type { IconName } from "../icons";
import c from "./Common.module.scss";
import s from "./DataIntegration.module.scss";

// Data Integration: the opening scene and the five section figures. All illustrative.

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
      <p className={c.foot}>
        <Dot tone="ok" /> Delivered to Operations
      </p>
    </Panel>
  </FeatureWindow>
);

// 1. Connect the source to the decision.
const MAP_SRC: [IconName, string, string, string][] = [
  ["app", "Business app", "Customer records", "Who the customers are"],
  ["db", "Database", "Transactions", "What was sold"],
  ["cloud", "Cloud storage", "Stored export", "This month's targets"],
];

const fig0 = (
  <Board key="f0" w={920} h={560} label="Illustration: a source map. Records in a business app, transactions in a database and an export in cloud storage each connect, for a stated purpose, to a weekly report that informs a decision.">
    <At x={40} y={36} w={840} className={c.mapBar}>
      <span className={c.barIcon}>
        <Icon name="target" />
      </span>
      <b>Source map</b>
      <span className={c.barSub}>Weekly report</span>
      <span className={c.barChips}>
        <Chip tone="dim">3 sources</Chip>
        <Chip>1 destination</Chip>
      </span>
    </At>
    <Wires
      w={920}
      h={560}
      lines={MAP_SRC.map((_, i) => ({ d: curve(290, 198 + i * 120, 600, 318), tone: "accent" as const, dur: 2.8, delay: i * 0.7 }))}
    />
    {MAP_SRC.map(([icon, name, sub], i) => (
      <Node key={name} x={40} y={160 + i * 120} w={250} icon={icon} name={name} sub={sub} ports="out" />
    ))}
    {MAP_SRC.map(([, , , why], i) => (
      <Tag key={why} x={445} y={[247, 318, 389][i]} center tone="dim">
        {why}
      </Tag>
    ))}
    <Panel x={600} y={213} w={280} h={210} icon="report" title="Weekly report" chip="Destination" tone="dim" hl>
      <i className={k.portIn} />
      <Bars values={[40, 62, 48, 75, 58, 88]} tones={{ 5: "accent" }} h={72} gap={8} />
      <p className={c.foot}>
        <Dot tone="ok" /> Ready for the Monday review
      </p>
    </Panel>
    <Wires w={920} h={560} lines={[{ d: vcurve(740, 423, 740, 474), dashed: true, packets: 0 }]} />
    <Tag x={740} y={488} center icon="target">
      Decision · where to focus next
    </Tag>
  </Board>
);

// 2. How the data integration platform fits together.
const fig1 = (
  <Board key="f1" w={920} h={540} label="Illustration: where information enters (a database, a business app and files), the preparation steps it passes through (extract, transform, integrate, with an optional custom Python machine) and where the result goes (a report).">
    <Group x={20} y={90} w={184} h={330} kind="zone" label="Enters" />
    <Group x={222} y={90} w={500} h={400} kind="zone" label="Preparation" />
    <Group x={740} y={90} w={160} h={330} kind="zone" label="Goes" />
    <Wires
      w={920}
      h={540}
      lines={[
        ...[0, 1, 2].map((i) => ({ d: curve(178, 192 + i * 58, 244, 250), tone: "accent" as const, dur: 1.6, delay: i * 0.4 })),
        { d: curve(380, 250, 408, 250), tone: "accent", packets: 0 },
        { d: curve(544, 250, 572, 250), tone: "accent", packets: 0 },
        { d: curve(708, 250, 764, 250), tone: "accent", dur: 1.2, delay: 1.2 },
        { d: vcurve(476, 312, 476, 372), dashed: true, packets: 0 },
      ]}
    />
    {(
      [
        ["db", "Database"],
        ["app", "Business app"],
        ["file", "Files"],
      ] as [IconName, string][]
    ).map(([icon, name], i) => (
      <At key={name} x={38} y={170 + i * 58} w={140} className={c.src}>
        <Icon name={icon} />
        {name}
      </At>
    ))}
    <Tile x={244} y={188} w={136} icon="extract" name="Extract" sub="Pull the rows" lit={[0, 3, 1.2]} />
    <Tile x={408} y={188} w={136} icon="transform" name="Transform" sub="Clean and shape" lit={[1, 3, 1.2]} />
    <Tile x={572} y={188} w={136} icon="integrate" name="Integrate" sub="Join the sources" lit={[2, 3, 1.2]} />
    <Node x={326} y={372} w={300} icon="braces" name="Custom Python machine" sub="Added by a developer" dashed ports="none" />
    <Tile x={764} y={188} w={120} icon="report" name="Report" sub="Shared result" ports="in" />
  </Board>
);

// 3. Choose the connection category.
const CATS: [IconName, string, string, string][] = [
  ["db", "Databases", "Tables and transactions", "table"],
  ["app", "SaaS tools", "Records in business apps", "records"],
  ["cloud", "Cloud storage", "Stored files and exports", "files"],
  ["api", "APIs and webhooks", "Requests and events", "events"],
];

function CatArt({ kind }: { kind: string }) {
  if (kind === "table")
    return (
      <span className={s.artTable}>
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} data-h={i < 3 ? "" : undefined} />
        ))}
      </span>
    );
  if (kind === "records")
    return (
      <span className={s.artRecords}>
        {[0, 1, 2].map((i) => (
          <span key={i}>
            <i />
            <b />
          </span>
        ))}
      </span>
    );
  if (kind === "files")
    return (
      <span className={s.artFiles}>
        {[0, 1, 2].map((i) => (
          <Icon key={i} name="file" />
        ))}
      </span>
    );
  return (
    <span className={s.artEvents}>
      <span className={k.mono}>POST</span>
      <i />
      <span className={k.mono}>200</span>
    </span>
  );
}

const fig2 = (
  <Board key="f2" w={920} h={540} label="Illustration: four connection categories (databases, SaaS tools, cloud storage, and APIs and webhooks), and the three things to discuss in a demo: source, destination and access requirements.">
    {CATS.map(([icon, name, line, art], i) => (
      <At key={name} x={40 + (i % 2) * 430} y={36 + Math.floor(i / 2) * 226} w={410} h={206} className={s.cat}>
        <span className={`${k.lit} ${s.catLit}`} data-lit={4} style={v({ "--i": i, "--slot": "1.6s" })} />
        <span className={s.catIcon}>
          <Icon name={icon} />
        </span>
        <b>{name}</b>
        <small>{line}</small>
        <CatArt kind={art} />
      </At>
    ))}
    <At x={40} y={492} w={840} className={c.discuss}>
      <span>Discuss in a demo</span>
      <Chip icon="pin">Source</Chip>
      <Chip icon="target">Destination</Chip>
      <Chip icon="key">Access requirements</Chip>
    </At>
  </Board>
);

// 4. Keep the process moving after setup.
const fig3 = (
  <Board key="f3" w={1720} h={520} label="Illustration: a schedule starts the integration workflow every Monday at 07:00, and monitoring shows its live status, run history and alerts.">
    <Wires
      w={1720}
      h={520}
      lines={[
        { d: curve(400, 260, 500, 260), tone: "accent", dur: 1.4 },
        { d: curve(1220, 260, 1320, 260), tone: "accent", dur: 1.4, delay: 0.7 },
        { d: curve(664, 260, 704, 260), tone: "accent", packets: 0 },
        { d: curve(840, 260, 880, 260), tone: "accent", packets: 0 },
        { d: curve(1016, 260, 1056, 260), tone: "accent", packets: 0 },
      ]}
    />
    <Tag x={450} y={222} center tone="dim">
      Starts the run
    </Tag>
    <Tag x={1270} y={222} center tone="dim">
      Reports status
    </Tag>

    <Panel x={40} y={70} w={360} h={380} icon="calendar" title="Schedule" chip="On" tone="ok">
      <i className={k.portOut} />
      <div className={c.rule}>
        <Icon name="clock" />
        <span>
          <b>Every Monday</b>
          <small>at 07:00</small>
        </span>
      </div>
      <div className={c.setting}>
        <span>Starts automatically</span>
        <Toggle />
      </div>
      <p className={c.small}>Next runs</p>
      <ul className={c.next}>
        {["Mon 14 Dec", "Mon 21 Dec", "Mon 28 Dec"].map((d) => (
          <li key={d}>
            <span>{d}</span>
            <span className={k.mono}>07:00</span>
          </li>
        ))}
      </ul>
    </Panel>

    <Group x={500} y={150} w={720} h={220} kind="nest" label="Integration workflow" icon="canvas" />
    <Tile x={528} y={198} w={136} icon="extract" name="Extract" sub="Pull the rows" lit={[0, 4, 1]} />
    <Tile x={704} y={198} w={136} icon="transform" name="Transform" sub="Clean and shape" lit={[1, 4, 1]} />
    <Tile x={880} y={198} w={136} icon="integrate" name="Integrate" sub="Join the sources" lit={[2, 4, 1]} />
    <Tile x={1056} y={198} w={136} icon="report" name="Deliver" sub="Weekly report" lit={[3, 4, 1]} />

    <Panel x={1320} y={70} w={360} h={380} icon="pulse" title="Monitoring" chip="Live" tone="ok">
      <i className={k.portIn} />
      <div className={c.status}>
        <Dot tone="ok" />
        <span>
          <b>Last run succeeded</b>
          <small>Mon 7 Dec · 07:04</small>
        </span>
      </div>
      <p className={c.small}>Run history</p>
      <Bars values={[52, 58, 50, 56, 61, 54, 57, 88, 55, 53, 59, 56]} tones={{ 7: "warn" }} h={84} gap={6} />
      <div className={c.setting}>
        <span>
          <Icon name="bell" /> Failure and slow-run alerts
        </span>
        <Toggle />
      </div>
    </Panel>
  </Board>
);

// 5. Show us the handoff that takes too much work.
const BRIEF: [IconName, string, string][] = [
  ["db", "Where the data comes from", "Two exports and a shared spreadsheet"],
  ["transform", "How it changes", "Merged, cleaned and checked by hand"],
  ["users", "Who needs the result", "Operations leads, every Monday"],
];

const fig4 = (
  <Board key="f4" w={920} h={600} label="Illustration: a demo brief for a manual data handoff, noting where the data comes from, how it changes and who needs the result.">
    <Paper x={150} y={40} w={620} h={516} rot={-2} stack>
      <div className={c.briefTop}>
        <span>Demo brief</span>
        <span className={c.briefTag}>Manual handoff</span>
      </div>
      <p className={c.briefTitle}>Weekly sales handoff</p>
      <ul className={c.brief}>
        {BRIEF.map(([icon, q, a], i) => (
          <li key={q}>
            <span className={c.briefIcon}>
              <Icon name={icon} />
            </span>
            <span>
              <b>{q}</b>
              <span className={c.answer} style={v({ "--i": i })}>
                {a}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className={c.briefFoot}>
        Bring this to your demo <Icon name="arrow" />
      </p>
    </Paper>
  </Board>
);

export const diFigs = [fig0, fig1, fig2, fig3, fig4] as const;
