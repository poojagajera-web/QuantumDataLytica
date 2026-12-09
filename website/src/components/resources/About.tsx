import type { ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ScrubText } from "@/components/ui/ScrubText";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { about, CONTACT } from "@/content/resources";
import { Crumbs } from "./parts";
import s from "./About.module.scss";

// About Us (the old site's /about-us/, its words and order): an amber page. The opening's band
// turns scattered points ("complex data") into one rising line ("actionable insights"); "Who we
// are" lights up word by word; mission and vision stand as two panels, a target and a sunrise;
// the four values as a wall of words with an emblem each; then where the work has been, and next.

// The band's points, left to right: scattered at the left ("complex data"), gathering through
// the middle, and on one rising line at the right ("actionable insights"). Each arrives from
// further out, and the scattered ones keep drifting. Built from a fixed seed with plain
// arithmetic, so the server and the browser agree.
const N = 84;
const W = 1920;
const H = 220;
function band() {
  let n = 20261209;
  const rand = () => (n = (n * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1);
    // How settled this point is: 0 scattered, 1 on the line.
    const e = Math.min(1, Math.max(0, (t - 0.3) / 0.32));
    const k = e * e * (3 - 2 * e);
    const lx = 80 + t * (W - 160);
    // A gentle rise with two soft steps in it.
    const ly = H - 34 - t * 132 - Math.sin(t * Math.PI * 3) * 12;
    const x = lx + (rand() - 0.5) * 90 * (1 - k);
    const y = ly + (rand() - 0.5) * (H - 30) * (1 - k) - (1 - k) * 40;
    const dx = (rand() - 0.5) * 520;
    const dy = (rand() - 0.5) * 160;
    return {
      x: +x.toFixed(1),
      y: +Math.min(H - 8, Math.max(8, y)).toFixed(1),
      dx: +dx.toFixed(1),
      dy: +dy.toFixed(1),
      r: +(2 + rand() * 2.4).toFixed(2),
      k: +k.toFixed(2),
      i,
    };
  });
}
const POINTS = band();
const LINE = POINTS.filter((p) => p.k > 0.85)
  .map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`)
  .join(" ");

function Emblem({ name }: { name: (typeof about.values.items)[number] }) {
  const common = { viewBox: "0 0 96 96", fill: "none", stroke: "currentColor", strokeWidth: 2, "aria-hidden": true } as const;
  switch (name) {
    case "Innovation":
      return (
        <svg {...common}>
          <circle cx="48" cy="48" r="10" />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return <line key={i} x1={48 + Math.cos(a) * 20} y1={48 + Math.sin(a) * 20} x2={48 + Math.cos(a) * (i % 2 ? 32 : 40)} y2={48 + Math.sin(a) * (i % 2 ? 32 : 40)} />;
          })}
        </svg>
      );
    case "Integrity":
      return (
        <svg {...common}>
          <rect x="14" y="14" width="68" height="68" rx="6" />
          <rect x="30" y="30" width="36" height="36" rx="3" fill="currentColor" fillOpacity="0.18" />
          <path d="M14 48h16M66 48h16M48 14v16M48 66v16" />
        </svg>
      );
    case "Customer Focus":
      return (
        <svg {...common}>
          <path d="M14 30V14h16M66 14h16v16M82 66v16H66M30 82H14V66" />
          <circle cx="48" cy="48" r="12" />
          <circle cx="48" cy="48" r="3" fill="currentColor" />
        </svg>
      );
    case "Collaboration":
      return (
        <svg {...common}>
          <circle cx="36" cy="40" r="20" />
          <circle cx="60" cy="40" r="20" />
          <circle cx="48" cy="60" r="20" />
        </svg>
      );
  }
}

function Panel({ kind, title, children, art }: { kind: "mission" | "vision"; title: string; children: string; art: ReactNode }) {
  return (
    <article className={s.panel} data-kind={kind}>
      <div className={s.panelArt} aria-hidden="true">
        {art}
      </div>
      <div className={s.panelText}>
        <h3 className={s.panelTitle}>{title}</h3>
        <p>{children}</p>
      </div>
    </article>
  );
}

export function AboutPage() {
  const { hero, who, values } = about;
  return (
    <div className={s.page}>
      {/* The opening: the words centred over the band of points finding their line. */}
      <section className={s.hero} data-header="dark" aria-labelledby="about-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <div className={`container ${s.heroHead}`}>
          <Crumbs trail={[{ label: "About Us" }]} />
          <p className={s.chip}>{hero.eyebrow}</p>
          <h1 id="about-title" className={s.heroTitle}>
            {hero.title[0]} <em>{hero.title[1]}</em>
          </h1>
          <p className={s.heroIntro}>{hero.intro}</p>
          <Button href={CONTACT} cta={hero.button} ctaLocation="about-hero">
            {hero.button}
          </Button>
        </div>

        <div className={s.band} aria-hidden="true">
          <span className={s.bandLabel} data-side="from">
            Complex data
          </span>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={s.bandSvg}>
            <defs>
              <linearGradient id="about-line" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#f6c46a" stopOpacity="0" />
                <stop offset="0.35" stopColor="#f6c46a" stopOpacity="0.55" />
                <stop offset="1" stopColor="#ffe2a8" />
              </linearGradient>
            </defs>
            <path d={LINE} className={s.bandLine} pathLength={1} />
            {POINTS.map((p) => (
              <circle
                key={p.i}
                cx={p.x}
                cy={p.y}
                r={p.r}
                className={s.dot}
                data-loose={p.k < 0.5 ? "" : undefined}
                style={{ "--dx": `${p.dx}px`, "--dy": `${p.dy}px`, "--i": p.i, "--k": p.k } as React.CSSProperties}
              />
            ))}
          </svg>
          <span className={s.bandLabel} data-side="to">
            Actionable insights
          </span>
        </div>
      </section>

      {/* Who we are: one statement, lit word by word as it scrolls past. */}
      <section className={`section ${s.who}`} data-header="dark" aria-labelledby="about-who">
        <div className={`container ${s.whoGrid}`}>
          <div className={s.whoSide}>
            <h2 id="about-who" className={s.whoLabel}>
              {who.eyebrow}
            </h2>
            <Button href={CONTACT} variant="dark" cta={who.button} ctaLocation="about-who">
              {who.button}
            </Button>
          </div>
          <ScrubText className={s.whoText} start="top 78%" end="bottom 55%">
            {who.body}
          </ScrubText>
        </div>
      </section>

      {/* Mission and vision: a target, then a sunrise. */}
      <section className={s.mv} data-header="dark" aria-label="Our mission and vision">
        <Reveal className={`container ${s.mvGrid}`} stagger={0.12} y={60} rotateX={-18}>
          <Panel
            kind="mission"
            title="Our mission"
            art={
              <svg viewBox="0 0 400 400" className={s.target}>
                {[170, 130, 92, 56, 22].map((r) => (
                  <circle key={r} cx="200" cy="200" r={r} />
                ))}
                <path d="M200 10v90M200 300v90M10 200h90M300 200h90" />
                <circle cx="200" cy="200" r="7" className={s.bull} />
              </svg>
            }
          >
            {about.mission}
          </Panel>
          <Panel
            kind="vision"
            title="Our vision"
            art={
              <svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMax slice" className={s.sun}>
                <defs>
                  <radialGradient id="about-sun">
                    <stop offset="0" stopColor="#fff4dc" />
                    <stop offset="0.45" stopColor="#f6c46a" />
                    <stop offset="0.8" stopColor="#f0a033" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#f0a033" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {Array.from({ length: 13 }, (_, i) => {
                  const a = Math.PI + (i * Math.PI) / 12;
                  return <line key={i} className={s.ray} x1={300 + Math.cos(a) * 150} y1={340 + Math.sin(a) * 150} x2={300 + Math.cos(a) * 290} y2={340 + Math.sin(a) * 290} />;
                })}
                <circle cx="300" cy="340" r="130" fill="url(#about-sun)" className={s.disc} />
                {[0, 1, 2, 3, 4].map((k) => (
                  <line key={k} className={s.horizon} x1="0" x2="600" y1={300 + k * 9} y2={300 + k * 9} style={{ strokeWidth: 1 + k * 0.9 }} />
                ))}
              </svg>
            }
          >
            {about.vision}
          </Panel>
        </Reveal>
      </section>

      {/* Core values: the words left sticky, the four values as a wall of words. */}
      <section className={s.values} aria-labelledby="about-values">
        <div className={s.valuesStage} data-header="light">
          <div className={`container ${s.valuesGrid}`}>
            <div className={s.valuesHead}>
              <SplitHeading as="h2" className={s.valuesTitle}>
                <span id="about-values">{values.title[0]}</span> <em>{values.title[1]}</em>
              </SplitHeading>
              {values.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Button href={CONTACT} variant="dark" cta={values.button} ctaLocation="about-values">
                {values.button}
              </Button>
            </div>
            <Reveal as="ul" className={s.wall} stagger={0.1} y={50} rotateX={-12}>
              {values.items.map((v) => (
                <li key={v} className={s.value}>
                  <span className={s.emblem}>
                    <Emblem name={v} />
                  </span>
                  <h3 className={s.valueWord}>{v}</h3>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Where the work has been, and where it goes next. */}
      <section className={`section ${s.next}`} data-header="dark" aria-labelledby="about-next">
        <div className="container">
          <SplitHeading as="h2" className={s.nextTitle}>
            <span id="about-next">Where we’ve been,</span> <em>where we’re going.</em>
          </SplitHeading>
          <Reveal className={s.nextGrid} stagger={0.12} y={60} rotateX={-18}>
            <article className={s.card}>
              <h3 className={s.cardTitle}>Achievements</h3>
              <p>{about.achievements}</p>
              <ul className={s.sectors} aria-label="Sectors">
                {about.sectors.map((x) => (
                  <li key={x.href}>
                    <Link href={x.href}>
                      <span>{x.label}</span>
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M4 12 12 4M5.5 4H12v6.5" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
            <article className={`${s.card} ${s.ahead}`}>
              <svg viewBox="0 0 520 260" className={s.path} aria-hidden="true">
                <path d="M10 240 C 140 236, 190 170, 260 150 S 400 70, 480 24" pathLength={1} />
                <circle cx="480" cy="24" r="7" />
              </svg>
              <h3 className={s.cardTitle}>Looking ahead</h3>
              <p>{about.ahead}</p>
            </article>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
