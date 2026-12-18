import type { ReactElement } from "react";
import s from "./Solution.module.scss";

// A small drawing for each key component on the Solution page, on a dark screen. Illustrations
// only: names and figures in them are examples, not product claims.

const W = 560;
const H = 220;

function Marketplace() {
  const cards = [0, 1, 2, 3, 4, 5];
  return (
    <>
      {cards.map((i) => {
        const x = 20 + (i % 3) * 180;
        const y = 16 + Math.floor(i / 3) * 100;
        const pick = i === 4;
        return (
          <g key={i}>
            <rect x={x} y={y} width={160} height={88} rx={14} className={pick ? s.aBoxAcc : s.aBox} />
            <rect x={x + 14} y={y + 14} width={26} height={26} rx={8} className={pick ? s.aAcc : s.aAccSoft} />
            <rect x={x + 50} y={y + 17} width={pick ? 92 : 80 - (i % 2) * 14} height={7} rx={3.5} className={s.aLine} />
            <rect x={x + 50} y={y + 31} width={56} height={6} rx={3} className={s.aLineDim} />
            <rect x={x + 14} y={y + 56} width={44} height={20} rx={10} className={s.aPill} />
            <text x={x + 36} y={y + 70} textAnchor="middle" className={s.aTextDim}>
              {i % 3 === 1 ? "Paid" : "Free"}
            </text>
            {pick && (
              <>
                <rect x={x + 92} y={y + 54} width={56} height={24} rx={12} className={s.aAcc} />
                <text x={x + 120} y={y + 70} textAnchor="middle" className={s.aTextOn}>
                  Deploy
                </text>
              </>
            )}
          </g>
        );
      })}
    </>
  );
}

function Orchestration() {
  const nodes = ["Ingest", "Process", "Analyze", "Report"];
  return (
    <>
      <text x={20} y={38} className={s.aTextDim}>
        Workflow
      </text>
      <rect x={474} y={24} width={66} height={22} rx={11} className={s.aPill} />
      <circle cx={488} cy={35} r={3.5} className={s.aOk} />
      <text x={520} y={39} textAnchor="middle" className={s.aTextDim}>
        Live
      </text>
      {nodes.slice(0, -1).map((_, i) => (
        <line key={i} x1={120 + i * 140} y1={110} x2={160 + i * 140} y2={110} className={s.aStroke} />
      ))}
      {nodes.map((n, i) => {
        const x = 20 + i * 140;
        return (
          <g key={n}>
            <rect x={x} y={78} width={100} height={64} rx={16} className={i === 3 ? s.aBoxAcc : s.aBox} />
            <rect x={x + 14} y={90} width={22} height={22} rx={7} className={i === 3 ? s.aAcc : s.aAccSoft} />
            <text x={x + 14} y={130} className={s.aText}>
              {n}
            </text>
            <circle cx={x + 50} cy={168} r={4} className={i < 3 ? s.aOk : s.aAcc} />
          </g>
        );
      })}
      <circle cx={120} cy={110} r={9} className={`${s.aGlow} ${s.aTravel}`} />
      <circle cx={120} cy={110} r={4.5} className={`${s.aAcc} ${s.aTravel}`} />
    </>
  );
}

function Designer() {
  return (
    <>
      <defs>
        <pattern id="sol-grid" width={16} height={16} patternUnits="userSpaceOnUse">
          <circle cx={1} cy={1} r={1} className={s.aGridDot} />
        </pattern>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill="url(#sol-grid)" />
      <path d="M116 110H172" className={`${s.aStrokeAcc} ${s.aDash}`} />
      <path d="M196 86V58H258" className={`${s.aStrokeAcc} ${s.aDash}`} />
      <path d="M196 134V162H258" className={`${s.aStrokeAcc} ${s.aDash}`} />
      <path d="M370 58H400V98H428" className={`${s.aStrokeAcc} ${s.aDash}`} />
      <path d="M370 162H400V122H428" className={`${s.aStrokeAcc} ${s.aDash}`} />
      <rect x={20} y={86} width={96} height={48} rx={14} className={s.aBox} />
      <text x={40} y={115} className={s.aText}>
        Source
      </text>
      <rect x={180} y={94} width={32} height={32} rx={6} transform="rotate(45 196 110)" className={s.aBoxAcc} />
      <text x={196} y={114} textAnchor="middle" className={s.aText}>
        If
      </text>
      <text x={206} y={78} className={s.aTextDim}>
        Yes
      </text>
      <text x={206} y={152} className={s.aTextDim}>
        No
      </text>
      <rect x={260} y={36} width={110} height={44} rx={14} className={s.aBox} />
      <text x={280} y={63} className={s.aText}>
        Clean
      </text>
      <rect x={260} y={140} width={110} height={44} rx={14} className={s.aBox} />
      <text x={280} y={167} className={s.aText}>
        Enrich
      </text>
      <rect x={430} y={86} width={110} height={48} rx={14} className={s.aBoxAcc} />
      <text x={450} y={115} className={s.aText}>
        Load
      </text>
      <path d="M470 134C470 176 520 176 520 140" className={s.aStroke} />
      <path d="M515 146L520 136L526 146" className={s.aStroke} />
      <text x={474} y={196} className={s.aTextDim}>
        Loop
      </text>
    </>
  );
}

