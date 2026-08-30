"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export interface NavItem {
  id: string;
  num: string;
  label: string;
  count?: number | string;
}

export const navItems: NavItem[] = [
  { id: "projects", num: "01", label: "PROJECTS", count: "04" },
  { id: "work", num: "02", label: "WORK", count: "03" },
  { id: "skills", num: "03", label: "SKILLS", count: "04" },
  { id: "notes", num: "04", label: "NOTES / EXP", count: "04" },
  { id: "about", num: "05", label: "ABOUT" },
  { id: "contact", num: "06", label: "CONTACT" },
];

interface VerticalNavProps {
  mode?: "inline" | "sticky";
  className?: string;
}

export const VerticalNav: React.FC<VerticalNavProps> = ({
  mode = "inline",
  className,
}) => {
  const [activeSection, setActiveSection] = useState<string>("projects");

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = navItems.map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }));

      const scrollPosition = window.scrollY + 200;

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

    // Keyboard shortcut handler (1-6)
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
      <div className="flex flex-col space-y-1.5 sm:space-y-2">
        {/* Index Control Panel Title */}
        <div className="flex items-center justify-between pb-2 border-b border-surface-800 text-[11px] font-mono text-surface-400 uppercase tracking-widest px-1">
          <span className="flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 bg-surface-500 inline-block" />
            <span>INDEX // CONTROL PANEL</span>
          </span>
          <span className="hidden sm:inline-block text-surface-400">
            KEYS [1-6]
          </span>
        </div>

        {/* Vertically Stacked Geometric Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-1.5 sm:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  "group relative w-full flex items-center justify-between px-3 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-mono tracking-wider transition-all duration-150 border text-left",
                  isActive
                    ? "bg-white text-black border-white font-semibold shadow-sm"
                    : "bg-surface-950/80 text-surface-300 border-surface-800 hover:border-surface-600 hover:text-white hover:bg-surface-900"
                )}
              >
                {/* Left: [ 01 / LABEL ] */}
                <div className="flex items-center space-x-2 truncate">
                  <span
                    className={cn(
                      "text-[10px] sm:text-xs",
                      isActive ? "text-black font-bold" : "text-surface-400 group-hover:text-surface-300"
                    )}
                  >
                    [ {item.num} /
                  </span>
                  <span className="truncate">{item.label}</span>
                  <span
                    className={cn(
                      "text-[10px] sm:text-xs",
                      isActive ? "text-black font-bold" : "text-surface-400 group-hover:text-surface-300"
                    )}
                  >
                    ]
                  </span>
                </div>

                {/* Right: Active Status Indicator */}
                <div className="flex items-center space-x-2 pl-2 flex-shrink-0">
                  {item.count && (
                    <span
                      className={cn(
                        "text-[10px] font-mono",
                        isActive ? "text-black/60" : "text-surface-400"
                      )}
                    >
                      ({item.count})
                    </span>
                  )}
                  <span
                    className={cn(
                      "text-xs transition-transform duration-150",
                      isActive
                        ? "text-black translate-x-0.5"
                        : "text-surface-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5"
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
