"use client";

import { useRef } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon } from "@/components/ui/Icon";
import { home } from "@/content/backup";
import s from "./Routine.module.scss";

const { routine } = home;
const B = routine.board;

// ---------- The board's fields ----------
const num = (i: number) => String(i + 1).padStart(2, "0");

type Row = { n: string; t: string; b: string; k: string; s: string };
const MANUAL: Row[] = B.rows.map((r, i) => ({ n: num(i), t: routine.loop[i], b: r.by[0], k: r.takes[0], s: r.status[0] }));
const AUTO: Row[] = B.rows.map((r, i) => ({ n: num(i), t: routine.loop[i], b: r.by[1], k: r.takes[1], s: r.status[1] }));
const BLANK: Row = { n: "", t: "", b: "", k: "", s: "" };
const KEYS = ["n", "t", "b", "k", "s"] as const;

// ---------- The scroll story (progress through the pinned stage, 0–1) ----------
// Today: the rows come in one by one, the total counting the hours up. Then the board
// switches itself to automatic, and every row rolls over in a quick cascade. Last, the
// total's label turns: the same hours, handed back.
const ROW_IN = (i: number) => 0.04 + i * 0.062;
const AUTO_AT = 0.47;
const ROW_AUTO = (i: number) => 0.52 + i * 0.044;
// QuantumDataLytica enters at the top of the table and works down it: its light crosses
// the middle of row i exactly as that row turns over (ROW_AUTO), reaching the bottom at
// SCAN_TO. The board reads "Automating" until then.
const ROW_STEP = 0.044;
const SCAN_FROM = ROW_AUTO(0) - ROW_STEP / 2;
const SCAN_TO = ROW_AUTO(5) + ROW_STEP / 2;
const BACK_AT = 0.8;
const CLOSE_AT = 0.86;

// Each column has its own colour; the status (and the hours) turn from red to green as
// the board takes over.
type Tone = "dim" | "ink" | "amber" | "qdl" | "coral" | "green" | "red";
type Val = { text: string; tone: Tone };
const TONES: Record<(typeof KEYS)[number], [Tone, Tone]> = {
  n: ["dim", "dim"],
  t: ["ink", "ink"],
  b: ["amber", "qdl"],
  k: ["coral", "green"],
  s: ["red", "green"],
};

/** What every field should read (and in what colour) at progress `p`. */
function frame(p: number) {
  const out: Record<string, Val> = {};
  let shown = -1;
  MANUAL.forEach((row, i) => {
    const on = p >= ROW_IN(i);
    const auto = p >= ROW_AUTO(i);
    const r = auto ? AUTO[i] : on ? row : BLANK;
    if (on) shown = i;
    KEYS.forEach((k) => (out[`r${i}${k}`] = { text: r[k], tone: TONES[k][auto ? 1 : 0] }));
  });
  const back = p >= BACK_AT;
  // Manual, then "Automating" while QuantumDataLytica works down the rows, then Automatic.
  out.status =
    p < AUTO_AT
      ? { text: B.status[0], tone: "red" }
      : p < SCAN_TO
        ? { text: B.takeover, tone: "qdl" }
        : { text: B.status[1], tone: "green" };
  out.label = { text: shown < 0 ? "" : B.label[back ? 1 : 0], tone: "ink" };
  // The same hours, handed back: a plus rolls in ahead of them, and they turn green.
  out.total = { text: shown < 0 ? "" : (back ? "+" : "") + B.totals[shown], tone: back ? "green" : "coral" };
  return out;
}

/** Each row's state: empty until it is up, red while done by hand, green once automatic. */
const led = (p: number, i: number) => (p >= ROW_AUTO(i) ? "green" : p >= ROW_IN(i) ? "red" : "off");

const FINAL = frame(1);

// ---------- Rolling text ----------
// A change rolls through a field letter by letter, left to right: the old letter lifts
// away and fades as the new one rises into place. A field marked `data-odo` (the total)
// rolls only the characters that change, like an odometer. At rest a field is one plain
// text node (so it keeps its kerning); its letters only become spans while they move.
const DUR = 560;
const STEP = 26;
const RISE = 0.5;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

