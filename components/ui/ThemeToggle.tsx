"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "../providers/ThemeProvider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  size?: "sm" | "md";
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className,
  size = "sm",
}) => {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={cn(
          "inline-flex items-center space-x-1.5 px-2.5 py-1 text-xs font-mono border border-surface-300 dark:border-surface-800 text-surface-400 opacity-50 select-none",
          className
        )}
      >
        <span>[ THEME ]</span>
      </div>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={cn(
        "group relative inline-flex items-center space-x-2 px-2.5 py-1 text-xs font-mono tracking-wider uppercase transition-all duration-150 border cursor-pointer select-none",
        "bg-surface-100 text-surface-800 border-surface-300 hover:border-black hover:text-black hover:bg-white",
        "dark:bg-surface-900 dark:text-surface-300 dark:border-surface-800 dark:hover:border-surface-500 dark:hover:text-white dark:hover:bg-surface-850",
        className
      )}
    >
      <span className="text-[10px] opacity-70">[</span>
      <span>{isDark ? "DARK" : "LIGHT"}</span>
      <span className="text-xs transition-transform duration-200 group-hover:rotate-180">
        {isDark ? "◐" : "◑"}
      </span>
      <span className="text-[10px] opacity-70">]</span>
    </button>
  );
};
