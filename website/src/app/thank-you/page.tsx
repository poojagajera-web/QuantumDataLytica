import type { Metadata } from "next";
import Link from "@/components/ui/SiteLink";
import { Button } from "@/components/ui/Button";
import s from "./thank-you.module.scss";

// The old site's /thank-you/ (where its forms landed), its words. Not for search: noindex.
// One change: its button, "Let’s Back to Home", reads "Back to home".
export const metadata: Metadata = {
  title: "🎉 Thank You for Contacting Us | QuantumDataLytica",
  description:
    "Thank you for reaching out to QuantumDataLytica! Our team will review your inquiry and get back to you shortly. Stay tuned for insights on no-code data automation, workflow orchestration, and AI-driven solutions.",
  alternates: { canonical: "/thank-you/" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <section className={s.page} data-header="dark" aria-labelledby="ty-title">
      <span className={s.glow} aria-hidden="true" />
      <div className={`container ${s.inner}`}>
        <div className={s.mark} role="img" aria-label="Illustration: a check mark in a ring, sent and received.">
          <svg viewBox="0 0 120 120">
            <circle className={s.ring} cx="60" cy="60" r="52" />
            <path className={s.tick} d="M38 61.5 53 76l30-32" />
          </svg>
        </div>
        <h1 id="ty-title" className={s.title}>
          Thank <em>You</em>
        </h1>
        <p className={s.line}>We appreciate your trust in our expertise. One of our team members will contact you shortly.</p>
        <p className={s.small}>
          If you have any questions or need further assistance, feel free to <Link href="/contact-us/">contact us</Link>.
        </p>
        <div className={s.actions}>
          <Button href="/" cta="Back to home" ctaLocation="thank-you">
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}
