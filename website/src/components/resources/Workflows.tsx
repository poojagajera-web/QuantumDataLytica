import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon, type IconName } from "@/components/feature/icons";
import { workflows, SIGN_UP } from "@/content/resources";
import { Crumbs } from "./parts";
import s from "./Workflows.module.scss";

// Workflows (/workflows/). The opening is on black (every hero is black, user 2026-12-11) and runs
// the four steps along one line; below it a light page, like a canvas, where each template is a
// card with its pipeline sketched from its own description, in its own colour. Each card links to
// its template page (WorkflowTemplate.tsx). "Assemble your own" is the page's close (Cta).

const STEP_ICONS: IconName[] = ["template", "link", "clock", "check"];

export function WorkflowsPage() {
  const { hero, pick, items } = workflows;
  return (
    <>
      {/* The opening, on black: the words centred over the four steps. */}
      <section className={s.hero} data-header="dark" aria-labelledby="wf-title">
        <span className={s.heroGrid} aria-hidden="true" />
        <div className={`container ${s.heroHead}`}>
          <Crumbs trail={[{ label: "Workflows" }]} />
          <p className="kicker">{hero.eyebrow}</p>
          <h1 id="wf-title" className={s.heroTitle}>
            {hero.title[0]} <em>{hero.title[1]}</em>
          </h1>
          <p className={s.heroIntro}>{hero.intro}</p>
          <div className={s.actions}>
            <Button href={SIGN_UP} cta="Start free" ctaLocation="workflows-hero">
              Start free
            </Button>
            <Button href="/request-demo/" cta="Request a demo" ctaLocation="workflows-hero">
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

      <div className={s.stageWrap}>
        <div className={s.stage} data-header="light">
          {/* The templates. */}
          <section className={s.pick} aria-labelledby="wf-pick">
            <div className="container">
              <div className={s.pickHead}>
                <SplitHeading as="h2" className={s.h2}>
                  <span id="wf-pick">{pick.title[0]}</span> <em>{pick.title[1]}</em>
                </SplitHeading>
                <p className={s.pickIntro}>{pick.intro}</p>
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
                      <Button href={`/workflows/${t.id}/`} size="sm" cta="View template" ctaLocation="workflows-card" className={s.view}>
                        View template
                      </Button>
                    </div>
                  </li>
                ))}
              </Reveal>
              <p className={s.note}>Illustration: each pipeline sketched from its template’s description.</p>
            </div>
          </section>
        </div>
      </div>

    </>
  );
}
