import type { ReactNode } from "react";

export type BadgeVariant = "primary" | "secondary" | "neutral" | "glass";

export interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary:
    "bg-primary/12 text-primary border border-primary/25 dark:bg-primary/20",
  secondary:
    "bg-secondary/15 text-amber-700 border border-secondary/30 dark:text-amber-300",
  neutral:
    "bg-surface-elevated text-muted border border-border",
  glass:
    "bg-white/15 text-white border border-white/25 backdrop-blur-md",
};

export function Badge({
  variant = "primary",
  className = "",
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
