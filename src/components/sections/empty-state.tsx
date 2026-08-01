import { ButtonLink, Heading } from "@/components/ui";

export interface EmptyStateProps {
  actionHref?: string;
  actionLabel?: string;
  heading: string;
  message: string;
}

export function EmptyState({ actionHref, actionLabel, heading, message }: EmptyStateProps) {
  return (
    <div className="rounded-card border border-border bg-surface p-7 shadow-card sm:p-9">
      <Heading as="h2" level="h3">{heading}</Heading>
      <p className="mt-4 max-w-3xl text-muted">{message}</p>
      {actionHref && actionLabel ? <ButtonLink className="mt-6" href={actionHref}>{actionLabel}</ButtonLink> : null}
    </div>
  );
}
