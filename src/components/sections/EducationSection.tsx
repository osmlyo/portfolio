"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/Reveal";

export function EducationSection() {
  const t = useTranslations("education");

  const items = [
    {
      institution: t("bdaInstitution"),
      program: t("bdaProgram"),
      dates: t("bdaDates"),
    },
    {
      institution: t("bsuInstitution"),
      program: t("bsuProgram"),
      dates: t("bsuDates"),
    },
  ];

  return (
    <section
      id="education"
      className="relative z-10 px-6 py-28 sm:py-40"
    >
      <div className="mx-auto max-w-[1120px]">
        <Reveal>
          <h2 className="text-h1 mb-14 text-fg">{t("headline")}</h2>
        </Reveal>

        <div className="divide-y divide-border/70 border-y border-border/70">
          {items.map((item) => (
            <Reveal key={item.institution}>
              <div className="flex flex-col justify-between gap-2 py-9 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-xl font-semibold text-fg">
                    {item.institution}
                  </h3>
                  <p className="mt-1 text-base text-fg-muted">{item.program}</p>
                </div>
                <span className="text-sm font-medium text-accent">
                  {item.dates}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
