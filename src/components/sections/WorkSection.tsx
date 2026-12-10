"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { STUDIO_PROJECTS } from "@content/projects";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function WorkSection() {
  const t = useTranslations("work");
  const locale = useLocale() as "en" | "az";
  const [viewMode, setViewMode] = React.useState<"index" | "grid">("index");
  const [hoveredIdx, setHoveredIdx] = React.useState(0);

  const activeProject = STUDIO_PROJECTS[hoveredIdx] ?? STUDIO_PROJECTS[0]!;

  return (
    <section id="work" className="px-6 py-28 sm:py-40">
      <div className="mx-auto max-w-[1200px]">
        {/* Header + BusyBee3D GRID VIEW Toggle Pill */}
        <Reveal>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-poster text-h1 text-fg">
              {locale === "az" ? "SON İŞLƏR" : "RECENT ARTWORKS"}
            </h2>

            <button
              type="button"
              onClick={() =>
                setViewMode((prev) => (prev === "index" ? "grid" : "index"))
              }
              className="floating-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-fg transition-colors hover:border-accent hover:text-accent"
            >
              {viewMode === "index" ? (
                <>
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === "az" ? "QRİD GÖRÜNÜŞÜ" : "GRID VIEW"}</span>
                </>
              ) : (
                <>
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === "az" ? "SİYAHI" : "INDEX VIEW"}</span>
                </>
              )}
            </button>
          </div>
        </Reveal>

        {viewMode === "index" ? (
          /* BusyBee3D-inspired Minimalist Index List with Floating Hover Preview */
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between border-b border-border pb-3 text-xs font-medium uppercase tracking-wider text-fg-muted">
                <span>{locale === "az" ? "Layihə" : "Project"}</span>
                <span>{locale === "az" ? "İl" : "Year"}</span>
              </div>

              <div className="divide-y divide-border/80">
                {STUDIO_PROJECTS.map((project, idx) => {
                  const copy = locale === "az" ? project.az : project.en;
                  const active = hoveredIdx === idx;
                  return (
                    <Link
                      key={project.slug}
                      href={`/${locale}/work/${project.slug}`}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onFocus={() => setHoveredIdx(idx)}
                      className="group flex items-center justify-between gap-6 py-7 transition-colors"
                    >
                      <div>
                        <h3
                          className={cn(
                            "text-xl font-semibold tracking-tight transition-colors sm:text-2xl",
                            active ? "text-accent" : "text-fg group-hover:text-accent",
                          )}
                        >
                          {copy.title}
                        </h3>
                        <p className="mt-1 text-sm text-fg-muted">
                          {copy.category} · {project.tools.slice(0, 2).join(" · ")}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm tabular-nums text-fg-muted">
                          {project.year}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Link
                href={`/${locale}/work/${activeProject.slug}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-border bg-surface shadow-sm"
              >
                <Image
                  key={activeProject.coverImage}
                  src={activeProject.coverImage}
                  alt={locale === "az" ? activeProject.az.title : activeProject.en.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </Link>
            </div>
          </div>
        ) : (
          /* Grid View */
          <div className="grid gap-10 md:grid-cols-2">
            {STUDIO_PROJECTS.map((project) => {
              const copy = locale === "az" ? project.az : project.en;
              return (
                <Link
                  key={project.slug}
                  href={`/${locale}/work/${project.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[28px] border border-border bg-surface">
                    <Image
                      src={project.coverImage}
                      alt={copy.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-fg transition-colors group-hover:text-accent">
                        {copy.title}
                      </h3>
                      <p className="mt-1 text-sm text-fg-muted">{copy.category}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-accent">
                      <span>{t("inspectCta")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
