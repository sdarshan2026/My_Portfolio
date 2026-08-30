import React from "react";
import { cn } from "@/lib/utils";

interface CrosshairProps {
  className?: string;
  size?: number;
}

export const Crosshair: React.FC<CrosshairProps> = ({ className, size = 12 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-surface-600 select-none pointer-events-none", className)}
    >
      <path
        d="M6 0V12M0 6H12"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
      />
    </svg>
  );
};
