import { FeatureWindow } from "../Window";
import { At, Avatar, Board, Checks, Chip, Icon, Mini, Node, Panel, Paper, Tag, v, vcurve, Wires, type Tone } from "../Kit";
import type { IconName } from "../icons";
import c from "./Common.module.scss";
import s from "./Security.module.scss";

// Security & Compliance: the opening scene and the five section figures. All illustrative: the
// page claims only the four confirmed controls (encryption in transit and at rest, role-based
// access, audit trails), never a protocol or a certification.

/** Data the workflow keeps: each set sealed, its contents unreadable. */
const STORE: [IconName, string, string][] = [
  ["table", "Bookings table", "7f3a 91c2 e04b 5d8e"],
  ["file", "Rates export", "c41d 08ab 73fe 2a90"],
  ["sheet", "Region summary", "e9b2 6c17 d03a 84f5"],
];

function Store() {
  return (
    <div className={s.store}>
      {STORE.map(([icon, name, cipher], i) => (
        <span key={name} className={s.ds} style={v({ "--i": i })}>
          <span className={s.dsHead}>
            <Icon name={icon} />
            <b>{name}</b>
            <Icon name="lock" />
          </span>
          <span className={s.cipher}>{cipher}</span>
        </span>
      ))}
    </div>
  );
}

type Role = [initials: string, role: string, tone: Tone];
const BUILDER: Role = ["BU", "Builder", "accent"];
const OPERATOR: Role = ["OP", "Operator", "ok"];
const REVIEWER: Role = ["RV", "Reviewer", "warn"];
const ADMIN: Role = ["AD", "Admin", "dim"];

const AUDIT: [time: string, who: string, what: string][] = [
  ["09:12", "Builder", "edited Prepare data"],
  ["09:30", "Schedule", "started a run"],
  ["10:05", "Admin", "changed a role"],
  ["11:20", "Reviewer", "viewed run history"],
  ["14:02", "Operator", "paused a schedule"],
];

