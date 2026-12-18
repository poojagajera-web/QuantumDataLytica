import { Crumbs } from "@/components/resources/parts";
import { contact } from "@/content/contact";
import { Channels } from "./Channels";
import { ContactForm } from "./ContactForm";
import s from "./Contact.module.scss";

// Contact Us (/contact-us/), its own design: the opening on black, centred, with rings spreading
// out behind the title like a signal sent, and the old page's three ways to reach the team in a row
// of glass tiles beneath it; then "Get in touch with us!" and the form as a mail window on a light
// stage (ContactForm). Links to the contact page from the whole site land here.

export function ContactPage() {
  const { hero } = contact;
  return (
    <>
      <section className={s.hero} data-header="dark" aria-labelledby="contact-title">
        <span className={s.heroGlow} aria-hidden="true" />
        <span className={s.grain} aria-hidden="true" />
        <span className={s.signal} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <div className={`container ${s.heroInner}`}>
          <Crumbs trail={[{ label: "Contact Us" }]} className={s.crumbs} />
          <div className={s.head}>
            <p className={s.kicker}>
              <i aria-hidden="true" />
              {hero.kicker}
            </p>
            <h1 id="contact-title" className={s.title}>
              <span>{hero.title[0]}</span> <em>{hero.title[1]}</em>
            </h1>
            <p className={s.intro}>{hero.intro}</p>
          </div>
          <Channels />
        </div>
      </section>

      <ContactForm />
    </>
  );
}
