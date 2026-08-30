"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export interface NavItem {
  id: string;
  num: string;
  label: string;
  count?: number | string;
  category?: string;
}

export const navItems: NavItem[] = [
  { id: "projects", num: "01", label: "PROJECTS", count: "04", category: "CAD & MECHANISMS" },
  { id: "work", num: "02", label: "WORK", count: "03", category: "ACADEMIC & LAB LOG" },
  { id: "skills", num: "03", label: "SKILLS", count: "04", category: "TECHNICAL TAXONOMY" },
  { id: "notes", num: "04", label: "NOTES / EXP", count: "04", category: "LAB OBSERVATIONS" },
  { id: "about", num: "05", label: "ABOUT", category: "ENGINEERING ETHOS" },
  { id: "contact", num: "06", label: "CONTACT", category: "DIRECT TERMINAL" },
];

interface VerticalNavProps {
  className?: string;
}

export const VerticalNav: React.FC<VerticalNavProps> = ({ className }) => {
  const [activeSection, setActiveSection] = useState<string>("projects");

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = navItems.map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }));

      const scrollPosition = window.scrollY + 250;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const item = sectionElements[i];
        if (item.el) {
          const top = item.el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Keyboard shortcuts (1-6)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const num = parseInt(e.key);
      if (num >= 1 && num <= navItems.length) {
        const targetItem = navItems[num - 1];
        if (targetItem) {
          scrollToSection(targetItem.id);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 70;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  return (
    <nav
      aria-label="Vertical Engineering Index Navigation"
      className={cn("w-full select-none", className)}
    >
      <div className="space-y-3">
        {/* Index Control Panel Title Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-200 dark:border-surface-800 text-[11px] font-mono text-surface-500 dark:text-surface-400 uppercase tracking-widest px-1">
          <span className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-black dark:bg-white inline-block" />
            <span className="text-black dark:text-white font-semibold">
              INDEX // CONTROL PANEL
            </span>
          </span>
          <span className="text-surface-500 dark:text-surface-400 font-mono text-[10px]">
            KEYBOARD SHORTCUTS [1 - 6]
          </span>
        </div>

        {/* Vertically Stacked High-Contrast Geometric Button Tabs */}
        <div className="flex flex-col space-y-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  "group relative w-full flex items-center justify-between px-4 py-3 sm:px-5 sm:py-3.5 text-xs sm:text-sm font-mono tracking-wider transition-all duration-150 border text-left cursor-pointer",
                  isActive
                    ? "bg-black dark:bg-white text-white dark:text-black border-black dark:border-white font-semibold shadow-md"
                    : "bg-white dark:bg-surface-950/80 text-surface-800 dark:text-surface-300 border-surface-300 dark:border-surface-800 hover:border-black dark:hover:border-surface-500 hover:text-black dark:hover:text-white hover:bg-surface-50 dark:hover:bg-surface-900"
                )}
              >
                {/* Left side: [ 01 / SECTION TITLE ] + Subtitle */}
                <div className="flex flex-col sm:flex-row sm:items-center space-y-0.5 sm:space-y-0 sm:space-x-4 truncate">
                  <div className="flex items-center space-x-2 truncate">
                    <span
                      className={cn(
                        "text-xs font-mono",
                        isActive
                          ? "text-white dark:text-black font-bold"
                          : "text-surface-400 dark:text-surface-500 group-hover:text-black dark:group-hover:text-surface-300"
                      )}
                    >
                      [ {item.num} /
                    </span>
                    <span className="truncate font-semibold tracking-wider">
                      {item.label}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-mono",
                        isActive
                          ? "text-white dark:text-black font-bold"
                          : "text-surface-400 dark:text-surface-500 group-hover:text-black dark:group-hover:text-surface-300"
                      )}
                    >
                      ]
                    </span>
                  </div>

                  {item.category && (
                    <span
                      className={cn(
                        "text-[10px] font-mono tracking-widest uppercase hidden md:inline",
                        isActive
                          ? "text-white/70 dark:text-black/70"
                          : "text-surface-500 dark:text-surface-400"
                      )}
                    >
                      // {item.category}
                    </span>
                  )}
                </div>

                {/* Right side: Count + Directional Arrow / Active Indicator */}
                <div className="flex items-center space-x-3 pl-3 flex-shrink-0">
                  {item.count && (
                    <span
                      className={cn(
                        "text-[11px] font-mono",
                        isActive
                          ? "text-white/80 dark:text-black/80 font-bold"
                          : "text-surface-500 dark:text-surface-400"
                      )}
                    >
                      ({item.count})
                    </span>
                  )}
                  <span
                    className={cn(
                      "text-xs sm:text-sm font-bold transition-transform duration-150",
                      isActive
                        ? "text-white dark:text-black translate-x-1"
                        : "text-surface-400 dark:text-surface-500 opacity-60 group-hover:opacity-100 group-hover:text-black dark:group-hover:text-white group-hover:translate-x-1"
                    )}
                  >
                    {isActive ? "●" : "→"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