type Mover = { el: HTMLElement; rank: number; out: boolean; k: number };
type Field = {
  el: HTMLElement;
  now: HTMLElement;
  was: HTMLElement;
  odo: boolean;
  text: string;
  tone: Tone;
  movers: Mover[];
  t0: number;
  span: number;
};

class RollBoard {
  private fields = new Map<string, Field>();
  private active = new Set<Field>();
  private raf = 0;
  private alive = true;

  constructor(
    root: HTMLElement,
    private chClass: string,
  ) {
    root.querySelectorAll<HTMLElement>("[data-field]").forEach((el) => {
      this.fields.set(el.dataset.field!, {
        el,
        now: el.querySelector<HTMLElement>("[data-now]")!,
        was: el.querySelector<HTMLElement>("[data-was]")!,
        odo: el.hasAttribute("data-odo"),
        text: el.querySelector("[data-now]")?.textContent ?? "",
        tone: (el.dataset.tone ?? "ink") as Tone,
        movers: [],
        t0: 0,
        span: 0,
      });
    });
  }

  private chars(text: string) {
    return Array.from(text, (ch) => {
      const sp = document.createElement("span");
      sp.className = this.chClass;
      sp.textContent = ch;
      return sp;
    });
  }

  /** Sets every field at once, without rolling. */
  jump(values: Record<string, Val>) {
    for (const [key, { text, tone }] of Object.entries(values)) {
      const f = this.fields.get(key);
      if (!f) continue;
      this.settle(f);
      f.text = text;
      f.tone = tone;
      f.el.dataset.tone = tone;
      f.now.textContent = text;
    }
  }

  /** Rolls the fields that changed (in letters or in colour). */
  show(values: Record<string, Val>) {
    for (const [key, { text, tone }] of Object.entries(values)) {
      const f = this.fields.get(key);
      if (!f || (f.text === text && f.tone === tone)) continue;
      this.settle(f);
      const old = f.text;
      // Odometer: same length, same colour, so only the characters that differ move.
      const keep = (i: number) => f.odo && old.length === text.length && f.tone === tone && old[i] === text[i];
      const outs = this.chars(old);
      const ins = this.chars(text);
      f.was.dataset.tone = f.tone;
      f.el.dataset.tone = tone;
      f.text = text;
      f.tone = tone;

      const movers: Mover[] = [];
      let rank = 0;
      const len = Math.max(old.length, text.length);
      for (let i = 0; i < len; i++) {
        if (keep(i)) {
          outs[i].style.visibility = "hidden";
          continue;
        }
        if (outs[i]) movers.push({ el: outs[i], rank, out: true, k: -1 });
        if (ins[i]) {
          ins[i].style.opacity = "0";
          ins[i].style.transform = `translateY(${RISE}em)`;
          movers.push({ el: ins[i], rank, out: false, k: -1 });
        }
        rank++;
      }
      f.was.replaceChildren(...outs);
      f.now.replaceChildren(...ins);
      f.movers = movers;
      f.t0 = performance.now();
      f.span = Math.max(0, rank - 1) * STEP + DUR;
      this.active.add(f);
    }
    if (this.active.size && !this.raf) this.raf = requestAnimationFrame(this.tick);
  }

  /** Ends a field's roll at once: the new text, at rest, as one text node. */
  private settle(f: Field) {
    if (!this.active.delete(f)) return;
    f.movers = [];
    f.was.replaceChildren();
    f.now.textContent = f.text;
  }

  private tick = (now: number) => {
    this.raf = 0;
    if (!this.alive) return;
    for (const f of this.active) {
      const t = now - f.t0;
      if (t >= f.span) {
        this.settle(f);
        continue;
      }
      for (const m of f.movers) {
        const raw = Math.min(1, Math.max(0, (t - m.rank * STEP) / (m.out ? DUR * 0.7 : DUR)));
        const k = Math.round(easeOut(raw) * 50) / 50;
        if (k === m.k) continue;
        m.k = k;
        // 2D transforms written per frame inside the board's own layer: a letter only
        // repaints its own few pixels and never becomes a GPU layer.
        if (m.out) {
          m.el.style.transform = `translateY(${(-k * RISE * 0.8).toFixed(3)}em)`;
          m.el.style.opacity = String(1 - k);
        } else {
          m.el.style.transform = `translateY(${((1 - k) * RISE).toFixed(3)}em)`;
          m.el.style.opacity = String(k);
        }
      }
    }
    if (this.active.size) this.raf = requestAnimationFrame(this.tick);
  };

