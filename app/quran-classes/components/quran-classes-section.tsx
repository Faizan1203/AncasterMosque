import Link from "next/link";

type QuranClassesSectionProps = {
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  heading?: "h1" | "h2";
  sectionId?: string;
};

export function QuranClassesSection({
  title,
  body,
  ctaLabel,
  ctaHref,
  heading = "h1",
  sectionId,
}: QuranClassesSectionProps) {
  const HeadingTag = heading === "h2" ? "h2" : "h1";

  return (
    <section
      id={sectionId}
      className="scroll-mt-[calc(var(--site-header-h)+0.75rem)] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-6">
        <HeadingTag className="font-serif text-3xl font-semibold text-[var(--color-green)] sm:text-4xl">
          {title}
        </HeadingTag>
        <p className="mt-5 text-base leading-relaxed text-zinc-600">{body}</p>
        <Link
          href={ctaHref}
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-green)] px-10 text-sm font-semibold text-white shadow-md transition hover:brightness-110"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
