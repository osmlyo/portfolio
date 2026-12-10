"use client";

import * as React from "react";
import { usePortfolioStore } from "@/stores/usePortfolioStore";

export function Preloader() {
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const [visible, setVisible] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [exiting, setExiting] = React.useState(false);

  React.useEffect(() => {
    if (reducedMotion) return;
    if (window.sessionStorage.getItem("nurten-intro-seen") === "1") return;

    setVisible(true);
    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.min(18, 100 - current);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(interval);
        window.sessionStorage.setItem("nurten-intro-seen", "1");
        setExiting(true);
        window.setTimeout(() => setVisible(false), 420);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg transition-opacity duration-500 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex w-48 flex-col items-center gap-4">
        <span className="text-xs font-medium tracking-tight text-fg-muted">
          Nurten Osmanova
        </span>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full origin-left bg-accent transition-transform duration-100"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
        <span className="font-mono text-[11px] tabular-nums text-accent">
          {String(progress).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
