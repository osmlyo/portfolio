"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { usePortfolioStore } from "@/stores/usePortfolioStore";
import { cn } from "@/lib/utils";

const AVATAR_URL =
  "https://cdnb.artstation.com/p/users/avatars/013/798/659/large/8d4a89b6000ba971ff099cbc1689a65a.jpg?1791953801";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const theme = usePortfolioStore((s) => s.theme);
  const setTheme = usePortfolioStore((s) => s.setTheme);
  const activeSection = usePortfolioStore((s) => s.activeSection);
  const setReducedMotion = usePortfolioStore((s) => s.setReducedMotion);

  React.useEffect(() => {
    const savedTheme = window.localStorage.getItem("lv-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      setTheme("light");
      document.documentElement.setAttribute("data-theme", "light");
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReducedMotion(true);
    }

    const onMove = (e: PointerEvent) => {
      usePortfolioStore
        .getState()
        .setPointer(
          (e.clientX / window.innerWidth) * 2 - 1,
          -(e.clientY / window.innerHeight) * 2 + 1,
        );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [setTheme, setReducedMotion]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("lv-theme", next);
  };

  const otherLocale = locale === "en" ? "az" : "en";
  const switchedPath = pathname.replace(new RegExp(`^/${locale}`), `/${otherLocale}`);

  const navLinks = [
    { id: "hero", href: `/${locale}`, label: locale === "az" ? "Ana səhifə" : "Home" },
    { id: "about", href: `/${locale}#about`, label: t("about") },
    { id: "work", href: `/${locale}#work`, label: t("work") },
    { id: "contact", href: `/${locale}#contact`, label: t("contact") },
  ];

  return (
    <>
      {/* Exact busybee3d.art 3-part floating top chrome (size, spacing & height matched) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-7 sm:pt-7">
        <div className="mx-auto flex max-w-[1460px] items-center justify-between gap-3">
          {/* Top-Left Signature Badge Pill (h-11, 32px avatar + 32px emerald arrow circle) */}
          <a
            href="https://osmlyo.artstation.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="floating-pill pointer-events-auto inline-flex h-11 items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-1.5 shadow-sm transition-colors hover:border-accent/60"
          >
            <span className="relative h-8 w-8 overflow-hidden rounded-full border border-border">
              <Image
                src={AVATAR_URL}
                alt="Nurten Osmanova"
                fill
                sizes="32px"
                className="object-cover"
              />
            </span>
            <span className="px-1 text-[13px] font-semibold tracking-tight text-fg">
              OSMLYO
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cta-yellow text-cta-yellow-fg">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>

          {/* Top-Center Floating Pill Nav (h-12, roomy busybee3d pill sizing) */}
          <nav
            aria-label="Primary"
            className="floating-pill pointer-events-auto hidden h-12 items-center gap-1 rounded-full p-1.5 shadow-sm md:flex"
          >
            {navLinks.map((item) => {
              const isActive =
                pathname === `/${locale}` && activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "inline-flex h-9 items-center justify-center rounded-full px-5 text-[13px] font-medium transition-all",
                    isActive
                      ? "bg-fg text-bg shadow-xs"
                      : "text-fg-muted hover:text-fg",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Top-Right Language Switcher Pill (h-11, matching busybee3d EN | AZ pill) */}
          <div className="pointer-events-auto flex items-center gap-2">
            <div className="floating-pill inline-flex h-11 items-center gap-1 rounded-full p-1.5 shadow-sm">
              <Link
                href={locale === "en" ? pathname : switchedPath || "/en"}
                className={cn(
                  "inline-flex h-8 items-center justify-center rounded-full px-3.5 text-xs font-semibold uppercase transition-colors",
                  locale === "en"
                    ? "bg-fg text-bg"
                    : "text-fg-muted hover:text-fg",
                )}
              >
                EN
              </Link>
              <Link
                href={locale === "az" ? pathname : switchedPath || "/az"}
                className={cn(
                  "inline-flex h-8 items-center justify-center rounded-full px-3.5 text-xs font-semibold uppercase transition-colors",
                  locale === "az"
                    ? "bg-fg text-bg"
                    : "text-fg-muted hover:text-fg",
                )}
              >
                AZ
              </Link>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setMobileOpen(true)}
              aria-label={t("openMenu")}
              className="floating-pill h-11 w-11 md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      {/* Bottom-Right Floating Circular Theme Toggle (exact busybee3d.art position & 40px size) */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={t("theme")}
        className="fixed bottom-5 right-5 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-elevated text-fg shadow-lg transition-transform hover:scale-105 hover:border-accent sm:bottom-6 sm:right-6"
      >
        {theme === "light" ? (
          <Moon className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Sun className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogContent className="max-w-sm p-6">
          <div className="mb-6 flex items-center justify-between">
            <DialogTitle className="font-poster text-lg font-bold">
              NURTEN OSMANOVA
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(false)}
              aria-label="Close"
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <nav className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-fg transition-colors hover:bg-surface"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </DialogContent>
      </Dialog>
    </>
  );
}
