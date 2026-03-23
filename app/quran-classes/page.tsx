import { JoinClassCta } from "@/app/quran-classes/components/join-class-cta";
import { WeeklySchedule } from "@/app/quran-classes/components/weekly-schedule";
import { site } from "@/config/site";
import type { Metadata } from "next";

const page = site.quranClassesPage;

export const metadata: Metadata = {
  title: page.pageTitle,
  description: page.intro,
};

export default function QuranClassesPage() {
  const contactHref = `mailto:${site.email}?subject=${encodeURIComponent("Quran classes — registration")}`;

  return (
    <div className="bg-[var(--color-cream)] px-5 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto flex max-w-2xl flex-col gap-12">
        <header className="text-center">
          <h1 className="font-serif text-4xl font-semibold text-[var(--color-green)] sm:text-5xl">
            {page.pageTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            {page.intro}
          </p>
        </header>

        <WeeklySchedule
          title={page.scheduleTitle}
          items={page.scheduleItems}
        />

        <JoinClassCta
          title={page.ctaTitle}
          body={page.ctaBody}
          buttonLabel={page.ctaButtonLabel}
          contactHref={contactHref}
        />
      </div>
    </div>
  );
}
