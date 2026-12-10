"use client";

import * as React from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap/register";
import { usePortfolioStore, type SectionId } from "@/stores/usePortfolioStore";

const SECTIONS: SectionId[] = ["hero", "about", "work", "education", "skills", "contact"];

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  React.useEffect(() => {
    registerGsap();

    const updateProgress = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      usePortfolioStore.getState().setScrollProgress(progress);

      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.2) {
          usePortfolioStore.getState().setActiveSection(id);
          break;
        }
      }
    };

    if (reducedMotion) {
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
      return () => window.removeEventListener("scroll", updateProgress);
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", () => {
      ScrollTrigger.update();
      updateProgress();
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    updateProgress();

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
