"use client";

import React from "react";
import Link from "next/link";
import { ThemeToggle } from "../ui/ThemeToggle";

export const Header: React.FC = () => (
  <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-surface-950/90 backdrop-blur-md border-b border-surface-200 dark:border-surface-800">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
      <Link href="/" className="font-semibold tracking-tight text-sm text-black dark:text-white">
        DARSHAN S<span className="text-surface-400"> / MECHANICAL ENGINEERING</span>
      </Link>
      <ThemeToggle />
    </div>
  </header>
);
