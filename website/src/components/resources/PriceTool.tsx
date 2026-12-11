"use client";

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { priceCalculator, RATES, MONTH_DAYS, MONTH_HOURS, type RunUnit } from "@/content/priceCalculator";
import s from "./PriceCalculator.module.scss";

// The calculator: figures in, a month out. Runs a month = workflows × runs × (30, 30 ÷ 7 or 1);
// compute time = runs × minutes; CPU and RAM time = that time × the vCPU and GB chosen; the
// share is the compute time against the month's 720 hours. The grid is the month, one square an
// hour, lit in a fixed scattered order: each square has a rank, and the grid's --pc-lit says how
// many are lit (CSS works out each square's light from the two), so a change only sets one
// number and the light spreads to the new count.

const C = priceCalculator.calc;
const PER_MONTH: Record<RunUnit, number> = { day: MONTH_DAYS, week: MONTH_DAYS / 7, month: 1 };

// The squares' order: a fixed shuffle (a small seeded random), the same on server and browser.
const RANKS = (() => {
  const order = Array.from({ length: MONTH_HOURS }, (_, i) => i);
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const rank = new Array<number>(MONTH_HOURS);
  order.forEach((cell, r) => (rank[cell] = r));
  return rank;
})();

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const one = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const rate = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 6 });

/** Hours and the like: a decimal under 10, whole numbers above, short past 100,000. */
const amount = (n: number) => (n < 10 ? one.format(n) : n < 100000 ? whole.format(n) : compact.format(n));

/** A number field, kept as text while typed and read as a number. */
function useFigure(initial: number, min: number, max: number) {
  const [text, setText] = useState(String(initial));
  const parsed = Number.parseFloat(text);
  const value = Number.isFinite(parsed) ? Math.min(Math.max(parsed, min), max) : min;
  return { text, setText, value, fix: () => setText(String(+value.toFixed(2))) };
}
type Figure = ReturnType<typeof useFigure>;

function NumberBox({ id, fig, min, max, step, unit, label }: { id: string; fig: Figure; min: number; max: number; step: number; unit?: string; label?: string }) {
  return (
    <span className={s.box}>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={fig.text}
        onChange={(e) => fig.setText(e.target.value)}
        onBlur={fig.fix}
        aria-label={label}
      />
      {unit && <span className={s.boxUnit}>{unit}</span>}
    </span>
  );
}

/** A row of choices (native radios, so the arrow keys move between them). */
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
  return (
    <span className={s.chips} role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <label key={String(o)} className={s.chip}>
          <input type="radio" name={name} checked={value === o} onChange={() => onChange(o)} />
          <span>{text(o)}</span>
        </label>
      ))}
    </span>
  );
}

function Field({
  id,
  label,
  hint,
  fig,
  min,
  max,
  sliderMax,
  children,
}: {
  id: string;
  label: string;
  hint: string;
  fig: Figure;
  min: number;
  max: number;
  sliderMax: number;
  children?: ReactNode;
}) {
  const p = Math.min(1, (Math.min(fig.value, sliderMax) - min) / (sliderMax - min));
  return (
    <div className={s.field}>
      <div className={s.fieldHead}>
        <label htmlFor={id} className={s.fieldLabel}>
          {label}
          <span>{hint}</span>
        </label>
        <NumberBox id={id} fig={fig} min={min} max={max} step={1} />
      </div>
      {children}
      <input
        type="range"
        className={s.slider}
        min={min}
        max={sliderMax}
        step={1}
        value={Math.min(fig.value, sliderMax)}
        onChange={(e) => fig.setText(e.target.value)}
        aria-label={`${label}, slider`}
        style={{ "--p": p } as CSSProperties}
      />
    </div>
  );
}

/** One line of the run's size: its name on the left, the choices on the right. */
function Pick({ label, hint, children }: { label: string; hint: string; children: ReactNode }) {
  return (
    <div className={s.pick}>
      <span className={s.fieldLabel}>
        {label}
        <span>{hint}</span>
      </span>
      <span className={s.pickEnd}>{children}</span>
    </div>
  );
}

