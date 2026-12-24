import Image from "next/image";
import type { ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { plain, related, neighbours, type Article, type Block, type Inline, type List } from "@/content/blogPosts";
import type { Post } from "@/content/resourceLists";
import { authorHref, categoryHref } from "@/content/archives";
import { SITE } from "@/lib/site";
import { PostCover } from "./BlogGrid";
import { Toc, Share, type TocItem } from "./BlogPostClient";
import { Crumbs, formatDate } from "./parts";
import s from "./BlogPost.module.scss";

// A blog post page: the old post's words, in a reading room of its own.
// On black (every hero is black, user 2026-12-11): the topic, the title, who wrote it and when,
// and the cover whole beside it (covers carry words: never cropped). Then light paper in three
// columns: the contents list that follows the reader, the article, and a rail with the post's
// facts and sharing. It ends with the posts either side in time and three more to read.

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** A run of words: bold, italic, code, line breaks and links (to this site, or elsewhere). */
export function Words({ run }: { run: Inline[] }): ReactNode {
  return run.map((x, i) => {
    if (typeof x === "string") return x;
    if ("b" in x)
      return (
        <strong key={i}>
          <Words run={x.b} />
        </strong>
      );
    if ("i" in x)
      return (
        <em key={i}>
          <Words run={x.i} />
        </em>
      );
    if ("code" in x) return <code key={i}>{x.code}</code>;
    if ("br" in x) return <br key={i} />;
    // A mail or phone link opens the visitor's own app: never a new tab (the old site's posts
    // marked a few of them so, which left an empty tab behind).
    if (/^(mailto|tel):/.test(x.a))
      return (
        <a key={i} href={x.a}>
          <Words run={x.c} />
        </a>
      );
    if (x.ext)
      return (
        <a key={i} href={x.a} target="_blank" rel="noopener noreferrer" className={s.ext}>
          <Words run={x.c} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    if (x.a.startsWith("http"))
      return (
        <a key={i} href={x.a}>
          <Words run={x.c} />
        </a>
      );
    return (
      <Link key={i} href={x.a}>
        <Words run={x.c} />
      </Link>
    );
  });
}

// A summary the post opens with: "Key Takeaways" and its list, or a "TL;DR" / "In short" line
// (and the list after it).
type Heading = { t: "h2" | "h3"; c: Inline[]; id: string };

const isTakeaways = (b: Block) => b.t === "h2" && /^key takeaways/i.test(plain(b.c));
const isTldr = (b: Block) => b.t === "p" && /^(tl;dr|in short)\b/i.test(plain(b.c));

/** A list, with any list inside an item (the legal pages nest them). */
function ListBlock({ list }: { list: List }) {
  const L = list.t;
  return (
    <L>
      {list.items.map((it, j) => {
        const sub = list.nest?.[j];
        return (
          <li key={j}>
            <Words run={it} />
            {sub && <ListBlock list={sub} />}
          </li>
        );
      })}
    </L>
  );
}

/** An article's blocks (blog posts, use cases and the legal pages share it). */
export function Body({ blocks, title }: { blocks: Block[]; title: string }) {
  const out: ReactNode[] = [];
  let first = true;
  // (Images the old post left without a description are named after the section they sit in.)
  let section = title;
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const next = blocks[i + 1];
    const list = next && (next.t === "ul" || next.t === "ol") ? next : null;

    if (isTakeaways(b) && b.t === "h2" && list) {
      out.push(
        <aside key={i} className={s.summary} aria-labelledby={b.id}>
          <h2 id={b.id} className={s.summaryHead}>
            <Words run={b.c} />
          </h2>
          <ul className={s.checks}>
            {list.items.map((it, j) => (
              <li key={j}>
                <Words run={it} />
              </li>
            ))}
          </ul>
        </aside>,
      );
      i++;
      continue;
    }
    if (isTldr(b) && b.t === "p") {
      const alone = /^tl;dr$/i.test(plain(b.c).trim());
      out.push(
        <aside key={i} className={s.summary} aria-label="In short">
          {alone ? (
            <p className={s.summaryHead}>
              <Words run={b.c} />
            </p>
          ) : (
            <p className={s.summaryLine}>
              <Words run={b.c} />
            </p>
          )}
          {list && (
            <ul className={s.checks}>
              {list.items.map((it, j) => (
                <li key={j}>
                  <Words run={it} />
                </li>
              ))}
            </ul>
          )}
        </aside>,
      );
      if (list) i++;
      first = false;
      continue;
    }

    switch (b.t) {
      case "p":
        out.push(
          <p key={i} className={first ? s.lead : undefined}>
            <Words run={b.c} />
          </p>,
        );
        first = false;
        break;
      case "h2":
        section = plain(b.c);
        out.push(
          <h2 key={i} id={b.id}>
            <Words run={b.c} />
          </h2>,
        );
        first = false;
        break;
      case "h3":
        section = plain(b.c);
        out.push(
          <h3 key={i} id={b.id}>
            <Words run={b.c} />
          </h3>,
        );
        break;
      case "h4":
        out.push(
          <h4 key={i}>
            <Words run={b.c} />
          </h4>,
        );
        break;
      case "ul":
      case "ol":
        out.push(<ListBlock key={i} list={b} />);
        break;
      case "img":
        out.push(
          <figure key={i} className={s.figure} data-small={b.w < 560 ? "" : undefined}>
            <Image src={b.src} alt={b.alt || (b.cap ? plain(b.cap) : `Illustration: ${section}`)} width={b.w} height={b.h} sizes="(max-width: 1199px) 90vw, 780px" style={{ maxWidth: b.w }} />
            {b.cap && (
              <figcaption>
                <Words run={b.cap} />
              </figcaption>
            )}
          </figure>,
        );
        break;
      case "table":
        out.push(
          <div key={i} className={s.table} role="region" aria-label="Table" tabIndex={0}>
            <table>
              {b.head && (
                <thead>
                  <tr>
                    {b.head.map((c, j) => (
                      <th key={j} scope="col">
                        <Words run={c} />
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {b.rows.map((r, j) => (
                  <tr key={j}>
                    {r.map((c, k) => (
                      <td key={k}>
                        <Words run={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
        break;
      case "pre":
        out.push(
          <pre key={i} className={s.code} tabIndex={0}>
            <code>{b.code}</code>
          </pre>,
        );
        break;
      case "quote":
        out.push(
          <blockquote key={i}>
            <Words run={b.c} />
          </blockquote>,
        );
        break;
    }
  }
  return out;
}

function MiniCard({ post, label }: { post: Post; label: string }) {
  return (
    <Link href={post.href} className={s.step}>
      <span className={s.stepLabel}>{label}</span>
      <span className={s.stepTitle}>{post.title}</span>
      <span className={s.stepMeta}>
        {post.category} <span aria-hidden="true">·</span> <time dateTime={post.date}>{formatDate(post.date)}</time>
      </span>
    </Link>
  );
}

export function BlogPostPage({ article: a }: { article: Article }) {
  // The contents: the post's sections (or its sub-sections, when it has fewer than two).
  const h2 = a.body.filter((b): b is Heading => b.t === "h2");
  const h3 = a.body.filter((b): b is Heading => b.t === "h3");
  const heads = h2.length >= 2 ? h2 : h3;
  const toc: TocItem[] = heads.map((h) => ({ id: h.id, label: plain(h.c) }));
  const more = related(a);
  const { older, newer } = neighbours(a);
  const url = `${SITE.url}${a.href}`;
  const titleSize = a.title.length > 88 ? s.long : a.title.length > 62 ? s.mid : undefined;
  const updated = a.modified > a.date ? a.modified : null;
  // The topic and author open their archive pages (content/archives.ts).
  const topicPath = categoryHref(a.category);
  const authorPath = authorHref(a.author);

  return (
    <>
      <section className={s.hero} data-header="dark" aria-labelledby="post-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <div className={`container ${s.heroInner}`}>
          <div className={s.heroTop}>
            <Crumbs trail={[{ label: "Blog", href: "/blog/" }, { label: a.title }]} className={s.crumbs} />
            <Link href="/blog/" className={s.back}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 3.5 5.5 8l4.5 4.5" />
              </svg>
              All articles
            </Link>
          </div>

          <div className={s.heroGrid}>
            <div className={s.heroText}>
              <p className={s.topic}>{topicPath ? <Link href={topicPath} className={s.archLink}>{a.category}</Link> : a.category}</p>
              <h1 id="post-title" className={[s.title, titleSize].filter(Boolean).join(" ")}>
                {a.title}
              </h1>
              <div className={s.byline}>
                <span className={s.avatar} aria-hidden="true">
                  {initials(a.author)}
                </span>
                <span className={s.byWho}>
                  <span className={s.byName}>{authorPath ? <Link href={authorPath} className={s.archLink}>{a.author}</Link> : a.author}</span>
                  <span className={s.byWhen}>
                    <time dateTime={a.date}>{formatDate(a.date)}</time>
                    <span aria-hidden="true">·</span>
                    {a.minutes} min read
                  </span>
                </span>
              </div>
            </div>
            <div className={s.heroCover}>
              <PostCover post={a} sizes="(max-width: 1199px) 90vw, 760px" eager />
            </div>
          </div>
        </div>
      </section>

      <div className={s.stageWrap}>
        <div className={s.stage} data-header="light">
          <div className={`container ${s.layout}`}>
            <div className={s.left}>{toc.length > 0 && <Toc items={toc} articleId="post-body" />}</div>

            <article id="post-body" className={s.article} aria-labelledby="post-title">
              <div className={s.prose}>
                <Body blocks={a.body} title={a.title} />
              </div>

              <footer className={s.end}>
                <div className={s.endBy}>
                  <span className={s.avatar} aria-hidden="true">
                    {initials(a.author)}
                  </span>
                  <span>
                    <span className={s.endLabel}>Written by</span>
                    <span className={s.endName}>{authorPath ? <Link href={authorPath} className={s.archLink}>{a.author}</Link> : a.author}</span>
                  </span>
                </div>
              </footer>

              {(older || newer) && (
                <nav className={s.steps} aria-label="More articles">
                  {older ? <MiniCard post={older} label="Previous article" /> : <span />}
                  {newer ? <MiniCard post={newer} label="Next article" /> : <span />}
                </nav>
              )}
            </article>

            <aside className={s.right} aria-label="About this article">
              <div className={s.facts}>
                <p className={s.railLabel}>About this article</p>
                <dl>
                  <div>
                    <dt>Topic</dt>
                    <dd>{topicPath ? <Link href={topicPath} className={s.archLink}>{a.category}</Link> : a.category}</dd>
                  </div>
                  <div>
                    <dt>Published</dt>
                    <dd>
                      <time dateTime={a.date}>{formatDate(a.date)}</time>
                    </dd>
                  </div>
                  {updated && (
                    <div>
                      <dt>Updated</dt>
                      <dd>
                        <time dateTime={updated}>{formatDate(updated)}</time>
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt>Reading time</dt>
                    <dd>{a.minutes} min</dd>
                  </div>
                </dl>
                <p className={s.railLabel}>Share</p>
                <Share url={url} title={a.title} />
              </div>
              <Button href={SITE.demoPath} size="sm" cta="Book a demo" ctaLocation="blog-post-rail" className={s.railBtn}>
                Book a demo
              </Button>
            </aside>
          </div>

          <section className={`container ${s.more}`} aria-labelledby="post-more">
            <div className={s.moreHead}>
              <h2 id="post-more" className={s.moreTitle}>
                Keep reading
              </h2>
              <Button href="/blog/" size="sm" cta="All articles" ctaLocation="blog-post-more">
                All articles
              </Button>
            </div>
            <ul className={s.moreGrid}>
              {more.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={s.card}>
                    <PostCover post={p} sizes="(max-width: 1199px) 45vw, 520px" />
                    <span className={s.cardMeta}>
                      <span>{p.category}</span>
                      <time dateTime={p.date}>{formatDate(p.date)}</time>
                    </span>
                    <span className={s.cardTitle}>{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
