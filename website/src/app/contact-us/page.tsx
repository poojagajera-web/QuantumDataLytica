import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { ContactPage } from "@/components/contact/ContactPage";
import { meta, pageSchema } from "@/components/resources/parts";
import { contact } from "@/content/contact";
import { ORG_ID } from "@/lib/site";

// Contact Us: the old site's /contact-us/, rebuilt (copy: content/contact.ts). Every contact link
// on the site points here: the footer, the About page, the 404 page and the blog posts.
export const metadata: Metadata = meta("/contact-us/", contact.meta);

const schema = pageSchema({
  path: "/contact-us/",
  type: "ContactPage",
  name: contact.meta.title,
  description: contact.meta.description,
  trail: [{ label: "Contact Us" }],
  main: { "@id": ORG_ID },
});

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <ContactPage />
    </>
  );
}
