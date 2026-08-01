export type DeploymentEnvironment = "development" | "preview" | "production";

export function getDeploymentEnvironment(): DeploymentEnvironment {
  const vercelEnvironment = process.env.VERCEL_ENV;
  if (vercelEnvironment === "production") return "production";
  if (vercelEnvironment === "preview") return "preview";
  if (vercelEnvironment === "development") return "development";

  const netlifyContext = process.env.CONTEXT;
  if (netlifyContext === "production") return "production";
  if (netlifyContext === "deploy-preview" || netlifyContext === "branch-deploy") {
    return "preview";
  }
  if (netlifyContext === "dev") return "development";

  const cloudflareBranch = process.env.CF_PAGES_BRANCH;
  if (cloudflareBranch) {
    return cloudflareBranch === "main" ? "production" : "preview";
  }

  return process.env.NODE_ENV === "production" ? "production" : "development";
}
