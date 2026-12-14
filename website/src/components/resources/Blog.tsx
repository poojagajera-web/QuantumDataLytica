import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { POSTS } from "@/content/resourceLists";
import { blog } from "@/content/resources";
import { BlogGrid, PostCover } from "./BlogGrid";
import { Crumbs, formatDate } from "./parts";
import s from "./Blog.module.scss";

// The Blog (the old site's /blog/, its words and order): an editorial page. The masthead on black
// (every hero is black, user 2026-12-11), then light paper: the latest post laid out large, the
// three before it in newspaper columns, then every post by topic.
// Each post links to its own page (BlogPost.tsx).

export function BlogPage() {
  const { hero, all } = blog;
  const [lead, ...rest] = POSTS;
  const recent = rest.slice(0, 3);
  const topics = new Set(POSTS.map((p) => p.category)).size;
  return (
    <>
      {/* The masthead, on black. */}
      <section className={s.hero} data-header="dark" aria-labelledby="blog-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <div className={`container ${s.mast}`}>
          <div className={s.mastTop}>
            <Crumbs trail={[{ label: "Blog" }]} />
            <p className={s.mastCount}>
              {POSTS.length} articles <span aria-hidden="true">·</span> {topics} topics
            </p>
          </div>
          <div className={s.mastHead}>
            <h1 id="blog-title" className={s.mastTitle}>
              {hero.title[0]} <em>{hero.title[1]}</em>
            </h1>
            <div className={s.mastSide}>
              <p className={s.kicker}>{hero.eyebrow}</p>
              <p className={s.mastIntro}>{hero.intro}</p>
            </div>
          </div>
        </div>
      </section>

      <div className={s.stageWrap}>
        <div className={s.stage} data-header="light">
          {/* The latest post, large. */}
          <section className={`container ${s.lead}`} aria-labelledby="blog-latest">
            <h2 id="blog-latest" className="sr-only">
              Read our latest blog
            </h2>
            <Link href={lead.href} className={s.leadCard}>
              <PostCover post={lead} sizes="(max-width: 1199px) 90vw, 1000px" />
              <span className={s.leadText}>
                <span className={s.leadMeta}>
                  <span className={s.leadTag}>Latest</span>
                  <span>{lead.category}</span>
                </span>
                <span className={s.leadTitle}>{lead.title}</span>
                <span className={s.leadExcerpt}>{lead.excerpt}</span>
                <span className={s.leadBy}>
                  {lead.author} <span aria-hidden="true">·</span> <time dateTime={lead.date}>{formatDate(lead.date)}</time>
                </span>
                <span className={s.leadGo}>
                  Read article
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 12 12 4M5.5 4H12v6.5" />
                  </svg>
                </span>
              </span>
            </Link>

            <Reveal as="ul" className={s.columns} stagger={0.1} y={30} rotateX={0}>
              {recent.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={s.column}>
                    <span className={s.columnMeta}>
                      {p.category} <span aria-hidden="true">·</span> <time dateTime={p.date}>{formatDate(p.date)}</time>
                    </span>
                    <span className={s.columnTitle}>{p.title}</span>
                    <span className={s.columnExcerpt}>{p.excerpt}</span>
                  </Link>
                </li>
              ))}
            </Reveal>
          </section>

          {/* Every post. */}
          <section className={`container ${s.all}`} aria-labelledby="blog-all">
            <div className={s.allHead}>
              <SplitHeading as="h2" className={s.h2}>
                <span id="blog-all">{all.title[0]}</span> <em>{all.title[1]}</em>
              </SplitHeading>
              <p>{all.intro}</p>
            </div>
            <BlogGrid posts={POSTS} />
          </section>
        </div>
      </div>
    </>
  );
}
