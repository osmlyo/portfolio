import { getTranslations, setRequestLocale } from "next-intl/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "legal" });

  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-h2">{t("title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-base leading-relaxed text-fg-muted">{t("body")}</p>
        </CardContent>
      </Card>
    </section>
  );
}
