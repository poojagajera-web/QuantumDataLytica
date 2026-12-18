import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/feature/icons";
import { dataSolution as d } from "@/content/dataSolution";
import { SIGN_UP } from "@/content/resources";
import { Crumbs } from "./parts";
import { SolutionTabs } from "./SolutionTabs";
import s from "./Solution.module.scss";

// The Solution page (the old site's /solution/, its words). On black: the promise beside a
// workflow carrying data through the four stages the introduction names. On paper: the
// introduction as a spine of three points, then the six key components as a console - a list on
// the left, the chosen one open on the right with a drawing and a link to its page here.

export function SolutionPage() {
  const { hero, intro, components } = d;
  return (
    <>
      <section className={s.hero} data-header="dark" aria-labelledby="sol-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <div className={`container ${s.heroInner}`}>
          <div className={s.heroText}>
            <Crumbs trail={[{ label: "Solution" }]} />
            <p className={`kicker ${s.kicker}`}>{hero.eyebrow}</p>
            <h1 id="sol-title" className={s.title}>
              {hero.title[0]} <em>{hero.title[1]}</em>
            </h1>
            <p className={s.lead}>{hero.lead}</p>
            <div className={s.actions}>
              <Button href="/request-demo/" cta="Request a demo" ctaLocation="solution-hero">
                Request a demo
              </Button>
              <Button href={SIGN_UP} cta="Start free" ctaLocation="solution-hero">
                Start free
              </Button>
            </div>
          </div>

          <figure
            className={s.journey}
            role="img"
            aria-label="Illustration: a workflow carrying data through ingestion, processing, analysis and output"
          >
            <span className={s.journeyBar} aria-hidden="true">
              <span className={s.dots}>
                <i />
                <i />
                <i />
              </span>
              <span className={s.journeyName}>Workflow · Data journey</span>
              <span className={s.live}>Running</span>
            </span>
            <span className={s.stages} aria-hidden="true">
              <span className={s.wire}>
                <span className={s.pulse} />
              </span>
              {hero.journey.map((x, i) => (
                <span key={x.name} className={s.stage} style={{ ["--i" as string]: i }}>
                  <span className={s.stageIcon}>
                    <Icon name={x.icon} />
                  </span>
                  <span className={s.stageText}>
                    <span className={s.stageStep}>Step {i + 1}</span>
                    <span className={s.stageName}>{x.name}</span>
                  </span>
                  <span className={s.stageTrack}>
                    <span className={s.stageFill} />
                  </span>
                  <span className={s.stageDone}>
                    <Icon name="check" />
                  </span>
                </span>
              ))}
            </span>
          </figure>
        </div>
      </section>

      <div className={s.stageWrap}>
        <div className={s.paper} data-header="light">
          {/* The introduction: three points on one spine. */}
          <section className={`container ${s.intro}`} aria-labelledby="sol-intro">
            <h2 id="sol-intro" className={s.h2}>
              {intro.title[0]} <em>{intro.title[1]}</em>
            </h2>
            <Reveal as="ol" className={s.points} stagger={0.1} y={36} rotateX={0}>
              {intro.points.map((p) => (
                <li key={p.label} className={s.point}>
                  <span className={s.pointIcon} aria-hidden="true">
                    <Icon name={p.icon} />
                  </span>
                  <div>
                    <p className={s.pointLabel}>{p.label}</p>
                    <p className={s.pointBody}>{p.body}</p>
                  </div>
                </li>
              ))}
            </Reveal>
          </section>

          {/* The six key components, as a console. */}
          <section id="key-components" className={`container ${s.block}`} aria-labelledby="sol-components">
            <div className={s.compHead}>
              <h2 id="sol-components" className={s.h2}>
                {components.title[0]} <em>{components.title[1]}</em>
              </h2>
              <div className={s.compSide}>
                <p>{components.intro}</p>
                <Button href={components.button.href} cta={components.button.label} ctaLocation="solution-components">
                  {components.button.label}
                </Button>
              </div>
            </div>
            <SolutionTabs items={components.items} />
          </section>
        </div>
      </div>
    </>
  );
}
