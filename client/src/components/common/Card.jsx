import React from "react";
import { cn } from "../../utils/cn";

export const Card = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        "bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
