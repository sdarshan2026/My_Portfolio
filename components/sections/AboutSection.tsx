import React from "react";
import { ProfileData } from "@/lib/content";
import { TechLabel } from "../ui/TechLabel";
import { Crosshair } from "../ui/Crosshair";

interface AboutSectionProps {
  profile: ProfileData;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  return (
    <section id="about" className="py-16 scroll-mt-20 border-b border-surface-200 dark:border-surface-800/80">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-surface-200 dark:border-surface-800 font-mono">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-black dark:bg-white" />
          <h2 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-wider uppercase font-ndot">
            05 / ABOUT & ENGINEERING ETHOS
          </h2>
          <span className="text-surface-300 dark:text-surface-600">//</span>
          <span className="text-xs text-surface-500 dark:text-surface-400 font-mono">
            BACKGROUND STATEMENT
          </span>
        </div>

        <TechLabel variant="bordered" size="xs">
          ETHOS: PHYSICAL FIRST
        </TechLabel>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Personal Narrative (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4 font-sans text-surface-800 dark:text-surface-200 text-base sm:text-lg leading-relaxed font-light">
            <p>
              {profile.about.intro}
            </p>
            <p className="text-sm sm:text-base text-surface-700 dark:text-surface-300 font-normal">
              My engineering philosophy revolves around a tight feedback loop: derive the governing equations, model the parametric CAD solid, manufacture or 3D print a functional prototype, measure physical tolerances, and refine using computational automation.
            </p>
          </div>

          {/* Guiding Principle Box */}
          <div className="border-l-2 border-black dark:border-white pl-4 py-2 bg-surface-50 dark:bg-surface-950/60 font-mono text-xs text-surface-700 dark:text-surface-300 space-y-1">
            <span className="text-black dark:text-white font-semibold uppercase tracking-wider block font-ndot">
              ENGINEERING PRINCIPLE //
            </span>
            <p className="italic text-surface-800 dark:text-surface-200">
              "{profile.about.philosophy}"
            </p>
          </div>
        </div>

        {/* Right Column: Focus Pillars (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="text-xs font-mono text-surface-500 dark:text-surface-400 uppercase tracking-widest pb-2 border-b border-surface-200 dark:border-surface-800">
            CURRENT LEARNING & ACTIVE EXPLORATION
          </div>

          <div className="space-y-3 font-mono text-xs">
            {profile.about.focusAreas.map((area, idx) => (
              <div
                key={idx}
                className="border border-surface-300 dark:border-surface-800 bg-white dark:bg-surface-950/40 p-3.5 space-y-1 shadow-sm"
              >
                <div className="flex items-center space-x-2 text-surface-500 dark:text-surface-400">
                  <Crosshair size={8} className="text-surface-400 dark:text-surface-500" />
                  <span className="text-black dark:text-white font-bold font-ndot">PILLAR 0{idx + 1}</span>
                </div>
                <p className="text-surface-700 dark:text-surface-300 font-sans text-xs sm:text-sm leading-relaxed">
                  {area}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
