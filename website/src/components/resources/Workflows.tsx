import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon, type IconName } from "@/components/feature/icons";
import { workflows, SIGN_UP, live } from "@/content/resources";
import { Crumbs } from "./parts";
import s from "./Workflows.module.scss";

// Workflows (the old site's /workflows/, its words and order): a light page, like a canvas. The
// opening runs the lead's own four steps along one line; each template is a card with its
// pipeline sketched from its own description, in its own colour. Templates are not rebuilt here:
// each card links to its live page on the old site.

const STEP_ICONS: IconName[] = ["template", "link", "clock", "check"];

export function WorkflowsPage() {
  const { hero, pick, items, build } = workflows;
  return (
    <>
      <div className={s.stageWrap}>
        <div className={s.stage} data-header="light">
          {/* The opening: the words centred over the four steps. */}
          <section className={s.hero} aria-labelledby="wf-title">
            <div className={`container ${s.heroHead}`}>
              <Crumbs trail={[{ label: "Workflows" }]} light />
              <p className={s.kicker}>{hero.eyebrow}</p>
              <h1 id="wf-title" className={s.heroTitle}>
                {hero.title[0]} <em>{hero.title[1]}</em>
              </h1>
              <p className={s.heroIntro}>{hero.intro}</p>
              <div className={s.actions}>
                <Button href={SIGN_UP} variant="dark" cta="Start free" ctaLocation="workflows-hero">
                  Start free
                </Button>
                <Button href="/request-demo/" variant="light" className={s.ringed} cta="Request a demo" ctaLocation="workflows-hero">
                  Request a demo
                </Button>
              </div>
            </div>
            <ol className={`container ${s.steps}`} aria-label="How a template runs">
              {hero.steps.map((step, i) => (
                <li key={step} className={s.step} style={{ "--i": i } as React.CSSProperties} data-last={i === hero.steps.length - 1 ? "" : undefined}>
                  <span className={s.stepIcon} aria-hidden="true">
                    <Icon name={STEP_ICONS[i]} />
                  </span>
                  <span className={s.stepText}>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* The templates. */}
          <section className={s.pick} aria-labelledby="wf-pick">
            <div className="container">
              <div className={s.pickHead}>
                <SplitHeading as="h2" className={s.h2}>
                  <span id="wf-pick">{pick.title[0]}</span> <em>{pick.title[1]}</em>
                </SplitHeading>
                <div className={s.pickIntro}>
                  <p>{pick.intro}</p>
                  <ul className={s.included} aria-label="Included in every template">
                    {pick.included.map((x) => (
                      <li key={x}>
                        <Icon name="check" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Reveal as="ul" className={s.grid} stagger={0.08} y={60} rotateX={-16}>
                {items.map((t) => (
                  <li key={t.id} id={t.id} className={s.card} style={{ "--hue": t.hue } as React.CSSProperties}>
                    <div className={s.canvas} aria-hidden="true">
                      <span className={s.when}>
                        <Icon name="clock" />
                        {t.when}
                      </span>
                      <div className={s.flow}>
                        {t.nodes.map((n, k) => (
                          <span key={n} className={s.node} data-end={k === t.nodes.length - 1 ? "" : undefined}>
                            {n}
                          </span>
                        ))}
                        <span className={s.packet} />
                      </div>
                    </div>
                    <div className={s.cardText}>
                      <h3 className={s.cardTitle}>{t.title}</h3>
                      <p>{t.body}</p>
                      <Link href={live(`/workflows/${t.id}/`)} className={s.view}>
                        View template
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M4 12 12 4M5.5 4H12v6.5" />
                        </svg>
                      </Link>
                    </div>
                  </li>
                ))}
              </Reveal>
              <p className={s.note}>Illustration: each pipeline sketched from its template’s description.</p>
            </div>
          </section>
        </div>
      </div>

      {/* Or build one: the designer and the machines every template is made of. */}
      <section className={`section ${s.build}`} data-header="dark" aria-labelledby="wf-build">
        <div className={`container ${s.buildGrid}`}>
          <div className={s.buildHead}>
            <SplitHeading as="h2" className={s.h2}>
              <span id="wf-build">{build.title[0]}</span> <em>{build.title[1]}</em>
            </SplitHeading>
            <p>{build.body}</p>
          </div>
          <Reveal className={s.doors} stagger={0.12} y={50} rotateX={-12}>
            <Link href="/platform/workflow-designer/" className={s.door}>
              <span className={s.doorIcon} aria-hidden="true">
                <Icon name="canvas" />
              </span>
              <b>Workflow Designer</b>
              <span>Build pipelines visually on a drag-and-drop canvas.</span>
            </Link>
            <Link href="/marketplace/" className={s.door}>
              <span className={s.doorIcon} aria-hidden="true">
                <Icon name="machine" />
              </span>
              <b>Marketplace</b>
              <span>Reusable Quantum Machines for every data task.</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
