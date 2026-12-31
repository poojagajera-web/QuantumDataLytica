"use client";

import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { categoryHref } from "@/content/archives";
import type { Post } from "@/content/resourceLists";
import { formatDate } from "./parts";
import s from "./Blog.module.scss";
import x from "./BlogSearch.module.scss";

// Every post: a filter by topic (the old blog's categories, with their counts), then a grid that
// grows nine at a time. Covers are never cropped: each sits whole in its frame, over a soft blur
// of itself. Each card carries its topic as a tag: a button where the page can filter (the blog),
// otherwise a link to the topic's page.

const STEP = 9;

/** `eager`: for a cover at the top of its page, which is the page's largest image and must not wait. */
export function PostCover({ post, sizes, eager }: { post: Post; sizes: string; eager?: boolean }) {
  const loading = eager ? "eager" : undefined;
  return (
    <span className={s.cover} data-header="picture">
      <Image src={post.image} alt="" fill sizes={sizes} className={s.coverBlur} aria-hidden="true" loading={loading} />
      <Image src={post.image} alt="" fill sizes={sizes} className={s.coverImg} loading={loading} />
    </span>
  );
}

const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The title with each searched word marked (the whole word that starts with it). */
function marked(text: string, ts: string[]): ReactNode {
  // The word must start the title or follow a non-letter (no lookbehind: older iPad Safari lacks it).
  const parts = ts.map((t) => (t.length < 3 ? `${esc(t)}(?![\\p{L}\\p{N}])` : `${esc(t)}[\\p{L}\\p{N}]*`));
  const re = new RegExp(`(^|[^\\p{L}\\p{N}])(${parts.join("|")})`, "giu");
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    const start = m.index + m[1].length;
    out.push(text.slice(last, start), <mark key={start}>{m[2]}</mark>);
    last = start + m[2].length;
  }
  out.push(text.slice(last));
  return out;
}

export function PostCard({
  post,
  onTopic,
  mark,
  inText,
}: {
  post: Post;
  /** Filter by the post's topic on this page; without it, the tag opens the topic's page. */
  onTopic?: (name: string) => void;
  /** Searched words to mark in the title. */
  mark?: string[];
  /** A searched word is only in the article's text. */
  inText?: boolean;
}) {
  const topicPath = categoryHref(post.category);
  return (
    <article className={`${s.post} ${x.card}`}>
      <PostCover post={post} sizes="(max-width: 1199px) 45vw, 560px" />
      <div className={s.postMeta}>
        {onTopic ? (
          <button type="button" className={x.tag} onClick={() => onTopic(post.category)} aria-label={`Show articles on ${post.category}`}>
            {post.category}
          </button>
        ) : topicPath ? (
          <Link href={topicPath} className={x.tag}>
            {post.category}
          </Link>
        ) : (
          <span>{post.category}</span>
        )}
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </div>
      <Link href={post.href} className={`${s.postTitle} ${x.stretch}`}>
        {mark?.length ? marked(post.title, mark) : post.title}
      </Link>
      {inText && <span className={x.note}>Mentioned in the article</span>}
      <span className={s.postBy}>By {post.author}</span>
    </article>
  );
}

export function BlogGrid({ posts, filter = true }: { posts: Post[]; filter?: boolean }) {
  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return [...counts].sort((a, b) => b[1] - a[1]);
  }, [posts]);
  const [topic, setTopic] = useState<string | null>(null);
  const [count, setCount] = useState(STEP);
  const list = posts.filter((p) => !topic || p.category === topic);
  const shown = list.slice(0, count);

  const choose = (t: string | null) => {
    setTopic(t);
    setCount(STEP);
  };

  return (
    <div className={s.gridWrap}>
      {filter && topics.length > 1 && (
        <div className={s.topics} role="group" aria-label="Filter by topic">
          <button type="button" aria-pressed={topic === null} onClick={() => choose(null)}>
            All topics <span>{posts.length}</span>
          </button>
          {topics.map(([name, n]) => (
            <button key={name} type="button" aria-pressed={topic === name} onClick={() => choose(name)}>
              {name} <span>{n}</span>
            </button>
          ))}
        </div>
      )}

      <ul className={s.grid}>
        {shown.map((p) => (
          <li key={p.href}>
            <PostCard post={p} onTopic={filter && topics.length > 1 ? (t) => choose(topic === t ? null : t) : undefined} />
          </li>
        ))}
      </ul>

      {list.length > count && (
        <button type="button" className={s.moreBtn} onClick={() => setCount((c) => c + STEP)}>
          Show more articles <span>{list.length - count} more</span>
        </button>
      )}
    </div>
  );
}
