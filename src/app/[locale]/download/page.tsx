import type { Metadata } from "next";
import type { Locale } from "@/lib/types";
import { getDict } from "@/lib/i18n";
import { buildPageMetadata, siteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { DownloadPage } from "@/components/pages/DownloadPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return buildPageMetadata(locale, {
    title: t.download.h1,
    description: t.download.subtitle,
    path: "download",
  });
}

export default async function Page({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  return (
    <>
      <JsonLd data={siteJsonLd(locale)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: t.download.h1,
          description: t.download.subtitle,
          step: t.download.howtoSteps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.name,
            text: s.text,
          })),
        }}
      />
      <DownloadPage locale={locale} />
    </>
  );
}
