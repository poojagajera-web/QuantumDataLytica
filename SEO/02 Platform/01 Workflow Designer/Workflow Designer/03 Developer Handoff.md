# Workflow Designer: Developer Handoff

**URL:** `/platform/workflow-designer/` | **Status:** Final v1. Ready to build.

## 1. Head tags

```html
<title>Visual Data Pipeline Builder | QuantumDataLytica</title>
<meta name="description" content="Build data pipelines visually with reusable Quantum Machines. Connect your systems, automate routine reporting and see the steps. Request a demo.">
<link rel="canonical" href="https://www.quantumdatalytica.com/platform/workflow-designer/">
<meta property="og:type" content="website">
<meta property="og:title" content="Visual Data Pipeline Builder | QuantumDataLytica">
<meta property="og:description" content="Build data pipelines visually with reusable Quantum Machines. Connect your systems, automate routine reporting and see the steps. Request a demo.">
<meta property="og:url" content="https://www.quantumdatalytica.com/platform/workflow-designer/">
<meta name="twitter:card" content="summary_large_image">
```

## 2. Page build rules

- Use the supplied platform design system and existing shared navigation/footer.
- Use actual Workflow Designer product capture, not invented UI.
- **Always:** server-render all text (no client-only rendering of copy); exactly one H1; crawlable `<a href>` links; phone links `tel:+15127333085`; business name, address and phone identical to the footer and Google Business Profile.
- **Images:** WebP/AVIF, explicit width/height, descriptive alt text, lazy-load below the fold, hero image eager with fetchpriority=high.
- **Performance:** LCP < 2.5 s, CLS < 0.1, INP < 200 ms on mobile.

### Visual and interaction direction

- Reuse the supplied platform reference: paper and ink sections, Geist body text, Instrument Serif accents, Geist Mono labels, chapter numbers and pill buttons. Do not redesign the shared site shell for this page.
- Section order: hero; visual process explanation; four-step walkthrough; Quantum Machines; template examples; related capabilities; FAQs; final CTA.
- Hero asset: real Workflow Designer capture showing connected machines. Suggested alt text, only if the image matches: "Quantum Machines connected on the QuantumDataLytica Workflow Designer canvas."
- Walkthrough: show selecting a supported source, placing machines, connecting steps and viewing a run. Product must verify the actual interface actions before capture. Do not invent menus, shortcuts or controls.
- Supply an approved 1200×630 social preview and its public URL, then add og:image. No placeholder URL is included in the head tags.
- Provide visible breadcrumb links: Home → /; Platform → /platform/; Workflow Designer as the current page.
- Keep one H1. Content-file title and bracketed markers are editorial metadata, not page headings. All substantive section headings are H2; steps and FAQ questions are H3.
- Render all substantive copy and FAQ answers in the initial HTML. Keep FAQs keyboard accessible and respect reduced motion for any animation or video.
- Use the existing shared footer with info@quantumdatalytica.com and +1 (512) 733-3085. Add the Organization @id https://www.quantumdatalytica.com/#organization to the shared entity graph; this repairs the reference missing from the supplied homepage schema.
- Request a demo buttons link to /request-demo/; Browse templates buttons link to /templates/. Record CTA clicks with page_path, cta_label and cta_location using existing analytics conventions. A click is not a submitted lead.
- Before deployment, verify all destination routes and form journeys in the new build, mobile overflow, focus visibility, asset loading and FAQ/schema agreement. Performance figures above are targets, not measured results.

## 3. Structured data (JSON-LD)

Place each block in a `<script type="application/ld+json">` in the page `<head>`. If any FAQ or visible text changes, update the JSON-LD to match word for word.

### schema

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.quantumdatalytica.com/platform/workflow-designer/#webpage",
      "url": "https://www.quantumdatalytica.com/platform/workflow-designer/",
      "name": "Visual Data Pipeline Builder | QuantumDataLytica",
      "description": "Build data pipelines visually with reusable Quantum Machines. Connect your systems, automate routine reporting and see the steps. Request a demo.",
      "inLanguage": "en-US",
      "breadcrumb": {
        "@id": "https://www.quantumdatalytica.com/platform/workflow-designer/#breadcrumb"
      },
      "about": {
        "@id": "https://www.quantumdatalytica.com/platform/#software"
      },
      "publisher": {
        "@id": "https://www.quantumdatalytica.com/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.quantumdatalytica.com/platform/#software",
      "name": "QuantumDataLytica",
      "url": "https://www.quantumdatalytica.com/platform/",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "featureList": [
        "Visual Workflow Designer",
        "Reusable Quantum Machines",
        "Scheduling",
        "QuantumLoop",
        "Nested workflows",
        "Monitoring"
      ],
      "publisher": {
        "@id": "https://www.quantumdatalytica.com/#organization"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.quantumdatalytica.com/platform/workflow-designer/#breadcrumb",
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
          "name": "Platform",
          "item": "https://www.quantumdatalytica.com/platform/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Workflow Designer",
          "item": "https://www.quantumdatalytica.com/platform/workflow-designer/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.quantumdatalytica.com/platform/workflow-designer/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do I need to write code to build a workflow?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. You can build workflows visually by connecting ready-made Quantum Machines in Workflow Designer. Each machine performs a defined data task. If your process needs a capability outside those ready-made steps, developers can build a custom machine in Python and make it available to use in your workflow."
          }
        },
        {
          "@type": "Question",
          "name": "Can I start from a template?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The Templates Hub provides ready-to-run pipelines for common jobs. Choose a template, connect your systems and adapt it to your process. A template gives you a starting structure; the connections and data preparation still need to fit the information your team actually uses."
          }
        },
        {
          "@type": "Question",
          "name": "Can the workflow run automatically?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. QuantumDataLytica can run pipelines on a schedule, in response to an event or after another workflow finishes. You build the process in Workflow Designer and use the platform's scheduling capabilities to control when it runs. Monitoring shows the status of those runs."
          }
        },
        {
          "@type": "Question",
          "name": "What does Workflow Designer cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "QuantumDataLytica uses pay-as-you-go pricing based on the compute your pipelines use, with no upfront licence or minimum seat count. Review the pricing page for the commercial details, then use a demo to discuss the process you want to build and the usage it may involve."
          }
        }
      ]
    }
  ]
}
```

Validate after deploy with Google's Rich Results Test and validator.schema.org.
