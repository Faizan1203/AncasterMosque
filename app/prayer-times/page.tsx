import { PrayerTimesSection } from "@/app/prayer-times/components/prayer-times-section";
import { site } from "@/config/site";
import { formatDateInTimezone } from "@/lib/date/format";
import { prayerTimeRows } from "@/lib/data/prayer-times";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prayer Times",
  description: `Daily prayer times for ${site.locationLine}.`,
};

export default function PrayerTimesPage() {
  const dateLine = formatDateInTimezone(
    new Date(),
    site.timezone,
    site.locale,
  );

  return (
    <PrayerTimesSection
      title={site.prayerTimes.sectionTitle}
      locationLine={site.locationLine}
      dateLine={dateLine}
      rows={prayerTimeRows}
      disclaimer={site.prayerTimes.disclaimer}
    />
  );
}
