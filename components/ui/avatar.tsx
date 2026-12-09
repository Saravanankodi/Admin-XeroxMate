import { cn } from "@/lib/cn";
import { getInitials } from "@/utils/initials";

export type AvatarSize = "sm" | "md" | "lg";
export type AvatarTone = "soft" | "brand" | "primary";

export interface AvatarProps {
  name: string;
  src?: string;
  size?: AvatarSize;
  tone?: AvatarTone;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-14 text-lg",
};

const toneClasses: Record<AvatarTone, string> = {
  soft: "bg-brand-tint text-brand",
  brand: "bg-brand text-white",
  primary: "bg-primary text-white",
};

export function Avatar({
  name,
  src,
  size = "md",
  tone = "soft",
  className,
}: AvatarProps) {
  const baseClasses = cn(
    "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-display font-bold",
    sizeClasses[size],
    toneClasses[tone],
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
