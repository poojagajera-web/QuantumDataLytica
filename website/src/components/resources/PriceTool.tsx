"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { priceCalculator, RATES } from "@/content/priceCalculator";
import s from "./PriceCalculator.module.scss";

// The calculator, for one run (user, 2026-12-11: light theme, "redesign this in premium way",
// then "remove workflows and runs per workflows" and "give me price result that depends on ram,
// cpu, minutes"). One porcelain surface: on the left the run's CPU, RAM and minutes, each a large
// figure over a grey segmented choice (the minutes figure can be typed); on the right one tinted
// pane: a porcelain ring of one hour (a mark a minute) lit cobalt for the run's minutes, with an
// amber second lap past the hour; beside it CPU and RAM time, each with its sum; under them the
// bill on black: CPU and RAM time times your rate, and the price per run, on request until a
// rate is set. CPU time = minutes × vCPU; RAM time = minutes × GB; price = each times its rate.

const C = priceCalculator.calc;
const HOUR = 60;

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const one = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
// A run costs fractions of a cent to a few dollars: show up to five decimals.
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 5 });
const rate = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 6 });

/** Minutes and the like: a decimal under 10, whole numbers above. */
const amount = (n: number) => (n < 10 ? one.format(n) : whole.format(n));

/** A number field, kept as text while typed and read as a number. */
function useFigure(initial: number, min: number, max: number) {
  const [text, setText] = useState(String(initial));
  const parsed = Number.parseFloat(text);
  const value = Number.isFinite(parsed) ? Math.min(Math.max(parsed, min), max) : min;
  return { text, setText, value, fix: () => setText(String(+value.toFixed(2))) };
}

/** A segmented choice (native radios, so the arrow keys move between them); the white thumb slides. */
function Choice<T extends string | number>({
  name,
  label,
  options,
  value,
  onChange,
  text = (v) => String(v),
}: {
  name: string;
  label: string;
  options: readonly T[];
  value: T | null;
  onChange: (v: T) => void;
  text?: (v: T) => string;
}) {
  const k = value === null ? -1 : options.indexOf(value);
  return (
    <span
      className={s.seg}
      role="radiogroup"
      aria-label={label}
      data-none={k < 0 || undefined}
      style={{ "--n": options.length, "--k": Math.max(k, 0) } as CSSProperties}
    >
      <span className={s.segThumb} aria-hidden="true" />
      {options.map((o) => (
        <label key={String(o)} className={s.segOpt}>
          <input type="radio" name={name} checked={value === o} onChange={() => onChange(o)} />
          <span>{text(o)}</span>
        </label>
      ))}
    </span>
  );
}

/** One setting of the run: its name and its figure on one line, the choices under them. */
function Pick({ label, hint, figure, children }: { label: string; hint: string; figure: ReactNode; children: ReactNode }) {
  return (
    <div className={s.pick}>
      <span className={s.ctlLabel}>
        {label}
        <span>{hint}</span>
      </span>
      <span className={s.pickVal}>{figure}</span>
      {children}
    </div>
  );
}

// The ring: a 320 box, the minutes track's radius.
const BOX = 320;
const MID = BOX / 2;
const TRACK = 124;

