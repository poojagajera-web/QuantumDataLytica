"use client";

import { useState, type CSSProperties } from "react";
import { developer } from "@/content/developer";
import s from "./DevTerminal.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// How long a character takes, and the pause between commands (s).
const CHAR = 0.018;
const START = 0.3;
const PAUSE = 0.45;

// The steps' commands, numbered like the steps beside the window, each with its start time.
let at = START;
const GROUPS = developer.start.steps.map((step) => ({
  title: step.title,
  lines: step.code.map((text) => {
    const line = { text, d: at, t: text.length * CHAR };
    at += line.t + PAUSE;
    return line;
  }),
}));
const DONE = at;

/**
 * The Developer Hub's window: a terminal in which the CLI is installed and a machine created, run,
 * tested and built (the documentation's own commands), under the numbers of the steps beside it.
 * It is the one place on the page that shows them, each with a copy button. Illustrative; the
 * commands are real. With reduced motion it shows the finished state. It plays once it scrolls
 * into view (useLive on its section sets data-in).
 */
export function DevTerminal() {
  const t = developer.terminal;
  const [copied, setCopied] = useState("");
  const copy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(cmd);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      // Clipboard refused (permissions): the command stays on screen to copy by hand.
    }
  };

  return (
    <figure className={s.window} data-io="top 78%" aria-label={t.label}>
      <div className={s.bar}>
        <span className={s.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <p className={s.name}>
          <span>Terminal</span>
          {t.title}
        </p>
      </div>

      <div className={s.term}>
        {GROUPS.map((g, i) => (
          <div key={g.title} className={s.group}>
            <p className={s.comment}>
              # {i + 1}. {g.title}
            </p>
            {g.lines.map((c) => (
              <p key={c.text} className={s.line} style={vars({ "--d": `${c.d.toFixed(2)}s`, "--n": c.text.length, "--t": `${c.t.toFixed(2)}s` })}>
                <span className={s.prompt} aria-hidden="true">
                  $
                </span>
                <span className={s.typed}>{c.text}</span>
                <span className={s.ok} aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                  </svg>
                </span>
                <button type="button" className={s.copy} onClick={() => copy(c.text)} aria-label={`Copy the command: ${c.text}`} data-done={copied === c.text || undefined}>
                  {copied === c.text ? "Copied" : "Copy"}
                </button>
              </p>
            ))}
          </div>
        ))}
        <p className={s.ready} style={vars({ "--d": `${DONE.toFixed(2)}s` })}>
          <i aria-hidden="true" /> {t.ready}
        </p>
      </div>
    </figure>
  );
}
