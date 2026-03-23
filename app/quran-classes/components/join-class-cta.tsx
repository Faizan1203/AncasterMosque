import Link from "next/link";

type JoinClassCtaProps = {
  title: string;
  body: string;
  buttonLabel: string;
  contactHref: string;
};

export function JoinClassCta({
  title,
  body,
  buttonLabel,
  contactHref,
}: JoinClassCtaProps) {
  return (
    <section
      className="rounded-2xl bg-[var(--color-green)] px-6 py-10 text-center sm:px-10 sm:py-12"
      aria-labelledby="join-cta-heading"
    >
      <h2
        id="join-cta-heading"
        className="font-serif text-2xl font-semibold text-white sm:text-3xl"
      >
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
        {body}
      </p>
      <Link
        href={contactHref}
        className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--color-gold)] px-10 text-sm font-semibold text-[var(--color-green-deep)] shadow-md transition hover:brightness-105"
      >
        {buttonLabel}
      </Link>
    </section>
  );
}
