"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { More } from "@/components/ui/More";
import { useLive } from "@/components/platform/useLive";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { developer } from "@/content/developer";
import { DevTerminal } from "./DevTerminal";
import { box, iso, onTop, type Origin } from "./iso";
import s from "./DevSections.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const two = (n: number) => String(n).padStart(2, "0");

type HeadProps = {
  eyebrow: string;
  title: readonly string[];
  lead?: string;
  center?: boolean;
  stack?: boolean;
  light?: boolean;
};
const Head = ({ eyebrow, title, lead, center, stack, light }: HeadProps) => (
  <div className={center ? s.headCenter : stack ? s.headStack : s.head}>
    <div className={s.headText}>
      <Reveal>
        <p className={light ? `kicker ${s.kickerLight}` : "kicker"}>
          {eyebrow}
        </p>
      </Reveal>
      <SplitHeading className={light ? s.titleLight : undefined}>
        {title[0]} <br />
        <em>{title[1]}</em>
      </SplitHeading>
    </div>
    {lead && (
      <Reveal className={s.lead} delay={0.1}>
        <p>{lead}</p>
      </Reveal>
    )}
  </div>
);

// Line icons, 24 × 24.
const ICON: Record<string, ReactNode> = {
  portable: (
    <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5zM4 7.5l8 4.5 8-4.5M12 12v9" />
  ),
  modular: (
    <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 16.5h7M16.5 13v7" />
  ),
  scalable: <path d="M4 18h4v-5H4zM10 18h4V9h-4zM16 18h4V5h-4zM3 21h18" />,
  secure: (
    <path d="M12 3 5 6v5.5c0 4.2 2.9 7.8 7 9.5 4.1-1.7 7-5.3 7-9.5V6zM9 12l2.2 2.2L15.5 10" />
  ),
  install: <path d="M12 3v12M7 10.5l5 5 5-5M4 17v3h16v-3" />,
  docs: <path d="M6 3h9l4 4v14H6zM15 3v4h4M9 11.5h7M9 15h7M9 18.5h4" />,
  community: <path d="M4 5h13v9H9l-5 4zM17 9h3v9l-3-2.5h-6V14" />,
};
const Icon = ({ k }: { k: string }) => (
  <span className={s.icon} aria-hidden="true">
    <svg viewBox="0 0 24 24">{ICON[k]}</svg>
  </span>
);
const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
  </svg>
);

