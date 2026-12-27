import React from "react";
import { cn } from "@/lib/utils";

interface CrosshairProps {
  className?: string;
  size?: number;
}

export const Crosshair: React.FC<CrosshairProps> = ({ className, size = 12 }) => (
  <span
    aria-hidden="true"
    className={cn("inline-block shrink-0 rounded-full bg-current select-none pointer-events-none", className)}
    style={{ width: Math.max(3, size / 3), height: Math.max(3, size / 3) }}
  />
);
