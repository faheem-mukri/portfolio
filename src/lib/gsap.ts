"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let isRegistered = false;

export function registerGsapPlugins() {
  if (typeof window === "undefined" || isRegistered) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  isRegistered = true;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const MOTION_EASE = {
  reveal: "expo.out",
  smooth: "power3.out",
  progress: "power2.inOut",
  subtle: "power2.out",
} as const;

export { gsap, ScrollTrigger, SplitText };
