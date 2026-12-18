import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { plain, type Block, type Inline } from "@/content/blogPosts";
import { LEGAL, LEGAL_NAV } from "@/content/pages";
import { Body } from "./BlogPost";
import { Toc, type TocItem } from "./BlogPostClient";
import { Crumbs } from "./parts";
import post from "./BlogPost.module.scss";
import s from "./Legal.module.scss";

// The legal documents (the old site's Privacy Policy, Terms & Conditions and Purchase Terms, word
// for word). A short black opening names the document and its date, with a switch to the other
// two; then the document on paper, in the blog's reading room: its contents on the left, a card
// with the date, the other documents and a way to ask on the right. Terms holds two documents
// (clients and developers), each opened by its own heading, their sections a level down.

const demote = (b: Block): Block => (b.t === "h2" ? { ...b, t: "h3" } : b.t === "h3" ? { t: "h4", c: b.c } : b);
const partId = (title: string) => (/developer/i.test(title) ? "developer-terms" : /client/i.test(title) ? "client-terms" : "terms");

export function LegalPage({ path }: { path: keyof typeof LEGAL | string }) {
  const doc = LEGAL[path];
  const parts = doc.parts;
  const split = parts.length > 1;
  const effective = parts[0]?.effective;

  // Contents: a single document lists its sections; Terms lists each part, then its sections.
  const toc: TocItem[] = parts.flatMap((p) => {
    const heads = p.blocks.filter((b): b is { t: "h2"; c: Inline[]; id: string } => b.t === "h2").map((h) => ({ id: h.id, label: plain(h.c) }));
    return split && p.title ? [{ id: partId(p.title), label: p.title }, ...heads] : heads;
  });

  return (
    <>
      <section className={s.hero} data-header="dark" aria-labelledby="legal-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <div className={`container ${s.heroInner}`}>
          <Crumbs trail={[{ label: doc.title }]} />
          <p className={`kicker ${s.kicker}`}>Legal</p>
          <h1 id="legal-title" className={s.title}>
            {doc.title}
          </h1>
          {effective && (
            <p className={s.date}>
              Effective date: <time>{effective}</time>
            </p>
          )}
          <nav className={s.switch} aria-label="Legal documents">
            {LEGAL_NAV.map((d) => (
              <Link key={d.href} href={d.href} className={s.pill} aria-current={d.href === path ? "page" : undefined}>
                {d.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className={post.stageWrap}>
        <div className={`${post.stage} ${s.stage}`} data-header="light">
          <div className={`container ${post.layout}`}>
            <div className={post.left}>{toc.length > 0 && <Toc items={toc} articleId="legal-body" label="On this page" />}</div>

            <article id="legal-body" className={post.article} aria-labelledby="legal-title">
              {parts.map((p, i) => (
                <section key={i} className={split ? s.part : undefined} aria-labelledby={split && p.title ? partId(p.title) : undefined}>
                  {split && p.title && (
                    <header className={s.partHead}>
                      <h2 id={partId(p.title)}>{p.title}</h2>
                      <p>Effective date: {p.effective}</p>
                    </header>
                  )}
                  <div className={`${post.prose} ${s.prose}`}>
                    <Body blocks={split ? p.blocks.map(demote) : p.blocks} title={p.title ?? doc.title} />
                  </div>
                </section>
              ))}
            </article>

            <aside className={post.right} aria-label="About this document">
              <div className={post.facts}>
                <p className={post.railLabel}>This document</p>
                <dl>
                  <div>
                    <dt>Effective</dt>
                    <dd>{effective}</dd>
                  </div>
                  {split && (
                    <div>
                      <dt>Covers</dt>
                      <dd>Clients, developers</dd>
                    </div>
                  )}
                </dl>
                <p className={post.railLabel}>Other documents</p>
                <ul className={s.others}>
                  {LEGAL_NAV.filter((d) => d.href !== path).map((d) => (
                    <li key={d.href}>
                      <Link href={d.href}>
                        {d.label}
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M3.5 8h9M8.5 4l4 4-4 4" />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Button href="/contact-us/" size="sm" cta="Contact us" ctaLocation="legal-rail" className={post.railBtn}>
                Contact us
              </Button>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
