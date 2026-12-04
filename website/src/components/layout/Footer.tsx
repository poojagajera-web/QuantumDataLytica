import Link from "@/components/ui/SiteLink";
import { FOOTER_NAV, LEGAL_NAV, SITE } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/home/Cta";
import { BackToTop } from "./BackToTop";
import s from "./Footer.module.scss";

/**
 * The close of every page, as one piece: the call to action ("Your data already tells a
 * story", its waveform and buttons) opens the footer, a contact strip follows (the line,
 * then email, phone and address), then the links, the wordmark and the legal line.
 */
export function Footer() {
  const year = 2026;
  const { address } = SITE;

  return (
    <footer className={`theme-dark ${s.footer}`} data-header="dark">
      <Cta className={s.cta} />

      <div className={`container ${s.strip}`}>
        <Reveal className={s.lead}>
          <p className={s.tagline}>
            Turning business information into <em>meaningful action.</em>
          </p>
        </Reveal>
        <Reveal className={s.contact} stagger={0.08} delay={0.1}>
          <div className={s.item}>
            <span className={s.label}>Email</span>
            <a className={s.contactLink} href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </div>
          <div className={s.item}>
            <span className={s.label}>Call</span>
            <a className={s.contactLink} href={SITE.phoneHref}>
              {SITE.phone}
            </a>
          </div>
          <div className={s.item}>
            <span className={s.label}>Visit</span>
            <address className={s.address}>
              {address.street}
              <br />
              {address.city}, {address.region} {address.postalCode}, {address.country}
            </address>
          </div>
        </Reveal>
      </div>

      <nav className={`container ${s.columns}`} aria-label="Footer">
        {FOOTER_NAV.map((col) => (
          <div key={col.title} className={s.column}>
            <h2 className={s.colTitle}>{col.title}</h2>
            <ul>
              {col.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className={s.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className={`container ${s.wordmarkWrap}`}>
        {/* (Started by its wrap, which stays put: measured itself, lowered and tilted, its start
            fell at or past the page's last scroll, and from 2560 wide it never rose.) */}
        <Reveal className={s.wordmark} y={120} rotateX={-75} trigger="parent" start="top 92%">
          <img src="/brand/logo-on-dark.svg" alt="" width={327} height={35} loading="lazy" />
        </Reveal>
      </div>

      <div className={`container ${s.bottom}`}>
        <p>
          © {year} {SITE.name}
        </p>
        <ul className={s.legal}>
          {LEGAL_NAV.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <BackToTop className={s.toTop} />
      </div>
    </footer>
  );
}
