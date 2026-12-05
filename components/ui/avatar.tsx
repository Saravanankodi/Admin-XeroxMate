import { cn } from "@/lib/cn";
import { getInitials } from "@/utils/initials";

export type AvatarSize = "sm" | "md" | "lg";

export interface AvatarProps {
  name: string;
  src?: string;
  size?: AvatarSize;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-14 text-lg",
};

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const baseClasses = cn(
    "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-tint font-display font-bold text-brand",
    sizeClasses[size],
    className,
  );

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={name} className={cn(baseClasses, "object-cover")} />
    );
  }

  return (
    <span aria-label={name} role="img" className={baseClasses}>
      {getInitials(name)}
    </span>
  );
}
