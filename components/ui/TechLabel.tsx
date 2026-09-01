import React from "react";
import { cn } from "@/lib/utils";

interface TechLabelProps {
  children: React.ReactNode;
  variant?: "default" | "inverted" | "dim" | "bordered";
  className?: string;
  size?: "xs" | "sm" | "md";
}

export const TechLabel: React.FC<TechLabelProps> = ({
  children,
  variant = "default",
  className,
  size = "xs",
}) => {
  const sizeClasses = {
    xs: "text-[10px] tracking-widest py-0.5 px-1.5",
    sm: "text-xs tracking-wider py-1 px-2",
    md: "text-sm tracking-wide py-1 px-2.5",
  };

  const variantClasses = {
    default:
      "bg-surface-100 dark:bg-surface-900/80 text-surface-700 dark:text-surface-400 border border-surface-300 dark:border-surface-800",
    inverted:
      "bg-black dark:bg-white text-white dark:text-black font-semibold border border-black dark:border-white",
    dim:
      "bg-transparent text-surface-600 dark:text-surface-400 border border-surface-300 dark:border-surface-800/50",
    bordered:
      "bg-white/90 dark:bg-black/50 text-surface-800 dark:text-surface-300 border border-surface-300 dark:border-surface-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-sans uppercase select-none transition-colors duration-150 font-medium",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
