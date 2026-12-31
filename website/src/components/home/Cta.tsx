"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { home } from "@/content/home";
import { platform } from "@/content/platform";
import { wd } from "@/content/workflowDesigner";
import { developer, COMMUNITY, DOCS } from "@/content/developer";
import { FEATURE_CTA, FEATURE_PATHS } from "@/content/featureCta";
import { SOLUTION_CTA } from "@/content/solutionCta";
import { RESOURCE_CTA } from "@/content/resources";
import { PAGE_CTA } from "@/content/pageCta";
import { isBuilt } from "@/lib/site";
import s from "./Cta.module.scss";

// The Developer Hub's close: the community and the docs, not a demo.
const DEVELOPER = {
  ...developer.cta,
  location: "developer-final-cta",
  primary: "Join the community",
  primaryHref: COMMUNITY,
  second: { label: "Read the documentation", href: DOCS },
};

// The Workflow Designer page's close (its copy, final v1).
const DESIGNER = {
  ...wd.cta,
  location: "workflow-designer-final-cta",
  primary: "Request a demo",
  // No second button: there is no templates page yet (user, 2026-12-18).
  second: null,
};

// The seven platform feature pages share one close (their documents' [FINAL CTA]).
const FEATURE = {
  ...FEATURE_CTA,
  location: "feature-final-cta",
  primary: "Request a demo",
  // No second button: there is no templates page yet (user, 2026-12-18).
  second: null,
};
// The Solutions hub and the six industry pages: each its own words (content/solutionCta.ts).
const solutionCta = (path: string) => {
  const page = path.split("/")[2] || "solutions";
  return {
    ...(SOLUTION_CTA[page] ?? SOLUTION_CTA.solutions),
    location: `${page}-final-cta`,
    primary: "Request a demo",
    second: { label: "Explore the platform", href: "/platform/" },
  };
};
// The documentation: the Developer Hub's close, its second way on back to the hub.
const DOCS_CLOSE = { ...DEVELOPER, location: "docs-final-cta", second: { label: "Developer Hub", href: "/developer/" } };
// The Resources pages, each its own close (content/resources.ts).
// (The one old use case filed under /use_cases/ closes like the others; the blog's topic and
// author archives, and the posts kept at their old addresses outside /blog/, close like the blog.)
const resourceCta = (path: string) => {
  const p = path.replace(/^\/use_cases(?=\/)/, "/use-cases").replace(/^\/(category|author|blogs|how-to-upload-your-machine-on-quantumdatalytica-a-complete-guide)(?=\/|$)/, "/blog");
  return Object.entries(RESOURCE_CTA).find(([k]) => p === k || p.startsWith(`${k}/`))?.[1];
};
// The rebuilt inner pages that have their own close (content/pageCta.ts).
const pageCta = (path: string) => PAGE_CTA[path.length > 1 ? path.replace(/\/$/, "") : path];
const isFeature = (path: string) => FEATURE_PATHS.some((p) => path === p || path === p.slice(0, -1));

// The data's voice: a waveform of fine bars on each side of the actions, on a 720 × 260
// band centred on them. Loudest beside the actions, falling to silence at the edges,
// with a slow swell (smoothed noise every few bars) and a little grain bar to bar.
// Built from a fixed seed with plain arithmetic and sqrt only (both exact in IEEE), so
// server and browser agree to the pixel.
const PITCH = 8;
const BARS = 90;
const SPAN = 6; // bars between the swell's control points

function wave(seed: number) {
  let n = seed;
  const rand = () => (n = (n * 16807) % 2147483647) / 2147483647;
  const swell = Array.from({ length: Math.ceil(BARS / SPAN) + 1 }, rand);
  return Array.from({ length: BARS }, (_, i) => {
    const k = Math.floor(i / SPAN);
    const f = (i % SPAN) / SPAN;
    const ease = f * f * (3 - 2 * f);
    const smooth = swell[k] + (swell[k + 1] - swell[k]) * ease;
    const near = 1 - i / (BARS - 1); // 1 beside the actions, 0 at the far edge
    const loud = near * Math.sqrt(near);
    return Math.round(2 + loud * (14 + smooth * 54 + rand() * 12));
  });
}

