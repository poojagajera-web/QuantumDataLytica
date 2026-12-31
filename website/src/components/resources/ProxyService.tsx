import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { FaqSection } from "@/components/home/FaqSection";
import { proxyService } from "@/content/pages";
import { SIGN_UP } from "@/content/resources";
import { Crumbs } from "./parts";
import s from "./ProxyService.module.scss";

// Proxy as a Service (/services/proxy-as-a-service/). Each fact is told once (user, 2026-12-31):
// on black, what it is beside a console that runs its four steps, ticking each off. On paper, what
// moves out of the code, drawn as three machines before and after, and who it's for. Then the
// questions. The old page's figures, approach, six changes, four stations, "why this matters" and
// related templates said the same again and are gone on purpose.

const WHO_ICONS: IconName[] = ["search", "api", "users", "machine"];
const PLUMBING = ["Provider auth", "Rotation logic", "Environment settings"];

export function ProxyService() {
  const { hero, how, problem, who, faq } = proxyService;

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
                <Button href="/request-demo/" cta="Request a demo" ctaLocation="proxy-hero">
                  Request a demo
                </Button>
              </div>
            </div>

            {/* The four steps, as the console runs them. */}
            <section className={s.console} aria-labelledby="px-how">
              <div className={s.consoleBar}>
                <span className={s.dots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <h2 id="px-how">{how.title}</h2>
              </div>
              <div className={s.consoleBody}>
                <ol className={s.provision}>
                  {how.steps.map((st, i) => (
                    <li key={st.title} style={{ "--i": i } as React.CSSProperties}>
                      <span className={s.state} aria-hidden="true">
                        <Icon name="check" />
                      </span>
                      <span className={s.stepText}>
                        <b>{st.title}</b>
                        <span>{st.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <p className={s.running}>
                  <i aria-hidden="true" />
                  {how.done}
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>

      <div className={s.stageWrap}>
        <div className={s.stage} data-header="light">
          {/* The problem, drawn: the same three machines, with and without their own proxy code. */}
          <section className="container" aria-labelledby="px-problem">
            <div className={s.problemHead}>
              <div>
                <p className={s.eyebrow}>{problem.eyebrow}</p>
                <h2 id="px-problem" className={s.h2}>
                  {problem.title}
                </h2>
              </div>
              <div className={s.prose}>
                <p className={s.leadP}>{problem.lead}</p>
                <p>{problem.body}</p>
              </div>
            </div>

            <Reveal className={s.compare} stagger={0.14} y={60} rotateX={-14}>
              <figure className={s.side} data-kind="before" data-header="dark">
                <figcaption>
                  <b>Inside every machine</b>
                  <span>Each team wires up its own proxy code</span>
                </figcaption>
                <div className={s.apps}>
                  {[0, 1, 2].map((a) => (
                    <div key={a} className={s.app}>
                      <span className={s.appName}>Machine</span>
                      <span className={s.logic}>Business logic</span>
                      {PLUMBING.map((p, k) => (
                        <span key={p} className={s.pipe} data-drift={(a + k) % 3 === 1 ? "" : undefined}>
                          {p}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
                <p className={s.legend}>
                  <i aria-hidden="true" />
                  Set up differently from the other machines
                </p>
              </figure>
              <figure className={s.side} data-kind="after" data-header="dark">
                <figcaption>
                  <b>Delivered by the platform</b>
                  <span>One proxy service under all of them</span>
                </figcaption>
                <div className={s.apps}>
                  {[0, 1, 2].map((a) => (
                    <div key={a} className={s.app}>
                      <span className={s.appName}>Machine</span>
                      <span className={`${s.logic} ${s.logicTall}`}>Business logic</span>
                    </div>
                  ))}
                </div>
                <div className={s.platform}>
                  <span className={s.platformName}>Proxy as a Service</span>
                  <span className={s.platformParts}>
                    {PLUMBING.map((p) => (
                      <span key={p}>{p}</span>
                    ))}
                  </span>
                </div>
              </figure>
            </Reveal>
            <p className={s.note}>Illustration: the same three machines, before and after.</p>
          </section>

          {/* Who it's for. */}
          <section className={`container ${s.block}`} aria-labelledby="px-who">
            <div className={s.head}>
              <h2 id="px-who" className={s.h2}>
                {who.title}
              </h2>
              <p className={s.sub}>{who.sub}</p>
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
        </div>
      </div>

      <FaqSection items={faq.map((f) => ({ question: f.q, answer: f.a }))} title={["Frequently asked", "questions."]} button="Request a demo" location="proxy-faq" />
    </>
  );
}
