"use client";

import { usePortfolioStore } from "@/stores/usePortfolioStore";

export function HudCoordinate() {
  const activeSection = usePortfolioStore((s) => s.activeSection);
  const scrollProgress = usePortfolioStore((s) => s.scrollProgress);
  const quality = usePortfolioStore((s) => s.quality);

  const pct = Math.round(scrollProgress * 100)
    .toString()
    .padStart(3, "0");

  return (
    <div
      aria-hidden="true"
      className="glass-panel pointer-events-none fixed bottom-5 left-5 z-20 hidden items-center gap-3 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-fg-muted lg:inline-flex"
    >
      <span className="inline-block h-2 w-2 rounded-full bg-accent" />
      <span>SEC/{activeSection}</span>
      <span className="text-border">|</span>
      <span>Z:{pct}%</span>
      <span className="text-border">|</span>
      <span>GPU:{quality}</span>
    </div>
  );
}
