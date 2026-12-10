// customized: restyled with Living Vertex OKLCH tokens
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "border-border bg-surface text-fg-muted",
        accent: "border-accent/40 bg-accent/15 text-accent",
        clay: "border-clay/40 bg-clay/15 text-clay",
        outline: "border-border bg-transparent text-fg",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