  destroy() {
    this.alive = false;
    cancelAnimationFrame(this.raf);
    this.active.forEach((f) => this.settle(f));
  }
}

/** A field of text, rendered with its finished value (what shows without JS). */
function Field({ field, className, odo }: { field: string; className?: string; odo?: boolean }) {
  const { text, tone } = FINAL[field] ?? { text: "", tone: "ink" };
  return (
    <span className={className ? `${s.field} ${className}` : s.field} data-field={field} data-tone={tone} data-odo={odo || undefined}>
      <span data-now>{text}</span>
      <span className={s.was} data-was />
    </span>
  );
}

/** Who does the step: a person by hand, QuantumDataLytica once it runs itself. */
function Who() {
  return (
    <span className={s.who}>
      <span className={s.you}>
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="9" r="3.6" />
          <path d="M5.5 19.5c.9-3.3 3.4-5.2 6.5-5.2s5.6 1.9 6.5 5.2" />
        </svg>
      </span>
      <span className={s.qdl}>
        <img src="/brand/mark-on-dark.svg" alt="" width={60} height={35} />
      </span>
    </span>
  );
}

/**
 * Routine, rethought, as a live run board: "Weekly branch report". Pinned, it fills in
 * with today's routine row by row (every step by hand, the hours adding up), then
 * switches itself to automatic and every row rolls over to done, in seconds, a line of
 * progress running under each; the total's label turns from "your time" to "time back".
 * Without JS or motion the board shows the automatic routine, finished.
 */
