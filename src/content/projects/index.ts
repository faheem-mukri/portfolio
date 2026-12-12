import { bmoProject } from "./bmo";
import { invoiceForgeProject } from "./invoiceforge";
import { pixoraProject } from "./pixora";
import { tinyLitGptProject } from "./tinylitgpt";
import type { ProjectCaseStudy } from "./types";

export const PROJECTS: ProjectCaseStudy[] = [
  invoiceForgeProject,
  pixoraProject,
  tinyLitGptProject,
  bmoProject,
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export * from "./types";
