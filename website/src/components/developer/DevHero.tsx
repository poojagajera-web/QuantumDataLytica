"use client";

import type { CSSProperties } from "react";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { developer } from "@/content/developer";
import { box, iso, onLeft, onRight, onTop, pts, type Origin } from "./iso";
import s from "./DevHero.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// The scene: a 760 × 620 drawing. One machine, a glass block 160 on a side, on a faint floor
// grid; data comes in along a track from the lower left and leaves, done, to the lower right.
const O: Origin = [380, 330];
const P = (x: number, y: number, z = 0) => iso(x, y, z, O);
const A = 80;
const CUBE = box(-A, -A, 0, 2 * A, 2 * A, 2 * A, O);
const CORE = box(-28, -28, 52, 56, 56, 56, O);
const TRACK_IN = pts([P(-24, 400), P(24, 400), P(24, A), P(-24, A)]);
const TRACK_OUT = pts([P(A, -24), P(A, 24), P(400, 24), P(400, -24)]);
const LINE_IN = `M${P(0, 400).join(" ")} L${P(0, A).join(" ")}`;
const LINE_OUT = `M${P(A, 0).join(" ")} L${P(400, 0).join(" ")}`;
// A packet is a small block; it travels 320 along its track (CSS moves it: 277.1, ∓160).
const PACKET_IN = box(-11, 368, 0, 22, 22, 22, O);
const PACKET_OUT = box(58, -11, 0, 22, 22, 22, O);
const GRID = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].flatMap((k) => [
  `M${P(k * 60, -360).join(" ")} L${P(k * 60, 360).join(" ")}`,
  `M${P(-360, k * 60).join(" ")} L${P(360, k * 60).join(" ")}`,
]);
const seg = (a: readonly number[], b: readonly number[]) =>
  `M${a.join(" ")} L${b.join(" ")}`;
const BACK = [
  seg(P(-A, -A), P(-A, -A, 2 * A)),
  seg(P(-A, -A), P(A, -A)),
  seg(P(-A, -A), P(-A, A)),
];
const EDGES = [
  seg(P(-A, A), P(-A, A, 2 * A)),
  seg(P(A, -A), P(A, -A, 2 * A)),
  seg(P(-A, A), P(A, A)),
  seg(P(A, A), P(A, -A)),
];
const FRONT = seg(P(A, A), P(A, A, 2 * A));
// Code on the left face, as engraved bars: [indent, length] in a 160 × 160 face.
const BARS = [
  [18, 64],
  [30, 92],
  [30, 58],
  [42, 76],
  [42, 50],
  [30, 84],
  [18, 40],
];

const Faces = ({
  b,
  cls,
}: {
  b: { top: string; left: string; right: string };
  cls: string;
}) => (
  <g className={cls}>
    <polygon points={b.left} data-f="l" />
    <polygon points={b.right} data-f="r" />
    <polygon points={b.top} data-f="t" />
  </g>
);

