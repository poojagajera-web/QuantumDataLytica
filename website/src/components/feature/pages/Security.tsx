import { FeatureWindow } from "../Window";
import { At, Avatar, Board, Chip, Icon, Node, Panel, Tag, v, vcurve, Wires, type Tone } from "../Kit";
import type { IconName } from "../icons";
import s from "./Security.module.scss";

// Security & Compliance: the opening scene and the first section's figure (the second section is
// SeStory's). All illustrative: the page claims only the four confirmed controls (encryption in
// transit and at rest, role-based access, audit trails), never a protocol or a certification.

/**
 * What QuantumDataLytica keeps: each set sealed, its contents unreadable. (Until 2026-12-31 these were
 * a bookings table, a rates export and a region summary, which contradicted the page's second section:
 * customer data is not stored; user, 2026-12-11.)
 */
const STORE: [IconName, string, string][] = [
  ["machine", "Workflow settings", "7f3a 91c2 e04b 5d8e"],
  ["calendar", "Schedules", "c41d 08ab 73fe 2a90"],
  ["history", "Run history", "e9b2 6c17 d03a 84f5"],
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
    label="Illustration: data moves from a source system through a workflow step to a report, encrypted in transit; the workflow settings, schedules and run history that QuantumDataLytica keeps are encrypted at rest; roles set what each person can do; and an audit trail records activity."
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
        <b>Kept by QuantumDataLytica</b>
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

// Give each person the access their work needs.
const PERMS = ["Build workflows", "Run & schedule", "View history", "Manage access"];
const MATRIX: [Role, boolean[]][] = [
  [BUILDER, [true, true, true, false]],
  [OPERATOR, [false, true, true, false]],
  [REVIEWER, [false, false, true, false]],
  [ADMIN, [false, false, true, true]],
];

const fig0 = (
  <Board key="f0" w={920} h={540} label="Illustration: a role model for one workflow. Builders build, run and view history; operators run, schedule and view history; reviewers view history; an admin manages access. A finance analyst is assigned the reviewer role around their responsibility.">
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

export const seFigs = [fig0] as const;