// The words, by page: the platform pages have their own close.
const HOME = {
  eyebrow: home.cta.eyebrow,
  line1: "Your data already",
  line2: "tells a story.",
  body: home.cta.body,
  location: "home-final-cta",
  primary: "Book a demo",
  second: { label: "Explore industries", href: "#industries" },
};
// The same close on the frozen copies of the home page and the old /solution/ page. The home page
// cannot be opened at its industries section (its scroll story re-measures after load), so there the
// button goes to the industries page.
const HOME_ELSEWHERE = { ...HOME, second: { ...HOME.second, href: "/solutions/" } };
const PLATFORM = {
  ...platform.cta,
  location: "platform-final-cta",
  primary: "Request a demo",
  // No second button: there is no templates page yet (user, 2026-12-18).
  second: null,
};

// The words that close a page. The pages that are the next step themselves (demo, contact) and those
// that need none (thank-you, legal, the 404) have no close: the footer follows (2026-12-31).
function closeFor(path: string) {
  if (/^\/(backup|backup-2|solution)\/?$/.test(path)) return HOME_ELSEWHERE;
  // The 404 keeps the address that was asked for, whatever section it looks like.
  if (!isBuilt(path.endsWith("/") ? path : `${path}/`)) return null;
  const own = pageCta(path);
  if (own) return own;
  if (path === "/") return HOME;
  if (path.startsWith("/developer/documentation")) return DOCS_CLOSE;
  if (path.startsWith("/developer")) return DEVELOPER;
  if (path.startsWith("/platform/workflow-designer")) return DESIGNER;
  if (isFeature(path)) return { ...FEATURE, location: `${path.split("/")[2]}-final-cta` };
  if (path.startsWith("/platform")) return PLATFORM;
  if (path.startsWith("/solutions")) return solutionCta(path);
  return resourceCta(path) ?? null;
}
type Words = NonNullable<ReturnType<typeof closeFor>>;

const LEFT = wave(97);
const RIGHT = wave(4801);

/** One side of the waveform; bar 0 sits beside the actions. */
function Wave({ side, heights }: { side: "left" | "right"; heights: number[] }) {
  const id = `cta-wave-${side}`;
  const near = side === "left" ? 720 : 0;
  return (
    <svg viewBox="0 0 720 260" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1={720 - near} y1="0" x2={near} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "#ffffff" }} stopOpacity="0.07" />
          <stop offset="0.55" style={{ stopColor: "#dfe3ea" }} stopOpacity="0.3" />
          <stop offset="1" style={{ stopColor: "#ffffff" }} stopOpacity="0.78" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        {heights.map((h, i) => (
          <rect
            key={i}
            x={side === "left" ? 720 - 6 - i * PITCH : 4.4 + i * PITCH}
            y={130 - h}
            width="1.6"
            height={h * 2}
            rx="0.8"
          />
        ))}
      </g>
    </svg>
  );
}

/** The close of the page being shown, or nothing where it needs none. */
export function Cta({ className }: { className?: string } = {}) {
  const cta = closeFor(usePathname());
  return cta && <Close cta={cta} className={className} />;
}

/**
 * Closing call to action. Monumental type on deep black. Beside the actions runs the
 * data's voice: a full-width waveform, loudest beside them and fading to silence at the
 * edges ("what yours is saying"). It sweeps outward from the actions as they arrive,
 * then a pulse of light travels out along it every few seconds. A slow band of light
 * crosses the headline now and then, and a light travels round the rim of the actions.
 */