export const seScene = (
  <FeatureWindow
    kind="Security"
    name="Weekly revenue report"
    status="Controls on"
    label="Illustration: data moves from a source system through a workflow step to a report, encrypted in transit; the data the workflow stores is encrypted at rest; roles set what each person can do; and an audit trail records activity."
  >
    <Wires
      w={1440}
      h={440}
      lines={[
        { d: "M240 78H370", tone: "ok", lock: true, dur: 2.4 },
        { d: "M580 78H710", tone: "ok", lock: true, dur: 2.4, delay: 1.2 },
        { d: vcurve(475, 116, 475, 230), tone: "ok", lock: true, dur: 2, delay: 0.6 },
      ]}
    />
    <Node x={30} y={40} w={210} icon="db" name="Bookings system" sub="Source" />
    <Node x={370} y={40} w={210} icon="transform" name="Prepare data" sub="Workflow step" hl />
    <Node x={710} y={40} w={210} icon="report" name="Revenue report" sub="Destination" />
    <Tag x={305} y={46} center icon="lock" tone="ok">
      In transit
    </Tag>
    <Tag x={645} y={46} center icon="lock" tone="ok">
      In transit
    </Tag>
    <At x={30} y={230} w={890} h={190} className={s.vault}>
      <span className={s.vaultHead}>
        <span className={s.vaultIcon}>
          <Icon name="lock" />
        </span>
        <b>Stored by the workflow</b>
        <Chip tone="ok" icon="shield">
          Encrypted at rest
        </Chip>
      </span>
      <Store />
    </At>
    <Panel x={960} y={0} w={450} h={206} icon="users" title="Roles" chip="Role-based access">
      <ul className={s.roles}>
        {(
          [
            [BUILDER, ["Build", "Run"]],
            [OPERATOR, ["Run", "Schedule"]],
            [REVIEWER, ["View history"]],
          ] as [Role, string[]][]
        ).map(([[ini, role, tone], perms]) => (
          <li key={role}>
            <Avatar initials={ini} tone={tone} />
            <b>{role}</b>
            <span>
              {perms.map((p) => (
                <i key={p}>{p}</i>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
    <Panel x={960} y={226} w={450} h={212} icon="history" title="Audit trail" chip="Recorded" tone="ok">
      <div className={s.ticker}>
        <ul>
          {[...AUDIT, ...AUDIT].map(([time, who, what], i) => (
            <li key={i}>
              <span className={s.mono}>{time}</span>
              <b>{who}</b>
              <span>{what}</span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  </FeatureWindow>
);

// 1. Protect information while it moves and rests.
const fig0 = (
  <Board key="f0" w={920} h={500} label="Illustration: data encrypted in transit as it moves from a source system through your workflow to its destination, and encrypted at rest where the workflow stores it; the review also covers the connected source, the destination and the people involved.">
    <Panel x={30} y={30} w={860} h={176} icon="arrow" title="While it moves" chip="Encrypted in transit" tone="ok" />
    <Wires
      w={920}
      h={500}
      lines={[
        { d: "M240 150H370", tone: "ok", lock: true, dur: 2.2 },
        { d: "M550 150H680", tone: "ok", lock: true, dur: 2.2, delay: 1.1 },
      ]}
    />
    <Mini x={60} y={126} w={180} icon="db" name="Source system" />
    <Mini x={370} y={126} w={180} icon="canvas" name="Your workflow" hl />
    <Mini x={680} y={126} w={180} icon="report" name="Destination" />
    <Panel x={30} y={226} w={860} h={196} icon="lock" title="While it rests" chip="Encrypted at rest" tone="ok">
      <Store />
    </Panel>
    <At x={30} y={446} w={860} className={s.review}>
      <span>Also review</span>
      <Chip icon="db" tone="dim">
        The connected source
      </Chip>
      <Chip icon="report" tone="dim">
        The destination
      </Chip>
      <Chip icon="users" tone="dim">
        The people involved
      </Chip>
    </At>
  </Board>
);

// 2. Give each person the access their work needs.
const PERMS = ["Build workflows", "Run & schedule", "View history", "Manage access"];
const MATRIX: [Role, boolean[]][] = [
  [BUILDER, [true, true, true, false]],
  [OPERATOR, [false, true, true, false]],
  [REVIEWER, [false, false, true, false]],
  [ADMIN, [false, false, true, true]],
];

const fig1 = (
  <Board key="f1" w={920} h={540} label="Illustration: a role model for one workflow. Builders build, run and view history; operators run, schedule and view history; reviewers view history; an admin manages access. A finance analyst is assigned the reviewer role around their responsibility.">
    <Panel x={30} y={30} w={860} h={372} icon="users" title="Roles · Weekly revenue report" chip="4 roles">
      <div className={s.matrix}>
        <div className={s.mHead}>
          <span>Role</span>
          {PERMS.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
        {MATRIX.map(([[ini, role, tone], cells], r) => (
          <div key={role} className={s.mRow} style={v({ "--i": r })}>
            <span className={s.who}>
              <Avatar initials={ini} tone={tone} />
              {role}
            </span>
            {cells.map((on, i) => (
              <span key={PERMS[i]} className={s.cell} data-on={on ? "" : undefined}>
                <Icon name={on ? "check" : "x"} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </Panel>
    <At x={30} y={424} w={860} h={88} className={s.assign}>
      <span className={s.assignLabel}>Assign by responsibility</span>
      <span className={s.person}>
        <Avatar initials="FA" tone="ok" />
        <span>
          <b>Finance analyst</b>
          <small>Reads the weekly report</small>
        </span>
      </span>
      <Icon name="arrow" />
      <span className={s.select}>
        <Avatar initials="RV" tone="warn" />
        Reviewer
      </span>
    </At>
  </Board>
);

// 3. Keep activity reviewable.
const LOG: [time: string, who: string, what: string, item: string][] = [
  ["Mon 14:02", "Operator", "Paused a schedule", "Supplier file import"],
  ["Mon 11:20", "Reviewer", "Viewed run history", "Weekly revenue report"],
  ["Mon 10:05", "Admin", "Changed a role", "Finance analyst"],
  ["Mon 09:30", "Schedule", "Started a run", "Weekly revenue report"],
  ["Mon 09:12", "Builder", "Edited a step", "Prepare data"],
];

const fig2 = (
  <Board key="f2" w={920} h={540} label="Illustration: an audit trail of recorded platform activity (a paused schedule, viewed history, a changed role, a started run, an edited step), beside monitoring, which shows operational status and history. A security review decides which audit records the organization needs.">
    <Panel x={30} y={30} w={860} h={330} icon="history" title="Audit trail" chip="Recorded activity" tone="ok">
      <div className={s.log}>
        <div className={s.lHead}>
          <span>Time</span>
          <span>Who</span>
          <span>Activity</span>
          <span>Item</span>
        </div>
        {LOG.map(([time, who, what, item], i) => (
          <div key={time} className={s.lRow} data-new={i === 0 ? "" : undefined}>
            <span className={s.mono}>{time}</span>
            <span className={s.tagWho}>{who}</span>
            <span>{what}</span>
            <span className={s.item}>{item}</span>
          </div>
        ))}
      </div>
    </Panel>
    {(
      [
        ["pulse", "Monitoring", "Operational status and history", "Did the run finish as expected?", false],
        ["history", "Audit trail", "Recorded platform activity", "Which records does your review need?", true],
      ] as [IconName, string, string, string, boolean][]
    ).map(([icon, name, what, q, hl], i) => (
      <At key={name} x={30 + i * 440} y={384} w={420} h={124} className={hl ? `${s.mcard} ${s.hl}` : s.mcard}>
        <span className={s.mcardHead}>
          <span className={s.mcardIcon}>
            <Icon name={icon} />
          </span>
          <b>{name}</b>
        </span>
        <p>{what}</p>
        <small>
          <Icon name="search" />
          {q}
        </small>
      </At>
    ))}
  </Board>
);

// 4. Map the complete data path.
const COLS = [
  { x: 290, icon: "db" as IconName, name: "Bookings system", sub: "Source" },
  { x: 760, icon: "canvas" as IconName, name: "Weekly revenue workflow", sub: "Preparation" },
  { x: 1230, icon: "report" as IconName, name: "Finance dashboard", sub: "Destination" },
];

const ROWS: [IconName, string, [IconName, string][][]][] = [
  [
    "app",
    "Systems",
    [
      [
        ["db", "Property system"],
        ["app", "Booking engine"],
      ],
      [["canvas", "QuantumDataLytica"]],
      [
        ["report", "BI dashboard"],
        ["cloud", "Shared drive"],
      ],
    ],
  ],
  [
    "table",
    "Data categories",
    [
      [
        ["user", "Guest records"],
        ["table", "Booking amounts"],
      ],
      [["table", "Joined bookings"]],
      [["trend", "Revenue by region"]],
    ],
  ],
  [
    "users",
    "People responsible",
    [[["user", "Reservations lead"]], [["user", "Data analyst"]], [["user", "Finance manager"]]],
  ],
];

const fig3 = (
  <Board key="f3" w={1720} h={510} label="Illustration: a data path mapped from its source through preparation to its destination, listing at each stage the systems involved, the data categories and the people responsible.">
    <Wires
      w={1720}
      h={510}
      lines={[
        ...COLS.map((col) => ({ d: `M${col.x + 210} 116V478`, tone: "dim" as const, dashed: true, packets: 0 })),
        { d: "M650 78H820", tone: "ok" as const, lock: true, dur: 2.4 },
        { d: "M1120 78H1290", tone: "ok" as const, lock: true, dur: 2.4, delay: 1.2 },
      ]}
    />
    {COLS.map((col) => (
      <Node key={col.name} x={col.x + 60} y={40} w={300} icon={col.icon} name={col.name} sub={col.sub} />
    ))}
    {ROWS.map(([icon, name, cells], r) => (
      <span key={name}>
        <At x={30} y={150 + r * 112} w={1660} h={96} className={s.band}>
          <span className={s.bandName}>
            <Icon name={icon} />
            {name}
          </span>
        </At>
        {cells.map((chips, i) => (
          <At key={i} x={COLS[i].x} y={150 + r * 112} w={420} h={96} className={s.cellRow}>
            {chips.map(([ci, label]) => (
              <span key={label} className={s.cellChip}>
                <Icon name={ci} />
                {label}
              </span>
            ))}
          </At>
        ))}
      </span>
    ))}
  </Board>
);

// 5. Bring your requirements to the review.
const fig4 = (
  <Board key="f4" w={920} h={560} label="Illustration: a security review pack (your security questionnaire, the intended use case, the data flow and systems, your access requirements) beside the order of decisions: the demo establishes the workflow, your security review establishes whether the setup meets your requirements, then you decide on deployment.">
    <Paper x={50} y={92} w={500} h={384} rot={-1.5} stack>
      <div className={c.briefTop}>
        <span>Security review pack</span>
        <span className={c.briefTag}>Before deployment</span>
      </div>
      <p className={c.briefTitle}>Bring to the review</p>
      <Checks light period={8} items={["Your security questionnaire", "The intended use case", "The data flow and systems", "Your access requirements"]} />
      <p className={c.briefFoot}>
        Ask for evidence relevant to your organization <Icon name="arrow" />
      </p>
    </Paper>
    <Wires
      w={920}
      h={560}
      lines={[
        { d: "M745 222V282", tone: "accent", dur: 1.4 },
        { d: "M745 434V478", tone: "ok", dur: 1.4, delay: 0.7 },
      ]}
    />
    <At x={600} y={80} w={290} h={142} className={s.step}>
      <span className={s.stepIcon}>
        <Icon name="play" />
      </span>
      <b>The demo</b>
      <p>Establishes the workflow</p>
    </At>
    <At x={600} y={282} w={290} h={152} className={`${s.step} ${s.hl}`}>
      <span className={s.stepIcon} data-tone="ok">
        <Icon name="shield" />
      </span>
      <b>Your security review</b>
      <p>Establishes whether the setup meets your requirements</p>
    </At>
    <Tag x={745} y={496} center tone="ok" icon="flag">
      Then decide on deployment
    </Tag>
  </Board>
);

export const seFigs = [fig0, fig1, fig2, fig3, fig4] as const;
