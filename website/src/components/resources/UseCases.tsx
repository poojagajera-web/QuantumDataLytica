import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { USE_CASES } from "@/content/resourceLists";
import { useCases, live } from "@/content/resources";
import { CaseList } from "./CaseList";
import { Crumbs, formatDate } from "./parts";
import s from "./UseCases.module.scss";

// Use Cases (the old site's /use-cases/, its words and order): case files. The opening fans
// three of them out; the latest case is laid open full width; then every case, one row each,
// filtered by industry. The cases are not rebuilt here: each links to its live page on the old
// site. Covers are the cases' own images, never cropped.

const FAN = [1, 3, 6].map((i) => USE_CASES[i]);

export function UseCasesPage() {
  const { hero, latest, all } = useCases;
  const featured = USE_CASES[0];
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
                  <Image src={c.image} alt="" width={c.w} height={c.h} sizes="520px" priority={k === 2} />
                  <span className={s.fileTitle}>{c.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The latest case, laid open. */}
      <section className={`section ${s.latest}`} data-header="dark" aria-labelledby="uc-latest">
        <div className="container">
          <div className={s.head}>
            <SplitHeading as="h2" className={s.h2}>
              <span id="uc-latest">{latest.title[0]}</span> <em>{latest.title[1]}</em>
            </SplitHeading>
            <p className={s.headIntro}>{latest.intro}</p>
          </div>
          <Reveal y={60} rotateX={-12}>
            <article className={s.feature}>
              <div className={s.featureText}>
                <p className={s.featureMeta}>
                  <span className={s.tag}>{featured.industry}</span>
                  <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                </p>
                <h3 className={s.featureTitle}>{featured.title}</h3>
                <p className={s.featureLine}>{featured.line}</p>
                <Link href={live(featured.href)} className={s.read}>
                  Read the use case
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 12 12 4M5.5 4H12v6.5" />
                  </svg>
                </Link>
              </div>
              <div className={s.featureImage}>
                <Image src={featured.image} alt={featured.title} width={featured.w} height={featured.h} sizes="(max-width: 1199px) 90vw, 900px" />
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Every case. */}
      <section className={`section ${s.all}`} data-header="dark" aria-labelledby="uc-all">
        <div className="container">
          <div className={s.head}>
            <SplitHeading as="h2" className={s.h2}>
              <span id="uc-all">{all.title[0]}</span> <em>{all.title[1]}</em>
            </SplitHeading>
            <p className={s.headIntro}>{all.intro}</p>
          </div>
          <CaseList items={USE_CASES} />
        </div>
      </section>
    </>
  );
}
