import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./icons";
import s from "./Kit.module.scss";

// The parts the feature pages' figures and opening scenes are drawn with. Everything is placed
// in stage pixels (x, y from the top left); a Board scales its stage to the column. All of it is
// illustrative and decorative: a Board carries one description for assistive tech.

export const v = (o: Record<string, string | number>) => o as CSSProperties;
export type Tone = "accent" | "ok" | "warn" | "fail" | "dim";

const at = (x: number, y: number, w?: number, h?: number, extra?: Record<string, string | number>) =>
  v({ left: x, top: y, ...(w !== undefined && { width: w }), ...(h !== undefined && { height: h }), ...extra });

/** A smooth wire between two points, leaving and arriving horizontally. */
export const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const m = (x1 + x2) / 2;
  return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
};
/** The same, leaving and arriving vertically. */
export const vcurve = (x1: number, y1: number, x2: number, y2: number) => {
  const m = (y1 + y2) / 2;
  return `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`;
};

/** A figure drawn on a w × h stage, scaled to the width of its column. */
export function Board({ w, h, label, children, light }: { w: number; h: number; label: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={s.board} data-light={light ? "" : undefined} style={v({ "--w": w, "--h": h })} role="img" aria-label={label}>
      <div className={s.boardStage} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

/** A machine or system on the canvas: 76 px tall, ports on each side. */
export function Node({
  x,
  y,
  w = 220,
  icon,
  name,
  sub,
  tone,
  ports = "both",
  badge,
  dashed,
  lit,
  hl,
}: {
  x: number;
  y: number;
  w?: number;
  icon: IconName;
  name: string;
  sub?: string;
  tone?: Tone;
  ports?: "both" | "in" | "out" | "none";
  badge?: ReactNode;
  dashed?: boolean;
  /** Glows in turn with the others of its row: [index, count, seconds per slot]. */
  lit?: [number, number, number?];
  hl?: boolean;
}) {
  return (
    <div
      className={s.node}
      data-tone={tone}
      data-dashed={dashed ? "" : undefined}
      data-hl={hl ? "" : undefined}
      data-lit={lit ? lit[1] : undefined}
      style={at(x, y, w, undefined, lit ? { "--i": lit[0], "--slot": `${lit[2] ?? 1.2}s` } : undefined)}
    >
      <span className={s.nodeIcon}>
        <Icon name={icon} />
      </span>
      <span className={s.nodeText}>
        <b>{name}</b>
        {sub && <small>{sub}</small>}
      </span>
      {badge && <span className={s.nodeBadge}>{badge}</span>}
      {(ports === "both" || ports === "in") && <i className={s.portIn} />}
      {(ports === "both" || ports === "out") && <i className={s.portOut} />}
    </div>
  );
}

/** A tall machine tile: the icon over its name and job (124 px tall). */
export function Tile({
  x,
  y,
  w = 150,
  icon,
  name,
  sub,
  tone,
  dashed,
  lit,
  ports = "both",
  children,
}: {
  x: number;
  y: number;
  w?: number;
  icon: IconName;
  name: string;
  sub?: string;
  tone?: Tone;
  dashed?: boolean;
  lit?: [number, number, number?];
  ports?: "both" | "in" | "out" | "none";
  children?: ReactNode;
}) {
  return (
    <div
      className={s.tile}
      data-tone={tone}
      data-dashed={dashed ? "" : undefined}
      data-lit={lit ? lit[1] : undefined}
      style={at(x, y, w, undefined, lit ? { "--i": lit[0], "--slot": `${lit[2] ?? 1.2}s` } : undefined)}
    >
      <span className={s.tileIcon}>
        <Icon name={icon} />
      </span>
      <b>{name}</b>
      {sub && <small>{sub}</small>}
      {children}
      {(ports === "both" || ports === "in") && <i className={s.portIn} />}
      {(ports === "both" || ports === "out") && <i className={s.portOut} />}
    </div>
  );
}

export type Line = {
  d: string;
  tone?: Tone;
  /** Packets of light on the wire at once (0 for none). */
  packets?: number;
  /** Seconds for one packet to cross. */
  dur?: number;
  delay?: number;
  dashed?: boolean;
  /** A packet carries a lock (encrypted in transit). */
  lock?: boolean;
};

/** Wires on a w × h layer, with packets of light running along them. */
export function Wires({ w, h, lines }: { w: number; h: number; lines: readonly Line[] }) {
  return (
    <>
      <svg className={s.wires} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        {lines.map((l, i) => (
          <path key={i} d={l.d} className={s.wire} data-tone={l.tone} data-dashed={l.dashed ? "" : undefined} />
        ))}
      </svg>
      {lines.flatMap((l, i) => {
        const n = l.packets ?? 1;
        const dur = l.dur ?? 3.2;
        return Array.from({ length: n }, (_, k) => (
          <i
            key={`${i}-${k}`}
            className={l.lock ? s.lockPacket : s.packet}
            data-tone={l.tone}
            style={{
              offsetPath: `path("${l.d}")`,
              ...v({ "--dur": `${dur}s`, "--delay": `${(l.delay ?? 0) + (k * dur) / n}s` }),
            }}
          >
            {l.lock && <Icon name="lock" />}
          </i>
        ));
      })}
    </>
  );
}

/** A glass panel with an optional head (icon, title, chip). */
export function Panel({
  x,
  y,
  w,
  h,
  icon,
  title,
  chip,
  tone,
  children,
  flat,
  hl,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  icon?: IconName;
  title?: ReactNode;
  chip?: ReactNode;
  tone?: Tone;
  children?: ReactNode;
  flat?: boolean;
  hl?: boolean;
}) {
  return (
    <div className={s.panel} data-flat={flat ? "" : undefined} data-hl={hl ? "" : undefined} style={at(x, y, w, h)}>
      {title && (
        <div className={s.panelHead}>
          {icon && (
            <span className={s.panelIcon}>
              <Icon name={icon} />
            </span>
          )}
          <b>{title}</b>
          {chip && <Chip tone={tone}>{chip}</Chip>}
        </div>
      )}
      {children}
    </div>
  );
}

export function Chip({ tone, icon, children, live }: { tone?: Tone; icon?: IconName; children: ReactNode; live?: boolean }) {
  return (
    <span className={s.chip} data-tone={tone}>
      {live ? <i className={s.liveDot} /> : icon && <Icon name={icon} />}
      {children}
    </span>
  );
}

/** A chip placed on the stage. */
export function Tag({ x, y, tone, icon, children, center }: { x: number; y: number; tone?: Tone; icon?: IconName; children: ReactNode; center?: boolean }) {
  return (
    <span className={s.tag} data-center={center ? "" : undefined} style={at(x, y)}>
      <Chip tone={tone} icon={icon}>
        {children}
      </Chip>
    </span>
  );
}

/** A small heading on the stage (zone names). */
export function Label({ x, y, w, children, align = "left" }: { x: number; y: number; w?: number; children: ReactNode; align?: "left" | "center" | "right" }) {
  return (
    <span className={s.label} style={at(x, y, w, undefined, { textAlign: align })}>
      {children}
    </span>
  );
}

/** A frame round part of a workflow: a loop, a nested workflow or a zone. */
export function Group({
  x,
  y,
  w,
  h,
  kind,
  label,
  icon,
  note,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "loop" | "nest" | "zone" | "lock";
  label?: ReactNode;
  icon?: IconName;
  note?: ReactNode;
}) {
  return (
    <div className={s.group} data-kind={kind} style={at(x, y, w, h)}>
      {label && (
        <span className={s.groupTab}>
          {icon && <Icon name={icon} />}
          {label}
        </span>
      )}
      {note && <span className={s.groupNote}>{note}</span>}
    </div>
  );
}

/** A status dot; "run" pulses. */
export function Dot({ tone = "ok", run }: { tone?: Tone; run?: boolean }) {
  return <i className={s.dot} data-tone={tone} data-run={run ? "" : undefined} />;
}

/** Bars of a small chart, heights 0–100; `tones` colours some of them. */
export function Bars({ values, tones, h = 90, gap = 6 }: { values: readonly number[]; tones?: Record<number, Tone>; h?: number; gap?: number }) {
  return (
    <span className={s.bars} style={v({ height: h, gap })}>
      {values.map((b, i) => (
        <i key={i} data-tone={tones?.[i]} style={v({ height: `${b}%`, "--i": i })} />
      ))}
    </span>
  );
}

/** A list that ticks itself off, item by item, then starts again. */
export function Checks({ items, light, period = 7 }: { items: readonly ReactNode[]; light?: boolean; period?: number }) {
  return (
    <ul className={s.checks} data-light={light ? "" : undefined}>
      {items.map((t, i) => (
        <li key={i} style={v({ "--i": i, "--n": items.length, "--T": `${period}s` })}>
          <span className={s.checkBox}>
            <Icon name="check" />
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** A white sheet (a brief) laid on the dark board. */
export function Paper({
  x,
  y,
  w,
  h,
  rot = 0,
  children,
  stack,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  children: ReactNode;
  stack?: boolean;
}) {
  return (
    <div className={s.paperWrap} style={at(x, y, w, h, { rotate: `${rot}deg` })}>
      {stack && <span className={s.paperUnder} />}
      <div className={s.paper}>{children}</div>
    </div>
  );
}

export function Avatar({ initials, tone }: { initials: string; tone?: Tone }) {
  return (
    <span className={s.avatar} data-tone={tone}>
      {initials}
    </span>
  );
}

export function Toggle({ on = true }: { on?: boolean }) {
  return <span className={s.toggle} data-on={on ? "" : undefined} />;
}

/** A pointer that travels along `d` (a drag), with something in hand. */
export function Drag({ d, dur = 6, children }: { d: string; dur?: number; children?: ReactNode }) {
  return (
    <span className={s.drag} style={{ offsetPath: `path("${d}")`, ...v({ "--dur": `${dur}s` }) }}>
      {children}
      <svg className={s.cursor} viewBox="0 0 24 24">
        <path d="M5 3.5 18.5 12l-6 1.6L9.4 19.5z" />
      </svg>
    </span>
  );
}

/** Anything placed at x, y (and w, h) on the stage. */
export function At({ x, y, w, h, children, className, style }: { x: number; y: number; w?: number; h?: number; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={[s.at, className].filter(Boolean).join(" ")} style={{ ...at(x, y, w, h), ...style }}>
      {children}
    </div>
  );
}

/** A small step pill (48 px tall): an icon and a name. */
export function Mini({ x, y, w = 160, icon, name, hl, tone, dashed }: { x: number; y: number; w?: number; icon: IconName; name: ReactNode; hl?: boolean; tone?: Tone; dashed?: boolean }) {
  return (
    <span className={s.mini} data-hl={hl ? "" : undefined} data-tone={tone} data-dashed={dashed ? "" : undefined} style={at(x, y, w)}>
      <Icon name={icon} />
      {name}
    </span>
  );
}

export { Icon };
export const k = s;
