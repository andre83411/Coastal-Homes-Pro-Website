import { getAnalyticsConfig } from "@/lib/analytics/config";

export async function Analytics() {
  const config = getAnalyticsConfig();
  if (config.provider === "none") return null;

  const { AnalyticsLoader } = await import("./analytics-loader");

  return <AnalyticsLoader config={config} />;
}
