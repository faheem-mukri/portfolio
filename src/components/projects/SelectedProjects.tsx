"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/content/projects";
import { ProjectPreviewVisual } from "@/components/projects/ProjectPreviewVisual";
import { gsap, MOTION_EASE, registerGsapPlugins, SplitText } from "@/lib/gsap";

function getTileGridClass(slug: string): string {
  switch (slug) {
    case "invoiceforge":
      return "md:col-span-12 lg:col-span-8";
    case "pixora":
      return "md:col-span-12 lg:col-span-4";
    case "tinylitgpt":
      return "md:col-span-6 lg:col-span-7";
    case "bmo":
      return "md:col-span-6 lg:col-span-5";
    default:
      return "md:col-span-6";
  }
}

function ProjectBentoTile({ project }: { project: ProjectCaseStudy }) {
  return (
    <article
      data-project-tile=""
      className={`group flex min-w-0 flex-col justify-between rounded-xs border border-border-subtle bg-bg-secondary p-5 transition-colors duration-300 ease-editorial hover:border-border-strong md:p-7 ${getTileGridClass(
        project.slug
      )}`}
    >
      {/* Top metadata bar */}
      <div>
        <div className="flex items-start justify-between gap-3 border-b border-border-hairline pb-4">
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-text-secondary">
            {project.category}
          </span>

          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
            {project.status.label}
          </span>
        </div>

        {/* Title & short description */}
        <div className="mt-5 flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-3xl font-bold uppercase tracking-[-0.02em] text-text-primary transition-transform duration-300 ease-editorial group-hover:translate-x-1.5 md:text-4xl">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors hover:text-text-secondary focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
              >
                {project.title}
              </Link>
            </h3>
          </div>

          <p className="max-w-[58ch] text-sm leading-relaxed text-text-secondary md:text-[15px]">
            {project.shortDescription}
          </p>
        </div>
      </div>

      {/* Preview Visual */}
      <div className="my-6 flex-1">
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`Open ${project.title} case study`}
          className="block h-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
        >
          <ProjectPreviewVisual project={project} />
        </Link>
      </div>

      {/* Footer: Tech strip & Action links */}
      <div className="flex flex-col gap-4 border-t border-border-hairline pt-4">
        <p className="font-mono text-[11px] leading-relaxed text-text-muted">
          {project.featuredStack.join("  ·  ")}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-text-primary transition-colors hover:text-text-secondary focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
          >
            <span>Explore case study</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.1em] text-text-secondary">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 transition-colors hover:text-text-primary"
              >
                GitHub
                <ArrowUpRight
                  className="h-3 w-3 transition-transform duration-200 ease-editorial group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 transition-colors hover:text-text-primary"
              >
                Live
                <ArrowUpRight
                  className="h-3 w-3 transition-transform duration-200 ease-editorial group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
            {!project.links.github && !project.links.live && (
              <span className="text-text-muted">Private R&amp;D</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function SelectedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    const heading = headingRef.current;
    const grid = gridRef.current;
    if (!section || !heading || !grid) return;

    let split: SplitText | null = null;
    const mm = gsap.matchMedia(section);

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktopMotion: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktopMotion } = context.conditions as {
          motion: boolean;
          desktopMotion: boolean;
        };

        // Section heading masked reveal
        split = SplitText.create(heading, {
          type: "lines,words",
          mask: "lines",
          aria: "auto",
        });

        gsap.from(split.words, {
          yPercent: 105,
          opacity: 0,
          duration: 0.95,
          stagger: 0.045,
          ease: MOTION_EASE.reveal,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            once: true,
          },
        });

        // Header supporting text
        const headerMeta = section.querySelectorAll("[data-projects-meta]");
        if (headerMeta.length > 0) {
          gsap.from(headerMeta, {
            y: 16,
            opacity: 0,
            duration: 0.85,
            stagger: 0.07,
            ease: MOTION_EASE.reveal,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 84%",
              once: true,
            },
          });
        }

        // Staggered bento tile reveal
        const tiles = grid.querySelectorAll("[data-project-tile]");
        gsap.from(tiles, {
          y: 26,
          opacity: 0,
          duration: 0.95,
          stagger: 0.11,
          ease: MOTION_EASE.reveal,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: grid,
            start: "top 86%",
            once: true,
          },
        });

        // Image / schematic clipping reveal per tile
        const mediaFrames = grid.querySelectorAll("[data-project-media]");
        mediaFrames.forEach((frame) => {
          gsap.from(frame, {
            clipPath: "inset(8% 0% 0% 0%)",
            duration: 1.0,
            ease: MOTION_EASE.reveal,
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: frame,
              start: "top 88%",
              once: true,
            },
          });
        });

        // Controlled subtle vertical parallax on desktop screenshots only
        if (desktopMotion) {
          const parallaxImages = grid.querySelectorAll("[data-project-parallax]");
          parallaxImages.forEach((img) => {
            gsap.fromTo(
              img,
              { yPercent: -2.5 },
              {
                yPercent: 2.5,
                ease: "none",
                scrollTrigger: {
                  trigger: img.closest("[data-project-tile]") || img,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          });
        }
      }
    );

    return () => {
      split?.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="selected-projects-heading"
      className="border-b border-border-hairline py-20 md:py-28 lg:py-32"
    >
      <div className="editorial-container">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-border-hairline pb-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <p
              data-projects-meta=""
              className="font-mono text-xs uppercase tracking-[0.16em] text-text-muted"
            >
              Selected Work
            </p>
            <h2
              ref={headingRef}
              id="selected-projects-heading"
              className="mt-2 font-display text-4xl font-bold uppercase tracking-[-0.02em] text-text-primary md:text-6xl"
            >
              Selected Projects
            </h2>
          </div>

          <div
            data-projects-meta=""
            className="flex items-center justify-between gap-6 md:justify-end"
          >
            <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
              Production web systems, caching layers, transformer internals, and local AI exploration.
            </p>
            <Link
              href="/projects"
              className="group hidden shrink-0 items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] text-text-primary transition-colors hover:text-text-secondary md:inline-flex"
            >
              All projects
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Asymmetric 12-column Bento Grid */}
        <div ref={gridRef} className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {PROJECTS.map((project) => (
            <ProjectBentoTile key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
