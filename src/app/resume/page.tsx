import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { PrintResumeButton } from "@/components/ui/PrintResumeButton";
import { PROFILE } from "@/content/profile";
import { PROJECTS } from "@/content/projects";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Curriculum vitae and technical overview of Faheem Mukri, Backend Engineer and Software Developer.",
};

export default function ResumePage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <div className="no-print">
        <Navbar />
      </div>

      <main className="editorial-container flex-1 py-12 md:py-20">
        <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.contact.resumePdf}
              download="Faheem-Mukri-Resume.pdf"
              className="inline-flex items-center gap-1.5 border border-text-primary bg-text-primary px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-bg-primary transition-colors hover:bg-transparent hover:text-text-primary"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <PrintResumeButton />
          </div>
        </div>

        {/* Printable Document Sheet */}
        <section className="mx-auto max-w-4xl border border-border-subtle bg-bg-secondary p-6 sm:p-10 md:p-14 print:border-0 print:bg-white print:p-0 print:text-black">
          <header className="border-b border-border-subtle pb-8 print:border-neutral-300">
            <h1 className="font-display text-5xl font-bold uppercase tracking-[-0.02em] text-text-primary print:text-black md:text-6xl">
              {PROFILE.name}
            </h1>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-text-secondary print:text-neutral-700">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-text-secondary print:text-neutral-700">
              <a href={`mailto:${PROFILE.contact.email}`} className="hover:text-text-primary">
                {PROFILE.contact.email}
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-text-primary"
              >
                github.com/faheem-mukri
                <ArrowUpRight className="h-3 w-3 no-print" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-text-primary"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3 no-print" aria-hidden="true" />
              </a>
            </div>
          </header>

          {/* Summary */}
          <div className="border-b border-border-hairline py-6 print:border-neutral-300">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted print:text-neutral-600">
              Summary
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary print:text-neutral-800 md:text-base">
              {PROFILE.about.headline} {PROFILE.philosophy}
            </p>
          </div>

          {/* Projects */}
          <div className="border-b border-border-hairline py-6 print:border-neutral-300">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted print:text-neutral-600">
              Selected Engineering Projects
            </h2>
            <div className="mt-4 space-y-6">
              {PROJECTS.map((project) => (
                <div key={project.slug} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-text-primary print:text-black">
                      {project.title}{" "}
                      <span className="font-mono text-xs font-normal text-text-muted print:text-neutral-600">
                        — {project.category}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-text-secondary print:text-neutral-600">
                      {project.status.label}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-text-secondary print:text-neutral-800">
                    {project.shortDescription}
                  </p>
                  <p className="font-mono text-[11px] text-text-muted print:text-neutral-600">
                    Stack: {project.featuredStack.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="pt-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted print:text-neutral-600">
              Technical Skills
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROFILE.skills.map((category) => (
                <div key={category.id}>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-text-muted print:text-neutral-600">
                    {category.label}:{" "}
                  </span>
                  <span className="text-sm text-text-primary print:text-black">
                    {category.items.join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div className="no-print">
        <Footer />
      </div>
    </div>
  );
}