function Scheduling() {
  const ticks = ["00:00", "06:00", "12:00", "18:00", "24:00"];
  const at = (h: number) => 100 + (h / 24) * 440;
  return (
    <>
      {ticks.map((t, i) => (
        <g key={t}>
          <line x1={at(i * 6)} y1={22} x2={at(i * 6)} y2={160} className={s.aGridLine} />
          <text x={at(i * 6)} y={186} textAnchor="middle" className={s.aTextDim}>
            {t}
          </text>
        </g>
      ))}
      <text x={20} y={64} className={s.aText}>
        Schedule
      </text>
      <rect x={100} y={40} width={440} height={40} rx={10} className={s.aBox} />
      {[6, 18].map((h) => (
        <rect key={h} x={at(h) - 8} y={48} width={16} height={24} rx={5} className={s.aAcc} />
      ))}
      <text x={20} y={128} className={s.aText}>
        Trigger
      </text>
      <rect x={100} y={104} width={440} height={40} rx={10} className={s.aBox} />
      {[3.2, 8.5, 10, 15.4, 21].map((h) => (
        <rect key={h} x={at(h) - 6} y={113} width={12} height={22} rx={4} className={s.aWarnSoft} />
      ))}
      <line x1={at(13)} y1={30} x2={at(13)} y2={152} className={s.aNow} />
      <rect x={at(13) - 22} y={196} width={44} height={20} rx={10} className={s.aNowPill} />
      <text x={at(13)} y={210} textAnchor="middle" className={s.aTextInk}>
        Now
      </text>
    </>
  );
}

function Monitoring() {
  const bars = [60, 90, 72, 110, 84, 130, 98, 120, 140, 104, 150, 126];
  const rows = [
    { name: "Daily report", state: "Success", cls: s.aOk },
    { name: "Rate sync", state: "Running", cls: s.aAcc },
    { name: "Review scores", state: "Success", cls: s.aOk },
  ];
  const line = bars.map((h, i) => `${36 + i * 26},${186 - h}`).join(" ");
  return (
    <>
      <line x1={20} y1={190} x2={334} y2={190} className={s.aGridLine} />
      {bars.map((h, i) => (
        <rect key={i} x={28 + i * 26} y={190 - h} width={16} height={h} rx={4} className={i === bars.length - 1 ? s.aAcc : s.aAccSoft} />
      ))}
      <polyline points={line} className={s.aStrokeAcc} />
      {rows.map((r, i) => {
        const y = 24 + i * 58;
        return (
          <g key={r.name}>
            <rect x={346} y={y} width={194} height={46} rx={12} className={s.aBox} />
            <circle cx={364} cy={y + 23} r={4.5} className={r.cls} />
            <text x={377} y={y + 27} className={s.aText}>
              {r.name}
            </text>
            <text x={528} y={y + 27} textAnchor="end" className={s.aTextDim}>
              {r.state}
            </text>
          </g>
        );
      })}
    </>
  );
}

function Pricing() {
  const use = [40, 46, 44, 70, 96, 88, 62, 58, 110, 132, 104, 80, 74, 90];
  const step = (540 - 20) / (use.length - 1);
  const pts = use.map((v, i) => [20 + i * step, 186 - v] as const);
  const area = `M20 186 ${pts.map(([x, y]) => `L${x} ${y}`).join(" ")} L540 186Z`;
  const top = pts.map(([x, y]) => `${x},${y}`).join(" ");
  const cost = pts.map(([x, y]) => `${x},${y + 22}`).join(" ");
  return (
    <>
      <line x1={20} y1={186} x2={540} y2={186} className={s.aGridLine} />
      <path d={area} className={s.aArea} />
      <polyline points={top} className={s.aStrokeAcc} />
      <polyline points={cost} className={`${s.aStroke} ${s.aDashStatic}`} />
      <rect x={20} y={18} width={78} height={22} rx={11} className={s.aPill} />
      <circle cx={34} cy={29} r={4} className={s.aAcc} />
      <text x={44} y={33} className={s.aTextDim}>
        Usage
      </text>
      <rect x={106} y={18} width={70} height={22} rx={11} className={s.aPill} />
      <circle cx={120} cy={29} r={4} className={s.aMute} />
      <text x={130} y={33} className={s.aTextDim}>
        Cost
      </text>
    </>
  );
}

const ART: Record<string, () => ReactElement> = {
  marketplace: Marketplace,
  orchestration: Orchestration,
  designer: Designer,
  scheduling: Scheduling,
  monitoring: Monitoring,
  pricing: Pricing,
};

const LABEL: Record<string, string> = {
  marketplace: "Illustration: machine cards in a marketplace, one ready to deploy",
  orchestration: "Illustration: four machines joined into one workflow, data moving between them",
  designer: "Illustration: a workflow on a canvas with a condition, two branches and a loop",
  scheduling: "Illustration: runs on a daily timeline, some at set times and some on a trigger",
  monitoring: "Illustration: a run chart beside three workflows and their status",
  pricing: "Illustration: resource usage over time with cost following it",
};

export function SolutionArt({ id }: { id: string }) {
  const Draw = ART[id];
  if (!Draw) return null;
  return (
    <figure className={s.art} role="img" aria-label={LABEL[id]}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <Draw />
      </svg>
    </figure>
  );
}
