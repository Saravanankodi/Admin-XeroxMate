import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "warning"
  | "danger"
  | "inverse"
| "success";

export type ButtonSize = "xs" | "sm" | "md";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  iconOnly?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white hover:bg-primary/80",
  secondary: "bg-brand-soft text-brand hover:bg-brand-tint",
  ghost: "text-ink-soft hover:bg-brand-soft hover:text-brand",
  warning: "bg-warning-soft text-warning-strong hover:bg-warning-soft/70",
  danger: "bg-danger-soft text-danger-strong hover:bg-danger/20",
  success: "bg-success-strong text-white hover:bg-success/90",
  inverse: "bg-white text-brand hover:bg-white/90",
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: "h-7 px-2 text-xs",
  sm: "h-9 px-3",
  md: "h-10 px-4",
};

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  className?: string;
}

export function buttonClassName({
  variant = "primary",
  size = "md",
  iconOnly = false,
  className,
}: ButtonStyleOptions = {}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-panel font-display text-sm font-semibold transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    iconOnly && (size === "xs" ? "w-7 px-0" : size === "sm" ? "w-9 px-0" : "w-10 px-0"),
    className,
  );
}

export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  iconOnly = false,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, iconOnly, className })}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
