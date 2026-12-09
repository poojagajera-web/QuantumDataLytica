import type { ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import s from "./parts.module.scss";

// Small parts every Solutions page uses in its own way: the breadcrumb, the two actions, a
// title (its second half the accent line), and the copy's paragraphs with their links.

export function Crumbs({ name, light, className }: { name?: string; light?: boolean; className?: string }) {
  const items = name ? [{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions/" }, { label: name }] : [{ label: "Home", href: "/" }, { label: "Solutions" }];
  return (
    <nav className={[s.crumbs, className].filter(Boolean).join(" ")} data-light={light ? "" : undefined} aria-label="Breadcrumb">
      <ol>
        {items.map((c) =>
          c.href ? (
            <li key={c.label}>
              <Link href={c.href}>{c.label}</Link>
            </li>
          ) : (
            <li key={c.label} aria-current="page">
              {c.label}
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}

export function Actions({ location, light, className }: { location: string; light?: boolean; className?: string }) {
  return (
    <div className={[s.actions, className].filter(Boolean).join(" ")}>
      <Button href="/request-demo/" variant={light ? "dark" : "primary"} cta="Request a demo" ctaLocation={location}>
        Request a demo
      </Button>
      <Button href="/platform/" variant={light ? "light" : "dark"} className={light ? s.ringed : undefined} cta="Explore the platform" ctaLocation={location}>
        Explore the platform
      </Button>
    </div>
  );
}

/** A section title: the first half, then the accent half on its own line. */
export function Title({ t, className, as, light }: { t: readonly [string, string]; className?: string; as?: "h1" | "h2" | "h3"; light?: boolean }) {
  return (
    <SplitHeading as={as} className={[s.title, className].filter(Boolean).join(" ")}>
      <span className={s.first}>{t[0]}</span> <em data-light={light ? "" : undefined}>{t[1]}</em>
    </SplitHeading>
  );
}

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** A paragraph from the copy; its [text](href) links become real links. */
export function Rich({ text, className }: { text: string; className?: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={m[2]} className={s.inline}>
        {m[1]}
      </Link>,
    );
    last = (m.index ?? 0) + m[0].length;
  }
  parts.push(text.slice(last));
  return <p className={className}>{parts}</p>;
}

/** The section's paragraphs, each rising in. */
export function Body({ body, className, light }: { body: readonly string[]; className?: string; light?: boolean }) {
  return (
    <div className={[s.body, className].filter(Boolean).join(" ")} data-light={light ? "" : undefined}>
      {body.map((p) => (
        <Reveal key={p} delay={0.05} y={24} rotateX={0}>
          <Rich text={p} />
        </Reveal>
      ))}
    </div>
  );
}

/** The opening's highlights. */
export function Pills({ items, light, className }: { items: readonly string[]; light?: boolean; className?: string }) {
  return (
    <ul className={[s.pills, className].filter(Boolean).join(" ")} data-light={light ? "" : undefined} aria-label="Highlights">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}

/** A small uppercase label over a section (no numbers). */
export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={s.eyebrow} data-light={light ? "" : undefined}>
      {children}
    </p>
  );
}

/** The note every illustration carries. */
export function Note({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={s.note} data-light={light ? "" : undefined}>
      {children}
    </p>
  );
}
