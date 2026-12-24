import type { Locale } from "@/lib/types";
import { DOCS_URL } from "@/lib/constants";
import { getDict } from "@/lib/i18n";

export function EarnPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  const markets = [
    { id: "token", title: t.marketsPage.tokenTitle },
    { id: "share", title: t.earnPage.shareMarket },
    { id: "client", title: t.earnPage.clientMarket },
  ] as const;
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
        <div className="mt-6 grid gap-4 md:hidden">
          {markets.map(({ id, title }) => (
            <section key={id} className="rounded-2xl border border-border bg-card p-4">
              <h3 className="font-semibold">{title}</h3>
              <dl className="mt-3 grid gap-3 text-sm">
                {rows.map((row) => (
                  <div key={row.label} className="grid grid-cols-[30%_1fr] gap-3">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd>{row[id]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <div className="mt-6 hidden rounded-2xl border border-border bg-card md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-3 font-semibold" />
                {markets.map(({ id, title }) => (
                  <th key={id} scope="col" className="w-[29%] px-4 py-3 font-semibold">{title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="odd:bg-muted/20">
                  <th scope="row" className="px-4 py-3 font-medium text-muted-foreground">{row.label}</th>
                  {markets.map(({ id }) => (
                    <td key={id} className="px-4 py-3">{row[id]}</td>
                  ))}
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
          <a
            href={`${DOCS_URL}/token-market/selling/`}
            className="mt-5 inline-block text-sm font-medium text-accent-strong underline underline-offset-4"
          >
            {t.earnPage.sellingGuide}
          </a>
        </div>
      </div>
    </section>
  );
}
