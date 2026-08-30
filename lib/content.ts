import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const contentDirectory = path.join(process.cwd(), "content");
const projectsDirectory = path.join(contentDirectory, "projects");

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectImage {
  url: string;
  caption: string;
  type: string;
}

export interface Project {
  slug: string;
  title: string;
  partNumber: string;
  category: string;
  date: string;
  status: string;
  tools: string[];
  materials?: string[];
  thumbnail: string;
  images: ProjectImage[];
  specifications: ProjectSpec[];
  github?: string;
  cadDownload?: string;
  demo?: string;
  contentHtml: string;
  rawContent: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface WorkEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  description: string;
  highlights: string[];
  tools: string[];
}

export interface NoteEntry {
  id: string;
  date: string;
  title: string;
  category: string;
  tags: string[];
  summary: string;
  takeaways: string;
}

export interface ProfileData {
  name: string;
  title: string;
  tagline: string;
  location: string;
  coordinates: string;
  year: string;
  status: string;
  shortBio: string;
  about: {
    intro: string;
    focusAreas: string[];
    philosophy: string;
  };
  contact: {
    email: string;
    emailPlaceholder: string;
    github: string;
    linkedin: string;
    cadRepo: string;
    resumeUrl: string;
  };
  metadata: {
    buildStandard: string;
    systemVersion: string;
    theme: string;
  };
}

/**
 * Get all project slugs for static path generation
 */
export function getAllProjectSlugs(): string[] {
  if (!fs.existsSync(projectsDirectory)) {
    return [];
  }
  const fileNames = fs.readdirSync(projectsDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => fileName.replace(/\.md$/, ""));
}

/**
 * Get all projects sorted by date
 */
export async function getAllProjects(): Promise<Project[]> {
  const slugs = getAllProjectSlugs();
  const projects = await Promise.all(slugs.map((slug) => getProjectBySlug(slug)));
  return projects.sort((a, b) => (a.date < b.date ? 1 : -1));
}

/**
 * Get a single project by its slug with parsed Markdown HTML
 */
export async function getProjectBySlug(slug: string): Promise<Project> {
  const fullPath = path.join(projectsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");

  const matterResult = matter(fileContents);

  const processedContent = await remark()
    .use(html, { sanitize: false })
    .process(matterResult.content);
  const contentHtml = processedContent.toString();

  const data = matterResult.data;

  return {
    slug,
    title: data.title || "Untitled Project",
    partNumber: data.partNumber || "PRJ_000",
    category: data.category || "MECHANICAL",
    date: data.date || "2026",
    status: data.status || "IN_PROGRESS",
    tools: data.tools || [],
    materials: data.materials || [],
    thumbnail: data.thumbnail || "/images/projects/placeholder.svg",
    images: data.images || [],
    specifications: data.specifications || [],
    github: data.github,
    cadDownload: data.cadDownload,
    demo: data.demo,
    contentHtml,
    rawContent: matterResult.content,
  };
}

/**
 * Load skills dataset
 */
export function getSkills(): SkillCategory[] {
  const filePath = path.join(contentDirectory, "skills.json");
  if (!fs.existsSync(filePath)) return [];
  const fileContents = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContents);
}

/**
 * Load work/experience dataset
 */
export function getWork(): WorkEntry[] {
  const filePath = path.join(contentDirectory, "work.json");
  if (!fs.existsSync(filePath)) return [];
  const fileContents = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContents);
}

/**
 * Load engineering notes dataset
 */
export function getNotes(): NoteEntry[] {
  const filePath = path.join(contentDirectory, "notes.json");
  if (!fs.existsSync(filePath)) return [];
  const fileContents = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContents);
}

/**
 * Load personal profile metadata
 */
export function getProfile(): ProfileData {
  const filePath = path.join(contentDirectory, "profile.json");
  const fileContents = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContents);
}
