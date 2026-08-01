"use client";

import {
  type FormEvent,
  type InvalidEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  contactFormLimits,
  type ContactFormErrors,
  type ContactFormFieldName,
  validateContactForm,
} from "@/lib/contact-form-validation";
import { emitConversionEvent } from "@/lib/analytics/events";

import { FormField } from "./form-field";
import { FormStatus, type FormStatusState } from "./form-status";

export interface ContactFormService {
  name: string;
  slug: string;
}

export interface ContactFormProps {
  testMode: boolean;
  endpoint?: string;
  services: readonly ContactFormService[];
}

const knownFields = new Set<ContactFormFieldName>([
  "name",
  "email",
  "telephone",
  "preferredContactMethod",
  "service",
  "location",
  "propertyType",
  "listingRelated",
  "description",
  "timeline",
  "budget",
  "consent",
]);

function describedBy(id: string, hasDescription: boolean, error?: string) {
  return [hasDescription ? `${id}-description` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(" ") || undefined;
}

function providerErrors(payload: unknown): ContactFormErrors {
  if (!payload || typeof payload !== "object" || !("errors" in payload)) return {};
  const errorsValue = (payload as { errors?: unknown }).errors;
  if (!Array.isArray(errorsValue)) return {};

  const errors: ContactFormErrors = {};
  errorsValue.forEach((item) => {
    if (!item || typeof item !== "object") return;
    const field = "field" in item ? item.field : undefined;
    const message = "message" in item ? item.message : undefined;
    if (
      typeof field === "string" &&
      knownFields.has(field as ContactFormFieldName) &&
      typeof message === "string"
    ) {
      const safeMessage = message.trim().slice(0, 200);
      if (safeMessage) errors[field as ContactFormFieldName] = safeMessage;
    }
  });
  return errors;
}

export function ContactForm({ testMode, endpoint, services }: ContactFormProps) {
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<FormStatusState>(endpoint ? "idle" : "disabled");
  const [statusMessage, setStatusMessage] = useState<string | undefined>(
    endpoint
      ? undefined
      : testMode
        ? "Nonproduction mode: no test endpoint is configured. No message will be delivered."
        : "Form delivery is not configured. No message will be delivered.",
  );
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "error" || status === "success") statusRef.current?.focus();
  }, [status]);

  function clearFieldError(fieldName: string) {
    if (!knownFields.has(fieldName as ContactFormFieldName)) return;
    setErrors((current) => {
      if (!current[fieldName as ContactFormFieldName]) return current;
      const next = { ...current };
      delete next[fieldName as ContactFormFieldName];
      return next;
    });
  }

  function handleInvalid(event: InvalidEvent<HTMLFormElement>) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) return;
    const field = target.name as ContactFormFieldName;
    if (!knownFields.has(field)) return;
    setErrors((current) => ({ ...current, [field]: target.validationMessage }));
    setStatus("error");
    setStatusMessage("Review the highlighted fields and try again.");
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!endpoint) {
      setStatus("disabled");
      setStatusMessage(
        testMode
          ? "Nonproduction mode: no test endpoint is configured. No message was delivered."
          : "Form delivery is not configured. No message was delivered.",
      );
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const nextErrors = validateContactForm(formData);
    const selectedService = formData.get("service");
    if (
      typeof selectedService !== "string" ||
      !services.some((service) => service.slug === selectedService)
    ) {
      nextErrors.service = "Choose a valid service.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setStatusMessage("Review the highlighted fields and try again.");
      return;
    }

    if (formData.get("_gotcha")) {
      form.reset();
      setErrors({});
      setStatus("success");
      setStatusMessage("Thanks. Your request was received.");
      return;
    }

    setStatus("submitting");
    setStatusMessage("Sending your request…");

    try {
      const response = await fetch(endpoint, {
        body: formData,
        headers: { Accept: "application/json" },
        method: "POST",
      });
      if (!response.ok) {
        const payload: unknown = await response.json().catch(() => null);
        const nextProviderErrors = providerErrors(payload);
        setErrors(nextProviderErrors);
        setStatus("error");
        setStatusMessage(
          "Your request was not sent. Check the form and try again, or contact the business by phone.",
        );
        return;
      }

      form.reset();
      setErrors({});
      setStatus("success");
      setStatusMessage("Thanks. Your request was sent successfully.");
      emitConversionEvent("form_submit_success");
    } catch {
      setStatus("error");
      setStatusMessage(
        "Your request could not be sent. Check your connection and try again, or contact the business by phone.",
      );
    }
  }

  const fieldError = (field: ContactFormFieldName) => errors[field];
  const inputClass = "aria-invalid:border-red-700 aria-invalid:ring-1 aria-invalid:ring-red-700";

  return (
    <form
      acceptCharset="UTF-8"
      action={endpoint}
      aria-busy={status === "submitting"}
      className="mt-7 grid gap-6"
      method="POST"
      onInput={(event) => {
        const target = event.target;
        if (target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) clearFieldError(target.name);
      }}
      onInvalid={handleInvalid}
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <FormStatus errors={errors} message={statusMessage} ref={statusRef} status={status} />

      <div hidden>
        <label htmlFor="contact-company">Leave this field empty</label>
        <input autoComplete="off" id="contact-company" name="_gotcha" tabIndex={-1} type="text" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField error={fieldError("name")} id="contact-name" label="Name" required>
          <input aria-describedby={describedBy("contact-name", false, fieldError("name"))} aria-invalid={Boolean(fieldError("name"))} autoComplete="name" className={inputClass} id="contact-name" maxLength={contactFormLimits.name} minLength={2} name="name" required type="text" />
        </FormField>
        <FormField error={fieldError("email")} id="contact-email" label="Email" required>
          <input aria-describedby={describedBy("contact-email", false, fieldError("email"))} aria-invalid={Boolean(fieldError("email"))} autoComplete="email" className={inputClass} id="contact-email" maxLength={contactFormLimits.email} name="email" required type="email" />
        </FormField>
        <FormField description="Required when phone is your preferred contact method." error={fieldError("telephone")} id="contact-telephone" label="Telephone">
          <input aria-describedby={describedBy("contact-telephone", true, fieldError("telephone"))} aria-invalid={Boolean(fieldError("telephone"))} autoComplete="tel" className={inputClass} id="contact-telephone" inputMode="tel" maxLength={contactFormLimits.telephone} name="telephone" pattern="[+()0-9 .-]{7,30}" type="tel" />
        </FormField>
        <FormField error={fieldError("preferredContactMethod")} id="contact-method" label="Preferred contact method" required>
          <select aria-describedby={describedBy("contact-method", false, fieldError("preferredContactMethod"))} aria-invalid={Boolean(fieldError("preferredContactMethod"))} className={inputClass} defaultValue="" id="contact-method" name="preferredContactMethod" required>
            <option disabled value="">Choose an option</option>
            <option value="email">Email</option>
            <option value="phone">Phone</option>
            <option value="either">Either email or phone</option>
          </select>
        </FormField>
        <FormField error={fieldError("service")} id="contact-service" label="Service requested" required>
          <select aria-describedby={describedBy("contact-service", false, fieldError("service"))} aria-invalid={Boolean(fieldError("service"))} className={inputClass} defaultValue="" id="contact-service" name="service" required>
            <option disabled value="">Choose a service</option>
            {services.map((service) => <option key={service.slug} value={service.slug}>{service.name}</option>)}
          </select>
        </FormField>
        <FormField description="A general city or postal code is enough for the initial request." error={fieldError("location")} id="contact-location" label="City or postal code" required>
          <input aria-describedby={describedBy("contact-location", true, fieldError("location"))} aria-invalid={Boolean(fieldError("location"))} autoComplete="postal-code" className={inputClass} id="contact-location" maxLength={contactFormLimits.location} name="location" required type="text" />
        </FormField>
        <FormField error={fieldError("propertyType")} id="contact-property-type" label="Property type" required>
          <select aria-describedby={describedBy("contact-property-type", false, fieldError("propertyType"))} aria-invalid={Boolean(fieldError("propertyType"))} className={inputClass} defaultValue="" id="contact-property-type" name="propertyType" required>
            <option disabled value="">Choose a property type</option>
            <option value="single-family-home">Single-family home</option>
            <option value="condominium">Condominium</option>
            <option value="townhome">Townhome</option>
            <option value="rental-property">Rental or investment property</option>
            <option value="other-residential">Other residential property</option>
          </select>
        </FormField>
        <FormField error={fieldError("listingRelated")} id="contact-listing-related" label="Related to selling or listing?" required>
          <select aria-describedby={describedBy("contact-listing-related", false, fieldError("listingRelated"))} aria-invalid={Boolean(fieldError("listingRelated"))} className={inputClass} defaultValue="" id="contact-listing-related" name="listingRelated" required>
            <option disabled value="">Choose an option</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="unsure">Unsure</option>
          </select>
        </FormField>
        <FormField error={fieldError("timeline")} id="contact-timeline" label="Preferred timeline">
          <select aria-describedby={describedBy("contact-timeline", false, fieldError("timeline"))} aria-invalid={Boolean(fieldError("timeline"))} className={inputClass} defaultValue="" id="contact-timeline" name="timeline">
            <option value="">No preference yet</option>
            <option value="as-soon-as-practical">As soon as practical</option>
            <option value="within-one-month">Within one month</option>
            <option value="one-to-three-months">One to three months</option>
            <option value="planning-ahead">Planning ahead</option>
            <option value="flexible">Flexible</option>
          </select>
        </FormField>
        <FormField description="Use a broad range or note that you are unsure. Do not enter payment details." error={fieldError("budget")} id="contact-budget" label="Budget range">
          <input aria-describedby={describedBy("contact-budget", true, fieldError("budget"))} aria-invalid={Boolean(fieldError("budget"))} className={inputClass} id="contact-budget" maxLength={contactFormLimits.budget} name="budget" placeholder="For example: unsure or a broad range" type="text" />
        </FormField>
      </div>

      <FormField description="Include the type of work, current condition, and any access considerations. Do not include sensitive personal or payment information." error={fieldError("description")} id="contact-description" label="Project description" required>
        <textarea aria-describedby={describedBy("contact-description", true, fieldError("description"))} aria-invalid={Boolean(fieldError("description"))} className={inputClass} id="contact-description" maxLength={contactFormLimits.description} minLength={20} name="description" required rows={7} />
      </FormField>

      <div>
        <div className="flex items-start gap-3">
          <input aria-describedby={describedBy("contact-consent", true, fieldError("consent"))} aria-invalid={Boolean(fieldError("consent"))} className="mt-1 !size-5 !min-h-5 shrink-0 accent-brand-primary" id="contact-consent" name="consent" required type="checkbox" value="yes" />
          <label className="font-bold" htmlFor="contact-consent">
            I acknowledge that the information I submit will be used to respond to this request. <span className="text-sm text-muted">(required)</span>
          </label>
        </div>
        <p className="mb-0 ml-8 mt-2 text-sm leading-6 text-muted" id="contact-consent-description">Review the <a href="/privacy">privacy policy</a> before submitting.</p>
        {fieldError("consent") ? <p className="mb-0 ml-8 mt-2 font-bold text-red-700" id="contact-consent-error">{fieldError("consent")}</p> : null}
      </div>

      <p className="mb-0 text-sm leading-6 text-muted">
        This form is for ordinary service inquiries only. Do not submit passwords,
        payment-card information, government identifiers, medical information, or
        other sensitive data.
      </p>

      <button className="inline-flex min-h-14 w-full items-center justify-center rounded-control border-2 border-brand-primary bg-brand-primary px-6 py-3.5 text-lg font-bold text-white hover:border-brand-secondary hover:bg-brand-secondary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus disabled:cursor-not-allowed disabled:border-muted disabled:bg-muted disabled:text-body disabled:opacity-70 sm:w-fit" disabled={!endpoint || status === "submitting"} type="submit">
        {status === "submitting" ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}
