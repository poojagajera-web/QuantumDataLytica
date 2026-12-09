"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Link from "@/components/ui/SiteLink";
import type { Post } from "@/content/resourceLists";
import { live } from "@/content/resources";
import { formatDate } from "./parts";
import s from "./Blog.module.scss";

// Every post: a filter by topic (the old blog's categories, with their counts), then a grid that
// grows nine at a time. Covers are never cropped: each sits whole in its frame, over a soft blur
// of itself.

const STEP = 9;

export function PostCover({ post, sizes }: { post: Post; sizes: string }) {
  return (
    <span className={s.cover}>
      <Image src={post.image} alt="" fill sizes={sizes} className={s.coverBlur} aria-hidden="true" />
      <Image src={post.image} alt="" fill sizes={sizes} className={s.coverImg} />
    </span>
  );
}

export function BlogGrid({ posts }: { posts: Post[] }) {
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

      <ul className={s.grid}>
        {shown.map((p) => (
          <li key={p.href}>
            <Link href={live(p.href)} className={s.post}>
              <PostCover post={p} sizes="(max-width: 1199px) 45vw, 560px" />
              <span className={s.postMeta}>
                <span>{p.category}</span>
                <time dateTime={p.date}>{formatDate(p.date)}</time>
              </span>
              <span className={s.postTitle}>{p.title}</span>
              <span className={s.postBy}>By {p.author}</span>
            </Link>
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