export function PriceTool() {
  const id = useId();
  const uid = id.replace(/[^a-zA-Z0-9_-]/g, "");
  const [cpu, setCpu] = useState(C.cpu.initial);
  const [ram, setRam] = useState(C.ram.initial);
  const minutes = useFigure(C.minutes.initial, 0.1, 1440);

  const min = minutes.value;
  const share = min / HOUR;
  const over = share > 1;
  const cpuMin = min * cpu;
  const ramMin = min * ram;

  // The ring lights once it is in view (it starts unlit, then sweeps round to the minutes).
  const ring = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const lap = seen ? Math.min(share, 1) : 0;
  const lap2 = seen ? Math.min(Math.max(share - 1, 0), 1) : 0;

  const priced = RATES.perVcpuMinute !== null && RATES.perGbMinute !== null;
  const cpuCost = priced ? cpuMin * (RATES.perVcpuMinute ?? 0) : null;
  const ramCost = priced ? ramMin * (RATES.perGbMinute ?? 0) : null;
  const price = cpuCost !== null && ramCost !== null ? cpuCost + ramCost : null;
  const minuteChip = C.minutes.options.includes(min) ? min : null;
  const steps = priceCalculator.how.steps;
  const rateTerm = steps[steps.length - 1].terms[1];
  const big = amount(min);
  const machine = `${one.format(cpu)} ${C.cpu.unit} · ${one.format(ram)} ${C.ram.unit}`;

  return (
    <div className={s.tool} data-header="light">
      {/* The run in: its CPU, RAM and minutes. */}
      <form className={s.cfg} aria-label={C.label} onSubmit={(e) => e.preventDefault()}>
        <p className={s.cfgHead}>
          <span className={s.dot} aria-hidden="true" />
          {C.label}
        </p>
        <div className={s.picks}>
          <Pick
            label={C.cpu.label}
            hint={C.cpu.hint}
            figure={
              <>
                {one.format(cpu)}
                <small>{C.cpu.unit}</small>
              </>
            }
          >
            <Choice name={`${id}cpu`} label={`${C.cpu.label}, ${C.cpu.unit}`} options={C.cpu.options} value={cpu} onChange={setCpu} />
          </Pick>
          <Pick
            label={C.ram.label}
            hint={C.ram.hint}
            figure={
              <>
                {one.format(ram)}
                <small>{C.ram.unit}</small>
              </>
            }
          >
            <Choice name={`${id}ram`} label={`${C.ram.label}, ${C.ram.unit}`} options={C.ram.options} value={ram} onChange={setRam} />
          </Pick>
          <Pick
            label={C.minutes.label}
            hint={C.minutes.hint}
            figure={
              <>
                <input
                  type="number"
                  inputMode="decimal"
                  min={0.1}
                  max={1440}
                  step={0.5}
                  value={minutes.text}
                  onChange={(e) => minutes.setText(e.target.value)}
                  onBlur={minutes.fix}
                  aria-label={`${C.minutes.label} per run`}
                  style={{ "--ch": Math.max(minutes.text.length, 1) } as CSSProperties}
                />
                <small>{C.minutes.unit}</small>
              </>
            }
          >
            <Choice
              name={`${id}min`}
              label={`${C.minutes.label} per run, quick picks`}
              options={C.minutes.options}
              value={minuteChip}
              onChange={(v) => minutes.setText(String(v))}
            />
          </Pick>
        </div>
      </form>

      {/* The run out. */}
      <div className={s.out}>
        <p className={s.outHead}>
          <span>
            <span className={s.dot} aria-hidden="true" />
            {C.clock.caption}
          </span>
          <span>{priceCalculator.hero.basis}</span>
        </p>

        <div className={s.outBody}>
          <div ref={ring} className={s.ring} data-over={over || undefined}>
            {/* A porcelain dish in the middle of the ring. */}
            <span className={s.ringDish} aria-hidden="true" />
            <svg className={s.ringSvg} viewBox={`0 0 ${BOX} ${BOX}`} role="img" aria-label={priceCalculator.alt.clock}>
              <defs>
                {/* The track, with a gap every five minutes. */}
                <mask id={`${uid}-fives`} maskUnits="userSpaceOnUse" x="0" y="0" width={BOX} height={BOX}>
                  <circle cx={MID} cy={MID} r={TRACK} fill="none" stroke="#ffffff" strokeWidth="18" />
                  <circle cx={MID} cy={MID} r={TRACK} fill="none" stroke="#000000" strokeWidth="20" pathLength={120} strokeDasharray="0.25 9.75" strokeDashoffset="0.125" />
                </mask>
                <linearGradient id={`${uid}-lit`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#8fb6ff" />
                  <stop offset="0.55" stopColor="#2f6bff" />
                  <stop offset="1" stopColor="#1640c8" />
                </linearGradient>
              </defs>

              {/* The rim: a hairline, a fine mark each minute and a longer one every five. */}
              <circle className={s.ringEdge} cx={MID} cy={MID} r="154" />
              <g transform={`rotate(-90 ${MID} ${MID})`}>
                <circle className={s.ringTicks} cx={MID} cy={MID} r="145" pathLength={HOUR} />
                <circle className={s.ringFives} cx={MID} cy={MID} r="144" pathLength={12} />
              </g>

              {/* The minutes: the track cut every five, the lit arc on it, and a second lap inside. */}
              <g transform={`rotate(-90 ${MID} ${MID})`}>
                <circle className={s.ringGlow} cx={MID} cy={MID} r={TRACK} pathLength={1} style={{ strokeDasharray: `${lap} 1` }} />
                <g mask={`url(#${uid}-fives)`}>
                  <circle className={s.ringTrack} cx={MID} cy={MID} r={TRACK} />
                  <circle className={s.ringLit} cx={MID} cy={MID} r={TRACK} pathLength={1} stroke={`url(#${uid}-lit)`} style={{ strokeDasharray: `${lap} 1` }} />
                </g>
                <circle className={s.ringLap} cx={MID} cy={MID} r="110" pathLength={1} style={{ strokeDasharray: `${lap2} 1` }} data-off={lap2 === 0 || undefined} />
              </g>

              {/* The knob, at the end of the lit arc. */}
              <g className={s.ringKnob} style={{ rotate: `${lap * 360}deg` }} data-off={lap === 0 || undefined}>
                <circle cx={MID} cy={MID - TRACK} r="9" />
              </g>
            </svg>

            {(["top", "right", "bottom", "left"] as const).map((at, i) => (
              <span key={at} className={s.ringMark} data-at={at} aria-hidden="true">
                {C.clock.marks[i]}
              </span>
            ))}

            <div className={s.ringCenter} aria-live="polite">
              <span className={s.ringLabel}>{C.results.time}</span>
              <span className={s.ringNum} data-long={big.length > 4 || undefined}>
                {big}
                <small>{C.minutes.unit}</small>
              </span>
              <span className={s.ringSub}>
                {over ? `${one.format(share)} hours` : `${share * 100 < 10 ? one.format(share * 100) : whole.format(share * 100)}% ${C.results.share}`}
              </span>
            </div>
          </div>

          <div className={s.metrics} aria-live="polite">
            <p className={s.metric}>
              <span className={s.metricText}>
                <span className={s.metricLabel}>{C.results.cpu}</span>
                <span className={s.metricHow}>
                  {amount(min)} min × {one.format(cpu)} vCPU
                </span>
              </span>
              <span className={s.metricNum}>
                {amount(cpuMin)}
                <small>vCPU-min</small>
              </span>
            </p>
            <p className={s.metric}>
              <span className={s.metricText}>
                <span className={s.metricLabel}>{C.results.ram}</span>
                <span className={s.metricHow}>
                  {amount(min)} min × {one.format(ram)} GB
                </span>
              </span>
              <span className={s.metricNum}>
                {amount(ramMin)}
                <small>GB-min</small>
              </span>
            </p>
          </div>
        </div>

        {/* The run in a line, and what the ring shows. */}
        <p className={s.sumLine} data-over={over || undefined}>
          <b>
            {C.results.run}: <em>{amount(min)} min</em> on {machine}
          </b>
          <span>{over ? C.clock.over : C.clock.legend}</span>
        </p>

        {/* The bill: the price, what it is made of, and the way to it. */}
        <div className={s.price}>
          <div className={s.priceMain}>
            <span className={s.priceLabel}>{C.price.label}</span>
            <span className={s.priceNum}>
              {price === null ? C.price.onRequest : money.format(price)}
              {price !== null && <small> / run</small>}
            </span>
            <span className={s.priceNote}>{price === null ? C.price.note : `At ${rate.format(RATES.perVcpuMinute ?? 0)} per vCPU-minute and ${rate.format(RATES.perGbMinute ?? 0)} per GB-minute.`}</span>
          </div>
          <div className={s.priceLines}>
            <p className={s.priceLine}>
              <span>{C.results.cpu}</span>
              <b>{amount(cpuMin)} vCPU-min</b>
              <em>× {priced ? `${rate.format(RATES.perVcpuMinute ?? 0)} / vCPU-min` : rateTerm}</em>
              {cpuCost !== null && <strong>{money.format(cpuCost)}</strong>}
            </p>
            <p className={s.priceLine}>
              <span>{C.results.ram}</span>
              <b>{amount(ramMin)} GB-min</b>
              <em>× {priced ? `${rate.format(RATES.perGbMinute ?? 0)} / GB-min` : rateTerm}</em>
              {ramCost !== null && <strong>{money.format(ramCost)}</strong>}
            </p>
          </div>
          <Button href="/request-demo/" cta={C.price.cta} ctaLocation="price-calculator">
            {C.price.cta}
          </Button>
        </div>
      </div>
    </div>
  );
}
