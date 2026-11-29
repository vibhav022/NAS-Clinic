"use client";

import { type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
}

type InputProps = FormFieldProps & InputHTMLAttributes<HTMLInputElement> & { as?: "input" };
type TextareaProps = FormFieldProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & { as: "textarea"; rows?: number };

export type FormInputProps = InputProps | TextareaProps;

const baseInputClasses =
  "w-full rounded-lg border border-[var(--color-navy)]/15 bg-white px-4 py-3 font-[family-name:var(--font-dm-sans)] text-[15px] text-[var(--color-charcoal)] placeholder:text-[var(--color-outline)] transition-all duration-150 outline-none focus:border-[var(--color-teal)] focus:shadow-[0_0_0_3px_rgba(15,143,141,0.12)]";

export function FormField(props: FormInputProps) {
  const { label, id, error, required, as, className, ...rest } = props;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--color-charcoal)]"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-[var(--color-teal)]">
            *
          </span>
        )}
      </label>

      {as === "textarea" ? (
        <textarea
          id={id}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={error ? true : undefined}
          aria-required={required}
          rows={(props as TextareaProps).rows ?? 4}
          className={cn(baseInputClasses, "resize-y", className)}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={error ? true : undefined}
          aria-required={required}
          className={cn(baseInputClasses, className)}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

      {error && (
        <p id={`${id}-error`} role="alert" className="text-[13px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

interface SelectFieldProps extends FormFieldProps {
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
}

export function SelectField({
  label,
  id,
  error,
  required,
  options,
  value,
  onChange,
  className,
}: SelectFieldProps & { className?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--color-charcoal)]"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-[var(--color-teal)]">
            *
          </span>
        )}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        aria-required={required}
        aria-invalid={error ? true : undefined}
        className={cn(
          baseInputClasses,
          "cursor-pointer appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM3NDc3N2UiIHN0cm9rZS13aWR0aD0iMiI+PHBhdGggZD0ibTYgOSA2IDYgNi02Ii8+PC9zdmc+')] bg-[right_1rem_center] bg-no-repeat pr-10",
          className
        )}
      >
        <option value="">Select an option</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p role="alert" className="text-[13px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
