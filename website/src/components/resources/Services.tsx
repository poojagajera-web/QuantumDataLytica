import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { services, SIGN_UP } from "@/content/resources";
import { Crumbs } from "./parts";
import s from "./Services.module.scss";

// Services (/services/): a graphite page about plumbing the platform owns. The opening shows the one
// switch it takes (configuration, not code); under it each service stands as a hardware unit (one
// today). Every picture is illustrative. The old page's "why" now lives on the Proxy page, as its
// before and after; its template links are gone (user: no template links, 2026-12-18).

const MACHINES = ["Quantum Machine", "Quantum Machine", "Quantum Machine", "Quantum Machine"];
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
  const { hero, available } = services;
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
              <Button href="/request-demo/" cta="Request a demo" ctaLocation="services-hero">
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
              <span>Data Factory</span>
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
      <section className="section" data-header="dark" aria-labelledby="svc-available">
        <div className="container">
          <SplitHeading as="h2" className={s.h2}>
            <span id="svc-available">{available.title[0]}</span> <em>{available.title[1]}</em>
          </SplitHeading>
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
              <Button href={available.service.href} cta={`Learn about ${available.service.name}`} ctaLocation="services-available">
                {`Learn about ${available.service.name}`}
              </Button>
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

    </>
  );
}
