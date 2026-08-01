# Optional Analytics Guide

The starter includes a small provider-neutral conversion-event layer. Analytics is disabled by default, no analytics package is installed, and no analytics script is requested unless a complete provider configuration is present and the configured consent condition is satisfied.

Legal consent, notice, retention, and data-processing requirements depend on the client, visitor jurisdiction, provider, hosting arrangement, and exact configuration. This guide is technical documentation, not legal advice. Obtain an appropriate privacy and consent review before production use.

## Disabled-by-default behavior

The default environment configuration is:

```dotenv
ANALYTICS_PROVIDER=none
ANALYTICS_CONSENT_MODE=required
PLAUSIBLE_SCRIPT_SRC=
GOOGLE_ANALYTICS_MEASUREMENT_ID=
```

With `ANALYTICS_PROVIDER=none`:

- No Plausible or Google script is rendered or downloaded.
- No analytics client bridge is added to the page.
- Conversion data attributes remain inert.
- No cookie banner or analytics consent control is displayed.
- Form and link behavior remains unchanged.

Provider identifiers are intentionally kept in environment configuration. They are public browser-visible values rather than secrets, but environment configuration makes each client’s choice removable and keeps it out of reusable business content. Never put API secrets, service-account credentials, or private tokens in these variables.

## Supported integration pattern

### Privacy-focused provider: Plausible

Create the client’s site in Plausible and copy the current site-specific script URL from its installation settings:

```dotenv
ANALYTICS_PROVIDER=plausible
ANALYTICS_CONSENT_MODE=required
PLAUSIBLE_SCRIPT_SRC=https://plausible.io/js/pa-REPLACE.js
```

The script URL shown above is only a format example. Use the value Plausible actually provides. Root-relative HTTPS proxy URLs are also supported when a proxy has been reviewed and configured correctly.

The adapter disables Plausible’s automatic pageviews and sends only the five documented custom events. Do not enable Plausible’s automatic form-submission or outbound-link measurements, because they would broaden collection and duplicate the starter’s explicit events.

### Google Analytics 4 alternative

Use a dedicated GA4 web data stream and its public measurement ID:

```dotenv
ANALYTICS_PROVIDER=google-analytics
ANALYTICS_CONSENT_MODE=required
GOOGLE_ANALYTICS_MEASUREMENT_ID=G-XXXXXXXXXX
```

The adapter disables automatic pageview sending, Google Signals, and ad-personalization signals in its initial configuration. It sends only the named conversion events. Do not add Google Tag Manager, advertising tags, enhanced measurement, user IDs, or additional parameters without a separate privacy and implementation review.

### Consent modes

`ANALYTICS_CONSENT_MODE=required` is the safe default. In this mode, the provider script does not load until the browser has both received consent and notified the analytics loader. A consent interface is deliberately not included because the correct wording, controls, categories, persistence, and withdrawal behavior depend on the client and jurisdiction.

An approved consent tool can grant consent by setting this first-party cookie and dispatching the event:

```js
document.cookie = "analytics_consent=granted; Path=/; Max-Age=31536000; SameSite=Lax; Secure";
window.dispatchEvent(
  new CustomEvent("local-business:analytics-consent", {
    detail: { granted: true },
  }),
);
```

To withdraw consent, delete the cookie, dispatch the same event with `granted: false`, and reload the page so an already downloaded provider script cannot continue operating:

```js
document.cookie = "analytics_consent=; Path=/; Max-Age=0; SameSite=Lax; Secure";
window.dispatchEvent(
  new CustomEvent("local-business:analytics-consent", {
    detail: { granted: false },
  }),
);
window.location.reload();
```

Use `ANALYTICS_CONSENT_MODE=always` only after a qualified review concludes that the configured provider and jurisdictions do not require prior consent. This mode loads the configured provider after the page becomes interactive. It does not mean that privacy notices, contractual terms, or opt-out rights are unnecessary.

## Conversion events

| Event | Trigger |
|---|---|
| `phone_click` | A configured `tel:` conversion link is clicked. |
| `quote_click` | A primary request-a-quote action is clicked. |
| `form_submit_success` | The configured form provider returns a successful response. |
| `scheduling_click` | The configured external scheduling link is clicked. |
| `review_platform_click` | The configured external review-platform link is clicked. |

Plausible receives readable equivalents such as `Phone Click`; GA4 receives the snake-case names above. No event includes custom properties, field values, link text, destination URLs, or user identifiers.

The form success event is not emitted for validation failures, network failures, disabled development forms, or honeypot submissions. Clicking the submit button alone is not counted as a successful inquiry.

## Privacy limitations

The starter does not send names, telephone numbers, email addresses, project descriptions, street addresses, cities, postal codes, form values, or other intentionally supplied personal information as event parameters.

Enabling a third-party analytics script still causes the visitor’s browser to contact that provider. The provider may process technical request data such as an IP address, user agent, timestamp, referrer, or current page URL according to its service and configuration. A privacy-focused label does not eliminate the need to review the provider’s current documentation, contract, data-processing terms, hosting regions, retention, and client privacy policy.

Do not place personal information in page URLs, query strings, analytics identifiers, event names, element attributes, or custom dimensions. Do not extend the adapters with form values or free-text properties.

## Consent considerations

- Determine which visitors and jurisdictions the client serves.
- Review whether the provider uses cookies, local storage, fingerprinting, cross-site identifiers, or advertising features in the selected configuration.
- Update the privacy policy to identify the provider, purposes, legal basis, retention, recipients, and available controls where required.
- Obtain prior consent when required before the provider script loads.
- Make withdrawal as easy as granting consent and prevent future loading after withdrawal.
- Keep analytics disabled until the consent and disclosure implementation has been approved.
- Do not add an intrusive banner merely because the code supports analytics; add a proportionate, accessible consent interface only when the actual configuration requires it.

## Testing events

Use a provider test property or test site rather than a client’s live reports.

1. Configure exactly one provider and rebuild or restart the application.
2. For consent-required testing, set the documented cookie and dispatch the consent event through an approved test control or browser console.
3. Confirm that no provider script or event request occurs before consent.
4. Open the browser Network panel and filter for `plausible`, `api/event`, `googletagmanager`, or `collect` as appropriate.
5. Click one tracked telephone, quote, scheduling, or review-platform link. Avoid completing external navigation where it could create a real appointment or side effect.
6. For form success, use only an explicitly configured test form endpoint and confirm the provider returned success.
7. Verify the expected event name in the provider’s real-time or debug view.
8. Confirm the event payload contains no form values, contact details, locations, URLs containing personal data, or custom properties.
9. Check that automatic pageview and enhanced-measurement events are absent.
10. Test consent withdrawal and reload before confirming that later pages make no provider requests.

Localhost may be ignored by provider bot or domain filtering. Follow the provider’s current test guidance rather than weakening production privacy settings.

## Removing analytics completely

The normal removal path is to set:

```dotenv
ANALYTICS_PROVIDER=none
```

Then remove the unused provider variables from the deployment, rebuild, and confirm that the generated page contains no Plausible, Google tag, analytics initialization, or analytics consent client code.

For source-level removal, delete `src/components/analytics`, `src/lib/analytics`, and `src/types/analytics.ts`; remove `<Analytics />` from `src/app/layout.tsx`; remove `analyticsEvent` and `data-analytics-event` attributes; and remove the form’s `emitConversionEvent` call. Also remove the analytics variables and documentation. The site’s content, navigation, calls, quote links, scheduling links, review links, and contact form will continue working normally.
