import React from "react";
import { cn } from "../../utils/cn";

export const Input = React.forwardRef(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full group">
        {label && (
          <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 group-focus-within:text-brand-primary transition-colors">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "px-4 py-3 rounded-xl border border-ui-border dark:border-ui-border-dark bg-white dark:bg-gray-900 text-gray-900 dark:text-white",
            "focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary",
            "transition-all duration-200 ease-in-out placeholder:text-gray-400",
            error &&
              "border-brand-red focus:ring-brand-red/20 focus:border-brand-red",
            className
          )}
          {...props}
        />
        {error && (
          <span className="text-xs font-medium text-brand-red flex items-center gap-1">
            • {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
