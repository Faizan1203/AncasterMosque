import type { PrayerSlot } from "@/lib/types";

type PrayerTimesSectionProps = {
  title: string;
  locationLine: string;
  dateLine: string;
  rows: readonly (readonly PrayerSlot[])[];
  disclaimer: string;
  /** Use `h2` when this block sits under a page hero (single h1 per page). */
  heading?: "h1" | "h2";
  sectionId?: string;
};

export function PrayerTimesSection({
  title,
  locationLine,
  dateLine,
  rows,
  disclaimer,
  heading = "h1",
  sectionId,
}: PrayerTimesSectionProps) {
  const HeadingTag = heading === "h2" ? "h2" : "h1";

  return (
    <section
      id={sectionId}
      className="scroll-mt-[calc(var(--site-header-h)+0.75rem)] bg-[var(--color-cream)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-6">
        <HeadingTag className="font-serif text-3xl font-semibold text-[var(--color-green)] sm:text-4xl">
          {title}
        </HeadingTag>
        <p className="mt-3 text-sm text-zinc-500">
          {locationLine} — {dateLine}
        </p>
        <div className="mt-10 space-y-4">
          {rows.map((row, i) => (
            <div
              key={`row-${i}`}
              className="grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {row.map(({ name, time }) => (
                <div
                  key={name}
                  className="rounded-xl border border-zinc-100 bg-white px-6 py-5 text-center shadow-sm"
                >
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                    {name}
                  </p>
                  <p className="mt-2 font-serif text-3xl font-semibold tabular-nums text-[var(--color-green)]">
                    {time}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-zinc-400">{disclaimer}</p>
      </div>
    </section>
  );
}
