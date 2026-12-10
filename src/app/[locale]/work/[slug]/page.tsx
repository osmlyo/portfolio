import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { STUDIO_PROJECTS } from "@content/projects";
import { routing } from "@/lib/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    STUDIO_PROJECTS.map((p) => ({ locale, slug: p.slug })),
  );
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = STUDIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  const otherProjects = STUDIO_PROJECTS.filter((p) => p.slug !== slug);
  const t = await getTranslations({ locale, namespace: "work" });
  const copy = locale === "az" ? project.az : project.en;

  return (
    <article className="mx-auto max-w-[1360px] px-6 pb-32 pt-28">
      {/* BusyBee3D-inspired 3-Column ArtStation Breakdown Layout */}
      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Left Sticky Info Sidebar (~25%) */}
        <aside className="lg:sticky lg:top-28 lg:col-span-3">
          <Link
            href={`/${locale}#work`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("backToWork")}</span>
          </Link>

          <h1 className="font-poster text-h2 mt-5 text-fg">{copy.title}</h1>
          <p className="mt-4 text-sm leading-relaxed text-fg-muted">
            {copy.summary}
          </p>

          <div className="mt-7 border-t border-border pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-fg-muted">
              {t("toolsLabel")}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-fg"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-border pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-fg-muted">
              {locale === "az" ? "İl" : "Year"}
            </p>
            <p className="mt-1 font-mono text-sm text-fg">{project.year}</p>
          </div>

          <div className="mt-7">
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="aaron-cta w-full justify-center"
            >
              <span className="aaron-cta-arrow" aria-hidden="true">
                <span className="aaron-cta-dots" />
              </span>
              <span className="aaron-cta-label">{t("viewArtstation")}</span>
            </a>
          </div>
        </aside>

        {/* Center Vertical Media Stream (~65%) */}
        <div className="flex flex-col gap-10 lg:col-span-7">
          {project.gallery.map((img, i) => (
            <figure key={img.url} className="flex flex-col gap-3">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src={img.url}
                  alt={locale === "az" ? img.altAz : img.altEn}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-center text-xs text-fg-muted">
                {locale === "az" ? img.altAz : img.altEn}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Right Floating MORE Rail (~10% / 2 cols) */}
        <aside className="lg:sticky lg:top-28 lg:col-span-2">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-fg-muted">
            {locale === "az" ? "DİGƏR" : "MORE"}
          </p>
          <div className="flex flex-col gap-4">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/${locale}/work/${item.slug}`}
                className="group block"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-surface">
                  <Image
                    src={item.coverImage}
                    alt={locale === "az" ? item.az.title : item.en.title}
                    fill
                    sizes="200px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 text-xs font-medium text-fg transition-colors group-hover:text-accent">
                  {locale === "az" ? item.az.title : item.en.title}
                </p>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}
