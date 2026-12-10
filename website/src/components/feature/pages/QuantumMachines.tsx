import type { ReactNode } from "react";
import { FeatureWindow } from "../Window";
import { Board, curve, Icon, k, Label, Node, Panel, Tag, v, vcurve, Wires } from "../Kit";
import type { IconName } from "../icons";
import s from "./QuantumMachines.module.scss";

// Quantum Machines: the opening scene and the first section's figure. All illustrative.

// What each kind of machine does, drawn small on a 200 × 110 screen.
const ART: Record<string, ReactNode> = {
  extract: (
    <svg viewBox="0 0 200 110">
      <ellipse className={s.line} cx="44" cy="26" rx="26" ry="9" />
      <path className={s.line} d="M18 26v56c0 5 11.6 9 26 9s26-4 26-9V26M18 54c0 5 11.6 9 26 9s26-4 26-9" />
      {[0, 1, 2].map((i) => (
        <rect key={i} className={s.row} x="92" y={30 + i * 20} width="86" height="10" rx="5" style={v({ "--i": i })} />
      ))}
    </svg>
  ),
  transform: (
    <svg viewBox="0 0 200 110">
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className={s.even} x="24" y={16 + i * 22} width="152" height="10" rx="5" style={v({ "--i": i, "--from": [0.45, 0.8, 0.3, 0.65][i] })} />
      ))}
    </svg>
  ),
  integrate: (
    <svg viewBox="0 0 200 110">
      <path className={s.line} d="M14 22c46 0 52 33 92 33h80M14 88c46 0 52-33 92-33" />
      <path className={s.flow} d="M14 22c46 0 52 33 92 33h80" />
      <path className={s.flow} d="M14 88c46 0 52-33 92-33h80" />
      <circle className={s.hub} cx="106" cy="55" r="7" />
    </svg>
  ),
  analyse: (
    <svg viewBox="0 0 200 110">
      {[34, 52, 44, 66, 58, 82].map((h, i) => (
        <rect key={i} className={s.bar} x={22 + i * 28} y={100 - h} width="16" height={h} rx="3" style={v({ "--i": i })} />
      ))}
      <path className={s.trend} d="M30 70 58 54 86 60 114 40 142 46 170 22" />
    </svg>
  ),
  score: (
    <svg viewBox="0 0 200 110">
      <path className={s.track} d="M40 92a60 60 0 0 1 120 0" />
      <path className={s.arc} d="M40 92a60 60 0 0 1 120 0" />
      <g className={s.needle}>
        <path d="M100 92 100 44" />
        <circle cx="100" cy="92" r="6" />
      </g>
    </svg>
  ),
};

const KINDS: [IconName, string, string, string, string, string][] = [
  ["extract", "Extract", "extract", "Pulls data from a source", "source", "rows"],
  ["transform", "Transform", "transform", "Cleans and reshapes it", "rows", "clean rows"],
  ["integrate", "Integrate", "integrate", "Joins it with other data", "2 tables", "1 table"],
  ["analyse", "Analyze", "analyse", "Finds the pattern in it", "table", "summary"],
  ["score", "Score", "score", "Rates each record", "records", "scores"],
];

export const qmScene = (
  <FeatureWindow
    kind="Library"
    name="Quantum Machines"
    status="5 ready"
    label="Illustration: five Quantum Machines in a row, each a self-contained service for one data task: extract, transform, integrate, analyze and score."
  >
    <Label x={36} y={0}>
      Building blocks
    </Label>
    <Wires w={1440} h={440} lines={[{ d: "M268 228H1172", tone: "accent", packets: 3, dur: 6 }]} />
    {KINDS.map(([icon, name, art, job, from, to], i) => (
      <div key={name} className={`${k.lit} ${s.card}`} data-lit={5} style={v({ left: 36 + i * 284, top: 34, "--i": i, "--slot": "1.4s" })}>
        <div className={s.cardHead}>
          <span className={s.cardIcon}>
            <Icon name={icon} />
          </span>
          <span>
            <b>{name}</b>
            <small>Quantum Machine</small>
          </span>
        </div>
        <div className={s.screen}>{ART[art]}</div>
        <p className={s.job}>{job}</p>
        <p className={s.io}>
          <span className={k.mono}>{from}</span>
          <Icon name="arrow" />
          <span className={k.mono}>{to}</span>
        </p>
        {i > 0 && <i className={k.portIn} />}
        {i < 4 && <i className={k.portOut} />}
      </div>
    ))}
  </FeatureWindow>
);

// 1. Give each step a clear job.
const fig0 = (
  <Board key="f0" w={920} h={580} label="Illustration: a three-step workflow (extract, transform, analyze) with the transform step selected; its inspector names its job, what it receives, what it returns and what it contributes.">
    <Wires
      w={920}
      h={580}
      lines={[
        { d: curve(290, 98, 330, 98), tone: "accent", packets: 0 },
        { d: curve(590, 98, 630, 98), tone: "accent", packets: 0 },
        { d: vcurve(460, 136, 460, 196), dashed: true, packets: 0 },
      ]}
    />
    <Node x={30} y={60} w={260} icon="extract" name="Extract" sub="Read orders" ports="out" />
    <Node x={330} y={60} w={260} icon="transform" name="Transform" sub="Standardize" hl />
    <Node x={630} y={60} w={260} icon="analyse" name="Analyze" sub="Monthly totals" ports="in" />
    <Panel x={160} y={196} w={600} icon="transform" title="Transform · step 2 of 3" chip="Selected">
      <dl className={s.kv}>
        {(
          [
            ["Job", "Standardize dates and currency"],
            ["Receives", "Order rows from Extract"],
            ["Returns", "One tidy table"],
            ["Contributes", "Figures that can be compared"],
          ] as const
        ).map(([key, val], i) => (
          <div key={key} className={k.lit} data-lit={4} style={v({ "--i": i, "--slot": "1.5s" })}>
            <dt>{key}</dt>
            <dd>{val}</dd>
          </div>
        ))}
      </dl>
    </Panel>
    <Tag x={460} y={538} center icon="search" tone="dim">
      What does each step contribute?
    </Tag>
  </Board>
);

// Sections 2–5 are drawn by QmStory, in their own designs.
export const qmFigs = [fig0] as const;