export function PriceTool() {
  const id = useId();
  const R = C.run;
  const workflows = useFigure(C.workflows.initial, C.workflows.min, 10000);
  const [unit, setUnit] = useState<RunUnit>("day");
  const runs = useFigure(C.runs.initial, C.runs.min, 100000);
  const [cpu, setCpu] = useState(R.cpu.initial);
  const [ram, setRam] = useState(R.ram.initial);
  const minutes = useFigure(R.minutes.initial, 0.1, 1440);

  const runsMonth = workflows.value * runs.value * PER_MONTH[unit];
  const hours = (runsMonth * minutes.value) / 60;
  const share = (hours / MONTH_HOURS) * 100;
  const over = hours > MONTH_HOURS;
  const cpuHours = hours * cpu;
  const ramHours = hours * ram;

  // The grid lights up once it is in view (it starts dark, then spreads to the count).
  const grid = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = grid.current;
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

  const cells = useMemo(() => RANKS.map((r, i) => <i key={i} style={{ "--r": r } as CSSProperties} />), []);

  const priced = RATES.perVcpuMinute !== null && RATES.perGbMinute !== null;
  const price = priced ? cpuHours * 60 * (RATES.perVcpuMinute ?? 0) + ramHours * 60 * (RATES.perGbMinute ?? 0) : null;
  const minuteChip = R.minutes.options.includes(minutes.value) ? minutes.value : null;

  return (
    <div className={s.tool}>
      {/* The figures in. */}
      <form className={s.inputs} aria-label={C.label} onSubmit={(e) => e.preventDefault()}>
        <div className={s.inputsHead}>
          <span className={s.dot} aria-hidden="true" />
          <span>{C.label}</span>
        </div>

        {/* How many and how often, side by side. */}
        <div className={s.pair}>
          <Field id={`${id}w`} label={C.workflows.label} hint={C.workflows.hint} fig={workflows} min={C.workflows.min} max={10000} sliderMax={C.workflows.max} />

          <Field id={`${id}r`} label={C.runs.label} hint={C.runs.hint} fig={runs} min={C.runs.min} max={100000} sliderMax={C.runs.max[unit]}>
            <Choice
              name={`${id}unit`}
              label={`${C.runs.label}: how often`}
              options={C.runs.units.map((u) => u.value)}
              value={unit}
              onChange={setUnit}
              text={(v) => C.runs.units.find((u) => u.value === v)?.label ?? v}
            />
          </Field>
        </div>

        {/* Each run: its machine size and its minutes. */}
        <div className={s.inputsHead} data-group>
          <span className={s.dot} aria-hidden="true" />
          <span>{R.label}</span>
        </div>
        <div className={s.picks}>
          <Pick label={R.cpu.label} hint={R.cpu.hint}>
            <Choice name={`${id}cpu`} label={`${R.cpu.label}, ${R.cpu.unit}`} options={R.cpu.options} value={cpu} onChange={setCpu} />
            <span className={s.pickUnit}>{R.cpu.unit}</span>
          </Pick>
          <Pick label={R.ram.label} hint={R.ram.hint}>
            <Choice name={`${id}ram`} label={`${R.ram.label}, ${R.ram.unit}`} options={R.ram.options} value={ram} onChange={setRam} />
            <span className={s.pickUnit}>{R.ram.unit}</span>
          </Pick>
          <Pick label={R.minutes.label} hint={R.minutes.hint}>
            <Choice
              name={`${id}min`}
              label={`${R.minutes.label} per run`}
              options={R.minutes.options}
              value={minuteChip}
              onChange={(v) => minutes.setText(String(v))}
            />
            <NumberBox id={`${id}m`} fig={minutes} min={0.1} max={1440} step={0.5} unit={R.minutes.unit} label={`${R.minutes.label} per run, exact`} />
          </Pick>
        </div>

        {/* The sums, written out. */}
        <p className={s.sum}>
          <span>{whole.format(workflows.value)}</span> × <span>{whole.format(runs.value)}</span>
          {unit !== "month" && (
            <>
              {" "}
              × <span>{unit === "day" ? "30" : "30 ÷ 7"}</span>
            </>
          )}{" "}
          × <span>{one.format(minutes.value)} min</span> = <b>{amount(hours)} h</b>
          <br />
          <span>{amount(hours)} h</span> × <span>{one.format(cpu)} vCPU</span> = <b>{amount(cpuHours)} vCPU-h</b> ·{" "}
          <span>{amount(hours)} h</span> × <span>{one.format(ram)} GB</span> = <b>{amount(ramHours)} GB-h</b>
        </p>
      </form>

      {/* The month out. */}
      <div className={s.out}>
        <div className={s.stats} aria-live="polite">
          <div className={s.stat}>
            <span className={s.statLabel}>{C.results.runs}</span>
            <span className={s.statNum}>{amount(runsMonth)}</span>
          </div>
          <div className={s.stat} data-main>
            <span className={s.statLabel}>{C.results.hours}</span>
            <span className={s.statNum}>
              {amount(hours)}
              <small> h</small>
            </span>
            <span className={s.statSub}>
              {share < 10 ? one.format(share) : whole.format(share)}% {C.results.share}
            </span>
          </div>
          <div className={s.stat}>
            <span className={s.statLabel}>{C.results.cpu}</span>
            <span className={s.statNum}>
              {amount(cpuHours)}
              <small> vCPU-h</small>
            </span>
          </div>
          <div className={s.stat}>
            <span className={s.statLabel}>{C.results.ram}</span>
            <span className={s.statNum}>
              {amount(ramHours)}
              <small> GB-h</small>
            </span>
          </div>
        </div>

        <figure className={s.month}>
          <figcaption className={s.monthHead}>
            <span>{C.grid.caption}</span>
            <span className={s.legend}>{over ? C.grid.overlap : C.grid.legend}</span>
          </figcaption>
          <div className={s.monthBody}>
            <span className={s.hoursAxis} aria-hidden="true">
              <span>00:00</span>
              <span>12:00</span>
              <span>23:00</span>
            </span>
            <div
              ref={grid}
              className={s.grid}
              role="img"
              aria-label={priceCalculator.alt.grid}
              data-seen={seen || undefined}
              style={{ "--pc-lit": seen ? Math.min(hours, MONTH_HOURS) : 0 } as CSSProperties}
            >
              {cells}
            </div>
            <span className={s.daysAxis} aria-hidden="true">
              {C.grid.days.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </div>
        </figure>

        <div className={s.price}>
          <div className={s.priceText}>
            <span className={s.statLabel}>{C.price.label}</span>
            {price === null ? (
              <span className={s.priceNum}>{C.price.onRequest}</span>
            ) : (
              <span className={s.priceNum}>
                {money.format(price)}
                <small> / month</small>
              </span>
            )}
            <span className={s.priceNote}>
              {price === null
                ? C.price.note
                : `At ${rate.format(RATES.perVcpuMinute ?? 0)} per vCPU-minute and ${rate.format(RATES.perGbMinute ?? 0)} per GB-minute.`}
            </span>
          </div>
          <Button href="/request-demo/" cta={C.price.cta} ctaLocation="price-calculator">
            {C.price.cta}
          </Button>
        </div>
      </div>
    </div>
  );
}
