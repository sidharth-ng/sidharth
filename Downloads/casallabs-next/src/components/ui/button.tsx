import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-display text-sm font-bold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[#FF4D00] text-white hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(255,77,0,0.35)] hover:bg-[#ff6520] active:translate-y-0",
        ghost:
          "bg-transparent border border-white/10 text-[#F5F5F0] hover:border-[#FF4D00] hover:text-[#FF4D00] hover:-translate-y-0.5",
        outline:
          "border border-[#FF4D00] text-[#FF4D00] hover:bg-[rgba(255,77,0,0.08)]",
      },
      size: {
        sm: "h-9 px-5 text-xs",
        default: "h-11 px-6",
        lg: "h-12 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