function MachineScene() {
  const t = developer.hero.scene;
  return (
    <figure className={s.scene} aria-label={t.label}>
      <svg viewBox="0 0 760 620" aria-hidden="true">
        <defs>
          <radialGradient id="dh-floor" cx="0.5" cy="0.62" r="0.5">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.7" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="dh-fade">
            <rect width="760" height="620" fill="url(#dh-floor)" />
          </mask>
          <radialGradient id="dh-pool" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#3d7eff" stopOpacity="0.55" />
            <stop offset="0.55" stopColor="#3d7eff" stopOpacity="0.14" />
            <stop offset="1" stopColor="#3d7eff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="dh-heart" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#dfe9ff" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#5c92ff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#3d7eff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dh-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
            <stop offset="1" stopColor="#96baff" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="dh-left" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3d7eff" stopOpacity="0.26" />
            <stop offset="1" stopColor="#3d7eff" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="dh-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.09" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.015" />
          </linearGradient>
          <linearGradient id="dh-edge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#96baff" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="dh-track" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#5c92ff" stopOpacity="0" />
            <stop offset="1" stopColor="#5c92ff" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="dh-track-out" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dfe9ff" stopOpacity="0.32" />
            <stop offset="1" stopColor="#dfe9ff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* The floor: a grid fading out from under the machine, and a pool of light. */}
        <g className={s.grid} mask="url(#dh-fade)">
          {GRID.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <ellipse
          className={s.pool}
          cx="380"
          cy="352"
          rx="300"
          ry="150"
          fill="url(#dh-pool)"
        />

        {/* The tracks in and out, and the data moving along them. */}
        <polygon className={s.track} points={TRACK_IN} fill="url(#dh-track)" />
        <polygon
          className={s.track}
          points={TRACK_OUT}
          fill="url(#dh-track-out)"
        />
        <path className={s.flow} d={LINE_IN} />
        <path className={`${s.flow} ${s.flowOut}`} d={LINE_OUT} />
        {[0, 1, 2].map((k) => (
          <g key={k} className={s.pin} style={vars({ "--k": k })}>
            <Faces b={PACKET_IN} cls={s.packet} />
          </g>
        ))}

        {/* The machine: back edges through the glass, the lit core, the faces, the edges. */}
        <g className={s.back}>
          {BACK.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <circle
          className={s.heart}
          cx={P(0, 0, A)[0]}
          cy={P(0, 0, A)[1]}
          r="92"
          fill="url(#dh-heart)"
        />
        <Faces b={CORE} cls={s.core} />
        <polygon className={s.faceL} points={CUBE.left} fill="url(#dh-left)" />
        <polygon
          className={s.faceR}
          points={CUBE.right}
          fill="url(#dh-right)"
        />
        <polygon className={s.faceT} points={CUBE.top} fill="url(#dh-top)" />

        <g transform={onLeft(P(-A, A, 2 * A))} className={s.bars}>
          {BARS.map(([x, w], i) => (
            <rect
              key={i}
              x={x}
              y={30 + i * 15}
              width={w}
              height="5"
              rx="2.5"
              style={vars({ "--i": i })}
            />
          ))}
        </g>
        <g transform={onRight(P(A, A, 2 * A))} className={s.face}>
          <text x="22" y="38">
            {t.machine}
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle
              key={i}
              className={s.led}
              cx={30 + i * 24}
              cy="128"
              r="4.5"
              style={vars({ "--i": i })}
            />
          ))}
        </g>
        <g transform={onTop(P(-A, -A, 2 * A))}>
          <g className={s.rings}>
            <circle cx="80" cy="80" r="50" />
            <circle cx="80" cy="80" r="36" />
          </g>
        </g>

        <g className={s.edges}>
          {EDGES.map((d) => (
            <path key={d} d={d} />
          ))}
          <polygon points={CUBE.top} />
        </g>
        <path className={s.front} d={FRONT} stroke="url(#dh-edge)" />

        {[0, 1, 2].map((k) => (
          <g key={k} className={s.pout} style={vars({ "--k": k })}>
            <Faces b={PACKET_OUT} cls={s.packetOut} />
          </g>
        ))}
      </svg>

      {/* Words over the drawing: real text, sized with the scene. */}
      <div className={s.codeCard} aria-hidden="true">
        <p className={s.cardBar}>
          <i />
          <i />
          <i />
          <span>main.py</span>
        </p>
        <pre>
          <code>
            <span className={s.kw}>class</span>{" "}
            <span className={s.fn}>HelloWorld</span>(CoreEngine):{"\n"}
            {"    "}
            <span className={s.kw}>def</span>{" "}
            <span className={s.fn}>processing</span>(self, callback):{"\n"}
            {"        "}
            <span className={s.cm}>…</span>
          </code>
        </pre>
      </div>

      <div className={s.statusCard} aria-hidden="true">
        <p className={s.statusName}>
          <i /> {t.machine}
        </p>
        <ul>
          {t.status.map((x, i) => (
            <li key={x} style={vars({ "--i": i })}>
              <svg viewBox="0 0 16 16">
                <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
              </svg>
              {x}
            </li>
          ))}
        </ul>
      </div>

      <p className={`${s.tag} ${s.tagIn}`} aria-hidden="true">
        <span>{"{ }"}</span> {t.input}
      </p>
      <p className={`${s.tag} ${s.tagOut}`} aria-hidden="true">
        <span>{"{ }"}</span> {t.output}
      </p>
    </figure>
  );
}

/**
 * The Developer Hub's opening: the old page's welcome on the left, and on the right what a
 * Quantum Machine is, drawn: a glass block that takes data in and sends results out, its code
 * on one face and its five stages as lights on the other. Illustrative; the names are the
 * documentation's own.
 */
export function DevHero() {
  const h = developer.hero;
  return (
    <section
      id="top"
      className={s.hero}
      data-header="dark"
      aria-labelledby="dev-title"
    >
      <div className={s.frame}>
        <span className={s.glow} aria-hidden="true" />
        <span className={s.grain} aria-hidden="true" />

        <div className={`container ${s.layout}`}>
          <div className={s.copy}>
            <nav className={s.crumbs} aria-label="Breadcrumb">
              <ol>
                {h.crumbs.map((c) =>
                  "href" in c ? (
                    <li key={c.label}>
                      <Link href={c.href}>{c.label}</Link>
                    </li>
                  ) : (
                    <li key={c.label} aria-current="page">
                      {c.label}
                    </li>
                  ),
                )}
              </ol>
            </nav>
            <h1 id="dev-title" className={s.title}>
              <span className={s.l1}>{h.title}</span>{" "}
              <span className={s.l2}>
                <em>{h.em}</em>
              </span>
            </h1>
            <p className={s.intro}>{h.intro}</p>
            <div className={s.actions}>
              <Button
                href={h.primary.href}
                cta={h.primary.label}
                ctaLocation={h.location}
              >
                {h.primary.label}
              </Button>
              <Button
                href={h.second.href}
                variant="dark"
                cta={h.second.label}
                ctaLocation={h.location}
              >
                {h.second.label}
              </Button>
            </div>
            <ul className={s.highlights} aria-label="What you build with">
              {h.highlights.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>

          <MachineScene />
        </div>
      </div>
    </section>
  );
}
