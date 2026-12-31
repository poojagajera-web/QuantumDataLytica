"use client";

import { useRef } from "react";
import { PortalShot } from "./PortalShot";
import { useLive } from "./useLive";
import s from "./WdHeroPortal.module.scss";

/**
 * The Workflow Designer page's opening picture: the real portal (PortalShot) in a glass frame,
 * where /platform/ shows its pipeline window. PlatformHero leans it back and stands it up as the
 * page scrolls, because it carries `data-window`. The portal is white, so the header turns dark
 * over it.
 */
export function WdHeroPortal() {
  const root = useRef<HTMLDivElement>(null);
  useLive(root);
  return (
    <div ref={root} className={s.frame} data-window data-header="light">
      <PortalShot io="top 92%" />
    </div>
  );
}
