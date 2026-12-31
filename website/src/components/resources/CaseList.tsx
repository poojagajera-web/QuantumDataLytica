"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import type { UseCase } from "@/content/resourceLists";
import { formatDate } from "./parts";
import s from "./UseCases.module.scss";

// The full list of use cases: a filter by industry, then one case laid open and a row for each of
// the others, newest first (with a filter on, every match is a row). On a pointer, the case's cover
// follows the pointer beside the row it is over.

// The case laid open: Hotel Switchboard, the one with approved figures (its title carries them) and
// the one every "case study" link on the site leads to (user, 2026-12-18 and 2026-12-31).
const OPEN = "/use-cases/hotel-switchboard-cloud-cost-reduction-quantumdatalytica-case-study/";

export function CaseList({ items }: { items: UseCase[] }) {
  const industries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of items) counts.set(c.industry, (counts.get(c.industry) ?? 0) + 1);
    return [...counts];
  }, [items]);
  const [filter, setFilter] = useState<string | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const first = items.find((c) => c.href === OPEN) ?? items[0];
  const shown = items.map((c, i) => ({ c, i })).filter(({ c }) => (filter ? c.industry === filter : c !== first));

  const move = (e: React.PointerEvent) => {
    const box = list.current?.getBoundingClientRect();
    if (!box || !list.current) return;
    // Beside the pointer, kept inside the list so it never runs off the page.
    list.current.style.setProperty("--px", `${Math.min(e.clientX - box.left + 40, box.width - 400)}px`);
    list.current.style.setProperty("--py", `${e.clientY - box.top - 120}px`);
  };

  return (
    <div className={s.listWrap}>
      <div className={s.filters} role="group" aria-label="Filter by industry">
        <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)}>
          All <span>{items.length}</span>
        </button>
        {industries.map(([name, n]) => (
          <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
            {name} <span>{n}</span>
          </button>
        ))}
      </div>

      {!filter && (
        <article className={s.feature}>
          <div className={s.featureText}>
            <p className={s.featureMeta}>
              <span className={s.tag}>{first.industry}</span>
              <time dateTime={first.date}>{formatDate(first.date)}</time>
            </p>
            <h3 className={s.featureTitle}>{first.title}</h3>
            <p className={s.featureLine}>{first.line}</p>
            <Button href={first.href} cta="Read the use case" ctaLocation="use-cases-featured">
              Read the use case
            </Button>
          </div>
          <div className={s.featureImage} data-header="picture">
            <Image src={first.image} alt={first.title} width={first.w} height={first.h} sizes="(max-width: 1199px) 90vw, 900px" />
          </div>
        </article>
      )}

      <div ref={list} className={s.list} onPointerMove={move} onPointerLeave={() => setHover(null)}>
        <ul className={s.rows}>
          {shown.map(({ c, i }) => (
            <li key={c.href}>
              <Link href={c.href} className={s.row} onPointerEnter={() => setHover(i)} onFocus={() => setHover(null)}>
                <span className={s.rowMeta}>
                  <time dateTime={c.date}>{formatDate(c.date)}</time>
                  <span className={s.tag}>{c.industry}</span>
                </span>
                <span className={s.rowMain}>
                  <span className={s.rowTitle}>{c.title}</span>
                  <span className={s.rowLine}>{c.line}</span>
                </span>
                <span className={s.rowGo} aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="M4 12 12 4M5.5 4H12v6.5" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* The covers, stacked; the hovered one shows beside the pointer. */}
        <div className={s.peek} aria-hidden="true">
          {items.map((c, i) => (
            <Image key={c.href} src={c.image} alt="" width={c.w} height={c.h} sizes="420px" data-on={hover === i ? "" : undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}
