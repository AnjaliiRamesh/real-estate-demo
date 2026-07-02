import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { forwardRef } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white hover:bg-primary/90 shadow-soft hover:shadow-medium active:scale-[0.98]",
        secondary:
          "bg-white text-text border border-border hover:bg-background shadow-soft hover:shadow-medium active:scale-[0.98]",
        accent:
          "bg-accent text-white hover:bg-accent/90 shadow-soft hover:shadow-medium active:scale-[0.98]",
        ghost: "text-text hover:bg-black/5",
        outline:
          "border border-white/20 text-white hover:bg-white/10 active:scale-[0.98]",
      },
      size: {
        sm: "h-10 px-4 text-sm rounded-[12px]",
        md: "h-12 px-6 text-sm rounded-[12px]",
        lg: "h-14 px-8 text-base rounded-[12px]",
        icon: "h-10 w-10 rounded-[12px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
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
