"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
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
};
export const Head = ({ eyebrow, title, lead, center, stack }: HeadProps) => (
  <div className={center ? s.headCenter : stack ? s.headStack : s.head}>
    <div className={s.headText}>
      <Reveal>
        <p className="kicker">{eyebrow}</p>
      </Reveal>
      <SplitHeading>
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

const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
  </svg>
);

// ---------- What a Quantum Machine is: the words, and the machine taken apart ----------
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
    </figure>
  );
}

export function DevMachine() {
  const c = developer.machine;
  return (
    <section id="machine" className={s.section} data-header="dark">
      <div className={`container ${s.anatomy}`}>
        <div>
          <Head eyebrow={c.eyebrow} title={c.title} lead={c.lead} stack />
          <Reveal className={s.note} y={24} rotateX={0} delay={0.15}>
            <p>{c.note}</p>
          </Reveal>
        </div>
        <Stack />
      </div>
    </section>
  );
}

// The small glass block (a machine), also drawn in DevWhy.
export const MiniCube = () => {
  const b = box(-10, -10, 0, 20, 20, 20, [18, 26]);
  return (
    <svg className={s.miniCube} viewBox="0 0 36 40" aria-hidden="true">
      <polygon points={b.left} data-f="l" />
      <polygon points={b.right} data-f="r" />
      <polygon points={b.top} data-f="t" />
    </svg>
  );
};

// ---------- What you need to get started: three steps beside the terminal that runs them ----------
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
                </div>
              </li>
            ))}
          </Reveal>
          <DevTerminal />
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
    <section ref={root} id="review" className={`${s.section} ${s.last}`} data-header="dark">
      <div className={`container ${s.review}`}>
        <div>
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
          <p className={s.tip}>
            <b>{R.tip.label}:</b> {R.tip.line}
          </p>
        </div>

        <Reveal className={s.certWrap} y={60} rotateX={0} delay={0.1}>
          <article
            className={s.cert}
            data-header="light"
            aria-label={`${R.card.kind} ${R.card.name}: ${R.card.status}`}
          >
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
              location="developer-review"
              className={s.pubMore}
            >
              {R.published.link.label}
            </More>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

