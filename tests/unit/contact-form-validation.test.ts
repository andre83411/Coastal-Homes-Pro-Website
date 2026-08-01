import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { validateContactForm } from "../../src/lib/contact-form-validation";

function validFormData() {
  const data = new FormData();
  data.set("name", "Test Visitor");
  data.set("email", "visitor@example.test");
  data.set("preferredContactMethod", "email");
  data.set("service", "home-staging-organization");
  data.set("location", "Test City");
  data.set("propertyType", "single-family-home");
  data.set("listingRelated", "no");
  data.set("description", "A sufficiently detailed test project description.");
  data.set("consent", "yes");
  return data;
}

describe("validateContactForm", () => {
  it("accepts a complete, valid inquiry", () => {
    assert.deepEqual(validateContactForm(validFormData()), {});
  });

  it("reports required fields and conditional telephone validation", () => {
    const data = validFormData();
    data.set("name", "");
    data.set("email", "not-an-email");
    data.set("preferredContactMethod", "phone");
    data.delete("telephone");
    data.delete("consent");

    const errors = validateContactForm(data);
    assert.match(errors.name ?? "", /at least 2 characters/);
    assert.match(errors.email ?? "", /valid email/);
    assert.match(errors.telephone ?? "", /preferred contact method/);
    assert.match(errors.consent ?? "", /privacy notice/);
  });
});
