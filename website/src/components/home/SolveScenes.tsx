import type { CSSProperties, JSX } from "react";
import type { home } from "@/content/home";
import c from "./SolveScenes.module.scss";

export type SolveKey = (typeof home.solve.cards)[number]["key"];

// A loop's place in its cycle: a negative delay starts it that far in, so loops that share a
// length stay in step from the first frame (no wait showing the finished frame first).
const at = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

// A green tick, drawn from (x, y) at the left of its short stroke.
const tick = (x: number, y: number) => `M${x} ${y}l2.2 2.2 4.3-4.6`;

// A database: its top, its side and one band, centred on (x, y).
const db = (x: number, y: number) =>
  `M${x - 6} ${y - 6.5}c0-1.4 2.7-2.5 6-2.5s6 1.1 6 2.5-2.7 2.5-6 2.5-6-1.1-6-2.5Zm0 0v13c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-13M${x - 6} ${y}c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5`;

// A storage bucket, centred on (x, y).
const bucket = (x: number, y: number) =>
  `M${x - 6.5} ${y - 6.5}h13l-1.6 13a1.5 1.5 0 0 1-1.5 1.3h-6.8a1.5 1.5 0 0 1-1.5-1.3zM${x - 6.5} ${y - 6.5}c0 1.2 2.9 2 6.5 2s6.5-.8 6.5-2-2.9-2-6.5-2-6.5.8-6.5 2`;

// A person, centred on (x, y).
const person = (x: number, y: number) => `M${x - 2.6} ${y - 2.4}a2.6 2.6 0 1 0 5.2 0 2.6 2.6 0 1 0-5.2 0M${x - 5} ${y + 6}a5 4.4 0 0 1 10 0`;

/** ETL & ELT pipelines: rows leave MySQL, go through a transform, and land in storage. */
function Etl() {
  return (
    <>
      <path className={c.wire} d="M86 52H133M167 52H214" />
      <rect className={`${c.pk} ${c.raw}`} x="88" y="50" width="8" height="4" rx="2" style={at(0)} />
      <rect className={`${c.pk} ${c.raw}`} x="88" y="50" width="8" height="4" rx="2" style={at(-1.2)} />
      <rect className={`${c.pk} ${c.out}`} x="169" y="50" width="8" height="4" rx="2" style={at(-0.6)} />
      <rect className={`${c.pk} ${c.out}`} x="169" y="50" width="8" height="4" rx="2" style={at(-1.8)} />

      <rect className={c.chip} x="12" y="34" width="74" height="36" rx="9" />
      <path className={c.glyph} d={db(28, 52)} />
      <text className={c.lbl} x="40" y="55.4">
        MySQL
      </text>

      <circle className={c.ring} cx="150" cy="52" r="17" />
      <circle className={c.node} cx="150" cy="52" r="17" />
      <path className={c.glyph} d="M142 45.5h16l-5.8 6.8v5.7l-4.4 2v-7.7z" />

      <rect className={c.chip} x="214" y="34" width="74" height="36" rx="9" />
      <path className={c.glyph} d={bucket(230, 52)} />
      <text className={c.lbl} x="242" y="55.4">
        AWS S3
      </text>

      <text className={c.cap} x="49" y="90" textAnchor="middle">
        EXTRACT
      </text>
      <text className={c.cap} x="150" y="90" textAnchor="middle">
        TRANSFORM
      </text>
      <text className={c.cap} x="251" y="90" textAnchor="middle">
        LOAD
      </text>
    </>
  );
}

