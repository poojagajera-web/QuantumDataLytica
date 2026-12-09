// The Solutions hub and the six industry pages, generated from SEO/03 Solutions/<page>/02 Content.md
// and schema.jsonld (drafts: "Draft - independent QA pending" for the hub and Hospitality, "Draft -
// input and QA pending" for the rest, 14 October 2026). The words are the documents' own; each H2
// is split into two lines here (the second is the accent line, with a full stop added as on the
// other pages). Visible FAQ answers are the FAQPage schema's text (checked when generated).

export type SolutionSlug = "hub" | "hospitality" | "healthcare" | "retail" | "financial-services" | "education" | "manufacturing";

export type Solution = {
  slug: SolutionSlug;
  name: string;
  status: string;
  href: string;
  meta: { title: string; description: string };
  hero: { title: string; em: string; intro: string; highlights: readonly string[] };
  /** Four sections; links in the body are written [text](href). */
  sections: readonly { title: readonly [string, string]; body: readonly string[] }[];
  /** The "Explore …" list: the related pages. */
  related: { title: readonly [string, string]; intro: string; links: readonly { label: string; href: string; kind: string }[] };
  faqTitle: string;
  faq: readonly { question: string; answer: string }[];
  cta: { title: string; body: string };
  schema: Record<string, unknown>;
};

