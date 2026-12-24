import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { FaqSection } from "@/components/home/FaqSection";
import { workflows, SIGN_UP } from "@/content/resources";
import type { WorkflowPage } from "@/content/pages";
import { Words } from "./BlogPost";
import { Crumbs } from "./parts";
import post from "./BlogPost.module.scss";
import s from "./WorkflowTemplate.module.scss";

// One workflow template (the old site's /workflows/<id>/ pages, their words). On black: the
// template's name and promise beside its real pipeline in the Workflow Designer, shown whole in
// a window, and its four figures under both. On paper, in the template's own colour (the one its
// card has on /workflows/): what it replaces, why, the pipeline as a line of machines over its
// numbered steps, the spec sheet beside the checklist, and the case story as a dark card. Then
// the questions, and three more templates.

const SPEC_ICONS: Record<string, IconName> = { Inputs: "extract", Outputs: "file", Trigger: "clock", Auth: "key", Compliance: "shield" };
const CHIP_ICONS: IconName[] = ["clock", "api", "bolt"];

const card = (id: string) => workflows.items.find((t) => t.id === id);
const idOf = (href: string) => href.split("/").filter(Boolean).pop() ?? "";

export function WorkflowTemplate({ page: w }: { page: WorkflowPage }) {
  const { hero, overview, why, pipeline, spec, practices, story, faq, more } = w;
  const hue = card(w.id)?.hue ?? "61 126 255";
  const name = `${hero.title[0]} ${hero.title[1]}`;
  const steps = pipeline?.steps ?? [];
  const cols = steps.length <= 5 ? steps.length : 3;

  return (
    <div style={{ "--hue": hue } as React.CSSProperties}>
      {/* The opening, on black. */}
      <section className={s.hero} data-header="dark" aria-labelledby="wt-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <div className={`container ${s.heroInner}`}>
          <div className={post.heroTop}>
            <Crumbs trail={[{ label: "Workflows", href: "/workflows/" }, { label: name }]} className={post.crumbs} />
            <Link href="/workflows/" className={post.back}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 3.5 5.5 8l4.5 4.5" />
              </svg>
              All templates
            </Link>
          </div>

          <div className={s.heroGrid}>
            <div className={s.heroText}>
              <p className="kicker">{hero.eyebrow}</p>
              <h1 id="wt-title" className={name.length > 34 ? `${s.title} ${s.long}` : s.title}>
                {hero.title[0]} <em>{hero.title[1]}</em>
              </h1>
              <p className={s.lead}>{hero.lead}</p>
              <div className={s.actions}>
                <Button href={SIGN_UP} cta="Start free" ctaLocation="workflow-template-hero">
                  Start free
                </Button>
                <Button href="/request-demo/" cta="Request a demo" ctaLocation="workflow-template-hero">
                  Request a demo
                </Button>
              </div>
              <ul className={s.chips} aria-label="At a glance">
                {hero.chips.map((c, i) => (
                  <li key={c}>
                    <Icon name={CHIP_ICONS[i % CHIP_ICONS.length]} />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            {hero.image && (
              <figure className={s.window}>
                <div className={s.windowBar}>
                  <span className={s.dots} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={s.windowName}>Workflow Designer</span>
                  <a href={hero.image.src} target="_blank" rel="noopener noreferrer" className={s.full}>
                    View full size
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M6 3.5h6.5V10M12.5 3.5 4 12" />
                    </svg>
                  </a>
                </div>
                <div className={s.shot}>
                  <Image
                    src={hero.image.src}
                    alt={`The ${name.toLowerCase()} workflow in the Workflow Designer, its machines and steps labeled`}
                    width={hero.image.w}
                    height={hero.image.h}
                    sizes="(max-width: 1199px) 90vw, 860px"
                    preload
                  />
                </div>
              </figure>
            )}
          </div>

          <dl className={s.stats}>
            {hero.stats.map((st) => (
              <div key={st.label}>
                <dt>{st.label}</dt>
                <dd>{st.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className={s.stageWrap}>
        <div className={s.stage} data-header="light">
          {/* What it replaces. */}
          {overview && (
            <section className={`container ${s.overview}`} aria-labelledby="wt-overview">
              <div className={s.overviewHead}>
                <p className={s.eyebrow}>{overview.eyebrow}</p>
                <h2 id="wt-overview" className={s.h2}>
                  {overview.title}
                </h2>
                {overview.quote && (
                  <blockquote className={s.quote}>
                    <p>{overview.quote}</p>
                  </blockquote>
                )}
              </div>
              <div className={s.overviewText}>
                {overview.lead && (
                  <p className={s.overviewLead}>
                    <Words run={overview.lead} />
                  </p>
                )}
                {overview.body.map((p, i) => (
                  <p key={i}>
                    <Words run={p} />
                  </p>
                ))}
              </div>
            </section>
          )}

          {/* Why. */}
          {why?.cards && (
            <section className={`container ${s.block}`} aria-labelledby="wt-why">
              <div className={s.head}>
                <p className={s.eyebrow}>{why.eyebrow}</p>
                <h2 id="wt-why" className={s.h2}>
                  {why.title}
                </h2>
                {why.sub && <p className={s.sub}>{why.sub}</p>}
              </div>
              <Reveal as="ul" className={s.why} stagger={0.08} y={50} rotateX={-12}>
                {why.cards.map((c) => (
                  <li key={c.title} className={s.whyCard}>
                    <span className={s.tick} aria-hidden="true">
                      <Icon name="check" />
                    </span>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                  </li>
                ))}
              </Reveal>
            </section>
          )}

          {/* The pipeline: its machines in a line, then its steps. */}
          {pipeline && (
            <section className={`container ${s.block}`} aria-labelledby="wt-pipeline" style={{ "--cols": cols } as React.CSSProperties}>
              <div className={s.head}>
                <p className={s.eyebrow}>{pipeline.eyebrow}</p>
                <h2 id="wt-pipeline" className={s.h2}>
                  {pipeline.title}
                </h2>
              </div>
              {pipeline.stages && (
                <ol className={s.rail} aria-label="The machines, in order">
                  {pipeline.stages.map((st, i) => (
                    <li key={st} data-end={i === pipeline.stages!.length - 1 ? "" : undefined}>
                      {st}
                    </li>
                  ))}
                  <span className={s.packet} aria-hidden="true" />
                </ol>
              )}
              <Reveal as="ol" className={s.steps} stagger={0.08} y={40} rotateX={-10}>
                {steps.map((st, i) => (
                  <li key={st.title} className={s.step}>
                    <span className={s.num} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{st.title}</h3>
                    <p>{st.body}</p>
                  </li>
                ))}
              </Reveal>
            </section>
          )}

          {/* The spec sheet beside the checklist. */}
          {(spec || practices) && (
            <div className={`container ${s.pair}`}>
              {spec?.spec && (
                <section className={s.sheet} aria-labelledby="wt-spec">
                  <p className={s.eyebrow}>{spec.eyebrow}</p>
                  <h2 id="wt-spec" className={s.h3}>
                    {spec.title}
                  </h2>
                  <dl className={s.specList}>
                    {spec.spec.map((row) => (
                      <div key={row.label}>
                        <dt>
                          <Icon name={SPEC_ICONS[row.label] ?? "list"} />
                          {row.label}
                        </dt>
                        <dd>{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
              {practices?.checklist && (
                <section className={s.sheet} aria-labelledby="wt-practices">
                  <p className={s.eyebrow}>{practices.eyebrow}</p>
                  <h2 id="wt-practices" className={s.h3}>
                    {practices.title}
                  </h2>
                  {practices.sub && <p className={s.sheetSub}>{practices.sub}</p>}
                  <ul className={s.checks}>
                    {practices.checklist.map((c) => (
                      <li key={c}>
                        <Icon name="check" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {/* The case story, as a dark card. */}
          {story && (
            <section className={`container ${s.block}`} aria-labelledby="wt-story">
              <div className={s.story}>
                <div className={s.storyText}>
                  <p className={s.eyebrow}>{story.eyebrow}</p>
                  <h2 id="wt-story" className={s.storyTitle}>
                    {story.title}
                  </h2>
                  {story.paras?.map((p, i) => (
                    <p key={i}>
                      <Words run={p} />
                    </p>
                  ))}
                </div>
                {story.outcome && (
                  <div className={s.outcome}>
                    <span className={s.outcomeIcon} aria-hidden="true">
                      <Icon name="target" />
                    </span>
                    <h3>{story.outcome.title}</h3>
                    <p>{story.outcome.body}</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Three more templates. */}
          {(more?.links?.length ?? 0) > 0 && (
            <section className={`container ${s.block} ${s.moreBlock}`} aria-labelledby="wt-more">
              <div className={s.moreHead}>
                <h2 id="wt-more" className={s.h2}>
                  {more?.title}
                </h2>
                <Button href="/workflows/" size="sm" cta="All templates" ctaLocation="workflow-template-more">
                  All templates
                </Button>
              </div>
              <TemplateCards links={more?.links ?? []} />
            </section>
          )}
        </div>
      </div>

      {faq?.faq && (
        <FaqSection
          items={faq.faq.map((f) => ({ question: f.q, answer: f.a }))}
          eyebrow={faq.eyebrow}
          title={["Frequently asked", "questions."]}
          button="Request a demo"
          location="workflow-template-faq"
        />
      )}
    </div>
  );
}

/** Template cards (each in its own colour, its pipeline sketched): "more templates" here, the Proxy page's related workflows. */
export function TemplateCards({ links }: { links: { label: string; href: string }[] }) {
  const others = links.map((l) => ({ ...l, card: card(idOf(l.href)) }));
  return (
    <ul className={s.more}>
      {others.map((o) => (
        <li key={o.href}>
          <Link href={o.href} className={s.moreCard} style={o.card ? ({ "--hue": o.card.hue } as React.CSSProperties) : undefined}>
            {o.card && (
              <span className={s.moreFlow} aria-hidden="true">
                {o.card.nodes.map((n, k) => (
                  <span key={n} data-end={k === o.card!.nodes.length - 1 ? "" : undefined}>
                    {n}
                  </span>
                ))}
              </span>
            )}
            <span className={s.moreTitle}>{o.card?.title ?? o.label}</span>
            {o.card && <span className={s.moreBody}>{o.card.body}</span>}
            <span className={s.moreGo}>
              View template
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 8h9M8.5 4l4 4-4 4" />
              </svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
