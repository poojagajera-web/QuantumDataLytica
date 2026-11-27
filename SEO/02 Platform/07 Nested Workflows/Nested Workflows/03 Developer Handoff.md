# Nested Workflows: Developer Handoff

**Content status:** Draft; independent QA pending.
**Route:** `/platform/nested-workflows/`
**Canonical:** https://www.quantumdatalytica.com/platform/nested-workflows/
**Title:** Nested Data Workflows | QuantumDataLytica
**Meta description:** Use an existing workflow inside another workflow instead of rebuilding its sequence. See how QuantumDataLytica fits your process. Request a demo.
**Robots:** index, follow when page is complete and released.

## Build
- Use approved platform design system and shared navigation/footer.
- Render one H1 and all copy/FAQ text as HTML. Keep FAQ schema identical to visible answers.
- Render visible breadcrumbs: Home / Platform / Nested Workflows.
- Use actual product imagery, with descriptive alt text. Do not invent product UI.
- Add schema.jsonld using the shared Organization id `https://www.quantumdatalytica.com/#organization`.
- Check keyboard interaction, reduced motion, mobile layout, forms and every internal link before release.

## Dependencies outside visible copy
Actual product screenshot and engineering review of the demonstrated workflow.

## Structured data
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.quantumdatalytica.com/platform/nested-workflows/#webpage",
      "url": "https://www.quantumdatalytica.com/platform/nested-workflows/",
      "name": "Nested Data Workflows | QuantumDataLytica",
      "description": "Use an existing workflow inside another workflow instead of rebuilding its sequence. See how QuantumDataLytica fits your process. Request a demo.",
      "inLanguage": "en-US",
      "isPartOf": {
        "@id": "https://www.quantumdatalytica.com/#website"
      },
      "about": {
        "@id": "https://www.quantumdatalytica.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://www.quantumdatalytica.com/platform/nested-workflows/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.quantumdatalytica.com/platform/nested-workflows/#breadcrumb",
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
          "name": "Nested Workflows",
          "item": "https://www.quantumdatalytica.com/platform/nested-workflows/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.quantumdatalytica.com/platform/nested-workflows/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What are nested data workflows?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nested data workflows use a workflow inside another workflow. In QuantumDataLytica, this lets you reuse a sequence as part of a larger process. Define the smaller workflow around a clear task and output so your team can understand what the larger pipeline depends on without rebuilding that sequence each time."
          }
        },
        {
          "@type": "Question",
          "name": "How is nesting different from QuantumLoop?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nesting reuses a workflow within another workflow, while QuantumLoop repeats steps across records, files or locations. They solve different design questions. Start by deciding whether you need a reusable sequence, repeated work across items or both, then review the specific structure in your QuantumDataLytica demo."
          }
        },
        {
          "@type": "Question",
          "name": "Do nested workflows replace Quantum Machines?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Quantum Machines remain the individual services that perform data tasks such as extraction or transformation. A nested workflow brings a sequence into another workflow. Think about the task you want to reuse: an individual machine may be enough, while a repeated multi-step process may suit a nested workflow."
          }
        }
      ]
    }
  ]
}
```

## Release status

Draft copy only. The new batch has not completed independent review because the account usage limit interrupted reviewers. Use the source copy and schema in this folder as the current version. Before publishing, clear the listed dependencies and complete editorial, route, asset, form and browser QA.
