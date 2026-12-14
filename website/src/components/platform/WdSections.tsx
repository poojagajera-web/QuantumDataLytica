"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { More } from "@/components/ui/More";
import { wd } from "@/content/workflowDesigner";
import { useLive } from "./useLive";
import s from "./WdSections.module.scss";

/**
 * The Workflow Designer page's later sections: the Templates Hub, and four tiles for the wider
 * platform (How it works and Quantum Machines are WdHow and WdMachines). The icon set is shared
 * with them.
 * The words are the page's final copy; the labels inside the drawings are illustrative.
 */

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// ---------- Icons (24 × 24, stroked) ----------
export const P = {
  db: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" />
    </>
  ),
  tool: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7M3 12.5h18" />
    </>
  ),
  cloud: <path d="M7.4 19h9.4a4.2 4.2 0 0 0 .6-8.35A6 6 0 0 0 6 10.1 4.5 4.5 0 0 0 7.4 19z" />,
  api: <path d="M8 7.5 3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.6 4.5l-3.2 15" />,
  extract: <path d="M12 3.5v10.5M7.5 9.5 12 14l4.5-4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />,
  transform: (
    <>
      <path d="M4 7h9.5M18.5 7H20M4 17h1.5M10.5 17H20" />
      <circle cx="16" cy="7" r="2.4" />
      <circle cx="8" cy="17" r="2.4" />
    </>
  ),
  analyse: <path d="M5 20v-7M10 20V5M15 20v-9.5M20 20v-5" />,
  machine: (
    <>
      <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" />
    </>
  ),
  template: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M3.5 9.5h17M9.5 9.5v11" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  bolt: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6z" />,
  link: <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" />,
  loop: <path d="M17 2.5 20 5.5l-3 3M4 11.5v-2a4 4 0 0 1 4-4h12M7 21.5l-3-3 3-3M20 12.5v2a4 4 0 0 1-4 4H4" />,
  nest: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <rect x="8" y="8" width="8" height="8" rx="1.8" />
    </>
  ),
  pulse: <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />,
  braces: <path d="M9 4C7 4 6 5 6 7v2.2C6 10.8 5 12 3.5 12 5 12 6 13.2 6 14.8V17c0 2 1 3 3 3M15 4c2 0 3 1 3 3v2.2c0 1.6 1 2.8 2.5 2.8-1.5 0-2.5 1.2-2.5 2.8V17c0 2-1 3-3 3" />,
  check: <path d="M5 12.5 9.2 16.5 19 7" />,
  play: <path d="M8 5.5v13l10.5-6.5z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.6 3.5 5.4 3.5 8.5s-1.1 5.9-3.5 8.5c-2.4-2.6-3.5-5.4-3.5-8.5s1.1-5.9 3.5-8.5z" />
    </>
  ),
  trend: <path d="M3.5 17.5 9 11.5l4 3.5 7.5-9M15.5 6h5v5" />,
  doc: <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0M15.5 5a3 3 0 0 1 0 6M17 14.2a5.5 5.5 0 0 1 3.5 5.3" />
    </>
  ),
  table: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.2" />
      <path d="M3 10h18M9 10v9" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof P;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={[s.icon, className].filter(Boolean).join(" ")} aria-hidden="true">
      {P[name]}
    </svg>
  );
}

// ---------- The three sections ----------
type BlockCopy = (typeof wd.blocks)[number];

function BlockWords({ b }: { b: BlockCopy }) {
  return (
    <div className={s.blockText}>
      <div className={s.blockHead}>
        <Reveal>
          <p className="kicker">{b.eyebrow}</p>
        </Reveal>
        <SplitHeading className={s.blockTitle}>
          {b.title[0]} <em>{b.title[1]}</em>
        </SplitHeading>
      </div>
      {b.body.map((p) => (
        <Reveal key={p} delay={0.05} y={30} rotateX={0}>
          <p className={s.para}>{p}</p>
        </Reveal>
      ))}
      <Reveal className={s.links} delay={0.1} y={24} rotateX={0}>
        {b.links.map((l) => (
          <More key={l.href} href={l.href} location={`workflow-designer-${b.key}`}>
            {l.label}
          </More>
        ))}
      </Reveal>
    </div>
  );
}

// Templates: the two the copy names, in the Templates Hub, then adapted.
const TEMPLATES: { name: string; tag: string; chain: (IconName | "gmail")[] }[] = [
  { name: "Hotel Rate Intelligence", tag: "Hospitality", chain: ["globe", "trend", "doc"] },
  { name: "HubSpot to Airtable to Gmail Sync", tag: "Sales & Ops", chain: ["users", "table", "gmail"] },
];

function TemplatesHub() {
  return (
    <figure className={s.hub} data-io="top 78%" aria-hidden="true">
      <div className={s.hubBar}>
        <img src="/brand/chart-mark-on-light.svg" width={22} height={22} alt="" />
        <b>Templates Hub</b>
        <span className={s.hubSearch}>
          <Icon name="search" />
          Search templates
        </span>
      </div>
      <ul className={s.tpls}>
        {TEMPLATES.map((t, k) => (
          <li key={t.name} className={s.tpl} data-pick={k === 0 ? "" : undefined}>
            <div className={s.tplHead}>
              <b>{t.name}</b>
              <span className={s.tplTag}>{t.tag}</span>
            </div>
            <div className={s.tplRow}>
              <div className={s.tplChain}>
                {t.chain.map((c, j) => (
                  <span key={c} className={s.tplStep} style={vars({ "--j": j })}>
                    {c === "gmail" ? <img src="/brand/apps/gmail.svg" width={18} height={14} alt="" /> : <Icon name={c} />}
                  </span>
                ))}
              </div>
              {k === 0 && <span className={s.tplUse}>Use template</span>}
            </div>
          </li>
        ))}
      </ul>
      <div className={s.adapt}>
        <span className={s.adaptLabel}>Adapt to your systems</span>
        {["Connections", "Data preparation"].map((label, k) => (
          <span key={label} className={s.toggle} style={vars({ "--k": k })}>
            <i />
            {label}
          </span>
        ))}
      </div>
    </figure>
  );
}

