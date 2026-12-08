"use client";

import { useState, type CSSProperties } from "react";
import { developer } from "@/content/developer";
import s from "./DevTerminal.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// When each command starts typing (s), and how long a character takes.
const CHAR = 0.032;
const T_INSTALL = 0.4;
const T_INIT = 2.1;
const T_TREE = 3.6;
const T_AFTER = [4.9, 6.4, 7.9];

/**
 * The Developer Hub's window: a terminal in which the CLI is installed and a machine created,
 * run, tested and built (the documentation's own commands), and beside it the new machine's
 * files as they appear. Illustrative; the commands are real. With reduced motion it shows the
 * finished state. It plays once it scrolls into view (useLive on its section sets data-in).
 * The install command can be copied.
 */
export function DevTerminal() {
  const t = developer.terminal;
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(t.install);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard refused (permissions): the command stays on screen to copy by hand.
    }
  };
  const cmd = (text: string, at: number, ok = true) => (
    <p
      className={s.line}
      style={vars({
        "--d": `${at}s`,
        "--n": text.length,
        "--t": `${(text.length * CHAR).toFixed(2)}s`,
      })}
    >
      <span className={s.prompt} aria-hidden="true">
        $
      </span>
      <span className={s.typed}>{text}</span>
      {ok && (
        <span className={s.ok} aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
        </span>
      )}
    </p>
  );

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
        <button
          type="button"
          className={s.copy}
          onClick={copy}
          data-done={copied || undefined}
        >
          {copied ? "Copied" : "Copy install command"}
        </button>
      </div>

      <div className={s.panes}>
        <div className={s.term}>
          {cmd(t.install, T_INSTALL)}
          {cmd(t.init, T_INIT)}
          {t.after.map((c, i) => (
            <div key={c}>{cmd(c, T_AFTER[i])}</div>
          ))}
          <p
            className={s.line}
            style={vars({
              "--d": `${T_AFTER[2] + 1.4}s`,
              "--n": 1,
              "--t": "0s",
            })}
            aria-hidden="true"
          >
            <span className={s.prompt}>$</span>
            <span className={s.caret} />
          </p>
        </div>

        <div className={s.files}>
          <p className={s.filesHead}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M2.5 5.5a2 2 0 0 1 2-2h3.6l1.8 2h5.6a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2z" />
            </svg>
            HelloWorld/
          </p>
          <ul>
            {t.tree.map(([file, what], i) => (
              <li key={file} style={vars({ "--d": `${T_TREE + i * 0.14}s` })}>
                <span className={s.file}>{file}</span>
                <span className={s.what}>{what}</span>
              </li>
            ))}
          </ul>
          <p
            className={s.ready}
            style={vars({ "--d": `${T_AFTER[2] + 1.2}s` })}
          >
            <i aria-hidden="true" /> Ready to submit for review
          </p>
        </div>
      </div>
    </figure>
  );
}
