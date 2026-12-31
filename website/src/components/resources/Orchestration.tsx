import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/feature/icons";
import { orchestration as o } from "@/content/orchestration";
import { SIGN_UP } from "@/content/resources";
import { Crumbs } from "./parts";
import s from "./Orchestration.module.scss";

// Master Your Data with Machine Orchestration (the old site's landing page, its words). On black:
// the promise, centred, over the old page's own contents as a line of links. On paper: two
// pictures each beside its words (the second side swapped), the five reasons as one row of
// tiles, and the real Workflow Designer in a dark frame beside what changes. The old closing is
// the footer's call to action.

const sections = [o.evolution, o.what, { id: o.why.id, title: o.why.title.join(" ") }, o.how];

export function OrchestrationPage() {
  return (
    <>
      <section className={s.hero} data-header="dark" aria-labelledby="mo-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <div className={`container ${s.heroInner}`}>
          <Crumbs trail={[{ label: "Machine Orchestration" }]} />
          <p className={`kicker ${s.kicker}`}>{o.hero.eyebrow}</p>
          <h1 id="mo-title" className={s.title}>
            {o.hero.title[0]} <em>{o.hero.title[1]}</em>
          </h1>
          <p className={s.lead}>{o.hero.lead}</p>
          <div className={s.actions}>
            <Button href={SIGN_UP} cta="Start free" ctaLocation="orchestration-hero">
              Start free
            </Button>
            <Button href="/request-demo/" cta="Request a demo" ctaLocation="orchestration-hero">
              Request a demo
            </Button>
          </div>
          <nav className={s.contents} aria-label="On this page">
            <ol>
              {sections.map((x, i) => (
                <li key={x.id}>
                  <a href={`#${x.id}`}>
                    <span className={s.contentsNum}>{String(i + 1).padStart(2, "0")}</span>
                    {x.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <div className={s.stageWrap}>
        <div className={s.stage} data-header="light">
          {/* The evolution: the picture beside the words. */}
          <section id={o.evolution.id} className={`container ${s.split}`} aria-labelledby={`${o.evolution.id}-h`}>
            <figure className={s.pic}>
              <Image src={o.evolution.image.src} alt={o.evolution.image.alt} width={o.evolution.image.w} height={o.evolution.image.h} sizes="(max-width: 1199px) 90vw, 760px" data-header="picture" />
            </figure>
            <div className={s.text}>
              <h2 id={`${o.evolution.id}-h`} className={s.h2}>
                {o.evolution.title}
              </h2>
              <p className={s.body}>{o.evolution.body}</p>
            </div>
          </section>

          {/* What it is: the words, the list, the picture on the other side. */}
          <section id={o.what.id} className={`container ${s.split} ${s.flip}`} aria-labelledby={`${o.what.id}-h`}>
            <div className={s.text}>
              <h2 id={`${o.what.id}-h`} className={s.h2}>
                {o.what.title}
              </h2>
              <p className={s.body}>{o.what.body}</p>
              <p className={s.listIntro}>{o.what.listIntro}</p>
              <ul className={s.checks}>
                {o.what.list.map((x) => (
                  <li key={x}>
                    <Icon name="check" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className={s.body}>{o.what.close}</p>
            </div>
            <figure className={s.pic}>
              <Image src={o.what.image.src} alt={o.what.image.alt} width={o.what.image.w} height={o.what.image.h} sizes="(max-width: 1199px) 90vw, 760px" data-header="picture" />
            </figure>
          </section>

          {/* Five reasons, one row. */}
          <section id={o.why.id} className={`container ${s.block}`} aria-labelledby={`${o.why.id}-h`}>
            <h2 id={`${o.why.id}-h`} className={`${s.h2} ${s.whyTitle}`}>
              {o.why.title[0]} <em>{o.why.title[1]}</em>
            </h2>
            <Reveal as="ul" className={s.why} stagger={0.07} y={50} rotateX={-12}>
              {o.why.items.map((x) => (
                <li key={x.title} className={s.tile}>
                  <span className={s.tileIcon} aria-hidden="true">
                    <Icon name={x.icon} />
                  </span>
                  <h3>{x.title}</h3>
                  <p>{x.body}</p>
                </li>
              ))}
            </Reveal>
          </section>

          {/* What changes, beside the real designer, in a dark frame. */}
          <section id={o.how.id} className={`container ${s.block}`} aria-labelledby={`${o.how.id}-h`}>
            <div className={s.how}>
              <figure className={s.shot}>
                <Image src={o.how.image.src} alt={o.how.image.alt} width={o.how.image.w} height={o.how.image.h} sizes="(max-width: 1199px) 90vw, 900px" data-header="picture" />
              </figure>
              <div className={s.howText}>
                <h2 id={`${o.how.id}-h`} className={s.howTitle}>
                  {o.how.title}
                </h2>
                <ul className={s.howList}>
                  {o.how.list.map((x) => (
                    <li key={x}>
                      <Icon name="arrow" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
