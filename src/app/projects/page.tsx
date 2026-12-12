import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { PROJECTS } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering case studies covering InvoiceForge, Pixora, TinyLitGPT, and BMO by Faheem Mukri.",
};

export default function ProjectsIndexPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <Navbar />
      <main className="editorial-container flex-1 py-16 md:py-24">
        <div className="border-b border-border-hairline pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-muted">
            Archive / Case Studies
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold uppercase tracking-[-0.025em] text-text-primary md:text-7xl">
            Engineering Projects
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
            Detailed architecture, database schemas, design trade-offs, and debugging notes across full-stack web systems, caching proxies, and machine learning implementations.
          </p>
        </div>

        <div className="divide-y divide-border-hairline border-b border-border-hairline">
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:items-baseline"
            >
              <div className="md:col-span-4">
                <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-text-primary">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-text-secondary"
                  >
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-text-muted">
                  {project.category}
                </p>
              </div>

              <div className="space-y-3 md:col-span-5">
                <p className="text-sm leading-relaxed text-text-secondary md:text-base">
                  {project.shortDescription}
                </p>
                <p className="font-mono text-[11px] text-text-muted">
                  {project.featuredStack.join(" · ")}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-[0.1em] md:col-span-3 md:justify-end">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 text-text-primary transition-colors hover:text-text-secondary"
                >
                  Case study
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-text-secondary transition-colors hover:text-text-primary"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
