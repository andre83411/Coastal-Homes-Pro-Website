# Maintenance Checklist

Use this checklist after launch to keep the site accurate, reachable, secure, and useful. Record the date, reviewer, findings, changes made, and follow-up owner in the team's approved project system. Never record passwords, API keys, or customer submission contents in the repository.

## Responsibility key

- **Client:** Confirms business facts, approves claims and content, and owns business accounts.
- **Developer:** Reviews the site and repository, applies tested code/content changes, and coordinates deployment.
- **Hosting provider:** Supplies hosting, deployment, certificate, environment, log, and rollback capabilities.
- **External service:** Supplies form delivery, analytics, scheduling, maps, search, or other connected services.

## Monthly

- [ ] **Test the contact form — Developer + External service; Client confirms receipt.** Use a clearly labeled nonsensitive submission. Check validation, success/failure feedback, provider acceptance, recipient delivery, and spam handling. Delete test data when appropriate.
- [ ] **Check telephone and email links — Developer; Client verifies values.** Test representative `tel:` and `mailto:` links on mobile and desktop and confirm the displayed information is current.
- [ ] **Check important pages — Developer.** Open the homepage, services, at least one service detail, service areas, projects when enabled, contact, privacy, terms, not-found, and any current campaign destination. Review mobile and desktop presentation.
- [ ] **Review broken links — Developer.** Check primary navigation, footer, calls to action, breadcrumbs, images, downloads, and external destinations. Repair or deliberately redirect retired URLs.
- [ ] **Review leads or conversion events — Client + External service; Developer investigates implementation issues.** Confirm expected form, telephone, quote, scheduling, and review-platform events without collecting prohibited personal information.
- [ ] **Confirm business hours and temporary notices — Client; Developer publishes changes.** Remove expired announcements and verify holiday or seasonal changes before they take effect.

## Quarterly

- [ ] **Review content — Client + Developer.** Check descriptions, calls to action, team details, guarantees, statistics, project copy, testimonials, spelling, and visible placeholder labels. Remove stale or unsupported claims.
- [ ] **Review services and service areas — Client; Developer validates references.** Add, disable, or revise offerings and coverage without generating thin city pages. Confirm navigation and sitemap behavior.
- [ ] **Review image quality — Client + Developer.** Replace outdated or low-quality images, confirm publication permission and factual alt text, and inspect crops, compression, loading, and layout stability on mobile.
- [ ] **Review analytics — Client + External service; Developer verifies configuration.** Confirm the configured provider remains intentional, conversion events still work, no personal information is sent, and consent treatment remains appropriate for the configuration and jurisdiction.
- [ ] **Review accessibility regressions — Developer; real users or specialists as appropriate.** Check keyboard navigation, focus visibility, mobile menu, form errors, zoom/reflow, contrast, images, and representative automated axe tests. Do not claim full conformance from automated checks alone.
- [ ] **Check dependency updates — Developer.** Review current supported security and patch updates for direct dependencies. Read release notes, update deliberately in a branch, retain the lockfile, and run the full verification suite before deployment. Do not apply major upgrades automatically.

## Annually

- [ ] **Confirm domain renewal — Client + domain/DNS service.** Verify ownership, renewal status, billing contact, recovery contact, and access without placing credentials in project notes.
- [ ] **Confirm hosting billing — Client + Hosting provider.** Confirm the plan, payment method, account owner, renewal status, and required runtime support.
- [ ] **Confirm form-provider status — Client + External service; Developer tests delivery.** Verify the account, recipient, endpoint, spam controls, retention settings, and expected usage remain appropriate.
- [ ] **Confirm legal-policy review — Client + qualified professional.** Review privacy and terms text for the actual business, jurisdiction, form data, analytics, embeds, retention, and current practices. Starter legal text is not legal advice.
- [ ] **Confirm licenses and insurance wording — Client; Developer updates the site.** Verify exact wording, qualifiers, identifiers where appropriate, coverage statements, and expiry dates. Remove anything unverified or expired.
- [ ] **Review all credentials and claims — Client; Developer updates the site.** Reconfirm certifications, bonding, associations, guarantees, awards, statistics, ratings, review counts, and marketing claims from authoritative records.
- [ ] **Review owner and team information — Client; Developer updates the site.** Confirm names, roles, biographies, photographs, permissions, and current employment or affiliation.
- [ ] **Review backups and repository access — Client + Developer + Hosting provider.** Confirm the Git remote is accessible to authorized maintainers, protected account recovery methods are current, least-privilege access is enforced, and a known-good commit can be deployed. Review any host-provided backup or deployment-history capability using its current official documentation.

## After every maintenance change

- [ ] Review the diff and confirm only intended content or code changed.
- [ ] Run the checks appropriate to the change; meaningful changes should receive lint, type checking, content validation, relevant tests, and a production build.
- [ ] Inspect meaningful visual changes at mobile and desktop widths.
- [ ] Obtain client approval for factual claims, public contact information, photographs, testimonials, credentials, and legal text.
- [ ] Record the deployed commit, verification result, unresolved limitation, and next owner.
