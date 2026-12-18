"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./Docs.module.scss";

// The documentation's two moving parts: the topic list, which follows the reader down the page,
// and the code blocks, which copy their code and open when long.

export type NavGroup = { group: string; items: { id: string; nav: string }[] };

export function DocsNav({ groups }: { groups: NavGroup[] }) {
  const ids = groups.flatMap((g) => g.items.map((i) => i.id));
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    // The topic whose top has most recently passed a line a third of the way down the screen.
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const pick = () => {
      const line = window.innerHeight * 0.32;
      let current = sections[0]?.id;
      for (const el of sections) if (el.getBoundingClientRect().top <= line) current = el.id;
      setActive(current);
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", pick);
    return () => {
      window.removeEventListener("scroll", pick);
      window.removeEventListener("resize", pick);
    };
  }, [ids.join(" ")]); // eslint-disable-line react-hooks/exhaustive-deps

  // On tablets the topics are one row of chips that scrolls sideways: keep the current one in view.
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const row = nav.current;
    if (!row || row.scrollWidth <= row.clientWidth + 1) return;
    const link = row.querySelector<HTMLElement>("[aria-current]");
    if (link) row.scrollTo({ left: link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav ref={nav} className={s.nav} aria-label="Documentation topics">
      <p className={s.navTitle}>Documentation</p>
      {groups.map((g) => (
        <div key={g.group} className={s.navGroup}>
          <p className={s.navGroupName}>{g.group}</p>
          <ul>
            {g.items.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined}>
                  {i.nav}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function CopyButton({ code, label = "Copy" }: { code: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={s.copy}
      onClick={() => {
        navigator.clipboard?.writeText(code).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        });
      }}
      aria-label={done ? "Copied" : `${label} code`}
    >
      {done ? (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m3.5 8.5 3 3 6-7" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <rect x="5" y="5" width="8" height="8" rx="1.5" />
          <path d="M3 10.5V4a1 1 0 0 1 1-1h6.5" />
        </svg>
      )}
      <span>{done ? "Copied" : label}</span>
    </button>
  );
}

/** A long block, shut to a few screens' worth until opened. */
export function LongCode({ lines, children }: { lines: number; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={s.long} data-open={open ? "" : undefined}>
      {children}
      <button type="button" className={s.longToggle} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? "Show less" : `Show all ${lines} lines`}
      </button>
    </div>
  );
}