function Block({ b, art, flip }: { b: BlockCopy; art: ReactNode; flip?: boolean }) {
  return (
    <div id={b.key} className={s.block} data-flip={flip ? "" : undefined}>
      <BlockWords b={b} />
      <div className={s.blockArt}>{art}</div>
    </div>
  );
}

// ---------- The wider platform: four tiles, each with a drawing ----------
const LANES: { icon: IconName; marks: number[] }[] = [
  { icon: "clock", marks: [8, 33, 58, 83] },
  { icon: "bolt", marks: [21, 67] },
  { icon: "link", marks: [46] },
];

function ArtSchedule() {
  return (
    <div className={s.lanes}>
      {LANES.map((l) => (
        <div key={l.icon} className={s.lane}>
          <span className={s.laneIco}>
            <Icon name={l.icon} />
          </span>
          <span className={s.laneTrack}>
            {l.marks.map((m) => (
              <i key={m} style={vars({ "--x": m })} />
            ))}
          </span>
        </div>
      ))}
      <span className={s.sweep} />
    </div>
  );
}

function ArtLoop() {
  const recs = Array.from({ length: 12 }, (_, k) => <i key={k} />);
  return (
    <div className={s.qloop}>
      <svg viewBox="0 0 200 40" className={s.qloopArc} preserveAspectRatio="none" aria-hidden="true">
        <path d="M150 36C150 10 128 6 100 6S50 10 50 36" />
      </svg>
      <span className={s.qloopHead} />
      <div className={s.belt}>
        <span className={s.beltIn}>
          <span>{recs}</span>
        </span>
        <span className={s.qloopNode}>
          <Icon name="loop" />
        </span>
        <span className={s.beltOut}>
          <span>{recs}</span>
        </span>
      </div>
    </div>
  );
}

function ArtNested() {
  return (
    <div className={s.nest}>
      <span className={s.nNode} style={vars({ "--k": 0 })}>
        <Icon name="extract" />
      </span>
      <span className={s.nWire} />
      <span className={s.nBox}>
        <span className={s.nTab}>Workflow</span>
        <span className={s.nSmall} style={vars({ "--k": 1 })} />
        <span className={s.nWire} />
        <span className={s.nSmall} style={vars({ "--k": 2 })} />
      </span>
      <span className={s.nWire} />
      <span className={s.nNode} style={vars({ "--k": 3 })}>
        <Icon name="doc" />
      </span>
    </div>
  );
}

// A fortnight of runs; one failed.
const RUNS = [52, 64, 48, 70, 58, 66, 74, 30, 62, 68, 56, 72, 60, 78];
const FAIL = 7;

function ArtMonitor() {
  return (
    <div className={s.mon}>
      <div className={s.monBars}>
        {RUNS.map((h, k) => (
          <i key={k} style={vars({ "--h": h, "--k": k })} data-fail={k === FAIL ? "" : undefined} data-last={k === RUNS.length - 1 ? "" : undefined} />
        ))}
      </div>
      <div className={s.monKey}>
        <span>
          <i data-s="ok" />
          Succeeded
        </span>
        <span>
          <i data-s="fail" />
          Failed
        </span>
      </div>
    </div>
  );
}

const WIDER_ART: Record<string, ReactNode> = {
  Scheduling: <ArtSchedule />,
  QuantumLoop: <ArtLoop />,
  "Nested workflows": <ArtNested />,
  Monitoring: <ArtMonitor />,
};

function Wider({ b }: { b: Extract<BlockCopy, { items: unknown }> }) {
  return (
    <div id={b.key} className={s.wider}>
      <div className={s.head}>
        <div className={s.headText}>
          <Reveal>
            <p className="kicker">{b.eyebrow}</p>
          </Reveal>
          <SplitHeading className={s.blockTitle}>
            {b.title[0]} <em>{b.title[1]}</em>
          </SplitHeading>
        </div>
        <Reveal className={s.lead} delay={0.1}>
          {b.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
      </div>
      <div className={s.tilesWrap} data-io="top 80%">
        <Reveal as="ul" className={s.tiles} stagger={0.08} y={40} rotateX={0}>
          {b.items.map((it) => (
            <li key={it.title} className={s.tile}>
              <div className={s.tileArt} aria-hidden="true">
                {WIDER_ART[it.title]}
              </div>
              <h3 className={s.tileTitle}>{it.title}</h3>
              <p className={s.tileLine}>{it.line}</p>
              <More href={it.link.href} location={`workflow-designer-${b.key}`} className={s.tileMore} size="sm">
                {it.link.label}
              </More>
            </li>
          ))}
        </Reveal>
      </div>
      <Reveal className={s.links} delay={0.1} y={24} rotateX={0}>
        {b.links.map((l) => (
          <More key={l.href} href={l.href} location={`workflow-designer-${b.key}`}>
            {l.label}
          </More>
        ))}
      </Reveal>
    </div>
  );
}

export function WdBlocks() {
  const root = useRef<HTMLElement>(null);
  const [, start, repeat] = wd.blocks;
  useLive(root);
  return (
    <section ref={root} className={`${s.section} ${s.blocks}`} data-header="dark">
      <div className="container">
        <Block b={start} art={<TemplatesHub />} flip />
        <Wider b={repeat} />
      </div>
    </section>
  );
}
