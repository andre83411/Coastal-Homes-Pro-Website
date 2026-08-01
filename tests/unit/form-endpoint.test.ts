import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";

import { getContactFormSettings } from "../../src/lib/form-endpoint";

const originalEnvironment = {
  CONTACT_FORM_ENDPOINT: process.env.CONTACT_FORM_ENDPOINT,
  CONTACT_FORM_TEST_ENDPOINT: process.env.CONTACT_FORM_TEST_ENDPOINT,
  VERCEL_ENV: process.env.VERCEL_ENV,
};

afterEach(() => {
  for (const [key, value] of Object.entries(originalEnvironment)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

describe("getContactFormSettings", () => {
  it("accepts an HTTPS development test endpoint", () => {
    process.env.CONTACT_FORM_TEST_ENDPOINT = "https://forms.example.test/submission";
    const settings = getContactFormSettings({});

    assert.equal(settings.testMode, true);
    assert.equal(settings.endpoint, "https://forms.example.test/submission");
  });

  it("rejects insecure development endpoints", () => {
    process.env.CONTACT_FORM_TEST_ENDPOINT = "http://forms.example.test/submission";
    assert.throws(
      () => getContactFormSettings({}),
      /CONTACT_FORM_TEST_ENDPOINT must be a valid HTTPS form endpoint/,
    );
  });

  it("uses the test endpoint for a Vercel preview deployment", () => {
    process.env.VERCEL_ENV = "preview";
    process.env.CONTACT_FORM_TEST_ENDPOINT = "https://forms.example.test/preview";
    process.env.CONTACT_FORM_ENDPOINT = "https://forms.example.test/production";

    const settings = getContactFormSettings({});

    assert.equal(settings.testMode, true);
    assert.equal(settings.endpoint, "https://forms.example.test/preview");
  });

  it("uses the production endpoint only for a Vercel production deployment", () => {
    process.env.VERCEL_ENV = "production";
    process.env.CONTACT_FORM_TEST_ENDPOINT = "https://forms.example.test/preview";
    process.env.CONTACT_FORM_ENDPOINT = "https://forms.example.test/production";

    const settings = getContactFormSettings({});

    assert.equal(settings.testMode, false);
    assert.equal(settings.endpoint, "https://forms.example.test/production");
  });
});
