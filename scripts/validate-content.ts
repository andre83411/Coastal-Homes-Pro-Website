import { businessConfig } from "../src/content/business";

interface PlaceholderFinding {
  path: string;
  reason: string;
}

const findings: PlaceholderFinding[] = [];
const productionCheck = process.argv.includes("--production");

function inspect(value: unknown, path: string) {
  if (typeof value === "string") {
    if (value.includes("[PLACEHOLDER]")) {
      findings.push({ path, reason: "contains a [PLACEHOLDER] marker" });
    }
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => inspect(item, `${path}[${index}]`));
    return;
  }

  if (!value || typeof value !== "object") return;

  for (const [key, item] of Object.entries(value)) {
    const itemPath = path ? `${path}.${key}` : key;
    if (key === "isPlaceholder" && item === true) {
      findings.push({ path: itemPath, reason: "is still marked true" });
    } else {
      inspect(item, itemPath);
    }
  }
}

inspect(businessConfig, "businessConfig");

const reservedChecks = [
  [businessConfig.contact.email.endsWith("@example.com"), "businessConfig.contact.email", "uses example.com"],
  [new URL(businessConfig.contact.websiteUrl).hostname === "example.com", "businessConfig.contact.websiteUrl", "uses example.com"],
  [new URL(businessConfig.seo.siteUrl).hostname === "example.com", "businessConfig.seo.siteUrl", "uses example.com"],
] as const;

for (const [matches, path, reason] of reservedChecks) {
  if (matches && !findings.some((finding) => finding.path === path)) {
    findings.push({ path, reason });
  }
}

const uniqueFindings = Array.from(
  new Map(findings.map((finding) => [`${finding.path}:${finding.reason}`, finding])).values(),
);
const isVerified = businessConfig.contentStatus === "verified";

if (isVerified && uniqueFindings.length > 0) {
  console.error("\nContent validation failed: the site is marked verified but placeholder values remain.\n");
  uniqueFindings.forEach((finding) => {
    console.error(`- ${finding.path}: ${finding.reason}`);
  });
  console.error("\nReplace or remove every finding before building a verified client site.\n");
  process.exitCode = 1;
} else if (!isVerified) {
  const context = productionCheck ? "production build" : "content check";
  console.warn(`\nPLACEHOLDER MODE: ${context} is using unverified starter content.`);
  console.warn(`${uniqueFindings.length} placeholder or reserved-value finding(s) remain.`);
  uniqueFindings.slice(0, 12).forEach((finding) => {
    console.warn(`- ${finding.path}: ${finding.reason}`);
  });
  if (uniqueFindings.length > 12) {
    console.warn(`- …and ${uniqueFindings.length - 12} more.`);
  }
  console.warn(
    "The site remains non-indexable. Run npm run validate:content after customization, then set contentStatus to verified only after review.\n",
  );
} else {
  console.log("Content validation passed: verified mode contains no placeholder markers.");
}
