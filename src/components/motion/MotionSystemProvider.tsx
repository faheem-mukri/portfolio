"use client";

import Lenis from "lenis";
import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap, prefersReducedMotion, registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";

export function MotionSystemProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    registerGsapPlugins();

    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      anchors: true,
    });

    lenisRef.current = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", handleScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", handleScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll cleanly on route changes and keep ScrollTrigger synced after fonts load
  useEffect(() => {
    registerGsapPlugins();

    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (hash && lenisRef.current) {
        const target = document.querySelector(hash);
        if (target instanceof HTMLElement) {
          lenisRef.current.scrollTo(target, { duration: 1.0 });
        }
      } else if (!hash && lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
    }

    ScrollTrigger.refresh();

    if (typeof document === "undefined" || !document.fonts) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return <>{children}</>;
}
