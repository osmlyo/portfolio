"use client";

import { usePortfolioStore } from "@/stores/usePortfolioStore";

export function ScrollProgress() {
  const progress = usePortfolioStore((s) => s.scrollProgress);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-accent transition-transform duration-75"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
