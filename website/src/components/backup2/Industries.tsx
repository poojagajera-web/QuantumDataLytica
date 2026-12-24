"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { home } from "@/content/backup2/home";
import s from "./Industries.module.scss";

/**
 * 04 / Industries, in a white theme, on one screen. The five industries down the left;
 * in the middle each industry's own scene: its sources as white chips around a dark
 * "one clear view" card, wired in with data flowing along the wires, the card showing
 * the industry's outcome and a chart of its own (rooms booked, the day's appointments,
 * sales by store, performance against plan, the flow of orders); on the right, the
 * industry's promise and proof. The industries advance on their own until one is picked.
 */

type Tab = (typeof home.industries.tabs)[number];

const pad = (n: number) => String(n).padStart(2, "0");
const r1 = (n: number) => Math.round(n * 10) / 10;

// ---------- The scene (a 960 × 560 box) ----------
const CARD = { x: 270, y: 115, w: 420, h: 330 };
// Where each source sits (its centre), and where its wire meets the card.
const CHIPS: { x: number; y: number; ex: number; ey: number }[] = [
  { x: 112, y: 150, ex: CARD.x, ey: 190 },
  { x: 84, y: 280, ex: CARD.x, ey: 280 },
  { x: 112, y: 410, ex: CARD.x, ey: 370 },
  { x: 848, y: 205, ex: CARD.x + CARD.w, ey: 235 },
  { x: 848, y: 355, ex: CARD.x + CARD.w, ey: 325 },
];
const CHIP_HALF = 80;
const wire = (c: (typeof CHIPS)[number]) => {
  const left = c.x < CARD.x;
  const sx = c.x + (left ? CHIP_HALF : -CHIP_HALF);
  const k = left ? 46 : -46;
  return `M${sx} ${c.y} C${sx + k} ${c.y} ${c.ex - k} ${c.ey} ${c.ex} ${c.ey}`;
};
const WIRES = CHIPS.map(wire);

// ---------- Each industry's chart (viewBox 360 × 120) ----------
function Rooms() {
  // Tonight, floor by floor: booked rooms lit, a few still free, one just booked.
  const cells = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 18; c++) {
      const free = (r * 7 + c * 13) % 10 >= 8 || (r === 5 && c > 13);
      const just = r === 1 && c === 11;
      cells.push(
        <rect
          key={`${r}-${c}`}
          className={just ? s.cAccent : free ? s.cFree : s.cOn}
          x={c * 20}
          y={6 + r * 17}
          width="16"
          height="13"
          rx="3"
          style={{ "--d": `${(r * 18 + c) * 6}ms` } as CSSProperties}
        />,
      );
    }
  }
  return <>{cells}</>;
}

const SLOTS: [number, number][][] = [
  [[8, 9.5], [10, 12], [13, 14.5], [15, 17]],
  [[8.5, 10], [11, 12.5], [14, 16]],
  [[8, 11], [12, 13], [13.5, 15], [16, 18]],
  [[9, 10.5], [11, 13], [14.5, 17.5]],
  [[8, 9], [9.5, 12.5], [13, 14], [15, 16.5]],
];
function Appointments() {
  const x = (h: number) => r1(34 + ((h - 8) / 10) * 322);
  return (
    <>
      {SLOTS.map((row, r) => (
        <g key={r}>
          <text className={s.cTag} x="0" y={14 + r * 22}>
            {`R${r + 1}`}
          </text>
          <path className={s.cRule} d={`M34 ${r1(10 + r * 22)}H356`} />
          {row.map(([a, b], k) => (
            <rect
              key={k}
              className={b <= 13.5 ? s.cOn : s.cFree}
              x={x(a)}
              y={3 + r * 22}
              width={r1(x(b) - x(a) - 3)}
              height="14"
              rx="4"
              style={{ "--d": `${(r * 4 + k) * 40}ms` } as CSSProperties}
            />
          ))}
        </g>
      ))}
      <path className={s.cNow} d={`M${x(13.5)} 0V112`} />
      <circle className={s.cNowDot} cx={x(13.5)} cy="0" r="3.5" />
    </>
  );
}

const STORES = [0.62, 0.78, 0.96, 0.54, 0.7, 0.46];
function Stores() {
  return (
    <>
      {STORES.map((v, k) => (
        <g key={k}>
          <text className={s.cTag} x="0" y={11 + k * 19}>
            {`Store ${k + 1}`}
          </text>
          <rect className={s.cTrack} x="64" y={2 + k * 19} width="292" height="11" rx="5.5" />
          <rect
            className={`${s.cBar} ${k === 2 ? s.cAccent : s.cOn}`}
            x="64"
            y={2 + k * 19}
            width={r1(292 * v)}
            height="11"
            rx="5.5"
            style={{ "--d": `${k * 60}ms` } as CSSProperties}
          />
        </g>
      ))}
    </>
  );
}

