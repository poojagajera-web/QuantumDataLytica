import Link from "@/components/ui/SiteLink";
import { keywordTags } from "@/content/blogSearchIndex";
import { POSTS } from "@/content/resourceLists";
import { blog } from "@/content/resources";
import { BlogExplorer } from "./BlogExplorer";
import { PostCover } from "./BlogGrid";
import { Crumbs, formatDate } from "./parts";
import s from "./Blog.module.scss";

// The Blog (the old site's /blog/, its words and order): an editorial page. The masthead on black
// (every hero is black, user 2026-12-11), with the search and its quick tags; then light paper:
// every post in one list with its filters, the newest laid out large at the top
// (BlogExplorer.tsx). A "Read our latest blog" section used to show the list's first four posts
// a second time: removed 2026-12-31. Each post links to its own page (BlogPost.tsx).

export function BlogPage() {
  const { hero, all } = blog;
  const lead = POSTS[0];
  const topics = new Set(POSTS.map((p) => p.category)).size;

  const masthead = (
    <>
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
    </>
  );

  // The newest post, large: the list's first card while nothing is searched or filtered.
  const latest = (
    <Link href={lead.href} className={s.leadCard}>
      <PostCover post={lead} sizes="(max-width: 1199px) 90vw, 1000px" eager />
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
  );

  return <BlogExplorer masthead={masthead} lead={latest} title={[...all.title]} tags={keywordTags()} />;
}
