import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { plain, type Block, type Inline } from "@/content/blogPosts";
import { moreCases, type UseCasePage } from "@/content/pages";
import { SITE } from "@/lib/site";
import { Body, Words } from "./BlogPost";
import { Toc, Share, type TocItem } from "./BlogPostClient";
import { Crumbs, formatDate } from "./parts";
import post from "./BlogPost.module.scss";
import s from "./UseCase.module.scss";

// A use case (the old site's case studies, at their old addresses): read like a blog post, in the
// same reading room, but opened as a case file. On black: the industry, the title, when, and the
// cover whole beside it. On paper: the contents, the case, and a rail with its facts (the client,
// industry and challenge lines some cases open with move there). It closes with the client's own
// words, the old page's conclusion where it had one, and three more cases.

type Heading = { t: "h2" | "h3"; c: Inline[]; id: string };

/** A case's opening "Client: …", "Industry: …" lines, as facts (two or more in a row). */
function openingFacts(body: Block[]) {
  const facts: { label: string; value: string }[] = [];
  for (const b of body) {
    if (b.t !== "p") break;
    const m = plain(b.c).match(/^([A-Z][A-Za-z ]{2,20}):\s+(.+)$/);
    if (!m) break;
    facts.push({ label: m[1], value: m[2] });
  }
  return facts.length >= 2 ? facts : [];
}

// `eager` is for the cover at the top of the page: both copies of the picture (the soft backdrop
// and the picture itself) are on screen at once, so both load straight away.
function CaseCover({ src, sizes, eager }: { src: string; sizes: string; eager?: boolean }) {
  const loading = eager ? "eager" : undefined;
  return (
    <span className={s.cover}>
      <Image src={src} alt="" fill sizes={sizes} className={s.coverBlur} aria-hidden="true" loading={loading} />
      <Image src={src} alt="" fill sizes={sizes} className={s.coverImg} loading={loading} />
    </span>
  );
}

export function UseCaseDetail({ page: c }: { page: UseCasePage }) {
  const facts = openingFacts(c.body);
  const body = c.body.slice(facts.length);
  const h2 = body.filter((b): b is Heading => b.t === "h2");
  const h3 = body.filter((b): b is Heading => b.t === "h3");
  const heads = h2.length >= 2 ? h2 : h3;
  const toc: TocItem[] = heads.map((h) => ({ id: h.id, label: plain(h.c) }));
  if (c.testimonial) toc.push({ id: "case-words", label: c.testimonial.label });
  if (c.conclusion) toc.push({ id: "case-close", label: c.conclusion.title });
  const more = moreCases(c);
  const url = `${SITE.url}${c.path}`;
  const titleSize = c.title.length > 88 ? post.long : c.title.length > 62 ? post.mid : undefined;

  return (
    <>
      <section className={post.hero} data-header="dark" aria-labelledby="case-title">
        <span className={post.heroGlow} aria-hidden="true" />
        <div className={`container ${post.heroInner}`}>
          <div className={post.heroTop}>
            <Crumbs trail={[{ label: "Use Cases", href: "/use-cases/" }, { label: c.title }]} className={post.crumbs} />
            <Link href="/use-cases/" className={post.back}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 3.5 5.5 8l4.5 4.5" />
              </svg>
              All use cases
            </Link>
          </div>

          <div className={post.heroGrid}>
            <div className={post.heroText}>
              <p className={post.topic}>{c.card.industry}</p>
              <h1 id="case-title" className={[post.title, titleSize].filter(Boolean).join(" ")}>
                {c.title}
              </h1>
              <div className={post.byline}>
                <span className={`${post.avatar} ${s.mark}`} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h13A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5zM9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M4 12.5h16" />
                  </svg>
                </span>
                <span className={post.byWho}>
                  <span className={post.byName}>Use case</span>
                  <span className={post.byWhen}>
                    <time dateTime={c.date}>{formatDate(c.date)}</time>
                    <span aria-hidden="true">·</span>
                    {c.minutes} min read
                  </span>
                </span>
              </div>
            </div>
            <div className={post.heroCover}>
              <CaseCover src={c.card.image} sizes="(max-width: 1199px) 90vw, 760px" eager />
            </div>
          </div>
        </div>
      </section>

      <div className={post.stageWrap}>
        <div className={post.stage} data-header="light">
          <div className={`container ${post.layout}`}>
            <div className={post.left}>{toc.length > 0 && <Toc items={toc} articleId="case-body" label="In this case" />}</div>

            <article id="case-body" className={post.article} aria-labelledby="case-title">
              <div className={post.prose}>
                <Body blocks={body} title={c.title} />
              </div>

              {c.testimonial && (
                <figure className={s.words} aria-labelledby="case-words">
                  <p id="case-words" className={s.wordsLabel}>
                    {c.testimonial.label}
                  </p>
                  <svg className={s.quoteMark} viewBox="0 0 48 36" aria-hidden="true">
                    <path d="M0 36V22.5C0 9.6 6.1 2.1 18.3 0l2.1 5.4C13.6 7.4 10.4 11.4 10 17.2h9.2V36zm27.8 0V22.5C27.8 9.6 33.9 2.1 46.1 0l1.9 5.4c-6.8 2-10 6-10.4 11.8h9.2V36z" />
                  </svg>
                  <blockquote className={s.quote}>
                    <p>{c.testimonial.quote}</p>
                  </blockquote>
                  <figcaption className={s.by}>{c.testimonial.by}</figcaption>
                </figure>
              )}

              {c.conclusion && (
                <section className={`${post.prose} ${s.close}`} aria-labelledby="case-close">
                  <h2 id="case-close">{c.conclusion.title}</h2>
                  {c.conclusion.paras.map((p, i) => (
                    <p key={i}>
                      <Words run={p} />
                    </p>
                  ))}
                </section>
              )}
            </article>

            <aside className={post.right} aria-label="About this use case">
              <div className={post.facts}>
                <p className={post.railLabel}>About this use case</p>
                <dl>
                  {facts.length > 0 ? (
                    facts.map((f) => (
                      <div key={f.label} className={s.fact}>
                        <dt>{f.label}</dt>
                        <dd>{f.value}</dd>
                      </div>
                    ))
                  ) : (
                    <div>
                      <dt>Industry</dt>
                      <dd>{c.card.industry}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Published</dt>
                    <dd>
                      <time dateTime={c.date}>{formatDate(c.date)}</time>
                    </dd>
                  </div>
                  <div>
                    <dt>Reading time</dt>
                    <dd>{c.minutes} min</dd>
                  </div>
                </dl>
                <p className={post.railLabel}>Share</p>
                <Share url={url} title={c.title} />
              </div>
              <Button href={SITE.demoPath} size="sm" cta="Book a demo" ctaLocation="use-case-rail" className={post.railBtn}>
                Book a demo
              </Button>
            </aside>
          </div>

          <section className={`container ${post.more}`} aria-labelledby="case-more">
            <div className={post.moreHead}>
              <h2 id="case-more" className={post.moreTitle}>
                More use cases
              </h2>
              <Button href="/use-cases/" size="sm" cta="All use cases" ctaLocation="use-case-more">
                All use cases
              </Button>
            </div>
            <ul className={post.moreGrid}>
              {more.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className={post.card}>
                    <CaseCover src={m.image} sizes="(max-width: 1199px) 45vw, 520px" />
                    <span className={post.cardMeta}>
                      <span>{m.industry}</span>
                      <time dateTime={m.date}>{formatDate(m.date)}</time>
                    </span>
                    <span className={post.cardTitle}>{m.title}</span>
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
