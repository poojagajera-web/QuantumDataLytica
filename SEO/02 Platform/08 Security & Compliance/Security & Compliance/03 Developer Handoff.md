# Security & Compliance: Developer Handoff

**Content status:** Draft; independent QA pending.
**Route:** `/platform/security/`
**Canonical:** https://www.quantumdatalytica.com/platform/security/
**Title:** Data Pipeline Security Compliance | QuantumDataLytica
**Meta description:** Explore data pipeline security compliance with QuantumDataLytica. Connect the steps to a repeatable process and review your requirements. Request a demo.
**Robots:** index, follow when page is complete and released.

## Build
- Use approved platform design system and shared navigation/footer.
- Render one H1 and all copy/FAQ text as HTML. Keep FAQ schema identical to visible answers.
- Render visible breadcrumbs: Home / Platform / Security & Compliance.
- Use actual product imagery, with descriptive alt text. Do not invent product UI.
- Add schema.jsonld using the shared Organization id `https://www.quantumdatalytica.com/#organization`.
- Check keyboard interaction, reduced motion, mobile layout, forms and every internal link before release.

## Dependencies outside visible copy
Security evidence review: audit scope/retention, role matrix, encryption implementation, hosting/data residency and agreements. No certification badges or compliance guarantees approved.

## Structured data
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.quantumdatalytica.com/platform/security/#webpage",
      "url": "https://www.quantumdatalytica.com/platform/security/",
      "name": "Data Pipeline Security Compliance | QuantumDataLytica",
      "description": "Explore data pipeline security compliance with QuantumDataLytica. Connect the steps to a repeatable process and review your requirements. Request a demo.",
      "inLanguage": "en-US",
      "isPartOf": {
        "@id": "https://www.quantumdatalytica.com/#website"
      },
      "about": {
        "@id": "https://www.quantumdatalytica.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://www.quantumdatalytica.com/platform/security/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.quantumdatalytica.com/platform/security/#breadcrumb",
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
          "name": "Security & Compliance",
          "item": "https://www.quantumdatalytica.com/platform/security/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.quantumdatalytica.com/platform/security/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What security controls does QDL provide?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "QuantumDataLytica provides encryption in transit and at rest, role-based access controls and audit trails. These are confirmed product controls, not a substitute for reviewing your own requirements. Discuss the source systems, data categories and intended workflow with the team so the security review covers the complete process."
          }
        },
        {
          "@type": "Question",
          "name": "Can role-based access support different responsibilities?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. QuantumDataLytica provides role-based access controls. Start by defining who will build, operate and review the workflow, then discuss the permissions needed for those responsibilities. Your security review should assess the available role model against your organization’s requirements before you decide how to use the platform."
          }
        },
        {
          "@type": "Question",
          "name": "What should I bring to a security discussion?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bring the intended data flow, the systems involved, your access requirements and any security questionnaire your organization uses. Those details make the discussion specific to your process. Ask for supporting evidence for your requirements and assess the proposed configuration before moving sensitive information into a new workflow."
          }
        }
      ]
    }
  ]
}
```

## Release status

Draft copy only. The new batch has not completed independent review because the account usage limit interrupted reviewers. Use the source copy and schema in this folder as the current version. Before publishing, clear the listed dependencies and complete editorial, route, asset, form and browser QA.
