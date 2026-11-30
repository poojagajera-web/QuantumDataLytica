"use client";

import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Link from "@/components/ui/SiteLink";
import s from "./Faq.module.scss";

/** `link` is a line of its own under the answer, so the answer matches the FAQPage schema. */
export type FaqItem = { question: string; answer: string; link?: { label: string; href: string } };

/**
 * Accordion of numbered glass rows. Every answer is in the initial HTML so it matches
 * the FAQPage schema. One row is open at a time; the arrow keys, Home and End move
 * between the questions (the WAI-ARIA accordion pattern).
 */
export function Faq({ items, defaultOpen = -1 }: { items: FaqItem[]; defaultOpen?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = items.length - 1;
    const map: Record<string, number> = {
      ArrowDown: i === last ? 0 : i + 1,
      ArrowUp: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    triggers.current[map[e.key]]?.focus();
  };

  // A soft light follows the pointer across a row (set on the light layer only, so
  // the row's text never restyles).
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const light = e.currentTarget.firstElementChild as HTMLElement | null;
    if (!light) return;
    const r = e.currentTarget.getBoundingClientRect();
    light.style.setProperty("--mx", `${e.clientX - r.left}px`);
    light.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div className={s.list}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        return (
          <div key={item.question} className={s.item} data-open={isOpen || undefined} data-faq-item onPointerMove={onPointerMove}>
            <span className={s.light} aria-hidden="true" />
            <h3 className={s.heading}>
              <button
                ref={(node) => {
                  triggers.current[i] = node;
                }}
                id={buttonId}
                type="button"
                className={s.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span className={s.index}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.question}>{item.question}</span>
                <span className={s.toggle} aria-hidden="true">
                  <i />
                  <i />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className={s.panel}>
              <div className={s.panelInner}>
                <p className={s.answer}>{item.answer}</p>
                {item.link && (
                  <Link href={item.link.href} className={s.answerLink} tabIndex={isOpen ? 0 : -1}>
                    {item.link.label}
                  </Link>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
