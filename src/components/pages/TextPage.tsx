import type { Locale } from "@/lib/types";
import { getDict } from "@/lib/i18n";
import { Card } from "@/components/ui/Card";

type Section = { h: string; body: string };
type TextPageDict = {
  readonly h1: string;
  readonly intro: string;
  readonly sections: readonly Section[];
};

/* Shared renderer for the trust-anchor pages (about / contact / privacy):
 * one H1, an intro that stands alone as an answer block, then carded sections.
 * Keeping the three pages on one component means their structure — which AI
 * agents parse for legitimacy signals — never drifts apart. */
export function TextPage({
  locale,
  dictKey,
}: {
  locale: Locale;
  dictKey: "aboutPage" | "contactPage" | "privacyPage" | "modelHubPage" | "securityPage";
}) {
  const t = getDict(locale);
  const page = t[dictKey] as unknown as TextPageDict;

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6">
        <h1 className="font-heading text-4xl font-medium">{page.h1}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {page.intro}
        </p>
        <div className="mt-10 space-y-4">
          {page.sections.map((section) => (
            <Card key={section.h}>
              <h2 className="font-heading text-lg font-medium">{section.h}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {section.body}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
