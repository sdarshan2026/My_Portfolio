import React from "react";
import { getAllProjects, getSkills, getWork, getProfile } from "@/lib/content";
import { Header } from "@/components/layout/Header";
import { VerticalNav } from "@/components/layout/VerticalNav";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const revalidate = 3600;

export default async function HomePage() {
  const [projects, skills, work, profile] = await Promise.all([
    getAllProjects(),
    getSkills(),
    getWork(),
    getProfile(),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
      <Header />
      <main className="flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <HeroSection profile={profile} />
        <VerticalNav />
        <ProjectsSection projects={projects} />
        <WorkSection work={work} />
        <SkillsSection skills={skills} />
        <AboutSection profile={profile} />
        <ContactSection profile={profile} />
      </main>
      <Footer />
    </div>
  );
}
