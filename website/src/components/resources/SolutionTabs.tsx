"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "@/components/ui/SiteLink";
import { Icon } from "@/components/feature/icons";
import type { SolutionComponent } from "@/content/dataSolution";
import { SolutionArt } from "./SolutionArt";
import s from "./Solution.module.scss";

// The six key components: a list of tabs on the left, the chosen one open on the right. Every
// panel is in the page (the others hidden), so all of the old page's words stay in the HTML.
// Arrow keys, Home and End move between tabs.

export function SolutionTabs({ items }: { items: SolutionComponent[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    // Move from the tab that has focus (the chosen one, unless focus was moved by script).
    const focused = tabs.current.findIndex((t) => t === document.activeElement);
    const from = focused >= 0 ? focused : active;
    const keys: Record<string, () => void> = {
      ArrowDown: () => go(from + 1),
      ArrowRight: () => go(from + 1),
      ArrowUp: () => go(from - 1),
      ArrowLeft: () => go(from - 1),
      Home: () => go(0),
      End: () => go(items.length - 1),
    };
    const k = keys[e.key];
    if (k) {
      e.preventDefault();
      k();
    }
  };

  return (
    <div className={s.console}>
      <div className={s.tabs} role="tablist" aria-label="Key components" aria-orientation="vertical" onKeyDown={onKey}>
        {items.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`sol-tab-${x.id}`}
            aria-selected={i === active}
            aria-controls={`sol-panel-${x.id}`}
            tabIndex={i === active ? 0 : -1}
            className={s.tab}
            onClick={() => setActive(i)}
          >
            <span className={s.tabNum}>{String(i + 1).padStart(2, "0")}</span>
            <span className={s.tabIcon} aria-hidden="true">
              <Icon name={x.icon} />
            </span>
            <span className={s.tabName}>{x.name}</span>
          </button>
        ))}
      </div>

      {items.map((x, i) => (
        <div
          key={x.id}
          role="tabpanel"
          id={`sol-panel-${x.id}`}
          aria-labelledby={`sol-tab-${x.id}`}
          hidden={i !== active}
          className={s.panel}
        >
          <SolutionArt id={x.id} />
          <div className={s.panelText}>
            <h3 className={s.panelTitle}>{x.name}</h3>
            <p className={s.panelBody}>{x.body}</p>
            <p className={s.benefit}>
              <span className={s.benefitIcon} aria-hidden="true">
                <Icon name="check" />
              </span>
              {x.benefit}
            </p>
            <Link href={x.link.href} className={s.panelLink}>
              {x.link.label}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 12 12 4M5.5 4H12v6.5" />
              </svg>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
