"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import s from "./BlogPost.module.scss";

// The two moving parts of a post page: the contents list (it marks the section being read and
// fills a line as the article goes by) and the share row (copy the link, or post it).

export type TocItem = { id: string; label: string };

export function Toc({ items, articleId, label = "In this article" }: { items: TocItem[]; articleId: string; label?: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const [read, setRead] = useState(0);
  const lenis = useLenis();
  const frame = useRef(0);

  useEffect(() => {
    const article = document.getElementById(articleId);
    const heads = items.map((i) => document.getElementById(i.id)).filter((x): x is HTMLElement => !!x);
    const measure = () => {
      frame.current = 0;
      // The section being read: the last heading above a line a third of the way down.
      const line = window.innerHeight * 0.32;
      let current = heads[0]?.id;
      for (const h of heads) if (h.getBoundingClientRect().top <= line) current = h.id;
      setActive(current);
      if (article) {
        const r = article.getBoundingClientRect();
        const done = (window.innerHeight * 0.6 - r.top) / r.height;
        setRead(Math.min(1, Math.max(0, done)));
      }
    };
    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame.current);
    };
  }, [items, articleId]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    // Handled here, not by the page's anchor scrolling: the heading lands with room above it
    // (more on the way up, when the header comes back).
    e.stopPropagation();
    // (Worked out from the page's own scroll position, which is right even when the smooth
    // scroll has not caught up with a scroll it did not make.)
    const top = target.getBoundingClientRect().top;
    const y = top + window.scrollY - (top < 0 ? 132 : 40);
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav className={s.toc} aria-label={label}>
      <p className={s.railLabel}>{label}</p>
      <div className={s.tocBody}>
        <span className={s.tocTrack} aria-hidden="true">
          <span style={{ transform: `scaleY(${read})` }} />
        </span>
        <ol className={s.tocList}>
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined} onClick={(e) => go(e, i.id)}>
                {i.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

export function Share({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this link", url);
    }
  };
  const u = encodeURIComponent(url);
  return (
    <div className={s.share}>
      <button type="button" className={s.shareBtn} onClick={copy} aria-live="polite">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          {copied ? (
            <path d="m4.5 10.5 3.5 3.5 7.5-8" />
          ) : (
            <>
              <path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5L9.8 5.2" />
              <path d="M11.5 8.5a3.5 3.5 0 0 0-5 0L4 11a3.5 3.5 0 0 0 5 5l1.2-1.2" />
            </>
          )}
        </svg>
        {copied ? "Link copied" : "Copy link"}
      </button>
      <a className={s.shareIcon} href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn (opens in a new tab)">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path className={s.fill} d="M4.6 7.4h2.6V16H4.6zM5.9 3.4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M8.8 7.4h2.5v1.2c.4-.7 1.2-1.4 2.6-1.4 2.7 0 3.2 1.8 3.2 4.1V16h-2.6v-4.2c0-1 0-2.3-1.4-2.3s-1.7 1.1-1.7 2.2V16H8.8z" />
        </svg>
      </a>
      <a className={s.shareIcon} href={`https://twitter.com/intent/tweet?url=${u}&text=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X (opens in a new tab)">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path className={s.fill} d="M14.6 3.5h2.3l-5 5.7 5.9 7.3h-4.6l-3.6-4.4-4.1 4.4H3.2l5.3-6.1L2.9 3.5h4.7l3.2 4.1zm-.8 11.7h1.3L6.8 4.8H5.4z" />
        </svg>
      </a>
    </div>
  );
}
