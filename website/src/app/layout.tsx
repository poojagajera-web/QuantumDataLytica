import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.scss";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { CtaTracking } from "@/components/providers/CtaTracking";
import { MotionBudget } from "@/components/providers/MotionBudget";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ToTop } from "@/components/layout/ToTop";
import { JsonLd } from "@/components/ui/JsonLd";
import { ORG_ID, SITE, WEBSITE_ID } from "@/lib/site";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  axes: ["wdth"],
  style: ["normal", "italic"],
  display: "swap",
});

// Staging stays out of search until the launch build sets SITE_ENV=production.
const indexable = process.env.SITE_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Unified Data Platform for Clear Decisions | QuantumDataLytica",
    template: "%s",
  },
  applicationName: SITE.name,
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.name,
      url: `${SITE.url}/`,
      logo: `${SITE.url}/brand/logo.svg`,
      slogan: SITE.tagline,
      description:
        "A unified data platform that brings business information from every branch and team into one place, automates routine reporting, and turns data into clear decisions.",
      email: SITE.email,
      telephone: "+1-512-733-3085",
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address.street,
        addressLocality: SITE.address.city,
        addressRegion: SITE.address.region,
        postalCode: SITE.address.postalCode,
        addressCountry: SITE.address.country,
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE.url}/`,
      name: SITE.name,
      inLanguage: "en-US",
      publisher: { "@id": ORG_ID },
    },
  ],
};

const bootScript = `document.documentElement.classList.add('js');`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${geist.variable} ${instrumentSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <JsonLd data={organization} />
      </head>
      <body>
        <SmoothScroll>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <ToTop />
          <MotionBudget />
        </SmoothScroll>
        <CtaTracking />
      </body>
    </html>
  );
}