/** Data integration: two systems, records running both ways, kept in sync. */
function Integration() {
  return (
    <>
      <path className={c.wire} d="M94 46H206M94 58H206" />
      {[0, -0.8, -1.6].map((d) => (
        <circle key={`r${d}`} className={`${c.dot} ${c.toRight}`} cx="96" cy="46" r="2.2" style={at(d)} />
      ))}
      {[-0.4, -1.2, -2].map((d) => (
        <circle key={`l${d}`} className={`${c.dot} ${c.toLeft}`} cx="204" cy="58" r="2.2" style={at(d)} />
      ))}

      <rect className={c.chip} x="10" y="34" width="84" height="36" rx="9" />
      <path className={c.glyph} d="M20.5 57h10.5a3.6 3.6 0 0 0 .3-7.2 5.2 5.2 0 0 0-10-1.3 3.8 3.8 0 0 0-.8 8.5Z" />
      <text className={c.lbl} x="38" y="55.4">
        Salesforce
      </text>

      <rect className={c.chip} x="206" y="34" width="84" height="36" rx="9" />
      <circle className={c.glyph} cx="219" cy="52" r="3.2" />
      <path className={c.glyph} d="M219 45.2v3M219 55.8v3M212.2 52h3M222.8 52h3" />
      <text className={c.lbl} x="231" y="55.4">
        HubSpot
      </text>

      <circle className={c.node} cx="150" cy="52" r="15" />
      <g className={c.spin}>
        <path className={c.glyph} d="M143.6 50a6.8 6.8 0 0 1 11.6-3.6M156.4 54a6.8 6.8 0 0 1-11.6 3.6M155.6 43.6v3.2h-3.2M144.4 60.4v-3.2h3.2" />
      </g>

      <rect className={c.chip} x="116" y="78" width="68" height="18" rx="9" />
      <text className={`${c.small} ${c.accent} ${c.syncBusy}`} x="150" y="90.2" textAnchor="middle">
        Syncing
      </text>
      <g className={c.syncDone}>
        <path className={c.okLine} d={tick(131.5, 87)} />
        <text className={`${c.small} ${c.okText}`} x="141" y="90.2">
          Synced
        </text>
      </g>
    </>
  );
}

/** Data transformation & quality: a scan passes the rows, each comes out clean and checked. */
function Quality() {
  const rows = [
    { y: 29.3, raw: "jOHN doE ", clean: "John Doe", field: "NAME" },
    { y: 60, raw: "ANA@MAIL.COM", clean: "ana@mail.com", field: "EMAIL" },
    { y: 90.7, raw: "03/01/24", clean: "2024-03-01", field: "DATE" },
  ];
  return (
    <>
      <defs>
        <linearGradient id="sv-q-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgb(92 146 255)" stopOpacity="0" />
          <stop offset="1" stopColor="rgb(92 146 255)" stopOpacity="0.32" />
        </linearGradient>
      </defs>
      <rect className={c.panel} x="12" y="14" width="190" height="92" rx="10" />
      <path className={c.rule} d="M12 44.7H202M12 75.3H202" />
      {rows.map((row, i) => (
        <g key={row.field} style={at(i === 0 ? 0 : -6 + i * 0.72)}>
          <text className={`${c.lbl} ${c.rawText}`} x="24" y={row.y + 3.3}>
            {row.raw}
          </text>
          <text className={`${c.lbl} ${c.cleanText}`} x="24" y={row.y + 3.3}>
            {row.clean}
          </text>
          <text className={c.cap} x="124" y={row.y + 2.5}>
            {row.field}
          </text>
          <g className={c.check}>
            <circle className={c.okDisc} cx="186" cy={row.y} r="6" />
            <path className={c.okLine} d={tick(183, row.y)} />
          </g>
        </g>
      ))}
      <g className={c.qScan}>
        <rect x="12" y="4" width="190" height="10" fill="url(#sv-q-glow)" />
        <rect className={c.beam} x="12" y="13.2" width="190" height="1.6" rx="0.8" />
      </g>

      <circle className={c.track} cx="252" cy="54" r="22" />
      <circle className={c.qRing} cx="252" cy="54" r="22" transform="rotate(-90 252 54)" />
      <text className={`${c.big} ${c.dimText} ${c.qBefore}`} x="252" y="58" textAnchor="middle">
        62%
      </text>
      <text className={`${c.big} ${c.qAfter}`} x="252" y="58" textAnchor="middle">
        100%
      </text>
      <text className={c.cap} x="252" y="96" textAnchor="middle">
        QUALITY
      </text>
    </>
  );
}

