import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { services, SIGN_UP } from "@/content/resources";
import { Crumbs } from "./parts";
import s from "./Services.module.scss";

// Services (the old site's /services/, its words and order): a graphite page about plumbing the
// platform owns. The opening shows the one switch it takes (configuration, not code); the service
// stands as a hardware unit; "why" is drawn as every application carrying its own plumbing beside
// applications standing on one shared layer. Every picture is illustrative.

const MACHINES = ["Quantum Machine", "Quantum Machine", "Quantum Machine", "Quantum Machine"];
const PLUMBING = ["Provider auth", "Rotation logic", "Environment settings"];

// The unit's dotted globe: a latitude grid of points, a few of them lit.
const GLOBE = (() => {
  const pts: { x: number; y: number; lit: boolean }[] = [];
  for (let row = 0; row < 9; row++) {
    const lat = (row - 4) / 4.6;
    const span = Math.sqrt(1 - lat * lat);
    const count = Math.round(6 + span * 16);
    for (let k = 0; k < count; k++) {
      const x = 160 + (k / (count - 1) - 0.5) * 2 * span * 140;
      const y = 120 + lat * 104;
      pts.push({ x: +x.toFixed(1), y: +y.toFixed(1), lit: (row * 7 + k * 3) % 23 === 0 });
    }
  }
  return pts;
})();

