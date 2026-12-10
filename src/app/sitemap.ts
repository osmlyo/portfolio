import type { MetadataRoute } from "next";
import { STUDIO_PROJECTS } from "@content/projects";
import { routing } from "@/lib/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://osmlyo.vercel.app";
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    entries.push({
      url: `${baseUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    });
    entries.push({
      url: `${baseUrl}/${locale}/legal`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    });
    for (const p of STUDIO_PROJECTS) {
      entries.push({
        url: `${baseUrl}/${locale}/work/${p.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