export function Routine() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const board = el?.querySelector<HTMLElement>("[data-board]");
      if (!el || !board) return;
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const fields = new RollBoard(board, s.ch);
        el.setAttribute("data-live", "");

        const rows = Array.from(board.querySelectorAll<HTMLElement>("[data-led]"));
        const scan = board.querySelector<HTMLElement>("[data-scanner]")!;
        let scanning = false;
        let scanY = -1;
        let scanA = -1;
        const rowWas: string[] = [];
        const rowTimers: number[] = [];
        let auto = false;
        let back = false;
        let close = false;
        const apply = (p: number, instant = false) => {
          // Where QuantumDataLytica's light is: measured first, before anything is written.
          const top = rows[0].offsetTop;
          const rowH = rows[1].offsetTop - top;
          const y = top + Math.min(6, Math.max(0, (p - SCAN_FROM) / ROW_STEP)) * rowH;
          const a = Math.min(1, Math.max(0, (p - AUTO_AT) / 0.02), Math.max(0, (SCAN_TO + 0.03 - p) / 0.03));
          const ry = Math.round(y * 10) / 10;
          const ra = Math.round(a * 50) / 50;
          if (ry !== scanY) {
            scanY = ry;
            scan.style.transform = `translateY(${ry}px)`;
          }
          if (ra !== scanA) {
            scanA = ra;
            scan.style.opacity = String(ra);
          }
          // The board reads "Automating" (blue) while the light works down the rows.
          if (scanning !== (p >= AUTO_AT && p < SCAN_TO)) {
            scanning = !scanning;
            el.toggleAttribute("data-scan", scanning);
          }

          const f = frame(p);
          if (instant) fields.jump(f);
          else fields.show(f);
          // A row's state (avatar, pill, progress line) changes as its letters land, a
          // moment after they start to roll.
          rows.forEach((row, i) => {
            const v = led(p, i);
            if (rowWas[i] === v) return;
            rowWas[i] = v;
            window.clearTimeout(rowTimers[i]);
            if (instant || v === "off") row.dataset.led = v;
            else rowTimers[i] = window.setTimeout(() => (row.dataset.led = v), 260);
          });
          if (auto !== p >= AUTO_AT) {
            auto = !auto;
            el.toggleAttribute("data-auto", auto);
          }
          if (back !== p >= BACK_AT) {
            back = !back;
            el.toggleAttribute("data-back", back);
          }
          if (close !== p >= CLOSE_AT) {
            close = !close;
            el.toggleAttribute("data-close", close);
          }
        };

        const st = ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => apply(self.progress),
        });
        // Wherever the page opens, the board starts already reading as it should.
        apply(st.progress, true);

        // The board rises into place as the section comes up.
        gsap.fromTo(
          board,
          { y: 70, opacity: 0 },
          { y: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", end: "top 12%", scrub: 0.8 } },
        );

        return () => {
          st.kill();
          rowTimers.forEach((t) => window.clearTimeout(t));
          rows.forEach((row) => (row.dataset.led = "green"));
          fields.destroy();
          fields.jump(FINAL);
          gsap.set(board, { clearProps: "transform,opacity" });
          el.removeAttribute("data-live");
          el.removeAttribute("data-auto");
          el.removeAttribute("data-back");
          el.removeAttribute("data-close");
          el.removeAttribute("data-scan");
          scan.style.removeProperty("transform");
          scan.style.removeProperty("opacity");
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="routine" className={s.routine} data-header="dark" aria-labelledby="routine-title">
      <div className={s.sticky}>
        <span className={s.light} aria-hidden="true" />

        <div className={`container ${s.head}`}>
          <p className="kicker">{routine.eyebrow}</p>
          <SplitHeading id="routine-title" className={s.title}>
            What if routine work <em>simply happened?</em>
          </SplitHeading>
        </div>

        <div className={s.stage}>
          <div className={s.bezel} data-board aria-hidden="true">
            <div className={s.board}>
              <div className={s.bhead}>
                <span className={s.name}>
                  <span className={s.doc}>
                    <Icon name="doc" strokeWidth={1.7} />
                  </span>
                  <b>{B.name}</b>
                  <i>Run 07</i>
                </span>
                <span className={s.status}>
                  <span className={s.lamp} />
                  <Field field="status" />
                </span>
              </div>

              <div className={s.window}>
                {/* QuantumDataLytica at work: a line of light, carrying its name, that
                    works down the rows and turns each one over as it passes. */}
                <span className={s.scanner} data-scanner>
                  <span className={s.scanGlow} />
                  <span className={s.scanLine} />
                  <span className={s.scanChip}>
                    <img src="/brand/mark-on-dark.svg" alt="" width={60} height={35} />
                    {B.agent}
                  </span>
                </span>
                <div className={`${s.row} ${s.cols}`}>
                  {B.cols.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
                {MANUAL.map((_, i) => (
                  <div key={i} className={s.row} data-led={led(1, i)}>
                    <Field field={`r${i}n`} className={s.no} />
                    <Field field={`r${i}t`} className={s.task} />
                    <span className={s.by}>
                      <Who />
                      <Field field={`r${i}b`} />
                    </span>
                    <Field field={`r${i}k`} className={s.takes} />
                    <span className={s.pill}>
                      <i className={s.dot} />
                      <Field field={`r${i}s`} />
                    </span>
                  </div>
                ))}
              </div>

              <div className={s.bfoot}>
                <div className={s.tally}>
                  <Field field="label" className={s.label} />
                  <span className={s.note}>
                    <span data-note="manual">{B.note[0]}</span>
                    <span data-note="auto">
                      <i />
                      {B.note[1]}
                    </span>
                  </span>
                </div>
                <Field field="total" className={s.total} odo />
              </div>
            </div>
            <span className={s.reflection} />
          </div>

          {/* The same story for screen readers. */}
          <div className="sr-only">
            <p>Today, by hand, every week:</p>
            <ol>
              {MANUAL.map((r) => (
                <li key={r.n}>
                  {r.t}: {r.k}
                </li>
              ))}
            </ol>
            <p>
              With QuantumDataLytica it runs on its own: {B.note[1]}. {B.label[1]}: {B.totals[5]}.
            </p>
          </div>
        </div>

        <p className={s.closing} data-closing>
          Your people should run the business, <em>not chase information.</em>
        </p>
      </div>
    </section>
  );
}