function Close({ cta, className }: { cta: Words; className?: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const row = el?.querySelector<HTMLElement>("[data-row]");
      if (!el || !row) return;
      const q = (sel: string) => el.querySelector<HTMLElement>(sel);

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        el.setAttribute("data-live", "");

        // 1. The words arrive: kicker, the two lines out of their masks, then the rest.
        // The band of light may only cross the headline once it is fully in place.
        gsap
          .timeline({
            defaults: { ease: "expo.out" },
            scrollTrigger: { trigger: el, start: "top 72%", once: true },
            onComplete: () => el.setAttribute("data-lit", ""),
          })
          .fromTo(q("[data-kicker]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1 }, 0)
          .fromTo(
            gsap.utils.toArray("[data-line]", el),
            { yPercent: 108, autoAlpha: 1 },
            { yPercent: 0, duration: 1.5, stagger: 0.12 },
            0.08,
          )
          .fromTo(q("[data-body]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 0.5)
          .fromTo(q("[data-panel]"), { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 0.62);

        // 2. The voice sweeps outward from the actions to both edges, swelling as it goes.
        // Once it is in, the clip is dropped: a clip would isolate the pulses' blend.
        const sides = gsap.utils.toArray<HTMLElement>("[data-wave]", el);
        gsap
          .timeline({
            defaults: { duration: 1.9, ease: "power3.out" },
            scrollTrigger: { trigger: row, start: "top 88%", once: true },
            onComplete: () => {
              el.setAttribute("data-done", "");
              gsap.set(sides, { clearProps: "clipPath" });
            },
          })
          .fromTo(q("[data-wave='left']"), { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0.2)
          .fromTo(q("[data-wave='right']"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0.2)
          .fromTo(gsap.utils.toArray("[data-wave] svg", el), { scaleY: 0.15 }, { scaleY: 1, duration: 2.2 }, 0.2);

        return () => {
          el.removeAttribute("data-live");
          el.removeAttribute("data-lit");
          el.removeAttribute("data-done");
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="contact" className={["section", s.cta, className].filter(Boolean).join(" ")} data-header="dark" aria-labelledby="cta-title">
      <span className={s.glow} aria-hidden="true" />

      <div className={`container ${s.head}`}>
        <p className="kicker" data-kicker>
          {cta.eyebrow}
        </p>
        <div className={s.titleWrap}>
          <h2 id="cta-title" className={s.title}>
            <span className={s.line}>
              <span className={`${s.lineIn} ${s.silver}`} data-line>
                {cta.line1}
              </span>
            </span>{" "}
            <span className={s.line}>
              <em className={s.lineIn} data-line>
                {cta.line2}
              </em>
            </span>
          </h2>
          {/* A soft band of light that crosses the letters now and then. */}
          <span className={s.sheen} aria-hidden="true">
            <span className={s.beam} />
          </span>
        </div>
        <p className={s.body} data-body>
          {cta.body}
        </p>
      </div>

      <div className={s.row} data-row>
        <div className={`${s.side} ${s.left}`} data-wave="left" aria-hidden="true">
          <Wave side="left" heights={LEFT} />
          <span className={s.pulse} />
        </div>

        <div className={s.panel} data-panel>
          <span className={s.rim} aria-hidden="true">
            <span className={s.orbit} />
          </span>
          <span className={s.fill} aria-hidden="true" />
          <Button href={"primaryHref" in cta ? cta.primaryHref : "/request-demo/"} cta={cta.primary} ctaLocation={cta.location}>
            {cta.primary}
          </Button>
          {cta.second && (
            <Button href={cta.second.href} cta={cta.second.label} ctaLocation={cta.location}>
              {cta.second.label}
            </Button>
          )}
        </div>

        <div className={`${s.side} ${s.right}`} data-wave="right" aria-hidden="true">
          <Wave side="right" heights={RIGHT} />
          <span className={s.pulse} />
        </div>
      </div>
    </section>
  );
}
