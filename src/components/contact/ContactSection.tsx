"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { gsap, MOTION_EASE, registerGsapPlugins, SplitText } from "@/lib/gsap";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    let split: SplitText | null = null;
    const mm = gsap.matchMedia(section);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Distinctive masked line/word reveal for closing headline
      split = SplitText.create(heading, {
        type: "lines,words",
        mask: "lines",
        aria: "auto",
      });

      gsap.from(split.words, {
        yPercent: 105,
        opacity: 0,
        duration: 1.0,
        stagger: 0.04,
        ease: MOTION_EASE.reveal,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: heading,
          start: "top 86%",
          once: true,
        },
      });

      const subAndCells = section.querySelectorAll("[data-contact-reveal]");
      if (subAndCells.length > 0) {
        gsap.from(subAndCells, {
          y: 18,
          opacity: 0,
          duration: 0.85,
          stagger: 0.075,
          ease: MOTION_EASE.reveal,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });
      }
    });

    return () => {
      split?.revert();
      mm.revert();
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains directly usable
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 md:py-32 lg:py-40"
    >
      <div className="editorial-container">
        <p
          data-contact-reveal=""
          className="font-mono text-xs uppercase tracking-[0.16em] text-text-muted"
        >
          Contact
        </p>

        <h2
          ref={headingRef}
          id="contact-heading"
          className="mt-4 max-w-4xl font-display text-5xl font-bold uppercase leading-[0.92] tracking-[-0.025em] text-text-primary sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {PROFILE.contact.headline}
        </h2>

        <p
          data-contact-reveal=""
          className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary"
        >
          Open to backend engineering, full-stack software development, and systems-focused roles. Reach out directly by email or connect below.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-4">
          {/* Email */}
          <div
            data-contact-reveal=""
            className="flex flex-col justify-between gap-5 bg-bg-primary p-6 transition-colors duration-300 ease-editorial hover:bg-bg-secondary"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
              Email
            </span>
            <div className="space-y-3">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="block break-all text-base font-medium text-text-primary transition-colors hover:text-text-secondary"
              >
                {PROFILE.contact.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-text-secondary transition-colors hover:text-text-primary"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    Copy address
                  </>
                )}
              </button>
            </div>
          </div>

          {/* GitHub */}
          <a
            data-contact-reveal=""
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between gap-5 bg-bg-primary p-6 transition-colors duration-300 ease-editorial hover:bg-bg-secondary"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
              GitHub
            </span>
            <div className="flex items-center justify-between gap-3">
              <span className="text-base font-medium text-text-primary transition-transform duration-300 ease-editorial group-hover:translate-x-1">
                @faheem-mukri
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-text-secondary transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:text-text-primary"
                aria-hidden="true"
              />
            </div>
          </a>

          {/* LinkedIn */}
          <a
            data-contact-reveal=""
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between gap-5 bg-bg-primary p-6 transition-colors duration-300 ease-editorial hover:bg-bg-secondary"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
              LinkedIn
            </span>
            <div className="flex items-center justify-between gap-3">
              <span className="text-base font-medium text-text-primary transition-transform duration-300 ease-editorial group-hover:translate-x-1">
                Faheem Mukri
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-text-secondary transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:text-text-primary"
                aria-hidden="true"
              />
            </div>
          </a>

          {/* Resume */}
          <div
            data-contact-reveal=""
            className="flex flex-col justify-between gap-5 bg-bg-primary p-6 transition-colors duration-300 ease-editorial hover:bg-bg-secondary"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
              Resume
            </span>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={PROFILE.contact.resumePdf}
                download="Faheem-Mukri-Resume.pdf"
                className="group inline-flex items-center gap-1.5 text-base font-medium text-text-primary transition-colors hover:text-text-secondary"
              >
                <Download
                  className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                Download PDF
              </a>
              <Link
                href={PROFILE.contact.resumePage}
                className="font-mono text-[11px] uppercase tracking-[0.1em] text-text-secondary transition-colors hover:text-text-primary"
              >
                View page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
