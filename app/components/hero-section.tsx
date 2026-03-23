import Image from "next/image";
import Link from "next/link";

type HeroSectionProps = {
  title: string;
  tagline: string;
  imageSrc: string;
  imageAlt: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
};

export function HeroSection({
  title,
  tagline,
  imageSrc,
  imageAlt,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: HeroSectionProps) {
  return (
    <section className="relative flex min-h-[min(calc(100svh-var(--site-header-h)),900px)] flex-col justify-end pb-16 pt-10 sm:pb-24 sm:pt-14">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/55 via-amber-950/25 to-amber-900/20"
        aria-hidden
      />
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 text-center sm:px-6">
        <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-md sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95 drop-shadow sm:text-lg">
          {tagline}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <Link
            href={primaryHref}
            className="inline-flex min-h-12 min-w-[200px] items-center justify-center rounded-full bg-[var(--color-gold)] px-8 text-sm font-semibold text-[var(--color-green-deep)] shadow-lg transition hover:brightness-105"
          >
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex min-h-12 min-w-[200px] items-center justify-center rounded-full border border-white/40 bg-black/35 px-8 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-black/45"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
