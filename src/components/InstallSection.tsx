import { Check } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/lib/i18n";
import { InstallCard } from "./InstallCard";

/* Subscriptions and providers the client already supports, mirrored from the
 * tokenswitch-client icon set (web-src/src/icons/extracted). Keep in sync when
 * the client ships new provider icons. */
const PROVIDER_LOGOS: { file: string; name: string }[] = [
  { file: "claude.svg", name: "Claude" },
  { file: "openai.svg", name: "OpenAI" },
  { file: "gemini.svg", name: "Gemini" },
  { file: "githubcopilot.svg", name: "GitHub Copilot" },
  { file: "deepseek.svg", name: "DeepSeek" },
  { file: "kiro.png", name: "Kiro" },
  { file: "kimi.svg", name: "Kimi" },
  { file: "qoder.png", name: "Qoder" },
  { file: "devin.svg", name: "Devin" },
  { file: "codebuddy.svg", name: "CodeBuddy" },
  { file: "workbuddy.svg", name: "WorkBuddy" },
  { file: "grok.svg", name: "Grok" },
  { file: "openrouter.svg", name: "OpenRouter" },
  { file: "ollama.svg", name: "Ollama" },
  { file: "nvidia.svg", name: "NVIDIA" },
  { file: "aws.svg", name: "AWS" },
];

/* Conversion surface, intentionally below the first viewport. The left column
 * carries the title and working form; the right column is a wall of the
 * provider subscriptions the client already speaks. No background artwork on
 * this slide — the logo wall is the visual. */
export function InstallSection({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="install"
      className="home-slide relative isolate flex min-h-svh items-center overflow-hidden border-b border-border/60"
    >
      <div className="relative z-10 mx-auto w-full max-w-[var(--container)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14">
          <div className="w-full max-w-md shrink-0">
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

            <details className="group mt-4 max-w-md rounded-xl border border-foreground/10 bg-background/55 backdrop-blur-[2px] open:bg-background/75">
              <summary className="cursor-pointer list-none px-3.5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-[var(--dur-fast)] ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong [&::-webkit-details-marker]:hidden">
                {t.slideDetails.moreLabel}
              </summary>
              <p className="border-t border-foreground/10 px-3.5 py-3 text-xs leading-6 text-muted-foreground">
                {t.slideDetails.install}
              </p>
            </details>
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {t.install.providersCaption}
            </p>
            <ul className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3" aria-label={t.install.providersCaption}>
              {PROVIDER_LOGOS.map((p) => (
                <li
                  key={p.file}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border border-foreground/10 bg-background/70 px-2 py-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-[var(--dur-fast)] ease-out hover:border-foreground/20"
                >
                  <img
                    src={`/images/providers/${p.file}`}
                    alt={p.name}
                    width={32}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    className="h-8 w-8 object-contain"
                  />
                  <span className="text-center text-[11px] font-medium leading-tight text-muted-foreground">
                    {p.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
