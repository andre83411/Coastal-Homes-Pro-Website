import type { Service } from "@/types/business";

export const services = [
  {
    enabled: true,
    slug: "placeholder-home-repairs",
    category: "[PLACEHOLDER] Repairs",
    name: "[PLACEHOLDER] Home repairs",
    shortDescription:
      "[PLACEHOLDER] Replace this with an accurate summary of the client’s residential repair work.",
    longDescription:
      "[PLACEHOLDER] Describe the client’s actual home-repair scope, assessment process, exclusions, and the types of properties served. This copy must be original and approved before publication.",
    commonTasks: [
      "[PLACEHOLDER] Add a verified repair task",
      "[PLACEHOLDER] Add another service-specific task",
      "[PLACEHOLDER] Add a task the client regularly performs",
    ],
    benefits: [
      "[PLACEHOLDER] Replace with a verified benefit of this repair service",
      "[PLACEHOLDER] Explain a real customer-facing advantage",
    ],
    isPlaceholder: true,
  },
  {
    enabled: true,
    slug: "placeholder-property-maintenance",
    category: "[PLACEHOLDER] Maintenance",
    name: "[PLACEHOLDER] Property maintenance",
    shortDescription:
      "[PLACEHOLDER] Replace this with an accurate summary of the client’s recurring or seasonal maintenance work.",
    longDescription:
      "[PLACEHOLDER] Explain the client’s real property-maintenance offering, how work is prioritized, whether recurring visits are available, and any service limitations.",
    commonTasks: [
      "[PLACEHOLDER] Add a verified routine maintenance task",
      "[PLACEHOLDER] Add an applicable seasonal task",
      "[PLACEHOLDER] Add another supported maintenance item",
    ],
    benefits: [
      "[PLACEHOLDER] State a verified maintenance-planning benefit",
      "[PLACEHOLDER] Describe a real advantage of the client’s process",
    ],
    isPlaceholder: true,
  },
  {
    enabled: true,
    slug: "placeholder-project-support",
    category: "[PLACEHOLDER] Project support",
    name: "[PLACEHOLDER] Project support",
    shortDescription:
      "[PLACEHOLDER] Replace this with a clear summary of the smaller improvement projects the client accepts.",
    longDescription:
      "[PLACEHOLDER] Describe the client’s supported project types, planning approach, typical handoff, and work that requires another specialist or trade.",
    commonTasks: [
      "[PLACEHOLDER] Add a verified improvement task",
      "[PLACEHOLDER] Add a supported installation or update",
      "[PLACEHOLDER] Add another representative project type",
    ],
    benefits: [
      "[PLACEHOLDER] Replace with a verified project-planning benefit",
      "[PLACEHOLDER] Explain how the client keeps next steps clear",
    ],
    isPlaceholder: true,
  },
] as const satisfies readonly Service[];
