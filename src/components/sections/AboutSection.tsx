"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectViewport } from "@/components/three/ProjectViewport";

export function AboutSection() {
  const t = useTranslations("about");
  const locale = useLocale();

  const highlights =
    locale === "az"
      ? [
          { label: "Fokus", value: "Personaj və Mühit Dizaynı" },
          { label: "Proqramlar", value: "Blender · Cycles / Eevee · Photoshop" },
          { label: "Status", value: "Frilans üçün açıq" },
        ]
      : [
          { label: "Focus", value: "Character & Environment Art" },
          { label: "Pipeline", value: "Blender · Cycles / Eevee · Photoshop" },
          { label: "Status", value: "Available for Freelance" },
        ];

  return (
    <section id="about" className="px-6 py-28 sm:py-40">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <h2 className="font-poster text-h1 text-fg">
              {locale === "az" ? "HAQQIMDA" : "ABOUT ME"}
            </h2>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-fg-muted sm:text-[17px]">
              <p>{t("body")}</p>
              <p>{t("body2")}</p>
              <p>{t("body3")}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-border/80 py-6 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-fg">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <Link href={`/${locale}#work`} className="aaron-cta">
                <span className="aaron-cta-arrow" aria-hidden="true">
                  <span className="aaron-cta-dots" />
                </span>
                <span className="aaron-cta-label">
                  {locale === "az" ? "İşlərə Bax" : "View Artworks"}
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <Reveal delay={0.08}>
            <ProjectViewport />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
