import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", hasError = false, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        aria-invalid={hasError || props["aria-invalid"]}
        className={cn(
          "flex h-10 w-full rounded-lg border bg-surface-elevated px-3.5 py-2 text-sm text-foreground",
          "placeholder:text-subtle-foreground transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-offset-surface",
          "disabled:cursor-not-allowed disabled:opacity-50",
          hasError
            ? "border-danger/70 focus-visible:border-danger focus-visible:ring-danger/30"
            : "border-border hover:border-border-strong focus-visible:border-primary focus-visible:ring-primary/30",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
