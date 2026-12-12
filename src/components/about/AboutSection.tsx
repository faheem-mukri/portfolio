"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useSectionReveal } from "@/lib/useSectionReveal";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionReveal(sectionRef, {
    selector: "[data-about-reveal]",
    y: 22,
    stagger: 0.08,
    duration: 0.75,
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border-hairline py-20 md:py-28 lg:py-32"
    >
      <div className="editorial-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left column: Section index & Philosophy */}
        <div className="lg:col-span-5">
          <p
            data-about-reveal=""
            className="font-mono text-xs uppercase tracking-[0.16em] text-text-muted"
          >
            About
          </p>
          <h2
            data-about-reveal=""
            id="about-heading"
            className="mt-2 font-display text-4xl font-bold uppercase tracking-[-0.02em] text-text-primary md:text-5xl"
          >
            Engineering Approach
          </h2>
          <blockquote
            data-about-reveal=""
            className="mt-8 border-l border-border-strong pl-5 text-base leading-relaxed text-text-secondary md:text-lg"
          >
            &ldquo;{PROFILE.philosophy}&rdquo;
          </blockquote>
        </div>

        {/* Right column: Concise background & interests */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-7">
          <div data-about-reveal="" className="space-y-5">
            <p className="text-xl font-medium leading-snug text-text-primary md:text-2xl">
              {PROFILE.about.headline}
            </p>
            {PROFILE.about.body.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-prose text-base leading-relaxed text-text-secondary"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div
            data-about-reveal=""
            className="grid grid-cols-1 gap-8 border-t border-border-hairline pt-8 sm:grid-cols-2"
          >
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
                Areas of Focus
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-text-primary">
                {PROFILE.interests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
                  Profiles &amp; Background
                </h3>
                <div className="mt-3 flex flex-col gap-2 font-mono text-xs uppercase tracking-[0.1em]">
                  <a
                    href={PROFILE.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-text-primary transition-colors hover:text-text-secondary"
                  >
                    GitHub / faheem-mukri
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-text-primary transition-colors hover:text-text-secondary"
                  >
                    LinkedIn
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-1.5 pt-2 text-text-secondary transition-colors hover:text-text-primary"
                  >
                    Full profile page
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
