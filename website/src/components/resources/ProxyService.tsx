import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { FaqSection } from "@/components/home/FaqSection";
import { proxyService } from "@/content/pages";
import { SIGN_UP } from "@/content/resources";
import { Words } from "./BlogPost";
import { Crumbs } from "./parts";
import { TemplateCards } from "./WorkflowTemplate";
import s from "./ProxyService.module.scss";

// Proxy as a Service (the old site's /services/proxy-as-a-service/, its words). On black: the
// promise beside a console that runs the old page's own four provisioning steps, ticking each
// off, and the four figures. On paper: the problem as a pull quote over its words, the approach,
// six changes, the pipeline as one line of four stations, who it's for, and why, as a dark card.
// Then the questions and the workflows that use it.

const CHANGE_ICONS: IconName[] = ["braces", "key", "target", "loop", "extract", "globe"];
const WHO_ICONS: IconName[] = ["search", "api", "users", "machine"];

export function ProxyService() {
  const { hero, problem, approach, changes, pipeline, who, why, faq, related } = proxyService;
  const steps = pipeline?.steps ?? [];

  return (
    <>
      <section className={s.hero} data-header="dark" aria-labelledby="px-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <div className={`container ${s.heroInner}`}>
          <Crumbs trail={[{ label: "Services", href: "/services/" }, { label: "Proxy as a Service" }]} />
          <div className={s.heroGrid}>
            <div className={s.heroText}>
              <p className="kicker">{hero.eyebrow}</p>
              <h1 id="px-title" className={s.title}>
                {hero.title[0]} <em>{hero.title[1]}</em>
              </h1>
              <p className={s.lead}>{hero.lead}</p>
              <div className={s.actions}>
                <Button href={SIGN_UP} cta="Start free" ctaLocation="proxy-hero">
                  Start free
                </Button>
                <Button href="/request-demo/" cta="Talk to us" ctaLocation="proxy-hero">
                  Talk to us
                </Button>
              </div>
              <ul className={s.chips} aria-label="How it runs">
                {hero.chips.map((c, i) => (
                  <li key={c}>
                    {i > 0 && (
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3.5 8h9M8.5 4l4 4-4 4" />
                      </svg>
                    )}
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {hero.card && (
              <div className={s.console} role="img" aria-label={`Illustration: ${hero.card.steps.map((st) => st.name).join(", then ")}.`}>
                <div className={s.consoleBar}>
                  <span className={s.dots}>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>Quantum DataFactory</span>
                  <span className={s.live}>
                    <i />
                    runtime
                  </span>
                </div>
                <div className={s.consoleBody}>
                  <p className={s.comment}>{hero.card.title}</p>
                  <ol className={s.provision}>
                    {hero.card.steps.map((st, i) => (
                      <li key={st.name} style={{ "--i": i } as React.CSSProperties}>
                        <span className={s.state}>
                          <Icon name="check" />
                        </span>
                        <span className={s.stepText}>
                          <b>{st.name}</b>
                          <span>{st.sub}</span>
                        </span>
                        <span className={s.ok}>ok</span>
                      </li>
                    ))}
                  </ol>
                  <p className={s.running}>
                    <i />
                    workflow running, proxy attached
                  </p>
                </div>
              </div>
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
          {/* The problem: its line, then its words. */}
          {problem && (
            <section className={`container ${s.problem}`} aria-labelledby="px-problem">
              <p className={s.eyebrow}>{problem.eyebrow}</p>
              <h2 id="px-problem" className={s.h2}>
                {problem.title}
              </h2>
              <div className={s.problemGrid}>
                {problem.quote && (
                  <blockquote className={s.quote}>
                    <p>{problem.quote}</p>
                  </blockquote>
                )}
                <div className={s.prose}>
                  {problem.lead && (
                    <p className={s.leadP}>
                      <Words run={problem.lead} />
                    </p>
                  )}
                  {problem.body.map((p, i) => (
                    <p key={i}>
                      <Words run={p} />
                    </p>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* The approach. */}
          {approach?.paras && (
            <section className={`container ${s.block} ${s.approach}`} aria-labelledby="px-approach">
              <div className={s.approachHead}>
                <p className={s.eyebrow}>{approach.eyebrow}</p>
                <h2 id="px-approach" className={s.h2}>
                  {approach.title}
                </h2>
              </div>
              <ol className={s.approachList}>
                {approach.paras.map((p, i) => (
                  <li key={i}>
                    <p>
                      <Words run={p} />
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Six changes. */}
          {changes?.cards && (
            <section className={`container ${s.block}`} aria-labelledby="px-changes">
              <div className={s.head}>
                <p className={s.eyebrow}>{changes.eyebrow}</p>
                <h2 id="px-changes" className={s.h2}>
                  {changes.title}
                </h2>
                {changes.sub && <p className={s.sub}>{changes.sub}</p>}
              </div>
              <Reveal as="ul" className={s.changes} stagger={0.06} y={50} rotateX={-12}>
                {changes.cards.map((c, i) => (
                  <li key={c.title} className={s.tile}>
                    <span className={s.tileIcon} aria-hidden="true">
                      <Icon name={CHANGE_ICONS[i % CHANGE_ICONS.length]} />
                    </span>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                  </li>
                ))}
              </Reveal>
            </section>
          )}

          {/* The pipeline: four stations on one line. */}
          {pipeline && (
            <section className={`container ${s.block}`} aria-labelledby="px-pipeline">
              <div className={s.head}>
                <p className={s.eyebrow}>{pipeline.eyebrow}</p>
                <h2 id="px-pipeline" className={s.h2}>
                  {pipeline.title}
                </h2>
                {pipeline.sub && <p className={s.sub}>{pipeline.sub}</p>}
              </div>
              <ol className={s.line}>
                {steps.map((st, i) => (
                  <li key={st.title} className={s.station}>
                    <span className={s.node}>
                      <span className={s.nodeNum}>{String(i + 1).padStart(2, "0")}</span>
                      {pipeline.stages?.[i]}
                    </span>
                    <h3>{st.title}</h3>
                    <p>{st.body}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Who it's for. */}
          {who?.cards && (
            <section className={`container ${s.block}`} aria-labelledby="px-who">
              <div className={s.head}>
                <p className={s.eyebrow}>{who.eyebrow}</p>
                <h2 id="px-who" className={s.h2}>
                  {who.title}
                </h2>
                {who.sub && <p className={s.sub}>{who.sub}</p>}
              </div>
              <Reveal as="ul" className={s.who} stagger={0.07} y={50} rotateX={-12}>
                {who.cards.map((c, i) => (
                  <li key={c.title} className={s.whoCard}>
                    <span className={s.whoIcon} aria-hidden="true">
                      <Icon name={WHO_ICONS[i % WHO_ICONS.length]} />
                    </span>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                  </li>
                ))}
              </Reveal>
            </section>
          )}

          {/* Why it matters, as a dark card. */}
          {why && (
            <section className={`container ${s.block}`} aria-labelledby="px-why">
              <div className={s.why}>
                <div className={s.whyText}>
                  <p className={s.eyebrow}>{why.eyebrow}</p>
                  <h2 id="px-why" className={s.whyTitle}>
                    {why.title}
                  </h2>
                  {why.paras?.map((p, i) => (
                    <p key={i}>
                      <Words run={p} />
                    </p>
                  ))}
                </div>
                {why.outcome && (
                  <div className={s.outcome}>
                    <h3>{why.outcome.title}</h3>
                    <p>{why.outcome.body}</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* The workflows that use it. */}
          {related?.links && (
            <section className={`container ${s.block} ${s.related}`} aria-labelledby="px-related">
              <div className={s.relatedHead}>
                <div className={s.head}>
                  <p className={s.eyebrow}>{related.eyebrow}</p>
                  <h2 id="px-related" className={s.h2}>
                    {related.title}
                  </h2>
                </div>
                <Button href="/workflows/" size="sm" cta="All templates" ctaLocation="proxy-related">
                  All templates
                </Button>
              </div>
              <TemplateCards links={related.links} />
            </section>
          )}
        </div>
      </div>

      {faq?.faq && (
        <FaqSection
          items={faq.faq.map((f) => ({ question: f.q, answer: f.a }))}
          eyebrow={faq.eyebrow}
          title={["Frequently asked", "questions."]}
          button="Talk to us"
          location="proxy-faq"
        />
      )}
    </>
  );
}
