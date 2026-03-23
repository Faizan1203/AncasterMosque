import { DonateForm } from "./donate-form";

type DonateSectionProps = {
  title: string;
  description: string;
  presetAmountsCad: readonly number[];
};

export function DonateSection({
  title,
  description,
  presetAmountsCad,
}: DonateSectionProps) {
  return (
    <section className="bg-[var(--color-cream)] py-16 sm:py-20">
      <div className="mx-auto max-w-lg px-5 sm:px-6">
        <h1 className="text-center font-serif text-3xl font-semibold text-[var(--color-green)] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-center text-zinc-600">{description}</p>

        <DonateForm presetAmountsCad={presetAmountsCad} />
      </div>
    </section>
  );
}
