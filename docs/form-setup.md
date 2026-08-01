# Contact Form Setup

## Selected default provider

The starter uses **Formspree** as its default external form endpoint. A standard
HTML `<form method="POST">` provides the no-JavaScript path. When JavaScript is
available, the same form submits with `fetch` and requests JSON so the website
can display inline success or failure feedback.

Formspree is a suitable starter default because it accepts plain HTML form
posts, handles submission processing and spam filtering outside this repository,
and does not require an email API secret in browser code. The form fields and
endpoint remain replaceable; the UI is not coupled to a Formspree component
library.

Official resources:

- [Formspree](https://formspree.io/)
- [Formspree help center](https://help.formspree.io/hc/en-us)

Provider features, quotas, retention, and account requirements can change.
Confirm the current official documentation for the selected account before
launch. This guide intentionally does not state provider prices.

## Setup steps

1. Create a Formspree project and a form for the client.
2. Configure the verified notification recipient in Formspree.
3. Copy the public endpoint, normally shaped like
   `https://formspree.io/f/{form-id}`.
4. Configure required-field and validation rules at the provider boundary for
   name, email, preferred contact method, service, location, project description,
   and consent. Mirror the length limits in
   `src/lib/contact-form-validation.ts` where the provider supports them.
5. Enable Formspree’s appropriate spam protection and restrict accepted origins
   to the client’s production domain when that option is available.
6. Configure the production deployment variable `CONTACT_FORM_ENDPOINT`.
7. Create a separate provider form for testing and configure its endpoint as
   `CONTACT_FORM_TEST_ENDPOINT` only in local or preview environments.
8. Confirm the form’s notification, reply-to, retention, and redirect behavior
   in the provider dashboard.
9. Review the visible privacy notice and the site privacy policy against the
   provider’s actual data handling before launch.

The endpoint URL is public by design—it is emitted as the form action. It is not
an email API credential. Do not place provider account tokens, webhook secrets,
SMTP credentials, or email API keys in `src/content`, `NEXT_PUBLIC_*` variables,
or client components.

## Environment and configuration values

```dotenv
CONTACT_FORM_ENDPOINT=https://formspree.io/f/production-form-id
CONTACT_FORM_TEST_ENDPOINT=https://formspree.io/f/test-form-id
```

- Production deployments use `CONTACT_FORM_ENDPOINT`, falling back to the public
  `businessConfig.integrations.formEndpoint` value when intentionally set.
- Development and recognized preview deployments use only
  `CONTACT_FORM_TEST_ENDPOINT`. They deliberately ignore the production endpoint
  and the content fallback.
- With no applicable endpoint, the form remains visible but its submit button is
  disabled and the status message states that no delivery occurred.
- Set `features.showContactForm` to `false` to remove the form cleanly.

Both endpoint variables must contain an HTTPS URL. Invalid values fail clearly.

## Validation model

The form has three complementary layers:

1. Semantic HTML constraints provide required fields, input types, patterns,
   autocomplete hints, and maximum lengths without JavaScript.
2. A small client enhancement adds the accessible error summary, field-specific
   messages, conditional telephone validation, and inline submission status.
3. Formspree is the trusted processing boundary. Configure matching required,
   allowlist, email, and length rules in the provider dashboard. Browser
   validation can always be bypassed and must not be treated as authoritative.

The fields are name, email, telephone, preferred contact method, service,
city/postal code, project description, preferred timeline, optional budget
range, and consent acknowledgement. The form does not request sensitive data.

## Test procedure

Never test against the production endpoint unless the client has explicitly
approved a real test inquiry.

1. Create a separate Formspree test form or another endpoint specifically
   intended for non-production delivery.
2. Set only `CONTACT_FORM_TEST_ENDPOINT` in `.env.local`.
3. Restart the development server.
4. Submit the empty form and confirm the error summary and field-level links.
5. Check email formatting, telephone conditional validation, field length
   limits, consent, keyboard operation, and screen-reader announcements.
6. Submit clearly labeled test data without personal or sensitive information.
7. Confirm one submission in the test provider inbox and its expected test
   notification destination.
8. Exercise a provider rejection or temporarily invalid test endpoint to verify
   failure feedback.
9. Remove the test endpoint when testing is complete.
10. Test the production endpoint once during an approved launch check, then
    confirm notification delivery and retention behavior.

With no test endpoint, nonproduction mode explicitly states that no message will
be delivered and disables submission.

## Spam handling

- The form includes a `_gotcha` honeypot field.
- Enable Formspree’s provider-side spam filtering and origin/domain restrictions.
- Configure server-side field rules; client validation is only for usability.
- Review the provider spam folder periodically for false positives.
- Add a CAPTCHA or accessible challenge only when observed abuse justifies the
  additional friction and privacy impact.
- If abuse becomes persistent, consider a trusted Next.js boundary with rate
  limiting, structured logs, and more specific allowlists.

Do not reveal to a suspected bot whether the honeypot caused a rejection.

## Expected provider limitations

- Submission content is processed and may be stored by a third party.
- Account quotas, retention, spam behavior, integrations, and feature access are
  controlled by the provider and may change.
- The public endpoint can be discovered; protection comes from filtering,
  validation, allowed origins, and provider abuse controls—not secrecy.
- Email notification delivery is not the same as guaranteed inbox placement.
- JavaScript-free submissions may use the provider’s confirmation or redirect
  experience unless a compatible redirect is configured.
- Provider-side field rules must be maintained alongside repository validation.
- Outages or CORS/configuration errors can prevent enhanced submissions.

Photo uploads are intentionally excluded. Adding them requires an approved
storage provider, file-type and size validation, malware considerations,
retention and deletion rules, access controls, privacy disclosures, and secure
notification handling.

## Replacing the provider later

The form uses ordinary named fields and `multipart/form-data`-compatible
`FormData`. To move to Basin or another hosted endpoint:

1. Create the replacement form and configure matching trusted-boundary rules.
2. Change `CONTACT_FORM_ENDPOINT` and the separate test endpoint.
3. Confirm the replacement provider’s honeypot field name, JSON response shape,
   allowed-origin behavior, success redirect, and error payload.
4. Update the small provider-response parser in `ContactForm` if necessary.
5. Repeat accessibility, spam, failure, and real-delivery testing.
6. Update this guide, `.env.example`, and the privacy policy.

The reusable field components and client validation do not otherwise depend on
Formspree.

## Scheduling-link-only setup

For a business that accepts only scheduled appointments:

1. Set `features.showContactForm` to `false`.
2. Set `features.showScheduling` to `true`.
3. Add the public scheduling URL to `integrations.schedulingUrl`.
4. Update the typed contact-page copy to explain the scheduling workflow.
5. Review the scheduler’s accessibility, privacy, availability, timezone, and
   confirmation behavior.

The contact page will remove the form and retain configured contact methods and
the scheduling action without an empty layout gap.

## Future Next.js email route

A future Route Handler using Resend or Postmark would receive the form on the
site’s server, validate every field again, enforce rate limits and a honeypot,
and then call the email provider with a server-only API key. That approach adds
control over schemas, branded messages, idempotency, logging, monitoring, retry
behavior, and CRM workflows, but it also adds operational and security work.

Such an API key must remain in a server environment variable without a
`NEXT_PUBLIC_` prefix. The route would need constrained parsing, safe logging,
abuse controls, structured failure responses, and deployment monitoring. It
should replace—not supplement with—a browser-side email API call.
