"use client";

import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { Faq, type FaqItem } from "@/components/ui/Faq";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/content/home";
import s from "./FaqSection.module.scss";

/**
 * Questions, answered: a sticky column with the title and a way to talk to the team,
 * beside the questions as numbered glass rows that rise into place one after another.
 */
export function FaqSection({
  items = home.faq.items,
  eyebrow = "FAQ",
  title = ["Questions,", "answered."],
  button = "Book a demo",
  location = "home-faq",
  initial,
}: {
  items?: readonly FaqItem[];
  eyebrow?: string;
  title?: readonly string[];
  button?: string;
  location?: string;
  /** Show only this many questions at first, with a "Show all" button under them. */
  initial?: number;
} = {}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const list = el?.querySelector<HTMLElement>("[data-faq-list]");
      if (!el || !list) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Opacity, not visibility: the questions stay reachable by keyboard before they rise.
        gsap.fromTo(
          list.querySelectorAll("[data-faq-item]"),
          { opacity: 0, y: 70, rotationX: -16, transformPerspective: 1100, transformOrigin: "50% 0%" },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 1.3,
            stagger: 0.09,
            ease: "expo.out",
            // Leave no transform behind: the rows are glass, and a lingering layer
            // would keep their blur from updating against the glow.
            clearProps: "transform",
            scrollTrigger: { trigger: list, start: "top 82%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="faq" className={`section ${s.faq}`} data-header="dark" data-glow="left">
      <div className={`container ${s.grid}`}>
        <div className={s.side}>
          <Reveal>
            <p className="kicker">{eyebrow}</p>
          </Reveal>
          <SplitHeading className={s.title}>
            {title[0]} <em>{title[1]}</em>
          </SplitHeading>
          <Reveal delay={0.1}>
            <p className={s.lead}>The essentials, in plain words.</p>
          </Reveal>
          <Reveal delay={0.2} className={s.contactWrap}>
            <div className={s.contact}>
              <span className={s.contactIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 17 16h-6.2L7 19.5V16a2.5 2.5 0 0 1-2.5-2.5z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path d="M8.5 9h7M8.5 12h4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
              <div className={s.contactText}>
                <p className={s.contactTitle}>Still have questions?</p>
                <p className={s.contactLine}>Talk to our team.</p>
              </div>
              <Button href="/request-demo/" size="sm" cta={button} ctaLocation={location} className={s.contactBtn}>
                {button}
              </Button>
            </div>
          </Reveal>
        </div>

        <div className={s.list} data-faq-list>
          <Faq items={[...items]} defaultOpen={0} initial={initial} />
        </div>
      </div>
    </section>
  );
}