/** Reporting automation: the day's sales chart builds, then goes out on schedule (the card's example:
 * point-of-sale reports, emailed). */
function Reporting() {
  const bars = [
    { x: 28, h: 20 },
    { x: 49, h: 34 },
    { x: 70, h: 27 },
    { x: 91, h: 46 },
    { x: 112, h: 39 },
  ];
  return (
    <>
      <rect className={c.panel} x="12" y="14" width="132" height="92" rx="10" />
      <text className={c.lbl} x="24" y="31">
        Daily sales
      </text>
      <path className={c.rule} d="M24 52H132M24 73H132" />
      <path className={c.wire} d="M24 94.5H132" />
      {bars.map((b, i) => (
        <rect
          key={b.x}
          className={`${c.bar} ${i === bars.length - 1 ? c.barTop : ""}`}
          x={b.x}
          y={94 - b.h}
          width="13"
          height={b.h}
          rx="2.5"
          style={at(i === 0 ? 0 : -6 + i * 0.12)}
        />
      ))}

      <rect className={c.chip} x="158" y="18" width="80" height="22" rx="11" />
      <circle className={c.glyph} cx="170" cy="29" r="5" />
      <path className={c.glyph} d="M170 26.4V29l1.8 1.2" />
      <text className={c.small} x="179" y="32.2">
        Daily 9:00
      </text>
      <g className={c.sent}>
        <rect className={c.okPill} x="242" y="18" width="52" height="22" rx="11" />
        <path className={c.okLine} d={tick(252, 29.2)} />
        <text className={`${c.small} ${c.okText}`} x="262" y="32.2">
          Sent
        </text>
      </g>

      <path className={`${c.wire} ${c.dash}`} d="M148 82H192" />
      <g transform="translate(146 77.5)">
        <path className={c.plane} d="M0 0l11 4.5L0 9l2.2-4.5z" />
      </g>
      {[206, 232, 258].map((x, i) => (
        <g key={x}>
          <circle className={c.chip} cx={x} cy="82" r="10" />
          <circle className={`${c.chipLit} ${c.reach}`} cx={x} cy="82" r="10" style={at(i === 0 ? 0 : -6 + i * 0.3)} />
          <path className={c.glyphSoft} d={person(x, 82)} />
        </g>
      ))}
    </>
  );
}

/** Document & file processing: a page is read and its fields come out as data. */
function Documents() {
  const fields = [
    { y: 16, from: 37.5, name: "INVOICE NO.", value: "#1042" },
    { y: 48, from: 55.5, name: "DATE", value: "Mar 12" },
    { y: 80, from: 76.5, name: "TOTAL", value: "$1,280" },
  ];
  const lines = [
    { y: 36, w: 34 },
    { y: 45, w: 26 },
    { y: 54, w: 36 },
    { y: 66, w: 30 },
    { y: 75, w: 22 },
    { y: 84, w: 32 },
  ];
  return (
    <>
      <defs>
        <linearGradient id="sv-d-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgb(92 146 255)" stopOpacity="0" />
          <stop offset="1" stopColor="rgb(92 146 255)" stopOpacity="0.34" />
        </linearGradient>
      </defs>
      <path className={c.panel} d="M22 14h42l14 14v78H22z" />
      <path className={c.wire} d="M64 14v14h14" />
      <rect className={c.ink} x="32" y="22" width="18" height="5" rx="1.5" />
      {lines.map((l) => (
        <rect key={l.y} className={c.faint} x="32" y={l.y} width={l.w} height="3" rx="1.5" />
      ))}
      <g className={c.dScan}>
        <rect x="16" y="2" width="68" height="10" fill="url(#sv-d-glow)" />
        <rect className={c.beam} x="16" y="11.2" width="68" height="1.6" rx="0.8" />
      </g>

      {fields.map((f, i) => (
        <g key={f.name} className={c.field} style={at(i === 0 ? 0 : -6 + i * 0.63)}>
          <path className={c.link} d={`M80 ${f.from}C98 ${f.from} 98 ${f.y + 12} 116 ${f.y + 12}`} />
          <rect className={c.chipLit} x="116" y={f.y} width="172" height="24" rx="8" />
          <text className={c.cap} x="126" y={f.y + 14.5}>
            {f.name}
          </text>
          <text className={c.lbl} x="278" y={f.y + 15.3} textAnchor="end">
            {f.value}
          </text>
        </g>
      ))}
    </>
  );
}

