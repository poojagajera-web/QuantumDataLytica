"use client";

import { Fragment, useRef, type CSSProperties } from "react";
import { gsap, keepCssTransforms, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { home } from "@/content/backup";
import s from "./Signal.module.scss";

// ---------- The trace ----------
// One question goes in. A single thread leaves the send button and runs down the rail,
// one stop per step of the chain. At each stop a branch crosses to the deck on the right,
// where that step's finding lands as a card; the card before it settles back behind it,
// so the findings stack up in depth. The last stop is the answer. The SCSS mirrors the
// frame's coordinates (all in px, relative to the 1600 × 800 frame).
const ROW_TOP = 250;
const PITCH = 70;
const START_Y = 158; // bottom of the send button
const nodeY = (i: number) => ROW_TOP + PITCH * i + PITCH / 2;

// The scroll story, as a share of the scrubbed distance.
const TYPED = 0.065; // the question is typed
const SENT = 0.078; // and sent
const FIRST = 0.09; // the first step starts
const LEN = 0.118; // each step: the thread descends, the branch crosses, the card lands
const STEPS = 7; // six findings and the answer

const clamp = gsap.utils.clamp(0, 1);
const sine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);

// ---------- Readouts ----------
// Each finding card carries one crisp picture (viewBox 620 × 238). Bars and cells are drawn
// at full size and scaled up from their base when the card lights (`grow`, set in the SCSS).
const fix = (v: number) => v.toFixed(2);
const idx = (i: number): CSSProperties => ({ "--i": i }) as CSSProperties;

// Revenue: a month of days against last month's level; the weekends fall away.
const MONTH = Array.from({ length: 30 }, (_, k) => {
  if (k % 7 >= 5) return 0.52 - Math.floor(k / 7) * 0.05;
  return 0.7 + 0.04 * Math.sin(k * 1.7);
});

// Customers: visits per weekday, this month against last.
const WEEK = [
  { d: "Mon", now: 0.7, was: 0.7 },
  { d: "Tue", now: 0.66, was: 0.67 },
  { d: "Wed", now: 0.72, was: 0.71 },
  { d: "Thu", now: 0.69, was: 0.69 },
  { d: "Fri", now: 0.78, was: 0.79 },
  { d: "Sat", now: 0.58, was: 0.93 },
  { d: "Sun", now: 0.5, was: 0.82 },
];

