# Integrations Directory: Developer Handoff

**Content status:** Needs input; independent QA pending.
**Route:** `/integrations/`
**Canonical:** https://www.quantumdatalytica.com/integrations/
**Title:** Data Pipeline Integrations | QuantumDataLytica
**Meta description:** Explore data pipeline integrations with QuantumDataLytica. Connect the steps to a repeatable process and review your requirements. Request a demo.
**Robots:** index, follow when page is complete and released.

## Build
- Use approved platform design system and shared navigation/footer.
- Render one H1 and all copy/FAQ text as HTML. Keep FAQ schema identical to visible answers.
- Render visible breadcrumbs: Home / Integrations.
- Use actual product imagery, with descriptive alt text. Do not invent product UI.
- Add schema.jsonld using the shared Organization id `https://www.quantumdatalytica.com/#organization`.
- Check keyboard interaction, reduced motion, mobile layout, forms and every internal link before release.

## Dependencies outside visible copy
Engineering-owned connector inventory with supported operations, authentication, status and documentation. Search/filter directory cannot launch with invented connector cards.

## Structured data
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.quantumdatalytica.com/integrations/#webpage",
      "url": "https://www.quantumdatalytica.com/integrations/",
      "name": "Data Pipeline Integrations | QuantumDataLytica",
      "description": "Explore data pipeline integrations with QuantumDataLytica. Connect the steps to a repeatable process and review your requirements. Request a demo.",
      "inLanguage": "en-US",
      "isPartOf": {
        "@id": "https://www.quantumdatalytica.com/#website"
      },
      "about": {
        "@id": "https://www.quantumdatalytica.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://www.quantumdatalytica.com/integrations/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.quantumdatalytica.com/integrations/#breadcrumb",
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
          "name": "Integrations",
          "item": "https://www.quantumdatalytica.com/integrations/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.quantumdatalytica.com/integrations/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does every system in a category have a connector?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A connection category does not establish support for every product within it. QuantumDataLytica supports databases, SaaS tools, cloud storage, files and supported APIs or webhooks. Bring the exact system and required data operation to a demo so the team can discuss the available path for your process."
          }
        },
        {
          "@type": "Question",
          "name": "What details help assess an integration?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bring the source and destination names, the information you want to move and the result your team needs. For an API connection, include the interface documentation. For a file process, include a representative structure without sensitive data. These details help establish the connection and preparation tasks required."
          }
        },
        {
          "@type": "Question",
          "name": "Can integrations be part of an automated workflow?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Connections can form part of QuantumDataLytica workflows built with reusable machines. Pipelines can run on a timetable, from events or after another workflow completes. Monitoring provides live status, failure and slow-run alerts, and run history so your team can review the process after setup."
          }
        }
      ]
    }
  ]
}
```

## Release status

Draft copy only. The new batch has not completed independent review because the account usage limit interrupted reviewers. Use the source copy and schema in this folder as the current version. Before publishing, clear the listed dependencies and complete editorial, route, asset, form and browser QA.
