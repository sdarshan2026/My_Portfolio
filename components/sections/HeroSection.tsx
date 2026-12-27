import React from "react";
import { ProfileData } from "@/lib/content";

interface HeroSectionProps {
  profile: ProfileData;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile }) => (
  <section className="py-16 sm:py-24 border-b border-surface-200 dark:border-surface-800">
    <p className="text-sm text-surface-500 dark:text-surface-400 mb-4">
      {profile.title} · {profile.location}
    </p>
    <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-black dark:text-white mb-5">
      Darshan S
    </h1>
    <p className="max-w-2xl text-lg sm:text-xl text-surface-700 dark:text-surface-300 leading-relaxed">
      {profile.tagline}
    </p>
    <p className="max-w-2xl mt-5 text-sm sm:text-base text-surface-600 dark:text-surface-400 leading-relaxed">
      {profile.shortBio}
    </p>
    <div className="flex flex-wrap gap-4 mt-8 text-sm">
      <a href="#projects" className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black hover:opacity-80 transition-opacity">
        View my work
      </a>
      <a href="#contact" className="px-4 py-2 border border-surface-300 dark:border-surface-700 hover:border-black dark:hover:border-white transition-colors">
        Get in touch
      </a>
    </div>
  </section>
);
