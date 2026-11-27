# Manufacturing: Developer Handoff

**URL:** `/solutions/manufacturing/` | **Status:** Not started. Not final yet: do not build until marked Final.

## 1. Head tags

```html
<title>Manufacturing data pipeline | QDL</title>
<meta name="description" content="Explore manufacturing data pipeline with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.">
<link rel="canonical" href="https://www.quantumdatalytica.com/solutions/manufacturing/">
<meta property="og:type" content="website">
<meta property="og:title" content="Manufacturing data pipeline | QDL">
<meta property="og:description" content="Explore manufacturing data pipeline with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.">
<meta property="og:url" content="https://www.quantumdatalytica.com/solutions/manufacturing/">
<meta property="og:image" content="[1200x630 image URL]">
<meta name="twitter:card" content="summary_large_image">
```

## 2. Page build rules

- FAQ answers are visible on the page (accordion allowed, server-rendered, open state crawlable).
- Follow the existing approved platform visual system and shared site shell.
- **Always:** server-render all text (no client-only rendering of copy); exactly one H1; crawlable `<a href>` links; phone links `tel:+15127333085`; business name, address and phone identical to the footer and Google Business Profile.
- **Images:** WebP/AVIF, explicit width/height, descriptive alt text, lazy-load below the fold, hero image eager with fetchpriority=high.
- **Performance:** LCP < 2.5 s, CLS < 0.1, INP < 200 ms on mobile.

## 3. Structured data (JSON-LD)

Place each block in a `<script type="application/ld+json">` in the page `<head>`. If any FAQ or visible text changes, update the JSON-LD to match word for word.

### schema

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.quantumdatalytica.com/solutions/manufacturing/#webpage",
      "url": "https://www.quantumdatalytica.com/solutions/manufacturing/",
      "name": "Manufacturing data pipeline | QDL",
      "description": "Explore manufacturing data pipeline with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
      "inLanguage": "en-US",
      "isPartOf": {
        "@id": "https://www.quantumdatalytica.com/#website"
      },
      "about": {
        "@id": "https://www.quantumdatalytica.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://www.quantumdatalytica.com/solutions/manufacturing/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.quantumdatalytica.com/solutions/manufacturing/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.quantumdatalytica.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Industries",
          "item": "https://www.quantumdatalytica.com/solutions/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Manufacturing",
          "item": "https://www.quantumdatalytica.com/solutions/manufacturing/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.quantumdatalytica.com/solutions/manufacturing/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do we start with manufacturing data pipeline?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Start with one repeatable data job and a representative output. In a QuantumDataLytica demo, describe the sources, preparation rules and person who uses the result. Check the supported connections and define how your team will validate the output before expanding the workflow to a wider process."
          }
        },
        {
          "@type": "Question",
          "name": "Do we need to write code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can connect ready-made Quantum Machines visually in Workflow Designer without writing code. If the process needs a capability outside those blocks, a developer can build a custom machine in Python. The right approach depends on your source connections, preparation requirements and the output you need."
          }
        },
        {
          "@type": "Question",
          "name": "Can the workflow run automatically?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. QuantumDataLytica can run workflows on a timetable, from an event or after another workflow finishes. The available source connection still determines how information enters the process. Agree the required cadence during setup, then use monitoring to follow execution status, failures and run history."
          }
        }
      ]
    }
  ]
}
```

Validate after deploy with Google's Rich Results Test and validator.schema.org.

## Release status

Draft copy only. The new batch has not completed independent review because the account usage limit interrupted reviewers. Use the source copy and schema in this folder as the current version. Before publishing, clear the listed dependencies and complete editorial, route, asset, form and browser QA.
