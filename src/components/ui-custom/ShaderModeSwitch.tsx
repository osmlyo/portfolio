"use client";

import { useTranslations } from "next-intl";
import { usePortfolioStore, type ShaderMode } from "@/stores/usePortfolioStore";
import { cn } from "@/lib/utils";

const MODES: ShaderMode[] = ["final", "clay", "wireframe"];

export function ShaderModeSwitch({ className }: { className?: string }) {
  const t = useTranslations("shader");
  const shaderMode = usePortfolioStore((s) => s.shaderMode);
  const setShaderMode = usePortfolioStore((s) => s.setShaderMode);

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-surface/90 p-1 backdrop-blur-md",
        className,
      )}
    >
      {MODES.map((id) => {
        const active = shaderMode === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setShaderMode(id)}
            aria-pressed={active}
            className={cn(
              "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
              active
                ? "bg-accent text-accent-fg shadow-xs"
                : "text-fg-muted hover:text-fg",
            )}
          >
            {t(id)}
          </button>
        );
      })}
    </div>
  );
}
