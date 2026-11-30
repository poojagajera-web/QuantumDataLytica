"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";

type SplitHeadingProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  /** ScrollTrigger start position. */
  start?: string;
  delay?: number;
};

/** A title's own markup, kept while its rows stand in for it. */
const sources = new WeakMap<Element, string>();

/**
 * Rewrites a heading as the rows the browser has just laid it out in, one per line. SplitText
 * finds lines by measuring while it lifts the words out one at a time, and a balanced title
 * (text-wrap) balances again at every step: Safari ended up with lines that fit no screen,
 * Firefox with words on lines of their own. Handed finished rows, it has nothing to measure.
 */
function layRows(el: HTMLElement) {
  sources.set(el, el.innerHTML);
  if (!el.offsetWidth) return;
  const half = (parseFloat(getComputedStyle(el).fontSize) * el.getBoundingClientRect().width) / el.offsetWidth / 2;
  const rows: { mid: number; range: Range }[] = [];
  const texts = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = texts.nextNode() as Text | null; n; n = texts.nextNode() as Text | null) {
    for (const word of n.data.matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(n, word.index);
      range.setEnd(n, word.index + word[0].length);
      const box = range.getBoundingClientRect();
      const mid = (box.top + box.bottom) / 2;
      const row = rows.at(-1);
      if (row && Math.abs(row.mid - mid) < half) row.range.setEnd(n, range.endOffset);
      else rows.push({ mid, range });
    }
  }
  const lines = rows.map(({ range }) => {
    const line = range.cloneContents();
    // A row inside one accent leaves the accent itself behind: put it back round the words.
    let up = range.commonAncestorContainer;
    if (up.nodeType === Node.TEXT_NODE) up = up.parentNode!;
    for (; up !== el; up = up.parentNode!) {
      const wrap = up.cloneNode() as Element;
      wrap.append(...line.childNodes);
      line.append(wrap);
    }
    for (const br of line.querySelectorAll("br")) br.replaceWith(" ");
    // For Firefox (_base.scss): is there more of the line after the accent words?
    for (const em of line.querySelectorAll("em")) em.toggleAttribute("data-mid", em !== line.lastChild);
    return line;
  });
  el.replaceChildren(...lines.flatMap((line, i) => (i ? [" ", document.createElement("br"), line] : [line])));
  el.style.whiteSpace = "nowrap";
}

/** SplitText that breaks lines where the browser did, on the first split and every re-split. */
class SteadySplit extends SplitText {
  split(vars: SplitText.Vars) {
    if (this.isSplit) this.revert();
    const els = this.elements as HTMLElement[];
    els.forEach(layRows);
    super.split(vars);
    for (const el of els) el.style.removeProperty("white-space");
    return this;
  }

  revert() {
    if (this.isSplit) {
      super.revert();
      for (const el of this.elements) el.innerHTML = sources.get(el) ?? el.innerHTML;
    }
    return this;
  }
}

/** Heading whose lines roll up in 3D (rotateX) when scrolled into view. */
export function SplitHeading({ as: Tag = "h2", children, className, id, start = "top 86%", delay = 0 }: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.reduce, () => {
        gsap.set(el, { visibility: "visible" });
      });
      mm.add(MQ.motion, () => {
        const split = new SteadySplit(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          deepSlice: false, // The rows come sliced.
          onSplit(self) {
            gsap.set(el, { visibility: "visible" });
            return gsap.from(self.lines, {
              yPercent: 118,
              rotationX: -70,
              transformOrigin: "50% 100%",
              transformPerspective: 900,
              stagger: 0.085,
              duration: 1.3,
              delay,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start, once: true },
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className} data-split="">
      {children}
    </Tag>
  );
}
