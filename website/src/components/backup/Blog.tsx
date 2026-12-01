"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Button, ArrowIcon } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/content/backup";
import { SITE } from "@/lib/site";
import s from "./Blog.module.scss";

type Post = (typeof home.blog.posts)[number];

/**
 * "From the blog": the three posts featured on the current site, before the questions. The
 * newest is tall on the left; the other two stack beside it, picture left, words right.
 * Every picture fills its box to the card's edges; the boxes are cut to the pictures' shape
 * because they have words in them that must not be cropped. Each card rises in and its picture uncovers as it lands (data-in). Without JS
 * (or with reduced motion) the cards are simply there.
 */

const FEATURE_SIZES = "(min-width: 1700px) 36vw, (min-width: 992px) 30vw, 90vw";
const SIDE_SIZES = "(min-width: 992px) 30vw, (min-width: 768px) 44vw, 90vw";

function Card({ post, feature }: { post: Post; feature?: boolean }) {
  return (
    <li className={s.item} data-card>
      <Link href={post.href} className={`${s.card} ${feature ? s.feature : ""}`} data-cta="Read article" data-cta-location="home-blog">
        <div className={s.cover}>
          {/* Its words repeat the title beside it, so it adds nothing for a screen reader. */}
          <Image className={s.img} src={post.image} alt="" fill sizes={feature ? FEATURE_SIZES : SIDE_SIZES} />
        </div>
        <div className={s.body}>
          <div className={s.meta}>
            <p className={s.by}>
              <time dateTime={post.date}>{post.dateLabel}</time>
              <i aria-hidden="true">|</i>
              <span>{post.author}</span>
            </p>
            <span className={s.arrow} aria-hidden="true">
              <ArrowIcon />
            </span>
          </div>
          <h3 className={s.h}>{post.title}</h3>
          <p className={s.line}>{post.line}</p>
          <span className={s.tag}>{post.category}</span>
        </div>
      </Link>
    </li>
  );
}

export function Blog() {
  const root = useRef<HTMLElement>(null);
  const { blog } = home;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        el.setAttribute("data-live", "");
        gsap.set(cards, { opacity: 0.004, y: 70 });
        // Each card rises in as it comes into view (on one row together, one after
        // another), and its picture uncovers on the way.
        const batch = ScrollTrigger.batch(cards, {
          start: "top 88%",
          once: true,
          onEnter: (els) => {
            gsap.to(els, {
              opacity: 1,
              y: 0,
              duration: 1.3,
              stagger: 0.12,
              ease: "expo.out",
              clearProps: "transform,opacity",
            });
            els.forEach((c, i) => gsap.delayedCall(0.15 + i * 0.12, () => c.setAttribute("data-in", "")));
          },
        });
        return () => {
          batch.forEach((t) => t.kill());
          el.removeAttribute("data-live");
          cards.forEach((c) => c.removeAttribute("data-in"));
          gsap.set(cards, { clearProps: "transform,opacity" });
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="blog" className={`section ${s.blog}`} data-header="dark" data-glow>
      <div className="container">
        <div className={s.head}>
          <div className={s.headText}>
            <Reveal>
              <p className="kicker">Blog</p>
            </Reveal>
            <SplitHeading className={s.title}>
              For the work behind <em>your decisions.</em>
            </SplitHeading>
            <Reveal delay={0.1}>
              <p className={`lead ${s.lead}`}>{blog.sub}</p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className={s.all}>
            <Button href={`${SITE.url}/blog/`} variant="outline" cta="All articles" ctaLocation="home-blog">
              All articles
            </Button>
          </Reveal>
        </div>

        <ul className={s.grid}>
          {blog.posts.map((post, i) => (
            <Card key={post.href} post={post} feature={i === 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}
