"use client";

import { forwardRef } from "react";

import type {
  ContactFormErrors,
  ContactFormFieldName,
} from "@/lib/contact-form-validation";

const fieldIds: Record<ContactFormFieldName, string> = {
  name: "contact-name",
  email: "contact-email",
  telephone: "contact-telephone",
  preferredContactMethod: "contact-method",
  service: "contact-service",
  location: "contact-location",
  propertyType: "contact-property-type",
  listingRelated: "contact-listing-related",
  description: "contact-description",
  timeline: "contact-timeline",
  budget: "contact-budget",
  consent: "contact-consent",
};

const fieldLabels: Record<ContactFormFieldName, string> = {
  name: "Name",
  email: "Email",
  telephone: "Telephone",
  preferredContactMethod: "Preferred contact method",
  service: "Service requested",
  location: "City or postal code",
  propertyType: "Property type",
  listingRelated: "Related to selling or listing",
  description: "Project description",
  timeline: "Preferred timeline",
  budget: "Budget range",
  consent: "Consent acknowledgement",
};

export type FormStatusState =
  | "disabled"
  | "error"
  | "idle"
  | "submitting"
  | "success";

export interface FormStatusProps {
  errors?: ContactFormErrors;
  message?: string;
  status: FormStatusState;
}

export const FormStatus = forwardRef<HTMLDivElement, FormStatusProps>(
  function FormStatus({ errors = {}, message, status }, ref) {
    if (status === "idle") return null;

    const errorEntries = Object.entries(errors) as [
      ContactFormFieldName,
      string,
    ][];
    const isError = status === "error" || status === "disabled";

    return (
      <div
        aria-live={isError ? "assertive" : "polite"}
        className={`rounded-control border-2 p-4 ${
          isError
            ? "border-red-700 bg-red-50 text-red-950"
            : "border-brand-primary bg-surface text-body"
        }`}
        ref={ref}
        role={isError ? "alert" : "status"}
        tabIndex={-1}
      >
        <p className="mb-0 font-extrabold">
          {message ??
            (status === "submitting"
              ? "Sending your request…"
              : "Review the form and try again.")}
        </p>
        {errorEntries.length > 0 ? (
          <ul className="mb-0 mt-3 grid gap-1 pl-6">
            {errorEntries.map(([field, error]) => (
              <li key={field}>
                <a
                  href={`#${fieldIds[field]}`}
                  onClick={(event) => {
                    event.preventDefault();
                    const target = document.getElementById(fieldIds[field]);
                    target?.scrollIntoView({ block: "center" });
                    requestAnimationFrame(() => target?.focus());
                  }}
                >
                  {fieldLabels[field]}: {error}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    );
  },
);