export const SOLUTIONS: Record<SolutionSlug, Solution> = {
  "hub": {
    "slug": "hub",
    "name": "Solutions",
    "status": "Draft - independent QA pending · 14 October 2026",
    "href": "/solutions/",
    "meta": {
      "title": "Data pipeline solutions by industry | QDL",
      "description": "Explore data pipeline solutions by industry with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo."
    },
    "hero": {
      "title": "Data pipeline solutions",
      "em": "by industry",
      "intro": "You need a data process that fits the decisions your team makes. Explore data pipeline solutions by industry, then choose one reporting or operational job to map in QuantumDataLytica.",
      "highlights": [
        "Hospitality",
        "Healthcare",
        "Retail",
        "Financial services",
        "Education",
        "Manufacturing"
      ]
    },
    "sections": [
      {
        "title": [
          "Start with the decision,",
          "then connect the data."
        ],
        "body": [
          "Choose the report, handoff or exception your team needs to act on. Work backward to its source systems, preparation rules and destination. QuantumDataLytica gives you a visual Workflow Designer, reusable Quantum Machines and scheduling to turn that defined process into a repeatable workflow."
        ]
      },
      {
        "title": [
          "Choose the",
          "business context."
        ],
        "body": [
          "Hospitality teams can explore rate intelligence and guest sentiment. Healthcare teams can start with clinical data preparation.",
          "Retail teams can map stock and sales reporting; financial services teams can define data preparation for risk review. Education and manufacturing pages outline reporting processes to assess with your team."
        ]
      },
      {
        "title": [
          "A platform result",
          "from hospitality."
        ],
        "body": [
          "Hotel Switchboard achieved 51% lower cloud costs across more than 500 properties after moving its data pipelines onto QuantumDataLytica. This is a customer result for the platform. It is not a forecast for another business, an individual feature or any proposed industry workflow."
        ]
      },
      {
        "title": [
          "Keep the operational",
          "rules visible."
        ],
        "body": [
          "Use the same discovery questions across industries: which sources are supported, what changes between runs, who checks the output and what happens when a run fails? The platform provides run history, live status and alerts. Your team still defines the meaning of the data and the action to take."
        ]
      }
    ],
    "related": {
      "title": [
        "Explore data pipeline",
        "solutions by industry."
      ],
      "intro": "Choose the related page that matches the process you want to assess. Each page explains its own scope so you can keep the business question separate from connection and deployment details.",
      "links": [
        {
          "label": "Hospitality",
          "href": "/solutions/hospitality/",
          "kind": "Industry"
        },
        {
          "label": "Healthcare",
          "href": "/solutions/healthcare/",
          "kind": "Industry"
        },
        {
          "label": "Retail & E-commerce",
          "href": "/solutions/retail/",
          "kind": "Industry"
        },
        {
          "label": "Financial Services",
          "href": "/solutions/financial-services/",
          "kind": "Industry"
        },
        {
          "label": "Education",
          "href": "/solutions/education/",
          "kind": "Industry"
        },
        {
          "label": "Manufacturing",
          "href": "/solutions/manufacturing/",
          "kind": "Industry"
        }
      ]
    },
    "faqTitle": "Questions about this workflow",
    "faq": [
      {
        "question": "How do we start with data pipeline solutions by industry?",
        "answer": "Start with one repeatable data job and a representative output. In a QuantumDataLytica demo, describe the sources, preparation rules and person who uses the result. Check the supported connections and define how your team will validate the output before expanding the workflow to a wider process."
      },
      {
        "question": "Do we need to write code?",
        "answer": "You can connect ready-made Quantum Machines visually in Workflow Designer without writing code. If the process needs a capability outside those blocks, a developer can build a custom machine in Python. The right approach depends on your source connections, preparation requirements and the output you need."
      },
      {
        "question": "Can the workflow run automatically?",
        "answer": "Yes. QuantumDataLytica can run workflows on a timetable, from an event or after another workflow finishes. The available source connection still determines how information enters the process. Agree the required cadence during setup, then use monitoring to follow execution status, failures and run history."
      }
    ],
    "cta": {
      "title": "Map one useful data job",
      "body": "Bring your source systems and desired output to a 30-minute demo. Discuss how the process could work with QuantumDataLytica."
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.quantumdatalytica.com/solutions/#webpage",
          "url": "https://www.quantumdatalytica.com/solutions/",
          "name": "Data pipeline solutions by industry | QDL",
          "description": "Explore data pipeline solutions by industry with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
          "inLanguage": "en-US",
          "isPartOf": {
            "@id": "https://www.quantumdatalytica.com/#website"
          },
          "about": {
            "@id": "https://www.quantumdatalytica.com/#organization"
          },
          "breadcrumb": {
            "@id": "https://www.quantumdatalytica.com/solutions/#breadcrumb"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.quantumdatalytica.com/solutions/#breadcrumb",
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
              "name": "Solutions Hub",
              "item": "https://www.quantumdatalytica.com/solutions/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.quantumdatalytica.com/solutions/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How do we start with data pipeline solutions by industry?",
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
  },
  "hospitality": {
    "slug": "hospitality",
    "name": "Hospitality",
    "status": "Draft - independent QA pending · 14 October 2026",
    "href": "/solutions/hospitality/",
    "meta": {
      "title": "Hotel data automation | QDL",
      "description": "Explore hotel data automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo."
    },
    "hero": {
      "title": "Hotel",
      "em": "data automation",
      "intro": "Hotel data automation helps your team stop rebuilding the same information by hand. Use QuantumDataLytica to connect supported sources, prepare data and repeat the steps behind rate and guest-review work.",
      "highlights": [
        "Rate intelligence",
        "Guest sentiment",
        "Portfolio reporting"
      ]
    },
    "sections": [
      {
        "title": [
          "Start with rates",
          "or guest feedback."
        ],
        "body": [
          "Hotel Rate Intelligence and Hotel Sentiment Analysis are ready-to-run starting points. The first tracks competitor rates; the second scores guest reviews and helps identify trends. Choose the job closest to your current process, then check its source coverage and output with your team."
        ]
      },
      {
        "title": [
          "See the evidence in",
          "its proper context."
        ],
        "body": [
          "Hotel Switchboard achieved 51% lower cloud costs across more than 500 properties after moving its data pipelines onto QuantumDataLytica. That result belongs to the wider platform migration. It does not establish the savings from a rate-shopping template, sentiment analysis or a new hotel deployment."
        ]
      },
      {
        "title": [
          "Repeat the process",
          "across your portfolio."
        ],
        "body": [
          "QuantumLoop repeats workflow steps across records, files or locations. A portfolio workflow could use that capability to prepare comparable information for several properties, subject to the available sources and agreed rules. Use scheduling to control when the process runs and monitoring to follow its progress."
        ]
      },
      {
        "title": [
          "Choose a bounded",
          "first hotel workflow."
        ],
        "body": [
          "Bring a sample source, the report your team currently builds and the decision it supports. Agree how properties, dates and other fields should be matched before running a wider process. PMS connections, occupancy models and specific booking channels need a compatibility review; they are not assumed from the industry label."
        ]
      }
    ],
    "related": {
      "title": [
        "Explore hotel",
        "data automation."
      ],
      "intro": "Choose the related page that matches the process you want to assess. Each page explains its own scope so you can keep the business question separate from connection and deployment details.",
      "links": [
        {
          "label": "Hotel Rate Intelligence",
          "href": "/templates/hotel-rate-intelligence/",
          "kind": "Template"
        },
        {
          "label": "Hotel Sentiment Analysis",
          "href": "/templates/hotel-sentiment-analysis/",
          "kind": "Template"
        },
        {
          "label": "Hotel Switchboard",
          "href": "/case-studies/hotel-switchboard/",
          "kind": "Case study"
        },
        {
          "label": "QuantumLoop",
          "href": "/platform/quantumloop/",
          "kind": "Platform"
        }
      ]
    },
    "faqTitle": "Questions about this workflow",
    "faq": [
      {
        "question": "How do we start with hotel data automation?",
        "answer": "Start with one repeatable data job and a representative output. In a QuantumDataLytica demo, describe the sources, preparation rules and person who uses the result. Check the supported connections and define how your team will validate the output before expanding the workflow to a wider process."
      },
      {
        "question": "Do we need to write code?",
        "answer": "You can connect ready-made Quantum Machines visually in Workflow Designer without writing code. If the process needs a capability outside those blocks, a developer can build a custom machine in Python. The right approach depends on your source connections, preparation requirements and the output you need."
      },
      {
        "question": "Can the workflow run automatically?",
        "answer": "Yes. QuantumDataLytica can run workflows on a timetable, from an event or after another workflow finishes. The available source connection still determines how information enters the process. Agree the required cadence during setup, then use monitoring to follow execution status, failures and run history."
      }
    ],
    "cta": {
      "title": "Map one useful data job",
      "body": "Bring your source systems and desired output to a 30-minute demo. Discuss how the process could work with QuantumDataLytica."
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.quantumdatalytica.com/solutions/hospitality/#webpage",
          "url": "https://www.quantumdatalytica.com/solutions/hospitality/",
          "name": "Hotel data automation | QDL",
          "description": "Explore hotel data automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
          "inLanguage": "en-US",
          "isPartOf": {
            "@id": "https://www.quantumdatalytica.com/#website"
          },
          "about": {
            "@id": "https://www.quantumdatalytica.com/#organization"
          },
          "breadcrumb": {
            "@id": "https://www.quantumdatalytica.com/solutions/hospitality/#breadcrumb"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.quantumdatalytica.com/solutions/hospitality/#breadcrumb",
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
              "name": "Hospitality",
              "item": "https://www.quantumdatalytica.com/solutions/hospitality/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.quantumdatalytica.com/solutions/hospitality/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How do we start with hotel data automation?",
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
  },
  "healthcare": {
    "slug": "healthcare",
    "name": "Healthcare",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/solutions/healthcare/",
    "meta": {
      "title": "Healthcare data pipeline | QDL",
      "description": "Explore healthcare data pipeline with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo."
    },
    "hero": {
      "title": "Healthcare",
      "em": "data pipeline",
      "intro": "A healthcare data pipeline brings a defined preparation process into view. QuantumDataLytica offers a Clinical Data Pipeline template and reusable data-processing steps so your team can assess how trial information reaches review.",
      "highlights": [
        "Clinical data preparation",
        "Inspectable handoffs",
        "Platform controls"
      ]
    },
    "sections": [
      {
        "title": [
          "Start with the",
          "Clinical Data Pipeline."
        ],
        "body": [
          "The approved template brings trial data together and prepares it for review. Use it as a starting structure for the data job you need to perform. Confirm the actual source formats, cleaning rules and destination before treating it as a match for your study or laboratory process."
        ]
      },
      {
        "title": [
          "Keep data preparation separate",
          "from clinical judgment."
        ],
        "body": [
          "A workflow can extract, transform and combine information through Quantum Machines. Your qualified reviewers define acceptable data and interpret its meaning. A prepared dataset is an input to review; this page does not promise clinical decisions, treatment recommendations or automated validation of a study."
        ]
      },
      {
        "title": [
          "Review controls against",
          "your requirements."
        ],
        "body": [
          "QuantumDataLytica has encryption in transit and at rest, role-based access controls and audit trails. Assess these controls alongside your access, retention, contractual and deployment requirements before using sensitive information. No certification or regulatory approval is implied by those platform capabilities."
        ]
      },
      {
        "title": [
          "Make the handoff",
          "inspectable."
        ],
        "body": [
          "Define who owns each source, which transformations are allowed and who receives the output. Build the sequence visually and use run history to investigate execution.",
          "Patient-record connections, EHR coverage and study-specific validation need separate confirmation. A demo can use a representative, non-sensitive sample to explain the intended process."
        ]
      }
    ],
    "related": {
      "title": [
        "Explore healthcare",
        "data pipeline."
      ],
      "intro": "Choose the related page that matches the process you want to assess. Each page explains its own scope so you can keep the business question separate from connection and deployment details.",
      "links": [
        {
          "label": "Clinical Data Pipeline",
          "href": "/templates/clinical-data-pipeline/",
          "kind": "Template"
        },
        {
          "label": "Security & Compliance",
          "href": "/platform/security/",
          "kind": "Platform"
        },
        {
          "label": "Workflow Designer",
          "href": "/platform/workflow-designer/",
          "kind": "Platform"
        }
      ]
    },
    "faqTitle": "Questions about this workflow",
    "faq": [
      {
        "question": "How do we start with healthcare data pipeline?",
        "answer": "Start with one repeatable data job and a representative output. In a QuantumDataLytica demo, describe the sources, preparation rules and person who uses the result. Check the supported connections and define how your team will validate the output before expanding the workflow to a wider process."
      },
      {
        "question": "Do we need to write code?",
        "answer": "You can connect ready-made Quantum Machines visually in Workflow Designer without writing code. If the process needs a capability outside those blocks, a developer can build a custom machine in Python. The right approach depends on your source connections, preparation requirements and the output you need."
      },
      {
        "question": "Can the workflow run automatically?",
        "answer": "Yes. QuantumDataLytica can run workflows on a timetable, from an event or after another workflow finishes. The available source connection still determines how information enters the process. Agree the required cadence during setup, then use monitoring to follow execution status, failures and run history."
      }
    ],
    "cta": {
      "title": "Map one useful data job",
      "body": "Bring your source systems and desired output to a 30-minute demo. Discuss how the process could work with QuantumDataLytica."
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.quantumdatalytica.com/solutions/healthcare/#webpage",
          "url": "https://www.quantumdatalytica.com/solutions/healthcare/",
          "name": "Healthcare data pipeline | QDL",
          "description": "Explore healthcare data pipeline with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
          "inLanguage": "en-US",
          "isPartOf": {
            "@id": "https://www.quantumdatalytica.com/#website"
          },
          "about": {
            "@id": "https://www.quantumdatalytica.com/#organization"
          },
          "breadcrumb": {
            "@id": "https://www.quantumdatalytica.com/solutions/healthcare/#breadcrumb"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.quantumdatalytica.com/solutions/healthcare/#breadcrumb",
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
              "name": "Healthcare",
              "item": "https://www.quantumdatalytica.com/solutions/healthcare/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.quantumdatalytica.com/solutions/healthcare/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How do we start with healthcare data pipeline?",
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
  },
  "retail": {
    "slug": "retail",
    "name": "Retail & E-commerce",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/solutions/retail/",
    "meta": {
      "title": "Retail data automation | QDL",
      "description": "Explore retail data automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo."
    },
    "hero": {
      "title": "Retail",
      "em": "data automation",
      "intro": "Retail data automation starts with a reliable definition of the information your team needs. Map a stock or sales reporting process in QuantumDataLytica and assess the supported connections before expanding it across channels.",
      "highlights": [
        "Stock reporting",
        "Sales reporting",
        "Matching rules"
      ]
    },
    "sections": [
      {
        "title": [
          "Choose one stock",
          "question to answer."
        ],
        "body": [
          "A useful starting point is the information behind a stock review: which locations hold an item, when each source was updated and how products are identified. An illustrative workflow could collect supported exports, align identifiers and prepare a comparison for your operations team."
        ]
      },
      {
        "title": [
          "Keep matching",
          "rules visible."
        ],
        "body": [
          "Your team decides how items, locations and dates should match. Quantum Machines provide extraction and transformation steps, while Workflow Designer shows how those steps connect. Check the treatment of missing values and conflicting records using representative data before relying on the output for replenishment."
        ]
      },
      {
        "title": [
          "Set a cadence your",
          "sources can support."
        ],
        "body": [
          "The platform can run workflows on a timetable, from events or after another workflow. The right cadence depends on your systems and available connections. Real-time inventory updates and write-back to commerce platforms require specific confirmation; they are not promised by this capability example."
        ]
      },
      {
        "title": [
          "Expand after the",
          "first output is useful."
        ],
        "body": [
          "Start with one destination and a small group of sources. Once the result answers the agreed question, assess whether to repeat the process across files or locations with QuantumLoop. Monitoring shows execution status and failures, helping your team distinguish a source-data problem from a failed run."
        ]
      }
    ],
    "related": {
      "title": [
        "Explore retail",
        "data automation."
      ],
      "intro": "Choose the related page that matches the process you want to assess. Each page explains its own scope so you can keep the business question separate from connection and deployment details.",
      "links": [
        {
          "label": "Retail Inventory Sync",
          "href": "/templates/retail-inventory-sync/",
          "kind": "Template"
        },
        {
          "label": "Data Integration",
          "href": "/platform/data-integration/",
          "kind": "Platform"
        },
        {
          "label": "Real-Time Monitoring",
          "href": "/platform/monitoring/",
          "kind": "Platform"
        }
      ]
    },
    "faqTitle": "Questions about this workflow",
    "faq": [
      {
        "question": "How do we start with retail data automation?",
        "answer": "Start with one repeatable data job and a representative output. In a QuantumDataLytica demo, describe the sources, preparation rules and person who uses the result. Check the supported connections and define how your team will validate the output before expanding the workflow to a wider process."
      },
      {
        "question": "Do we need to write code?",
        "answer": "You can connect ready-made Quantum Machines visually in Workflow Designer without writing code. If the process needs a capability outside those blocks, a developer can build a custom machine in Python. The right approach depends on your source connections, preparation requirements and the output you need."
      },
      {
        "question": "Can the workflow run automatically?",
        "answer": "Yes. QuantumDataLytica can run workflows on a timetable, from an event or after another workflow finishes. The available source connection still determines how information enters the process. Agree the required cadence during setup, then use monitoring to follow execution status, failures and run history."
      }
    ],
    "cta": {
      "title": "Map one useful data job",
      "body": "Bring your source systems and desired output to a 30-minute demo. Discuss how the process could work with QuantumDataLytica."
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.quantumdatalytica.com/solutions/retail/#webpage",
          "url": "https://www.quantumdatalytica.com/solutions/retail/",
          "name": "Retail data automation | QDL",
          "description": "Explore retail data automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
          "inLanguage": "en-US",
          "isPartOf": {
            "@id": "https://www.quantumdatalytica.com/#website"
          },
          "about": {
            "@id": "https://www.quantumdatalytica.com/#organization"
          },
          "breadcrumb": {
            "@id": "https://www.quantumdatalytica.com/solutions/retail/#breadcrumb"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.quantumdatalytica.com/solutions/retail/#breadcrumb",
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
              "name": "Retail & E-commerce",
              "item": "https://www.quantumdatalytica.com/solutions/retail/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.quantumdatalytica.com/solutions/retail/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How do we start with retail data automation?",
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
  },
  "financial-services": {
    "slug": "financial-services",
    "name": "Financial Services",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/solutions/financial-services/",
    "meta": {
      "title": "Financial data pipeline automation | QDL",
      "description": "Explore financial data pipeline automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo."
    },
    "hero": {
      "title": "Financial data",
      "em": "pipeline automation",
      "intro": "Financial data pipeline automation can support a defined information-preparation process. Explore how QuantumDataLytica could collect supported sources, apply your rules and deliver data for review without making decisions on your behalf.",
      "highlights": [
        "Review preparation",
        "Defined transformations",
        "Run evidence"
      ]
    },
    "sections": [
      {
        "title": [
          "Define the signal before",
          "building the workflow."
        ],
        "body": [
          "Begin with a specific review question and the fields needed to answer it. An illustrative process could bring selected source files together, standardize dates and prepare records for an analyst. The criteria for exceptions, escalation and approval remain decisions for your business."
        ]
      },
      {
        "title": [
          "Give each transformation",
          "a defined purpose."
        ],
        "body": [
          "Reusable Quantum Machines can extract, transform, integrate, analyze or score data. Connect the approved steps in Workflow Designer and document what each one contributes. A score is only as useful as its agreed meaning; this page does not claim an installed fraud model or validated risk methodology."
        ]
      },
      {
        "title": [
          "Check controls before",
          "handling sensitive information."
        ],
        "body": [
          "Encryption, role-based access controls and audit trails are confirmed platform capabilities. Your security and compliance reviewers should assess their fit for the proposed process, including permissions and data handling. No financial regulatory approval, audit outcome or compliance guarantee is claimed."
        ]
      },
      {
        "title": [
          "Use run evidence to",
          "investigate data delivery."
        ],
        "body": [
          "Scheduling defines when a workflow runs; monitoring shows live status, failures and run history. Agree how your team will respond to a missed run or unexpected output. Automated trading, payment execution and fraud prevention outcomes are outside this example; the proposed job is preparation for human review."
        ]
      }
    ],
    "related": {
      "title": [
        "Explore financial data",
        "pipeline automation."
      ],
      "intro": "Choose the related page that matches the process you want to assess. Each page explains its own scope so you can keep the business question separate from connection and deployment details.",
      "links": [
        {
          "label": "Financial Risk Monitoring",
          "href": "/templates/financial-risk-monitoring/",
          "kind": "Template"
        },
        {
          "label": "Security & Compliance",
          "href": "/platform/security/",
          "kind": "Platform"
        },
        {
          "label": "Real-Time Monitoring",
          "href": "/platform/monitoring/",
          "kind": "Platform"
        }
      ]
    },
    "faqTitle": "Questions about this workflow",
    "faq": [
      {
        "question": "How do we start with financial data pipeline automation?",
        "answer": "Start with one repeatable data job and a representative output. In a QuantumDataLytica demo, describe the sources, preparation rules and person who uses the result. Check the supported connections and define how your team will validate the output before expanding the workflow to a wider process."
      },
      {
        "question": "Do we need to write code?",
        "answer": "You can connect ready-made Quantum Machines visually in Workflow Designer without writing code. If the process needs a capability outside those blocks, a developer can build a custom machine in Python. The right approach depends on your source connections, preparation requirements and the output you need."
      },
      {
        "question": "Can the workflow run automatically?",
        "answer": "Yes. QuantumDataLytica can run workflows on a timetable, from an event or after another workflow finishes. The available source connection still determines how information enters the process. Agree the required cadence during setup, then use monitoring to follow execution status, failures and run history."
      }
    ],
    "cta": {
      "title": "Map one useful data job",
      "body": "Bring your source systems and desired output to a 30-minute demo. Discuss how the process could work with QuantumDataLytica."
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.quantumdatalytica.com/solutions/financial-services/#webpage",
          "url": "https://www.quantumdatalytica.com/solutions/financial-services/",
          "name": "Financial data pipeline automation | QDL",
          "description": "Explore financial data pipeline automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
          "inLanguage": "en-US",
          "isPartOf": {
            "@id": "https://www.quantumdatalytica.com/#website"
          },
          "about": {
            "@id": "https://www.quantumdatalytica.com/#organization"
          },
          "breadcrumb": {
            "@id": "https://www.quantumdatalytica.com/solutions/financial-services/#breadcrumb"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.quantumdatalytica.com/solutions/financial-services/#breadcrumb",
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
              "name": "Financial Services",
              "item": "https://www.quantumdatalytica.com/solutions/financial-services/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.quantumdatalytica.com/solutions/financial-services/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How do we start with financial data pipeline automation?",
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
  },
  "education": {
    "slug": "education",
    "name": "Education",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/solutions/education/",
    "meta": {
      "title": "Education data automation | QDL",
      "description": "Explore education data automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo."
    },
    "hero": {
      "title": "Education",
      "em": "data automation",
      "intro": "Education data automation can give your team a repeatable way to prepare operational reports. Assess how QuantumDataLytica could combine supported sources and apply agreed rules while keeping interpretation with the people responsible for students and programs.",
      "highlights": [
        "Operational reports",
        "Agreed record rules",
        "Approved handling"
      ]
    },
    "sections": [
      {
        "title": [
          "Choose an operational",
          "report your team understands."
        ],
        "body": [
          "Start with a familiar process, such as preparing attendance or program participation data from supported files. Define the audience, reporting period and required fields. These are workflow examples to assess, not claims of installed student-information-system connections or proven education deployments."
        ]
      },
      {
        "title": [
          "Agree how records",
          "should fit together."
        ],
        "body": [
          "Your team needs consistent identifiers and clear rules for missing or conflicting records. Quantum Machines can provide extraction and transformation steps, and the visual canvas shows their order. Test the output against a known sample before using it in an operational reporting routine."
        ]
      },
      {
        "title": [
          "Keep sensitive data",
          "within an approved process."
        ],
        "body": [
          "Role-based access controls, encryption and audit trails are available at the platform level. Your institution must assess the proposed handling of student information against its own requirements. Do not include identifiable student records in an initial demo request; describe the process or use non-sensitive examples."
        ]
      },
      {
        "title": [
          "Repeat useful preparation,",
          "then review the result."
        ],
        "body": [
          "Scheduling can run the workflow at the chosen cadence, while monitoring shows execution status and history. Your staff still interpret the report and decide what action is appropriate. This page does not promise personalized learning models, student predictions or improvements in educational outcomes."
        ]
      }
    ],
    "related": {
      "title": [
        "Explore education",
        "data automation."
      ],
      "intro": "Choose the related page that matches the process you want to assess. Each page explains its own scope so you can keep the business question separate from connection and deployment details.",
      "links": [
        {
          "label": "Data Integration",
          "href": "/platform/data-integration/",
          "kind": "Platform"
        },
        {
          "label": "Scheduling & Automation",
          "href": "/platform/scheduling/",
          "kind": "Platform"
        },
        {
          "label": "Security & Compliance",
          "href": "/platform/security/",
          "kind": "Platform"
        }
      ]
    },
    "faqTitle": "Questions about this workflow",
    "faq": [
      {
        "question": "How do we start with education data automation?",
        "answer": "Start with one repeatable data job and a representative output. In a QuantumDataLytica demo, describe the sources, preparation rules and person who uses the result. Check the supported connections and define how your team will validate the output before expanding the workflow to a wider process."
      },
      {
        "question": "Do we need to write code?",
        "answer": "You can connect ready-made Quantum Machines visually in Workflow Designer without writing code. If the process needs a capability outside those blocks, a developer can build a custom machine in Python. The right approach depends on your source connections, preparation requirements and the output you need."
      },
      {
        "question": "Can the workflow run automatically?",
        "answer": "Yes. QuantumDataLytica can run workflows on a timetable, from an event or after another workflow finishes. The available source connection still determines how information enters the process. Agree the required cadence during setup, then use monitoring to follow execution status, failures and run history."
      }
    ],
    "cta": {
      "title": "Map one useful data job",
      "body": "Bring your source systems and desired output to a 30-minute demo. Discuss how the process could work with QuantumDataLytica."
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.quantumdatalytica.com/solutions/education/#webpage",
          "url": "https://www.quantumdatalytica.com/solutions/education/",
          "name": "Education data automation | QDL",
          "description": "Explore education data automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
          "inLanguage": "en-US",
          "isPartOf": {
            "@id": "https://www.quantumdatalytica.com/#website"
          },
          "about": {
            "@id": "https://www.quantumdatalytica.com/#organization"
          },
          "breadcrumb": {
            "@id": "https://www.quantumdatalytica.com/solutions/education/#breadcrumb"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.quantumdatalytica.com/solutions/education/#breadcrumb",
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
              "name": "Education",
              "item": "https://www.quantumdatalytica.com/solutions/education/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.quantumdatalytica.com/solutions/education/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How do we start with education data automation?",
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
  },
  "manufacturing": {
    "slug": "manufacturing",
    "name": "Manufacturing",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/solutions/manufacturing/",
    "meta": {
      "title": "Manufacturing data pipeline | QDL",
      "description": "Explore manufacturing data pipeline with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo."
    },
    "hero": {
      "title": "Manufacturing",
      "em": "data pipeline",
      "intro": "A manufacturing data pipeline can prepare information for a defined operational review. Assess how QuantumDataLytica could connect supported production, quality or supply-chain data and make the preparation steps repeatable.",
      "highlights": [
        "Production reporting",
        "Repeat across sites",
        "Execution evidence"
      ]
    },
    "sections": [
      {
        "title": [
          "Start with a",
          "production-reporting handoff."
        ],
        "body": [
          "Choose a report that already has an owner and a clear purpose. An illustrative workflow could collect supported production exports, align site and period fields and prepare a dataset for review. Confirm the source connections before planning around any particular equipment or factory system."
        ]
      },
      {
        "title": [
          "Show how the data",
          "reaches the report."
        ],
        "body": [
          "Workflow Designer displays the sequence of reusable Quantum Machines. Use extraction, integration and transformation steps to represent the actual preparation rules. Your team defines units, identifiers and exception treatment so the output can be checked against the source records."
        ]
      },
      {
        "title": [
          "Repeat shared",
          "steps across sites."
        ],
        "body": [
          "QuantumLoop can repeat steps across records, files or locations. Nested workflows allow a defined sequence to be reused within another process. These features can support a consistent preparation approach, subject to the sources and requirements at each site; they do not establish identical data quality across plants."
        ]
      },
      {
        "title": [
          "Treat monitoring as",
          "execution evidence."
        ],
        "body": [
          "Monitoring shows workflow status, alerts and run history. It helps the data owner investigate a failed or slow run.",
          "It is not a claim of machinery monitoring, predictive maintenance or safety control. Begin with reporting preparation, validate the result and agree responsibility before extending the workflow."
        ]
      }
    ],
    "related": {
      "title": [
        "Explore manufacturing",
        "data pipeline."
      ],
      "intro": "Choose the related page that matches the process you want to assess. Each page explains its own scope so you can keep the business question separate from connection and deployment details.",
      "links": [
        {
          "label": "QuantumLoop",
          "href": "/platform/quantumloop/",
          "kind": "Platform"
        },
        {
          "label": "Nested Workflows",
          "href": "/platform/nested-workflows/",
          "kind": "Platform"
        },
        {
          "label": "Real-Time Monitoring",
          "href": "/platform/monitoring/",
          "kind": "Platform"
        }
      ]
    },
    "faqTitle": "Questions about this workflow",
    "faq": [
      {
        "question": "How do we start with manufacturing data pipeline?",
        "answer": "Start with one repeatable data job and a representative output. In a QuantumDataLytica demo, describe the sources, preparation rules and person who uses the result. Check the supported connections and define how your team will validate the output before expanding the workflow to a wider process."
      },
      {
        "question": "Do we need to write code?",
        "answer": "You can connect ready-made Quantum Machines visually in Workflow Designer without writing code. If the process needs a capability outside those blocks, a developer can build a custom machine in Python. The right approach depends on your source connections, preparation requirements and the output you need."
      },
      {
        "question": "Can the workflow run automatically?",
        "answer": "Yes. QuantumDataLytica can run workflows on a timetable, from an event or after another workflow finishes. The available source connection still determines how information enters the process. Agree the required cadence during setup, then use monitoring to follow execution status, failures and run history."
      }
    ],
    "cta": {
      "title": "Map one useful data job",
      "body": "Bring your source systems and desired output to a 30-minute demo. Discuss how the process could work with QuantumDataLytica."
    },
    "schema": {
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
  }
};

/** The six industry pages, in the menu's order. */
export const INDUSTRY_SLUGS = ["hospitality", "healthcare", "retail", "financial-services", "manufacturing", "education"] as const satisfies readonly SolutionSlug[];
