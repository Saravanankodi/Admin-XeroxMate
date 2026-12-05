import type { HTMLAttributes, LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface FieldProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Field({ children, className, ...props }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)} {...props}>
      {children}
    </div>
  );
}

export interface FormLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
}

export function FormLabel({ children, className, ...props }: FormLabelProps) {
  return (
    <label
      className={cn(
        "font-display text-xs font-semibold uppercase tracking-label text-ink-soft",
        className,
      )}
      {...props}
    >
      {children}
    </label>
  );
}

export interface FormErrorProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

export function FormError({ children, className, ...props }: FormErrorProps) {
  return (
    <p
      role="alert"
      className={cn("font-body text-xs text-danger-strong", className)}
      {...props}
    >
      {children}
    </p>
  );
}
