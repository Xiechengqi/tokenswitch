import { Check } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/lib/i18n";
import { InstallCard } from "./InstallCard";
import { StorySlide } from "./StorySlide";

/* Conversion surface, intentionally below the first viewport. Everything —
 * title and working form alike — sits in one left column; the rest of the
 * slide belongs to the installation artwork. */
export function InstallSection({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <StorySlide
      id="install"
      src="/images/install-node.webp"
      alt={t.visuals.installAlt}
      objectPosition="70% center"
    >
      <div className="w-full max-w-md">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
          {t.install.badge}
        </p>
        <h2 id="install-heading" className="mt-2.5 font-heading text-4xl font-medium leading-[1.06] tracking-[-0.02em] [overflow-wrap:anywhere] sm:text-5xl">
          {t.atlas.installTitle}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {t.atlas.installHint}
        </p>
        <div className="mt-5">
          <InstallCard locale={locale} />
        </div>

        {/* trust summaries folded in from the retired security slide; the
         * `#trust` anchor must survive — the security page redirects here */}
        <ul id="trust" className="mt-6 space-y-2 border-t border-foreground/10 pt-5">
          {[
            { title: t.securityPage.provider.title, text: t.securityPage.homeSummaries.provider },
            { title: t.securityPage.consumer.title, text: t.securityPage.homeSummaries.consumer },
            { title: t.securityPage.platform.title, text: t.securityPage.homeSummaries.platform },
          ].map((item) => (
            <li key={item.title} className="flex gap-2.5">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden />
              <p className="text-xs leading-5 text-muted-foreground">
                <b className="font-semibold text-foreground">{item.title}</b>{" "}
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </StorySlide>
  );
}
