// customized: signature sculptural pill buttons with tactile lift & emerald hover glow
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold tracking-tight transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-fg text-bg shadow-[0_8px_24px_-10px_color-mix(in_oklch,var(--fg)_40%,transparent)] hover:-translate-y-0.5 hover:bg-cta-yellow hover:text-cta-yellow-fg hover:shadow-[0_14px_30px_-8px_color-mix(in_oklch,var(--cta-yellow)_65%,transparent)] active:translate-y-0 active:scale-[0.98]",
        secondary:
          "border border-border bg-surface text-fg hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent-soft hover:text-accent active:translate-y-0 active:scale-[0.98]",
        outline:
          "border border-border bg-surface-elevated/70 text-fg backdrop-blur-md hover:-translate-y-0.5 hover:border-accent hover:bg-accent-soft hover:text-accent active:translate-y-0 active:scale-[0.98]",
        ghost:
          "bg-transparent text-fg-muted hover:bg-surface hover:text-fg",
        glass:
          "floating-pill text-fg hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent active:translate-y-0",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-[13px]",
        lg: "h-12 pl-6 pr-2.5 text-sm",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
