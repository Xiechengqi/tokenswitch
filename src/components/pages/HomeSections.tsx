import type { Locale } from "@/lib/types";
import { siteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/Hero";
import { InstallSection } from "@/components/InstallSection";
import { ValidatorSection } from "@/components/ValidatorSection";
import { HowItWorks } from "@/components/HowItWorks";
import { MapSection } from "@/components/MapSection";
import { SlideNav } from "@/components/SlideNav";
import { SlideWheelController } from "@/components/SlideWheelController";

/* The home body, shared by `/` (English) and `/[locale]/`. Those are two routes
 * under two different root layouts; keeping the sections in one place is what
 * stops them from becoming two subtly different home pages. */
export function HomeSections({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd data={siteJsonLd(locale)} />
      <Hero locale={locale} />
      <SlideNav locale={locale} />
      <SlideWheelController />
      <div className="home-story">
        <MapSection locale={locale} />
        <InstallSection locale={locale} />
        <ValidatorSection locale={locale} />
        <HowItWorks locale={locale} />
      </div>
    </>
  );
}
