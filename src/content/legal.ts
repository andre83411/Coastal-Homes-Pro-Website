import type { LegalContent } from "@/types/business";

export const legal = {
  privacy: {
    eyebrow: "Privacy",
    heading: "Starter privacy policy",
    description:
      "This starter text describes common website practices but must be adapted to the client’s actual data collection, providers, jurisdiction, and business operations.",
    reviewNotice: "STARTER TEXT — professional review is required before publication.",
    notLegalAdviceNotice:
      "This template is provided for general informational purposes and is not legal advice.",
    lastUpdatedLabel: "[PLACEHOLDER] Last reviewed: add an approved date",
    sections: [
      {
        heading: "Information collected",
        paragraphs: [
          "[PLACEHOLDER] Describe only the information the live site actually collects, such as contact details and project information voluntarily submitted through a configured form.",
          "Do not use this site to request payment information, government identifiers, medical information, or other sensitive personal data.",
        ],
      },
      {
        heading: "How information is used",
        paragraphs: [
          "[PLACEHOLDER] Explain the client’s verified purposes, such as responding to inquiries, preparing estimates, scheduling service, and maintaining appropriate business records.",
        ],
      },
      {
        heading: "Providers and retention",
        paragraphs: [
          "[PLACEHOLDER] Identify the hosting, form-delivery, analytics, scheduling, map, or other providers actually enabled and explain applicable retention practices.",
        ],
      },
      {
        heading: "Choices and contact",
        paragraphs: [
          "[PLACEHOLDER] Add the verified method for privacy questions and any rights or choices required by applicable law.",
        ],
      },
    ],
    isPlaceholder: true,
  },
  terms: {
    eyebrow: "Terms",
    heading: "Starter website terms",
    description:
      "These starter terms cover general website use only and must be reconciled with the client’s actual estimates, contracts, warranties, cancellation rules, and jurisdiction.",
    reviewNotice: "STARTER TEXT — professional review is required before publication.",
    notLegalAdviceNotice:
      "This template is provided for general informational purposes and is not legal advice.",
    lastUpdatedLabel: "[PLACEHOLDER] Last reviewed: add an approved date",
    sections: [
      {
        heading: "Website information",
        paragraphs: [
          "[PLACEHOLDER] Website content is general information and does not create a service agreement, guarantee availability, or replace a written estimate or contract.",
        ],
      },
      {
        heading: "Requests and estimates",
        paragraphs: [
          "[PLACEHOLDER] Explain that submitting an inquiry does not confirm an appointment, price, project scope, or acceptance of work unless the client’s actual process says otherwise.",
        ],
      },
      {
        heading: "Intellectual property and acceptable use",
        paragraphs: [
          "[PLACEHOLDER] Add client-approved terms for site content and prohibit unlawful, disruptive, or abusive use of the website.",
        ],
      },
      {
        heading: "Limitations and governing terms",
        paragraphs: [
          "[PLACEHOLDER] Have qualified counsel supply any limitations, disclaimers, dispute terms, and governing-law language appropriate to the client.",
        ],
      },
    ],
    isPlaceholder: true,
  },
} as const satisfies LegalContent;
