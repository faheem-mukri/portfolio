"use client";

import { useEffect, type RefObject } from "react";
import { gsap, MOTION_EASE, registerGsapPlugins } from "@/lib/gsap";

interface SectionRevealOptions {
  selector?: string;
  y?: number;
  stagger?: number;
  duration?: number;
  start?: string;
}

/**
 * Reusable GSAP ScrollTrigger staggered entrance hook.
 * Automatically respects prefers-reduced-motion via gsap.matchMedia()
 * and cleans up all triggers/tweens on unmount.
 */
export function useSectionReveal(
  containerRef: RefObject<HTMLElement | null>,
  options: SectionRevealOptions = {}
) {
  const {
    selector = "[data-reveal]",
    y = 20,
    stagger = 0.08,
    duration = 0.9,
    start = "top 85%",
  } = options;

  useEffect(() => {
    registerGsapPlugins();
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia(container);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = container.querySelectorAll(selector);
      if (targets.length === 0) return;

      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        stagger,
        ease: MOTION_EASE.reveal,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: container,
          start,
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [containerRef, selector, y, stagger, duration, start]);
}
