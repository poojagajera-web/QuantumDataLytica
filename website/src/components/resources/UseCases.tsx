import Image from "next/image";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { USE_CASES } from "@/content/resourceLists";
import { useCases } from "@/content/resources";
import { CaseList } from "./CaseList";
import { Crumbs } from "./parts";
import s from "./UseCases.module.scss";

// Use Cases (the old site's /use-cases/): case files. The opening fans three of them out; then
// every case in one list, filtered by industry: Hotel Switchboard laid open at its top, a row for
// each of the others (CaseList.tsx). (A "Read our latest use cases" section used to show the list's first
// case a second time: removed 2026-12-31.) Each links to its own page here (UseCaseDetail.tsx, at
// the old address). Covers are the cases' own images, never cropped.

const FAN = [2, 3, 6].map((i) => USE_CASES[i]);

export function UseCasesPage() {
  const { hero, all } = useCases;
  const industries = new Set(USE_CASES.map((c) => c.industry)).size;
  return (
    <>
      {/* The opening: the words left, three case files fanned out right. */}
      <section className={s.hero} data-header="dark" aria-labelledby="uc-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <div className={`container ${s.heroCols}`}>
          <div className={s.heroCopy}>
            <Crumbs trail={[{ label: "Use Cases" }]} />
            <p className="kicker">{hero.eyebrow}</p>
            <h1 id="uc-title" className={s.heroTitle}>
              {hero.title[0]} <em>{hero.title[1]}</em>
            </h1>
            <p className={s.heroIntro}>{hero.intro}</p>
            <p className={s.counts}>
              <b>{USE_CASES.length}</b> use cases <span aria-hidden="true">·</span> <b>{industries}</b> industries
            </p>
          </div>
          <div className={s.fan} aria-hidden="true">
            {FAN.map((c, k) => (
              <div key={c.href} className={s.file} style={{ "--k": k } as React.CSSProperties}>
                <span className={s.fileTab}>{c.industry}</span>
                <div className={s.fileBody}>
                  <Image src={c.image} alt="" width={c.w} height={c.h} sizes="520px" loading="eager" data-header="picture" />
                  <span className={s.fileTitle}>{c.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Every case. */}
      <section className="section" data-header="dark" aria-labelledby="uc-all">
        <div className="container">
          <div className={s.head}>
            <SplitHeading as="h2" className={s.h2}>
              <span id="uc-all">{all.title[0]}</span> <em>{all.title[1]}</em>
            </SplitHeading>
          </div>
          <CaseList items={USE_CASES} />
        </div>
      </section>
    </>
  );
}
