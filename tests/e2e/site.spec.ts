import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { businessConfig } from "../../src/content";
import { services } from "../../src/content/services";

const enabledServices = services.filter((service) => service.enabled);

test("homepage loads and primary navigation works", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.locator('aside[aria-label="Placeholder mode warning"]'),
  ).toContainText("DEVELOPMENT PLACEHOLDER MODE");
  await expect(page.locator("main h1")).toBeVisible();
  await expect(page.getByRole("main")).toHaveAttribute("id", "main-content");

  await page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: "Services" })
    .click();

  await expect(page).toHaveURL(/\/services$/);
  await expect(page.locator("main h1")).toHaveText(
    businessConfig.pages.services.heading,
  );
});

test("service overview and every enabled generated service page load", async ({
  page,
}) => {
  await page.goto("/services");
  await expect(page.locator("main h1")).toBeVisible();

  for (const service of enabledServices) {
    const response = await page.goto(`/services/${service.slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main h1")).toHaveText(service.name);
    await expect(
      page.getByRole("navigation", { name: "Breadcrumb" }),
    ).toBeVisible();
  }
});

test("unknown service slug returns the custom not-found state", async ({ page }) => {
  const response = await page.goto("/services/not-a-configured-service");

  expect(response?.status()).toBe(404);
  await expect(page.locator("main h1")).toHaveText(
    "We could not find that page",
  );
});

test("mobile menu opens, closes, and supports keyboard controls", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const openButton = page.getByRole("button", { name: "Open navigation menu" });
  await openButton.focus();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog", { name: "Mobile navigation" });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "Close navigation menu" })).toBeFocused();
  await expect(openButton).toHaveAttribute("aria-expanded", "true");

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(openButton).toBeFocused();
  await expect(openButton).toHaveAttribute("aria-expanded", "false");

  await page.keyboard.press("Enter");
  await dialog.getByRole("link", { name: "Services" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.getByRole("main")).toBeFocused();
});

test("telephone targets are valid and quote links reach the form", async ({ page }) => {
  await page.goto("/");

  const telephoneTargets = await page.locator('a[href^="tel:"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute("href")),
  );
  expect(telephoneTargets.length).toBeGreaterThan(0);
  for (const target of telephoneTargets) {
    expect(target).toMatch(/^tel:\+[1-9]\d{7,14}$/);
  }

  await page.locator('main a[href="/request-a-quote"]').first().click();
  await expect(page).toHaveURL(/\/request-a-quote$/);
  await expect(page.getByRole("heading", { name: "Project inquiry" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Send request" })).toBeEnabled();
});

test("required form fields produce an accessible error summary", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send request" }).click();

  const summary = page.locator('[role="alert"][tabindex="-1"]');
  await expect(summary).toBeFocused();
  await expect(summary).toContainText("Review the highlighted fields");
  await expect(summary.getByRole("link")).toHaveCount(9);
  await expect(page.locator('[aria-invalid="true"]')).toHaveCount(9);
  await expect(page.getByLabel(/Name.*required/)).toHaveAttribute(
    "aria-describedby",
    /contact-name-error/,
  );
});

test("valid development form submission uses a mocked safe success state", async ({
  page,
}) => {
  let intercepted = false;
  await page.route("https://forms.example.test/submission", async (route) => {
    intercepted = true;
    expect(route.request().method()).toBe("POST");
    await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });
  await page.goto("/contact");

  await page.getByLabel(/Name.*required/).fill("Test Visitor");
  await page.getByLabel(/Email.*required/).fill("visitor@example.test");
  await page.getByLabel(/Preferred contact method.*required/).selectOption("email");
  await page.getByLabel(/Service requested.*required/).selectOption(enabledServices[0].slug);
  await page.getByLabel(/City or postal code.*required/).fill("Test City");
  await page.getByLabel(/Property type.*required/).selectOption("single-family-home");
  await page.getByLabel(/Related to selling or listing.*required/).selectOption("no");
  await page
    .getByLabel(/Project description.*required/)
    .fill("This is a safe automated test project description.");
  await page
    .getByLabel(/I acknowledge that the information I submit/)
    .check();
  await page.getByRole("button", { name: "Send request" }).click();

  await expect(page.getByRole("status")).toContainText(
    "Thanks. Your request was sent successfully.",
  );
  expect(intercepted).toBe(true);
});

test("custom not-found page provides recovery links", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");

  expect(response?.status()).toBe(404);
  await expect(page.locator("main h1")).toHaveText("We could not find that page");
  await expect(page.getByRole("link", { name: "Go to homepage" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(page.getByRole("link", { name: "Browse services" })).toHaveAttribute(
    "href",
    "/services",
  );
});

test("placeholder sitemap is safely empty and valid XML", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBe(true);
  const body = await response.text();

  expect(response.headers()["content-type"]).toContain("application/xml");
  expect(body).toContain("<urlset");
  expect(body).not.toContain("<url>");
});

test("responses include the baseline security headers", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();

  expect(headers["content-security-policy"]).toBe(
    "frame-ancestors 'none'; object-src 'none'; base-uri 'self'",
  );
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["strict-transport-security"]).toBe("max-age=31536000");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("public routes have no broken internal links or console errors", async ({ page }) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));

  const routes = [
    "/",
    "/about",
    "/services",
    ...enabledServices.map((service) => `/services/${service.slug}`),
    ...(businessConfig.features.showProjects && businessConfig.projects.length > 0
      ? ["/projects"]
      : []),
    ...(businessConfig.features.showServiceAreas && businessConfig.serviceAreas.length > 0
      ? ["/service-areas"]
      : []),
    "/contact",
    "/request-a-quote",
    "/contact/thank-you",
    "/privacy",
    "/terms",
  ];

  const internalHrefs = new Set<string>();
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), `${route} should resolve`).toBeLessThan(400);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")).filter(Boolean),
    );
    hrefs.forEach((href) => internalHrefs.add(href as string));
  }

  for (const href of internalHrefs) {
    const response = await page.request.get(href);
    expect(response.status(), `${href} should resolve`).toBeLessThan(400);
  }

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test("disabled optional homepage sections and navigation links are absent", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Recent projects" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Service areas" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Testimonials" })).toHaveCount(0);
  await expect(
    page
      .getByRole("navigation", { name: "Primary navigation" })
      .getByRole("link", { name: "Projects" }),
  ).toHaveCount(0);
});

for (const route of [
  "/",
  "/services",
  `/services/${enabledServices[0].slug}`,
  "/contact",
  "/this-page-does-not-exist",
]) {
  test(`${route} has no serious or critical axe violations`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const highImpactViolations = results.violations.filter(
      (violation) => violation.impact === "serious" || violation.impact === "critical",
    );

    expect(highImpactViolations).toEqual([]);
  });
}
