import * as React from "react";
import { cn } from "@/utils/cn";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "h-9 w-full rounded-lg bg-base/60 px-3 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-white/10",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
