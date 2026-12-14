import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Faq } from "@/components/ui/Faq";
import { priceCalculator } from "@/content/priceCalculator";
import { Crumbs } from "./parts";
import { PriceTool } from "./PriceTool";
import s from "./PriceCalculator.module.scss";

// Price Calculator (Resources; user, 2026-12-11): the calculator opens the page, under a split
// head; then how the estimate for one run is worked out, on a black stage, as three sums that
// feed each other; then the questions. No rates are published, so no dollar figure is shown until one is
// set in content/priceCalculator.ts.

export function PriceCalculatorPage() {
  const { hero, how, faq } = priceCalculator;
  return (
    <>
      <section className={s.hero} data-header="dark" aria-labelledby="pc-title">
        <span className={s.heroGrid} aria-hidden="true" />
        <div className={`container ${s.heroInner}`}>
          <div className={s.head}>
            <div className={s.headTitle}>
              <Crumbs trail={[{ label: "Price Calculator" }]} />
              <h1 id="pc-title" className={s.title}>
                {hero.title[0]} <em>{hero.title[1]}</em>
              </h1>
            </div>
            <div className={s.headSide}>
              <p className="kicker">{hero.eyebrow}</p>
              <p className={s.intro}>{hero.intro}</p>
              <p className={s.basis}>{hero.basis}</p>
            </div>
          </div>
          <PriceTool />
        </div>
      </section>

      <section className={`section ${s.how}`} data-header="dark" aria-labelledby="pc-how">
        <div className="container">
          <div className={s.stage}>
            <div className={s.stageHead}>
              <p className="kicker">{how.eyebrow}</p>
              <SplitHeading as="h2" className={s.h2}>
                <span id="pc-how">{how.title[0]}</span> <em>{how.title[1]}</em>
              </SplitHeading>
              <p className={s.stageIntro}>{how.intro}</p>
            </div>
            <Reveal as="ol" className={s.steps} stagger={0.1} y={40} rotateX={0}>
              {how.steps.map((step, i) => (
                <li key={step.title} className={s.step} data-last={i === how.steps.length - 1 || undefined}>
                  <div className={s.sumArt} aria-hidden="true">
                    <span className={s.term}>{step.terms[0]}</span>
                    <span className={s.op}>×</span>
                    <span className={s.term} data-rate={i === how.steps.length - 1 || undefined}>
                      {step.terms[1]}
                    </span>
                    <span className={s.wire} />
                    <span className={s.result}>{step.title}</span>
                  </div>
                  <h3 className={s.stepTitle}>{step.title}</h3>
                  <p className={s.stepBody}>{step.body}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className={`section ${s.faq}`} data-header="dark" aria-labelledby="pc-faq">
        <div className={`container ${s.faqCols}`}>
          <div className={s.faqHead}>
            <p className="kicker">{faq.eyebrow}</p>
            <SplitHeading as="h2" className={s.h2}>
              <span id="pc-faq">{faq.title[0]}</span> <em>{faq.title[1]}</em>
            </SplitHeading>
          </div>
          <Faq items={faq.items} defaultOpen={0} />
        </div>
      </section>
    </>
  );
}