/** A command with a copy button. */
function CopyCmd({ cmd }: { cmd: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cmd);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {
      // Clipboard refused: the command stays on screen to copy by hand.
    }
  };
  return (
    <div className={s.cmd}>
      <code>
        <span aria-hidden="true">$</span> {cmd}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy the command: ${cmd}`}
        data-done={done || undefined}
      >
        {done ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

// ---------- What a Quantum Machine is: the machine taken apart, and what it is ----------
// The seven files as plates, 200 on a side, base first; they open out as the section arrives.
const ST: Origin = [230, 606];
const PW = 200;
const PT = 12;
const GAP = 72;
const WHAT = new Map<string, string>(
  developer.terminal.tree.map(([f, w]) => [f, w]),
);
const GLYPH: Record<string, string> = {
  Dockerfile: "FROM",
  "requirements.txt": "pip",
  "main.py": "def",
  "input.json": "{ }",
  "output.json": "{ }",
  "project.json": "{ }",
  "README.md": "#",
};
const FLOOR = [-4, -3, -2, -1, 0, 1, 2, 3, 4].flatMap((k) => [
  `M${iso(k * 50, -200, 0, ST).join(" ")} L${iso(k * 50, 200, 0, ST).join(" ")}`,
  `M${iso(-200, k * 50, 0, ST).join(" ")} L${iso(200, k * 50, 0, ST).join(" ")}`,
]);

function Stack() {
  const M = developer.machine.anatomy;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const plates = gsap.utils.toArray<SVGGElement>("[data-plate]", el);
        const labels = gsap.utils.toArray<SVGGElement>("[data-label]", el);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            end: "center 52%",
            scrub: 0.8,
          },
        });
        plates.forEach((p, i) =>
          tl.fromTo(
            p,
            { y: i * (GAP - 15) },
            { y: 0, ease: "none", duration: 1 },
            0,
          ),
        );
        tl.fromTo(
          labels,
          { autoAlpha: 0, x: -14 },
          { autoAlpha: 1, x: 0, ease: "none", duration: 0.4, stagger: 0.06 },
          0.45,
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <figure ref={ref} className={s.stack} aria-label={M.label}>
      <svg viewBox="0 0 660 720" aria-hidden="true">
        <defs>
          <radialGradient id="dm-floor" cx="0.35" cy="0.82" r="0.5">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="dm-fade">
            <rect width="660" height="720" fill="url(#dm-floor)" />
          </mask>
          <radialGradient id="dm-pool" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#3d7eff" stopOpacity="0.4" />
            <stop offset="1" stopColor="#3d7eff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dm-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#23262f" />
            <stop offset="1" stopColor="#14161b" />
          </linearGradient>
          <linearGradient id="dm-core" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7fa8ff" />
            <stop offset="1" stopColor="#2a55c9" />
          </linearGradient>
          <filter id="dm-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        <g className={s.floor} mask="url(#dm-fade)">
          {FLOOR.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <ellipse cx={ST[0]} cy={ST[1]} rx="250" ry="120" fill="url(#dm-pool)" />

        {M.order.map((file, i) => {
          const z = i * GAP;
          const b = box(-PW / 2, -PW / 2, z, PW, PW, PT, ST);
          const [ax, ay] = iso(PW / 2, -PW / 2, z + PT / 2, ST);
          const core = file === M.core;
          return (
            <g
              key={file}
              data-plate
              className={core ? `${s.plate} ${s.plateCore}` : s.plate}
            >
              {core && (
                <polygon
                  className={s.coreGlow}
                  points={b.top}
                  filter="url(#dm-blur)"
                />
              )}
              <polygon points={b.left} data-f="l" />
              <polygon points={b.right} data-f="r" />
              <polygon
                points={b.top}
                data-f="t"
                fill={core ? "url(#dm-core)" : "url(#dm-top)"}
              />
              <text
                className={s.glyph}
                transform={onTop(iso(-PW / 2, -PW / 2, z + PT, ST))}
                x="104"
                y="182"
              >
                {GLYPH[file]}
              </text>
              <g
                data-label
                className={core ? `${s.label} ${s.labelCore}` : s.label}
              >
                <path d={`M${ax + 10} ${ay} H${452}`} />
                <circle cx="456" cy={ay} r="3.5" />
                <text x="472" y={ay - 2} className={s.lname}>
                  {file}
                </text>
                <text x="472" y={ay + 17} className={s.lwhat}>
                  {WHAT.get(file)}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
      <figcaption className={s.stackCap}>
        <span aria-hidden="true">$</span> {developer.terminal.init}
      </figcaption>
    </figure>
  );
}

export function DevMachine() {
  const c = developer.machine;
  return (
    <section id="machine" className={s.section} data-header="dark">
      <div className="container">
        <Head eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
        <div className={s.anatomy}>
          <Stack />
          <Reveal
            as="ol"
            className={s.traits}
            stagger={0.08}
            y={36}
            rotateX={0}
          >
            {c.traits.map((t, i) => (
              <li key={t.key} className={s.trait}>
                <span className={s.traitNo} aria-hidden="true">
                  {two(i + 1)}
                </span>
                <div>
                  <h3 className={s.traitTitle}>
                    <Icon k={t.key} />
                    {t.title}
                  </h3>
                  <p className={s.cardLine}>{t.line}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ---------- Why build: each reason with its own small picture ----------
const PINGS: [number, number][] = [
  [168, 150],
  [262, 96],
  [356, 128],
  [420, 196],
  [226, 206],
];
const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
];
const MERID = [140, 242.5];
const PARALLEL: [number, number][] = [
  [234, 263],
  [150, 214.5],
  [88, 140],
];

function Globe() {
  return (
    <svg
      className={s.globe}
      viewBox="0 0 560 240"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="dw-sphere" cx="0.42" cy="0.2" r="0.75">
          <stop offset="0" stopColor="#1d2c52" />
          <stop offset="0.6" stopColor="#0d1222" />
          <stop offset="1" stopColor="#07090f" />
        </radialGradient>
        <clipPath id="dw-clip">
          <circle cx="280" cy="330" r="280" />
        </clipPath>
      </defs>
      <circle
        cx="280"
        cy="330"
        r="280"
        fill="url(#dw-sphere)"
        className={s.sphere}
      />
      <g clipPath="url(#dw-clip)" className={s.mesh}>
        <path d="M280 50V610" />
        {MERID.map((rx) => (
          <ellipse key={rx} cx="280" cy="330" rx={rx} ry="280" />
        ))}
        {PARALLEL.map(([y, hw]) => (
          <ellipse key={y} cx="280" cy={y} rx={hw} ry={hw * 0.12} />
        ))}
      </g>
      {LINKS.map(([a, b], i) => {
        const [x1, y1] = PINGS[a];
        const [x2, y2] = PINGS[b];
        return (
          <path
            key={i}
            className={s.arc}
            d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 70} ${x2} ${y2}`}
            style={vars({ "--i": i })}
          />
        );
      })}
      {PINGS.map(([x, y], i) => (
        <g key={i} style={vars({ "--i": i })}>
          <circle className={s.ring} cx={x} cy={y} r="14" />
          <circle className={s.ping} cx={x} cy={y} r="4" />
        </g>
      ))}
    </svg>
  );
}

