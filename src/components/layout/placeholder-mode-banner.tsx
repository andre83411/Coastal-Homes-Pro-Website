export interface PlaceholderModeBannerProps {
  enabled: boolean;
}

export function PlaceholderModeBanner({ enabled }: PlaceholderModeBannerProps) {
  if (!enabled) return null;

  const label =
    process.env.NODE_ENV === "development"
      ? "DEVELOPMENT PLACEHOLDER MODE"
      : "UNVERIFIED PLACEHOLDER MODE";

  return (
    <aside
      aria-label="Placeholder mode warning"
      className="border-b-2 border-amber-950 bg-amber-300 px-4 py-3 text-center text-sm font-extrabold leading-6 text-amber-950 sm:text-base"
    >
      {label} — sample content is unverified and must not be published as client
      information.
    </aside>
  );
}