const PERF = [0.3, 0.34, 0.31, 0.4, 0.44, 0.42, 0.5, 0.56, 0.54, 0.63, 0.7, 0.78];
function Performance() {
  const pts = PERF.map((v, k) => [r1(4 + k * 31.6), r1(108 - v * 100)] as const);
  const line = pts.map(([x, y], k) => `${k ? "L" : "M"}${x} ${y}`).join("");
  const [ex, ey] = pts[pts.length - 1];
  return (
    <>
      <path className={s.cRule} d="M0 108.5H360" />
      <path className={s.cPlan} d="M4 72L352 44" />
      <text className={s.cTag} x="356" y="38" textAnchor="end">
        Plan
      </text>
      <path className={s.cArea} d={`${line}L${ex} 108L4 108Z`} />
      <path className={s.cLine} d={line} pathLength={1} />
      <circle className={s.cEnd} cx={ex} cy={ey} r="4.5" />
    </>
  );
}

const FLOW = [
  { n: "Suppliers", v: "1,260" },
  { n: "Production", v: "1,232" },
  { n: "Quality", v: "1,226" },
  { n: "Inventory", v: "1,214" },
  { n: "Delivery", v: "1,198" },
];
function Orders() {
  return (
    <>
      <path className={s.cRule} d="M24 46H336" />
      <path className={s.cFlow} d="M24 46H336" pathLength={1} />
      {FLOW.map((f, k) => {
        const x = 24 + k * 78;
        return (
          <g key={f.n}>
            <circle className={k === FLOW.length - 1 ? s.cStopAccent : s.cStop} cx={x} cy="46" r="9" />
            <text className={s.cVal} x={x} y="84" textAnchor="middle">
              {f.v}
            </text>
            <text className={s.cTag} x={x} y="104" textAnchor="middle">
              {f.n}
            </text>
          </g>
        );
      })}
    </>
  );
}

const CHARTS = [Rooms, Appointments, Stores, Performance, Orders];