/** AI-powered workflows: a message goes through a model and comes out labelled. */
function Ai() {
  const tags = [
    { y: 19, label: "Billing", ok: false },
    { y: 42, label: "High priority", ok: false },
    { y: 65, label: "Positive", ok: true },
  ];
  return (
    <>
      <rect className={c.panel} x="12" y="32" width="84" height="40" rx="10" />
      <rect className={c.faint} x="22" y="42" width="60" height="3.5" rx="1.75" />
      <rect className={c.faint} x="22" y="50" width="46" height="3.5" rx="1.75" />
      <rect className={c.faint} x="22" y="58" width="54" height="3.5" rx="1.75" />
      <text className={c.cap} x="54" y="90" textAnchor="middle">
        MESSAGE
      </text>
      {[0, -0.6, -1.2].map((d) => (
        <circle key={d} className={c.feed} cx="100" cy="52" r="2" style={at(d)} />
      ))}

      {tags.map((t) => (
        <path key={t.label} className={c.wire} d={`M172 52C184 52 184 ${t.y + 10} 196 ${t.y + 10}`} />
      ))}
      <circle className={c.halo} cx="150" cy="52" r="26" />
      <circle className={c.orbit} cx="150" cy="52" r="22" />
      <circle className={c.node} cx="150" cy="52" r="16" />
      <path className={c.star} d="M149 43.5l2.1 6.3 6.3 2.1-6.3 2.1-2.1 6.3-2.1-6.3-6.3-2.1 6.3-2.1z" />
      <path className={c.star} d="M157.5 41.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z" />
      <text className={c.cap} x="150" y="90" textAnchor="middle">
        AI MODEL
      </text>

      {tags.map((t, i) => (
        <g key={t.label}>
          <rect className={c.chip} x="196" y={t.y} width="94" height="20" rx="10" />
          <circle className={c.faint} cx="206" cy={t.y + 10} r="3" />
          <g className={c.tagLit} style={at(i === 0 ? 0 : -5 + i * 0.45)}>
            <path className={c.linkLit} d={`M172 52C184 52 184 ${t.y + 10} 196 ${t.y + 10}`} />
            <rect className={c.chipLit} x="196" y={t.y} width="94" height="20" rx="10" />
            <circle className={t.ok ? c.okFill : c.accent} cx="206" cy={t.y + 10} r="3" />
          </g>
          <text className={c.lbl} x="214" y={t.y + 13.3}>
            {t.label}
          </text>
        </g>
      ))}
    </>
  );
}

/** Data operations & maintenance: the nightly backup runs and reports back (MySQL, as the card's
 * example and the marketplace's MySQL Backup machine). */
function Ops() {
  return (
    <g transform="translate(0 4)">
      <rect className={c.chip} x="108" y="10" width="84" height="20" rx="10" />
      <circle className={c.glyph} cx="120" cy="20" r="4.5" />
      <path className={c.glyph} d="M120 17.6V20l1.6 1.1" />
      <text className={c.small} x="128.5" y="23.2">
        Daily 02:00
      </text>

      <rect className={c.chip} x="10" y="38" width="84" height="36" rx="9" />
      <path className={c.glyph} d={db(26, 56)} />
      <text className={c.lbl} x="38" y="59.4">
        MySQL
      </text>
      <rect className={c.chip} x="206" y="38" width="84" height="36" rx="9" />
      <path className={c.glyph} d={bucket(222, 56)} />
      <text className={c.lbl} x="234" y="59.4">
        AWS S3
      </text>

      <rect className={c.track} x="104" y="53" width="92" height="6" rx="3" />
      <rect className={c.fill} x="104" y="53" width="92" height="6" rx="3" />
      <rect className={`${c.okFill} ${c.fillDone}`} x="104" y="53" width="92" height="6" rx="3" />
      <g transform="translate(104 38)">
        <path className={c.file} d="M0 0h5.5l3 3V11H0z" />
      </g>

      <rect className={c.chip} x="104" y="80" width="92" height="18" rx="9" />
      <text className={`${c.small} ${c.accent} ${c.backupBusy}`} x="150" y="92.2" textAnchor="middle">
        Backing up
      </text>
      <g className={c.backupDone}>
        <path className={c.okLine} d={tick(127, 89)} />
        <text className={`${c.small} ${c.okText}`} x="137" y="92.2">
          Complete
        </text>
      </g>
    </g>
  );
}

