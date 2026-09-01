import React from "react";
import { Project } from "@/lib/content";
import { ProjectCard } from "../projects/ProjectCard";
import { TechLabel } from "../ui/TechLabel";

interface ProjectsSectionProps {
  projects: Project[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  return (
    <section id="projects" className="py-16 scroll-mt-20 border-b border-surface-200 dark:border-surface-800/80">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-surface-200 dark:border-surface-800 font-mono">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-black dark:bg-white" />
          <h2 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-wider uppercase font-ndot">
            01 / PROJECTS ARCHIVE
          </h2>
          <span className="text-surface-300 dark:text-surface-600">//</span>
          <span className="text-xs text-surface-500 dark:text-surface-400 font-mono">
            TOTAL ENTRIES: ({projects.length.toString().padStart(2, "0")})
          </span>
        </div>

        <div className="flex items-center space-x-2 text-xs text-surface-500 dark:text-surface-400">
          <TechLabel variant="bordered" size="xs">
            SORT: CHRONOLOGICAL
          </TechLabel>
          <TechLabel variant="bordered" size="xs">
            STANDARD: ASME Y14.5 / ISO
          </TechLabel>
        </div>
      </div>

      {/* Vertical Technical Archive List */}
      <div className="space-y-12">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};
