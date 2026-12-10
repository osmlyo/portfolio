import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Toaster } from "sonner";
import { routing, type AppLocale } from "@/lib/i18n/routing";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Preloader } from "@/components/motion/Preloader";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: AppLocale = routing.locales.includes(locale as AppLocale)
    ? (locale as AppLocale)
    : routing.defaultLocale;
  const t = await getTranslations({ locale: safeLocale, namespace: "meta" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${safeLocale}`,
      languages: {
        en: "/en",
        az: "/az",
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: "website",
      url: `https://osmlyo.vercel.app/${safeLocale}`,
      siteName: "OSMLYO",
      locale: safeLocale === "az" ? "az_AZ" : "en_US",
      images: [
        {
          url: "https://osmlyo.vercel.app/og-cover.jpg",
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: t("title"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["https://osmlyo.vercel.app/og-cover.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const nav = await getTranslations({ locale, namespace: "nav" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: "Nurten Osmanova",
      jobTitle: "3D Character & Game Artist",
      knowsAbout: [
        "Character Design",
        "3D Modeling",
        "Character Animation",
        "Computer Graphics",
        "Blender",
        "Applied Mathematics & Cybernetics",
      ],
      sameAs: ["https://www.linkedin.com/in/nurten-osmanova/"],
    },
  };

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
      >
        {nav("skip")}
      </a>
      <SmoothScrollProvider>
        <Preloader />
        <ScrollProgress />
        <Header />
        <CommandPalette />
        <main id="main-content" className="relative z-10">
          {children}
        </main>
        <Footer />
        <Toaster position="bottom-right" />
      </SmoothScrollProvider>
    </NextIntlClientProvider>
  );
}