// Timing: how busy each day is, by two-hour slots.
const SLOTS = ["08", "10", "12", "14", "16", "18"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const heat = (d: number, r: number) => {
  const peak = [0.13, 0.21, 0.27, 0.2, 0.16, 0.11][r];
  return d >= 5 ? (r === 1 || r === 2 ? 0.08 : peak * 0.8) : peak;
};

// Patterns: the same week three times; the weekend always drops.
const WEEKS = [
  [0.7, 0.72, 0.68, 0.71, 0.69, 0.34, 0.31],
  [0.72, 0.7, 0.7, 0.68, 0.71, 0.32, 0.28],
  [0.69, 0.71, 0.72, 0.7, 0.68, 0.3, 0.26],
];
const weekPath = (w: number[]) => w.map((v, k) => `${k ? "L" : "M"}${fix(8 + k * 28.7)} ${fix(206 - v * 180)}`).join("");

const BRANCHES = [
  { n: "Branch 1", v: 2 },
  { n: "Branch 2", v: -18 },
  { n: "Branch 3", v: -1 },
  { n: "Branch 4", v: 3 },
  { n: "Branch 5", v: 0 },
];
const PRODUCTS = ["Cold brew 12-pack", "Oat milk 1L", "House blend 1kg"];

function Readout({ i }: { i: number }) {
  if (i === 1) {
    return (
      <div className={s.rows} aria-hidden="true">
        {BRANCHES.map((b, k) => (
          <div key={b.n} className={s.brow} data-hot={b.v === -18 ? "" : undefined} style={idx(k)}>
            <span className={s.bname}>{b.n}</span>
            <span className={s.btrack}>
              <i className={s.bzero} />
              {b.v !== 0 && (
                <i
                  className={`${s.bbar} ${s.growX}`}
                  data-neg={b.v < 0 ? "" : undefined}
                  style={{ width: `${(Math.abs(b.v) / 18) * 46}%`, ...(b.v < 0 ? { right: "50%", transformOrigin: "100% 50%" } : { left: "50%", transformOrigin: "0 50%" }), ...idx(k) }}
                />
              )}
            </span>
            <span className={s.bval}>{b.v > 0 ? `+${b.v}%` : b.v < 0 ? `−${-b.v}%` : "0%"}</span>
          </div>
        ))}
      </div>
    );
  }
  if (i === 3) {
    return (
      <div className={s.rows} aria-hidden="true" data-tall="">
        {PRODUCTS.map((p, k) => (
          <div key={p} className={s.prow} style={idx(k)}>
            <span className={s.prank}>{`0${k + 1}`}</span>
            <span className={s.pname}>{p}</span>
            <span className={s.pstock}>
              {Array.from({ length: 12 }, (_, t) => (
                <i key={t} />
              ))}
            </span>
            <span className={s.ptag}>Out of stock</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <svg className={s.readout} viewBox="0 0 620 268" aria-hidden="true">
      {i === 0 && (
        <>
          <path className={s.axis} d="M0 246.5H620" />
          {MONTH.map((v, k) => (
            <rect
              key={k}
              className={`${s.grow} ${v < 0.6 ? s.hot : s.ink}`}
              style={idx(k)}
              x={fix(k * 20.6)}
              y={fix(246 - v * 218)}
              width="13"
              height={fix(v * 218)}
              rx="2.5"
            />
          ))}
          <path className={s.dash} d={`M0 ${fix(246 - 0.7 * 218)}H620`} />
          <text className={s.tag} x="620" y={fix(246 - 0.7 * 218 - 9)} textAnchor="end">
            Last month
          </text>
        </>
      )}
      {i === 2 && (
        <>
          <path className={s.axis} d="M0 246.5H620" />
          {WEEK.map((w, k) => {
            const x = 8 + k * 90;
            const weekend = k >= 5;
            return (
              <g key={w.d}>
                {weekend && <rect className={s.ghost} x={x} y={fix(246 - w.was * 218)} width="52" height={fix(w.was * 218)} rx="4" />}
                <rect className={`${s.grow} ${weekend ? s.hot : s.ink}`} style={idx(k)} x={x} y={fix(246 - w.now * 218)} width="52" height={fix(w.now * 218)} rx="4" />
                <text className={s.tag} x={x + 26} y="264" textAnchor="middle">
                  {w.d}
                </text>
              </g>
            );
          })}
        </>
      )}
      {i === 4 && (
        <>
          {DAYS.map((d, c) => (
            <text key={d} className={s.tag} x={54 + c * 80 + 36} y="12" textAnchor="middle">
              {d}
            </text>
          ))}
          {SLOTS.map((h, r) => (
            <Fragment key={h}>
              <text className={s.tag} x="0" y={fix(24 + r * 39 + 22)}>
                {h}
              </text>
              {DAYS.map((d, c) => {
                const hot = c >= 5 && (r === 1 || r === 2);
                return (
                  <rect
                    key={d}
                    className={`${s.cell} ${hot ? s.hotCell : ""}`}
                    style={{ ...idx(c + r), "--a": fix(heat(c, r)) } as CSSProperties}
                    x={54 + c * 80}
                    y={24 + r * 39}
                    width="72"
                    height="33"
                    rx="6"
                  />
                );
              })}
            </Fragment>
          ))}
          <rect className={s.frameLine} x={54 + 5 * 80 - 5} y={24 + 39 - 5} width="162" height="83" rx="9" />
        </>
      )}
      {i === 5 &&
        WEEKS.map((w, k) => (
          <g key={k} transform={`translate(${k * 216} 0)`}>
            <rect className={s.band} x="8" y="6" width="57.4" height="204" rx="4" />
            <path className={s.axis} d="M0 220.5H200" />
            <path className={s.trace} d={weekPath(w)} style={idx(k)} />
            <circle className={s.dip} cx={fix(8 + 6 * 28.7)} cy={fix(206 - w[6] * 180)} r="5" />
            <text className={s.tag} x="0" y="258">
              {`Weekend ${k + 1}`}
            </text>
          </g>
        ))}
    </svg>
  );
}

type Stat = (typeof home.signal.steps)[number]["stat"];
const statText = (st: Stat) => ("text" in st ? st.text : `${st.pre}${st.n}${st.suf}`);

export function Signal() {
  const root = useRef<HTMLElement>(null);
  const { signal } = home;
  const { answer } = signal;
  const rows = [...signal.steps, answer];

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      // The pinned scene from 1200px up (scaled to the screen in CSS); below that, the plain sequence.
      mm.add(`(min-width: 1200px) and ${MQ.motion}`, () => {
        const one = (sel: string) => el.querySelector<HTMLElement>(sel)!;
        const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, el);
        const frame = one("[data-frame]");
        const fill = one("[data-fill]");
        const spark = one("[data-spark]");
        const slot = one("[data-slot]");
        const cards = all("[data-card]");
        const rowEls = all("[data-row]");
        const branches = all("[data-branch]");
        const chars = all("[data-ch]");
        const counts = cards.map((c) => Array.from(c.querySelectorAll<HTMLElement>("[data-n]")));

        keepCssTransforms([frame]); // CSS scales it to the screen.
        el.setAttribute("data-live", "");

        const setDrift = gsap.quickSetter(frame, "y", "px");
        const setFill = gsap.quickSetter(fill, "scaleY");
        const setSparkY = gsap.quickSetter(spark, "y", "px");
        const setSparkO = gsap.quickSetter(spark, "opacity");
        const setSlotO = gsap.quickSetter(slot, "opacity");
        const setBranch = branches.map((b) => gsap.quickSetter(b, "scaleX"));
        const setCardY = cards.map((c) => gsap.quickSetter(c, "y", "px"));
        const setCardS = cards.map((c) => gsap.quickSetter(c, "scale"));
        const setCardO = cards.map((c) => gsap.quickSetter(c, "opacity"));

        const shown = cards.map(() => true);
        const on = cards.map(() => false);
        const lit = rowEls.map(() => false);
        const shownCount = counts.map((list) => list.map(() => -1));
        const flags = { sent: false, end: false, typed: -1 };
        const total = chars.length;

        // How far a card has receded: 1 at full size, fading as others stack up in front.
        const recede = (d: number) => (d <= 1 ? 1 - 0.62 * d : d <= 2 ? 0.38 - 0.26 * (d - 1) : Math.max(0, 0.12 - 0.12 * (d - 2)));

        const render = (p: number) => {
          // The question is typed, then sent.
          const typed = Math.round(total * clamp(p / TYPED));
          if (typed !== flags.typed) {
            const lo = Math.min(typed, flags.typed < 0 ? 0 : flags.typed);
            const hi = Math.max(typed, flags.typed);
            for (let k = Math.max(0, lo - 1); k < Math.min(total, hi + 1); k++) {
              chars[k].toggleAttribute("data-on", k < typed);
              chars[k].toggleAttribute("data-last", k === typed - 1);
            }
            el.toggleAttribute("data-typing", typed > 0);
            flags.typed = typed;
          }
          const sent = p >= SENT;
          if (sent !== flags.sent) {
            flags.sent = sent;
            el.toggleAttribute("data-sent", sent);
          }

          // The thread: down the rail to each stop in turn, a branch across, a card landing.
          let y = START_Y;
          const a: number[] = [];
          for (let k = 0; k < STEPS; k++) {
            const u = (p - (FIRST + k * LEN)) / LEN;
            const from = k === 0 ? START_Y : nodeY(k - 1);
            if (u > 0) y = from + (nodeY(k) - from) * sine(clamp(u / 0.42));
            a.push(sine(clamp((u - 0.46) / 0.34)));
            setBranch[k](sine(clamp((u - 0.38) / 0.14)));
            const reached = u >= 0.42;
            if (reached !== lit[k]) {
              lit[k] = reached;
              rowEls[k].toggleAttribute("data-lit", reached);
            }
            // Figures count up once their card has landed.
            const c = sine(clamp((u - 0.5) / 0.4));
            counts[k].forEach((n, m) => {
              const target = Number(n.dataset.n);
              const v = Math.round(target * c);
              if (v !== shownCount[k][m]) {
                shownCount[k][m] = v;
                n.textContent = `${n.dataset.pre ?? ""}${v}${n.dataset.suf ?? ""}`;
              }
            });
          }
          setDrift((0.5 - p) * 28);
          setFill(clamp((y - START_Y) / (nodeY(STEPS - 1) - START_Y)));
          setSparkY(y);
          setSparkO(clamp((p - SENT) / 0.012));

          // The deck: each card rises into place, and settles back as the next one lands.
          setSlotO(1 - a[0]);
          cards.forEach((card, j) => {
            let d = 0;
            for (let m = j + 1; m < STEPS; m++) d += a[m];
            // The findings behind the answer fade away as it lands, so none peeks above it.
            const o = a[j] * recede(d) * (j < STEPS - 1 ? 1 - a[STEPS - 1] : 1);
            setCardY[j]((1 - a[j]) * 58 - Math.min(d, 3) * 25);
            setCardS[j](1 - 0.04 * Math.min(d, 3));
            setCardO[j](o);
            const visible = o > 0.004;
            if (visible !== shown[j]) {
              shown[j] = visible;
              card.style.visibility = visible ? "" : "hidden";
            }
            const lightUp = a[j] > 0.55;
            if (lightUp !== on[j]) {
              on[j] = lightUp;
              card.toggleAttribute("data-on", lightUp);
            }
          });

          // The ledger dissolves into the takeaway.
          const end = p >= 0.915;
          if (end !== flags.end) {
            flags.end = end;
            el.toggleAttribute("data-end", end);
          }
        };
        render(0);

        const state = { p: 0 };
        const tween = gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => render(state.p),
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // The frame fades up as the section comes into view.
        const arrive = ScrollTrigger.create({
          trigger: el,
          start: "top 82%",
          once: true,
          onEnter: () => el.setAttribute("data-in", ""),
        });
        if (arrive.progress > 0 || arrive.isActive) el.setAttribute("data-in", "");

        return () => {
          arrive.kill();
          tween.scrollTrigger?.kill();
          tween.kill();
          ["data-live", "data-sent", "data-end", "data-in", "data-typing"].forEach((n) => el.removeAttribute(n));
          chars.forEach((c) => {
            c.removeAttribute("data-on");
            c.removeAttribute("data-last");
          });
          [...cards, ...rowEls].forEach((n) => {
            n.removeAttribute("data-on");
            n.removeAttribute("data-lit");
            n.style.removeProperty("visibility");
          });
          counts.flat().forEach((n) => (n.textContent = `${n.dataset.pre ?? ""}${n.dataset.n}${n.dataset.suf ?? ""}`));
          gsap.set([frame, fill, spark, slot, ...branches, ...cards], { clearProps: "transform,opacity" });
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const words = signal.question.split(" ");
  let at = 0;

  return (
    <section ref={root} id="signal" aria-labelledby="signal-title" className={`section ${s.signal}`} data-header="dark">
      <div className={s.stage}>
        <div className={s.frame} data-frame>
          <div className={s.head}>
            <p className="kicker">{signal.eyebrow}</p>
          </div>

          <div className={s.ask}>
            {/* Before the question is typed (live only). */}
            <span className={s.placeholder} aria-hidden="true">
              {signal.placeholder}
            </span>
            <h2 id="signal-title" className={s.question} aria-label={signal.question}>
              {words.map((w, wi) => (
                <Fragment key={wi}>
                  <span className={s.word} aria-hidden="true">
                    {Array.from(w).map((c) => (
                      <span key={at++} className={s.ch} data-ch>
                        {c}
                      </span>
                    ))}
                  </span>
                  {wi < words.length - 1 && " "}
                </Fragment>
              ))}
            </h2>
            <span className={s.send} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
              </svg>
            </span>
          </div>

          {/* The thread's route: the rail, the stops along it, and a branch from each. */}
          <span className={s.rail} aria-hidden="true">
            <i data-fill />
          </span>
          {rows.map((_, k) => (
            <span key={k} className={s.branch} style={{ "--y": `${nodeY(k)}px` } as CSSProperties} aria-hidden="true">
              <i data-branch />
            </span>
          ))}
          <span className={s.spark} data-spark aria-hidden="true" />

          <ol className={s.ledger} aria-label={signal.eyebrow}>
            {rows.map((row, k) => (
              <li key={row.name} className={s.row} data-row data-kind={k === rows.length - 1 ? "answer" : undefined} style={{ "--i": k } as CSSProperties}>
                <span className={s.rowText}>
                  <span className={s.rowName}>{row.name}</span>
                  <span className={s.chip}>{row.chip}</span>
                </span>
                <span className={s.node} aria-hidden="true" />
              </li>
            ))}
          </ol>

          <div className={s.deck}>
            <span className={s.slot} data-slot aria-hidden="true">
              Findings appear here
            </span>
            {signal.steps.map((step, k) => (
              <div key={step.name} className={s.card} data-card data-kind="finding">
                <div className={`${s.cTop} ${s.rv}`} style={idx(0)}>
                  <span className={s.cIdx}>{`0${k + 1} / 06`}</span>
                  <span className={s.cName}>{step.name}</span>
                  <span className={s.status}>
                    <i /> Signal found
                  </span>
                </div>
                <span className={s.ruler} aria-hidden="true" />
                <div className={s.stat}>
                  {"text" in step.stat ? (
                    <span className={`${s.big} ${s.rv}`} style={idx(1)}>
                      {step.stat.text}
                    </span>
                  ) : (
                    <span
                      className={`${s.big} ${s.rv}`}
                      style={idx(1)}
                      data-n={step.stat.n}
                      data-pre={step.stat.pre}
                      data-suf={step.stat.suf}
                      data-neg={k < 3 ? "" : undefined}
                    >
                      {statText(step.stat)}
                    </span>
                  )}
                  <span className={`${s.lab} ${s.rv}`} style={idx(2)}>
                    {step.label}
                  </span>
                </div>
                <div className={`${s.vis} ${s.rv}`} style={idx(3)}>
                  <Readout i={k} />
                </div>
                <p className={`${s.line} ${s.rv}`} style={idx(4)}>
                  {step.line}
                </p>
              </div>
            ))}

            <div className={`${s.card} ${s.answer}`} data-card data-kind="answer">
              <div className={`${s.cTop} ${s.rv}`} style={idx(0)}>
                <span className={s.cIdx}>07 / 07</span>
                <span className={s.cName}>{answer.name}</span>
                <span className={`${s.status} ${s.good}`}>
                  <i /> {answer.tag}
                </span>
              </div>
              <span className={s.ruler} aria-hidden="true" />
              <p className={`${s.aTitle} ${s.rv}`} style={idx(1)}>
                {answer.title}
              </p>
              <p className={`${s.aCause} ${s.rv}`} style={idx(2)}>
                {answer.cause}
              </p>
              <ol className={`${s.aTrail} ${s.rv}`} style={idx(3)} aria-label="How the signal ran">
                {answer.trail.map((tr) => (
                  <li key={tr}>{tr}</li>
                ))}
              </ol>
              <dl className={`${s.aStats} ${s.rv}`} style={idx(4)}>
                {answer.stats.map((st) => (
                  <div key={st.label}>
                    <dd data-n={st.n} data-pre={st.pre} data-suf={st.suf}>{`${st.pre}${st.n}${st.suf}`}</dd>
                    <dt>{st.label}</dt>
                  </div>
                ))}
              </dl>
              <div className={`${s.aNext} ${s.rv}`} style={idx(5)}>
                <div>
                  <span className={s.aLabel}>{answer.nextLabel}</span>
                  <p>{answer.next}</p>
                </div>
                <span className={s.cta}>
                  {answer.cta}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          <p className={`statement ${s.closing}`}>{signal.closing}</p>
        </div>
      </div>
    </section>
  );
}
