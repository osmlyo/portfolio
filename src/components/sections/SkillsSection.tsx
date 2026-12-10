"use client";

import { useLocale, useTranslations } from "next-intl";
import { VERIFIED_SKILLS } from "@content/projects";
import { Reveal } from "@/components/motion/Reveal";

export function SkillsSection() {
  const t = useTranslations("skills");
  const locale = useLocale() as "en" | "az";

  return (
    <section
      id="skills"
      className="relative z-10 px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1120px]">
        <Reveal>
          <h2 className="text-h2 mb-10 text-fg">{t("headline")}</h2>
          <div className="flex flex-wrap gap-3">
            {VERIFIED_SKILLS.map((skill) => (
              <span
                key={skill.id}
                className="rounded-full border border-border bg-surface/90 px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/50 hover:text-accent"
              >
                {locale === "az" ? skill.az : skill.en}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