const MiniCube = () => {
  const b = box(-10, -10, 0, 20, 20, 20, [18, 26]);
  return (
    <svg className={s.miniCube} viewBox="0 0 36 40" aria-hidden="true">
      <polygon points={b.left} data-f="l" />
      <polygon points={b.right} data-f="r" />
      <polygon points={b.top} data-f="t" />
    </svg>
  );
};

function Art({ k }: { k: string }) {
  const a = developer.why.art;
  if (k === "reach") return <Globe />;
  if (k === "earn")
    return (
      <div className={s.earn}>
        <div className={s.listing}>
          <p className={s.listHead}>
            <MiniCube />
            <b>{developer.hero.scene.machine}</b>
            <span>Marketplace</span>
          </p>
          <p className={s.pills}>
            {a.earn.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </p>
          <p className={s.spark}>
            {[26, 34, 30, 46, 52, 64, 82].map((h, i) => (
              <i key={i} style={vars({ "--h": `${h}%`, "--i": i })} />
            ))}
          </p>
        </div>
      </div>
    );
  if (k === "reuse")
    return (
      <div className={s.reuse}>
        <span className={s.reuseFrom}>
          <MiniCube />
        </span>
        <svg
          className={s.wires}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[12.5, 37.5, 62.5, 87.5].map((y, i) => (
            <path
              key={y}
              d={`M0 50 C 55 50 45 ${y} 100 ${y}`}
              style={vars({ "--i": i })}
            />
          ))}
        </svg>
        <ul>
          {a.reuse.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    );
  if (k === "versions")
    return (
      <div className={s.versions}>
        <ol>
          {a.versions.map((v, i) => (
            <li
              key={v}
              data-last={i === a.versions.length - 1 || undefined}
              style={vars({ "--i": i })}
            >
              <i />
              {v}
            </li>
          ))}
        </ol>
      </div>
    );
  return (
    <div className={s.together}>
      <p className={s.faces} aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} style={vars({ "--i": i })} />
        ))}
      </p>
      <p className={s.roles}>
        {a.together.map((x) => (
          <span key={x}>{x}</span>
        ))}
      </p>
    </div>
  );
}

