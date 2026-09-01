"use client";

import React, { useState, useEffect } from "react";
import { Crosshair } from "../ui/Crosshair";

interface NavItem {
  id: string;
  number: string;
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { id: "projects", number: "01", label: "PROJECTS ARCHIVE", href: "#projects" },
  { id: "work", number: "02", label: "WORK & EXPERIENCE", href: "#work" },
  { id: "skills", number: "03", label: "TECHNICAL SKILLS", href: "#skills" },
  { id: "notes", number: "04", label: "NOTES & LAB LOGS", href: "#notes" },
  { id: "about", number: "05", label: "ABOUT & ETHOS", href: "#about" },
  { id: "contact", number: "06", label: "CONTACT TERMINAL", href: "#contact" },
];

export const VerticalNav: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("projects");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveId(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="w-full space-y-4">
      {/* Index Navigation Header */}
      <div className="flex items-center justify-between pb-3 border-b border-surface-200 dark:border-surface-800 text-xs font-mono text-surface-500 dark:text-surface-400">
        <div className="flex items-center space-x-2">
          <Crosshair size={8} className="text-surface-400 dark:text-surface-500" />
          <span className="font-bold text-black dark:text-white uppercase tracking-widest font-ndot">
            INDEX // CONTROL PANEL
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-wider hidden sm:inline">
          NATURAL FLOW // 06 SECTIONS
        </span>
      </div>

      {/* Grid of Section Navigation Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className={`
                group border p-3 flex flex-col justify-between transition-colors duration-150 font-mono text-xs
                ${
                  isActive
                    ? "bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-sm"
                    : "bg-surface-50 dark:bg-surface-900/40 text-surface-800 dark:text-surface-200 border-surface-200 dark:border-surface-800 hover:border-black dark:hover:border-surface-500 hover:bg-white dark:hover:bg-surface-900"
                }
              `}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <span className={`text-[10px] font-bold font-ndot ${isActive ? "text-surface-300 dark:text-surface-700" : "text-surface-500 dark:text-surface-400"}`}>
                  [{item.number}]
                </span>
                <span className={`text-[10px] transition-transform group-hover:translate-x-0.5 ${isActive ? "text-white dark:text-black" : "text-surface-400 dark:text-surface-500"}`}>
                  →
                </span>
              </div>
              <span className="font-semibold tracking-wider text-[11px] truncate uppercase font-ndot">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
