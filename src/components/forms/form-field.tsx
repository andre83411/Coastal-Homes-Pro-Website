import type { ReactNode } from "react";

export interface FormFieldProps {
  children: ReactNode;
  description?: string;
  error?: string;
  id: string;
  label: string;
  required?: boolean;
}

export function FormField({
  children,
  description,
  error,
  id,
  label,
  required = false,
}: FormFieldProps) {
  return (
    <div>
      <label className="block font-extrabold" htmlFor={id}>
        {label}
        {required ? (
          <span className="ml-2 text-sm font-bold text-muted">(required)</span>
        ) : (
          <span className="ml-2 text-sm font-bold text-muted">(optional)</span>
        )}
      </label>
      {description ? (
        <p className="mb-0 mt-1 text-sm leading-6 text-muted" id={`${id}-description`}>
          {description}
        </p>
      ) : null}
      <div className="mt-2">{children}</div>
      {error ? (
        <p className="mb-0 mt-2 font-bold text-red-700" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
