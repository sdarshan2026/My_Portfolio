import React from "react";
import { ProfileData } from "@/lib/content";

interface AboutSectionProps {
  profile: ProfileData;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => (
  <section id="about" className="py-14 sm:py-16 scroll-mt-20 border-b border-surface-200 dark:border-surface-800">
    <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-white mb-5">
      About
    </h2>
    <div className="max-w-3xl space-y-5">
      <p className="text-base text-surface-700 dark:text-surface-300 leading-relaxed">
        {profile.about.intro}
      </p>
      <div>
        <h3 className="text-sm font-semibold text-black dark:text-white mb-3">Current areas of learning</h3>
        <ul className="space-y-2 text-sm text-surface-600 dark:text-surface-400 list-disc pl-5">
          {profile.about.focusAreas.map((area, index) => (
            <li key={index}>{area}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
