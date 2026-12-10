"use client";

import * as React from "react";
import { usePortfolioStore } from "@/stores/usePortfolioStore";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

interface ScrambleTextProps {
  phrases: string[];
  className?: string;
  intervalMs?: number;
}

export function ScrambleText({
  phrases,
  className,
  intervalMs = 4200,
}: ScrambleTextProps) {
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const [index, setIndex] = React.useState(0);
  const [display, setDisplay] = React.useState(phrases[0] ?? "");

  React.useEffect(() => {
    if (reducedMotion || phrases.length <= 1) {
      setDisplay(phrases[0] ?? "");
      return;
    }

    const cycle = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, intervalMs);

    return () => window.clearInterval(cycle);
  }, [phrases, intervalMs, reducedMotion]);

  React.useEffect(() => {
    const target = phrases[index] ?? "";
    if (reducedMotion) {
      setDisplay(target);
      return;
    }

    let frame = 0;
    const totalFrames = 14;
    const timer = window.setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const revealed = Math.floor(progress * target.length);
      const next = target
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          if (i < revealed) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)] ?? char;
        })
        .join("");

      setDisplay(next);
      if (frame >= totalFrames) {
        window.clearInterval(timer);
        setDisplay(target);
      }
    }, 34);

    return () => window.clearInterval(timer);
  }, [index, phrases, reducedMotion]);

  return <span className={className}>{display}</span>;
}
