"use client";

import { useLenis } from "lenis/react";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { AUTHORS, CATEGORIES } from "@/content/archives";
import { fieldsOf, norm, score, terms, type IndexDoc, type KeywordTag, type SearchIndex } from "@/content/blogSearch";
import { POSTS } from "@/content/resourceLists";
import { PostCard } from "./BlogGrid";
import b from "./Blog.module.scss";
import x from "./BlogSearch.module.scss";

// The Blog's search, filters and tags (as the old blog had: a search box and its categories, and
// a topic tag on each post). The search sits in the masthead and reads every article in full
// (app/blog/search-index.json, loaded on first use). One list follows it, the newest post large at
// its top until something is searched, filtered or put in another order; then every match is an
// ordinary card. Topic, author and order filter the list,
// the active filters show as tags that can be removed one by one, and the view lives in the
// address (?q=&topic=&author=&sort=), so it can be shared. The old blog's own addresses still
// work: ?searchtext= for a search and ?cat= for a topic.

const STEP = 9;
type Sort = "best" | "new" | "old";

// The old blog's topic numbers (WordPress category ids), for its ?cat= links.
const OLD_CAT: Record<string, string> = {
  "2": "data-management-innovations",
  "3": "data-marketplace-innovation",
  "4": "efficient-data-management-solutions",
  "5": "workflow-automation",
  "10": "expert-insights-solutions",
  "11": "personalized-learning",
};

// Topics in a steady order (most posts first), so the buttons never move as counts change.
const TOPICS = [...CATEGORIES].sort(
  (a, z) => POSTS.filter((p) => p.category === z.name).length - POSTS.filter((p) => p.category === a.name).length,
);

let loading: Promise<Map<string, IndexDoc>> | null = null;
const loadIndex = () =>
  (loading ??= fetch("/blog/search-index.json")
    .then((r) => r.json() as Promise<SearchIndex>)
    .then((i) => new Map(i.docs.map((d) => [d.h, d])))
    .catch(() => {
      // Offline or failed: search the titles and summaries, try the full text again next time.
      loading = null;
      return new Map<string, IndexDoc>();
    }));

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

