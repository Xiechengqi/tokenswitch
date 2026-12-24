"use client";

import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { Locale, Region } from "@/lib/types";
import { getDict } from "@/lib/i18n";
import { DOCS_URL } from "@/lib/constants";
import { clientMarketUrl, hasTokenMarket, regionLabel, shareMarketUrl, tokenMarketUrl } from "@/lib/regions";
import { useNetworkStats } from "@/hooks/useNetworkStats";
import { useRegions } from "@/hooks/useRegions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Explainer } from "@/components/Explainer";

// The public listing count covers Share listings only.
export function MarketsPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const regions = useRegions();
  const stats = useNetworkStats();

  const showStats = stats.sharesOnline != null || stats.shareListings != null;

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6">
        <h1 className="font-heading text-4xl font-medium">{t.marketsPage.h1}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{t.marketsPage.subtitle}</p>

        {showStats && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {stats.sharesOnline != null && (
              <Card>
                <p className="text-sm text-muted-foreground">{t.marketsPage.stats.onlineShares}</p>
                <p className="mt-2 font-heading text-3xl font-medium tabular-nums">
                  {stats.sharesOnline}
                </p>
              </Card>
            )}
            {stats.shareListings != null && (
              <Card>
                <p className="text-sm text-muted-foreground">{t.marketsPage.stats.listings}</p>
                <p className="mt-2 font-heading text-3xl font-medium tabular-nums">
                  {stats.shareListings}
                </p>
              </Card>
            )}
          </div>
        )}

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <MarketCard
            tone="border-quaternary/40 bg-quaternary/5"
            title={t.marketsPage.tokenTitle}
            desc={t.marketsPage.tokenDesc}
            pickRegion={t.marketsPage.pickRegion}
            regions={regions.filter(hasTokenMarket)}
            locale={locale}
            href={tokenMarketUrl}
          >
            <p className="mt-6 text-sm font-semibold">{t.marketsPage.guideLanguage}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {[
                ["quickstart", t.marketsPage.tokenGuide],
                ["api", t.marketsPage.tokenApi],
                ["billing", t.marketsPage.tokenBilling],
              ].map(([path, label]) => (
                <a
                  key={path}
                  className="font-medium text-accent-strong underline underline-offset-4"
                  href={`${DOCS_URL}/token-market/${path}/`}
                >
                  {label}
                </a>
              ))}
            </div>
          </MarketCard>

          <MarketCard
            tone="border-accent/40 bg-accent/5"
            title={t.marketsPage.shareTitle}
            desc={t.marketsPage.shareDesc}
            pickRegion={t.marketsPage.pickRegion}
            regions={regions}
            locale={locale}
            href={shareMarketUrl}
            count={(region) =>
              stats.byRegion.find((r) => r.region === region)?.shareListings ?? null
            }
          />

          <MarketCard
            tone="border-secondary/40 bg-secondary/5"
            title={t.marketsPage.clientTitle}
            desc={t.marketsPage.clientDesc}
            pickRegion={t.marketsPage.pickRegion}
            regions={regions}
            locale={locale}
            href={clientMarketUrl}
          />
        </div>

        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {t.marketsPage.availability}{" "}
          <a href={`${DOCS_URL}/token-market/admission/`} className="text-accent-strong underline underline-offset-4">
            {t.marketsPage.admissionGuide}
          </a>
        </p>

        <Explainer
          title={t.marketsPage.explainer.title}
          items={t.marketsPage.explainer.items}
        />
      </div>
    </section>
  );
}

function MarketCard({
  tone,
  title,
  desc,
  pickRegion,
  regions,
  locale,
  href,
  count,
  children,
}: {
  tone: string;
  title: string;
  desc: string;
  pickRegion: string;
  regions: Region[];
  locale: Locale;
  href: (region: Region) => string;
  count?: (region: string) => number | null;
  children?: ReactNode;
}) {
  return (
    <Card className={`flex flex-col ${tone}`}>
      <h2 className="font-heading text-2xl font-medium">{title}</h2>
      <p className="mt-3 grow text-sm leading-relaxed text-muted-foreground">{desc}</p>
      {children}
      {regions.length > 0 && <p className="mt-6 text-sm font-semibold">{pickRegion}</p>}
      <div className="mt-3 flex flex-wrap gap-2 empty:hidden">
        {regions.map((region) => {
          const n = count?.(region.name);
          return (
            <Button key={region.name} href={href(region)} external variant="secondary">
              {regionLabel(region.name, locale)}
              {n != null ? ` (${n})` : ""}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          );
        })}
      </div>
    </Card>
  );
}
