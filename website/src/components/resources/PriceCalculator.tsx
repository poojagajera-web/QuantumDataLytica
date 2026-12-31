import { SplitHeading } from "@/components/ui/SplitHeading";
import { Faq } from "@/components/ui/Faq";
import { priceCalculator } from "@/content/priceCalculator";
import { Crumbs } from "./parts";
import { PriceTool } from "./PriceTool";
import s from "./PriceCalculator.module.scss";

// Price Calculator (Resources; user, 2026-12-11): the calculator opens the page, under a split
// head; then the questions. No rates are published, so no dollar figure is shown until one is set in
// content/priceCalculator.ts.

export function PriceCalculatorPage() {
  const { hero, faq } = priceCalculator;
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
            </div>
          </div>
          <PriceTool />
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