function Scene({ i, tab }: { i: number; tab: Tab }) {
  const Chart = CHARTS[i];
  const sources = tab.nodes.slice(0, 5);
  const outcome = tab.nodes[5];
  return (
    <div className={s.scene}>
      <svg className={s.wires} viewBox="0 0 960 560" aria-hidden="true">
        {WIRES.map((d, k) => (
          <g key={k}>
            <path className={s.wire} d={d} pathLength={1} style={{ "--i": k } as CSSProperties} />
            <circle className={s.port} cx={CHIPS[k].ex} cy={CHIPS[k].ey} r="4" style={{ "--i": k } as CSSProperties} />
          </g>
        ))}
      </svg>
      {/* Data flowing in along each wire. */}
      {WIRES.map((d, k) => (
        <i key={k} className={s.flow} style={{ offsetPath: `path("${d}")`, "--i": k } as CSSProperties} aria-hidden="true" />
      ))}

      <ul className={s.chips} aria-label={`${tab.name}: what comes together`}>
        {sources.map((name, k) => (
          <li
            key={name}
            className={s.chip}
            style={{ left: CHIPS[k].x, top: CHIPS[k].y, "--i": k } as CSSProperties}
          >
            <i aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>

      <div className={s.card} style={{ left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h }}>
        <div className={s.cardTop}>
          <span className={s.live}>
            <i aria-hidden="true" /> One clear view
          </span>
          <span className={s.cardName}>{tab.name}</span>
        </div>
        <p className={s.outcome}>{outcome}</p>
        <p className={s.metric}>
          {tab.view.metric}
          <span className={s.delta}>
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M6 9.5V2.5M3 5.5 6 2.5l3 3" />
            </svg>
            {tab.view.delta}
          </span>
        </p>
        <svg className={s.chart} viewBox="0 0 360 120" aria-hidden="true">
          <Chart />
        </svg>
        <p className={s.caption}>{tab.view.chart}</p>
      </div>
    </div>
  );
}

export function Industries() {
  const root = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  // Industries advance on their own until the visitor picks one.
  const [auto, setAuto] = useState(true);
  const id = useId();
  const { industries } = home;
  const count = industries.tabs.length;
  const tab = industries.tabs[active];
  const panelId = `${id}-panel`;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        el.setAttribute("data-motion", "");
        // The timer only runs while the section is well in view; it opens once, as it comes in.
        const run = ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 40%",
          onToggle: (st) => el.toggleAttribute("data-run", st.isActive),
        });
        const intro = ScrollTrigger.create({
          trigger: el,
          start: "top 70%",
          once: true,
          onEnter: () => el.setAttribute("data-in", ""),
        });
        return () => {
          run.kill();
          intro.kill();
          ["data-motion", "data-run", "data-in"].forEach((a) => el.removeAttribute(a));
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // The scene is drawn at 960 × 560 (its content about 930 × 350); it scales down to fit
  // the panel between the list and the story (--fit). Phones lay it out as a column instead.
  useEffect(() => {
    const panel = root.current?.querySelector<HTMLElement>("[data-panel]");
    if (!panel) return;
    const ro = new ResizeObserver(() => {
      // (In the stacked layout the panel takes its height from --fit, so only its width counts.)
      const stacked = getComputedStyle(panel).position !== "absolute";
      const fit = Math.min(1, (panel.clientWidth - 16) / 930, stacked ? 1 : (panel.clientHeight - 16) / 350);
      panel.style.setProperty("--fit", String(Math.max(0.3, Math.round(fit * 1000) / 1000)));
    });
    ro.observe(panel);
    return () => ro.disconnect();
  }, []);

  // Where the tabs run in one row wider than the stage (tablets), the chosen one glides into
  // view (only the row scrolls, never the page).
  useEffect(() => {
    const t = tabRefs.current[active];
    const row = t?.parentElement;
    if (!t || !row || row.scrollWidth <= row.clientWidth + 1) return;
    const left = row.scrollLeft + t.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - t.offsetWidth) / 2;
    row.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [active]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const map: Record<string, number> = {
      ArrowDown: (i + 1) % count,
      ArrowRight: (i + 1) % count,
      ArrowUp: (i - 1 + count) % count,
      ArrowLeft: (i - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    pick(map[e.key]);
    tabRefs.current[map[e.key]]?.focus();
  };

  return (
    <section ref={root} id="industries" className={`section ${s.industries}`} data-header="dark" data-auto={auto ? "" : undefined}>
      <div className={`container ${s.inner}`}>
        <div className={s.head}>
          <p className="kicker">{industries.eyebrow}</p>
          <SplitHeading className={s.title}>
            Different businesses. Different challenges. <br />
            <em>The same need for clarity.</em>
          </SplitHeading>
        </div>

        <div className={s.stage} data-stage>
          <span key={`word-${active}`} className={s.word} style={{ "--len": tab.name.length } as CSSProperties} aria-hidden="true">
            {tab.name}
          </span>

          <div className={s.side}>
            <p className={s.sideLabel} aria-hidden="true">
              Choose an industry
            </p>
            <div className={s.tabs} role="tablist" aria-orientation="vertical" aria-label="Industries">
              {industries.tabs.map((t, i) => (
                <button
                  key={t.name}
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls={panelId}
                  tabIndex={active === i ? 0 : -1}
                  className={s.tab}
                  style={{ "--i": i } as CSSProperties}
                  onClick={() => pick(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  <span className={s.rail} aria-hidden="true">
                    <span
                      className={s.fill}
                      onAnimationEnd={(e) => {
                        if (e.target === e.currentTarget && auto) setActive((a) => (a + 1) % count);
                      }}
                    />
                  </span>
                  <span className={s.idx} aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <span className={s.name}>{t.name}</span>
                  <span className={s.go} aria-hidden="true">
                    <svg viewBox="0 0 16 16">
                      <path d="M6 3.5 10.5 8 6 12.5" />
                    </svg>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className={s.panel} data-panel role="tabpanel" id={panelId} aria-labelledby={`${id}-tab-${active}`} tabIndex={0}>
            <Scene key={active} i={active} tab={tab} />
          </div>

          <div className={s.story}>
            <p className={s.count} aria-hidden="true">
              {pad(active + 1)} <i>/</i> {pad(count)}
            </p>
            <p key={`line-${active}`} className={s.promise}>
              {tab.line}
            </p>
            <p key={`meta-${active}`} className={s.meta} aria-hidden="true">
              <span>
                <b>{tab.nodes.length}</b> sources
              </span>
              <i />
              <span>
                <b>1</b> clear view
              </span>
            </p>
            {"proof" in tab && tab.proof && (
              <div key={`proof-${active}`} className={s.proof}>
                <span className={s.proofStat}>{tab.proof.stat}</span>
                <span className={s.proofText}>{tab.proof.text}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
