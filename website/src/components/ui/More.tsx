import Link from "@/components/ui/SiteLink";
import { ArrowIcon } from "@/components/ui/Button";
import s from "./More.module.scss";

/** A text link with a round arrow, as on the blog cards. `tone` is the ground it sits on. */
export function More({ href, children, tone = "dark", location, className }: { href: string; children: string; tone?: "dark" | "light"; location: string; className?: string }) {
  return (
    <Link href={href} className={[s.more, className].filter(Boolean).join(" ")} data-tone={tone} data-cta={children} data-cta-location={location}>
      {children}
      <span className={s.arrow} aria-hidden="true">
        <ArrowIcon />
      </span>
    </Link>
  );
}