export function BlogExplorer({
  masthead,
  lead,
  title,
  tags,
}: {
  masthead: ReactNode;
  /** The newest post's large card (POSTS[0]). */
  lead: ReactNode;
  title: string[];
  tags: KeywordTag[];
}) {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [author, setAuthor] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("best");
  const [count, setCount] = useState(STEP);
  const [docs, setDocs] = useState<Map<string, IndexDoc> | null>(null);
  const [jump, setJump] = useState(0);
  const field = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLElement>(null);
  const lenis = useLenis();

  const ts = useMemo(() => terms(q), [q]);
  const searching = ts.length > 0;
  const order: Sort = searching ? sort : sort === "best" ? "new" : sort;

  const want = useCallback(() => {
    if (!docs) loadIndex().then(setDocs);
  }, [docs]);

  // Read a shared view from the address once, after the first paint matches the server's.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const q0 = p.get("q") ?? p.get("searchtext") ?? "";
    const t0 = CATEGORIES.find((c) => c.slug === (p.get("topic") ?? OLD_CAT[p.get("cat") ?? ""]));
    const a0 = AUTHORS.find((a) => a.slug === p.get("author"));
    const s0 = p.get("sort");
    /* eslint-disable react-hooks/set-state-in-effect -- the address is only readable in the browser */
    if (q0) setQ(q0);
    if (t0) setTopic(t0.name);
    if (a0) setAuthor(a0.name);
    if (s0 === "newest") setSort("new");
    if (s0 === "oldest") setSort("old");
    /* eslint-enable react-hooks/set-state-in-effect */
    if (q0) loadIndex().then(setDocs);
  }, []);

  // And keep the address in step.
  useEffect(() => {
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    const t = CATEGORIES.find((c) => c.name === topic);
    if (t) p.set("topic", t.slug);
    const a = AUTHORS.find((c) => c.name === author);
    if (a) p.set("author", a.slug);
    if (sort !== "best") p.set("sort", sort === "new" ? "newest" : "oldest");
    const next = `${window.location.pathname}${p.size ? `?${p}` : ""}${window.location.hash}`;
    if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(window.history.state, "", next);
    }
  }, [q, topic, author, sort]);

  // "/" puts the cursor in the search, as on many sites.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      field.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll to the results once the page has changed to show them.
  useEffect(() => {
    if (!jump) return;
    const el = results.current;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -120, duration: 1 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [jump, lenis]);
  const toResults = () => setJump((n) => n + 1);

  const typed = (v: string) => {
    setQ(v);
    setCount(STEP);
    want();
  };
  const pickTopic = (name: string | null, scroll = false) => {
    setTopic((t) => (name === null || t === name ? null : name));
    setCount(STEP);
    if (scroll) toResults();
  };
  const pickAuthor = (name: string | null) => {
    setAuthor(name);
    setCount(STEP);
  };
  const clearAll = () => {
    setQ("");
    setTopic(null);
    setAuthor(null);
    setSort("best");
    setCount(STEP);
  };

  // Every post with its score for the words typed (all posts, when nothing is typed).
  const scored = useMemo(
    () =>
      POSTS.map((p, i) => ({ p, i, ...(searching ? score(fieldsOf(p, docs?.get(p.href)), ts) : { score: 1, inText: false }) })).filter(
        (r) => r.score > 0,
      ),
    [ts, docs, searching],
  );

  // Counts beside each topic and author answer "how many if I choose this", given the rest.
  const topicCount = (name: string) => scored.filter((r) => r.p.category === name && (!author || r.p.author === author)).length;
  const authorCount = (name: string) => scored.filter((r) => r.p.author === name && (!topic || r.p.category === topic)).length;

  const list = useMemo(() => {
    const l = scored.filter((r) => (!topic || r.p.category === topic) && (!author || r.p.author === author));
    if (order === "best") l.sort((a, z) => z.score - a.score || a.i - z.i);
    else if (order === "old") l.sort((a, z) => z.i - a.i);
    return l;
  }, [scored, topic, author, order]);

  const filtered = searching || topic !== null || author !== null;
  // The newest post opens the list as a large card, so it is left out of the cards below it.
  const large = !filtered && order === "new";
  const cards = large ? list.slice(1) : list;
  const shown = cards.slice(0, count);
  const allCount = scored.filter((r) => !author || r.p.author === author).length;
  const noun = (n: number) => `${n} ${n === 1 ? "article" : "articles"}`;

  return (
    <>
      <section className={b.hero} data-header="dark" aria-labelledby="blog-title">
        <span className={b.heroGlow} aria-hidden="true" />
        <div className={`container ${b.mast}`}>
          {masthead}

          <div className={x.find}>
            <form
              role="search"
              className={x.field}
              onSubmit={(e) => {
                e.preventDefault();
                field.current?.blur();
                if (searching) toResults();
              }}
            >
              <SearchIcon />
              <input
                ref={field}
                type="search"
                value={q}
                onChange={(e) => typed(e.target.value)}
                onFocus={want}
                placeholder="Search articles"
                aria-label="Search the blog"
                aria-controls="blog-results"
                enterKeyHint="search"
                autoComplete="off"
                spellCheck={false}
              />
              {q ? (
                <button
                  type="button"
                  className={x.clear}
                  onClick={() => {
                    typed("");
                    field.current?.focus();
                  }}
                  aria-label="Clear the search"
                >
                  <CloseIcon />
                </button>
              ) : (
                <kbd className={x.kbd} aria-hidden="true">
                  /
                </kbd>
              )}
            </form>

            <div className={x.popular} role="group" aria-label="Popular tags">
              <span className={x.popLabel}>Popular tags</span>
              {tags.map((t) => (
                <button
                  key={t.q}
                  type="button"
                  className={x.pop}
                  aria-pressed={norm(q) === norm(t.q)}
                  onClick={() => {
                    typed(norm(q) === norm(t.q) ? "" : t.q);
                    toResults();
                  }}
                >
                  {t.label} <span>{t.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className={b.stageWrap}>
        <div className={b.stage} data-header="light">
          <section ref={results} id="blog-results" className={`container ${b.all} ${x.first}`} aria-labelledby="blog-all">
            <div className={b.allHead}>
              {searching ? (
                <h2 id="blog-all" className={b.h2}>
                  Results for <em className={x.query}>“{q.trim()}”</em>
                </h2>
              ) : (
                <SplitHeading as="h2" className={b.h2}>
                  <span id="blog-all">{title[0]}</span> <em>{title[1]}</em>
                </SplitHeading>
              )}
              <p aria-live="polite">
                {searching
                  ? `${noun(list.length)} found${order === "best" ? ", best match first" : ""}.`
                  : `${noun(list.length)}, ${order === "old" ? "oldest" : "newest"} first.`}
              </p>
            </div>

            <div className={b.gridWrap}>
              <div className={x.filters}>
                <div className={`${b.topics} ${x.toolbar}`}>
                  <div className={x.chips} role="group" aria-label="Filter by topic">
                    <button type="button" aria-pressed={topic === null} onClick={() => pickTopic(null)}>
                      All topics <span>{allCount}</span>
                    </button>
                    {TOPICS.map((c) => {
                      const n = topicCount(c.name);
                      return (
                        <button
                          key={c.slug}
                          type="button"
                          aria-pressed={topic === c.name}
                          disabled={n === 0 && topic !== c.name}
                          onClick={() => pickTopic(c.name)}
                        >
                          {c.name} <span>{n}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className={x.selects}>
                    <label className={x.select}>
                      <span className="sr-only">Author</span>
                      <select value={author ?? ""} onChange={(e) => pickAuthor(e.target.value || null)}>
                        <option value="">All authors</option>
                        {AUTHORS.map((a) => (
                          <option key={a.slug} value={a.name}>
                            {a.name} ({authorCount(a.name)})
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className={x.select}>
                      <span className="sr-only">Order</span>
                      <select value={order} onChange={(e) => setSort(e.target.value as Sort)}>
                        {searching && <option value="best">Best match</option>}
                        <option value="new">Newest first</option>
                        <option value="old">Oldest first</option>
                      </select>
                    </label>
                  </div>
                </div>

                {filtered && (
                  <div className={x.active}>
                    <span className={x.activeLabel}>Showing</span>
                    {searching && (
                      <button type="button" className={x.on} onClick={() => typed("")} aria-label={`Remove the search “${q.trim()}”`}>
                        “{q.trim()}” <CloseIcon />
                      </button>
                    )}
                    {topic && (
                      <button type="button" className={x.on} onClick={() => pickTopic(null)} aria-label={`Remove the topic ${topic}`}>
                        {topic} <CloseIcon />
                      </button>
                    )}
                    {author && (
                      <button type="button" className={x.on} onClick={() => pickAuthor(null)} aria-label={`Remove the author ${author}`}>
                        By {author} <CloseIcon />
                      </button>
                    )}
                    <button type="button" className={x.clearAll} onClick={clearAll}>
                      Clear all
                    </button>
                  </div>
                )}
              </div>

              {large && lead}

              {list.length > 0 ? (
                <ul className={b.grid}>
                  {shown.map((r) => (
                    <li key={r.p.href}>
                      <PostCard post={r.p} onTopic={(t) => pickTopic(t, true)} mark={searching ? ts : undefined} inText={searching && r.inText} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className={x.empty}>
                  <p className={x.emptyTitle}>No articles match {searching ? `“${q.trim()}”` : "these filters"}.</p>
                  <p className={x.emptyText}>Try a shorter word, a different topic, or one of these tags:</p>
                  <div className={x.emptyTags}>
                    {tags.map((t) => (
                      <button key={t.q} type="button" className={x.on} onClick={() => typed(t.q)}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <button type="button" className={b.moreBtn} onClick={clearAll}>
                    Clear search and filters
                  </button>
                </div>
              )}

              {cards.length > count && (
                <button type="button" className={b.moreBtn} onClick={() => setCount((c) => c + STEP)}>
                  Show more articles <span>{cards.length - count} more</span>
                </button>
              )}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
