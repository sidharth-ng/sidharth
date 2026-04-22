import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-pill border px-2.5 py-0.5 text-xs font-bold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "border-[rgba(255,77,0,0.25)] bg-[rgba(255,77,0,0.12)] text-[#FF4D00]",
        surface: "border-white/7 bg-[#111] text-[#555550]",
        outline: "border-white/7 text-[#A0A09A]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