export function DevWhy() {
  const W = developer.why;
  return (
    <section id="why" className={s.section} data-header="dark">
      <div className="container">
        <Head eyebrow={W.eyebrow} title={W.title} center />
        <Reveal as="ul" className={s.why} stagger={0.07} y={40} rotateX={0}>
          {W.cards.map((x) => (
            <li key={x.key} className={s.whyCard} data-key={x.key}>
              <div className={s.art}>
                <Art k={x.key} />
              </div>
              <div className={s.whyBody}>
                <h3 className={s.cardTitle}>{x.title}</h3>
                <p className={s.cardLine}>{x.line}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

// ---------- What you need to get started: three steps beside the terminal ----------
export function DevStart() {
  const root = useRef<HTMLElement>(null);
  const F = developer.start;
  useLive(root);
  return (
    <section ref={root} id="start" className={s.section} data-header="dark">
      <div className="container">
        <Head eyebrow={F.eyebrow} title={F.title} />
        <div className={s.start}>
          <Reveal as="ol" className={s.steps} stagger={0.1} y={30} rotateX={0}>
            {F.steps.map((x, i) => (
              <li key={x.key} className={s.step}>
                <span className={s.stepNo} aria-hidden="true">
                  {two(i + 1)}
                </span>
                <div className={s.stepBody}>
                  <h3 className={s.cardTitle}>{x.title}</h3>
                  <p className={s.cardLine}>{x.line}</p>
                  <div className={s.cmds}>
                    {x.code.map((cmd) => (
                      <CopyCmd key={cmd} cmd={cmd} />
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </Reveal>
          <div className={s.termWrap}>
            <DevTerminal />
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- The lifecycle: the stages scroll by, main.py stays and lights each one ----------
type Tok = [string, string];
const k = (t: string): Tok => ["kw", t];
const f = (t: string): Tok => ["fn", t];
const p = (t: string): Tok => ["", t];
const c = (t: string): Tok => ["cm", t];
const st = (t: string): Tok => ["str", t];
// [stage it belongs to, or -1] and its tokens; an empty array is a blank line.
const CODE: [number, Tok[]][] = [
  [-1, [k("from"), p(" quantum.CoreEngine "), k("import"), p(" CoreEngine")]],
  [-1, []],
  [-1, [k("class"), p(" "), f("MyMachine"), p("(CoreEngine):")]],
  [-1, [p("    input_data = {}")]],
  [-1, [p("    dependent_machine_data = {}")]],
  [-1, []],
  [0, [p("    "), k("def"), p(" "), f("receiving"), p("(self, input_data,")]],
  [0, [p("                  dependent_machine_data, callback): "), c("…")]],
  [
    1,
    [
      p("    "),
      k("def"),
      p(" "),
      f("pre_processing"),
      p("(self, callback): "),
      c("…"),
    ],
  ],
  [
    2,
    [
      p("    "),
      k("def"),
      p(" "),
      f("processing"),
      p("(self, callback): "),
      c("…"),
    ],
  ],
  [
    3,
    [
      p("    "),
      k("def"),
      p(" "),
      f("post_processing"),
      p("(self, callback): "),
      c("…"),
    ],
  ],
  [
    4,
    [
      p("    "),
      k("def"),
      p(" "),
      f("packaging_shipping"),
      p("(self, callback): "),
      c("…"),
    ],
  ],
  [-1, []],
  [-1, [k("if"), p(" __name__ == "), st('"__main__"'), p(":")]],
  [-1, [p("    machine = "), f("MyMachine"), p("()")]],
  [-1, [p("    machine."), f("start"), p("()")]],
];

function Scrolly() {
  const root = useRef<HTMLDivElement>(null);
  const L = developer.lifecycle;
  const [on, setOn] = useState(0);

  // The stage crossing the middle of the screen is the one lit.
  useEffect(() => {
    const steps = root.current?.querySelectorAll<HTMLElement>("[data-step]");
    if (!steps?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting)
            setOn(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-46% 0px -53% 0px" },
    );
    steps.forEach((x) => io.observe(x));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className={s.scrolly}>
      <ol className={s.lsteps}>
        {L.stages.map((x, i) => (
          <li
            key={x.key}
            data-step={i}
            className={s.lstep}
            data-on={on === i || undefined}
          >
            <span className={s.lnum} aria-hidden="true">
              {two(i + 1)}
            </span>
            <div>
              <code className={s.lfn}>{x.key}()</code>
              <h3 className={s.ltitle}>{x.title}</h3>
              <p className={s.lline}>{x.line}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className={s.stick}>
        <ol className={s.rail} aria-hidden="true">
          {L.stages.map((x, i) => (
            <li
              key={x.key}
              data-done={i <= on || undefined}
              data-on={i === on || undefined}
            >
              <i />
              <span>{x.title}</span>
            </li>
          ))}
        </ol>
        <figure
          className={s.code}
          aria-label="A Quantum Machine's main.py: a class that subclasses CoreEngine and defines its five stages"
        >
          <div className={s.codeBar}>
            <span className={s.dots} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <p>{L.file}</p>
            <p className={s.codeNow} aria-hidden="true">
              {two(on + 1)} / 05 · <b>{L.stages[on].key}()</b>
            </p>
          </div>
          <pre className={s.pre}>
            {CODE.map(([stage, toks], n) => (
              <span
                key={n}
                className={s.codeLine}
                data-on={stage === on || undefined}
              >
                <span className={s.ln} aria-hidden="true">
                  {n + 1}
                </span>
                <code>
                  {toks.length
                    ? toks.map(([cls, t], j) =>
                        cls ? (
                          <span key={j} className={s[cls]}>
                            {t}
                          </span>
                        ) : (
                          t
                        ),
                      )
                    : " "}
                </code>
              </span>
            ))}
          </pre>
        </figure>
      </div>
    </div>
  );
}

export function DevLifecycle() {
  const root = useRef<HTMLElement>(null);
  const L = developer.lifecycle;
  useLive(root);
  return (
    <section ref={root} id="lifecycle" className={s.section} data-header="dark">
      <div className="container">
        <Head eyebrow={L.eyebrow} title={L.title} lead={L.lead} />
        <Scrolly />
      </div>
    </section>
  );
}

// ---------- Start here: three doors, each with a glimpse of what is behind it ----------
function Preview({ k }: { k: string }) {
  if (k === "install")
    return (
      <div className={s.pvTerm} aria-hidden="true">
        <p>
          <span>$</span> {developer.terminal.install}
          <i />
        </p>
        <p className={s.pvOk}>
          <Tick /> quantum-machine installed
        </p>
      </div>
    );
  if (k === "docs")
    return (
      <div className={s.pvDocs} aria-hidden="true">
        <span className={s.pvSide}>
          {[70, 54, 62, 48, 58].map((w, i) => (
            <i
              key={i}
              style={vars({ "--w": `${w}%` })}
              data-on={i === 1 || undefined}
            />
          ))}
        </span>
        <span className={s.pvPage}>
          <b />
          {[92, 86, 94, 60].map((w, i) => (
            <i key={i} style={vars({ "--w": `${w}%` })} />
          ))}
          <em>
            <i />
            <i />
          </em>
        </span>
      </div>
    );
  return (
    <div className={s.pvChat} aria-hidden="true">
      <p data-side="l">
        <i />
        <span>
          <b style={vars({ "--w": "78%" })} />
          <b style={vars({ "--w": "52%" })} />
        </span>
      </p>
      <p data-side="r">
        <span>
          <b style={vars({ "--w": "64%" })} />
        </span>
        <i />
      </p>
      <p data-side="l">
        <i />
        <span>
          <b style={vars({ "--w": "70%" })} />
        </span>
      </p>
    </div>
  );
}

export function DevResources() {
  const R = developer.resources;
  return (
    <section id="resources" className={s.section} data-header="dark">
      <div className="container">
        <Head eyebrow={R.eyebrow} title={R.title} />
        <Reveal as="ul" className={s.res} stagger={0.08} y={40} rotateX={0}>
          {R.cards.map((x) => (
            <li key={x.key} className={s.resCard}>
              <div className={s.preview}>
                <Preview k={x.key} />
              </div>
              <div className={s.resBody}>
                <h3 className={s.cardTitle}>
                  <Icon k={x.key} />
                  {x.title}
                </h3>
                <p className={s.cardLine}>{x.line}</p>
                <More
                  href={x.href}
                  location="developer-resources"
                  className={s.resMore}
                >
                  {x.link}
                </More>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

// ---------- Review & approval: five checks, then the approved machine's card and seal ----------
function Seal({ text }: { text: string }) {
  return (
    <svg className={s.seal} viewBox="0 0 140 140" aria-hidden="true">
      <defs>
        <path
          id="dv-seal"
          d="M70 70 m-53 0 a53 53 0 1 1 106 0 a53 53 0 1 1 -106 0"
        />
      </defs>
      <circle className={s.sealRim} cx="70" cy="70" r="67" />
      <circle className={s.sealRim2} cx="70" cy="70" r="40" />
      <g className={s.sealSpin}>
        <text>
          <textPath href="#dv-seal">{text.toUpperCase()}</textPath>
        </text>
      </g>
      <path className={s.sealTick} d="M55 71.5 65.5 82 86 59" />
    </svg>
  );
}

export function DevReview() {
  const root = useRef<HTMLElement>(null);
  const R = developer.review;
  useLive(root);
  return (
    <section ref={root} id="review" className={s.section} data-header="dark">
      <div className={`container ${s.review}`}>
        <div className={s.reviewCopy}>
          <Head eyebrow={R.eyebrow} title={R.title} lead={R.lead} stack />
          <ol className={s.checks} data-io="top 80%">
            {R.checks.map((x, i) => (
              <li key={x} className={s.check} style={vars({ "--i": i })}>
                <span className={s.checkDot} aria-hidden="true">
                  <Tick />
                </span>
                <span className={s.checkNum} aria-hidden="true">
                  {two(i + 1)}
                </span>
                <h3 className={s.checkTitle}>{x}</h3>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className={s.certWrap} y={60} rotateX={0} delay={0.1}>
          <article
            className={s.cert}
            aria-label={`${R.card.kind} ${R.card.name}: ${R.card.status}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={s.guill}
              src="/brand/guilloche.svg"
              alt=""
              width={372}
              height={372}
              decoding="async"
            />
            <div className={s.certTop}>
              <p className={s.certKind}>{R.card.kind}</p>
              <p className={s.certStatus}>
                <i aria-hidden="true" />
                {R.card.status}
              </p>
            </div>
            <div className={s.certMid}>
              <p className={s.certName}>
                <MiniCube />
                {R.card.name}
              </p>
              <Seal text={R.card.seal} />
            </div>
            <p className={s.pubTitle}>{R.published.title}</p>
            <ul className={s.pubList}>
              {R.published.items.map((x) => (
                <li key={x}>
                  <Tick />
                  {x}
                </li>
              ))}
            </ul>
            <More
              href={R.published.link.href}
              tone="light"
              location="developer-review"
            >
              {R.published.link.label}
            </More>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

// ---------- Best practices, on the white stage, as a reviewer's list ----------
export function DevPractices() {
  const P = developer.practices;
  return (
    <section
      id="practices"
      className={`${s.section} ${s.last}`}
      data-header="dark"
    >
      <div className="container">
        <div className={s.stageWhite}>
          <Head eyebrow={P.eyebrow} title={P.title} stack light />
          <Reveal as="ol" className={s.pract} stagger={0.06} y={24} rotateX={0}>
            {P.items.map((x, i) => (
              <li key={x}>
                <span className={s.practNum} aria-hidden="true">
                  {two(i + 1)}
                </span>
                <span className={s.practText}>{x}</span>
                <code className={s.practTag} aria-hidden="true">
                  {P.tags[i]}
                </code>
                <span className={s.practTick} aria-hidden="true">
                  <Tick />
                </span>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
