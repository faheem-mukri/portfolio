"use client";

import { useRef } from "react";
import { PROFILE } from "@/content/profile";
import { useSectionReveal } from "@/lib/useSectionReveal";

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionReveal(sectionRef, {
    selector: "[data-skill-reveal]",
    y: 16,
    stagger: 0.055,
    duration: 0.65,
  });

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border-hairline py-20 md:py-28 lg:py-32"
    >
      <div className="editorial-container">
        <div
          data-skill-reveal=""
          className="mb-12 flex flex-col justify-between gap-4 border-b border-border-hairline pb-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-muted">
              Capabilities
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-4xl font-bold uppercase tracking-[-0.02em] text-text-primary md:text-5xl"
            >
              Technical Skills
            </h2>
          </div>
          <p className="max-w-sm text-sm text-text-secondary">
            Core technologies used across shipped web applications, databases, and ML experiments.
          </p>
        </div>

        {/* Clean ruled directory instead of logo wall */}
        <div className="divide-y divide-border-hairline border-b border-border-hairline">
          {PROFILE.skills.map((category) => (
            <div
              key={category.id}
              data-skill-reveal=""
              className="grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:items-baseline md:gap-8 md:py-6"
            >
              <div className="md:col-span-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-text-secondary md:text-sm">
                  {category.label}
                </h3>
              </div>

              <div className="md:col-span-8">
                <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base font-medium text-text-primary md:text-lg">
                  {category.items.map((item, itemIdx) => (
                    <li key={item} className="inline-flex items-center gap-3">
                      <span>{item}</span>
                      {itemIdx < category.items.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-text-muted"
                        >
                          /
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
