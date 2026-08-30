import React from "react";
import {
  getAllProjects,
  getSkills,
  getWork,
  getNotes,
  getProfile,
} from "@/lib/content";
import { Header } from "@/components/layout/Header";
import { VerticalNav } from "@/components/layout/VerticalNav";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { NotesSection } from "@/components/sections/NotesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const revalidate = 3600; // ISR / Static cache

export default async function HomePage() {
  const [projects, skills, work, notes, profile] = await Promise.all([
    getAllProjects(),
    getSkills(),
    getWork(),
    getNotes(),
    getProfile(),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground bg-dot-pattern transition-colors duration-200">
      <Header
        systemVersion={profile.metadata.systemVersion}
        coordinates={profile.coordinates}
      />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 sm:py-12">
        {/* Landing Section (Asymmetric Editorial Hero + Portrait Placeholder) */}
        <HeroSection profile={profile} />

        {/* The Vertical Button Navigation Index / Control Panel (In-Flow, Never Overlapping) */}
        <section
          id="index-control-panel"
          className="my-12 sm:my-16 p-4 sm:p-6 lg:p-8 border border-surface-300 dark:border-surface-800 bg-white dark:bg-surface-950/60 shadow-sm"
        >
          <VerticalNav />
        </section>

        {/* 01 / Projects Archive (Most Important Section) */}
        <ProjectsSection projects={projects} />

        {/* 02 / Work & Academic Experience Archive */}
        <WorkSection work={work} />

        {/* 03 / Skills & Technical Taxonomy */}
        <SkillsSection skills={skills} />

        {/* 04 / Notes & Lab Experiments */}
        <NotesSection notes={notes} />

        {/* 05 / About & Engineering Ethos */}
        <AboutSection profile={profile} />

        {/* 06 / Contact & Communications Terminal */}
        <ContactSection profile={profile} />
      </main>

      <Footer />
    </div>
  );
}
