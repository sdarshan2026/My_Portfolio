import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getAllProjectSlugs, getProjectBySlug } from "@/lib/content";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TechLabel } from "@/components/ui/TechLabel";
import { Crosshair } from "@/components/ui/Crosshair";
import { MonoButton } from "@/components/ui/MonoButton";
import { SpecTable } from "@/components/projects/SpecTable";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  try {
    const project = await getProjectBySlug(params.slug);
    return {
      title: `${project.partNumber}: ${project.title} | Darshan S Engineering Archive`,
      description: `Mechanical engineering case study for ${project.title}. CAD design, FEA simulation, prototyping, and technical documentation.`,
      openGraph: {
        title: `${project.partNumber}: ${project.title}`,
        description: `Mechanical engineering case study for ${project.title}.`,
        images: [project.thumbnail],
      },
    };
  } catch (e) {
    return {
      title: "Project Not Found | Darshan S Engineering Archive",
    };
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  let project;
  try {
    project = await getProjectBySlug(params.slug);
  } catch (e) {
    notFound();
  }

  const allProjects = await getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === params.slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground bg-dot-pattern transition-colors duration-200">
      <Header />

      <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Back Navigation Link */}
        <div className="pb-8">
          <MonoButton href="/#projects" variant="outline" size="sm" prefixSymbol="←">
            BACK TO ENGINEERING ARCHIVE
          </MonoButton>
        </div>

        {/* Project Header Spec Banner */}
        <header className="border border-surface-300 dark:border-surface-800 bg-white dark:bg-surface-950 p-6 sm:p-8 space-y-6 mb-10 shadow-sm">
          {/* Top Meta Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-surface-200 dark:border-surface-800 font-mono text-xs text-surface-500 dark:text-surface-400">
            <div className="flex items-center space-x-3">
              <Crosshair size={10} className="text-surface-400 dark:text-surface-500" />
              <span className="text-black dark:text-white font-bold tracking-widest text-sm sm:text-base font-ndot">
                {project.partNumber}
              </span>
              <span className="text-surface-300 dark:text-surface-600">//</span>
              <span className="tracking-wider uppercase text-surface-700 dark:text-surface-300">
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

          {/* Title & Tagline */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black dark:text-white font-ndot">
              {project.title}
            </h1>
          </div>

          {/* Tools Taxonomy */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tools.map((tool, idx) => (
              <TechLabel key={idx} variant="bordered" size="xs">
                {tool}
              </TechLabel>
            ))}
          </div>
        </header>

        {/* Hero Visual Display */}
        <div className="relative aspect-[16/9] w-full bg-surface-100 dark:bg-surface-950 border border-surface-300 dark:border-surface-800 overflow-hidden mb-12 shadow-sm">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            priority
            className="object-contain p-4 filter contrast-125"
          />
          <div className="absolute top-3 left-3 pointer-events-none">
            <TechLabel variant="dim" size="xs">
              FIG. {project.partNumber}_PRIMARY_SCHEMATIC
            </TechLabel>
          </div>
          <div className="absolute bottom-3 right-3 pointer-events-none">
            <TechLabel variant="dim" size="xs">
              SCALE: 1:1 [METRIC]
            </TechLabel>
          </div>
        </div>

        {/* Specifications Table */}
        {project.specifications && project.specifications.length > 0 && (
          <div className="mb-12">
            <SpecTable
              specifications={project.specifications}
              materials={project.materials}
              tools={project.tools}
            />
          </div>
        )}

        {/* Markdown Engineering Case Study Body */}
        <article className="border-t border-surface-200 dark:border-surface-800 pt-8 mb-12">
          <div
            className="prose-archive max-w-none"
            dangerouslySetInnerHTML={{ __html: project.contentHtml }}
          />
        </article>

        {/* Technical Image & Drawing Gallery */}
        {project.images && project.images.length > 0 && (
          <div className="mb-12">
            <ProjectGallery
              images={project.images}
              projectTitle={project.title}
            />
          </div>
        )}

        {/* Action Bar (GitHub / CAD Repository) */}
        <div className="border border-surface-300 dark:border-surface-800 bg-white dark:bg-surface-950 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-12 font-mono shadow-sm">
          <div className="text-xs text-surface-600 dark:text-surface-400">
            <span className="text-black dark:text-white font-semibold block mb-0.5 font-ndot">
              SOURCE ARTIFACTS & CAD REPOSITORY
            </span>
            <span>Review 3D solid STEP files, engineering drawings & scripts.</span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            {project.github && (
              <MonoButton
                href={project.github}
                variant="primary"
                size="md"
                external
                suffixSymbol="↗"
                className="w-full sm:w-auto"
              >
                GITHUB REPOSITORY
              </MonoButton>
            )}
            <MonoButton
              href="/#contact"
              variant="outline"
              size="md"
              suffixSymbol="→"
              className="w-full sm:w-auto"
            >
              REQUEST CAD FILES
            </MonoButton>
          </div>
        </div>

        {/* Next / Previous Project Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-surface-200 dark:border-surface-800 font-mono text-xs">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="border border-surface-300 dark:border-surface-800 p-4 hover:border-black dark:hover:border-surface-600 bg-white dark:bg-surface-950/60 transition-colors space-y-1 block shadow-sm"
            >
              <div className="text-surface-500 dark:text-surface-400 font-ndot">← PREVIOUS ENTRY [{prevProject.partNumber}]</div>
              <div className="text-black dark:text-white font-bold truncate text-sm font-ndot">
                {prevProject.title}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="border border-surface-300 dark:border-surface-800 p-4 hover:border-black dark:hover:border-surface-600 bg-white dark:bg-surface-950/60 transition-colors space-y-1 block sm:text-right shadow-sm"
            >
              <div className="text-surface-500 dark:text-surface-400 font-ndot">NEXT ENTRY [{nextProject.partNumber}] →</div>
              <div className="text-black dark:text-white font-bold truncate text-sm font-ndot">
                {nextProject.title}
              </div>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
