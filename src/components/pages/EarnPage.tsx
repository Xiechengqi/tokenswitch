import type { Locale } from "@/lib/types";
import { getDict } from "@/lib/i18n";

export function EarnPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  const rows = [
    t.earnPage.rows.sell,
    t.earnPage.rows.billing,
    t.earnPage.rows.payout,
    t.earnPage.rows.fee,
    t.earnPage.rows.fit,
  ];

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6">
        <h1 className="font-heading text-4xl font-medium">{t.earnPage.h1}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{t.earnPage.subtitle}</p>

        <h2 className="mt-12 font-heading text-2xl font-medium">{t.earnPage.compareTitle}</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-3 font-semibold" />
                <th className="px-4 py-3 font-semibold">{t.earnPage.shareMarket}</th>
                <th className="px-4 py-3 font-semibold">{t.earnPage.clientMarket}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="odd:bg-muted/20">
                  <th className="px-4 py-3 font-medium text-muted-foreground">{row.label}</th>
                  <td className="px-4 py-3">{row.share}</td>
                  <td className="px-4 py-3">{row.client}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12">
          <h2 className="font-heading text-2xl font-medium">{t.earnPage.steps.title}</h2>
          <ol className="mt-6 space-y-3">
            {t.earnPage.steps.items.map((step, i) => (
              <li key={step} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm">
                <span className="font-medium text-accent-strong">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
