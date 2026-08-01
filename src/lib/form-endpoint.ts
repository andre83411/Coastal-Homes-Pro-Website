import type { IntegrationConfig } from "@/types/business";

import { getDeploymentEnvironment } from "@/lib/deployment-environment";

export interface ContactFormSettings {
  testMode: boolean;
  endpoint?: string;
}

function validateEndpoint(value: string | undefined, variableName: string) {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") {
      throw new Error("must use HTTPS");
    }
    return url.toString();
  } catch (error) {
    const reason = error instanceof Error ? error.message : "invalid URL";
    throw new Error(`${variableName} must be a valid HTTPS form endpoint (${reason}).`);
  }
}

export function getContactFormSettings(
  integrations: IntegrationConfig,
): ContactFormSettings {
  const testMode = getDeploymentEnvironment() !== "production";

  if (testMode) {
    return {
      testMode,
      endpoint: validateEndpoint(
        process.env.CONTACT_FORM_TEST_ENDPOINT,
        "CONTACT_FORM_TEST_ENDPOINT",
      ),
    };
  }

  return {
    testMode,
    endpoint: validateEndpoint(
      process.env.CONTACT_FORM_ENDPOINT ?? integrations.formEndpoint,
      "CONTACT_FORM_ENDPOINT",
    ),
  };
}
