// The seven platform feature pages, generated from SEO/02 Platform/<page>/02 Content.md and
// schema.jsonld (status: "Draft - input and QA pending · 14 October 2026"). The words are the
// documents' own; each H2 is split into two lines here (the second is the accent line, with a full
// stop added as on the other pages). Visible FAQ answers are the FAQPage schema's text.

export type FeatureSlug = "data-integration" | "quantum-machines" | "quantumloop" | "monitoring" | "scheduling" | "nested-workflows" | "security";

export type Feature = {
  slug: FeatureSlug;
  name: string;
  status: string;
  href: string;
  meta: { title: string; description: string };
  hero: { title: string; em: string; intro: string; highlights: readonly string[] };
  /** Five sections; links in the body are written [text](href). */
  sections: readonly { title: readonly [string, string]; body: readonly string[] }[];
  faqTitle: string;
  faq: readonly { question: string; answer: string }[];
  cta: { title: string; body: string };
  schema: Record<string, unknown>;
};

export const FEATURES: Record<FeatureSlug, Feature> = {
  "data-integration": {
    "slug": "data-integration",
    "name": "Data Integration",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/platform/data-integration/",
    "meta": {
      "title": "Data Integration Platform | QuantumDataLytica",
      "description": "Bring data from databases, business apps, cloud storage and files into a repeatable process. See how QuantumDataLytica fits your process. Request a demo."
    },
    "hero": {
      "title": "A data integration platform",
      "em": "for connected reporting",
      "intro": "Bring data from databases, business apps, cloud storage and files into a repeatable process. QuantumDataLytica helps operations and data teams connect the systems they already use, then prepare the information for its next job.",
      "highlights": [
        "Databases",
        "Business apps",
        "Cloud storage",
        "Files"
      ]
    },
    "sections": [
      {
        "title": [
          "Connect the source",
          "to the decision."
        ],
        "body": [
          "Data integration starts with the information your team needs to use. A report may depend on records in a business app, transactions in a database and an export stored elsewhere. Map those sources to the destination before building the pipeline, so each connection serves a clear purpose."
        ]
      },
      {
        "title": [
          "How the data integration",
          "platform fits together."
        ],
        "body": [
          "Use Workflow Designer to connect ready-made Quantum Machines into a visible sequence. Machines can extract, transform and integrate data, letting you see where information enters, which preparation steps it passes through and where the result goes. Developers can add a custom Python machine when a task needs specific logic."
        ]
      },
      {
        "title": [
          "Choose the",
          "connection category."
        ],
        "body": [
          "Explore [database connections](/integrations/databases/), [SaaS tools](/integrations/saas-tools/), [cloud storage](/integrations/cloud-storage/) and [supported APIs and webhooks](/integrations/apis-webhooks/). Start with the systems required for your process rather than a long list of possible connections. Discuss the exact source, destination and access requirements in a demo."
        ]
      },
      {
        "title": [
          "Keep the process",
          "moving after setup."
        ],
        "body": [
          "Connect integration steps to [scheduling and automation](/platform/scheduling/) when the same job must run again. Use [monitoring](/platform/monitoring/) to review status and run history. That gives your team a process to operate, rather than another export to remember."
        ]
      },
      {
        "title": [
          "Show us the handoff",
          "that takes too much work."
        ],
        "body": [
          "Bring a manual data handoff to your demo: where the data comes from, how it changes and who needs the result. The walkthrough can focus on that process and the relevant connection requirements. See the broader [no-code data pipeline platform](/platform/) for the full build-and-run approach."
        ]
      }
    ],
    "faqTitle": "Data Integration FAQs",
    "faq": [
      {
        "question": "Can I connect tools my team already uses?",
        "answer": "Yes. QuantumDataLytica supports connection categories including databases, SaaS tools, cloud storage, files and supported APIs or webhooks. The right setup depends on the exact system and the data you need to move. Bring your source and destination details to a demo to discuss the relevant connection path."
      },
      {
        "question": "Does connecting data also clean it?",
        "answer": "Connection and preparation can be parts of the same workflow. Quantum Machines handle extraction, transformation and integration, so you can include the steps your data needs before it reaches its destination. Define those steps around the actual source fields and the result your team needs to use."
      },
      {
        "question": "Can this replace a recurring spreadsheet handoff?",
        "answer": "It can support a repeatable process involving files and other connected sources. Start by describing the export, the manual changes and the destination. A demo can map those tasks into a workflow and show how scheduling and monitoring fit around it, without assuming every existing spreadsheet task should be automated."
      }
    ],
    "cta": {
      "title": "See your process in a working workflow",
      "body": "Bring a recurring data task to a demo and review the steps your team needs."
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.quantumdatalytica.com/platform/data-integration/#webpage",
          "url": "https://www.quantumdatalytica.com/platform/data-integration/",
          "name": "Data Integration Platform | QuantumDataLytica",
          "description": "Bring data from databases, business apps, cloud storage and files into a repeatable process. See how QuantumDataLytica fits your process. Request a demo.",
          "inLanguage": "en-US",
          "isPartOf": {
            "@id": "https://www.quantumdatalytica.com/#website"
          },
          "about": {
            "@id": "https://www.quantumdatalytica.com/#organization"
          },
          "breadcrumb": {
            "@id": "https://www.quantumdatalytica.com/platform/data-integration/#breadcrumb"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.quantumdatalytica.com/platform/data-integration/#breadcrumb",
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
              "name": "Data Integration",
              "item": "https://www.quantumdatalytica.com/platform/data-integration/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.quantumdatalytica.com/platform/data-integration/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Can I connect tools my team already uses?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. QuantumDataLytica supports connection categories including databases, SaaS tools, cloud storage, files and supported APIs or webhooks. The right setup depends on the exact system and the data you need to move. Bring your source and destination details to a demo to discuss the relevant connection path."
              }
            },
            {
              "@type": "Question",
              "name": "Does connecting data also clean it?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Connection and preparation can be parts of the same workflow. Quantum Machines handle extraction, transformation and integration, so you can include the steps your data needs before it reaches its destination. Define those steps around the actual source fields and the result your team needs to use."
              }
            },
            {
              "@type": "Question",
              "name": "Can this replace a recurring spreadsheet handoff?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It can support a repeatable process involving files and other connected sources. Start by describing the export, the manual changes and the destination. A demo can map those tasks into a workflow and show how scheduling and monitoring fit around it, without assuming every existing spreadsheet task should be automated."
              }
            }
          ]
        }
      ]
    }
  },
  "quantum-machines": {
    "slug": "quantum-machines",
    "name": "Quantum Machines",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/platform/quantum-machines/",
    "meta": {
      "title": "Reusable Data Microservices | QuantumDataLytica",
      "description": "Quantum Machines are self-contained services that each perform a data task. See how QuantumDataLytica fits your process. Request a demo."
    },
    "hero": {
      "title": "Reusable data microservices",
      "em": "called Quantum Machines",
      "intro": "Quantum Machines are self-contained services that each perform a data task. Connect these reusable data microservices in Workflow Designer to build a process your team can follow, without rewriting every step for each pipeline.",
      "highlights": [
        "Extract",
        "Transform",
        "Integrate",
        "Analyze",
        "Score"
      ]
    },
    "sections": [
      {
        "title": [
          "Give each step",
          "a clear job."
        ],
        "body": [
          "A Quantum Machine does a specific job such as extracting, transforming, integrating, analyzing or scoring data. Breaking the process into named tasks makes the logic easier to discuss. Your team can look at the workflow and ask what each step contributes to the final result."
        ]
      },
      {
        "title": [
          "Build with reusable",
          "data microservices."
        ],
        "body": [
          "Place ready-made machines onto the visual canvas and connect the steps in the order your process needs. A machine supplies a building block; the workflow defines how the blocks work together. Explore the [visual Workflow Designer](/platform/workflow-designer/) to see how a full pipeline takes shape."
        ]
      },
      {
        "title": [
          "Add Python for a",
          "task that needs it."
        ],
        "body": [
          "Developers can build custom Quantum Machines in Python when a ready-made step does not cover the requirement. That lets business teams use a visual workflow while developers handle specific logic in a reusable component. Visit the [Developer Hub](/developer/) to explore the development path."
        ]
      },
      {
        "title": [
          "Reuse a step or",
          "reuse a process."
        ],
        "body": [
          "Machines and nested workflows address different levels of reuse. A machine performs an individual task; [nested workflows](/platform/nested-workflows/) let you use an existing sequence inside another workflow. Choose the level that matches the work you want to repeat instead of rebuilding the same logic across separate pipelines."
        ]
      },
      {
        "title": [
          "Start from the",
          "result you need."
        ],
        "body": [
          "Describe the output first, then identify the machines needed to reach it. A file preparation process might need extraction followed by transformation; another job may need analysis or scoring. The [platform overview](/platform/) shows where these building blocks fit alongside scheduling, monitoring and integrations."
        ]
      }
    ],
    "faqTitle": "Quantum Machines FAQs",
    "faq": [
      {
        "question": "Are Quantum Machines the same as workflows?",
        "answer": "No. A Quantum Machine is a reusable service for an individual data task, while a workflow connects tasks into a process. You can arrange machines in Workflow Designer and reuse a whole sequence through nested workflows. The distinction helps you choose what to build once and what to assemble for each job."
      },
      {
        "question": "Do I need Python to use a machine?",
        "answer": "No. Ready-made Quantum Machines can be used through the visual Workflow Designer without writing code. Python is available to developers who need to build a custom machine for a specific task. Your demo can distinguish the ready-made steps from any development required by the process you bring."
      },
      {
        "question": "What kinds of tasks can machines perform?",
        "answer": "Quantum Machines can extract, transform, integrate, analyze or score data. The machines you need depend on the source information and the intended output. Start with a concrete process and review the required steps, rather than assuming every task has an existing ready-made machine that fits without changes."
      }
    ],
    "cta": {
      "title": "See your process in a working workflow",
      "body": "Bring a recurring data task to a demo and review the steps your team needs."
    },
    "schema": {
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
  },
  "quantumloop": {
    "slug": "quantumloop",
    "name": "QuantumLoop",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/platform/quantumloop/",
    "meta": {
      "title": "No Code Workflow Loop Automation | QuantumDataLytica",
      "description": "Apply the same steps across records, files or locations with QuantumLoop. See how QuantumDataLytica fits your process. Request a demo."
    },
    "hero": {
      "title": "Repeat workflow steps without code",
      "em": "with QuantumLoop",
      "intro": "Apply the same steps across records, files or locations with QuantumLoop. This no code workflow loop automation helps your team describe repeated work once instead of rebuilding the same process for every item.",
      "highlights": [
        "Records",
        "Files",
        "Locations"
      ]
    },
    "sections": [
      {
        "title": [
          "Repeat the work",
          "instead of redrawing it."
        ],
        "body": [
          "QuantumLoop applies repeated workflow steps across a collection. Use it when the task stays broadly the same but the record, file or location changes. That keeps attention on the process you want each item to follow rather than the manual effort of setting up another copy."
        ]
      },
      {
        "title": [
          "Where no code workflow",
          "loop automation helps."
        ],
        "body": [
          "A recurring file preparation job is an example of work to discuss in a demo. Define what comes into the loop, which steps should repeat and what you want at the end. The same planning approach applies when the collection represents records or business locations."
        ]
      },
      {
        "title": [
          "Build the repeated",
          "steps visually."
        ],
        "body": [
          "Use [Workflow Designer](/platform/workflow-designer/) to make the sequence understandable. [Quantum Machines](/platform/quantum-machines/) provide the extraction, transformation or analysis tasks within the process. QuantumLoop supplies the repetition, so you can explain both the individual task and why it must run across the collection."
        ]
      },
      {
        "title": [
          "Separate repetition",
          "from timing."
        ],
        "body": [
          "A loop decides which work repeats; [scheduling](/platform/scheduling/) decides when the pipeline runs. You may need either capability or both. Start by agreeing the repeated unit, then decide whether the whole process should start on a timetable, from an event or after another workflow completes."
        ]
      },
      {
        "title": [
          "Review the process",
          "before expanding it."
        ],
        "body": [
          "Bring representative inputs and an expected output to your walkthrough. Check the meaning of each repeated step before planning a wider process. Use [monitoring](/platform/monitoring/) to review workflow status and history, and see the [no-code data pipeline platform](/platform/) for the broader operating model."
        ]
      }
    ],
    "faqTitle": "QuantumLoop FAQs",
    "faq": [
      {
        "question": "What can QuantumLoop repeat across?",
        "answer": "QuantumLoop can apply repeated steps across records, files or locations. The right design depends on what counts as an item in your process and what should happen to each one. Describe a representative input and expected output in the demo so the repeated sequence can be reviewed clearly."
      },
      {
        "question": "Is a loop the same as a schedule?",
        "answer": "No. A loop repeats steps across items, while a schedule controls when a pipeline starts. QuantumDataLytica supports both capabilities, so a recurring process can include repeated work where needed. Decide which items should be processed before choosing the timetable or other trigger for the overall pipeline."
      },
      {
        "question": "Can I reuse the sequence inside a loop?",
        "answer": "QuantumDataLytica supports reusable machines and nested workflows as well as QuantumLoop. These features address different parts of process design: individual tasks, reusable sequences and repetition across items. Discuss the specific sequence in your demo to establish how those features fit together for the work you want to run."
      }
    ],
    "cta": {
      "title": "See your process in a working workflow",
      "body": "Bring a recurring data task to a demo and review the steps your team needs."
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.quantumdatalytica.com/platform/quantumloop/#webpage",
          "url": "https://www.quantumdatalytica.com/platform/quantumloop/",
          "name": "No Code Workflow Loop Automation | QuantumDataLytica",
          "description": "Apply the same steps across records, files or locations with QuantumLoop. See how QuantumDataLytica fits your process. Request a demo.",
          "inLanguage": "en-US",
          "isPartOf": {
            "@id": "https://www.quantumdatalytica.com/#website"
          },
          "about": {
            "@id": "https://www.quantumdatalytica.com/#organization"
          },
          "breadcrumb": {
            "@id": "https://www.quantumdatalytica.com/platform/quantumloop/#breadcrumb"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.quantumdatalytica.com/platform/quantumloop/#breadcrumb",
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
              "name": "QuantumLoop",
              "item": "https://www.quantumdatalytica.com/platform/quantumloop/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.quantumdatalytica.com/platform/quantumloop/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What can QuantumLoop repeat across?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "QuantumLoop can apply repeated steps across records, files or locations. The right design depends on what counts as an item in your process and what should happen to each one. Describe a representative input and expected output in the demo so the repeated sequence can be reviewed clearly."
              }
            },
            {
              "@type": "Question",
              "name": "Is a loop the same as a schedule?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. A loop repeats steps across items, while a schedule controls when a pipeline starts. QuantumDataLytica supports both capabilities, so a recurring process can include repeated work where needed. Decide which items should be processed before choosing the timetable or other trigger for the overall pipeline."
              }
            },
            {
              "@type": "Question",
              "name": "Can I reuse the sequence inside a loop?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "QuantumDataLytica supports reusable machines and nested workflows as well as QuantumLoop. These features address different parts of process design: individual tasks, reusable sequences and repetition across items. Discuss the specific sequence in your demo to establish how those features fit together for the work you want to run."
              }
            }
          ]
        }
      ]
    }
  },
  "monitoring": {
    "slug": "monitoring",
    "name": "Real-Time Monitoring",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/platform/monitoring/",
    "meta": {
      "title": "Real Time Data Monitoring | QuantumDataLytica",
      "description": "See pipeline status, review run history and get alerts when a run fails or slows down. See how QuantumDataLytica fits your process. Request a demo."
    },
    "hero": {
      "title": "Real-time data monitoring",
      "em": "for your pipelines",
      "intro": "See pipeline status, review run history and get alerts when a run fails or slows down. QuantumDataLytica gives data and operations teams real time data monitoring for the workflows their reporting depends on.",
      "highlights": [
        "Live status",
        "Run history",
        "Failure alerts",
        "Slow-run alerts"
      ]
    },
    "sections": [
      {
        "title": [
          "Find the run that",
          "needs attention."
        ],
        "body": [
          "Live status shows the state of your pipelines while they operate. Instead of treating a scheduled start as proof that the job finished, your team has a place to review the run itself. That makes monitoring part of running the process, alongside building and scheduling it."
        ]
      },
      {
        "title": [
          "Use real time data monitoring",
          "to spot interruptions."
        ],
        "body": [
          "Failure and slow-run alerts call attention to runs that need review. They help your team decide where to investigate rather than waiting for someone to notice a missing output. The next action still depends on the cause of the interruption and the systems involved."
        ]
      },
      {
        "title": [
          "Use history to",
          "investigate changes."
        ],
        "body": [
          "Run history provides a record of previous workflow activity. Review it when a team member asks whether a pipeline ran or when you are investigating a change in its behavior. Pair that history with the visible process in [Workflow Designer](/platform/workflow-designer/) to understand the work being monitored."
        ]
      },
      {
        "title": [
          "Connect monitoring to",
          "the operating routine."
        ],
        "body": [
          "Monitoring belongs beside [pipeline scheduling](/platform/scheduling/), not at the end of a setup project. Agree who checks the process and who reviews an alert. A scheduled pipeline still needs an owner who understands the intended output and can decide what to do when a run needs attention."
        ]
      },
      {
        "title": [
          "Bring an operational",
          "question to the demo."
        ],
        "body": [
          "Ask to follow a workflow from its start through its recorded status and history. Use a process that matters to your team so the walkthrough answers a practical question: how will we know whether this job ran as expected? Explore the [no-code data pipeline platform](/platform/) for the complete workflow lifecycle."
        ]
      }
    ],
    "faqTitle": "Real-Time Monitoring FAQs",
    "faq": [
      {
        "question": "What can I see in pipeline monitoring?",
        "answer": "QuantumDataLytica provides live pipeline status and run history. These views help your team review current activity and investigate previous runs. Use the demo to follow a representative workflow through its operating cycle and decide which information your process owner needs when checking that the expected work has taken place."
      },
      {
        "question": "Does QDL alert me when a run fails?",
        "answer": "Yes. QuantumDataLytica supports failure and slow-run alerts. They identify runs that need attention so your team can investigate the process. Discuss the alert setup for your workflow in the demo, including who should respond and what operational steps they should take after reviewing a notification."
      },
      {
        "question": "Does a successful run prove the data is correct?",
        "answer": "No. Run status and data correctness answer different questions. Monitoring helps you understand workflow activity, while your process still needs appropriate preparation and review steps for its intended output. Define the result your team expects and include the relevant transformation or analysis tasks when designing the pipeline itself."
      }
    ],
    "cta": {
      "title": "See your process in a working workflow",
      "body": "Bring a recurring data task to a demo and review the steps your team needs."
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.quantumdatalytica.com/platform/monitoring/#webpage",
          "url": "https://www.quantumdatalytica.com/platform/monitoring/",
          "name": "Real Time Data Monitoring | QuantumDataLytica",
          "description": "See pipeline status, review run history and get alerts when a run fails or slows down. See how QuantumDataLytica fits your process. Request a demo.",
          "inLanguage": "en-US",
          "isPartOf": {
            "@id": "https://www.quantumdatalytica.com/#website"
          },
          "about": {
            "@id": "https://www.quantumdatalytica.com/#organization"
          },
          "breadcrumb": {
            "@id": "https://www.quantumdatalytica.com/platform/monitoring/#breadcrumb"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.quantumdatalytica.com/platform/monitoring/#breadcrumb",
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
              "name": "Real-Time Monitoring",
              "item": "https://www.quantumdatalytica.com/platform/monitoring/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.quantumdatalytica.com/platform/monitoring/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What can I see in pipeline monitoring?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "QuantumDataLytica provides live pipeline status and run history. These views help your team review current activity and investigate previous runs. Use the demo to follow a representative workflow through its operating cycle and decide which information your process owner needs when checking that the expected work has taken place."
              }
            },
            {
              "@type": "Question",
              "name": "Does QDL alert me when a run fails?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. QuantumDataLytica supports failure and slow-run alerts. They identify runs that need attention so your team can investigate the process. Discuss the alert setup for your workflow in the demo, including who should respond and what operational steps they should take after reviewing a notification."
              }
            },
            {
              "@type": "Question",
              "name": "Does a successful run prove the data is correct?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Run status and data correctness answer different questions. Monitoring helps you understand workflow activity, while your process still needs appropriate preparation and review steps for its intended output. Define the result your team expects and include the relevant transformation or analysis tasks when designing the pipeline itself."
              }
            }
          ]
        }
      ]
    }
  },
  "scheduling": {
    "slug": "scheduling",
    "name": "Scheduling & Automation",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/platform/scheduling/",
    "meta": {
      "title": "Data Pipeline Scheduling | QuantumDataLytica",
      "description": "Run pipelines on a timetable, from an event or after another workflow completes. See how QuantumDataLytica fits your process. Request a demo."
    },
    "hero": {
      "title": "Data pipeline scheduling",
      "em": "around your operating rhythm",
      "intro": "Run pipelines on a timetable, from an event or after another workflow completes. QuantumDataLytica brings data pipeline scheduling into the same platform where your team builds and monitors the process.",
      "highlights": [
        "On a timetable",
        "From an event",
        "After another workflow"
      ]
    },
    "sections": [
      {
        "title": [
          "Stop relying on someone",
          "to start the job."
        ],
        "body": [
          "Scheduling lets a repeatable data process start from an agreed trigger. Choose the trigger around the information your team needs and when the source becomes useful. A recurring report and a response to a new event may need different starting points even when their preparation steps look similar."
        ]
      },
      {
        "title": [
          "Choose the data pipeline",
          "scheduling approach."
        ],
        "body": [
          "Time-based scheduling suits work tied to a regular timetable. Event-based starts suit processes that should respond to activity.",
          "Dependency-based starts let a pipeline follow another completed workflow. Make the starting rule explicit so the team understands why each process runs and what it depends on."
        ]
      },
      {
        "title": [
          "Build the process before",
          "automating the start."
        ],
        "body": [
          "Use [Workflow Designer](/platform/workflow-designer/) to lay out the work the pipeline should perform. Confirm the source, the sequence and the output before choosing its trigger. Scheduling an unclear process repeats the uncertainty; a clear workflow gives the team something useful to operate and review."
        ]
      },
      {
        "title": [
          "Repeat items and reuse",
          "sequences where needed."
        ],
        "body": [
          "Combine the timing plan with the right workflow structure. [QuantumLoop](/platform/quantumloop/) applies repeated steps across records, files or locations.",
          "[Nested workflows](/platform/nested-workflows/) reuse sequences inside other workflows. These features shape the work itself while scheduling determines when the larger process starts."
        ]
      },
      {
        "title": [
          "Make each recurring",
          "job accountable."
        ],
        "body": [
          "Use [run monitoring](/platform/monitoring/) alongside automation to review live status and history. Assign an owner who knows the expected output and can investigate an alert. See the [no-code data pipeline platform](/platform/) to understand how building, triggering and monitoring work together."
        ]
      }
    ],
    "faqTitle": "Scheduling & Automation FAQs",
    "faq": [
      {
        "question": "What can trigger a pipeline?",
        "answer": "QuantumDataLytica can run pipelines on a timetable, from an event or after another workflow completes. Choose the starting point around the business process rather than using the same rule for every job. A demo can show how a representative workflow fits the timing and dependencies your team needs."
      },
      {
        "question": "Can one workflow start after another finishes?",
        "answer": "Yes. QuantumDataLytica supports running a pipeline after another workflow completes. This is useful when one process depends on the work that comes before it. Define what each workflow should produce and review the dependency in the demo so the sequence reflects the actual handoff between the jobs."
      },
      {
        "question": "How do I know an automated job ran?",
        "answer": "Use QuantumDataLytica monitoring to review live status and run history. Failure and slow-run alerts highlight activity that needs attention. Treat scheduling and monitoring as parts of the same operating routine, with a named process owner who understands the intended result and can investigate when a run needs review."
      }
    ],
    "cta": {
      "title": "See your process in a working workflow",
      "body": "Bring a recurring data task to a demo and review the steps your team needs."
    },
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://www.quantumdatalytica.com/platform/scheduling/#webpage",
          "url": "https://www.quantumdatalytica.com/platform/scheduling/",
          "name": "Data Pipeline Scheduling | QuantumDataLytica",
          "description": "Run pipelines on a timetable, from an event or after another workflow completes. See how QuantumDataLytica fits your process. Request a demo.",
          "inLanguage": "en-US",
          "isPartOf": {
            "@id": "https://www.quantumdatalytica.com/#website"
          },
          "about": {
            "@id": "https://www.quantumdatalytica.com/#organization"
          },
          "breadcrumb": {
            "@id": "https://www.quantumdatalytica.com/platform/scheduling/#breadcrumb"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.quantumdatalytica.com/platform/scheduling/#breadcrumb",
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
              "name": "Scheduling & Automation",
              "item": "https://www.quantumdatalytica.com/platform/scheduling/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.quantumdatalytica.com/platform/scheduling/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What can trigger a pipeline?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "QuantumDataLytica can run pipelines on a timetable, from an event or after another workflow completes. Choose the starting point around the business process rather than using the same rule for every job. A demo can show how a representative workflow fits the timing and dependencies your team needs."
              }
            },
            {
              "@type": "Question",
              "name": "Can one workflow start after another finishes?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. QuantumDataLytica supports running a pipeline after another workflow completes. This is useful when one process depends on the work that comes before it. Define what each workflow should produce and review the dependency in the demo so the sequence reflects the actual handoff between the jobs."
              }
            },
            {
              "@type": "Question",
              "name": "How do I know an automated job ran?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Use QuantumDataLytica monitoring to review live status and run history. Failure and slow-run alerts highlight activity that needs attention. Treat scheduling and monitoring as parts of the same operating routine, with a named process owner who understands the intended result and can investigate when a run needs review."
              }
            }
          ]
        }
      ]
    }
  },
  "nested-workflows": {
    "slug": "nested-workflows",
    "name": "Nested Workflows",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/platform/nested-workflows/",
    "meta": {
      "title": "Nested Data Workflows | QuantumDataLytica",
      "description": "Use an existing workflow inside another workflow instead of rebuilding its sequence. See how QuantumDataLytica fits your process. Request a demo."
    },
    "hero": {
      "title": "Nested data workflows",
      "em": "for processes you can reuse",
      "intro": "Use an existing workflow inside another workflow instead of rebuilding its sequence. QuantumDataLytica supports nested data workflows so teams can organize a larger pipeline around smaller, understandable processes.",
      "highlights": [
        "Reusable sequences",
        "Clear handoffs",
        "Smaller processes"
      ]
    },
    "sections": [
      {
        "title": [
          "Give a repeated",
          "sequence its own place."
        ],
        "body": [
          "Nested workflows reuse a process inside a larger process. They help when several pipelines need the same sequence of tasks and you want that sequence to have a clear purpose. The larger workflow can stay focused on its overall job instead of displaying every detail at the same level."
        ]
      },
      {
        "title": [
          "Build nested data workflows",
          "around clear handoffs."
        ],
        "body": [
          "Start by deciding what the smaller workflow receives and what result the next part of the process needs. Give it a name that explains its job. This makes the workflow easier to discuss with the people who depend on its output, even if they did not build the original sequence."
        ]
      },
      {
        "title": [
          "Choose the right",
          "level of reuse."
        ],
        "body": [
          "A [Quantum Machine](/platform/quantum-machines/) performs an individual data task; a nested workflow reuses a sequence. Use the smallest understandable unit that fits your process. A single extraction step and a preparation sequence may need different treatment because they solve different design problems."
        ]
      },
      {
        "title": [
          "Separate reuse from",
          "repetition and timing."
        ],
        "body": [
          "Nesting, looping and scheduling answer different questions. Nesting reuses a workflow; [QuantumLoop](/platform/quantumloop/) repeats steps across items; [scheduling](/platform/scheduling/) controls when work starts. Plan each decision around the process rather than expecting one feature to handle every kind of repeated work."
        ]
      },
      {
        "title": [
          "Make the larger process",
          "easier to explain."
        ],
        "body": [
          "Build the flow in [Workflow Designer](/platform/workflow-designer/) and review where each nested sequence fits. Use a real handoff as the example in your demo, such as preparation before analysis. The [no-code data pipeline platform](/platform/) shows the other capabilities used to build and operate the full pipeline."
        ]
      }
    ],
    "faqTitle": "Nested Workflows FAQs",
    "faq": [
      {
        "question": "What are nested data workflows?",
        "answer": "Nested data workflows use a workflow inside another workflow. In QuantumDataLytica, this lets you reuse a sequence as part of a larger process. Define the smaller workflow around a clear task and output so your team can understand what the larger pipeline depends on without rebuilding that sequence each time."
      },
      {
        "question": "How is nesting different from QuantumLoop?",
        "answer": "Nesting reuses a workflow within another workflow, while QuantumLoop repeats steps across records, files or locations. They solve different design questions. Start by deciding whether you need a reusable sequence, repeated work across items or both, then review the specific structure in your QuantumDataLytica demo."
      },
      {
        "question": "Do nested workflows replace Quantum Machines?",
        "answer": "No. Quantum Machines remain the individual services that perform data tasks such as extraction or transformation. A nested workflow brings a sequence into another workflow. Think about the task you want to reuse: an individual machine may be enough, while a repeated multi-step process may suit a nested workflow."
      }
    ],
    "cta": {
      "title": "See your process in a working workflow",
      "body": "Bring a recurring data task to a demo and review the steps your team needs."
    },
    "schema": {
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
  },
  "security": {
    "slug": "security",
    "name": "Security & Compliance",
    "status": "Draft - input and QA pending · 14 October 2026",
    "href": "/platform/security/",
    "meta": {
      "title": "Data Pipeline Security Compliance | QuantumDataLytica",
      "description": "Explore data pipeline security compliance with QuantumDataLytica. Connect the steps to a repeatable process and review your requirements. Request a demo."
    },
    "hero": {
      "title": "Security controls",
      "em": "for your data pipelines",
      "intro": "QuantumDataLytica provides encryption in transit and at rest, role-based access controls and audit trails. Review these controls against the security and compliance requirements of the process you plan to run.",
      "highlights": [
        "Encryption in transit",
        "Encryption at rest",
        "Role-based access",
        "Audit trails"
      ]
    },
    "sections": [
      {
        "title": [
          "Protect information",
          "while it moves and rests."
        ],
        "body": [
          "Encryption in transit and at rest are confirmed QuantumDataLytica controls. They address protection while data moves and while it is stored. Your review should also consider the connected source, destination and people involved, because the pipeline operates as part of a wider data process."
        ]
      },
      {
        "title": [
          "Give each person the",
          "access their work needs."
        ],
        "body": [
          "Role-based access controls support assigning permissions around team responsibilities. Decide who should work with the process and what access their role requires. Bring that role model into the product discussion so access decisions reflect the work your team actually needs to perform."
        ]
      },
      {
        "title": [
          "Keep activity",
          "reviewable."
        ],
        "body": [
          "Audit trails support review of recorded platform activity. Use them as part of your governance discussion alongside [pipeline monitoring](/platform/monitoring/). Monitoring shows operational status and history; a security review should establish which audit records your organization needs and how those records fit its review procedures."
        ]
      },
      {
        "title": [
          "Map the complete",
          "data path."
        ],
        "body": [
          "A useful security discussion follows information from its source through preparation to its destination. List the systems involved, the data categories and the people responsible. Review [data integration](/platform/data-integration/) and the [platform overview](/platform/) to connect that discussion to the workflow your team intends to build."
        ]
      },
      {
        "title": [
          "Bring your requirements",
          "to the review."
        ],
        "body": [
          "Share your security questionnaire and the intended use case before making a deployment decision. Ask for evidence relevant to your organization rather than treating a feature list as a complete compliance assessment. The demo can establish the workflow; your security review establishes whether the proposed setup meets your requirements."
        ]
      }
    ],
    "faqTitle": "Security & Compliance FAQs",
    "faq": [
      {
        "question": "What security controls does QDL provide?",
        "answer": "QuantumDataLytica provides encryption in transit and at rest, role-based access controls and audit trails. These are confirmed product controls, not a substitute for reviewing your own requirements. Discuss the source systems, data categories and intended workflow with the team so the security review covers the complete process."
      },
      {
        "question": "Can role-based access support different responsibilities?",
        "answer": "Yes. QuantumDataLytica provides role-based access controls. Start by defining who will build, operate and review the workflow, then discuss the permissions needed for those responsibilities. Your security review should assess the available role model against your organization’s requirements before you decide how to use the platform."
      },
      {
        "question": "What should I bring to a security discussion?",
        "answer": "Bring the intended data flow, the systems involved, your access requirements and any security questionnaire your organization uses. Those details make the discussion specific to your process. Ask for supporting evidence for your requirements and assess the proposed configuration before moving sensitive information into a new workflow."
      }
    ],
    "cta": {
      "title": "See your process in a working workflow",
      "body": "Bring a recurring data task to a demo and review the steps your team needs."
    },
    "schema": {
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
  }
};