export function ServicesPage() {
  const { hero, available, why, templates } = services;
  return (
    <>
      {/* The opening: the words left, the one switch it takes right. */}
      <section className={s.hero} data-header="dark" aria-labelledby="svc-title">
        <span className={s.heroGrid} aria-hidden="true" />
        <div className={`container ${s.heroCols}`}>
          <div className={s.heroCopy}>
            <Crumbs trail={[{ label: "Services" }]} />
            <p className="kicker">{hero.eyebrow}</p>
            <h1 id="svc-title" className={s.heroTitle}>
              {hero.title[0]} <em>{hero.title[1]}</em>
            </h1>
            <p className={s.heroIntro}>{hero.intro}</p>
            <div className={s.actions}>
              <Button href={SIGN_UP} cta="Start free" ctaLocation="services-hero">
                Start free
              </Button>
              <Button href="/request-demo/" variant="dark" cta="Request a demo" ctaLocation="services-hero">
                Request a demo
              </Button>
            </div>
          </div>

          <figure className={s.console}>
            <div className={s.consoleBar}>
              <span className={s.lights} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>Quantum DataFactory</span>
              <span className={s.consoleTag}>Platform services</span>
            </div>
            <div className={s.switchRow}>
              <span className={s.switchIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                </svg>
              </span>
              <span className={s.switchName}>
                <b>{available.service.name}</b>
                <span className={s.state}>
                  <span data-off>Off</span>
                  <span data-on>Enabled by configuration</span>
                </span>
              </span>
              <span className={s.toggle} aria-hidden="true">
                <span />
              </span>
            </div>
            <div className={s.layer}>
              <span className={s.layerBar}>Managed proxy, provisioned at runtime</span>
              <div className={s.wires} aria-hidden="true">
                {MACHINES.map((_, i) => (
                  <span key={i} style={{ "--i": i } as React.CSSProperties} />
                ))}
              </div>
              <ul className={s.machines}>
                {MACHINES.map((m, i) => (
                  <li key={i}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="4" y="4" width="16" height="16" rx="3" />
                      <path d="M9 9h6v6H9z" />
                    </svg>
                    {m}
                  </li>
                ))}
              </ul>
              <p className={s.untouched}>No changes to your existing Quantum Machines</p>
            </div>
            <figcaption className={s.note}>Illustration: one service turned on by configuration.</figcaption>
          </figure>
        </div>
      </section>

      {/* The services available: one unit in the rack. */}
      <section className={`section ${s.available}`} data-header="dark" aria-labelledby="svc-available">
        <div className="container">
          <div className={s.head}>
            <SplitHeading as="h2" className={s.h2}>
              <span id="svc-available">{available.title[0]}</span> <em>{available.title[1]}</em>
            </SplitHeading>
            <p className={s.headIntro}>{available.intro}</p>
          </div>
          <Reveal className={s.unit} y={60} rotateX={-14}>
            <div className={s.face}>
              <span className={s.screw} aria-hidden="true" />
              <span className={s.vents} aria-hidden="true" />
              <span className={s.leds} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className={s.screw} aria-hidden="true" />
            </div>
            <div className={s.unitBody}>
              <h3 className={s.unitTitle}>{available.service.name}</h3>
              <p className={s.unitText}>{available.service.body}</p>
              <ul className={s.traits} aria-label="What the service is">
                <li>Managed</li>
                <li>Geo-distributed</li>
                <li>Provisioned at runtime</li>
                <li>Configured through the platform</li>
                <li>Invisible to your existing code</li>
              </ul>
              <Link href={available.service.href} className={s.more}>
                Learn about {available.service.name}
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 12 12 4M5.5 4H12v6.5" />
                </svg>
              </Link>
            </div>
            <svg viewBox="0 0 320 240" className={s.globe} aria-hidden="true">
              <ellipse cx="160" cy="120" rx="146" ry="110" />
              {GLOBE.map((p, i) => (
                <circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r={p.lit ? 3.4 : 1.6}
                  className={p.lit ? s.lit : undefined}
                  style={p.lit ? ({ "--d": `${(i % 7) * 0.4}s` } as React.CSSProperties) : undefined}
                />
              ))}
            </svg>
          </Reveal>
        </div>
      </section>

      {/* Why: plumbing in every application, or one layer every application stands on. */}
      <section className={`section ${s.why}`} data-header="dark" aria-labelledby="svc-why">
        <div className="container">
          <div className={s.whyHead}>
            <SplitHeading as="h2" className={s.h2}>
              <span id="svc-why">{why.title[0]}</span> <em>{why.title[1]}</em>
            </SplitHeading>
            <div className={s.whyBody}>
              {why.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <Reveal className={s.compare} stagger={0.14} y={60} rotateX={-14}>
            <figure className={s.side} data-kind="before">
              <figcaption>
                <b>Inside every application</b>
                <span>Business logic diluted, environments drift</span>
              </figcaption>
              <div className={s.apps}>
                {[0, 1, 2].map((a) => (
                  <div key={a} className={s.app} style={{ "--a": a } as React.CSSProperties}>
                    <span className={s.appName}>Application</span>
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
                Set up differently from the same part in the other applications
              </p>
            </figure>
            <figure className={s.side} data-kind="after">
              <figcaption>
                <b>Delivered by the platform</b>
                <span>Enabled by configuration, standard libraries kept</span>
              </figcaption>
              <div className={s.apps}>
                {[0, 1, 2].map((a) => (
                  <div key={a} className={s.app}>
                    <span className={s.appName}>Application</span>
                    <span className={`${s.logic} ${s.logicTall}`}>Business logic</span>
                  </div>
                ))}
              </div>
              <div className={s.platform}>
                <span className={s.platformName}>Platform services</span>
                <span className={s.platformParts}>
                  {PLUMBING.map((p) => (
                    <span key={p}>{p}</span>
                  ))}
                </span>
              </div>
            </figure>
          </Reveal>
          <p className={s.note}>Illustration: the same three applications, before and after.</p>

          <Reveal className={s.outcome} y={40} rotateX={0}>
            <h3>The outcome</h3>
            <p>{why.outcome}</p>
          </Reveal>
        </div>
      </section>

      {/* Ready-made templates, on the Workflows page. */}
      <section className={`section ${s.templates}`} data-header="dark" aria-labelledby="svc-templates">
        <div className="container">
          <div className={s.tplHead}>
            <SplitHeading as="h2" className={s.h2}>
              <span id="svc-templates">{templates.title[0]}</span> <em>{templates.title[1]}</em>
            </SplitHeading>
            <Link href="/workflows/" className={s.more}>
              All workflow templates
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 12 12 4M5.5 4H12v6.5" />
              </svg>
            </Link>
          </div>
          <Reveal as="ul" className={s.tplList} stagger={0.1} y={40} rotateX={-10}>
            {templates.items.map((t) => (
              <li key={t.id}>
                <Link href={`/workflows/#${t.id}`} className={s.tpl}>
                  <span className={s.tplLine} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={s.tplName}>{t.label}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 12 12 4M5.5 4H12v6.5" />
                  </svg>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
