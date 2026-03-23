import { HeroSection } from "@/app/components/hero-section";
import { PrayerTimesSection } from "@/app/prayer-times/components/prayer-times-section";
import { QuranClassesSection } from "@/app/quran-classes/components/quran-classes-section";
import { routes } from "@/config/routes";
import { site } from "@/config/site";
import { formatDateInTimezone } from "@/lib/date/format";
import { prayerTimeRows } from "@/lib/data/prayer-times";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
};

export default function HomePage() {
  const dateLine = formatDateInTimezone(
    new Date(),
    site.timezone,
    site.locale,
  );

  return (
    <>
      <HeroSection
        title={site.hero.title}
        tagline={site.tagline}
        imageSrc={site.hero.imageSrc}
        imageAlt={site.hero.imageAlt}
        primaryHref="#prayer-times"
        primaryLabel="View Prayer Times"
        secondaryHref={routes.donate}
        secondaryLabel="Donate"
      />
      <PrayerTimesSection
        title={site.prayerTimes.sectionTitle}
        locationLine={site.locationLine}
        dateLine={dateLine}
        rows={prayerTimeRows}
        disclaimer={site.prayerTimes.disclaimer}
        heading="h2"
        sectionId="prayer-times"
      />
      <QuranClassesSection
        title={site.quranClasses.title}
        body={site.quranClasses.body}
        ctaLabel={site.quranClasses.ctaLabel}
        ctaHref={routes.quranClasses}
        heading="h2"
        sectionId="quran-classes"
      />
    </>
  );
}
