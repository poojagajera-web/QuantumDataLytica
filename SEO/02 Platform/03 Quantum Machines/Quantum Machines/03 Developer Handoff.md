# Quantum Machines: Developer Handoff

**Content status:** Draft; independent QA pending.
**Route:** `/platform/quantum-machines/`
**Canonical:** https://www.quantumdatalytica.com/platform/quantum-machines/
**Title:** Reusable Data Microservices | QuantumDataLytica
**Meta description:** Quantum Machines are self-contained services that each perform a data task. See how QuantumDataLytica fits your process. Request a demo.
**Robots:** index, follow when page is complete and released.

## Build
- Use approved platform design system and shared navigation/footer.
- Render one H1 and all copy/FAQ text as HTML. Keep FAQ schema identical to visible answers.
- Render visible breadcrumbs: Home / Platform / Quantum Machines.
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
      "@id": "https://www.quantumdatalytica.com/platform/quantum-machines/#webpage",
      "url": "https://www.quantumdatalytica.com/platform/quantum-machines/",
      "name": "Reusable Data Microservices | QuantumDataLytica",
      "description": "Quantum Machines are self-contained services that each perform a data task. See how QuantumDataLytica fits your process. Request a demo.",
      "inLanguage": "en-US",
      "isPartOf": {
        "@id": "https://www.quantumdatalytica.com/#website"
      },
      "about": {
        "@id": "https://www.quantumdatalytica.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://www.quantumdatalytica.com/platform/quantum-machines/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.quantumdatalytica.com/platform/quantum-machines/#breadcrumb",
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
          "name": "Quantum Machines",
          "item": "https://www.quantumdatalytica.com/platform/quantum-machines/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.quantumdatalytica.com/platform/quantum-machines/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Are Quantum Machines the same as workflows?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A Quantum Machine is a reusable service for an individual data task, while a workflow connects tasks into a process. You can arrange machines in Workflow Designer and reuse a whole sequence through nested workflows. The distinction helps you choose what to build once and what to assemble for each job."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need Python to use a machine?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Ready-made Quantum Machines can be used through the visual Workflow Designer without writing code. Python is available to developers who need to build a custom machine for a specific task. Your demo can distinguish the ready-made steps from any development required by the process you bring."
          }
        },
        {
          "@type": "Question",
          "name": "What kinds of tasks can machines perform?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Quantum Machines can extract, transform, integrate, analyze or score data. The machines you need depend on the source information and the intended output. Start with a concrete process and review the required steps, rather than assuming every task has an existing ready-made machine that fits without changes."
          }
        }
      ]
    }
  ]
}
```

## Release status

Draft copy only. The new batch has not completed independent review because the account usage limit interrupted reviewers. Use the source copy and schema in this folder as the current version. Before publishing, clear the listed dependencies and complete editorial, route, asset, form and browser QA.
