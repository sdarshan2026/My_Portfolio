import React from "react";
import { SkillCategory } from "@/lib/content";
import { TechLabel } from "../ui/TechLabel";
import { Crosshair } from "../ui/Crosshair";

interface SkillsSectionProps {
  skills: SkillCategory[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  return (
    <section id="skills" className="py-16 scroll-mt-20 border-b border-surface-200 dark:border-surface-800/80">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-surface-200 dark:border-surface-800 font-mono">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-black dark:bg-white" />
          <h2 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-wider uppercase font-ndot">
            03 / TECHNICAL SKILLS & TAXONOMY
          </h2>
          <span className="text-surface-300 dark:text-surface-600">//</span>
          <span className="text-xs text-surface-500 dark:text-surface-400 font-mono">
            DISCIPLINE MATRIX
          </span>
        </div>

        <TechLabel variant="bordered" size="xs">
          DATA: CONTENT/SKILLS.JSON
        </TechLabel>
      </div>

      {/* Typography-First Minimal Skills Taxonomy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {skills.map((category) => (
          <div
            key={category.id}
            className="border-l-2 border-surface-300 dark:border-surface-800 hover:border-black dark:hover:border-white transition-colors pl-5 sm:pl-6 space-y-4"
          >
            {/* Category Header & ID */}
            <div className="space-y-1">
              <div className="flex items-center space-x-2 font-mono text-xs text-surface-500 dark:text-surface-400">
                <Crosshair size={8} className="text-surface-400 dark:text-surface-500" />
                <span>TAXONOMY_VECTOR // {category.id}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black dark:text-white tracking-wider font-ndot uppercase">
                {category.category}
              </h3>
              <p className="text-xs font-mono text-surface-600 dark:text-surface-400 leading-relaxed">
                {category.description}
              </p>
            </div>

            {/* Typography List (Pure typography, no fake percentages/progress bars) */}
            <ul className="space-y-2 pt-2">
              {category.items.map((skill, index) => (
                <li
                  key={index}
                  className="flex items-baseline justify-between font-mono text-xs sm:text-sm text-surface-800 dark:text-surface-200 border-b border-surface-200 dark:border-surface-900 pb-1.5 hover:text-black dark:hover:text-white transition-colors"
                >
                  <span className="flex items-center space-x-2">
                    <span className="text-surface-400 dark:text-surface-500 text-xs font-mono">{(index + 1).toString().padStart(2, "0")}.</span>
                    <span className="tracking-wide">{skill}</span>
                  </span>
                  <span className="text-[10px] text-surface-400 dark:text-surface-500 uppercase tracking-widest hidden sm:inline font-mono">
                    PRACTICED
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
