import Image from "next/image";
import type { ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { POSTS } from "@/content/resourceLists";
import { AUTHORS, CATEGORIES, countIn, postsIn, type ArchiveEntry } from "@/content/archives";
import { AUTHOR_PROFILES } from "@/content/authors";
import { BlogGrid, PostCover } from "./BlogGrid";
import { Crumbs, formatDate } from "./parts";
import b from "./Blog.module.scss";
import s from "./Archive.module.scss";

// A blog archive: one topic (/category/<slug>/) or one author (/author/<slug>/). The blog's own
// masthead and cards (Blog.tsx), so it reads as part of the blog: on black, the name, its count
// and a switcher to the other topics or authors; on paper, the newest post large, then the rest.
// An author's page opens the paper with their profile (content/authors.ts): a portrait card
// with their links, and the old site's bio, its first paragraph large.
// A short archive is followed by the latest posts from elsewhere on the blog.

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

/** A bio paragraph, with the old page's bold words (**…**) in bold. */
const rich = (text: string): ReactNode[] => text.split("**").map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t));

const LINKEDIN = "M4.6 7.4h2.6V16H4.6zM5.9 3.4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M8.8 7.4h2.5v1.2c.4-.7 1.2-1.4 2.6-1.4 2.7 0 3.2 1.8 3.2 4.1V16h-2.6v-4.2c0-1 0-2.3-1.4-2.3s-1.7 1.1-1.7 2.2V16H8.8z";
const X = "M14.6 3.5h2.3l-5 5.7 5.9 7.3h-4.6l-3.6-4.4-4.1 4.4H3.2l5.3-6.1L2.9 3.5h4.7l3.2 4.1zm-.8 11.7h1.3L6.8 4.8H5.4z";

export function ArchivePage({ archive: a }: { archive: ArchiveEntry }) {
  const posts = postsIn(a);
  const [lead, ...rest] = posts;
  const topic = a.kind === "category";
  const words = a.name.split(" ");
  const others = topic ? CATEGORIES : AUTHORS;
  const elsewhere = posts.length < 4 ? POSTS.filter((p) => !posts.includes(p)).slice(0, 3) : [];
  const first = a.name.split(" ")[0];
  const profile = topic ? undefined : AUTHOR_PROFILES[a.slug];
  const social = profile
    ? [
        { label: "LinkedIn", href: profile.linkedin, d: LINKEDIN },
        { label: "X", href: profile.x, d: X },
      ]
    : [];

  return (
    <>
      <section className={b.hero} data-header="dark" aria-labelledby="archive-title">
        <span className={b.heroGlow} aria-hidden="true" />
        <div className={`container ${b.mast}`}>
          <div className={b.mastTop}>
            <Crumbs trail={[{ label: "Blog", href: "/blog/" }, { label: a.name }]} />
            <p className={b.mastCount}>
              {posts.length} {posts.length === 1 ? "article" : "articles"}
            </p>
          </div>
          <div className={b.mastHead}>
            <h1 id="archive-title" className={`${b.mastTitle} ${s.title}`}>
              {words.slice(0, -1).join(" ")} <em>{words[words.length - 1]}</em>
            </h1>
            <div className={b.mastSide}>
              {topic ? (
                <p className={b.kicker}>Topic</p>
              ) : (
                <p className={s.who}>
                  {profile ? (
                    <Image src={profile.photo} alt="" width={52} height={52} sizes="52px" className={s.avatar} aria-hidden="true" />
                  ) : (
                    <span className={s.avatar} aria-hidden="true">
                      {initials(a.name)}
                    </span>
                  )}
                  <span className={b.kicker}>Author</span>
                </p>
              )}
              <p className={b.mastIntro}>{profile ? profile.role : a.description}</p>
            </div>
          </div>
          <nav className={s.switch} aria-label={topic ? "Blog topics" : "Blog authors"}>
            <Link href="/blog/" className={s.pill}>
              All articles <span>{POSTS.length}</span>
            </Link>
            {others.map((o) => (
              <Link key={o.slug} href={o.path} className={s.pill} aria-current={o.slug === a.slug ? "page" : undefined}>
                {o.name} <span>{countIn(o)}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className={b.stageWrap}>
        <div className={b.stage} data-header="light">
          {profile && (
            <section className={`container ${s.profile}`} aria-labelledby="author-about">
              <div className={s.card}>
                <div className={s.photo}>
                  <Image src={profile.photo} alt={`Photo of ${a.name}`} width={350} height={400} sizes="(max-width: 767px) 70vw, 350px" />
                </div>
                <div className={s.cardFoot}>
                  <p className={s.cardName}>{a.name}</p>
                  <p className={s.cardRole}>{profile.role}</p>
                  <ul className={s.social}>
                    {social.map((l) => (
                      <li key={l.label}>
                        <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${a.name} on ${l.label} (opens in a new tab)`}>
                          <svg viewBox="0 0 20 20" aria-hidden="true">
                            <path d={l.d} />
                          </svg>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className={s.bio}>
                <h2 id="author-about" className={s.bioHead}>
                  About the author
                </h2>
                <p className={s.lede}>{rich(profile.bio[0])}</p>
                <div className={s.cols}>
                  {profile.bio.slice(1).map((t) => (
                    <p key={t.slice(0, 24)}>{rich(t)}</p>
                  ))}
                </div>
              </div>
            </section>
          )}

          {lead && (
            <section className={`container ${b.lead}`} aria-labelledby="archive-latest">
              <h2 id="archive-latest" className="sr-only">
                Latest {topic ? `in ${a.name}` : `by ${a.name}`}
              </h2>
              <Link href={lead.href} className={b.leadCard}>
                <PostCover post={lead} sizes="(max-width: 1199px) 90vw, 1000px" eager />
                <span className={b.leadText}>
                  <span className={b.leadMeta}>
                    <span className={b.leadTag}>Latest</span>
                    <span>{topic ? lead.author : lead.category}</span>
                  </span>
                  <span className={b.leadTitle}>{lead.title}</span>
                  <span className={b.leadExcerpt}>{lead.excerpt}</span>
                  <span className={b.leadBy}>
                    {lead.author} <span aria-hidden="true">·</span> <time dateTime={lead.date}>{formatDate(lead.date)}</time>
                  </span>
                  <span className={b.leadGo}>
                    Read article
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M4 12 12 4M5.5 4H12v6.5" />
                    </svg>
                  </span>
                </span>
              </Link>
            </section>
          )}

          {rest.length > 0 && (
            <section className={`container ${b.all}`} aria-labelledby="archive-more">
              <div className={b.allHead}>
                <h2 id="archive-more" className={b.h2}>
                  More <em>{topic ? "in this topic" : `by ${first}`}</em>
                </h2>
                <p>
                  {rest.length} more {rest.length === 1 ? "article" : "articles"}, newest first.
                </p>
              </div>
              <BlogGrid posts={rest} filter={!topic} />
            </section>
          )}

          {elsewhere.length > 0 && (
            <section className={`container ${b.all}`} aria-labelledby="archive-else">
              <div className={b.allHead}>
                <h2 id="archive-else" className={b.h2}>
                  Keep reading <em>on the blog</em>
                </h2>
                <p>The latest articles from other topics.</p>
              </div>
              <BlogGrid posts={elsewhere} filter={false} />
            </section>
          )}
        </div>
      </div>
    </>
  );
}
