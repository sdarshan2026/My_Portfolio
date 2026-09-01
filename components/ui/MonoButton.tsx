"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface MonoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isActive?: boolean;
  external?: boolean;
  prefixSymbol?: string;
  suffixSymbol?: string;
}

export const MonoButton = React.forwardRef<HTMLButtonElement, MonoButtonProps>(
  (
    {
      children,
      className,
      href,
      variant = "outline",
      size = "md",
      isActive = false,
      external = false,
      prefixSymbol,
      suffixSymbol,
      onClick,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: "text-xs px-2.5 py-1.5 font-sans tracking-wider font-medium",
      md: "text-xs sm:text-sm px-3.5 py-2 font-sans tracking-wider font-medium",
      lg: "text-sm px-5 py-3 font-sans tracking-widest font-semibold",
    };

    const variantClasses = {
      primary:
        "bg-black dark:bg-white text-white dark:text-black border border-black dark:border-white hover:bg-surface-800 dark:hover:bg-surface-200 active:opacity-90 font-medium",
      secondary:
        "bg-surface-100 dark:bg-surface-900 text-surface-800 dark:text-surface-200 border border-surface-300 dark:border-surface-800 hover:border-black dark:hover:border-surface-600 hover:text-black dark:hover:text-white",
      outline: cn(
        "bg-white/80 dark:bg-black/60 backdrop-blur-sm text-surface-800 dark:text-surface-300 border border-surface-300 dark:border-surface-800 hover:border-black dark:hover:border-surface-400 hover:text-black dark:hover:text-white hover:bg-surface-50 dark:hover:bg-surface-900 transition-all duration-150",
        isActive &&
          "bg-black dark:bg-white text-white dark:text-black border-black dark:border-white hover:bg-surface-800 dark:hover:bg-surface-200 font-semibold"
      ),
      ghost:
        "bg-transparent text-surface-600 dark:text-surface-400 border border-transparent hover:text-black dark:hover:text-white hover:bg-surface-100 dark:hover:bg-surface-900/50",
    };

    const content = (
      <>
        {prefixSymbol && <span className="opacity-70 mr-1.5">{prefixSymbol}</span>}
        <span>{children}</span>
        {suffixSymbol && <span className="opacity-70 ml-1.5">{suffixSymbol}</span>}
      </>
    );

    const buttonClass = cn(
      "inline-flex items-center justify-between text-left select-none uppercase transition-colors duration-150 focus:outline-none focus:ring-1 focus:ring-surface-400 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
      sizeClasses[size],
      variantClasses[variant],
      className
    );

    if (href) {
      if (external) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
          >
            {content}
          </a>
        );
      }
      return (
        <Link href={href} className={buttonClass}>
          {content}
        </Link>
      );
    }

    return (
      <button ref={ref} className={buttonClass} onClick={onClick} {...props}>
        {content}
      </button>
    );
  }
);

MonoButton.displayName = "MonoButton";
