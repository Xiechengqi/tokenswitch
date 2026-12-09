import type { Locale } from "@/lib/types";
import { getDict } from "@/lib/i18n";
import { StorySlide } from "@/components/StorySlide";

export function HowItWorks({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <StorySlide
      id="how-it-works"
      src="/images/route-flow.webp"
      alt={t.visuals.routeAlt}
      objectPosition="60% center"
    >
      <div className="max-w-xl">
        <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-muted-foreground sm:text-[11px]">
          <span className="h-px w-8 bg-accent" aria-hidden />
          <span>{t.atlas.eyebrow}</span>
        </div>
        <h2 className="mt-5 font-heading text-4xl font-normal leading-[1.02] tracking-[-0.03em] [overflow-wrap:anywhere] sm:text-6xl">
          {t.howItWorks.title}
        </h2>
        <p className="mt-5 max-w-[30rem] text-base leading-8 text-muted-foreground sm:text-lg">
          {t.howItWorks.subtitle}
        </p>

        <ol className="mt-8 max-w-md space-y-0 border-t border-foreground/10 bg-background/45 backdrop-blur-[2px]">
          {t.howItWorks.steps.map((step, i) => (
            <li key={step.bold} className="flex gap-4 border-b border-foreground/10 py-4">
              <div className="pt-1 font-mono text-[11px] font-medium tracking-[0.18em] text-accent-strong">
                {String(i + 1).padStart(2, "0")}
              </div>
              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                <b className="font-semibold text-foreground">{step.bold}</b> {step.text}
              </p>
            </li>
          ))}
        </ol>

        {/* settlement pipeline, folded in from the retired earn slide */}
        <div className="mt-6 max-w-md">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
            {t.earn.flow.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden className="text-[10px] text-muted-foreground/60">→</span>}
                <span className="rounded-full border border-foreground/12 bg-background/60 px-2.5 py-1 text-[11px] font-medium text-foreground backdrop-blur-[2px]">
                  {step}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-2.5 max-w-md text-xs leading-5 text-muted-foreground">
            {t.earn.breakdown}
          </p>
        </div>

        <details className="group mt-6 max-w-md rounded-xl border border-foreground/10 bg-background/55 backdrop-blur-[2px] open:bg-background/75">
          <summary className="cursor-pointer list-none px-3.5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-[var(--dur-fast)] ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong [&::-webkit-details-marker]:hidden">
            {t.slideDetails.moreLabel}
          </summary>
          <p className="border-t border-foreground/10 px-3.5 py-3 text-xs leading-6 text-muted-foreground">
            {t.slideDetails.how}
          </p>
        </details>
      </div>
    </StorySlide>
  );
}
