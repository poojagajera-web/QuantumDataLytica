"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { More } from "@/components/ui/More";
import { wd } from "@/content/workflowDesigner";
import { useLive } from "./useLive";
import s from "./WdSections.module.scss";

/**
 * The Workflow Designer page's Templates section: the Templates Hub on the left, the words on the
 * right. The icon set is shared with How it works (WdHow). The labels inside the drawing are
 * illustrative.
 */

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// ---------- Icons (24 × 24, stroked) ----------
const P = {
  db: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" />
    </>
  ),
  tool: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7M3 12.5h18" />
    </>
  ),
  cloud: <path d="M7.4 19h9.4a4.2 4.2 0 0 0 .6-8.35A6 6 0 0 0 6 10.1 4.5 4.5 0 0 0 7.4 19z" />,
  api: <path d="M8 7.5 3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.6 4.5l-3.2 15" />,
  extract: <path d="M12 3.5v10.5M7.5 9.5 12 14l4.5-4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />,
  transform: (
    <>
      <path d="M4 7h9.5M18.5 7H20M4 17h1.5M10.5 17H20" />
      <circle cx="16" cy="7" r="2.4" />
      <circle cx="8" cy="17" r="2.4" />
    </>
  ),
  analyse: <path d="M5 20v-7M10 20V5M15 20v-9.5M20 20v-5" />,
  machine: (
    <>
      <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  bolt: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6z" />,
  link: <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" />,
  check: <path d="M5 12.5 9.2 16.5 19 7" />,
  play: <path d="M8 5.5v13l10.5-6.5z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.6 3.5 5.4 3.5 8.5s-1.1 5.9-3.5 8.5c-2.4-2.6-3.5-5.4-3.5-8.5s1.1-5.9 3.5-8.5z" />
    </>
  ),
  trend: <path d="M3.5 17.5 9 11.5l4 3.5 7.5-9M15.5 6h5v5" />,
  doc: <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0M15.5 5a3 3 0 0 1 0 6M17 14.2a5.5 5.5 0 0 1 3.5 5.3" />
    </>
  ),
  table: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.2" />
      <path d="M3 10h18M9 10v9" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof P;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={[s.icon, className].filter(Boolean).join(" ")} aria-hidden="true">
      {P[name]}
    </svg>
  );
}

// The two templates the copy names, in the Templates Hub, then adapted.
const TEMPLATES: { name: string; tag: string; chain: (IconName | "gmail")[] }[] = [
  { name: "Hotel Rate Intelligence", tag: "Hospitality", chain: ["globe", "trend", "doc"] },
  { name: "HubSpot to Airtable to Gmail Sync", tag: "Sales & Ops", chain: ["users", "table", "gmail"] },
];

function TemplatesHub() {
  return (
    <figure className={s.hub} data-io="top 78%" data-header="light" aria-hidden="true">
      <div className={s.hubBar}>
        <img src="/brand/chart-mark-on-light.svg" width={22} height={22} alt="" />
        <b>Templates Hub</b>
        <span className={s.hubSearch}>
          <Icon name="search" />
          Search templates
        </span>
      </div>
      <ul className={s.tpls}>
        {TEMPLATES.map((t, k) => (
          <li key={t.name} className={s.tpl} data-pick={k === 0 ? "" : undefined}>
            <div className={s.tplHead}>
              <b>{t.name}</b>
              <span className={s.tplTag}>{t.tag}</span>
            </div>
            <div className={s.tplRow}>
              <div className={s.tplChain}>
                {t.chain.map((c, j) => (
                  <span key={c} className={s.tplStep} style={vars({ "--j": j })}>
                    {c === "gmail" ? <img src="/brand/apps/gmail.svg" width={18} height={14} alt="" /> : <Icon name={c} />}
                  </span>
                ))}
              </div>
              {k === 0 && <span className={s.tplUse}>Use template</span>}
            </div>
          </li>
        ))}
      </ul>
      <div className={s.adapt}>
        <span className={s.adaptLabel}>Adapt to your systems</span>
        {["Connections", "Data preparation"].map((label, k) => (
          <span key={label} className={s.toggle} style={vars({ "--k": k })}>
            <i />
            {label}
          </span>
        ))}
      </div>
    </figure>
  );
}

export function WdTemplates() {
  const root = useRef<HTMLElement>(null);
  const c = wd.templates;
  useLive(root);
  return (
    <section ref={root} id="templates" className={s.section} data-header="dark">
      <div className={`container ${s.row}`}>
        <TemplatesHub />
        <div className={s.text}>
          <Reveal>
            <p className="kicker">{c.eyebrow}</p>
          </Reveal>
          <SplitHeading className={s.title}>
            {c.title[0]} <em>{c.title[1]}</em>
          </SplitHeading>
          <Reveal delay={0.05} y={30} rotateX={0}>
            <p className={s.body}>{c.body}</p>
          </Reveal>
          <Reveal delay={0.1} y={24} rotateX={0}>
            <More href={c.link.href} location="workflow-designer-templates">
              {c.link.label}
            </More>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
