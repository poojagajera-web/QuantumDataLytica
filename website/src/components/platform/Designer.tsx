"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { More } from "@/components/ui/More";
import { platform } from "@/content/platform";
import { useLive } from "./useLive";
import s from "./Designer.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// The board is 700 × 430 in its own units; blocks are placed by their centres, in those.
const BW = 700;
const BH = 430;
const PLACE: [number, number][] = [
  [116, 112],
  [116, 318],
  [350, 215],
  [584, 112],
  [584, 318],
];
const WIRES: [number, number][] = [
  [0, 2],
  [1, 2],
  [2, 3],
  [2, 4],
];
const HALF = 80; // half a block's width on the 700 board
const path = ([ax, ay]: number[], [bx, by]: number[]) => {
  const x0 = ax + HALF;
  const x1 = bx - HALF;
  const bend = Math.max(34, Math.abs(x1 - x0) * 0.5);
  return `M${x0.toFixed(1)} ${ay.toFixed(1)}C${(x0 + bend).toFixed(1)} ${ay.toFixed(1)} ${(x1 - bend).toFixed(1)} ${by.toFixed(1)} ${x1.toFixed(1)} ${by.toFixed(1)}`;
};

/**
 * 03 / Workflow Designer: the promise on the left, a working canvas on the right. Its five
 * blocks can be dragged (pointer or touch; the lines follow). The figure and its wording are
 * illustrative; replace it with a real capture when there is one.
 */
type DesignerCopy = { eyebrow: string; kicker: string; title: readonly [string, string]; body: readonly string[] };

/** (The Workflow Designer page passes its own words: paragraphs, no bullets or link.) */
export function Designer({ copy }: { copy?: DesignerCopy } = {}) {
  const root = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const at = useRef<[number, number][]>(PLACE.map((p) => [...p] as [number, number]));
  const drag = useRef<{ i: number; dx: number; dy: number } | null>(null);
  const { designer: base } = platform;
  const c = { ...base, ...(copy ?? {}) };
  const body: readonly string[] = copy ? copy.body : [base.body];
  useLive(root);

  const draw = () => {
    const el = board.current;
    if (!el) return;
    el.querySelectorAll<HTMLElement>("[data-node]").forEach((n, i) => {
      n.style.left = `${(at.current[i][0] / BW) * 100}%`;
      n.style.top = `${(at.current[i][1] / BH) * 100}%`;
    });
    // A block keeps its size in px while the board scales: the lines start at its real edge.
    const half = ((el.querySelector<HTMLElement>("[data-node]")?.offsetWidth ?? 160) / 2 / el.clientWidth) * BW;
    el.querySelectorAll<SVGPathElement>("[data-w]").forEach((w) => {
      const [a, b] = WIRES[Number(w.dataset.w)];
      const shift = half - HALF;
      w.setAttribute("d", path([at.current[a][0] + shift, at.current[a][1]], [at.current[b][0] - shift, at.current[b][1]]));
    });
  };

  useEffect(() => {
    const el = board.current;
    if (!el) return;
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const toBoard = (e: ReactPointerEvent): [number, number] => {
    const r = board.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * BW, ((e.clientY - r.top) / r.height) * BH];
  };
  const down = (i: number) => (e: ReactPointerEvent<HTMLElement>) => {
    const [x, y] = toBoard(e);
    drag.current = { i, dx: at.current[i][0] - x, dy: at.current[i][1] - y };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.setAttribute("data-held", "");
    board.current?.setAttribute("data-used", "");
  };
  const move = (e: ReactPointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    const [x, y] = toBoard(e);
    at.current[d.i] = [Math.min(BW - 70, Math.max(70, x + d.dx)), Math.min(BH - 40, Math.max(40, y + d.dy))];
    draw();
  };
  const up = (e: ReactPointerEvent<HTMLElement>) => {
    drag.current = null;
    e.currentTarget.removeAttribute("data-held");
  };

  return (
    <section ref={root} id="designer" className={s.designer} data-header="dark">
      <div className={`container ${s.wrap}`}>
        <div className={s.stage}>
          <div className={s.copy}>
            <Reveal>
              <p className={`kicker ${s.kicker}`}>{c.eyebrow}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className={s.small}>{c.kicker}</p>
            </Reveal>
            <SplitHeading className={s.title}>
              {c.title[0]} <em>{c.title[1]}</em>
            </SplitHeading>
            {body.map((p, i) => (
              <Reveal key={i} delay={0.1}>
                <p className={s.body}>{p}</p>
              </Reveal>
            ))}
            {!copy && (
              <>
                <Reveal as="ul" className={s.bullets} stagger={0.08} y={30} rotateX={0}>
                  {base.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </Reveal>
                <Reveal delay={0.1} y={30} rotateX={0}>
                  <More href={base.href} tone="light" location="platform-designer">
                    {base.link}
                  </More>
                </Reveal>
              </>
            )}
          </div>

          <figure className={s.app} aria-label={c.mock.label} data-io="top 78%">
            <div className={s.bar}>
              <span className={s.logo} aria-hidden="true" />
              <p>
                Workflow Designer <span aria-hidden="true">/</span> <b>{c.mock.name}</b>
              </p>
            </div>
            <div className={s.main}>
              <div className={s.palette}>
                <p>{c.mock.paletteTitle}</p>
                <ul>
                  {c.mock.palette.map((m, i) => (
                    <li key={m} style={vars({ "--i": i })}>
                      <i aria-hidden="true" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div ref={board} className={s.board}>
                <svg className={s.wires} viewBox={`0 0 ${BW} ${BH}`} preserveAspectRatio="none" aria-hidden="true">
                  {WIRES.map(([a, b], i) => (
                    <g key={i}>
                      <path className={s.wire} data-w={i} d={path(PLACE[a], PLACE[b])} vectorEffect="non-scaling-stroke" />
                      <path className={s.run} data-w={i} d={path(PLACE[a], PLACE[b])} pathLength={100} vectorEffect="non-scaling-stroke" style={vars({ "--i": i < 2 ? 0 : 1 })} />
                    </g>
                  ))}
                </svg>
                {c.mock.nodes.map((n, i) => (
                  <div
                    key={n.name}
                    className={s.node}
                    data-node
                    data-kind={i < 2 ? "in" : i === 2 ? "core" : i === 3 ? "if" : "out"}
                    style={{ left: `${(PLACE[i][0] / BW) * 100}%`, top: `${(PLACE[i][1] / BH) * 100}%`, ...vars({ "--i": i }) }}
                    onPointerDown={down(i)}
                    onPointerMove={move}
                    onPointerUp={up}
                    onPointerCancel={up}
                  >
                    <span className={s.nodeIn}>
                      <small>{n.kind}</small>
                      {n.name}
                    </span>
                  </div>
                ))}
                <span className={s.hint} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 4l13 7-6 1.800L10.500 19z" />
                  </svg>
                  {c.mock.hint}
                </span>
              </div>
            </div>
            <figcaption className={s.foot}>
              {c.mock.foot.map((f) => (
                <span key={f}>{f}</span>
              ))}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
