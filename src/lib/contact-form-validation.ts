export const contactFormLimits = {
  name: 80,
  email: 254,
  telephone: 30,
  service: 100,
  location: 100,
  propertyType: 100,
  description: 2000,
  timeline: 100,
  budget: 100,
} as const;

export type ContactFormFieldName =
  | "name"
  | "email"
  | "telephone"
  | "preferredContactMethod"
  | "service"
  | "location"
  | "propertyType"
  | "listingRelated"
  | "description"
  | "timeline"
  | "budget"
  | "consent";

export type ContactFormErrors = Partial<Record<ContactFormFieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+()\d\s.-]{7,30}$/;
const CONTACT_METHODS = new Set(["email", "phone", "either"]);

function value(formData: FormData, key: ContactFormFieldName) {
  const entry = formData.get(key);
  return typeof entry === "string" ? entry.trim() : "";
}

export function validateContactForm(formData: FormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = value(formData, "name");
  const email = value(formData, "email");
  const telephone = value(formData, "telephone");
  const preferredContactMethod = value(formData, "preferredContactMethod");
  const service = value(formData, "service");
  const location = value(formData, "location");
  const propertyType = value(formData, "propertyType");
  const listingRelated = value(formData, "listingRelated");
  const description = value(formData, "description");
  const timeline = value(formData, "timeline");
  const budget = value(formData, "budget");

  if (name.length < 2) errors.name = "Enter your name using at least 2 characters.";
  else if (name.length > contactFormLimits.name) errors.name = `Keep your name under ${contactFormLimits.name} characters.`;

  if (!email) errors.email = "Enter an email address.";
  else if (email.length > contactFormLimits.email || !EMAIL_PATTERN.test(email)) errors.email = "Enter a valid email address.";

  if (telephone && !PHONE_PATTERN.test(telephone)) errors.telephone = "Enter a valid telephone number using 7 to 30 characters.";
  if (preferredContactMethod === "phone" && !telephone) errors.telephone = "Enter a telephone number when phone is your preferred contact method.";

  if (!CONTACT_METHODS.has(preferredContactMethod)) errors.preferredContactMethod = "Choose how you prefer to be contacted.";
  if (!service) errors.service = "Choose a service.";
  else if (service.length > contactFormLimits.service) errors.service = "Choose a valid service.";
  if (!location) errors.location = "Enter a city or postal code.";
  else if (location.length > contactFormLimits.location) errors.location = `Keep the location under ${contactFormLimits.location} characters.`;
  if (!propertyType) errors.propertyType = "Choose a property type.";
  else if (propertyType.length > contactFormLimits.propertyType) errors.propertyType = "Choose a valid property type.";
  if (!new Set(["yes", "no", "unsure"]).has(listingRelated)) errors.listingRelated = "Choose whether this project relates to selling or listing a property.";
  if (description.length < 20) errors.description = "Describe the project using at least 20 characters.";
  else if (description.length > contactFormLimits.description) errors.description = `Keep the description under ${contactFormLimits.description} characters.`;
  if (timeline.length > contactFormLimits.timeline) errors.timeline = `Keep the timeline under ${contactFormLimits.timeline} characters.`;
  if (budget.length > contactFormLimits.budget) errors.budget = `Keep the budget range under ${contactFormLimits.budget} characters.`;
  if (formData.get("consent") !== "yes") errors.consent = "Acknowledge the privacy notice before submitting.";

  return errors;
}
