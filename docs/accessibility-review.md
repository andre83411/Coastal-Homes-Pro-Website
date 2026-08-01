# Accessibility review

Review date: July 31, 2026

This review targets WCAG 2.2 Level AA principles across the current reusable starter. It combines source review, computed-style checks, and browser inspection at desktop and mobile sizes. It is not a certification and does not claim full WCAG conformance. Every client customization still requires a launch-specific audit with final content, colors, images, integrations, and devices.

## Issues fixed

- Replaced the focus-ring color with a token that has stronger contrast on both the light page background and the dark inverse background. The measured ratios are 4.71:1 against white and 3.79:1 against the inverse background.
- Extended the global visible-focus treatment to native `summary` controls and added a component-level ring to FAQ disclosures.
- Kept the skip link as the first focusable page control and ensured every route exposes a stable `main#main-content` target with `tabIndex={-1}`.
- Refined mobile-menu focus restoration: dismissing the dialog or pressing Escape returns focus to the menu button, while navigation allows route focus to move to the destination page's main region.
- Made the mobile menu close for navigation, quote, and telephone actions. Its native modal dialog continues to prevent interaction with content behind it and body scrolling is restored on close.
- Removed mobile-menu business-name truncation so browser text enlargement cannot hide part of the name.
- Changed the mobile conversion area from a complementary landmark to a clearly labelled quick-contact navigation landmark.
- Gave mobile Call and Request a quote links contextual accessible names that include the configured business identity.
- Marked the contact form busy during submission and preserved both help text and error references for the required consent checkbox.
- Made form error-summary links identify their affected fields instead of repeating ambiguous browser validation messages.
- Added explicit error-summary link behavior that scrolls the affected control into view and requests focus.
- Added non-indexable, descriptive metadata to the custom not-found page.
- Declared the intentional smooth-scroll behavior to Next.js and retained the reduced-motion override that disables smooth scrolling and nonessential transitions when requested.

## Manual checks completed

- Reviewed semantic structure on the homepage, services overview, an individual service page, contact page, and custom not-found page. Each inspected route had one main landmark and one page-level heading, followed by a logical heading outline.
- Confirmed the skip link is the first interactive element, becomes visibly positioned when focused, and points to the stable main-content target.
- Inspected global focus styles on light and dark surfaces and computed key color combinations. Primary text/action contrast against white is 6.70:1, muted text against white is 7.58:1, and error text against its error background is 5.89:1.
- Opened the mobile menu at a 390-by-844 CSS-pixel viewport. Initial focus moved to the labelled Close navigation menu button, `aria-expanded` changed to true, the dialog opened modally, and background body scrolling was disabled.
- Pressed Escape in the mobile menu. The dialog closed, body scrolling was restored, `aria-expanded` returned to false, and focus returned to the Open navigation menu button.
- Followed a service link from the open mobile menu. The dialog closed, body scrolling was restored, and route focus landed on the destination `main` region.
- Followed the services overview to an enabled service detail page. The destination had a single descriptive heading, correctly labelled breadcrumb navigation, `aria-current="page"` on the final crumb, and a logical section outline.
- Followed the primary mobile quote action to the contact page and confirmed route focus landed on main content.
- Reviewed all quote-form labels, required and optional wording, autocomplete attributes, descriptions, length limits, and consent text. No sensitive data or photo upload is requested by the starter.
- Submitted the enabled development form empty. No network request or real message was sent. The error summary received focus, announced assertively, and all seven invalid controls exposed `aria-invalid="true"`, field-level messages, and linked descriptions.
- Confirmed the mobile conversion bar is in normal document flow rather than fixed over page content, form fields, or browser controls.
- Checked 390-pixel and 320-pixel layouts for horizontal overflow. The tested pages reflowed within the viewport, and visible links, buttons, disclosure controls, and form controls were not smaller than 24 by 24 CSS pixels.
- Reviewed informative and decorative image handling. Typed informative assets require meaningful alternative text; decorative assets require empty alternative text and are hidden from assistive technology by the shared image component.
- Inspected the custom not-found page at 320 by 700 CSS pixels. It had one main region, one page heading, purposeful recovery links, no horizontal overflow, and no undersized visible controls.
- Reviewed the error boundary source. It provides a page heading, explanatory status text, an explicit Try again button, and a homepage recovery link.
- Confirmed the viewport configuration permits browser zoom and does not set `maximum-scale` or `user-scalable=no`; CSS retains 100% text-size adjustment.

The in-app browser successfully exercised focus entry, Escape behavior, dialog opening and closing, route-focus movement, validation focus, and actionable navigation. Its synthetic Tab key did not reliably advance focus between successive controls, so an uninterrupted end-to-end Tab and Shift+Tab traversal remains listed below for a real browser/device check rather than being overstated here.

## Items requiring automated testing later

- Add axe-core or an equivalent accessibility engine when the approved testing setup is introduced, covering every public route and meaningful feature-flag combination.
- Add automated keyboard and focus assertions for skip-link activation, modal entry, modal containment, Escape dismissal, focus restoration, route changes, and error-summary links.
- Add automated color-contrast checks for every supported branding palette, including hover, focus, disabled, inverse, error, and link states.
- Add DOM assertions for one main landmark, heading order, unique accessible names, form label associations, valid ARIA references, breadcrumb state, and image alternative text.
- Add visual reflow coverage at 320 CSS pixels, 200% browser zoom, 400% text enlargement where applicable, landscape mobile, and high-contrast/forced-colors modes.
- Add regression checks for configurations with optional navigation, address, social, project, testimonial, review, scheduling, and integration content removed.
- Add a controlled test route or harness for rendering and operating the error boundary without introducing a production failure.

## Remaining limitations

- The placeholder business content is visibly marked but is not final client content. Link purpose, headings, alternative text, reading level, and legal text must be reviewed again after replacement.
- Brand colors are configuration-driven. The starter palette passes the sampled contrast checks, but the runtime configuration validator does not calculate contrast for a client's replacement palette.
- Native validation messages vary by browser and operating system. The custom summary adds field context, but localized wording and behavior require browser-specific verification.
- Form provider responses and scheduling, map, analytics, social, and review integrations are optional. Their external interfaces and failure states are outside this repository until configured and must be audited before launch.
- The error boundary was inspected in source but was not deliberately triggered in the production site during this review.
- No automated accessibility tooling was added, as requested. Manual review cannot reliably identify every standards failure.

## Items requiring real screen-reader or device testing before launch

- Complete an uninterrupted keyboard-only traversal with Tab and Shift+Tab in current Chrome, Safari, Firefox, and Edge, including the skip link, all header/footer links, FAQ disclosures, mobile menu, service navigation, form errors, and recovery pages.
- Test the modal menu with VoiceOver on iOS and macOS, TalkBack on Android, and at least one Windows screen reader such as NVDA. Confirm dialog announcement, focus containment, Escape or platform dismissal, and focus restoration.
- Confirm form label, required-state, description, error-summary, field-error, busy-state, success, and failure announcements with real screen readers and each supported form provider.
- Confirm error-summary links move both visual and assistive-technology focus to the intended fields in each target browser.
- Test at 200% browser zoom and with operating-system text-size enlargement on physical phones and tablets; verify no clipped navigation, obscured controls, or loss of content.
- Test Windows high-contrast/forced-colors mode, reduced motion, color inversion, and browser-level custom color preferences.
- Verify touch targets, reachable controls, orientation changes, virtual-keyboard behavior, and the mobile conversion area on representative iOS and Android devices.
- Re-audit final client images, alternative text, business claims, legal copy, destination-page purpose, configured integrations, and any consent experience immediately before launch.
