"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type FeatureStatus, type ProjectCaseStudy } from "@/content/projects";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { ProjectPreviewVisual } from "@/components/projects/ProjectPreviewVisual";
import { gsap, MOTION_EASE, registerGsapPlugins, SplitText } from "@/lib/gsap";

interface CaseStudyTemplateProps {
  project: ProjectCaseStudy;
}

const FEATURE_STATUS_LABELS: Record<FeatureStatus, string> = {
  implemented: "Implemented",
  experimental: "Experimental",
  planned: "Planned",
};

function getStatusClasses(status: FeatureStatus): string {
  switch (status) {
    case "implemented":
      return "border-border-strong text-text-primary";
    case "experimental":
      return "border-border-subtle text-text-secondary";
    case "planned":
      return "border-border-hairline text-text-muted";
  }
}

export function CaseStudyTemplate({ project }: CaseStudyTemplateProps) {
  const articleRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const article = articleRef.current;
    const title = titleRef.current;
    if (!article || !title) return;

    let split: SplitText | null = null;
    const mm = gsap.matchMedia(article);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      split = SplitText.create(title, {
        type: "chars,lines",
        mask: "lines",
        aria: "auto",
      });

      gsap.from(split.chars, {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        stagger: 0.022,
        ease: MOTION_EASE.reveal,
        clearProps: "transform,opacity",
      });

      const sections = article.querySelectorAll("[data-case-section]");
      sections.forEach((section) => {
        gsap.from(section, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          ease: MOTION_EASE.reveal,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        });
      });
    });

    return () => {
      split?.revert();
      mm.revert();
    };
  }, [project.slug]);

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < PROJECTS.length - 1
      ? PROJECTS[currentIndex + 1]
      : null;

  return (
    <article ref={articleRef} className="pb-24">
      {/* Case Study Header */}
      <header className="border-b border-border-hairline bg-hero-charcoal pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="editorial-container">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to selected projects
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
            <span>{project.category}</span>
            <span aria-hidden="true">/</span>
            <span className="border border-border-subtle px-2 py-0.5 text-[11px] text-text-secondary">
              {project.status.label}
            </span>
          </div>

          <h1
            ref={titleRef}
            className="mt-4 font-display text-6xl font-bold uppercase leading-[0.9] tracking-[-0.03em] text-text-primary sm:text-7xl md:text-8xl"
          >
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-text-secondary md:text-xl">
            {project.shortDescription}
          </p>

          {/* Action links & quick metadata */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-border-subtle pt-6 md:grid-cols-12 md:items-center">
            <div className="flex flex-wrap items-center gap-5 md:col-span-5">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-text-primary bg-text-primary px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-bg-primary transition-colors hover:bg-transparent hover:text-text-primary"
                >
                  Live application
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-border-subtle px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-text-primary transition-colors hover:border-text-primary"
                >
                  GitHub repository
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {!project.links.github && !project.links.live && (
                <span className="border border-border-subtle px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-text-secondary">
                  Local R&amp;D — Repository Not Yet Published
                </span>
              )}
            </div>

            <div className="md:col-span-7 md:text-right">
              <p className="font-mono text-xs leading-relaxed text-text-secondary">
                {project.status.summary}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="editorial-container divide-y divide-border-hairline">
        {/* 01. Overview & Problem / Goals */}
        <section
          data-case-section=""
          className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
              Overview
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-text-primary">
              Problem &amp; Goals
            </h2>
          </div>

          <div className="space-y-8 lg:col-span-8">
            <p className="text-lg leading-relaxed text-text-primary">
              {project.overview}
            </p>

            <div className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
                Problem &amp; Motivation
              </h3>
              {project.problemAndMotivation.map((item) => (
                <p key={item} className="text-base leading-relaxed text-text-secondary">
                  {item}
                </p>
              ))}
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
                Engineering Goals
              </h3>
              <ul className="mt-4 divide-y divide-border-hairline border-y border-border-hairline">
                {project.goals.map((goal) => (
                  <li
                    key={goal}
                    className="grid grid-cols-[1.25rem_1fr] items-baseline gap-3 py-3 text-sm leading-relaxed text-text-secondary md:text-base"
                  >
                    <span aria-hidden="true" className="font-mono text-xs text-text-muted">
                      —
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 02. Screenshots & Visuals */}
        <section
          data-case-section=""
          className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
              Visual Evidence
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-text-primary">
              {project.screenshots.length > 0 ? "Application Captures" : "Technical Schematic"}
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-8">
            {project.screenshots.length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {project.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="border border-border-subtle bg-bg-secondary p-3"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-hairline bg-bg-primary">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 65vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-3 px-1 font-mono text-xs text-text-secondary">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <ProjectPreviewVisual project={project} />
            )}
          </div>
        </section>

        {/* 03. Features (Implemented vs Experimental vs Planned) */}
        <section
          data-case-section=""
          className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
              Scope &amp; Status
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-text-primary">
              Features &amp; Capabilities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Explicitly separates completed implementation from experimental and planned work.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border-hairline border-y border-border-hairline">
              {project.features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-base font-medium text-text-primary">
                      {feature.title}
                    </h3>
                    <p className="max-w-2xl text-sm leading-relaxed text-text-secondary">
                      {feature.detail}
                    </p>
                  </div>
                  <span
                    className={`mt-1 shrink-0 self-start border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${getStatusClasses(
                      feature.status
                    )}`}
                  >
                    {FEATURE_STATUS_LABELS[feature.status]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04. Technical Stack */}
        <section
          data-case-section=""
          className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
              Technologies
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-text-primary">
              Technical Stack
            </h2>
          </div>

          <div className="divide-y divide-border-hairline border-y border-border-hairline lg:col-span-8">
            {project.stackGroups.map((group) => (
              <div
                key={group.layer}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-text-muted sm:col-span-4">
                  {group.layer}
                </span>
                <p className="text-sm font-medium text-text-primary sm:col-span-8">
                  {group.items.join("  ·  ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 05. Architecture */}
        <section
          data-case-section=""
          className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
              System Design
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-text-primary">
              Architecture
            </h2>
          </div>

          <div className="lg:col-span-8">
            <ArchitectureDiagram
              summary={project.architecture.summary}
              nodes={project.architecture.nodes}
              edges={project.architecture.edges}
              flowSteps={project.architecture.flowSteps}
            />
          </div>
        </section>

        {/* 06. Database Design (when relevant) */}
        {project.databaseDesign && (
          <section
          data-case-section=""
          className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16"
        >
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
                Data Layer
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-text-primary">
                Database Design
              </h2>
              <p className="mt-3 font-mono text-xs text-text-secondary">
                {project.databaseDesign.engine}
              </p>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <p className="text-base leading-relaxed text-text-secondary">
                {project.databaseDesign.summary}
              </p>

              <div className="grid grid-cols-1 gap-4">
                {project.databaseDesign.tables.map((table) => (
                  <div
                    key={table.name}
                    className="border border-border-subtle bg-bg-secondary p-5"
                  >
                    <h3 className="font-mono text-sm font-medium text-text-primary">
                      {table.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {table.purpose}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {table.keyColumns.map((col) => (
                        <span
                          key={col}
                          className="border border-border-hairline bg-bg-primary px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                        >
                          {col}
                        </span>
                      ))}
                    </div>
                    {table.indexes && table.indexes.length > 0 && (
                      <p className="mt-3 font-mono text-[11px] text-text-muted">
                        Indexes: {table.indexes.join(", ")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 07. Engineering Decisions */}
        <section
          data-case-section=""
          className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
              Trade-offs
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-text-primary">
              Engineering Decisions
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {project.engineeringDecisions.map((item) => (
              <div
                key={item.decision}
                className="border border-border-subtle bg-bg-secondary p-5 md:p-6"
              >
                <h3 className="text-base font-medium text-text-primary md:text-lg">
                  {item.decision}
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 border-t border-border-hairline pt-4 md:grid-cols-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                      Rationale
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      {item.rationale}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                      Trade-off
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      {item.tradeoff}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 08. Technical Challenges & Solutions */}
        <section
          data-case-section=""
          className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
              Debugging &amp; Fixes
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-text-primary">
              Challenges &amp; Solutions
            </h2>
          </div>

          <div className="divide-y divide-border-hairline border-y border-border-hairline lg:col-span-8">
            {project.challengesAndSolutions.map((item) => (
              <div key={item.challenge} className="space-y-3 py-6">
                <h3 className="text-base font-medium text-text-primary md:text-lg">
                  {item.challenge}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-text-muted">
                    Root Cause:{" "}
                  </span>
                  {item.rootCause}
                </p>
                <p className="text-sm leading-relaxed text-text-primary/90">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-text-muted">
                    Solution:{" "}
                  </span>
                  {item.solution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Prev / Next Navigation */}
        <nav
          aria-label="Project case study pagination"
          className="grid grid-cols-1 gap-4 pt-12 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-col justify-between border border-border-subtle bg-bg-secondary p-6 transition-colors hover:border-border-strong"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous Project
              </span>
              <span className="mt-3 font-display text-3xl font-bold uppercase text-text-primary group-hover:text-text-secondary">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col justify-between border border-border-subtle bg-bg-secondary p-6 text-left transition-colors hover:border-border-strong sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted sm:justify-end">
                Next Project
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-3 font-display text-3xl font-bold uppercase text-text-primary group-hover:text-text-secondary">
                {nextProject.title}
              </span>
            </Link>
          ) : (
            <Link
              href="/#contact"
              className="group flex flex-col justify-between border border-border-subtle bg-bg-secondary p-6 text-left transition-colors hover:border-border-strong sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted sm:justify-end">
                Next Step
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-3 font-display text-3xl font-bold uppercase text-text-primary group-hover:text-text-secondary">
                Get in touch
              </span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
