"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Command } from "cmdk";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { usePortfolioStore } from "@/stores/usePortfolioStore";

export function CommandPalette() {
  const t = useTranslations("command");
  const nav = useTranslations("nav");
  const shader = useTranslations("shader");
  const locale = useLocale();
  const router = useRouter();

  const open = usePortfolioStore((s) => s.commandOpen);
  const setOpen = usePortfolioStore((s) => s.setCommandOpen);
  const setShaderMode = usePortfolioStore((s) => s.setShaderMode);
  const theme = usePortfolioStore((s) => s.theme);
  const setTheme = usePortfolioStore((s) => s.setTheme);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!usePortfolioStore.getState().commandOpen);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setOpen]);

  const run = (fn: () => void) => {
    fn();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="overflow-hidden p-0">
        <DialogTitle className="sr-only">Command</DialogTitle>
        <Command className="flex flex-col bg-transparent text-fg">
          <Command.Input
            placeholder={t("placeholder")}
            className="h-12 w-full border-b border-border bg-transparent px-4 text-sm text-fg placeholder:text-fg-muted focus:outline-none"
          />
          <Command.List className="max-h-72 overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-fg-muted">
              {t("empty")}
            </Command.Empty>

            <Command.Group heading={t("groupNav")} className="px-2 py-1 text-xs text-fg-muted">
              {(["work", "about", "education", "contact"] as const).map((sec) => (
                <Command.Item
                  key={sec}
                  onSelect={() => run(() => router.push(`/${locale}#${sec}`))}
                  className="flex cursor-pointer items-center rounded-lg px-3 py-2 text-sm text-fg aria-selected:bg-accent-soft aria-selected:text-accent"
                >
                  {nav(sec)}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading={t("group3d")} className="mt-2 px-2 py-1 text-xs text-fg-muted">
              {(["final", "clay", "wireframe"] as const).map((m) => (
                <Command.Item
                  key={m}
                  onSelect={() => run(() => setShaderMode(m))}
                  className="flex cursor-pointer items-center rounded-lg px-3 py-2 text-sm text-fg aria-selected:bg-accent-soft aria-selected:text-accent"
                >
                  {shader(m)}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading={t("groupPrefs")} className="mt-2 px-2 py-1 text-xs text-fg-muted">
              <Command.Item
                onSelect={() =>
                  run(() => {
                    const next = theme === "light" ? "dark" : "light";
                    setTheme(next);
                    document.documentElement.setAttribute("data-theme", next);
                  })
                }
                className="flex cursor-pointer items-center rounded-lg px-3 py-2 text-sm text-fg aria-selected:bg-accent-soft aria-selected:text-accent"
              >
                {nav("theme")}
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
