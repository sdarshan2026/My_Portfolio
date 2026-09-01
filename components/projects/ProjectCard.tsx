import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/content";
import { TechLabel } from "../ui/TechLabel";
import { Crosshair } from "../ui/Crosshair";
import { MonoButton } from "../ui/MonoButton";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <article className="border border-surface-300 dark:border-surface-800 bg-white dark:bg-surface-950/60 p-4 sm:p-6 lg:p-8 transition-colors duration-200 hover:border-black dark:hover:border-surface-600 relative group shadow-sm">
      {/* Top Part Header & Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-surface-200 dark:border-surface-800/80 font-mono text-xs text-surface-500 dark:text-surface-400">
        <div className="flex items-center space-x-3">
          <Crosshair size={10} className="text-surface-400 dark:text-surface-500" />
          <span className="text-black dark:text-white font-bold tracking-widest text-sm font-ndot">
            {project.partNumber}
          </span>
          <span className="text-surface-300 dark:text-surface-600">//</span>
          <span className="tracking-wider uppercase text-surface-700 dark:text-surface-300 font-mono">
            {project.category}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <TechLabel variant={project.status === "COMPLETED" || project.status === "VALIDATED" ? "default" : "inverted"} size="xs">
            STATUS: {project.status}
          </TechLabel>
          <span className="text-surface-300 dark:text-surface-700 hidden sm:inline">|</span>
          <span className="text-surface-500 dark:text-surface-400 hidden sm:inline">{project.date}</span>
        </div>
      </div>

      {/* Main Grid: Info + Large CAD Visual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Title, Tools, Summary, Specs (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-black dark:text-white tracking-tight leading-snug font-ndot">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:underline underline-offset-4"
            >
              {project.title}
            </Link>
          </h3>

          {/* Tools & Materials Taxonomy */}
          <div className="space-y-2 pt-1">
            <div className="text-[10px] font-mono text-surface-500 dark:text-surface-400 uppercase tracking-widest">
              TOOLS & WORKFLOW
            </div>
            <div className="flex flex-wrap gap-1.5 font-mono">
              {project.tools.map((tool, i) => (
                <TechLabel key={i} variant="bordered" size="xs">
                  {tool}
                </TechLabel>
              ))}
            </div>
          </div>

          {/* Quick Specifications Highlights */}
          {project.specifications && project.specifications.length > 0 && (
            <div className="pt-2 border-t border-surface-200 dark:border-surface-800/60 font-mono text-xs">
              <div className="text-[10px] text-surface-500 dark:text-surface-400 uppercase tracking-widest mb-1.5 font-ndot">
                KEY SPECIFICATIONS
              </div>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-surface-700 dark:text-surface-300">
                {project.specifications.slice(0, 4).map((spec, i) => (
                  <div key={i} className="truncate">
                    <span className="text-surface-500 dark:text-surface-400">{spec.label}: </span>
                    <span className="text-black dark:text-white font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Link to Full Case Study */}
          <div className="pt-4 flex items-center space-x-3">
            <MonoButton
              href={`/projects/${project.slug}`}
              variant="primary"
              size="md"
              suffixSymbol="→"
            >
              VIEW ARCHIVE ENTRY
            </MonoButton>
            {project.github && (
              <MonoButton
                href={project.github}
                variant="outline"
                size="md"
                external
                suffixSymbol="↗"
              >
                GITHUB
              </MonoButton>
            )}
          </div>
        </div>

        {/* Right Column: Large Technical Visual / CAD Drawing (7 cols) */}
        <div className="lg:col-span-7">
          <Link
            href={`/projects/${project.slug}`}
            className="block relative aspect-[16/10] w-full bg-surface-100 dark:bg-surface-900 border border-surface-300 dark:border-surface-800 overflow-hidden group-hover:border-black dark:group-hover:border-surface-500 transition-colors"
          >
            <Image
              src={project.thumbnail}
              alt={`${project.title} CAD Drawing Preview`}
              fill
              className="object-contain p-2 filter contrast-125 transition-transform duration-300 group-hover:scale-[1.01]"
            />
            
            {/* Technical Overlay Tag */}
            <div className="absolute top-2 left-2 pointer-events-none">
              <TechLabel variant="dim" size="xs">
                FIG. {project.partNumber}_RENDER
              </TechLabel>
            </div>
            <div className="absolute bottom-2 right-2 pointer-events-none">
              <TechLabel variant="dim" size="xs">
                INSPECT [CLICK]
              </TechLabel>
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
};
