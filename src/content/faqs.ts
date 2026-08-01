import type { FaqItem } from "@/types/business";

export const faqs = [
  {
    question: "[PLACEHOLDER] Which services do you provide?",
    answer:
      "[PLACEHOLDER] Replace this answer with an accurate, client-approved summary of available services.",
    isPlaceholder: true,
  },
  {
    question: "[PLACEHOLDER] How can a customer request an estimate?",
    answer:
      "[PLACEHOLDER] Replace this answer with the client's verified estimate and contact process.",
    isPlaceholder: true,
  },
] as const satisfies readonly FaqItem[];
