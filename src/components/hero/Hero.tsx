"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { PROFILE } from "@/content/profile";
import { gsap, MOTION_EASE, registerGsapPlugins, SplitText } from "@/lib/gsap";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const desktopNameRef = useRef<HTMLSpanElement>(null);
  const mobileNameRef = useRef<HTMLSpanElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsapPlugins();

    const section = sectionRef.current;
    if (!section) return;

    const splits: SplitText[] = [];
    const mm = gsap.matchMedia(section);

    mm.add(
      {
        desktop: "(min-width: 640px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 639px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktop } = context.conditions as {
          desktop: boolean;
          mobile: boolean;
        };

        const activeNameEl = desktop
          ? desktopNameRef.current
          : mobileNameRef.current;

        const navEls = section.querySelectorAll("[data-hero-nav]");
        const metaEls = section.querySelectorAll("[data-hero-meta]");

        const tl = gsap.timeline({
          defaults: { ease: MOTION_EASE.reveal },
        });

        // Extremely subtle one-shot atmospheric gradient settle
        if (bgRef.current) {
          tl.from(
            bgRef.current,
            {
              scale: 1.035,
              opacity: 0.75,
              duration: 1.6,
              ease: MOTION_EASE.subtle,
              clearProps: "transform",
            },
            0
          );
        }

        // Primary name masked character/line reveal
        if (activeNameEl) {
          const split = SplitText.create(activeNameEl, {
            type: "chars,lines",
            mask: "lines",
            aria: "auto",
          });
          splits.push(split);

          tl.from(
            split.chars,
            {
              yPercent: 108,
              opacity: 0,
              duration: 1.0,
              stagger: desktop ? 0.022 : 0.026,
              ease: MOTION_EASE.reveal,
              clearProps: "transform,opacity",
            },
            0.05
          );
        }

        // Top navigation staggered entrance
        if (navEls.length > 0) {
          tl.from(
            navEls,
            {
              y: -8,
              opacity: 0,
              duration: 0.7,
              stagger: 0.045,
              ease: MOTION_EASE.smooth,
              clearProps: "transform,opacity",
            },
            0.16
          );
        }

        // Hairline divider expansion
        if (ruleRef.current) {
          tl.from(
            ruleRef.current,
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.9,
              ease: MOTION_EASE.progress,
              clearProps: "transform",
            },
            0.22
          );
        }

        // Bottom supporting metadata understated fade-up
        if (metaEls.length > 0) {
          tl.from(
            metaEls,
            {
              y: 12,
              opacity: 0,
              duration: 0.7,
              stagger: 0.06,
              ease: MOTION_EASE.smooth,
              clearProps: "transform,opacity",
            },
            0.32
          );
        }
      }
    );

    return () => {
      splits.forEach((s) => s.revert());
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden border-b border-border-hairline bg-bg-primary"
    >
      {/* Monochromatic charcoal gradient layer */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-charcoal will-change-transform"
      />

      {/* Subtle architectural hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 h-px bg-border-hairline/70 md:top-20"
      />

      {/* Top Navigation */}
      <Navbar variant="hero" />

      {/* Quiet atmospheric mid-space */}
      <div className="editorial-container relative z-10 flex flex-1 items-center justify-between py-8 md:py-12">
        <span className="sr-only">
          {PROFILE.name}, {PROFILE.role} based in {PROFILE.location}.
        </span>
      </div>

      {/* Bottom-anchored Monumental Typography & Minimal Metadata */}
      <div className="editorial-container relative z-10 min-w-0 pb-7 pt-4 md:pb-10">
        <h1 className="font-display font-bold uppercase tracking-[-0.032em] text-text-primary select-none">
          <span
            ref={mobileNameRef}
            className="block text-[20vw] leading-[0.84] sm:hidden"
          >
            FAHEEM
            <br />
            MUKRI
          </span>
          <span
            ref={desktopNameRef}
            className="hidden whitespace-nowrap leading-[0.84] sm:block sm:text-[15vw] xl:text-[15.2vw] 2xl:text-[218px]"
          >
            FAHEEM MUKRI
          </span>
        </h1>

        <div className="relative mt-6 flex flex-col items-start justify-between gap-3 pt-4 sm:flex-row sm:flex-wrap sm:items-center md:mt-8 md:pt-5">
          <div
            ref={ruleRef}
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-border-subtle/80"
          />

          <div
            data-hero-meta=""
            className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary md:gap-x-4 md:text-xs md:tracking-[0.14em]"
          >
            <span>{PROFILE.location}</span>
            <span aria-hidden="true" className="text-text-muted">
              /
            </span>
            <span className="text-text-primary">{PROFILE.role}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary md:gap-7 md:text-xs md:tracking-[0.14em]">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              data-hero-meta=""
              className="group inline-flex items-center gap-1 transition-colors hover:text-text-primary focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
            >
              GitHub
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-hero-meta=""
              className="group inline-flex items-center gap-1 transition-colors hover:text-text-primary focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
            >
              LinkedIn
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#projects"
              aria-label="Scroll to selected projects"
              data-hero-meta=""
              className="group hidden items-center gap-1.5 text-text-muted transition-colors hover:text-text-primary sm:inline-flex"
            >
              <span>Scroll</span>
              <ArrowDown
                className="h-3 w-3 transition-transform duration-300 ease-editorial group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
