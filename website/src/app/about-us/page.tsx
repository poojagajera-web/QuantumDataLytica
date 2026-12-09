import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { AboutPage } from "@/components/resources/About";
import { meta, pageSchema } from "@/components/resources/parts";
import { about } from "@/content/resources";

// About Us: the old site's /about-us/, rebuilt (copy: content/resources.ts).
export const metadata: Metadata = meta("/about-us/", about.meta);

const schema = pageSchema({ path: "/about-us/", type: "AboutPage", name: about.meta.title, description: about.meta.description, trail: [{ label: "About Us" }] });

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <AboutPage />
    </>
  );
}
