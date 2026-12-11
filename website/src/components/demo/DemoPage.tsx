import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Crumbs } from "@/components/resources/parts";
import { demo } from "@/content/requestDemo";
import { DemoForm } from "./DemoForm";
import { DemoLinks } from "./DemoLinks";
import { HeroContact } from "./HeroContact";
import s from "./Demo.module.scss";

// Request a Demo (/request-demo/), its own design: the opening, with the old page's ways to reach
// the team on its right (a glass card: where the team is and its time there, over the phone, email
// and address); then the form, a white card with a light running round its edge, on a bright stage
// beside a live brief of what has been entered. Links to this page from the header and footer go
// to the form (DemoLinks).

export function DemoPage() {
  const { hero } = demo;
  return (
    <div className={s.page}>
      {/* The opening. */}
      <section className={s.hero} data-header="dark" aria-labelledby="demo-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <span className={s.grain} aria-hidden="true" />
        <div className={`container ${s.heroGrid}`}>
          <div className={s.heroText}>
            <Crumbs trail={[{ label: "Request a Demo" }]} className={s.crumbs} />
            <h1 id="demo-title" className={s.title}>
              <span>{hero.title[0]}</span> <em>{hero.title[1]}</em>
            </h1>
            <p className={s.lead}>{hero.lead}</p>
            <div className={s.actions}>
              <Button href={`#${demo.form.id}`} cta={hero.primary} ctaLocation="request-demo-hero">
                {hero.primary}
              </Button>
              <Button href={hero.secondary.href} variant="dark" cta={hero.secondary.label} ctaLocation="request-demo-hero">
                {hero.secondary.label}
              </Button>
            </div>
            <ul className={s.facts}>
              {hero.facts.map((f) => (
                <li key={f}>
                  <Icon name="check" strokeWidth={2} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <HeroContact />
        </div>
      </section>

      <DemoForm />
      <DemoLinks />
    </div>
  );
}
