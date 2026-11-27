import type { Metadata } from "next";
import Link from "@/components/ui/SiteLink";
import { Button, ArrowIcon } from "@/components/ui/Button";
import { NotFoundNumber } from "@/components/layout/NotFoundNumber";
import s from "./not-found.module.scss";

// Copy: SEO/12 Utility/03 404 Error Page. Next.js serves this with HTTP 404 and noindex.
export const metadata: Metadata = {
  title: "Page Not Found | QuantumDataLytica",
  description:
    "This page could not be found. Explore the QuantumDataLytica platform, browse workflow templates or contact the team to find what you need.",
};

export default function NotFound() {
  return (
    <section className={`theme-dark ${s.page}`} data-header="dark">
      <div className={s.floor} aria-hidden="true" />
      <div className={`container ${s.inner}`}>
        <NotFoundNumber />
        <div className={s.copy}>
          <p className="kicker">Error 404</p>
          <h1 className={s.title}>
            We couldn’t find <em>that page.</em>
          </h1>
          <p className="lead">
            The address may have changed, or the link may be incomplete. Explore the platform or return to the homepage to find your way.
          </p>
          <div className={s.actions}>
            <Button href="/platform/" cta="Explore the platform" ctaLocation="404">
              Explore the platform
            </Button>
            <Button href="/" variant="outline" cta="Back to home" ctaLocation="404">
              Back to home
            </Button>
          </div>
        </div>

        <div className={s.next}>
          <h2 className={s.nextTitle}>Find your next step</h2>
          <p className={s.nextBody}>Browse the Templates Hub for a starting point, or contact the team about the data job you have in mind.</p>
          <ul className={s.links}>
            <li>
              <Link href="/templates/">
                Browse templates
                <ArrowIcon />
              </Link>
            </li>
            <li>
              <Link href="/contact-us/">
                Contact the team
                <ArrowIcon />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
