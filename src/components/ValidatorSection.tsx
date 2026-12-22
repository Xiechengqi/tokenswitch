import { ArrowUpRight } from "lucide-react";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const validator = "https://validator.tokenswitch.org/";

export function ValidatorSection({ locale }: { locale: Locale }) {
  const t = getDict(locale).validator;

  return (
    <section
      id="validator"
      aria-labelledby="validator-heading"
      className="home-slide flex min-h-svh items-center border-b border-border/60"
    >
      <div className="mx-auto w-full min-w-0 max-w-5xl px-4 py-20 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
              TokenSwitch Validator
            </p>
            <h2 id="validator-heading" className="mt-2.5 font-heading text-4xl font-medium leading-[1.1] tracking-[-0.02em] sm:text-5xl">
              {t.title}
            </h2>
          </div>
          <a
            href={validator}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-accent-strong hover:underline focus-visible:outline-accent-strong"
          >
            {t.open}
            <ArrowUpRight aria-hidden size={16} />
          </a>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">{t.description}</p>
        <div
          tabIndex={0}
          role="region"
          aria-label={t.alt}
          className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm focus-visible:outline-accent-strong"
        >
          <a href={validator} target="_blank" rel="noopener noreferrer" className="block min-w-[730px] focus-visible:outline-offset-[-3px]">
            <img
              src={validator + "embed/matrix.svg?theme=light"}
              alt={t.alt}
              width={730}
              height={320}
              loading="lazy"
              className="block h-auto w-full"
            />
          </a>
        </div>
        <p className="mt-3 text-xs text-muted-foreground md:hidden">{t.scroll}</p>
      </div>
    </section>
  );
}
