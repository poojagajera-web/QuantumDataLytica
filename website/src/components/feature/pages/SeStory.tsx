import { dataStays } from "@/content/securityStory";
import { Chip, Tag, Wires } from "../Kit";
import { Icon, type IconName } from "../icons";
import { at, Body, k as sk, Stage, Title, vars } from "../StoryKit";
import s from "./SeStory.module.scss";

/**
 * Security & Compliance, its own sections (user, 2026-12-11: sections 3 and 4 hidden, and a section
 * added: your data is not stored in QuantumDataLytica). The words are draft copy on the user's own
 * statement; the labels inside the drawing are illustrative. Finished by default; with motion the
 * packets run (the kit's own loop). No client JS.
 *   Data stays yours: three zones side by side. Your source system keeps its rows; QuantumDataLytica
 *   runs the workflow (extract, prepare, deliver) and its storage tray stays empty; your destination
 *   receives the result. Encrypted in transit on both wires.
 */

const ROWS = [92, 74, 86, 60, 80, 68];
const STEPS: [IconName, string][] = [
  ["extract", "Extract"],
  ["transform", "Prepare"],
  ["arrow", "Deliver"],
];
const REGIONS: [string, number][] = [
  ["North", 72],
  ["South", 54],
  ["East", 88],
  ["West", 63],
  ["Coast", 80],
];

function Zone({ x, w, icon, title, sub, qdl }: { x: number; w: number; icon: IconName; title: string; sub: string; qdl?: boolean }) {
  return (
    <>
      <div className={`${sk.at} ${s.zone}`} data-qdl={qdl ? "" : undefined} style={at(x, 36, w, 468)} />
      <div className={`${sk.at} ${s.zoneHead}`} style={at(x + 28, 62, w - 56)}>
        <span className={s.zoneIcon}>
          <Icon name={icon} />
        </span>
        <span>
          <b>{title}</b>
          <small>{sub}</small>
        </span>
      </div>
    </>
  );
}

function Card({ x, w, icon, name, sub }: { x: number; w: number; icon: IconName; name: string; sub: string }) {
  return (
    <div className={`${sk.at} ${s.card}`} style={at(x, 132, w, 76)}>
      <span className={s.cardIcon}>
        <Icon name={icon} />
      </span>
      <span>
        <b>{name}</b>
        <small>{sub}</small>
      </span>
    </div>
  );
}

export function SeDataStays() {
  const sec = dataStays;
  return (
    <section className={`${sk.section} ${s.stays}`} data-header="dark">
      <div className="container">
        <div className={sk.head}>
          <Title sec={sec} />
          <div className={sk.headBody}>
            <Body sec={sec} />
          </div>
        </div>
        <Stage w={1728} h={540} className={s.board} io="top 80%" label={sec.label}>
          <Zone x={36} w={460} icon="db" title="Your systems" sub="Where your data lives" />
          <Zone x={556} w={616} icon="cloud" title="QuantumDataLytica" sub="Runs the workflow" qdl />
          <Zone x={1232} w={460} icon="db" title="Your systems" sub="Where the result goes" />

          <Wires
            w={1728}
            h={540}
            lines={[
              { d: "M468 170H584", tone: "ok", lock: true, dur: 2.4 },
              { d: "M1144 170H1260", tone: "ok", lock: true, dur: 2.4, delay: 1.2 },
            ]}
          />
          <Tag x={526} y={122} center icon="lock" tone="ok">
            In transit
          </Tag>
          <Tag x={1202} y={122} center icon="lock" tone="ok">
            In transit
          </Tag>

          {/* Your source: the rows stay here. */}
          <Card x={64} w={404} icon="db" name="Bookings system" sub="Source" />
          <div className={`${sk.at} ${s.sheet}`} style={at(64, 232, 404, 244)}>
            <span className={s.blockHead}>
              <b>Bookings</b>
              <Chip tone="ok" icon="check">
                Stays here
              </Chip>
            </span>
            <span className={s.rows}>
              {ROWS.map((w, i) => (
                <i key={i} style={{ width: `${w}%` }} />
              ))}
            </span>
            <span className={s.blockFoot}>1,248 rows</span>
          </div>

          {/* QuantumDataLytica: the workflow runs; its storage stays empty. */}
          <div className={`${sk.at} ${s.flow}`} style={at(584, 120, 560, 100)}>
            {STEPS.map(([icon, name], i) => (
              <span key={name} className={s.step} style={vars({ "--i": i })}>
                <Icon name={icon} />
                {name}
              </span>
            ))}
          </div>
          <div className={`${sk.at} ${s.tray}`} style={at(584, 232, 560, 244)}>
            <span className={s.blockHead}>
              <b>Stored in QuantumDataLytica</b>
              <Chip tone="ok" icon="shield">
                No copy kept
              </Chip>
            </span>
            <span className={s.zero}>
              0<small>rows of your data</small>
            </span>
            <span className={s.empty} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>

          {/* Your destination: the result arrives. */}
          <Card x={1260} w={404} icon="report" name="Finance dashboard" sub="Destination" />
          <div className={`${sk.at} ${s.sheet}`} style={at(1260, 232, 404, 244)}>
            <span className={s.blockHead}>
              <b>Revenue by region</b>
              <Chip tone="ok" icon="check">
                Delivered
              </Chip>
            </span>
            <span className={s.chart}>
              {REGIONS.map(([name, h]) => (
                <span key={name}>
                  <i style={{ height: `${h}%` }} />
                  <small>{name}</small>
                </span>
              ))}
            </span>
          </div>
        </Stage>
      </div>
    </section>
  );
}
