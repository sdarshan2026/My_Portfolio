"use client";

import React from "react";
import Link from "next/link";
import { Crosshair } from "../ui/Crosshair";
import { TechLabel } from "../ui/TechLabel";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-surface-100 dark:bg-surface-950 border-t border-surface-200 dark:border-surface-800/80 py-12 px-4 sm:px-6 lg:px-8 mt-24 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-surface-200 dark:border-surface-800/60">
          {/* Col 1: Brand & Identity */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 bg-black dark:bg-white" />
              <span className="font-ndot font-bold text-sm text-black dark:text-white tracking-widest uppercase">
                DARSHAN S // ENGINEERING ARCHIVE
              </span>
            </div>
            <p className="text-xs font-sans text-surface-600 dark:text-surface-400 max-w-md leading-relaxed">
              A personal digital archive documenting mechanical design, CAD solid modeling, physical prototyping, test automation, and computational workflows.
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <TechLabel variant="dim" size="xs">
                STANDARD: ISO 128 / ASME Y14.5
              </TechLabel>
              <TechLabel variant="dim" size="xs">
                NO COOKIES / ZERO TRACKING
              </TechLabel>
            </div>
          </div>

          {/* Col 2: Index Shortcuts */}
          <div className="space-y-3">
            <div className="text-xs font-ndot text-surface-800 dark:text-surface-300 font-bold tracking-wider uppercase">
              INDEX // SECTIONS
            </div>
            <ul className="space-y-1.5 text-xs font-sans text-surface-600 dark:text-surface-400">
              <li>
                <Link href="/#projects" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                  [ 01 / PROJECTS ]
                </Link>
              </li>
              <li>
                <Link href="/#work" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                  [ 02 / WORK ]
                </Link>
              </li>
              <li>
                <Link href="/#skills" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                  [ 03 / SKILLS ]
                </Link>
              </li>
              <li>
                <Link href="/#notes" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                  [ 04 / NOTES / EXPERIMENTS ]
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                  [ 05 / ABOUT ]
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-black dark:hover:text-white transition-colors font-medium">
                  [ 06 / CONTACT ]
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Technical Specifications */}
          <div className="space-y-3 font-sans text-xs text-surface-600 dark:text-surface-400">
            <div className="text-xs text-surface-800 dark:text-surface-300 font-bold font-ndot tracking-wider uppercase">
              ARCHIVE_METADATA
            </div>
            <div className="space-y-1">
              <div>HOST: VERCEL EDGE NETWORK</div>
              <div>STACK: NEXT.JS 14 / TYPESCRIPT</div>
              <div>STYLING: MONOCHROME TAILWIND</div>
              <div>SOURCE: CONTENT/MARKDOWN</div>
              <div className="text-surface-700 dark:text-surface-300 pt-1 font-medium">BUILD: STATICALLY COMPILED</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 text-[11px] font-sans text-surface-500 dark:text-surface-400 gap-4">
          <div className="flex items-center space-x-2">
            <Crosshair size={10} className="text-surface-400 dark:text-surface-500" />
            <span>
              © {currentYear} DARSHAN S. ALL TECHNICAL RIGHTS RESERVED.
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span>DESIGN PHILOSOPHY: MECHANICAL FIRST</span>
            <span className="text-surface-300 dark:text-surface-700">|</span>
            <button
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="hover:text-black dark:hover:text-white transition-colors flex items-center space-x-1 font-sans text-xs font-medium"
            >
              <span>TOP</span>
              <span>↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
