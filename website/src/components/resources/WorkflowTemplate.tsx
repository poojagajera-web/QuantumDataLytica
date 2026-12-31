import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/feature/icons";
import { FaqSection } from "@/components/home/FaqSection";
import { workflows, SIGN_UP } from "@/content/resources";
import type { WorkflowPage } from "@/content/pages";
import { Crumbs } from "./parts";
import post from "./BlogPost.module.scss";
import s from "./WorkflowTemplate.module.scss";

// One workflow template (/workflows/<id>/), each fact told once (user, 2026-12-31). On black: the
// template's name and promise beside its real pipeline in the Workflow Designer, shown whole in a
// window. On paper, in the template's own colour (the one its card has on /workflows/): its steps
// on one wire, then what it needs beside the checklist. Then the questions the page leaves open.
// The old page's figures, "why", machine rail, case story and "more templates" are gone on purpose.

const SPEC_ICONS: Record<string, IconName> = { Inputs: "extract", Outputs: "file", Trigger: "clock", Auth: "key", Compliance: "shield" };
const CHIP_ICONS: IconName[] = ["clock", "api", "bolt"];

export function WorkflowTemplate({ page: w }: { page: WorkflowPage }) {
  const { hero, overview, steps, spec, practices, faq } = w;
  const hue = workflows.items.find((t) => t.id === w.id)?.hue ?? "61 126 255";
  const name = `${hero.title[0]} ${hero.title[1]}`;
  const cols = steps.length <= 5 ? steps.length : 3;

  return (
    <div style={{ "--hue": hue } as React.CSSProperties}>
      {/* The opening, on black. */}
      <section className={s.hero} data-header="dark" aria-labelledby="wt-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <div className={`container ${s.heroInner}`}>
          <div className={post.heroTop}>
            <Crumbs trail={[{ label: "Workflows", href: "/workflows/" }, { label: name }]} className={post.crumbs} />
            <Link href="/workflows/" className={post.back}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 3.5 5.5 8l4.5 4.5" />
              </svg>
              All templates
            </Link>
          </div>

          <div className={s.heroGrid}>
            <div className={s.heroText}>
              <p className="kicker">{hero.eyebrow}</p>
              <h1 id="wt-title" className={name.length > 34 ? `${s.title} ${s.long}` : s.title}>
                {hero.title[0]} <em>{hero.title[1]}</em>
              </h1>
              <p className={s.lead}>{hero.lead}</p>
              <div className={s.actions}>
                <Button href={SIGN_UP} cta="Start free" ctaLocation="workflow-template-hero">
                  Start free
                </Button>
                <Button href="/request-demo/" cta="Request a demo" ctaLocation="workflow-template-hero">
                  Request a demo
                </Button>
              </div>
              <ul className={s.chips} aria-label="At a glance">
                {hero.chips.map((c, i) => (
                  <li key={c}>
                    <Icon name={CHIP_ICONS[i % CHIP_ICONS.length]} />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <figure className={s.window}>
              <div className={s.windowBar}>
                <span className={s.dots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className={s.windowName}>Workflow Designer</span>
                <a href={hero.image.src} target="_blank" rel="noopener noreferrer" className={s.full}>
                  View full size
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M6 3.5h6.5V10M12.5 3.5 4 12" />
                  </svg>
                </a>
              </div>
              <div className={s.shot} data-header="picture">
                <Image
                  src={hero.image.src}
                  alt={`The ${name.toLowerCase()} workflow in the Workflow Designer, its machines and steps labeled`}
                  width={hero.image.w}
                  height={hero.image.h}
                  sizes="(max-width: 1199px) 90vw, 860px"
                  preload
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      <div className={s.stageWrap}>
        <div className={s.stage} data-header="light">
          {/* What it saves you from, over its steps. */}
          <section className="container" aria-labelledby="wt-steps" style={{ "--cols": cols } as React.CSSProperties}>
            <div className={s.head}>
              <div>
                <p className={s.eyebrow}>How it works</p>
                <h2 id="wt-steps" className={s.h2}>
                  {overview.title}
                </h2>
              </div>
              <p className={s.headLead}>{overview.lead}</p>
            </div>
            <Reveal as="ol" className={s.steps} stagger={0.08} y={40} rotateX={-10}>
              {steps.map((st, i) => (
                <li key={st.title} className={s.step} data-end={i === steps.length - 1 || (i + 1) % cols === 0 ? "" : undefined}>
                  <span className={s.num} aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{st.title}</h3>
                  <p>{st.body}</p>
                </li>
              ))}
            </Reveal>
          </section>

          {/* What it needs, beside the checklist. */}
          <div className={`container ${s.pair}`}>
            <section className={s.sheet} aria-labelledby="wt-spec">
              <h2 id="wt-spec" className={s.h3}>
                Inputs &amp; outputs
              </h2>
              <dl className={s.specList}>
                {spec.map((row) => (
                  <div key={row.label}>
                    <dt>
                      <Icon name={SPEC_ICONS[row.label] ?? "list"} />
                      {row.label}
                    </dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section className={s.sheet} aria-labelledby="wt-practices">
              <h2 id="wt-practices" className={s.h3}>
                Best practices
              </h2>
              <ul className={s.checks}>
                {practices.map((c) => (
                  <li key={c}>
                    <Icon name="check" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>

      <FaqSection
        items={faq.map((f) => ({ question: f.q, answer: f.a }))}
        title={["Frequently asked", "questions."]}
        button="Request a demo"
        location="workflow-template-faq"
      />
    </div>
  );
}
