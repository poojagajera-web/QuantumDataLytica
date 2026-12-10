"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { about } from "@/content/resources";
import s from "./About.module.scss";

// The photo band under "Who we are". It comes up as a rounded card in the middle of the page and
// opens to the full width as it climbs, while the photo inside settles from a slight zoom; both
// follow the scroll. Without motion (or before the script runs) it stands at full width.
export function AboutBand() {
  const ref = useRef<HTMLElement>(null);
  const { band } = about;

  useGSAP(
    () => {
      const fig = ref.current;
      const media = fig?.querySelector<HTMLElement>("[data-media]");
      if (!fig || !media) return;
      const mm = gsap.matchMedia();
      mm.add({ motion: MQ.motion, desktop: MQ.desktop }, (ctx) => {
        if (!ctx.conditions?.motion) return;
        // A narrower card on large screens, a little inset on small ones.
        const from = ctx.conditions.desktop ? "inset(0% 22% round 40px)" : "inset(0% 6% round 24px)";
        gsap.fromTo(fig, { clipPath: from }, { clipPath: "inset(0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: fig, start: "top 95%", end: "top 25%", scrub: true } });
        gsap.fromTo(media, { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: fig, start: "top bottom", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <figure ref={ref} className={s.photoBand} data-header="dark">
      <div className={s.photoMedia} data-media="">
        {/* Drawn up to 1.2 times the screen width while it zooms, so it asks for that much. */}
        <Image src={band.src} alt={band.alt} fill sizes="120vw" className={s.photoImg} />
      </div>
      <span className={s.photoShade} aria-hidden="true" />
      <figcaption className={s.photoTag}>
        <span aria-hidden="true" />
        {band.caption}
      </figcaption>
    </figure>
  );
}
