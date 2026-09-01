"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { TechLabel } from "../ui/TechLabel";
import { Crosshair } from "../ui/Crosshair";
import { ThemeToggle } from "../ui/ThemeToggle";

interface HeaderProps {
  systemVersion?: string;
  coordinates?: string;
}

export const Header: React.FC<HeaderProps> = ({
  systemVersion = "ARCHIVE_V2.6",
  coordinates = "12.9716° N, 77.5946° E",
}) => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utc = now.toISOString().slice(11, 19) + " UTC";
      setTime(utc);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-surface-950/90 backdrop-blur-md border-b border-surface-200 dark:border-surface-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Left: Brand / Mechanical Identifier */}
          <div className="flex items-center space-x-3">
            <Link
              href="/"
              className="group flex items-center space-x-2.5 focus:outline-none"
            >
              <div className="w-3 h-3 bg-black dark:bg-white group-hover:opacity-70 transition-opacity" />
              <span className="font-mono font-bold text-sm tracking-widest text-black dark:text-white uppercase">
                DARSHAN S
              </span>
              <span className="hidden sm:inline-block text-surface-400 dark:text-surface-600 font-mono text-xs">
                //
              </span>
              <span className="hidden sm:inline-block font-mono text-xs text-surface-600 dark:text-surface-400 uppercase tracking-wider">
                MECHANICAL ENG
              </span>
            </Link>
          </div>

          {/* Center: Live Coordinates & Micro-Metadata (Hidden on mobile) */}
          <div className="hidden md:flex items-center space-x-4 text-xs font-mono text-surface-500 dark:text-surface-400">
            {coordinates && (
              <>
                <div className="flex items-center space-x-1.5">
                  <Crosshair size={10} className="text-surface-400 dark:text-surface-500" />
                  <span className="tracking-wider">{coordinates}</span>
                </div>
                <span className="text-surface-300 dark:text-surface-700">|</span>
              </>
            )}
            <div className="flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-none inline-block animate-pulse" />
              <span className="text-surface-700 dark:text-surface-300 tracking-wider">SYS_OK</span>
            </div>
          </div>

          {/* Right: Theme Toggle & Live Clock */}
          <div className="flex items-center space-x-3 font-mono">
            {time && (
              <span className="hidden lg:inline-block text-xs text-surface-500 dark:text-surface-400 tracking-wider">
                {time}
              </span>
            )}
            <ThemeToggle />
            <TechLabel variant="bordered" size="xs" className="hidden sm:inline-flex">
              {systemVersion}
            </TechLabel>
          </div>
        </div>
      </div>
    </header>
  );
};