/** Custom workflow automation: a step snaps into the flow, then a run passes through it all. */
function Custom() {
  const nodes = [
    { x: 18, cap: "TRIGGER", glyph: "M35.5 46.5l-5.5 8.5h4.5l-1 6.5 5.5-8.5h-4.5z" },
    { x: 84, cap: "FILTER", glyph: "M93 48h14l-5.2 6.2v5.3l-3.6 1.8v-7.1z" },
    { x: 150, cap: "SCRIPT", glyph: "M161.5 49.5 157 54l4.5 4.5M170.5 49.5 175 54l-4.5 4.5M167.5 47.5l-3 13" },
    { x: 216, cap: "NOTIFY", glyph: "M225 53.5l14-6-6 14-2.2-5.8z" },
  ];
  const node = (n: (typeof nodes)[number], i: number) => (
    <>
      <rect className={c.chip} x={n.x} y="38" width="32" height="32" rx="9" />
      <rect className={`${c.chipLit} ${c[`step${i}`]}`} x={n.x} y="38" width="32" height="32" rx="9" />
      <path className={c.glyph} d={n.glyph} />
      <text className={c.cap} x={n.x + 16} y="88" textAnchor="middle">
        {n.cap}
      </text>
    </>
  );
  return (
    <>
      <rect className={c.chip} x="110" y="14" width="80" height="18" rx="9" />
      <text className={`${c.small} ${c.dimText} ${c.addStep}`} x="150" y="26.2" textAnchor="middle">
        Add step
      </text>
      <text className={`${c.small} ${c.accent} ${c.running}`} x="150" y="26.2" textAnchor="middle">
        Running
      </text>
      <g className={c.complete}>
        <path className={c.okLine} d={tick(126, 23)} />
        <text className={`${c.small} ${c.okText}`} x="136" y="26.2">
          Complete
        </text>
      </g>

      {/* The flow, a little below the status. */}
      <g transform="translate(0 4)">
        <path className={c.wire} d="M50 54H84M116 54H150" />
        <path className={c.joinLink} d="M182 54H216" />
        {nodes.slice(0, 3).map((n, i) => (
          <g key={n.cap}>{node(n, i)}</g>
        ))}
        <g className={c.joinNode}>{node(nodes[3], 3)}</g>
        <g className={c.run}>
          <circle className={c.halo} cx="34" cy="54" r="6" />
          <circle className={c.accent} cx="34" cy="54" r="2.6" />
        </g>
      </g>
    </>
  );
}

const SCENES: Record<SolveKey, () => JSX.Element> = {
  etl: Etl,
  integration: Integration,
  quality: Quality,
  reporting: Reporting,
  documents: Documents,
  ai: Ai,
  ops: Ops,
  custom: Custom,
};

/**
 * One solution, shown at work: a small SVG scene (300 × 120) that loops by CSS alone
 * (SolveScenes.module.scss). Decorative: the card's own name and line say what it is. Every
 * scene keeps what matters between y 14 and 106: on short screens the window is wider than the
 * picture, and the picture is enlarged so its top and bottom margins fall outside (Hero.module.scss).
 */
export function SolveScene({ k }: { k: SolveKey }) {
  const Scene = SCENES[k];
  return (
    <svg className={c.svg} viewBox="0 0 300 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <Scene />
    </svg>
  );
}
