"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Crosshair } from "../ui/Crosshair";

interface HeaderProps {
  systemVersion?: string;
  coordinates?: string;
}

export const Header: React.FC<HeaderProps> = ({
  systemVersion = "SYS_VER: 2026.1",
  coordinates = "12.9716° N, 77.5946° E",
}) => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }) + " IST"
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-surface-950/90 backdrop-blur-md border-b border-surface-200 dark:border-surface-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between font-mono text-xs">
        {/* Left: Brand / System Status */}
        <div className="flex items-center space-x-3">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-2.5 h-2.5 bg-black dark:bg-white group-hover:scale-110 transition-transform" />
            <span className="font-ndot font-bold text-sm sm:text-base tracking-widest text-black dark:text-white uppercase">
              DARSHAN S
            </span>
          </Link>
          <span className="text-surface-300 dark:text-surface-700 hidden sm:inline">|</span>
          <span className="text-surface-500 dark:text-surface-400 hidden md:inline text-[11px]">
            MECHANICAL ARCHIVE
          </span>
        </div>

        {/* Center: Live Time / Coordinates */}
        <div className="hidden lg:flex items-center space-x-4 text-surface-500 dark:text-surface-400 text-[11px]">
          <div className="flex items-center space-x-1.5">
            <Crosshair size={10} className="text-surface-400 dark:text-surface-500" />
            <span>{coordinates}</span>
          </div>
          <span className="text-surface-300 dark:text-surface-700">|</span>
          <div className="text-black dark:text-white font-medium font-mono">
            {time || "00:00:00 IST"}
          </div>
        </div>

        {/* Right: Theme Toggle & Metadata */}
        <div className="flex items-center space-x-3">
          <span className="text-surface-500 dark:text-surface-400 hidden xl:inline text-[11px]">
            {systemVersion}
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
