import React from "react";
import { WorkEntry } from "@/lib/content";
import { TechLabel } from "../ui/TechLabel";
import { Crosshair } from "../ui/Crosshair";

interface WorkSectionProps {
  work: WorkEntry[];
}

export const WorkSection: React.FC<WorkSectionProps> = ({ work }) => {
  return (
    <section id="work" className="py-16 scroll-mt-20 border-b border-surface-200 dark:border-surface-800/80">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-surface-200 dark:border-surface-800 font-mono">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-black dark:bg-white" />
          <h2 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-wider uppercase font-ndot">
            02 / WORK & EXPERIENCE
          </h2>
          <span className="text-surface-300 dark:text-surface-600">//</span>
          <span className="text-xs text-surface-500 dark:text-surface-400 font-mono">
            CHRONOLOGICAL LOG
          </span>
        </div>

        <TechLabel variant="bordered" size="xs">
          ACADEMIC & LAB ARCHIVE
        </TechLabel>
      </div>

      {/* Vertical Timeline / Structured Entries */}
      <div className="space-y-8">
        {work.map((item) => (
          <div
            key={item.id}
            className="border border-surface-300 dark:border-surface-800 bg-white dark:bg-surface-950/40 p-5 sm:p-6 transition-colors hover:border-black dark:hover:border-surface-700 shadow-sm"
          >
            {/* Entry Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-surface-200 dark:border-surface-800/60 font-mono text-xs">
              <div className="flex items-center space-x-3">
                <Crosshair size={8} className="text-surface-400 dark:text-surface-500" />
                <span className="text-black dark:text-white font-bold tracking-wider font-ndot">
                  {item.id}
                </span>
                <span className="text-surface-300 dark:text-surface-600">|</span>
                <span className="text-surface-700 dark:text-surface-300 uppercase">{item.period}</span>
              </div>
              <TechLabel variant="bordered" size="xs">
                {item.type}
              </TechLabel>
            </div>

            {/* Role & Org */}
            <div className="space-y-1 mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-black dark:text-white tracking-tight">
                {item.role}
              </h3>
              <p className="font-mono text-xs sm:text-sm text-surface-600 dark:text-surface-400">
                {item.organization} — <span className="text-surface-500 dark:text-surface-400">{item.location}</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-sm text-surface-800 dark:text-surface-300 font-sans leading-relaxed mb-4">
              {item.description}
            </p>

            {/* Bullet Highlights */}
            {item.highlights && item.highlights.length > 0 && (
              <ul className="space-y-1.5 mb-4 pl-4 border-l border-surface-300 dark:border-surface-800 text-xs sm:text-sm text-surface-600 dark:text-surface-400 font-mono">
                {item.highlights.map((highlight, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <span className="text-surface-400 dark:text-surface-500 mr-2">›</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            )}

            {/* Tools Used */}
            <div className="flex flex-wrap gap-1.5 pt-2 font-mono">
              {item.tools.map((tool, idx) => (
                <TechLabel key={idx} variant="dim" size="xs">
                  {tool}
                </TechLabel>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
